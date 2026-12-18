# Pixel Museum

[中文](README.md) · [Windows x64 download](https://github.com/Sanssssssssssssssss/pixel-museum/releases/latest)

A local retro game library with console shelves, series posters, personal ratings, play journals and verified save snapshots.

![First launch](docs/preview.png)

Extract the full Windows archive and run `PixelMuseum.exe`, or use Python 3.11+ and `python run.py`. The app opens a Chinese interface on the local computer. The runtime uses only the Python standard library. On Linux, install Tk for the optional directory picker or enter a path manually.

1. Choose **选择游戏目录**, enter a directory such as `RetroGames` and click **扫描并使用**. Store games under platform folders like `GBA` or `N64`. Scanning leaves them in place.
2. Put cover images next to their games with the same base name. Add landscape art to `PixelMuseumData/posters/<series>/`.
3. Open **存档** and select **备份存档** to back up a device's save directory. Each ZIP is verified before it appears in the library. Export a copy for manual restoration.
4. Click **退出游戏中心** in the footer to stop the local service.

Keep `PixelMuseumData` when upgrading. Pass `--data` to choose a different data folder or `--library` to override the library for one run. Optional CSV imports and downloads are described in the [guide](docs/guide.md). Only use content you have permission to access. No games, BIOS files, third-party posters or download catalogs are included.

Run `python -m unittest discover -s tests -v` to check the core. The bundled web components can be rebuilt with `npm ci` and `node build.mjs` inside `ui`. See [third-party notices](THIRD_PARTY_NOTICES.txt).
