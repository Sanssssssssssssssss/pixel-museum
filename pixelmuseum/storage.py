"""File operations shared by the desktop server, indexer and archive."""
import hashlib
import json
import os
import re
import stat
import tempfile
from datetime import datetime
from pathlib import Path


def stamp():
    return datetime.now().astimezone().isoformat(timespec="seconds")


def key(value):
    return hashlib.sha256(value.encode("utf-8")).hexdigest()[:24]


def digest(path):
    with path.open("rb") as file:
        return hashlib.file_digest(file, "sha256").hexdigest()


def load(path, default):
    if not path.exists():
        return default
    if linked(path):
        raise ValueError("拒绝读取链接文件")
    return json.loads(path.read_text("utf-8-sig"))


def save(path, data):
    with tempfile.NamedTemporaryFile("w", encoding="utf-8", dir=path.parent,
                                     delete=False) as fp:
        tmp = Path(fp.name)
        json.dump(data, fp, ensure_ascii=False)
        fp.flush()
        os.fsync(fp.fileno())
    try:
        os.replace(tmp, path)
    finally:
        tmp.unlink(missing_ok=True)


def linked(path):
    return (path.is_symlink() or bool(getattr(path.lstat(), "st_file_attributes", 0)
                                      & stat.FILE_ATTRIBUTE_REPARSE_POINT))


def safe(root, rel):
    parts = str(rel).replace("\\", "/").split("/")
    current = root
    if linked(root):
        raise ValueError("目录是链接")
    for part in parts:
        if not part or part in (".", "..") or re.search(r'[:\x00-\x1f]', part) or part.endswith((" ", ".")):
            raise ValueError("路径不合法")
        current /= part
        if current.is_symlink() or (current.exists() and linked(current)):
            raise ValueError("路径包含链接")
    if not current.resolve().is_relative_to(root.resolve()):
        raise ValueError("路径超出目录")
    return current


def files(root, ignore=()):
    def failed(error):
        raise error
    for folder, dirs, names in os.walk(root, onerror=failed):
        here = Path(folder)
        dirs[:] = sorted(d for d in dirs if d not in ignore and not d.startswith(".")
                         and d not in {"System Volume Information", "$RECYCLE.BIN"}
                         and not linked(here / d))
        for name in sorted(names):
            item = here / name
            if not name.startswith(".") and item.is_file() and not linked(item):
                yield item


def local_folder(value):
    raw = str(value).strip().strip('"')
    if not raw or raw.replace("\\", "/").startswith("//"):
        raise ValueError("请选择本地目录")
    path = Path(raw).expanduser()
    if not path.is_absolute() or not path.is_dir():
        raise ValueError("找不到目录，请检查设备连接和完整路径")
    return path.resolve()
