# 配图汉化

转载英文文章时，把原文配图里的英文换成中文：保留原图每一个像素，只在英文文字处用同色底块盖住，再在原位置写上中文，按原分辨率输出 PNG。数据曲线、网络图、像素画这类没法重画的图也能处理。

## 准备

```bash
cd tools/figure-l10n
mkdir -p fonts && curl -sL -o fonts/NotoSansSC.ttf "https://github.com/google/fonts/raw/main/ofl/notosanssc/NotoSansSC%5Bwght%5D.ttf"
mkdir -p src/<slug>   # 原图按文章里出现的顺序存成 fig01.png、fig02.png …
```

原图取原站的最大分辨率版本（Anthropic 的图去掉 `/_next/image?url=` 包装，直接下 `www-cdn.anthropic.com/images/...`）。`src/`、`out/`、`fonts/` 都不进仓库。所以新转载一篇时，同样在 `specs/<slug>/SOURCES.md` 里记下 figNN → 原图地址（例：`specs/components-of-agent-memory/SOURCES.md`），以后改译名要重渲时才找得回原图。

## 流程

每张图写一个规格文件 `specs/<slug>/figNN.js`（字段见下文“规格字段”，例子见 `specs/components-of-agent-memory/`），然后：

```bash
./rmac <slug>/figNN --debug     # 只画洋红框（遮盖范围），打印每项的字迹框 ink、高度 h、底色 bg、文字色
./rmac <slug>/figNN             # 正式输出 out/<slug>/figNN.png
./rmac <slug>/figNN --crop x0,y0,x1,y1   # 输出局部，按原分辨率核对细节
```

`rmac` 把本目录同步到 Mac、在 Mac 上跑无头 Chrome、再取回 `out/`，本机不占 CPU；Mac 不可用时把 `rmac` 换成 `python3 -I render.py`（本机要有 Chrome）。一次只跑一张。

核对通过后把成品复制进 `blog/<slug>/`，改成有意义的文件名。正文图片和文字同宽（768px），图中小字看不清时读者点右上角放大按钮看原图。Chrome 导出的 PNG 没有压到最小，入库前在 Mac 上无损压缩（体积约减半，像素不变）：

```bash
rsync -aq blog/<slug>/*.png mac:pngopt/
ssh mac 'export PATH=/opt/homebrew/bin:$PATH; oxipng -q -o max --strip safe pngopt/*.png'   # 首次先 brew install oxipng
rsync -aq mac:pngopt/ blog/<slug>/ && ssh mac 'rm -rf pngopt'
```

## 动图

GIF 动图用 `gif.py` 逐帧处理：每帧按同一份规格盖住英文、写上中文，再用 ffmpeg 合回 GIF，帧时长和循环照原图。规格是一段 Python（`specs/<slug>/figNN.py`），`ITEMS` 的字段和静态图的 `figNN.js` 一样，另有 `fill: 'above' | 'below'`（逐列复制遮盖区上方 / 下方一行，底色左右渐隐或逐步填色时用）和 `ref`（取位置的帧号），完整说明在 `gif.py` 顶部。遮盖位置取自文字最清楚的那一帧；每帧的文字颜色取这一帧原文字迹的颜色，所以原文渐显、高亮换色时中文跟着变；某帧框内没有文字就不盖也不写。文字会移动的部分（如横向滚动的时间轴、换文字的气泡）在规格里写 `hook` 逐帧重画，例子见 `specs/building-always-on-agents/fig01.py`。

```bash
./rgif <slug>/figNN --frames 0,60,120 --debug   # 只出这几帧的 PNG，画洋红遮盖框
./rgif <slug>/figNN --frames 0,60,120           # 只出这几帧，核对渐显、高亮、滚动时的样子
./rgif <slug>/figNN                             # 整张输出 out/<slug>/figNN.gif
```

