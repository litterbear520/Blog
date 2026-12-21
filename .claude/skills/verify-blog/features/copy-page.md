# 复制页面与 Markdown 导出

笔记、路线和博文的标题旁边有一个“复制页面”分体按钮。左半边把本页的 Markdown 原文复制到剪贴板，复制后短暂显示“已复制”。右半边“更多选项”打开一个四项菜单：复制为 Markdown、打开 Markdown、在 Claude.ai 中对话、在 ChatGPT 中对话。每一页的 Markdown 都放在“页面地址 + `.md`”，站点根目录还有一份 `/llms.txt` 列出全站页面。

## Sub-features

- `copy-button`：点“复制页面”，按钮显示“已复制”，剪贴板里的内容和本页 `.md` 文件逐字节相同。
- `copy-menu`：点“更多选项”打开菜单，四项依次是复制为 Markdown、打开 Markdown、在 Claude.ai 中对话、在 ChatGPT 中对话；焦点在第一项；按 Esc 关闭，焦点回到“更多选项”。
- `copy-menu-copy`：菜单里选“复制为 Markdown”，效果和 `copy-button` 一样。
- `copy-open-md`：选“打开 Markdown”，新标签页打开本页的 `.md`，内容类型是 `text/markdown`。
- `copy-ask`：选“在 Claude.ai 中对话”或“在 ChatGPT 中对话”，新标签页的地址带着 `q=我想讨论这个页面的内容：<本页地址>`；ChatGPT 的地址还带 `hints=search`。
- `copy-llms`：`/llms.txt` 返回 200，内容类型 `text/plain`，开头是 `# 小熊的博客`。

## How to get to it (user POV)

- 任一篇笔记、路线或博文，标题右边（窄于 1024px 时在标题下面）。例子：`/docs/python/弱引用`。
- 博文列表、标签页上没有这个按钮。
- 直接在地址栏打开 `<页面地址>.md` 或 `/llms.txt`。

## Driving it with agent-browser

前提：

- 照 SKILL.md 第 2、3 步建好证据目录 `E=$PWD/test-results/verify-blog/<时间>-copy-page`（里面有 `doctor.txt`），`verify-blog` 会话打开了 `https://huangsitao.fun/docs/python/弱引用/?docusaurus-theme=dark`；`V=.claude/skills/verify-blog/scripts`。
- 本页的 `.md` 已下载作预期：`curl -fsS -o "$E/page.md" -w '%{http_code} %{content_type}\n' "https://huangsitao.fun/docs/python/弱引用.md"`，输出 `200 text/markdown; charset=utf-8`。
- “等已复制”指 `$V/ab.sh --session verify-blog wait --fn '[...document.querySelectorAll("[data-copy-md-btn] span")].some((s) => s.textContent === "已复制" && getComputedStyle(s).opacity === "1")'`。

步骤：

- **按钮出现。** 按钮要等本页的 `.md` 请求回来才插进页面：`$V/show.sh '[data-copy-md-btn] [role=group] button:first-child' >/dev/null`（最多等 10 秒），截图 `before.png`。
- **复制。** `$V/clipboard.sh seed` 先装上记录器，再 `$V/click.sh '[data-copy-md-btn] [role=group] button:first-child'`（“复制页面”那半边），等已复制，截图 `after-copied.png`。
- **粘贴出来核对。** `$V/clipboard.sh paste "$E/pasted-button.md"`，然后 `cmp "$E/pasted-button.md" "$E/page.md" && echo "clipboard == .md"`，输出 `clipboard == .md`。
- **菜单。** `$V/click.sh '[data-copy-md-btn] [aria-haspopup=menu]'`，读菜单：

  ```bash
  $V/ab.sh --session verify-blog eval '({ items: [...document.querySelectorAll("[data-copy-md-btn] [role=menuitem]")].map((i) => i.textContent.trim()), focus: document.activeElement.textContent.trim() })' > "$E/state-menu.json"
  ```

  `items` 是四项，顺序同上；`focus` 是“复制为 Markdown”。截图 `after-menu.png`。按 `$V/ab.sh --session verify-blog press Escape`：`[data-copy-md-btn] [role=menu]` 消失，`document.activeElement.getAttribute("aria-haspopup")` 是 `"menu"`。
- **菜单里复制。** 先等上一次的“已复制”消失（把“等已复制”的条件前面加 `!`），再 `$V/clipboard.sh seed`，打开菜单，`$V/click.sh '[data-copy-md-btn] [role=menuitem]' --text '复制为 Markdown'`，等已复制。`$V/clipboard.sh paste "$E/pasted-menu.md"`，和 `page.md` 逐字节相同。
- **打开 Markdown。** 打开菜单，`$V/click.sh '[data-copy-md-btn] [role=menuitem]' --text '打开 Markdown'`。`$V/ab.sh --session verify-blog tab` 列出两个标签页，当前页（带 `→`）是新的那个，地址以 `/docs/python/%E5%BC%B1%E5%BC%95%E7%94%A8.md` 结尾。`$V/ab.sh --session verify-blog tab close` 关掉它，再 `tab` 确认回到原页。
- **带着本页去 Claude.ai。** 打开菜单，`$V/click.sh '[data-copy-md-btn] [role=menuitem]' --text '在 Claude.ai 中对话'`，读新标签页的地址：

  ```bash
  $V/ab.sh --session verify-blog get url | python3 -I -c 'import sys, urllib.parse as u; print(u.unquote(sys.stdin.read().strip()))' > "$E/ask-claude.txt"
  ```

  内容是 `https://claude.ai/new?q=我想讨论这个页面的内容：https://huangsitao.fun/docs/python/弱引用`。读完立刻 `tab close`。ChatGPT 那一项同样做，存成 `ask-chatgpt.txt`，内容以 `https://chatgpt.com/?hints=search&q=我想讨论这个页面的内容：` 开头。
- **llms.txt。** `curl -fsS -o "$E/llms.txt" -w '%{http_code} %{content_type}\n' https://huangsitao.fun/llms.txt`：`200 text/plain; charset=utf-8`，第一行是 `# 小熊的博客`。
- **收尾。** `$V/ab.sh --session verify-blog errors > "$E/errors.txt"`，应为空。

## Gotchas

- Mac 上的无头浏览器不给页面读写剪贴板：`clipboard read` 和 `write` 都报 `NotAllowedError`，Ctrl+V 会让页面崩成 `about:blank`，Cmd+V 粘贴出来是空的。`clipboard.sh seed` 把页面的 `navigator.clipboard.writeText` / `write` 换成记录器，按钮照常走自己的复制代码，`paste` 读出记下的文字。这样验证的是按钮写进剪贴板的内容，真实浏览器给不给剪贴板权限验证不到。Mac 的系统剪贴板不会被碰到。
- 每次复制前都要 `seed`：记录器只在当前页面里，换页就没了；`seed` 也清掉上一次记下的内容，粘贴出来有内容才证明是这次点击写进去的。
- “复制页面”按钮里藏着一段“已复制”文字，平时透明。按文字找这个按钮（`--text '复制页面'`）对不上，用 `button:first-child`。
- 按钮只在有 `.md` 的页面出现，`.md` 是构建时生成的：开发服务器（`npm start`）上没有这个按钮。
- `.md` 的地址是页面地址去掉末尾的 `/` 再加 `.md`。
- 拦截外部请求（`network route … --abort`）对新开的标签页不起作用，Claude.ai 那页照样会加载（通常停在 Cloudflare 验证页）。只读地址，读完马上关掉，不在外部网站上操作。
