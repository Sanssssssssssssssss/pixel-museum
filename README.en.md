<p align="center">
  <a href="./README.md">简体中文</a> &nbsp;·&nbsp; <strong>English</strong>
</p>

<p align="center">
  <img src="./docs/museum-at-night.webp" width="100%" alt="A visitor and a cat sit under a glowing pixel whale in an arcade museum after dark.">
</p>

<h1 align="center">Pixel Museum</h1>

<p align="center">
  Browse your retro game collection offline and remember where you left off.
</p>

<p align="center">
  <a href="https://github.com/Sanssssssssssssssss/pixel-museum/releases/latest">Windows x64</a> &nbsp;·&nbsp; <a href="./docs/guide.md">Guide (中文)</a> &nbsp;·&nbsp; <a href="./docs/guide.md#设备与存档">Backups (中文)</a>
</p>

Pixel Museum opens in your browser on your own computer. Point it at an existing game folder to browse by platform, series or genre. Scanning leaves the files where they are. Browsing, journal entries and save backups all work offline.

## Open your first gallery

The interface is in Chinese. The steps below include the labels you’ll see on screen.

1. **Start the app.** Extract the entire [Windows x64 ZIP](https://github.com/Sanssssssssssssssss/pixel-museum/releases/latest) to a writable folder and run `PixelMuseum.exe`. You can also [run from source](#run-from-source).
2. **Choose the library root.** Click **选择游戏目录**. If one of your games is `RetroGames/GBA/Lighthouse.gba`, choose `RetroGames`. The folders inside it identify the platforms.
3. **Scan and browse.** Click **扫描并使用**. Press `/` to search. On the home screen, use the arrow keys to browse recommendations, `A` to open details and `Y` to pick another game.

![The first launch screen with the library folder picker](docs/preview.png)

Click **退出游戏中心** in the footer to stop the local service. Use your handheld or emulator to play the games.

## Follow one game across two devices

Imagine playing a game called *Lighthouse* on two handhelds.

- **Add a cover.** Put `Lighthouse.png` next to `Lighthouse.gba`. Drop several wide images into `PixelMuseumData/posters/Night Voyage/` to make a gallery for the series.
- **Group related titles.** Pixel Museum includes 82 sets of naming rules. If a title or a ROM hack lands in the wrong series, assign it to *Night Voyage* in [`catalog.csv`](docs/guide.md#封面与作品表).
- **Leave yourself a note.** “Third floor of the lighthouse. Go back to the docks for the key.” Each entry can record the device, progress, a rating and what to do next.
- **Keep saves separate.** Save in the game, exit and let the device finish writing. Open **存档 → 备份存档**. Give each device a distinct name and select its save folder.

Each backup creates a ZIP and a JSON manifest. Keep both files together. Pixel Museum checks SHA-256 again when you export a save. Before restoring it manually, keep a copy of the current save and check the game revision and file format. Save states can also depend on a specific emulator core and version.

## Move or upgrade

Copy the entire **`PixelMuseumData/`** folder next to the app, including `journal.json` and `backups/`. Keep your games separately. Favorites and notes follow each game’s relative path. If the drive changes, select the new library root and keep the folders and filenames beneath it intact.

Bring your own games, BIOS files and artwork that you have the right to use. The app ships without download sources. Optional downloads require a trusted HTTPS URL and SHA-256 in your catalog. You start each transfer manually, and the app verifies the file before putting it in place.

## Run from source

Run `python run.py` from the repository root with Python 3.11 or later. The app uses the standard library. On Windows you can also open `start.cmd`. If Tk is unavailable, type the folder path directly.

```sh
python run.py --data "./museum-data" --library "./RetroGames"
```

`--library` applies to this launch only. Give independent collections separate `--data` folders.

Run `python -m unittest discover -s tests -v` for the test suite. The repository includes the built frontend. After editing the UI, run `npm ci` and then `node build.mjs` inside `ui/`.

[Windows packaging (中文)](docs/guide.md#打包)

## License

Pixel Museum’s original code and documentation are available under [MIT + NO CLAUDE (MITNC-1.0)](LICENSE). Third-party components retain their own licenses, listed in the [third-party notices](THIRD_PARTY_NOTICES.txt).
