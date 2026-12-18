"""Index only the selected directory. Keep identifiers independent of drive letters."""
import csv
import os
import stat
import re
import unicodedata
from collections import Counter, defaultdict
from pathlib import Path
from zipfile import ZipFile

from .storage import files, key, linked, load, safe

PLATFORMS = {
    "gb": "GB", "gbc": "GBC", "gba": "GBA", "nes": "FC", "fds": "FDS",
    "sfc": "SFC", "smc": "SFC", "md": "MD", "gen": "MD", "32x": "32X",
    "sms": "SMS", "gg": "GG", "pce": "PCE", "ws": "WS", "wsc": "WSC",
    "nds": "NDS", "3ds": "3DS", "cia": "3DS", "z64": "N64", "n64": "N64",
    "v64": "N64", "wbfs": "Wii", "gcm": "NGC", "rvz": "NGC", "cso": "PSP",
    "a26": "Atari 2600", "a78": "Atari 7800", "chd": "", "iso": "",
    "cue": "", "pbp": "PS1", "m3u": "", "gdi": "DC", "bin": "",
}
PACKS = {"zip", "7z", "rar"}
IMAGES = {".png", ".webp", ".jpg", ".jpeg"}
NAMES = {"game boy": "GB", "game boy color": "GBC", "game boy advance": "GBA",
         "playstation": "PS1", "playstation 2": "PS2", "nintendo 64": "N64",
         "nintendo ds": "NDS", "mega drive": "MD", "gamecube": "NGC",
         "dreamcast": "DC", "saturn": "SS", "snes": "SFC", "nes": "FC",
         "game gear": "GG", "master system": "SMS", "pc engine": "PCE"}
NAMES.update({p.lower(): p for p in [*PLATFORMS.values(), "PS2", "SS", "DC", "Mega CD",
                                     "PCE CD", "Neo Geo", "CPS1", "CPS2", "Arcade"] if p})


def plain(text):
    return "".join(c for c in unicodedata.normalize("NFKD", text.lower())
                   if not unicodedata.combining(c))


def rules():
    table = {}
    for line in Path(__file__).with_name("families.tsv").read_text("utf8").splitlines():
        label, tags = line.split("\t")
        for word in [label, *tags.split(",")]:
            word = plain(word.strip())
            if not word:
                continue
            term = re.escape(word).replace(r"\ ", r"[\s_-]*")
            if word.isascii():
                term = r"(?<![a-z])" + term + r"(?![a-z])"
            table[term] = label
    names = sorted(table, key=len, reverse=True)
    return re.compile("|".join(f"(?P<g{i}>{word})" for i, word in enumerate(names))), [
        table[word] for word in names]


MATCH, LABELS = rules()


def infer(title):
    value = plain(title)
    if re.search(r"sonic (spike|blast man|wings|council)|mario mushano", value):
        return ""
    match = MATCH.search(value)
    return LABELS[match.lastindex - 1] if match else ""


def legacy_lookup(root):
    old = root.parent / "游戏中心"
    if root.name.lower() != "retrogames" or not old.is_dir() or linked(old):
        return {}, None
    db = safe(old, "资料/catalog.json")
    if not db.is_file():
        return {}, None
    index = {}
    for item in load(db, {}).get("list", []):
        for rel in item.get("files", []):
            index[rel] = item
    return index, old


def tracks(root):
    if not root.is_dir():
        return []
    return [path for path in files(root) if path.suffix.lower() in IMAGES]


def read_csv(data):
    path = safe(data, "catalog.csv")
    if not path.is_file():
        return []
    with path.open(encoding="utf-8-sig", newline="") as fp:
        return [{k: (v or "").strip() for k, v in r.items() if k}
                for r in csv.DictReader(fp)]


