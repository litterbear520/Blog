---
name: verify-blog
description: "Verifies 小熊 (Little Bear)'s blog (huangsitao.fun) in a real browser: uses agent-browser on the Mac to open live pages and click buttons like a reader, keeping screenshots and page state as evidence. Use for acceptance checks after changing components, theme overrides, plugins or interactive body content, when the user says “去页面上看看 / 点一下 / 验证一下”, and when investigating whether some page feature is broken."
---

# Verifying blog pages

The site is static web pages; all a reader can touch is the page in the browser. Verifying means walking through a reader's actions on the live page and recording the state before and after. The driving tool is agent-browser, with the session name fixed as `verify-blog`. The browser opens on the Mac, not on kvm: every agent-browser command goes through `scripts/ab.sh` to run on the Mac, with the same arguments as agent-browser, written below as `$V/ab.sh`. The feature list is in [features/README.md](features/README.md), one file per feature, saying where to enter, what to click and what counts as correct.

One verification has five steps: go live → check → drive → keep evidence → clean up. Each step ends with its done-when condition.

## 1. Go live

What you verify is the deployed `https://huangsitao.fun`. It is read-only static files, so several verification rounds open at the same time do not affect each other.

1. Commit the change by the project's commit rules and push to `main`.
2. Wait for CI to finish. The run appears a few seconds after the push; if `id` is empty, try again a little later:

   ```bash
   id=$(gh run list --commit "$(git rev-parse HEAD)" -L 1 --json databaseId -q '.[0].databaseId')
   gh run watch "$id" --exit-status
   ```

   When CI fails, it does not deploy, and the live site is still the old version. See why it failed with `gh run view "$id" --log-failed`.

Done when: CI passes.

## 2. Check

First set this round's evidence directory, then save the check results into it. Evidence goes in `test-results/verify-blog/<time>-<feature name>/`; git ignores this directory, and cleanup does not delete it. The time is precise to the second; run `date +%Y%m%d-%H%M%S` once first to get it. Shell variables do not persist between Bash calls, so write the first two lines below again exactly in every later call:

```bash
E=$PWD/test-results/verify-blog/20261201-093015-run-output   # 换成你的时间和功能名
V=$PWD/.claude/skills/verify-blog/scripts
mkdir -p "$E"
$V/doctor.sh > "$E/doctor.txt"; rc=$?; cat "$E/doctor.txt"; echo "exit=$rc"
```

The script is read-only: it opens no browser and writes no files. It reads the browser sessions on the Mac over ssh. It reports `ok` / `FAIL` / `skip` line by line, and exits with code 1 when there is a `FAIL`:

- **Live version**: reads `/walkthrough-revision.json` (written by CI at build time). The live version must “contain” the expected commit: be that commit, or a commit after it (someone else pushed after you). Without arguments the expected commit is the local HEAD; to verify another commit, pass its hash as an argument. When they do not match, it says whether the commit is not pushed yet or CI has not finished.
- **Pages**: `/` and `/bloglist/` return 200.
- **Browser session**: first confirms that `ssh mac` connects and agent-browser on the Mac works. If `verify-blog` already exists on the Mac, another verification round is using it. Do not drive it, and do not close it; wait for it to finish, or ask the user.

Checks after you have opened the session take `--own-session`: `$V/doctor.sh --own-session`. Then `verify-blog` existing is normal, and its absence means the browser died and must be reopened. Check again in these two cases: when the page behaves unexpectedly (element not found, white screen, errors), and when the same round goes on to verify the next feature and you create a new evidence directory for it. First confirm that the site and the browser themselves are fine, then suspect the feature.

Done when: exit code 0.

## 3. Drive

Open the session, desktop width, dark theme:

```bash
$V/ab.sh --session verify-blog set viewport 1440 1000
$V/ab.sh --session verify-blog open "https://huangsitao.fun/docs/python/弱引用/?docusaurus-theme=dark"
$V/ab.sh --session verify-blog wait --fn '!!document.querySelector("article h1")'
```

The page is usable only when the last command returns successfully. When a command fails with exit code 255, it cannot reach the Mac: first check the line with `ssh mac true`; do not switch to opening the browser on kvm.

Then open the file of the feature to verify and follow its steps. Conventions shared by all features:

