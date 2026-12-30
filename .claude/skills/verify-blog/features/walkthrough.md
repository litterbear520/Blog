# MCP step-by-step walkthrough

The walkthrough has step-by-step explanations at the top and a code viewer below. When the reader opens the page, a guide layer shows how to use it, and clicking “跳过” (skip) closes it. The reader moves forward and back step by step with “下一步 →” (next →) and “← 上一步” (← previous), and can also click a step's title directly. At each step, the code viewer switches to the file that step talks about and highlights the lines it covers.

## Sub-features

- `wt-tour`: opening the page shows a guide (with “跳过” (skip) and “下一步” (next) buttons); after clicking “跳过” the guide disappears.
- `wt-next-prev`: “下一步 →” and “← 上一步” move one step at a time, with always only one step expanded; on the first step “← 上一步” is disabled, and on the last step “下一步 →” is disabled.
- `wt-select`: clicking a step's title jumps straight to that step; clicking again collapses it; with focus on the title, Enter expands it again.
- `wt-code-sync`: each step's file and highlighted line numbers match that step's `file`, `line` and `endLine` in `src/data/mcpWalkthroughs/<name>.js`.
- `wt-mobile`: at phone width the page does not overflow horizontally, and every step can be read in full.

## How to get to it (user POV)

- All three walkthrough pages are under “MCP → Model Context Protocol：高级主题 → 核心 MCP 功能” (MCP → Model Context Protocol: Advanced topics → Core MCP features):
  - `/docs/MCP/Model Context Protocol：高级主题/核心 MCP 功能/notifications-walkthrough/`
  - `/docs/MCP/Model Context Protocol：高级主题/核心 MCP 功能/roots-walkthrough/`
  - `/docs/MCP/Model Context Protocol：高级主题/核心 MCP 功能/sampling-walkthrough/`
- Readers click into it from the sidebar or the course page; the walkthrough is in the middle of the page.

## Driving it with agent-browser

Preconditions:

- The evidence directory `E=$PWD/test-results/verify-blog/<time>-walkthrough` (with `doctor.txt` in it) has been created by steps 2 and 3 of SKILL.md, the `verify-blog` session has opened `https://huangsitao.fun/docs/MCP/Model Context Protocol：高级主题/核心 MCP 功能/notifications-walkthrough/?docusaurus-theme=dark`, and `wait --fn '!!document.querySelector("[data-walkthrough-nav]")'` has returned; `V=.claude/skills/verify-blog/scripts`.
- “Read the state” means `$V/ab.sh --session verify-blog eval --stdin < $V/walkthrough-state.js > "$E/state-<step>.json"`. It returns `tour`, `expanded` (the expanded steps, counting from 0), `file`, `focusLines`, `prevDisabled`, `nextDisabled` and `overflowX`.
- Take the expectations from the data file:

  ```bash
  node -e 'import("./tools/data-module.mjs").then(async (m) => { const d = (await m.importDataModule(process.cwd() + "/src/data/mcpWalkthroughs/notifications.js")).default; console.log(JSON.stringify(d.steps.map((s) => ({ title: s.title, file: s.file, line: s.line, endLine: s.endLine ?? s.line })), null, 1)); })' > "$E/expected-steps.json"
  ```

  notifications has 4 steps in total: step 1 is `server.py` line 8, step 2 is `server.py` lines 9 to 15, step 3 is `client.py` lines 11 to 22, step 4 is `client.py` lines 27 to 36.

Steps:

- **Guide.** Read the state into `state-tour.json`: `tour` is `true`, and `expanded` is `[0]`. `$V/show.sh '[data-guided-walkthrough]' >/dev/null`, take screenshot `before.png`. Then `$V/click.sh '[data-guided-walkthrough] button' --text '跳过'`, and wait with `wait --fn '![...document.querySelectorAll("[data-guided-walkthrough] button")].some((b) => b.textContent.trim() === "跳过")'`.
- **First-step boundary.** Read the state: `expanded` is `[0]`, `file` is `server.py`, `focusLines` is `[8]`, and `prevDisabled` is `true`.
- **Next.** `$V/click.sh '[data-walkthrough-nav] button:last-child'`, and wait with `wait --fn 'document.querySelector("[data-walkthrough-step=\"1\"] > button").getAttribute("aria-expanded") === "true"'`. Read the state into `state-step2.json`: `expanded` is `[1]`, `file` is `server.py`, and `focusLines` is 9 to 15. Take screenshot `after-step2.png`.
- **Go to the last step.** Click “下一步 →” twice more, each time waiting for the matching step to expand. Read the state: `expanded` is `[3]`, `file` is `client.py`, `focusLines` is 27 to 36, and `nextDisabled` is `true`.
- **Previous.** `$V/click.sh '[data-walkthrough-nav] button:first-child'`. Read the state: `expanded` is `[2]`, and `focusLines` is 11 to 22.
- **Click a title directly.** `$V/click.sh '[data-walkthrough-step="0"] > button'`: `expanded` becomes `[0]`. Click again: `expanded` is an empty array. Then `$V/ab.sh --session verify-blog focus '[data-walkthrough-step="0"] > button'` and `$V/ab.sh --session verify-blog press Enter`: `expanded` is back to `[0]`.
- **Phone width.** `$V/ab.sh --session verify-blog set viewport 390 844`, then click “下一步 →” once more. Read the state into `state-phone.json`: `expanded` is `[1]`, and `overflowX` is `false`. Take screenshot `after-phone.png`, then switch back to desktop width with `set viewport 1440 1000`.
- **Wrap up.** `$V/ab.sh --session verify-blog errors > "$E/errors.txt"`, which should be empty.

The full check (three lessons × eight screen and theme combinations, and whether glyphs are clipped at each step) is run in CI by `tools/walkthrough-browser.mjs`. When you change walkthrough components or data, CI's screenshots and `results.json` are in that run's artifacts: `gh run download <run id> -p 'walkthrough-*' -D "$E/ci"` (fetching by name prefix also works for rerun runs). The full pre-release results are in `walkthrough-browser-*/walkthrough-local/results.json`, and the live spot checks after deployment are in `walkthrough-live-*/walkthrough-live/` (when only articles and images changed, CI skips the browser steps and there is no such artifact).

## Gotchas

- The guide does not block actions: clicking “下一步 →” without clicking “跳过” still moves the walkthrough forward, and the guide stays where it is. If you do not want the guide in screenshots, skip it first.
- The guide also has a “下一步” button (without an arrow); it belongs to the guide, not the walkthrough. The walkthrough's forward and back use the two buttons in `[data-walkthrough-nav]`.
- A step title button's text ends with a “▶”, so finding it by title text does not match; use `[data-walkthrough-step="N"] > button` (N counts from 0).
- Pressing Enter with focus on an expanded title collapses it; only Enter on a collapsed title expands it.
- Compare highlighted line numbers with the data file, not by eye with the screenshot. `focusLines` are the lines with `data-focus` in the code viewer.
- Changing the viewport width does not require reopening the page; the layout follows.
