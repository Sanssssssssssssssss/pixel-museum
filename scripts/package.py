"""Build a clean, self-contained Windows ZIP using an explicit source allowlist."""
import hashlib
import json
import shutil
import subprocess
import sys
from pathlib import Path
from zipfile import ZIP_DEFLATED, ZipFile

root = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(root))

from pixelmuseum import __version__

if sys.platform != "win32":
    raise SystemExit("Build the desktop archive on Windows")

work = root / ".build" / "windows"
work.mkdir(parents=True, exist_ok=True)
dist = work / "dist"
static = ["base.js", "motion.js", "app.js", "events.js", "kit.js", "series.js",
          "machines.js", "shelves.js", "desktop.css", "series.css", "explore.css",
          "kit.css", "look.css", "museum.css", "showroom.css", "touch.css",
          "index.html", "horizon.svg"]
extra = [("web/" + f, "web") for f in static] + [("pixelmuseum/families.tsv", "pixelmuseum")]
if (dist / "PixelMuseum").exists():
    raise SystemExit("Move the previous .build/windows/dist/PixelMuseum before repackaging.")
args = [sys.executable, "-m", "PyInstaller", "--windowed", "--onedir", "--noupx",
        "--name", "PixelMuseum", "--specpath", str(work), "--distpath", str(dist),
        "--workpath", str(work / "freeze")]
for src, dest in extra:
    args.extend(["--add-data", str(root / src) + ";" + dest])
subprocess.run([*args, str(root / "run.py")], check=True, cwd=root)
app = dist / "PixelMuseum"
for file in ["LICENSE", "THIRD_PARTY_NOTICES.txt", "README.md", "README.en.md"]:
    shutil.copyfile(root / file, app / file)
(app / "docs").mkdir(exist_ok=True)
for file in ["guide.md", "preview.png", "museum-at-night.webp"]:
    shutil.copyfile(root / "docs" / file, app / "docs" / file)
python = Path(sys.base_prefix)
shutil.copyfile(python / "LICENSE.txt", app / "PYTHON-LICENSE.txt")
for src in (python / "tcl").glob("*/license.terms"):
    shutil.copyfile(src, app / (src.parent.name + "-LICENSE.txt"))
artifact = root / "dist" / f"PixelMuseum-v{__version__}-windows-x64.zip"
artifact.parent.mkdir(exist_ok=True)
with ZipFile(artifact, "x", ZIP_DEFLATED) as z:
    for file in sorted(app.rglob("*")):
        if file.is_file():
            z.write(file, file.relative_to(dist).as_posix())
with artifact.open("rb") as fp:
    digest = hashlib.file_digest(fp, "sha256").hexdigest()
artifact.with_suffix(".zip.sha256").write_text(digest + "  " + artifact.name + "\n", "ascii")
print(artifact.name, digest)
