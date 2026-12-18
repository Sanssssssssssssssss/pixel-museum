# 像素馆 · Pixel Museum

[English](README.en.md) · [下载 Windows 便携版](https://github.com/Sanssssssssssssssss/pixel-museum/releases/latest) · [使用说明](docs/guide.md)

把硬盘上的复古游戏、系列海报、游玩手记和不同设备的存档放进一个本地界面。扫描游戏目录时，文件留在原处。浏览馆藏无需账号或网络。

![像素馆首次启动画面](docs/preview.png)

## 开始使用

**Windows x64**　解压整个发布包，运行 `PixelMuseum.exe`。程序会在默认浏览器中打开。再次运行可回到当前窗口。用页面底部的「退出游戏中心」结束服务。

**源码运行**　需要 Python 3.11 或更新版本，运行时只用标准库。Windows 也可以双击 `start.cmd`。

```sh
python run.py
```

点「选择游戏目录」，选中按机种分文件夹的目录，再点「扫描并使用」。已有 `RetroGames` 目录可以直接选。首次读取大型机械硬盘可能需要几十秒。

## 可以做什么

- 在「博物馆」按机种、类型、改版、收藏和下载状态筛选，点进详情定位文件。
- 在「系列」中按中英文名搜索。内置 82 组名称规则，支持自己的封面和多张横幅。
- 用手记记录设备、进度、评分及下次计划。排行榜可切换个人评分和导入评分。
- 在「存档」选择设备目录创建版本化 ZIP。备份后逐项校验，导出时复核 SHA-256。普通存档和即时存档分别标记。
- 用 `catalog.csv` 补充元数据和待收藏清单。可选下载需要用户自己提供 HTTPS 地址和 SHA-256，并在界面中点击下载。

程序不含游戏、BIOS、商业海报和预设下载源。请使用有权使用的内容。像素馆负责管理文件，实际运行游戏需要相应设备或模拟器。

## 数据和开发

默认数据目录是程序旁的 `PixelMuseumData`。更新前保留整个目录，尤其是 `backups` 和 `journal.json`。请从可写目录启动。要把程序和个人数据完全分开放置，可指定 `--data`。

```sh
python run.py --data "/path/to/museum-data" --library "/path/to/RetroGames"
python -m unittest discover -s tests -v
```

开发时可在 `ui` 目录执行 `npm ci`，再执行 `node build.mjs` 重建已随源码提供的前端组件。第三方声明见 [THIRD_PARTY_NOTICES.txt](THIRD_PARTY_NOTICES.txt)。Windows 打包方法见[使用说明](docs/guide.md#打包)。
