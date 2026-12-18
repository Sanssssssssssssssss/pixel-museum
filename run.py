"""Pixel Museum launch entry for Python and packaged desktop builds."""
import argparse
import os
import re
import sys
import webbrowser
from contextlib import contextmanager
from pathlib import Path

from pixelmuseum.app import Museum
from pixelmuseum.server import Server
from pixelmuseum.storage import load, safe, save


@contextmanager
def exclusive(data, reopen):
    data.mkdir(parents=True, exist_ok=True)
    with safe(data, ".session.lock").open("a+b") as f:
        f.seek(0)
        try:
            if os.name == "nt":
                import msvcrt
                msvcrt.locking(f.fileno(), msvcrt.LK_NBLCK, 1)
            else:
                import fcntl
                fcntl.flock(f, fcntl.LOCK_EX | fcntl.LOCK_NB)
        except OSError as exc:
            if reopen:
                url = load(safe(data, ".session.json"), {}).get("url", "")
                if re.fullmatch(r"http://127\.0\.0\.1:\d+/[a-zA-Z0-9_-]{32}/", url):
                    webbrowser.open(url)
                    yield False
                    return
            raise RuntimeError("像素馆已打开，请使用现有窗口或指定另一个数据目录。") from exc
        yield True


def main():
    base = Path(sys.executable if getattr(sys, "frozen", False) else __file__).resolve().parent
    parser = argparse.ArgumentParser(description="Pixel Museum · 像素馆")
    parser.add_argument("--data", type=Path, default=base / "PixelMuseumData")
    parser.add_argument("--library", type=Path)
    parser.add_argument("--no-browser", action="store_true")
    args = parser.parse_args()
    with exclusive(args.data.resolve(), not args.no_browser) as own:
        if not own:
            return
        app = Museum(args.data, args.library)
        app.start_scan()
        with Server(app) as server:
            session = safe(app.data, ".session.json")
            save(session, {"url": server.url})
            if sys.stdout:
                print(server.url, flush=True)
            if not args.no_browser and not webbrowser.open(server.url) and not sys.stdout:
                raise RuntimeError("请先设置系统默认浏览器")
            try:
                server.serve_forever(poll_interval=.3)
            finally:
                session.unlink(missing_ok=True)


if __name__ == "__main__":
    try:
        main()
    except KeyboardInterrupt:
        pass
    except Exception as error:
        if os.name != "nt" or sys.stderr:
            raise
        import ctypes
        ctypes.windll.user32.MessageBoxW(None, str(error), "Pixel Museum", 16)
