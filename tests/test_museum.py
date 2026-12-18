import hashlib
import http.client
import json
import os
from pathlib import Path
import tempfile
import threading
import unittest
from unittest.mock import patch

from pixelmuseum import vault
from pixelmuseum.app import Museum, fetch
from pixelmuseum.server import Server


class LibraryTests(unittest.TestCase):
    def setUp(self):
        temp = tempfile.TemporaryDirectory()
        self.addCleanup(temp.cleanup)
        self.base = Path(temp.name).resolve()
        self.data = self.base / "data"
        self.app = Museum(self.data)

    def test_fresh_library_and_offline_csv(self):
        self.app.refresh()
        self.assertFalse(self.app.state()["items"])
        (self.data / "catalog.csv").write_text(
            "path,title,series,score\nN64/Fog.z64,雾港,灯塔,82\n", encoding="utf8")
        self.app.refresh()
        row = self.app.state()["items"][0]
        self.assertFalse(row["local"])
        self.assertFalse(row["available"])
        self.app.action(dict(action="fav", id=row["id"], rev=0))
        path = self.app.root / row["rel"]
        path.parent.mkdir()
        path.write_bytes(b"sample bytes")
        self.app.refresh()
        state = self.app.state()
        self.assertEqual(state["series"][0]["local"], 1)
        self.assertTrue(state["profile"]["games"][state["items"][0]["id"]]["fav"])

    def test_scan_and_move_with_device(self):
        root = self.base / "RetroGames"
        source = root / "GBA" / "逆转裁判2.gba"
        source.parent.mkdir(parents=True)
        source.write_bytes(b"indexing fixture")
        other = root / "NDS" / "逆转裁判2.nds"
        other.parent.mkdir()
        other.write_bytes(b"second platform")
        (root / "Ippatsu Gyakuten.gb").touch()
        self.app.refresh(root, persist=True)
        group = self.app.state()["series"][0]
        self.assertEqual(group["t"], "逆转裁判")
        self.assertEqual(group["local"], 2)
        self.assertEqual(len(set(group["members"])), 2)
        self.app.action(dict(action="note", id=group["members"][0], rev=0, progress="第二章"))
        with self.assertRaises(ValueError):
            self.app.action(dict(action="fav", id=group["members"][0], rev=0))
        self.assertEqual(source.read_bytes(), b"indexing fixture")
        import shutil
        with tempfile.TemporaryDirectory() as moved:
            shutil.copytree(self.base, Path(moved) / "portable")
            fresh = Museum(Path(moved) / "portable/data")
            fresh.refresh()
            self.assertEqual(fresh.root, Path(moved).resolve() / "portable/RetroGames")
            self.assertEqual(fresh.state()["series"][0]["members"], group["members"])
            self.assertEqual(fresh.profile()["rev"], 1)

    def test_backup_keeps_both_versions_and_rejects_tampering(self):
        source = self.base / "card"
        source.mkdir()
        save = source / "same.sav"
        (source / "same.state1").write_bytes(b"emulator bytes")
        (source / "game.gba").write_bytes(b"ignored")
        for data in [b"day one", b"day two"]:
            save.write_bytes(data)
            self.assertEqual(vault.backup(source, self.app.vault, "device"), 2)
        rows = self.app.state()["saves"]
        self.assertEqual(len(rows), 4)
        self.assertEqual({s["mode"] for s in rows}, {"普通", "即时"})
        self.assertEqual({vault.export(v)[1] for v in self.app.exports.values()},
                         {b"day one", b"day two", b"emulator bytes"})
        entry = next(iter(self.app.exports.values()))
        (entry[0] / entry[1]).write_bytes(b"damaged")
        with self.assertRaises(ValueError):
            vault.export(entry)
        self.assertEqual(save.read_bytes(), b"day two")

    def test_untrusted_paths(self):
        (self.data / "catalog.csv").write_text("path\n../escape.gba\n")
        with self.assertRaises(ValueError):
            self.app.refresh()

    def test_symlink_ignored(self):
        target = self.base / "private"
        target.write_bytes(b"secret")
        try:
            (self.app.root / "link.gba").symlink_to(target)
        except OSError:
            self.skipTest("Creating symlinks is disabled")
        self.app.refresh()
        self.assertFalse(self.app.state()["items"])

    @patch("pixelmuseum.app.urllib.request.build_opener")
    def test_download_verify_before_publish(self, opener):
        blob = b"synthetic blob"
        response = opener.return_value.open.return_value.__enter__.return_value
        response.headers = {}
        spec = ("SFC/sample.sfc", "https://example.invalid/test")
        path = self.app.root / spec[0]
        for sha in ("0" * 64, hashlib.sha256(blob).hexdigest()):
            response.read.side_effect = [blob, b""]
            args = self.app.root, (*spec, sha), {"bytes": 0}, threading.Event()
            if sha.startswith("0000"):
                with self.assertRaises(ValueError):
                    fetch(*args)
                self.assertFalse(path.exists())
            else:
                fetch(*args)
                with self.assertRaises(ValueError):
                    fetch(*args)
                self.assertEqual(path.read_bytes(), blob)

    def test_http_isolation(self):
        self.app.refresh()
        with Server(self.app) as server:
            thread = threading.Thread(target=server.serve_forever, daemon=True)
            thread.start()
            try:
                for route, code in [("/", 404), (server.token, 200),
                                    (server.token + "state", 200),
                                    (server.token + "../run.py", 404)]:
                    conn = http.client.HTTPConnection(server.host)
                    conn.request("GET", route)
                    result = conn.getresponse()
                    self.assertEqual(result.status, code)
                    result.read()
                    conn.close()
                conn = http.client.HTTPConnection(server.host)
                conn.request("POST", server.token + "do", json.dumps({"action": "exit"}),
                             {"Origin": "https://example.invalid", "Content-Type": "application/json"})
                result = conn.getresponse()
                self.assertEqual(result.status, 403)
                result.read()
                conn.close()
            finally:
                server.shutdown()
                thread.join()
