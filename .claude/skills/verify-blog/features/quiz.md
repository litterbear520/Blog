# 课程测验

MCP 两门课的最后一页是单选测验。一次只显示一道题，读者选好答案点“下一题 →”，可以“← 返回”或点“跳到第 N 题”回看；最后一题点“提交”。有没答的题时，先出现确认提示。交卷后显示是否通过、答对几题和得分，可以“重新参加测验”。题库写了解析时，得分卡下面还会逐题列出对错、正确答案和解析。

## Sub-features

- `quiz-answer`：点选项选中它，可以改选。
- `quiz-nav`：“下一题 →”、“← 返回”和“跳到第 N 题”换题；第一题时“← 返回”不可用。
- `quiz-confirm`：有没答的题时点“提交”，出现“有 N 道题未作答，确定提交？”。点“返回”关掉提示继续答；点提示里的“提交”交卷，没答的算错。
- `quiz-result`：交卷后显示“您已通过”或“未能通过”、“您答对了 N 题中的 M 题”和“您的得分 X%”。
- `quiz-retake`：点“重新参加测验”回到第一题，之前的答案清空，选项重新打乱。
- `quiz-review`：题库里有题目写了 `explain` 时，交卷后逐题列出答对、答错或未作答，正确答案和解析。目前两份题库都没写 `explain`，线上没有这一块，验证不了，见 Gotchas。

## How to get to it (user POV)

- 入门课：`/docs/MCP/Model Context Protocol 简介/评估与总结/final-assessment-on-mcp/`，题库 `src/data/mcpIntroQuiz.js`（6 题）。
- 高级课：`/docs/MCP/Model Context Protocol：高级主题/评估与后续步骤/assessment-on-mcp-concepts/`，题库 `src/data/mcpAdvancedQuiz.js`（10 题）。
- 读者在课程侧边栏最后一项点进去。

## Driving it with agent-browser

前提：

- 照 SKILL.md 第 2、3 步建好证据目录 `E=$PWD/test-results/verify-blog/<时间>-quiz`（里面有 `doctor.txt`），`verify-blog` 会话打开了入门课的测验页（地址后加 `?docusaurus-theme=dark`），并且 `wait --fn '!!document.querySelector("[role=radiogroup]")'` 已返回；`V=.claude/skills/verify-blog/scripts`。
- 正确答案从题库取，一行一题。页面上的选项不显示反引号，所以去掉它们：

  ```bash
  node -e 'import("./tools/data-module.mjs").then(async (m) => { const d = await m.importDataModule(process.cwd() + "/src/data/mcpIntroQuiz.js"); for (const q of d.default) console.log(q.options[q.answer].replaceAll("`", "")); })' > "$E/answers.txt"
  ```

- “读结果”指 `agent-browser --session verify-blog eval 'document.querySelector("article [role=status]").innerText' > "$E/result-<步骤>.json"`，读之前先 `wait --fn '!!document.querySelector("article [role=status]")'`。

步骤：

- **起点。** 截图 `before.png`。“← 返回”不可用：`[...document.querySelectorAll("article button")].find((b) => b.textContent.includes("返回")).disabled` 是 `true`。
- **未答完就提交，再返回。** `$V/click.sh 'button[aria-label="跳到第 6 题"]'`，`$V/click.sh 'article button' --text '提交'`。页面出现“有 6 道题未作答，确定提交？”。`$V/click.sh 'article [role=group] button' --text '返回'`：提示消失，还在答题，没有得分卡。
- **确认交卷。** 再点 `$V/click.sh 'article button' --text '提交'`，这次点提示里的 `$V/click.sh 'article [role=group] button' --text '提交'`。读结果存成 `result-empty.json`：含“未能通过”“您答对了 6 题中的 0 题”“您的得分 0%”。截图 `after-empty.png`。
- **重新参加。** `$V/click.sh 'article button' --text '重新参加测验'`。读一次状态：`document.querySelector("[aria-current=step]").getAttribute("aria-label")` 是“跳到第 1 题”，`[role=radiogroup] input` 没有一个选中，`article [role=status]` 不存在。
- **全部答对。** 逐题选正确答案并前进，最后一题点“提交”：

  ```bash
  n=$(wc -l < "$E/answers.txt"); i=0
  while IFS= read -r ans <&3; do
    i=$((i + 1))
    $V/click.sh '[role=radiogroup] label' --text "$ans"
    if [ "$i" -lt "$n" ]; then $V/click.sh 'article button' --text '下一题 →'; else $V/click.sh 'article button' --text '提交'; fi
  done 3< "$E/answers.txt"
  ```

  读结果存成 `result-pass.json`：含“您已通过”“您答对了 6 题中的 6 题”“您的得分 100%”。截图 `after-pass.png`。
- **高级课。** 打开高级课的测验页，答案换成 `mcpAdvancedQuiz.js` 的，走一遍“全部答对”：结果是“您答对了 10 题中的 10 题”。题数以题库为准，题库改了题数，这里跟着变。
- **收尾。** `agent-browser --session verify-blog errors > "$E/errors.txt"`，应为空。

## Gotchas

- 选项顺序每次打开和每次重新参加都随机打乱，所以按选项文字点，不按位置点。
- 单选框本身是隐藏的，整颗选项胶囊（`label`）才是点击区域。按单选框的可读名称点会报“找不到元素”。
- 页面上有两个“提交”：答题区底部一个，确认提示里一个。确认提示里的那个在 `article [role=group]` 下面。
- 题库的选项里有反引号，页面上渲染成行内代码，文字里没有反引号。
- 逐题解析只在题库写了 `explain` 时出现。2026-12-01 两份题库都没写，所以 `quiz-review` 报告为“做不到：线上没有解析区”。以后哪份题库加了 `explain`，在“全部答对”之后补一步：`$V/show.sh 'article section[aria-labelledby]'`，截图，核对每题标着“答对”。