- **Always click with `click.sh`.** agent-browser's `click` and `find … click` do not scroll the target into the viewport first: when the target is outside the viewport, the command still reports `✓ Done`, but nothing was actually clicked. `click.sh` waits for the target to appear (up to 10 seconds), scrolls it instantly to the center of the viewport, confirms that no other element covers it there, then clicks with the mouse:

  ```bash
  $V/click.sh '<CSS 选择器>'               # 第一个匹配的元素
  $V/click.sh '<CSS 选择器>' 2             # 第 3 个（从 0 数）
  $V/click.sh '<CSS 选择器>' --text '跳过'  # 文字正好是“跳过”的那个
  ```

  For selectors, prefer the readable names readers can see (`button[aria-label="…"]`), `role`, and the components' `data-*` attributes.
- **Confirm the result after every click.** Wait for the result with `wait --fn '<JS condition>'`, or read the state once. `✓ Done` only means the command was sent. Do not use a fixed `wait 2000`.
- **Keyboard actions** use `$V/ab.sh --session verify-blog press <key>`, acting on the current focus.
- **Every command carries `--session verify-blog`.** Do not pass the session name through an environment variable; environment variables do not reach the Mac either.
- **Set the theme with a URL parameter.** Add `?docusaurus-theme=dark` or `light` to the address; Docusaurus reads this parameter itself. For phone width use `set viewport 390 844`.
- **Write Chinese and spaces in addresses as they are**, inside double quotes; agent-browser encodes them itself.
- **`eval` output is JSON.** When it returns an object, one `json.load` is enough; when it returns a string, it comes wrapped in quotes and escapes, so unwrap it before comparing with a file.
- **Take expected values from the source files**, not from memory: pre-recorded output is in the body's `output` fences, and walkthrough and quiz data are in `src/data/`. To import data files in Node, use `tools/data-module.mjs`, which does not depend on `node_modules`; examples are in the walkthrough and quiz feature files.

Done when: every step the feature file lists was done, and each step showed the result it states. Report steps you could not do as step 4 says; do not substitute an easier path.

## 4. Keep evidence

All evidence goes into the `$E` created in step 2:

```bash
$V/show.sh '<要拍的元素>' > /dev/null
$V/ab.sh --session verify-blog screenshot "$E/before.png"
# ……照功能文件操作……
$V/show.sh '<结果所在的元素>' > /dev/null
$V/ab.sh --session verify-blog screenshot "$E/after.png"
$V/ab.sh --session verify-blog eval '<读状态的 JS>' > "$E/state.json"
$V/ab.sh --session verify-blog errors > "$E/errors.txt"
```

- **Screenshots use absolute paths on kvm.** `ab.sh` takes the screenshot on the Mac and brings it back to this path; a relative path lands in the repository root.
- **Capture the whole viewport, and before capturing use `show.sh` to put what you want in the center.** `show.sh` takes the same arguments as `click.sh`. Element screenshots with a selector (`screenshot <selector> <path>`) come out as one blank block on this site.

The standard for evidence:

- **Follow the reader's path.** Click buttons, press keys, paste; do not call the components' internal functions, and do not change the DOM directly to produce a result. Only boundaries outside the browser may be substituted: the headless browser on the Mac cannot read or write the clipboard, so capture inside the page what gets written to the clipboard (`clipboard.sh`; see copy-page).
- **Keep both the action and the result.** At least two screenshots, before and after the action, plus one state file after the action. The last screen alone does not count as evidence.
- **Check side effects.** Compare copied content with the `.md` file byte for byte, check the address of a new tab, and check a walkthrough's highlighted line numbers against the data file. Looking right does not count.
- **When you cannot do it, report it truthfully.** Say which step of which feature, the commands you tried, and the missing preconditions.

Done when: the evidence directory has `doctor.txt`, the before and after screenshots, the state file and `errors.txt`; the values in the state file match the expectations the feature file states; `errors.txt` is empty.

## 5. Clean up

```bash
$V/ab.sh --session verify-blog close
$V/ab.sh session list               # 不应再有 verify-blog
ls "$E"                             # 证据还在
```

Close only the session this round opened itself. A `verify-blog` that already existed during the step 2 check belongs to another verification round; do not close it. When you fail, give up or change direction midway, also close your own session by this step. Evidence directories left by your failed attempts are your own and can be deleted; leave those of other runs alone.

Done when: `session list` has no `verify-blog` of this round, and the evidence directory is still there.

## Delivery

The report says: the commit verified and the CI result, the live links of the pages verified, whether each feature passed, failed or could not be done, and the path of the evidence directory. The user opens the links and looks at the pages themself, so screenshots are only for you and the reviewers; do not paste them to the user as acceptance.
