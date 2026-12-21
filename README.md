<p align="center">
  <strong>简体中文</strong> &nbsp;·&nbsp; <a href="./README.en.md">English</a>
</p>

<p align="center">
  <img src="./docs/museum-at-night.webp" width="100%" alt="深夜的街机展厅里，一位观众和猫坐在长椅上，仰望悬在玻璃穹顶下的发光像素鲸。">
</p>

<h1 align="center">像素馆 · Pixel Museum</h1>

<p align="center">
  逛自己的复古游戏馆，记住上次玩到哪儿。
</p>

<p align="center">
  <a href="https://github.com/Sanssssssssssssssss/pixel-museum/releases/latest">下载 Windows 便携版</a> &nbsp;·&nbsp; <a href="./docs/guide.md">使用指南</a> &nbsp;·&nbsp; <a href="./docs/guide.md#设备与存档">存档备份</a>
</p>

像素馆在本机浏览器里打开。选一个已有的游戏目录，就能按机种、系列和类型翻看收藏。文件留在原处，逛展、写手记和备份存档都可以离线完成。

## 开一座自己的馆

1. **启动**　下载 [Windows x64 压缩包](https://github.com/Sanssssssssssssssss/pixel-museum/releases/latest)，完整解压到可写目录，运行 `PixelMuseum.exe`。也可以[从源码运行](#从源码运行)。
2. **选目录**　点「选择游戏目录」。如果游戏放在 `RetroGames/GBA/灯塔.gba`，选 `RetroGames`，让像素馆从子目录识别机种。
3. **逛展**　点「扫描并使用」。按 `/` 搜索，或在首页用方向键翻看推荐，按 `A` 进入详情，按 `Y` 换一款。

![像素馆首次启动时的游戏目录选择页](docs/preview.png)

用完后点页脚的「退出游戏中心」关闭本机服务。游戏仍在掌机或模拟器上运行。

## 从一款游戏开始

假设你在两台设备上玩《灯塔》，想把封面、进度和存档都留好。

- **放封面**　把 `灯塔.png` 放在 `灯塔.gba` 旁边。系列横幅放进 `PixelMuseumData/posters/夜航/`，多张图可以左右翻看。
- **整理系列**　内置 82 组名称规则。遇到同名作品或改版，可以在 [`catalog.csv`](docs/guide.md#封面与作品表) 里把这款游戏归入「夜航」系列。
- **留一条手记**　写下「掌机，灯塔三层，下次先回码头拿钥匙」。设备、进度、星级和下次计划都能跟着游戏一起查到。
- **分设备备份**　在设备上存盘并退出游戏，等写入结束。打开「存档 → 备份存档」，给两台设备起不同的名字，每次选中对应的存档目录。

每次备份都会生成一份 ZIP 和一份 JSON 清单，请成对保留。导出单份存档时，像素馆会再次核对 SHA-256。手动恢复前，先另存目标设备上的进度，确认游戏版本和存档格式。即时存档还可能依赖具体的模拟器核心和版本。

## 换电脑或升级

把程序旁的 **`PixelMuseumData/` 整个目录**一起带走，包括 `journal.json` 和 `backups/`。游戏文件单独保管。手记和收藏通过游戏的相对路径关联，换盘后重新选择游戏根目录，尽量保留原来的子目录和文件名。

游戏、BIOS 和商业海报由你自行准备，请使用有权使用的内容。程序没有预设下载源。可选下载需要你在目录表里提供可信的 HTTPS 地址和 SHA-256，手动点击后才开始，校验通过才会保存。

## 从源码运行

需要 Python 3.11 或更高版本，运行时只用标准库。在仓库根目录执行 `python run.py`，Windows 也可双击 `start.cmd`。没有 Tk 时可以手动输入目录。

```sh
python run.py --data "./museum-data" --library "./RetroGames"
```

`--library` 只对本次启动生效。管理多个独立游戏库时，为每个库指定单独的 `--data` 目录。

开发检查用 `python -m unittest discover -s tests -v`。前端组件已随源码提供，修改界面后在 `ui/` 下依次运行 `npm ci` 和 `node build.mjs`。

[Windows 打包说明](docs/guide.md#打包)

## 许可证

像素馆的原创代码和文档采用 [MIT + NO CLAUDE（MITNC-1.0）](LICENSE)。前端依赖等第三方组件保留各自的许可证，详见[第三方声明](THIRD_PARTY_NOTICES.txt)。
