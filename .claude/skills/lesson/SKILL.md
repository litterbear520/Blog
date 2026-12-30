---
name: lesson
description: Writes one topic, or the design of a piece of code, as a course on the blog that reads like the lessons on academy.claude.com.
argument-hint: "[位置/主题，如 docs/<分类>/<课程名>]"
disable-model-invocation: true
---

# Course notes

Write one of the user's ideas as a **course** on the blog; it should read like taking a course on academy.claude.com. Each lesson picks, by its content, one of the ways Academy teaches (see [Teaching patterns](references/skeletons.md)); the reading feel is shared: each lesson covers only one concept and takes a few minutes to read, paragraphs are short, figures and in-lesson checks put the mechanism in front of the reader, the code goes in the walkthrough page right after, and the whole course ends with one concept assessment. The reader is the user themself.

Keep to the hard constraints for the target location in AGENTS.md. Quotes are always “”. Lessons contain no `run` output panels (see [Choosing components](references/components.md)).

## Input

```text
/lesson docs/<分类>/<课程名>
想法：想讲清什么、为什么想学
代码：<源仓库路径>（讲代码设计时给）
```

- **Location**: `docs/<category>/<course name>`; when you cannot infer it, stop and ask.
- **Size**: three or more concepts make a course (index page + concept lessons + walkthrough pages + concept assessment); one or two concepts become a single concept lesson plus a walkthrough page, with no quiz.

## Steps

1. **Sync, calibrate the reading feel.** `git pull --ff-only`. Read [Reading feel](references/style.md) and [Teaching patterns](references/skeletons.md). Then read model texts; the benchmark is the Academy originals:
   - **By this course's topic and the lesson types you will use, pick the two or three closest Academy originals.** The scraped texts are in `~/workspace/academy-research/` (outside the repository, only on this machine): `api-*.txt` are the tool use and agents chapters of 《使用 Claude API 构建》 (Building with the Claude API), `mcp-*.txt` are MCP advanced topics, `cc-*.txt` are Claude Code 101, 子代理入门 (Introduction to subagents) and 智能体技能入门 (Introduction to agent skills), `cap-*.txt` are AI capabilities and limitations, `use-*.txt` are tutorials and use cases (most are whole-page text or interaction dumps; when `--stats` cannot parse a body it says so and skips it; the only ones you can measure side by side are body texts such as `use-visualize.txt`). Each line starts with the element type: `P`, `LI`, `H2` are body text, `IMG` is a figure; the original figures are in `fig/` and `img/`, and page screenshots are in `shots/`; you can open all of them directly.
   - **The model walkthrough page** is `docs/MCP/Model Context Protocol：高级主题/核心 MCP 功能/02-sampling-walkthrough.mdx` with the step data `src/data/mcpWalkthroughs/sampling.js` (look only at `steps`).
   Lessons already in the target directory are used only to align names and named scenarios; how to write follows the model texts.
   Done when: for each model text you read, you can say its lesson type, how it opens, its sequence of subheadings, what text comes before and after each figure, and how it ends.
