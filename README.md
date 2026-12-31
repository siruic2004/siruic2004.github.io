# Hi, I'm Raquel 👋

This is my homepage. It's a tiny pixel world you can play: four islands for the four cities I've lived in, one for each season.

### [▶ Play it: siruic2004.github.io](https://siruic2004.github.io)

[![Four pixel islands on a blue sea, with a little boat flying a USC flag](share.png)](https://siruic2004.github.io)

- Sail to any island, in any order. There are 14 things to find.
- Look for the messages in bottles, and the squishy hiding in the snow.
- One tap switches between English and 中文.
- Leave me a note in the guestbook!

## Things I've made

| Project | What it does |
|---|---|
| [Card Studio](https://card-studio.card-studio-ai-worker.workers.dev) ([code](https://github.com/siruic2004/greeting-card-studio)) | Tell it who the card is for, and it designs a few for you |
| More coming soon | |

## How it's made

Plain HTML, CSS and Canvas, with no frameworks and no trackers. All the pixel art is original. Built with Claude Code.

<details>
<summary>Notes to myself: how to update it (中文)</summary>

| 想改什么 | 改哪里 |
|---|---|
| 简历 | 上传新的 `resume.pdf` 覆盖旧的，不用做别的。注意先去掉电话号码 |
| 照片 | 覆盖 `photos/` 里的同名文件 |
| 文字和链接 | `src/content.js`，改完运行 `python3 build.py` |
| 读书笔记 | `src/books/`，中文在 `src/books/zh/`，改完运行 `python3 build.py` |
| 歌单 | `src/songs/`，中文在 `src/songs/zh/`，改完运行 `python3 build.py` |

`index.html` 是自动生成的，不要直接改它。

</details>

## Fonts

Press Start 2P, Nunito and Fusion Pixel Font, all under the SIL Open Font License. See `src/FONT-LICENSES.txt`.
