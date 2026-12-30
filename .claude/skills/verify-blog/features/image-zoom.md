# Image zoom

Images shown scaled down in the body have a zoom button at the top right. When the reader clicks it, the image is shown at its original size in a full-screen popup, and long images can scroll inside the popup. Pressing Esc, clicking “关闭” (Close) at the top right, or clicking the empty space outside the image closes the popup. Figures drawn with `Diagram` in lessons have the same zoom button.

## Sub-features

- `zoom-open`: clicking “放大图片” (Zoom image) opens a `dialog` whose readable name is “放大查看：<图片的 alt>” (zoomed view: <image alt>), with the image inside shown at the original image's width.
- `zoom-close-esc`: Esc closes the popup.
- `zoom-close-button`: click “关闭” at the popup's top right.
- `zoom-close-backdrop`: clicking the empty space outside the image closes it.
- `zoom-diagram`: the button of a `Diagram` figure is called “放大查看这张图” (zoom into this figure), and the popup's readable name is “放大查看：<图的标题>” (zoomed view: <figure title>).

## How to get to it (user POV)

- All body images of the blog post `/blog/all-code-is-slop` can be zoomed; the first one is right at the start.
- An example of a `Diagram` figure: `/docs/AI编程/pstack 使用指南/poteto-mode`.
- On desktop the button shows only when the mouse is over the image; on touch screens it always shows.

## Driving it with agent-browser

Preconditions:

- The evidence directory `E=$PWD/test-results/verify-blog/<time>-image-zoom` (with `doctor.txt` in it) has been created by steps 2 and 3 of SKILL.md, and the `verify-blog` session has opened `https://huangsitao.fun/blog/all-code-is-slop?docusaurus-theme=dark`; `V=.claude/skills/verify-blog/scripts`.
- “Read the popup” means:

  ```bash
  $V/ab.sh --session verify-blog eval '(() => { const d = document.querySelector("dialog[open]"); const i = d?.querySelector("img"); return { open: !!d, label: d?.getAttribute("aria-label") ?? null, img: i ? i.currentSrc.split("/").pop() : null, natural: i?.naturalWidth ?? null, shown: i ? Math.round(i.getBoundingClientRect().width) : null }; })()' > "$E/state-<步骤>.json"
  ```

Steps:

- **Zoom.** `$V/show.sh 'button[aria-label="放大图片"]' >/dev/null` (the button appears only after the image has loaded; `show.sh` waits up to 10 seconds), take screenshot `before.png`. `$V/click.sh 'button[aria-label="放大图片"]'`, then wait with `wait --fn '!!document.querySelector("dialog[open]")'`. Read the popup into `state-open.json`: `open` is `true`, `label` starts with “放大查看：” followed by the first image's alt; `shown` is close to `natural`, and larger than the same image shown in the body. Take screenshot `after-open.png`.
- **Close with Esc.** `$V/ab.sh --session verify-blog press Escape`. Read the popup: `open` is `false`.
- **The “关闭” button.** Zoom once more, then `$V/click.sh 'dialog[open] button[aria-label="关闭"]'`. Read the popup: `open` is `false`.
- **Close by clicking empty space.** Zoom once more, then click once at the left edge of the viewport: `$V/ab.sh --session verify-blog mouse move 8 500`, `mouse down`, `mouse up`. Read the popup: `open` is `false`.
- **Diagram figure.** Open `https://huangsitao.fun/docs/AI编程/pstack 使用指南/poteto-mode?docusaurus-theme=dark`, `$V/click.sh 'button[aria-label="放大查看这张图"]'`, and wait for the popup to appear: `label` starts with “放大查看”. Take screenshot `after-diagram.png`, and close with Esc.
- **Wrap up.** `$V/ab.sh --session verify-blog errors > "$E/errors.txt"`, which should be empty.

## Gotchas

- There is a zoom button only when the original image is larger than its displayed size, and this is decided only after the image has loaded. Images load only when scrolled near the viewport, so right after opening the page only the first few images have buttons. To zoom a later image, first scroll it into the viewport (`$V/show.sh 'article img[alt^="<alt prefix>"]'`), then wait for its button to appear. To count the buttons on the whole page, first scroll each image into the viewport and wait for it to load, then count.
- The popup is a native `dialog`; while it is open the page behind cannot be clicked; before zooming a second time, confirm the previous one has closed.
- A `Diagram` popup holds an SVG, with no `img`, so the image-related fields in “read the popup” are `null`; check only `open` and `label`.
