"""Per-library state. Devices are always read from, never written to."""
import hashlib
import os
import secrets
import subprocess
import sys
import threading
import urllib.parse
import urllib.request
from pathlib import Path

from . import catalog, vault
from .storage import load, local_folder, safe, save, stamp


def display_folder(path, select=False):
    if sys.platform == "win32":
        if select:
            subprocess.Popen(["explorer.exe", "/select,", str(path)])
        else:
            os.startfile(path)
    else:
        subprocess.Popen(["open" if sys.platform == "darwin" else "xdg-open",
                          str(path.parent if select else path)])


def pick_directory():
    from tkinter import Tk, filedialog
    window = Tk()
    try:
        window.withdraw()
        window.attributes("-topmost", True)
        return filedialog.askdirectory(parent=window, mustexist=True)
    finally:
        window.destroy()


class SecureRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        if urllib.parse.urlsplit(newurl).scheme != "https":
            raise ValueError("下载仅允许 HTTPS")
        return super().redirect_request(req, fp, code, msg, headers, newurl)


def fetch(root, spec, status, stop):
    rel, url, expected = spec
    path = safe(root, rel)
    if path.exists():
        raise ValueError("目标已存在，请刷新馆藏")
    path.parent.mkdir(exist_ok=True, parents=True)
    tmp = path.with_name("." + secrets.token_hex(12) + ".part")
    client = urllib.request.build_opener(SecureRedirect)
    hasher = hashlib.sha256()
    try:
        with client.open(url, timeout=30) as stream, tmp.open("xb") as dest:
            status["total"] = int(stream.headers.get("Content-Length", "0"))
            while block := stream.read(256 * 1024):
                if stop.is_set():
                    raise ValueError("已取消")
                dest.write(block)
                hasher.update(block)
                status["bytes"] += len(block)
        if not status["bytes"] or hasher.hexdigest() != expected:
            raise ValueError("下载内容与 SHA-256 不符")
        if stop.is_set():
            raise ValueError("已取消")
        safe(root, rel)
        if os.name == "nt":
            tmp.rename(path)  # Windows rename fails if destination exists.
        else:
            os.link(tmp, path)
    finally:
        tmp.unlink(missing_ok=True)