2. **Read the code, split it into concepts.** When teaching a code design, read the real code: entry point, core implementation, tests. Split what you will teach into **concepts**; one concept is one lesson. For each concept write down four things: the question the reader will ask (one sentence), one concrete scenario (a customer's sentence, a product, with names and numbers taken from the code), how it works (4–6 steps, each with a full subject, no code names), and where it is implemented (`文件:行号`, kept for checking and for the walkthrough, not in the body).
   Done when: all four things are there for each concept, and both the question and how it works can be said in plain words; split any concept you cannot explain plainly.
3. **Make the outline table, wait for confirmation.** One row per page: lesson name (Chinese; for a concept lesson, the concept name), lesson type and the Academy lesson it follows (see [Teaching patterns](references/skeletons.md)), how it opens, the reader's question, the named scenario, the sequence of subheadings, what each figure draws (one sentence each), the in-lesson checks (the question text of the quick checks), how it ends, and the step titles of the walkthrough page. Within one course, lessons pick different lesson types and endings by content; do not use the same skeleton for all of them. A walkthrough page comes after the concept lesson it covers; when two neighboring lessons read the same code, they share one walkthrough page. Send it to the user, and continue writing only after they confirm.
   Done when: the user has confirmed the outline table, and every change they asked for is in the table.
4. **Make the code snapshot.** Do not copy walkthrough code by hand: copy the files to show from the source repository as they are into `src/data/codeWalkthroughs/<name>.files.js` (`export default { 展示路径: 文件内容 }`, with a file header comment naming the source repository and commit); generate it with a script, do not edit it by hand, and commit it along with the rest, because CI does not have the source repository.
   Done when: every file in the snapshot is byte-identical to the source repository, and the file header names the source repository and commit.
5. **Write the concept lessons and their figures.** Write by the outline table, with the reading feel of [Reading feel](references/style.md): first close the code and write the whole lesson from the plain words you wrote down in step 2; then check facts against the code sentence by sentence, fix the sentence when it is wrong, and keep the checking out of the body. Figures follow [Figure rules](references/diagrams.md), components (quick checks, read more and so on) follow [Choosing components](references/components.md), and file structure follows [Course structure](references/course.md).
   Which skill to use for figures follows what the user says; if they have not said, ask first (see “Drawing” in Figure rules). Render figures drawn with diagram-design with `scripts/preview_diagrams.py <variant> ... --shot` and take a look; academy figures self-check with that skill's own `render.mjs`.
   The lesson number and duration under the title are computed by lint: when done, first run `python3 .claude/skills/lesson/scripts/lesson_lint.py --fix <课文>`, which writes `<LessonMeta>` on the line under H1 (or updates the numbers if it is already there); when the length changes, run it again.
   Done when: `python3 .claude/skills/lesson/scripts/lesson_lint.py <课文>` has no FAIL; every WARN is either fixed or has a reason you can give for keeping it.
6. **Write the walkthrough pages.** The page follows “Walkthrough page” in [Teaching patterns](references/skeletons.md), and the step data follows the `McpWalkthrough` row of [Choosing components](references/components.md): one or two sentences per step, framing only the lines that step talks about.
   Done when: the same lint on the walkthrough page has no FAIL.
7. **Add tests.** Put the new walkthrough's data in `src/data/mcpWalkthroughs/<variant>.js` (one file per variant, imported in `index.js` in the same directory and added to `WALKTHROUGHS`), then add it to `lessons` in `tools/walkthrough-browser.mjs`, which CI uses to click through it step by step on the real page. The existing three entries are generated by `.map(...)`, with paths fixed under “核心 MCP 功能” (Core MCP features); a walkthrough elsewhere gets its own entry in the array: `{ name: '<variant>', path: '/docs/<category>/<course name>/<slug>-walkthrough/', data: (await importDataModule(join(repo, 'src/data/mcpWalkthroughs/<variant>.js'))).default }`. `importDataModule` only handles the few import lines at the top of a data file (`focusRange`, the snapshot file from step 4; without an extension also works). Add the new variant to the `supported` allowlist in `src/components/ProjectCodeViewer/actions.test.mjs`. This KVM runs only pure-Node tests; leave the build and browser tests to CI: `npm run test:diagrams && npm run test:message-flow && npm run test:focus-range && npm run test:quick-check && node --test src/components/ProjectCodeViewer/actions.test.mjs`.
   Done when: this command passes fully; the new variant is in all three places, `WALKTHROUGHS`, `supported` and `lessons`.
8. **Read it through against the originals.** First run `python3 .claude/skills/lesson/scripts/lesson_lint.py --stats <自己的课> <第 1 步挑的 Academy 抓取稿 .txt>`, and look at character counts, paragraphs, figures and density side by side; then reread those originals, and read your own lesson from the start: compare paragraph length, how often figures and checks appear, and where the reader has to stop and look something up elsewhere. Wherever a paragraph is harder to read than the original, split it shorter, or move the details into the walkthrough or into “阅读更多” (read more).
   Done when: every number in `--stats` that departs from the model text is either fixed or has a reason you can give for keeping it; every hard-to-read paragraph has been dealt with.
9. **Commit, watch CI, compare screenshots.** Write the commit message in Chinese, with a `feat:` / `docs:` prefix, saying what changed and describing only the change itself; push straight to `main`, and wait for CI with `gh run watch <id> --exit-status`. After CI passes, take screenshots of the live pages with `python3 .claude/skills/lesson/scripts/page_shots.py <线上链接> ...` (light, then once more with `--theme dark`; the script opens the browser on the Mac and brings the images back to kvm), and look at them side by side with the Academy screenshots of the same lesson type in `~/workspace/academy-research/shots/` (also 1280 wide; when this type has no full-page screenshot, compare the layout with the closest full-page screenshot, and compare figures with the originals in `fig/` and `img/`): whether figures are cropped, whether text in figures is too small, the rhythm of paragraphs and figures, the labels under the title, and whether quick checks and walkthroughs work. Wherever it falls short of the original, fix it, push again, and take screenshots again.
   Done when: for every page in the screenshots you can say how it differs from the matching Academy screenshot, and every remaining difference is intended (for example dark mode, zoomable figures).
10. **Hand over the links.** Give the user the live links, together with the link to the Academy original each lesson follows (`https://academy.claude.com/zh-CN/courses/<课程>/<课>`, which is the first line of the scraped text), so the user can read them side by side. The screenshots are only for your own checking; do not hand them to the user.

## Report

- Which files changed, and which data and tests were newly registered;
- Each lesson's lesson type and the Academy lesson it follows, and each page's lint result (character count and the WARNs kept);
- Where it differs from the outline table, and why;
- The CI result, the live links and the matching Academy original links.
