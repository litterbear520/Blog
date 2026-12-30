# Copy page and Markdown export

Next to the title of notes, roadmaps and blog posts there is a “复制页面” (Copy page) split button. The left half copies this page's original Markdown to the clipboard and briefly shows “已复制” (Copied) afterwards. The right half, “更多选项” (More options), opens a four-item menu: 复制为 Markdown (Copy as Markdown), 打开 Markdown (Open Markdown), 在 Claude.ai 中对话 (Chat in Claude.ai), 在 ChatGPT 中对话 (Chat in ChatGPT). Every page's Markdown is at “page address + `.md`”, and the site root also has a `/llms.txt` listing all the site's pages.

## Sub-features

- `copy-button`: click “复制页面”; the button shows “已复制”, and the clipboard content is byte-identical to this page's `.md` file.
- `copy-menu`: click “更多选项” to open the menu; the four items, in order, are 复制为 Markdown, 打开 Markdown, 在 Claude.ai 中对话, 在 ChatGPT 中对话; focus is on the first item; Esc closes it, and focus returns to “更多选项”.
- `copy-menu-copy`: choosing “复制为 Markdown” in the menu works the same as `copy-button`.
- `copy-open-md`: choosing “打开 Markdown” opens this page's `.md` in a new tab, with content type `text/markdown`.
- `copy-ask`: choosing “在 Claude.ai 中对话” or “在 ChatGPT 中对话” opens a new tab whose address carries `q=我想讨论这个页面的内容：<本页地址>`; the ChatGPT address also carries `hints=search`.
- `copy-llms`: `/llms.txt` returns 200, content type `text/plain`, starting with `# 小熊的博客`.

## How to get to it (user POV)

- Any note, roadmap or blog post, to the right of the title (below the title when narrower than 1024px). Example: `/docs/python/弱引用`.
- The blog post list and tag pages do not have this button.
- Open `<page address>.md` or `/llms.txt` directly in the address bar.

## Driving it with agent-browser

Preconditions:

- The evidence directory `E=$PWD/test-results/verify-blog/<time>-copy-page` (with `doctor.txt` in it) has been created by steps 2 and 3 of SKILL.md, and the `verify-blog` session has opened `https://huangsitao.fun/docs/python/弱引用/?docusaurus-theme=dark`; `V=.claude/skills/verify-blog/scripts`.
- This page's `.md` has been downloaded as the expectation: `curl -fsS -o "$E/page.md" -w '%{http_code} %{content_type}\n' "https://huangsitao.fun/docs/python/弱引用.md"`, with output `200 text/markdown; charset=utf-8`.
- “Wait for 已复制” means `$V/ab.sh --session verify-blog wait --fn '[...document.querySelectorAll("[data-copy-md-btn] span")].some((s) => s.textContent === "已复制" && getComputedStyle(s).opacity === "1")'`.

Steps:

- **The button appears.** The button is inserted into the page only after this page's `.md` request returns: `$V/show.sh '[data-copy-md-btn] [role=group] button:first-child' >/dev/null` (waits up to 10 seconds); take screenshot `before.png`.
- **Copy.** First install the recorder with `$V/clipboard.sh seed`, then `$V/click.sh '[data-copy-md-btn] [role=group] button:first-child'` (the “复制页面” half), wait for 已复制, and take screenshot `after-copied.png`.
- **Paste it out and check.** `$V/clipboard.sh paste "$E/pasted-button.md"`, then `cmp "$E/pasted-button.md" "$E/page.md" && echo "clipboard == .md"`, with output `clipboard == .md`.
- **Menu.** `$V/click.sh '[data-copy-md-btn] [aria-haspopup=menu]'`, then read the menu:

  ```bash
  $V/ab.sh --session verify-blog eval '({ items: [...document.querySelectorAll("[data-copy-md-btn] [role=menuitem]")].map((i) => i.textContent.trim()), focus: document.activeElement.textContent.trim() })' > "$E/state-menu.json"
  ```

  `items` has four entries, in the order above; `focus` is “复制为 Markdown”. Take screenshot `after-menu.png`. Press `$V/ab.sh --session verify-blog press Escape`: `[data-copy-md-btn] [role=menu]` disappears, and `document.activeElement.getAttribute("aria-haspopup")` is `"menu"`.
- **Copy from the menu.** First wait for the previous “已复制” to disappear (put `!` in front of the “wait for 已复制” condition), then `$V/clipboard.sh seed`, open the menu, `$V/click.sh '[data-copy-md-btn] [role=menuitem]' --text '复制为 Markdown'`, and wait for 已复制. `$V/clipboard.sh paste "$E/pasted-menu.md"` is byte-identical to `page.md`.
- **Open Markdown.** Open the menu, `$V/click.sh '[data-copy-md-btn] [role=menuitem]' --text '打开 Markdown'`. `$V/ab.sh --session verify-blog tab` lists two tabs; the current one (marked `→`) is the new one, and its address ends with `/docs/python/%E5%BC%B1%E5%BC%95%E7%94%A8.md`. Close it with `$V/ab.sh --session verify-blog tab close`, then confirm with `tab` that you are back on the original page.
- **Take this page to Claude.ai.** Open the menu, `$V/click.sh '[data-copy-md-btn] [role=menuitem]' --text '在 Claude.ai 中对话'`, and read the new tab's address:

  ```bash
  $V/ab.sh --session verify-blog get url | python3 -I -c 'import sys, urllib.parse as u; print(u.unquote(sys.stdin.read().strip()))' > "$E/ask-claude.txt"
  ```

  The content is `https://claude.ai/new?q=我想讨论这个页面的内容：https://huangsitao.fun/docs/python/弱引用`. `tab close` right after reading. Do the same for the ChatGPT item, saved as `ask-chatgpt.txt`, whose content starts with `https://chatgpt.com/?hints=search&q=我想讨论这个页面的内容：`.
- **llms.txt.** `curl -fsS -o "$E/llms.txt" -w '%{http_code} %{content_type}\n' https://huangsitao.fun/llms.txt`: `200 text/plain; charset=utf-8`, and the first line is `# 小熊的博客`.
- **Wrap up.** `$V/ab.sh --session verify-blog errors > "$E/errors.txt"`, which should be empty.

## Gotchas

- The headless browser on the Mac does not let pages read or write the clipboard: `clipboard read` and `write` both report `NotAllowedError`, Ctrl+V crashes the page to `about:blank`, and Cmd+V pastes nothing. `clipboard.sh seed` replaces the page's `navigator.clipboard.writeText` / `write` with a recorder; the button runs its own copy code as usual, and `paste` reads out the recorded text. This verifies what the button writes to the clipboard; whether a real browser grants clipboard permission cannot be verified. The Mac's system clipboard is never touched.
- `seed` before every copy: the recorder lives only in the current page and is gone after navigation; `seed` also clears what was recorded last time, so content in the paste proves it was written by this click.
- The “复制页面” button hides a “已复制” text, normally transparent. Finding this button by text (`--text '复制页面'`) does not match; use `button:first-child`.
- The button appears only on pages that have a `.md`, and the `.md` is generated at build time: the development server (`npm start`) has no such button.
- The `.md` address is the page address with the trailing `/` removed, plus `.md`.
- Blocking external requests (`network route … --abort`) does not work for newly opened tabs; the Claude.ai page still loads (usually stopping at a Cloudflare check page). Only read the address, close it right after reading, and do not act on the external site.