`rgif` 把本目录同步到 Mac，用 `uv` 带上 Pillow 和 numpy 跑 `gif.py`，再取回 `out/`。原图 `src/<slug>/figNN.gif` 和静态图放在一起。抽查时至少看三种帧：文字最清楚的、正在渐显或换色的、动的东西（圆点、填色）经过文字旁边的。

## 视频

MP4 动画用 `video.py` 逐帧处理，输出同帧率的 H.264 MP4（`-movflags +faststart`）。动画里的字会移动、换位置、淡入淡出，所以每一项先在参考帧里取出英文的样子当模板，每一帧用模板匹配（OpenCV `TM_CCOEFF_NORMED`，对整体变亮变暗不敏感）找它在哪，找到了才盖、才写，中文颜色取这一帧原文字迹的颜色。规格是一段 Python（`specs/<slug>/figNN.py`），字段写在 `video.py` 顶部：`group` 让同一位置换句的字幕只留当前那句，`inv` 认按钮高亮时的反色字，`search` 限定查找范围（短词会被长词里的同一段误认时用）。例子见 `specs/rethinking-claude-code-best-practices/`。

原文字压在照片、水面、3D 场景这类有纹理的底上时，平涂底色会留一块色斑，按底子选盖法：

- 字幕在半透明磨砂条里：写 `pill=[x0, y0, x1, y1]`（磨砂条的边界，用亮度剖面量）和 `pill_r`（圆角）。先把条里的字修补掉，再在圆角条内重新模糊（`blur`），中文写在上面，看不出盖过的痕迹。
- 字直接压在画面上：写 `fill='inpaint'`，用周围像素修补掉字。字带投影、修完还留暗影时，调低 `mask`（认作字迹的亮度阈值）、调大 `grow`（字迹向外扩几像素），例子是 `specs/opus-5-6-guide/figC.py` 水面上的标签。
- 衬线标题写 `font='NotoSerifSC.ttf'`（`fonts/` 里的文件名）。

视频是边解码边处理边编码的，只把模板帧和 `--frames` 列出的帧留在内存里，一分钟的 1080p 也只占几百 MB。规格里的 `CRF` 控制画质（默认 18，实拍和 3D 渲染的长片用 23 左右）；码率上限自动取原片码率的 1.5 倍：同样码率二次编码，运动的暗处会起方块。原片不进仓库，每篇的来源和重渲方法写在 `specs/<slug>/SOURCES.md`。

```bash
./rvideo <slug>/figNN --frames 0,60,120 --debug   # 只出这几帧，画洋红框和匹配分数，并打印每项的中文字号
./rvideo <slug>/figNN --poster                    # 整段输出 out/<slug>/figNN.mp4，另把 src/<slug>/figNN.png（原封面图）处理成 figNN-poster.png
```

`rvideo` 在 Mac 上用 `uv` 带上 Pillow、numpy 和 opencv 跑。原片 `src/<slug>/figNN.mp4`。

## 字体和特殊底色

规格顶层可写 `font`（中文字体文件）和 `latinFont`（只用于字母、数字、半角标点的英文字体），不写就用思源黑体。原图是手写风时换成配套的手写体，例子是 `specs/all-code-is-slop/`：中文用小赖（`curl -sL -o fonts/Xiaolai-Regular.ttf https://github.com/lxgw/kose-font/releases/latest/download/Xiaolai-Regular.ttf`），英文用 Excalidraw 仓库 `packages/excalidraw/fonts/Excalifont/` 里覆盖 U+20–7E 的那个 woff2。分段着色 `segs` 的某段写 `ul: true` 会画同色下划线。

文字压在不规则的气泡、纸纹、蜡笔排线这类底上时，整块遮盖会切掉边框或露出平涂。这时先用一个 Pillow 脚本把原图里的文字抹掉、生成 `-clean.png`，规格的 `src` 指向它，对应项写 `noPatch: true` 并手工给 `x`、`y`、`color`。`specs/all-code-is-slop/clean.py` 有三种抹法：封闭气泡里只保留碰到框边的笔画（边框）；纸纹借同一列上下方的纹理；排线天空平铺一块取样纹理再匹配深浅。

