# 代码块运行按钮

带预录输出的代码块右上角有一个 ▷ 运行按钮。读者点它，代码块下面展开“运行输出”面板。面板先显示“运行中…”，再一行行打出作者在本地实跑录下的输出，最后在底栏写进程怎么结束。再点同一个按钮，面板收起。

## Sub-features

- `run-open`：点运行按钮展开面板，输出和正文里 `output` 围栏的内容逐行一致。
- `run-status`：底栏写进程的结局，对应围栏 meta：`exit=N` 是“进程退出，退出码 N”，`empty` 是“没有任何输出，进程退出”，`hang` 是“进程未退出，需要 Ctrl + C 终止”。
- `run-highlight`：围栏 meta 写了 `{3,7-9}` 这样的范围时，这几行输出高亮。
- `run-wrap`：底栏的“自动换行”按钮切换长行折行，按下后名字变成“取消自动换行”。
- `run-collapse`：展开后按钮名字变成“收起输出”，点它面板消失。

## How to get to it (user POV)

- 打开任一篇带 `run` 代码块的页面，比如 `/docs/python/弱引用`，一共 7 个运行按钮。第 2 块的输出高亮第 3 行；第 4 块以退出码 1 结束，高亮第 13 行。
- 桌面端鼠标移到代码块上按钮才显示，触屏一直显示。
- 键盘：Tab 到“运行（显示预录输出）”按钮，按 Enter。
- `hang` 和 `empty` 的例子在 `/docs/python/queue`：第 4 块和第 5 块不退出，第 6 块没有输出。

## Driving it with agent-browser

前提：

- 照 SKILL.md 第 2、3 步建好证据目录 `E=$PWD/test-results/verify-blog/<时间>-run-output`（里面有 `doctor.txt`），`verify-blog` 会话打开了 `https://huangsitao.fun/docs/python/弱引用/?docusaurus-theme=dark`；`V=.claude/skills/verify-blog/scripts`。
- “读状态”指下面这条命令，每次存成一个新文件。它返回按钮数和每个已展开面板的 `lines`、`highlighted`、`foot`、`wrap`：

  ```bash
  agent-browser --session verify-blog eval --stdin < $V/run-output-state.js > "$E/state-<步骤>.json"
  ```

- 预期输出从源文件取，`n` 是这一页第几个 `output` 围栏（从 1 数）：

  ```bash
  awk -v n=1 '/^```output/ { if (++k == n) { f = 1; next } } f && /^```/ { exit } f' docs/python/弱引用.md > "$E/expected-1.txt"
  ```

步骤（`RB='button[aria-label="运行（显示预录输出）"]'`）：

- **起点。** 读状态存成 `state-before.json`：`runButtons` 是 7，`panels` 是空数组。`$V/show.sh "$RB" >/dev/null`，截图 `before.png`。
- **运行。** `$V/click.sh "$RB"`，然后等打完：`agent-browser --session verify-blog wait --fn '!!document.querySelector(".run-output__foot")'`。读状态存成 `state-open.json`：只有一个面板，`foot` 是“进程退出，退出码 0”，`highlighted` 是空数组，`runButtons` 变成 6。
- **核对输出。** 面板的 `lines` 要和 `expected-1.txt` 逐行相同：

  ```bash
  python3 -I -c 'import json,sys; s=json.load(open(sys.argv[1])); e=open(sys.argv[2]).read().rstrip("\n").split("\n"); print("lines match" if s["panels"][0]["lines"]==e else "MISMATCH")' "$E/state-open.json" "$E/expected-1.txt"
  ```

  输出 `lines match`。`$V/show.sh '[role=region][aria-label="运行输出"]' >/dev/null`，截图 `after-open.png`。
- **自动换行。** `$V/click.sh 'button[aria-label="自动换行"]'`。读状态存成 `state-wrap.json`：`wrap` 是 `"true"`。
- **收起。** `$V/click.sh 'button[aria-label="收起输出"]'`。读状态存成 `state-collapse.json`：`panels` 是空数组，`runButtons` 回到 7。
- **高亮行。** `$V/click.sh "$RB" 1`（第 2 块），等底栏出现，读状态存成 `state-highlight.json`：`highlighted` 是 `[3]`，第 3 行是 `{}`，`foot` 是“进程退出，退出码 0”。把面板摆到正中，截图 `after-highlight.png`。然后 `$V/click.sh 'button[aria-label="收起输出"]'`。
- **非零退出码。** `$V/click.sh "$RB" 3`（第 4 块），等底栏出现，读状态存成 `state-exit1.json`：`foot` 是“进程退出，退出码 1”，`highlighted` 是 `[13]`，第 13 行是 `TypeError: cannot create weak reference to 'int' object`。把面板摆到正中，截图 `after-exit1.png`。然后 `agent-browser --session verify-blog snapshot -s '[role=region][aria-label="运行输出"]' > "$E/after.aria.txt"`，`errors > "$E/errors.txt"`，`errors.txt` 应为空。
- **不退出。** `agent-browser --session verify-blog open "https://huangsitao.fun/docs/python/queue/?docusaurus-theme=dark"`，等 `article h1`。`$V/click.sh "$RB" 3`（第 4 块），等底栏出现，读状态存成 `state-hang.json`：`foot` 是“进程未退出，需要 Ctrl + C 终止”，`lines` 和 `docs/python/queue.md` 第 4 个 `output` 围栏逐行相同（`awk -v n=4 …` 取预期）。截图 `after-hang.png`，然后收起。
- **没有输出。** `$V/click.sh "$RB" 5`（第 6 块），等底栏出现，读状态存成 `state-empty.json`：`lines` 是空数组，`foot` 是“没有任何输出，进程退出”。截图 `after-empty.png`。
- **收尾。** `agent-browser --session verify-blog errors >> "$E/errors.txt"`，`errors.txt` 应仍为空。

## Gotchas

- 面板是逐行打出来的。要等 `.run-output__foot` 出现再读状态，否则只读到前几行。
- 展开后，按钮的可读名称从“运行（显示预录输出）”变成“收起输出”，所以 `"$RB" N` 数的是还没展开的按钮。先收起前一个，再数下一个；序号从 0 数。
- 输出里的空行在页面上渲染成一个空格。`run-output-state.js` 已经把它换回空字符串，自己写比较时也要换。
- 预期值以正文源文件为准。改了正文的输出又没部署时，线上和源文件对不上，这是没部署，不是功能坏了。