class Museum:
    def __init__(self, data, library=None):
        self.data = data.resolve()
        self.data.mkdir(parents=True, exist_ok=True)
        self.config = safe(self.data, "settings.json")
        self.notes = safe(self.data, "journal.json")
        self.vault = safe(self.data, "backups")
        self.vault.mkdir(exist_ok=True)
        for name in ("covers", "posters"):
            safe(self.data, name).mkdir(exist_ok=True)
        saved = load(self.config, {}).get("library")
        if isinstance(saved, dict) and saved.get("relative"):
            saved = str(self.data.parent / saved["relative"])
        elif isinstance(saved, dict):
            saved = saved.get("absolute")
        if library is None and not saved:
            default = safe(self.data, "RetroGames")
            default.mkdir(exist_ok=True)
            library = default
        self.root = Path(library or saved).resolve()
        self.lock = threading.RLock()
        self.stop = threading.Event()
        self.transfer = {}
        self.library = {}
        self.photos = {}
        self.exports = {}
        self.downloads = {}
        self.old = None
        self.catalog = {"items": [], "series": [], "platforms": {}}
        self.scanning = False
        self.problem = ""
        self.jobs = []

    def refresh(self, root=None, persist=False):
        with self.lock:
            if self.scanning or self.transfer.get("active"):
                raise ValueError("请等待当前操作结束")
            self.scanning = True
            self.problem = ""
        try:
            root = local_folder(root or self.root)
            if self.data.is_relative_to(root):
                raise ValueError("请选择单独的游戏目录，不能包含应用数据目录")
            result, (photos, library, downloads, old) = catalog.scan(root, self.data)
            with self.lock:
                if persist:
                    loc = {"absolute": str(root)}
                    if root.is_relative_to(self.data.parent):
                        loc = {"relative": root.relative_to(self.data.parent).as_posix()}
                    save(self.config, {"library": loc})
                self.root, self.old = root, old
                self.catalog, self.photos = result, photos
                self.library, self.downloads = library, downloads
        except Exception as exc:
            self.problem = str(exc)
            raise
        finally:
            self.scanning = False

    def start_scan(self, root=None, persist=False):
        started = threading.Event()

        def run():
            with self.lock:
                started.set()
            try:
                self.refresh(root, persist)
            except Exception as exc:
                self.problem = str(exc)

        with self.lock:
            if self.scanning or self.transfer.get("active"):
                raise ValueError("请等待当前操作结束")
            task = threading.Thread(target=run, daemon=True)
            self.jobs = [task]
            task.start()
        started.wait()
        return {}

    def state(self):
        with self.lock:
            roots = [self.vault]
            if self.old:
                roots.append(safe(self.old, "存档"))
            records, self.exports = vault.index(roots)
            return dict(**self.catalog, saves=records, path=str(self.root), data=str(self.data),
                        profile=self.profile(), legacy=bool(self.old), **self.status())

    def status(self):
        return {"scanning": self.scanning or any(t.is_alive() for t in self.jobs),
                "problem": self.problem, "transfer": self.transfer.copy()}

    def profile(self):
        return load(self.notes, {"rev": 0, "games": {}})

    def update(self, req):
        ident = req["id"]
        if not any(r["id"] == ident for r in self.catalog["items"]):
            raise ValueError("找不到游戏")
        doc = self.profile()
        if req.get("rev") != doc["rev"]:
            raise ValueError("手记已更新，请刷新页面")
        game = doc["games"].setdefault(ident, {"history": [], "fav": False})
        if req["action"] == "fav":
            game["fav"] = not game["fav"]
        else:
            entry = {k: str(req.get(k, ""))[:1500] for k in
                     ("device", "progress", "next", "memo", "status")}
            entry["rate"] = max(0, min(5, int(req.get("rate", 0))))
            entry["date"] = stamp()
            game["history"].insert(0, entry)
        doc["rev"] += 1
        save(self.notes, doc)
        return doc

    def download(self, ident):
        if self.transfer.get("active") or self.scanning:
            raise ValueError("请等待当前操作结束")
        spec = self.downloads[ident]
        self.stop.clear()
        status = self.transfer = dict(active=True, bytes=0, total=0, file=spec[0])

        def work():
            try:
                fetch(self.root, spec, status, self.stop)
                status["message"] = "已校验，刷新馆藏即可查看"
            except Exception as exc:
                status["message"] = str(exc) if isinstance(exc, ValueError) else "传输失败，请检查网络和目标目录"
            finally:
                status["active"] = False

        threading.Thread(target=work).start()
        return {}

    def action(self, req):
        name = req["action"]
        if name == "pick":
            try:
                return {"path": pick_directory()}
            except Exception as exc:
                raise ValueError("系统选取器不可用，请输入完整路径") from exc
        if name == "scan":
            return self.start_scan(req.get("path"), bool(req.get("path")))
        with self.lock:
            if name in {"fav", "note"}:
                return self.update(req)
            if name == "backup":
                n = vault.backup(local_folder(req["source"]), self.vault, req["device"])
                return {"count": n}
            if name == "download":
                return self.download(req["id"])
            if name == "cancel":
                self.stop.set()
                return {}
            if name == "locate":
                target = safe(self.root, self.library[req["id"]])
                if not target.is_file():
                    raise ValueError("文件已移动")
                display_folder(target, True)
                return {}
            if name == "folder":
                folder = {"root": self.root, "data": self.data, "vault": self.vault}[req["id"]]
                display_folder(local_folder(folder))
                return {}
        raise ValueError("未知操作")
