"""Read-only device access. Export only verified, individually selected bytes."""
import hashlib
import re
import secrets
from datetime import datetime
from zipfile import ZIP_DEFLATED, ZipFile

from .storage import digest, files, key, load, safe, save

LIMIT = 64 * 1024 * 1024
TYPES = re.compile(r"\.(sav|srm|ram|rtc|eep|fla|mcr|mcd|dsv|ss\d*|sta|state\d*|s\d\d|0\d\d)$", re.I)
STATES = re.compile(r"\.(ss\d*|sta|state\d*|s\d\d|0\d\d)$", re.I)


def backup(source, target, label):
    if not label.strip() or len(label) > 48:
        raise ValueError("设备名称需要 1 至 48 个字")
    if target.is_relative_to(source) or source.is_relative_to(target):
        raise ValueError("请选择独立的设备存档目录")
    now = datetime.now().strftime("%Y%m%d-%H%M%S")
    base = now + "-" + secrets.token_hex(5)
    pending = safe(target, base + ".part")
    output = safe(target, base + ".zip")
    entries = {}
    total = 0
    try:
        with ZipFile(pending, "x", ZIP_DEFLATED, compresslevel=2) as archive:
            for path in files(source):
                if not TYPES.search(path.name):
                    continue
                rel = path.relative_to(source).as_posix()
                path = safe(source, rel)
                before = path.stat()
                if before.st_size == 0:
                    continue
                total += before.st_size
                if before.st_size > LIMIT or total > 4 * 1024**3:
                    raise ValueError("超过单文件 64 MiB 或单次 4 GiB，请改选较小目录")
                data = path.read_bytes()
                if len(data) != before.st_size or before.st_mtime_ns != path.stat().st_mtime_ns:
                    raise ValueError("存档正在变化，请退出游戏再备份")
                mode = "即时" if STATES.search(path.name) else "普通"
                entries[rel] = [len(data), hashlib.sha256(data).hexdigest(), mode]
                archive.writestr(rel, data)
        if not entries:
            raise ValueError("没有找到支持的非空存档")
        with ZipFile(pending) as archive:
            for name, (n, sha, _) in entries.items():
                if archive.getinfo(name).file_size != n or hashlib.sha256(archive.read(name)).hexdigest() != sha:
                    raise ValueError("压缩包校验未通过")
        pending.rename(output)
        save(safe(target, base + ".json"), dict(tag=label, when=now, file=output.name,
                                               sha=digest(output), entries=entries))
        return len(entries)
    finally:
        pending.unlink(missing_ok=True)


def index(roots):
    records, exports = [], {}
    for root in roots:
        if not root.is_dir():
            continue
        for manifest in root.glob("*.json"):
            data = load(manifest, {})
            if not isinstance(data, dict) or not data.get("entries"):
                continue
            if data.get("file") != manifest.with_suffix(".zip").name:
                continue
            archive = safe(root, data["file"])
            if not archive.is_file():
                continue
            for path, item in data["entries"].items():
                n, sha, mode = item[:3]
                ident = key(str(manifest) + "|" + path)
                records.append(dict(id=ident, tag=data["tag"], when=data["when"],
                                    path=path, size=n, mode=mode))
                exports[ident] = (root, archive.name, data["sha"], path, sha, n)
    return sorted(records, key=lambda row: row["when"], reverse=True), exports


def export(record):
    root, name, expected, path, sha, n = record
    archive = safe(root, name)
    if not 0 < n <= LIMIT or digest(archive) != expected:
        raise ValueError("存档包校验未通过")
    with ZipFile(archive) as source:
        if source.getinfo(path).file_size != n:
            raise ValueError("存档大小不符")
        data = source.read(path)
    if hashlib.sha256(data).hexdigest() != sha:
        raise ValueError("存档校验未通过")
    return path.replace("\\", "/").split("/")[-1], data
