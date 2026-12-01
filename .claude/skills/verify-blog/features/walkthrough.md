# MCP 分步演练

演练上面是分步说明，下面是代码查看器。读者打开页面时有一层引导，提示怎么用，点“跳过”关掉。读者按“下一步 →”和“← 上一步”逐步前进后退，也可以直接点某一步的标题。每到一步，代码查看器切到这一步讲的文件，并高亮讲到的那几行。

## Sub-features

- `wt-tour`：打开页面时有引导（“跳过”和“下一步”按钮），点“跳过”后引导消失。
- `wt-next-prev`：“下一步 →”和“← 上一步”一次走一步，始终只展开一步；在第一步时“← 上一步”不可用，在最后一步时“下一步 →”不可用。
- `wt-select`：点某一步的标题直接跳到那一步；再点一次收起；焦点在标题上时按 Enter 重新展开。
- `wt-code-sync`：每一步的文件和高亮行号与 `src/data/mcpWalkthroughs/<名字>.js` 里这一步的 `file`、`line`、`endLine` 一致。
- `wt-mobile`：手机宽度下页面不横向溢出，每一步都能完整读到。

## How to get to it (user POV)

- 三个演练页都在“MCP → Model Context Protocol：高级主题 → 核心 MCP 功能”下：
  - `/docs/MCP/Model Context Protocol：高级主题/核心 MCP 功能/notifications-walkthrough/`
  - `/docs/MCP/Model Context Protocol：高级主题/核心 MCP 功能/roots-walkthrough/`
  - `/docs/MCP/Model Context Protocol：高级主题/核心 MCP 功能/sampling-walkthrough/`
- 读者在侧边栏或课程页里点进去，页面中部就是演练。

## Driving it with agent-browser

前提：

- 照 SKILL.md 第 2、3 步建好证据目录 `E=$PWD/test-results/verify-blog/<时间>-walkthrough`（里面有 `doctor.txt`），`verify-blog` 会话打开了 `https://huangsitao.fun/docs/MCP/Model Context Protocol：高级主题/核心 MCP 功能/notifications-walkthrough/?docusaurus-theme=dark`，并且 `wait --fn '!!document.querySelector("[data-walkthrough-nav]")'` 已返回；`V=.claude/skills/verify-blog/scripts`。
- “读状态”指 `agent-browser --session verify-blog eval --stdin < $V/walkthrough-state.js > "$E/state-<步骤>.json"`。它返回 `tour`、`expanded`（展开的步，从 0 数）、`file`、`focusLines`、`prevDisabled`、`nextDisabled`、`overflowX`。
- 预期从数据文件取：

  ```bash
  node -e 'import("./tools/data-module.mjs").then(async (m) => { const d = (await m.importDataModule(process.cwd() + "/src/data/mcpWalkthroughs/notifications.js")).default; console.log(JSON.stringify(d.steps.map((s) => ({ title: s.title, file: s.file, line: s.line, endLine: s.endLine ?? s.line })), null, 1)); })' > "$E/expected-steps.json"
  ```

  notifications 一共 4 步：第 1 步 `server.py` 第 8 行，第 2 步 `server.py` 第 9 到 15 行，第 3 步 `client.py` 第 11 到 22 行，第 4 步 `client.py` 第 27 到 36 行。

步骤：

- **引导。** 读状态存成 `state-tour.json`：`tour` 是 `true`，`expanded` 是 `[0]`。`$V/show.sh '[data-guided-walkthrough]' >/dev/null`，截图 `before.png`。然后 `$V/click.sh '[data-guided-walkthrough] button' --text '跳过'`，等 `wait --fn '![...document.querySelectorAll("[data-guided-walkthrough] button")].some((b) => b.textContent.trim() === "跳过")'`。
- **第一步的边界。** 读状态：`expanded` 是 `[0]`，`file` 是 `server.py`，`focusLines` 是 `[8]`，`prevDisabled` 是 `true`。
- **下一步。** `$V/click.sh '[data-walkthrough-nav] button:last-child'`，等 `wait --fn 'document.querySelector("[data-walkthrough-step=\"1\"] > button").getAttribute("aria-expanded") === "true"'`。读状态存成 `state-step2.json`：`expanded` 是 `[1]`，`file` 是 `server.py`，`focusLines` 是 9 到 15。截图 `after-step2.png`。
- **走到最后一步。** 再点两次“下一步 →”，每次等对应的步展开。读状态：`expanded` 是 `[3]`，`file` 是 `client.py`，`focusLines` 是 27 到 36，`nextDisabled` 是 `true`。
- **上一步。** `$V/click.sh '[data-walkthrough-nav] button:first-child'`。读状态：`expanded` 是 `[2]`，`focusLines` 是 11 到 22。
- **直接点标题。** `$V/click.sh '[data-walkthrough-step="0"] > button'`：`expanded` 变成 `[0]`。再点一次：`expanded` 是空数组。然后 `agent-browser --session verify-blog focus '[data-walkthrough-step="0"] > button'`、`agent-browser --session verify-blog press Enter`：`expanded` 回到 `[0]`。
- **手机宽度。** `agent-browser --session verify-blog set viewport 390 844`，再点一次“下一步 →”。读状态存成 `state-phone.json`：`expanded` 是 `[1]`，`overflowX` 是 `false`。截图 `after-phone.png`，然后 `set viewport 1440 1000` 换回桌面宽度。
- **收尾。** `agent-browser --session verify-blog errors > "$E/errors.txt"`，应为空。

全量检查（三课 × 八种屏幕和主题、每步的字形是否被裁切）由 `tools/walkthrough-browser.mjs` 在 CI 里跑。改了演练相关的组件或数据时，CI 的截图和 `results.json` 在这次运行的产物里：`gh run download <run id> -p 'walkthrough-*' -D "$E/ci"`（按名字前缀取，重跑过的 run 也能取到）。上线前的全量结果在 `walkthrough-browser-*/walkthrough-local/results.json`，部署后的线上抽查在 `walkthrough-live-*/walkthrough-live/`（只改了文章、图片时 CI 会跳过浏览器步骤，没有这个产物）。

## Gotchas

- 引导不挡操作：没点“跳过”时点“下一步 →”，演练照样前进，引导还留在原处。截图里不想要引导，就先跳过。
- 引导里也有一个“下一步”按钮（没有箭头），它属于引导，不是演练。演练的前进后退用 `[data-walkthrough-nav]` 里的两个按钮。
- 步骤标题按钮的文字末尾带一个“▶”，按标题文字找它会对不上，用 `[data-walkthrough-step="N"] > button`（N 从 0 数）。
- 焦点在已展开的标题上按 Enter 会把它收起，在收起的标题上按 Enter 才展开。
- 高亮行号要和数据文件比较，不和截图目测比较。`focusLines` 是代码查看器里带 `data-focus` 的行。
- 换视口宽度不用重新打开页面，布局会跟着变。
