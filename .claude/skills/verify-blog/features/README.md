# Blog verification feature list

This directory is the basis for verifying what blog readers can see, and it must be maintained along with the site. Before driving, read this index first, then follow the matching feature file. The conventions for sessions, addresses, waiting, evidence and cleanup are all in [../SKILL.md](../SKILL.md) and are not repeated here.

## Baseline preconditions

- The check script's exit code is 0 (step 2 of SKILL.md).
- The `verify-blog` session was opened by this round itself, as step 3 of SKILL.md says: desktop 1440×1000, dark.
- Each feature file starts from the page written under its own “Preconditions”. State left by the previous feature (open panels, popups, new tabs, answered questions) is not carried into the next feature: `open` that page again.

## Format of feature files

Each file starts with an H1 title and one paragraph describing the behavior the reader sees. Then come four H2s in order. These four headings stay English by pstack's convention, and `/pstack:maintain-verification-skill` reads them:

1. `Sub-features`: a short ID for each sub-feature, with one line of description.
2. `How to get to it (user POV)`: the entry points from which readers reach this feature.
3. `Driving it with agent-browser`: first “Preconditions:”, then the steps one by one. Each step pairs one reader action, one exact command and a visible result.
4. `Gotchas`: pitfalls that would make a verification run for nothing or reach a wrong conclusion.

Write only the reader's path, stable handles (the readable names of buttons, `role`, `data-*` attributes), the needed state, the commands and the visible evidence. Implementation details stay in the source code.

## Report

- Each piece of evidence records the feature ID and the entry point used.
- Entry points you could not do are written down truthfully: the commands tried, the missing preconditions. Do not substitute another entry point and count it as “verified”.
- When a precondition does not exist on the site (for example the example page was deleted), that item counts as failed; write the reason into that feature's `Gotchas`, switch to an existing page and update the file. Do not loosen expectations to make it pass.

## Features

- [Code block run button](./run-output.md): ▷ expands the pre-recorded output, exit status, highlighted lines, auto wrap, collapse.
- [Copy page and Markdown export](./copy-page.md): copy this page's Markdown, the dropdown menu, open the `.md`, take this page to Claude.ai or ChatGPT, `/llms.txt`.
- [MCP step-by-step walkthrough](./walkthrough.md): the guide, stepping forward and back, clicking step titles, the code viewer highlighting along with the steps.
- [Image zoom](./image-zoom.md): the zoom popup for body images and lesson figures, and three ways to close it.
- [Course quiz](./quiz.md): answering, paging through questions, the confirmation when submitting unfinished, the score, retaking (per-question explanations are currently not on the live site).

## Reader features not yet in the list

These have no feature file yet; when one is needed, add one in the format above: the term popup (`Term`), the dark/light toggle button, the blog post list `/bloglist`, SkillHub `/skills`, collapsible cards (`ReadMore`), body videos (`VideoFigure`), the step-by-step code-change walkthrough (`CodeWalkthrough`), the agent loop animation (`AgentLoopViz`), message flow figures (`MessageFlow`).
