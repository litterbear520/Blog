# 图片放大

正文里被缩小显示的图片，右上角有一个放大按钮。读者点它，图片以原尺寸显示在一个全屏弹层里，长图可以在弹层里滚动。按 Esc、点右上角的“关闭”或者点图片以外的空白处，弹层关闭。课文里用 `Diagram` 画的配图也有同样的放大按钮。

## Sub-features

- `zoom-open`：点“放大图片”，打开一个 `dialog`，可读名称是“放大查看：<图片的 alt>”，里面的图片按原图宽度显示。
- `zoom-close-esc`：按 Esc 关闭弹层。
- `zoom-close-button`：点弹层右上角的“关闭”。
- `zoom-close-backdrop`：点图片以外的空白处关闭。
- `zoom-diagram`：`Diagram` 配图的按钮叫“放大查看这张图”，弹层的可读名称是“放大查看：<图的标题>”。

## How to get to it (user POV)

- 博文 `/blog/all-code-is-slop` 的正文图都能放大，第一张就在开头。
- `Diagram` 配图的例子：`/docs/AI编程/pstack 使用指南/poteto-mode`。
- 桌面端鼠标移到图上按钮才显示，触屏一直显示。

## Driving it with agent-browser

前提：

- 照 SKILL.md 第 2、3 步建好证据目录 `E=$PWD/test-results/verify-blog/<时间>-image-zoom`（里面有 `doctor.txt`），`verify-blog` 会话打开了 `https://huangsitao.fun/blog/all-code-is-slop?docusaurus-theme=dark`；`V=.claude/skills/verify-blog/scripts`。
- “读弹层”指：

  ```bash
  agent-browser --session verify-blog eval '(() => { const d = document.querySelector("dialog[open]"); const i = d?.querySelector("img"); return { open: !!d, label: d?.getAttribute("aria-label") ?? null, img: i ? i.currentSrc.split("/").pop() : null, natural: i?.naturalWidth ?? null, shown: i ? Math.round(i.getBoundingClientRect().width) : null }; })()' > "$E/state-<步骤>.json"
  ```

步骤：

- **放大。** `$V/show.sh 'button[aria-label="放大图片"]' >/dev/null`（按钮要等图片加载完才出现，`show.sh` 最多等 10 秒），截图 `before.png`。`$V/click.sh 'button[aria-label="放大图片"]'`，等 `wait --fn '!!document.querySelector("dialog[open]")'`。读弹层存成 `state-open.json`：`open` 是 `true`，`label` 以“放大查看：”开头，后面是第一张图的 alt；`shown` 接近 `natural`，并且比正文里同一张图显示得大。截图 `after-open.png`。
- **Esc 关闭。** `agent-browser --session verify-blog press Escape`。读弹层：`open` 是 `false`。
- **“关闭”按钮。** 再放大一次，`$V/click.sh 'dialog[open] button[aria-label="关闭"]'`。读弹层：`open` 是 `false`。
- **点空白处关闭。** 再放大一次，在视口左边缘点一下：`agent-browser --session verify-blog mouse move 8 500`、`mouse down`、`mouse up`。读弹层：`open` 是 `false`。
- **Diagram 配图。** 打开 `https://huangsitao.fun/docs/AI编程/pstack 使用指南/poteto-mode?docusaurus-theme=dark`，`$V/click.sh 'button[aria-label="放大查看这张图"]'`，等弹层出现：`label` 以“放大查看”开头。截图 `after-diagram.png`，按 Esc 关闭。
- **收尾。** `agent-browser --session verify-blog errors > "$E/errors.txt"`，应为空。

## Gotchas

- 只有原图比显示尺寸大时才有放大按钮，而且要等图片加载完才判断。图片滚到视口附近才加载，所以刚打开页面时只有开头几张图有按钮。要放大后面的某张图，先把它滚进视口（`$V/show.sh 'article img[alt^="<alt 开头>"]'`），再等它的按钮出现。要数整页的按钮，先逐张滚进视口、等加载完再数。
- 弹层是原生 `dialog`，打开时背后的页面不能点；放大第二次之前确认上一次已经关掉。
- `Diagram` 弹层里放的是 SVG，没有 `img`，所以“读弹层”里图片相关的字段是 `null`，只核对 `open` 和 `label`。