def scan(root, data):
    old_index, old = legacy_lookup(root)
    photos, library, downloads, items = {}, {}, {}, {}
    covers, albums = {}, defaultdict(list)
    zipped = set()
    sidecars = {}
    cached_art = set()

    def photo(base, path):
        rel = path.relative_to(base).as_posix()
        ident = key(str(base) + "|" + rel)
        photos[ident] = (base, rel, "")
        return ident

    custom = safe(data, "covers")
    for path in tracks(custom):
        machine = "" if path.parent == custom else path.parent.name.lower()
        covers[machine, path.stem.casefold()] = photo(custom, path)
    locations = [safe(data, "posters")]
    if old:
        cache = safe(old, "资料/补库/封面原图")
        if cache.is_dir():
            cached_art = {f.stem for f in cache.glob("*.png")}
        locations.append(safe(old, "海报/系列"))
        pack = safe(old, "封面/图册.zip")
        if pack.is_file():
            with ZipFile(pack) as z:
                zipped = set(z.namelist())
    for base in locations:
        for path in tracks(base):
            label = path.parent.name if path.parent != base else path.stem
            albums[label].append(dict(id=photo(base, path), t=path.stem, name=path.name))

    def add(rel, meta, file=None):
        fmt = Path(rel).suffix.lower()[1:]
        if fmt not in PLATFORMS and fmt not in PACKS:
            return
        parts = Path(rel).parts
        folder = parts[0] if len(parts) > 1 else ""
        legacy = old_index.get(rel, {})
        platform = (meta.get("platform") or legacy.get("p") or NAMES.get(folder.lower())
                    or PLATFORMS.get(fmt) or folder or "其他")
        stem = Path(rel).stem
        title = meta.get("title") or legacy.get("t") or stem
        series = meta.get("series") or infer(title + " " + stem)
        genre = meta.get("genre") or legacy.get("g") or (parts[1] if len(parts) >= 3 else "")
        art = covers.get((platform.lower(), stem.casefold())) or covers.get(("", stem.casefold()))
        if not art and file:
            sidecar = sidecars.get(file.with_suffix(""))
            if sidecar:
                art = photo(root, sidecar)
        if not art and old:
            name = legacy.get("a", "")
            if name in zipped and re.fullmatch("[a-f0-9]{24}", name):
                photos[name] = (old, "封面/图册.zip", name)
                art = name
            elif re.fullmatch("[a-f0-9]{40}", name):
                candidate = old / "资料/补库/封面原图" / (name + ".png")
                if name in cached_art:
                    art = photo(old, candidate)
        ident = key(rel)
        if file:
            library[ident] = rel
        elif meta.get("url", "").startswith("https://") and re.fullmatch(
                "[a-fA-F0-9]{64}", meta.get("sha256", "")):
            downloads[ident] = (rel, meta["url"], meta["sha256"].lower())
        score = meta.get("score", "")
        items[ident] = dict(id=ident, t=title, p=platform, series=series, g=genre, a=art or "",
                            kind="游戏包" if fmt in PACKS else "游戏文件", rel=rel,
                            e=legacy.get("e") or ("改版" if re.search(r"锁血|无敌|[- ]改", title) else ""),
                            score=float(score) if re.fullmatch(r"\d{1,3}(\.\d+)?", score) and float(score) <= 100 else 0,
                            local=bool(file), available=ident in downloads,
                            n=stats[file].st_size if file else 0,
                            modified=stats[file].st_mtime_ns // 1000000 if file else 0)

    source = {}
    for row in read_csv(data):
        rel = row.get("path", "").replace("\\", "/")
        if rel:
            safe(root, rel)
            source[rel] = row
    # DirEntry reuses Windows directory metadata, avoiding one drive seek per file.
    stats = {}
    stack = [root]
    while stack:
        folder = stack.pop()
        with os.scandir(folder) as children:
            for item in children:
                if item.name.startswith(".") or item.name in {
                        "__MACOSX", "PixelMuseumData", "游戏中心", "$RECYCLE.BIN",
                        "System Volume Information"}:
                    continue
                try:
                    st = item.stat(follow_symlinks=False)
                except FileNotFoundError:
                    continue
                if stat.S_ISLNK(st.st_mode) or (getattr(st, "st_file_attributes", 0)
                                              & stat.FILE_ATTRIBUTE_REPARSE_POINT):
                    continue
                if stat.S_ISDIR(st.st_mode):
                    stack.append(Path(item.path))
                elif stat.S_ISREG(st.st_mode):
                    stats[Path(item.path)] = st
    contents = sorted(stats)
    sidecars = {p.with_suffix(""): p for p in contents if p.suffix.lower() in IMAGES}
    for file in contents:
        rel = file.relative_to(root).as_posix()
        if file.suffix.lower() == ".bin" and file.with_suffix(".cue") in stats:
            continue
        add(rel, source.pop(rel, {}), file)
    for rel, row in source.items():
        if not (root / rel).exists():
            add(rel, row)
    group = defaultdict(list)
    for row in items.values():
        if row["series"]:
            group[row["series"]].append(row)
    families = []
    for label, rows in group.items():
        pics = albums.get(label, [])
        families.append(dict(id=key(label), t=label, members=[r["id"] for r in rows],
                             pics=pics, local=sum(r["local"] for r in rows)))
    families.sort(key=lambda f: (-bool(f["pics"]), -f["local"], f["t"]))
    return dict(items=list(items.values()), series=families,
                platforms=dict(Counter(r["p"] for r in items.values() if r["local"]))), (
                    photos, library, downloads, old)
