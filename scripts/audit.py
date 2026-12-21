"""Check the Git index so generated files and local content cannot ride along."""
import re
import subprocess
from pathlib import Path

ALLOWED = re.compile(
    r"(?:\.gitignore|\.gitattributes|\.github/workflows/check\.yml|"
    r"README(?:\.en)?\.md|LICENSE|THIRD_PARTY_NOTICES\.txt|run\.py|start\.cmd|"
    r"scripts/(?:audit|package)\.py|tests/test_\w+\.py|"
    r"pixelmuseum/(?:\w+\.py|families\.tsv)|docs/(?:guide\.md|preview\.png|museum-at-night\.webp)|"
    r"ui/(?:build\.mjs|package(?:-lock)?\.json|elements\.js|embla-LICENSE\.txt)|"
    r"web/[\w.-]+\.(?:js|css|html|svg))"
)
SENSITIVE = re.compile(
    rb"(?i)(?:[a-z]:[\\/](?:Users|Documents|Games|projects)[\\/]|"
    rb"gh[pousr]_[A-Za-z0-9_]{30,}|github_pat_[a-z0-9_]{30,}|"
    rb"-----BEGIN (?:OPENSSH |RSA |EC )?PRIVATE KEY-----|"
    rb"https?://[^/\s]+:[^/\s]+@)"
)

root = Path(__file__).resolve().parent.parent


def git(*args):
    return subprocess.check_output(["git", *args], cwd=root)


names = git("ls-files", "-z").decode().split("\0")
if "run.py" not in names:
    raise SystemExit("Stage the source files before auditing.")
for name in filter(bool, names):
    if not ALLOWED.fullmatch(name) or (root / name).is_symlink():
        raise SystemExit(f"Unexpected path: {name}")
    data = git("show", ":" + name)
    if len(data) > 2_000_000 or SENSITIVE.search(data):
        raise SystemExit(f"Manual review needed: {name}")
    if name not in {"docs/preview.png", "docs/museum-at-night.webp"}:
        data.decode("utf8")
print(f"Checked {len(names) - 1} tracked files.")
