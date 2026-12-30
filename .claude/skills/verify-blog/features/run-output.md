# Code block run button

Code blocks with pre-recorded output have a ▷ run button at the top right. When the reader clicks it, a “运行输出” (run output) panel expands below the code block. The panel first shows “运行中…” (running…), then types out line by line the output the author recorded from a real local run, and finally writes in its footer how the process ended. Clicking the same button again collapses the panel.

## Sub-features

- `run-open`: clicking the run button expands the panel, and the output matches the content of the body's `output` fence line by line.
- `run-status`: the footer says how the process ended, matching the fence meta: `exit=N` is “进程退出，退出码 N” (process exited, exit code N), `empty` is “没有任何输出，进程退出” (no output, process exited), `hang` is “进程未退出，需要 Ctrl + C 终止” (process did not exit, needs Ctrl + C to stop).
- `run-highlight`: when the fence meta gives a range like `{3,7-9}`, those output lines are highlighted.
- `run-wrap`: the footer's “自动换行” (auto wrap) button toggles wrapping of long lines; after pressing, its name becomes “取消自动换行” (turn off auto wrap).
- `run-collapse`: after expanding, the button's name becomes “收起输出” (collapse output), and clicking it makes the panel disappear.

## How to get to it (user POV)

- Open any page with `run` code blocks, such as `/docs/python/弱引用`, which has 7 run buttons in total. Block 2's output highlights line 3; block 4 ends with exit code 1 and highlights line 13.
- On desktop the button shows only when the mouse is over the code block; on touch screens it always shows.
- Keyboard: Tab to the “运行（显示预录输出）” (run (show pre-recorded output)) button and press Enter.
- Examples of `hang` and `empty` are in `/docs/python/queue`: blocks 4 and 5 do not exit, and block 6 has no output.

## Driving it with agent-browser

Preconditions:

- The evidence directory `E=$PWD/test-results/verify-blog/<time>-run-output` (with `doctor.txt` in it) has been created by steps 2 and 3 of SKILL.md, and the `verify-blog` session has opened `https://huangsitao.fun/docs/python/弱引用/?docusaurus-theme=dark`; `V=.claude/skills/verify-blog/scripts`.
- “Read the state” means the command below, saved as a new file each time. It returns the number of buttons, and `lines`, `highlighted`, `foot` and `wrap` for each expanded panel:

  ```bash
  $V/ab.sh --session verify-blog eval --stdin < $V/run-output-state.js > "$E/state-<步骤>.json"
  ```

- Take the expected output from the source file; `n` is which `output` fence of this page it is (counting from 1):

  ```bash
  awk -v n=1 '/^```output/ { if (++k == n) { f = 1; next } } f && /^```/ { exit } f' docs/python/弱引用.md > "$E/expected-1.txt"
  ```

Steps (`RB='button[aria-label="运行（显示预录输出）"]'`):

- **Starting point.** Read the state into `state-before.json`: `runButtons` is 7, and `panels` is an empty array. `$V/show.sh "$RB" >/dev/null`, take screenshot `before.png`.
- **Run.** `$V/click.sh "$RB"`, then wait for the typing to finish: `$V/ab.sh --session verify-blog wait --fn '!!document.querySelector(".run-output__foot")'`. Read the state into `state-open.json`: there is only one panel, `foot` is “进程退出，退出码 0”, `highlighted` is an empty array, and `runButtons` becomes 6.
- **Check the output.** The panel's `lines` must match `expected-1.txt` line by line:

  ```bash
  python3 -I -c 'import json,sys; s=json.load(open(sys.argv[1])); e=open(sys.argv[2]).read().rstrip("\n").split("\n"); print("lines match" if s["panels"][0]["lines"]==e else "MISMATCH")' "$E/state-open.json" "$E/expected-1.txt"
  ```

  Output: `lines match`. `$V/show.sh '[role=region][aria-label="运行输出"]' >/dev/null`, take screenshot `after-open.png`.
- **Auto wrap.** `$V/click.sh 'button[aria-label="自动换行"]'`. Read the state into `state-wrap.json`: `wrap` is `"true"`.
- **Collapse.** `$V/click.sh 'button[aria-label="收起输出"]'`. Read the state into `state-collapse.json`: `panels` is an empty array, and `runButtons` is back to 7.
- **Highlighted lines.** `$V/click.sh "$RB" 1` (block 2), wait for the footer to appear, and read the state into `state-highlight.json`: `highlighted` is `[3]`, line 3 is `{}`, and `foot` is “进程退出，退出码 0”. Put the panel in the center and take screenshot `after-highlight.png`. Then `$V/click.sh 'button[aria-label="收起输出"]'`.
- **Non-zero exit code.** `$V/click.sh "$RB" 3` (block 4), wait for the footer to appear, and read the state into `state-exit1.json`: `foot` is “进程退出，退出码 1”, `highlighted` is `[13]`, and line 13 is `TypeError: cannot create weak reference to 'int' object`. Put the panel in the center and take screenshot `after-exit1.png`. Then `$V/ab.sh --session verify-blog snapshot -s '[role=region][aria-label="运行输出"]' > "$E/after.aria.txt"` and `errors > "$E/errors.txt"`; `errors.txt` should be empty.
- **Does not exit.** `$V/ab.sh --session verify-blog open "https://huangsitao.fun/docs/python/queue/?docusaurus-theme=dark"`, and wait for `article h1`. `$V/click.sh "$RB" 3` (block 4), wait for the footer to appear, and read the state into `state-hang.json`: `foot` is “进程未退出，需要 Ctrl + C 终止”, and `lines` matches `output` fence number 4 of `docs/python/queue.md` line by line (get the expectation with `awk -v n=4 …`). Take screenshot `after-hang.png`, then collapse.
- **No output.** `$V/click.sh "$RB" 5` (block 6), wait for the footer to appear, and read the state into `state-empty.json`: `lines` is an empty array, and `foot` is “没有任何输出，进程退出”. Take screenshot `after-empty.png`.
- **Wrap up.** `$V/ab.sh --session verify-blog errors >> "$E/errors.txt"`; `errors.txt` should still be empty.

## Gotchas

- The panel is typed out line by line. Wait for `.run-output__foot` to appear before reading the state, or you read only the first few lines.
- After expanding, the button's readable name changes from “运行（显示预录输出）” to “收起输出”, so `"$RB" N` counts only the buttons not yet expanded. Collapse the previous one first, then count to the next; the index counts from 0.
- Blank lines in the output render as one space on the page. `run-output-state.js` already turns them back into empty strings; do the same when you write your own comparison.
- Expected values follow the body's source file. When the body's output changed but has not been deployed, the live site and the source file disagree; that means it is not deployed, not that the feature is broken.
