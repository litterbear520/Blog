# Course quiz

The last page of each of the two MCP courses is a single-choice quiz. Only one question shows at a time; the reader picks an answer and clicks “下一题 →” (next question →), and can look back with “← 返回” (← back) or by clicking “跳到第 N 题” (jump to question N); on the last question, click “提交” (submit). When some questions are unanswered, a confirmation prompt appears first. After submission it shows whether the reader passed, how many questions were right and the score, and the reader can click “重新参加测验” (retake the quiz). When the question bank has explanations, the list under the score card also shows each question's result, the correct answer and the explanation.

## Sub-features

- `quiz-answer`: clicking an option selects it; the choice can be changed.
- `quiz-nav`: “下一题 →”, “← 返回” and “跳到第 N 题” change questions; on the first question “← 返回” is disabled.
- `quiz-confirm`: clicking “提交” with unanswered questions shows “有 N 道题未作答，确定提交？” (N questions are unanswered; submit anyway?). Clicking “返回” (back) closes the prompt to keep answering; clicking “提交” in the prompt submits, and unanswered questions count as wrong.
- `quiz-result`: after submission it shows “您已通过” (you passed) or “未能通过” (you did not pass), “您答对了 N 题中的 M 题” (you got M of N right) and “您的得分 X%” (your score X%).
- `quiz-retake`: clicking “重新参加测验” goes back to the first question, clears the earlier answers and shuffles the options again.
- `quiz-review`: when questions in the bank have `explain`, after submission each question is listed as right, wrong or unanswered, with the correct answer and the explanation. Currently neither question bank has `explain`, so this block is not on the live site and cannot be verified; see Gotchas.

## How to get to it (user POV)

- Introductory course: `/docs/MCP/Model Context Protocol 简介/评估与总结/final-assessment-on-mcp/`, question bank `src/data/mcpIntroQuiz.js` (6 questions).
- Advanced course: `/docs/MCP/Model Context Protocol：高级主题/评估与后续步骤/assessment-on-mcp-concepts/`, question bank `src/data/mcpAdvancedQuiz.js` (10 questions).
- Readers click into it from the last item in the course sidebar.

## Driving it with agent-browser

Preconditions:

- The evidence directory `E=$PWD/test-results/verify-blog/<time>-quiz` (with `doctor.txt` in it) has been created by steps 2 and 3 of SKILL.md, the `verify-blog` session has opened the introductory course's quiz page (with `?docusaurus-theme=dark` added to the address), and `wait --fn '!!document.querySelector("[role=radiogroup]")'` has returned; `V=.claude/skills/verify-blog/scripts`.
- Take the correct answers from the question bank, one line per question. The options on the page do not show backticks, so remove them:

  ```bash
  node -e 'import("./tools/data-module.mjs").then(async (m) => { const d = await m.importDataModule(process.cwd() + "/src/data/mcpIntroQuiz.js"); for (const q of d.default) console.log(q.options[q.answer].replaceAll("`", "")); })' > "$E/answers.txt"
  ```

- “Read the result” means `$V/ab.sh --session verify-blog eval 'document.querySelector("article [role=status]").innerText' > "$E/result-<step>.json"`; before reading, first `wait --fn '!!document.querySelector("article [role=status]")'`.

Steps:

- **Starting point.** Take screenshot `before.png`. “← 返回” is disabled: `[...document.querySelectorAll("article button")].find((b) => b.textContent.includes("返回")).disabled` is `true`.
- **Submit unfinished, then go back.** `$V/click.sh 'button[aria-label="跳到第 6 题"]'`, `$V/click.sh 'article button' --text '提交'`. The page shows “有 6 道题未作答，确定提交？”. `$V/click.sh 'article [role=group] button' --text '返回'`: the prompt disappears, you are still answering, and there is no score card.
- **Confirm submission.** Click `$V/click.sh 'article button' --text '提交'` again, and this time click the one in the prompt: `$V/click.sh 'article [role=group] button' --text '提交'`. Read the result into `result-empty.json`: it contains “未能通过”, “您答对了 6 题中的 0 题” and “您的得分 0%”. Take screenshot `after-empty.png`.
- **Retake.** `$V/click.sh 'article button' --text '重新参加测验'`. Read the state once: `document.querySelector("[aria-current=step]").getAttribute("aria-label")` is “跳到第 1 题”, no `[role=radiogroup] input` is selected, and `article [role=status]` does not exist.
- **All correct.** Pick the correct answer for each question and move forward; on the last question click “提交”:

  ```bash
  n=$(wc -l < "$E/answers.txt"); i=0
  while IFS= read -r ans <&3; do
    i=$((i + 1))
    $V/click.sh '[role=radiogroup] label' --text "$ans"
    if [ "$i" -lt "$n" ]; then $V/click.sh 'article button' --text '下一题 →'; else $V/click.sh 'article button' --text '提交'; fi
  done 3< "$E/answers.txt"
  ```

  Read the result into `result-pass.json`: it contains “您已通过”, “您答对了 6 题中的 6 题” and “您的得分 100%”. Take screenshot `after-pass.png`.
- **Advanced course.** Open the advanced course's quiz page, switch the answers to those of `mcpAdvancedQuiz.js`, and run “All correct” once: the result is “您答对了 10 题中的 10 题”. The question count follows the question bank; when the bank's question count changes, this changes with it.
- **Wrap up.** `$V/ab.sh --session verify-blog errors > "$E/errors.txt"`, which should be empty.

## Gotchas

- The option order is shuffled on every open and every retake, so click by option text, not by position.
- The radio buttons themselves are hidden; the whole option pill (`label`) is the click area. Clicking by a radio button's readable name reports “找不到元素” (element not found).
- The page has two “提交” buttons: one at the bottom of the answer area, one in the confirmation prompt. The one in the prompt is under `article [role=group]`.
- Options in the question bank contain backticks, which render as inline code on the page; the text has no backticks.
- Per-question explanations appear only when the question bank has `explain`. On 2026-12-01 neither bank had it, so `quiz-review` is reported as “做不到：线上没有解析区” (cannot be done: the live site has no explanation section). When a bank gets `explain` later, add a step after “All correct”: `$V/show.sh 'article section[aria-labelledby]'`, take a screenshot, and check that each question is marked “答对” (correct).
