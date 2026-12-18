"""One browser session on loopback. Never serve the library as a static directory."""
import gzip
import json
import secrets
import threading
import urllib.parse
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from zipfile import ZipFile

from .storage import safe
from .vault import export

WEB = Path(__file__).resolve().parent.parent / "web"
STATIC = {p.name: p for p in WEB.iterdir()
          if p.is_file() and p.suffix in {".html", ".js", ".css", ".svg"}}
TYPES = {".js": "text/javascript", ".html": "text/html", ".css": "text/css",
         ".svg": "image/svg+xml", ".webp": "image/webp", ".png": "image/png",
         ".jpg": "image/jpeg", ".jpeg": "image/jpeg"}


class Server(ThreadingHTTPServer):
    request_queue_size = 32

    def __init__(self, museum):
        super().__init__(("127.0.0.1", 0), Handler)
        self.museum = museum
        self.token = "/" + secrets.token_urlsafe(24) + "/"
        self.host = f"127.0.0.1:{self.server_port}"
        self.url = "http://" + self.host + self.token


class Handler(BaseHTTPRequestHandler):
    def log_message(self, *args):
        pass

    def send(self, body, mime="application/json", code=200, filename=None):
        self.send_response(code)
        self.send_header("Content-Type", mime)
        self.send_header("Content-Security-Policy",
                         "default-src 'self'; style-src 'self' 'unsafe-inline'; "
                         "img-src 'self' data:; connect-src 'self' data:; object-src 'none'; frame-ancestors 'none'; "
                         "form-action 'none'; base-uri 'none'")
        self.send_header("Referrer-Policy", "no-referrer")
        self.send_header("X-Content-Type-Options", "nosniff")
        self.send_header("Cache-Control", "private, max-age=60" if mime.startswith("image/") else "no-store")
        if filename:
            self.send_header("Content-Disposition", "attachment; filename*=UTF-8''" + urllib.parse.quote(filename))
        if mime == "application/json" and len(body) > 65536 and "gzip" in self.headers.get("Accept-Encoding", ""):
            self.send_header("Content-Encoding", "gzip")
            body = gzip.compress(body, 2)
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def json(self, obj, code=200):
        self.send(json.dumps(obj, ensure_ascii=False).encode(), code=code)

    def route(self):
        server = self.server
        if self.headers.get("Host") != server.host or not self.path.startswith(server.token):
            return self.json({}, 404)
        name = self.path[len(server.token):]
        app = server.museum
        if self.command == "POST":
            if (name != "do" or self.headers.get("Origin") != "http://" + server.host
                    or self.headers.get_content_type() != "application/json"):
                return self.json({}, 403)
            n = int(self.headers.get("Content-Length", "0"))
            if not 1 <= n <= 65536:
                return self.json({}, 413)
            obj = json.loads(self.rfile.read(n))
            if not isinstance(obj, dict):
                return self.json({}, 400)
            if obj.get("action") == "exit":
                if app.transfer.get("active"):
                    raise ValueError("请等下载结束或取消下载")
                self.json({})
                threading.Thread(target=server.shutdown).start()
                return
            return self.json(app.action(obj))
        if (name or "index.html") in STATIC:
            file = STATIC[name or "index.html"]
            return self.send(file.read_bytes(), TYPES[file.suffix])
        if name == "state":
            return self.json(app.state())
        if name == "status":
            return self.json(app.status())
        kind, _, ident = name.partition("/")
        if kind == "art" and ident in app.photos:
            root, rel, member = app.photos[ident]
            file = safe(root, rel)
            if member:
                with ZipFile(file) as archive:
                    if archive.getinfo(member).file_size <= 16 * 1024**2:
                        return self.send(archive.read(member), "image/webp")
            elif file.stat().st_size <= 32 * 1024**2:
                return self.send(file.read_bytes(), TYPES[file.suffix.lower()])
        if kind == "save" and ident in app.exports:
            filename, data = export(app.exports[ident])
            return self.send(data, "application/octet-stream", filename=filename)
        self.json({}, 404)

    def handle_request(self):
        self.connection.settimeout(30)
        try:
            self.route()
        except (BrokenPipeError, ConnectionResetError, TimeoutError):
            return
        except (ValueError, KeyError, TypeError, OSError) as exc:
            self.json({"error": str(exc)}, 400)
        except Exception:
            self.json({"error": "无法读取文件，请检查格式和设备连接"}, 500)

    do_GET = do_POST = handle_request