## 约定

- 字号：中文 ≈ 同位置英文字号 × 0.92。英文字号从 debug 打印的字迹高度 h 估：同时有大写/升部和降部（g、y、p、j）时 ≈ h / 0.9，只有大写没有降部时 ≈ h / 0.7。粗体标题用 weight 600，正文 400。颜色默认自动取原文字迹色。
- 遮盖框不能吃掉线条、箭头、图标、数据点、坐标轴。字压在连线上时用 `inpaint` 只抹字迹再补回周围像素；遮盖切断了网格线就用一个 `patch` + `bg` 设成线色、`thr: 999`、不写文字的项补回。
- 对齐方式照原图（左对齐 start、居中 middle、右对齐 end）；行首、行尾的全角括号和逗号会显得缩进或参差，必要时微调 dx 或换断行位置。
- 不翻译：模型名、Agent、Claude、wiki、文件名 / 目录名 / 页面名、代码样式的编号、纯数字和刻度、文件代号（FY2022 10-K 这类）。这些保留原像素，不遮盖。
- 中文用全角标点，数字和中文之间加空格（“413 个文件”），千分位逗号保留。
- 图里的术语要和正文、图注、alt 一致：先写一份术语表（例：`specs/components-of-agent-memory/GLOSSARY.md`），多人或多个子代理分工时都照它。
- 交付前让没看过过程的人对照原图逐张检查：残留英文、误译、压线、被遮掉的图形。

## 规格字段

规格文件设置 `window.SPEC = { src, items: [...] }`，`src` 相对本目录，坐标一律用原图像素。`render.html?fig=<slug>/figNN[&debug=1][&crop=x0,y0,x1,y1][&orig=1]` 是渲染入口，平时由 `render.py` / `rmac` 调用。

`items` 每项的字段：

| 字段 | 含义 |
| ---- | ---- |
| `r` | `[x0,y0,x1,y1]`，粗略框住要替换的英文（框里不要混进别的线条） |
| `t` | 替换后的文字，`\n` 换行；不写就只遮盖 |
| `size`、`weight` | 字号（原图像素）和字重，字重默认 400 |
| `anchor` | `'start'`、`'middle'` 或 `'end'`，默认 start，对齐原文字迹的左、中、右 |
| `x`、`y` | 直接指定锚点（`y` 是第一行的中线）；不写就跟原文字迹对齐 |
| `dx`、`dy` | 在自动位置上微调 |
| `color` | 文字颜色，默认取原文字迹颜色 |
| `bg` | 遮盖用的底色，默认取框外一圈的中位色 |
| `patch` | `[x0,y0,x1,y1]`，直接指定遮盖范围（默认是字迹外扩 `pad`） |
| `pad` | 字迹外扩像素，默认 6 |
| `thr` | 判定字迹的色差阈值，默认 40 |
| `lh` | 行高倍数，默认 1.3 |
| `mono` | `true` 用等宽字体 |
| `noPatch` | `true` 不遮盖，只写字 |
| `segs` | `[{t, color, weight, ul}]`，单行分段着色（如后半句换色），`ul: true` 给这一段加下划线；`t` 仍写全文 |
| `inpaint` | `{color, tol, grow}`：不整块遮盖，只抹掉 `patch` 内接近 `color` 的字迹再从周围补回。字压在连线上时用，要同时写 `patch`、`x`、`y`、`color` |
| `rot` | 旋转角度（如 -90），以原文字迹中心为锚点居中书写；`x`、`y` 可覆盖锚点 |

`SPEC` 顶层还可以写 `font`（中文字体文件，相对本目录，如 `'fonts/Xiaolai-Regular.ttf'`，不写用 NotoSansSC）和 `latinFont`（英文字体文件，只用于 U+20–7E 的字母、数字和半角标点，中文和全角标点仍用 `font`）。
