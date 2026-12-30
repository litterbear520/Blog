---
name: note
description: Turns a video transcript (speech-to-text) together with its code into a note under docs, and adds on-site and external links. Use for /note, “视频转文章”, when the user pastes a long spoken transcript with phrases like “这期视频” and gives a location or title, and for adding or tidying links in existing notes.
argument-hint: "[位置/标题，如 python/CPython]"
---

# Transcript to note

## Input

The user usually calls it like this, with the items in any order; anything missing gets the defaults below:

```text
/note python/CPython
标题：CPython
位置：docs/python/        （可写子分组，如 python/装饰器）
文稿：
……讲稿全文……
代码：
……一段或多段代码，可带文件名或说明……
```

- **Location**: the part of `$ARGUMENTS` before the last slash, or the “位置：” (location:) line, without `docs/`; it maps to `docs/<位置>/`.
- **Title**: the part after the slash, or the “标题：” (title:) line, used as the H1. The file name defaults to the title: an English title in lowercase (such as `cpython.md`), a Chinese title with spaces removed (such as `多线程.md`; “自建住宅 IP 节点” → `自建住宅IP节点.md`). When it clashes with an existing file, ask the user first.
- **Transcript**: the longest piece of spoken text.
- **Code**: the code blocks the user pasted, or the parts labeled “代码 / 代码片段” (code / code snippet). No code means pure popular science, with no code blocks; in a YouTube transcript, the commands the speaker tells viewers to type are handled separately; see references/youtube.md.
- When neither location nor title can be inferred, stop and ask the user. Apart from the few places below that say to ask first (file name clash, behavior of old Python versions, video ID not found, which skill to use for figures), ask nothing and start writing directly.

Principle: **the body is the user's content; make only minimal replacements**; what you may add is structural content such as subheadings, links and code blocks, and every one of them must be reported to the user item by item at the end.

Why so strict: the transcript is the user's own explanation, and its spoken feel is the user's own style. Earlier, polishing it into written language, deleting “redundant” sentences, and adding intros and admonitions were all things the user asked to undo. Whenever you are unsure whether a change counts as “minimal”, do not make it, and raise it in the report.

## Steps

1. **Sync and read the surroundings.** `git pull --ff-only`; list the target directory, and read two or three notes in the same directory to see how they are written (headings, code block `title=` / `showLineNumbers=`, `<Term>`, link habits).
   - If the directory's notes have no frontmatter, do not add any; but a note that starts with an intro block must have a `description`: without it, Docusaurus takes the intro's first line (“◉ RackNerd低价VPS：”) as the summary on the category page card and in search results.
   - Save as `.mdx` only when you need to `import` components (`<CardGrid>`, `<CodeWalkthrough>`); globally registered components such as `ReadMore` and `Term` work in `.md`.
   - When placing it in a subgroup, follow the existing `_category_.json`. When notes in the same directory have `sidebar_position`, a new note that goes between two of them uses a decimal (such as `2.5`), so no other file needs to change.
   - When the transcript comes from a YouTube channel video, first read [references/youtube.md](references/youtube.md): channel catchphrases, commands, and checking recognition errors against subtitles are written only there, and every later step uses it alongside.
   - Done when: you have listed the topics the transcript mentions that already have notes on the site (“之前我们讲过……” (we covered … before), “这个以后专门讲” (we'll cover this separately later)), and the file for each topic; for a YouTube transcript you also have the video ID.

2. **Transcribe the body.** Copy the transcript paragraph by paragraph, making only the following changes:
   - Turn phrases about the video into ones about an article: “这期视频” → “这篇文章”, “之前几期” → “之前几篇”, “视频里听到” → “文章里看到”, “技术视频” → “技术文章” (this video → this article, earlier episodes → earlier articles, heard in the video → seen in the article, tech video → tech article). When the transcript mentions another video of the same channel, handle it by the “Citing other episodes” section of references/youtube.md; do not turn all of them into “文章” (article).
   - Fix speech-recognition errors by context: homophones, sentence breaks, spelling of English terms (such as “GIL 呢，或者 GIL 以后” → “GIL 呢，我们以后”).
     Fix only what was “misheard”, not what was “said imprecisely”: the speaker's own wording (for example saying Implementation in the singular, or a statement that is not precise enough) counts as transcript content and is not changed; write doubts into the report.
   - If the ending is “点关注 / 一键三连” (follow / like, coin and favorite), remove the whole sentence; keep other closing sentences.
   - Put commands, file names and identifiers in inline code.
   - Quotes use “”, not 「」.
   - YouTube transcripts have a few more replacements (channel catchphrases, “观众” (viewers), sentences pointing at the screen); see references/youtube.md.

   Do not polish the spoken style, do not delete sentences, do not add intros, admonitions or summaries. Do not change outdated facts in the transcript (version numbers, star counts) either, because whether to add a note, and how, is the user's decision.

   Done when: apart from the replacements and fixes listed above, every paragraph is word-for-word the same as the transcript; every change is written down for the report.

3. **Add the description.** When the transcript comes from a YouTube video, first put a collapsible block with the video description under the H1, which readers expand when they want to copy a link or jump to a moment:

   ```bash
   python3 .claude/skills/note/scripts/video_description.py <视频 ID>
   ```

   The script opens the video page with agent-browser and outputs `<ReadMore id="简介" label="简介" title="视频标题">`. Copy the description as it is, keeping aff links, discount codes and channel promotion; complete truncated links with the page's real addresses, replace video cards with full titles, and link timestamps to their moments.
   - At the end of the article, following the notes in the same directory, add a source line: `---`, a blank line, then `*参考视频：[视频标题](https://www.youtube.com/watch?v=<视频 ID>)*`, using the title from the script's output.
   - Keep sentences in the transcript like “链接在视频简介” (the link is in the video description) and “留意一下简介” (check the description); write “视频简介” (video description) as just “简介” (description) (the user asked for this), and on first appearance link it to the description block: 链接在[简介](#简介). Clicking this link jumps to the top and expands the block automatically.
   - Done when: the note of a YouTube transcript has the description block and the closing source line; skip this step for other transcripts.

4. **Add subheadings.** Following the lessons in `docs/MCP`, use “topic + angle” phrases of content words, such as “CPython 的不足” (CPython's shortcomings), “PyPy 的速度与兼容性” (PyPy's speed and compatibility), “CPython 难以撼动的原因” (why CPython is hard to displace).
   - Do not use narrative or metaphorical headings, nor generic labels such as “起点 / 方案” (starting point / approach).
   - Keep H2s to about ten: a sidebar TOC with a dozen or more flat H2s is too long, and the user has asked for grouping. When the description has chapter timestamps, H2s follow the chapters, with H3s subdividing inside a chapter.
   - Spoken enumerations by the speaker such as “首先……二看……三看……” (first … second … third …) become an ordered list, with each item copied as it is.
   - The H1 is the note name; add no closing heading at the end.
   - Done when: every H2 is a phrase of content words, and there is no closing heading after the last section.

5. **Add links.** Attach them only to things the transcript itself mentions, and they must read naturally. Links are signposts for readers, not decoration: too many links interrupt reading, and links on code make the inline code and link styles stack, reading like a button rather than a sentence.
   - **Links sit on Chinese phrases, with inline code outside the link.** For example `inspect` 的[官方文档], `LOAD_FAST` 对应的 [C 代码], `BINARY_ADD` 的[实现], `StopIteration` 这个 [exception].
   - When the sentence has no suitable word to attach a link to, add no link and leave the sentence as it is.
   - **On-site links**:
     - “之前讲过的 X” (X, covered before) and “X 以后专门讲” (X will be covered separately later) link to the matching note, with relative paths `./xxx.md`, `../xxx.md`;
     - When you need to jump to a section, add an anchor `#小标题`; anchors follow the github-slugger rules: lowercase, spaces become `-`, punctuation removed. For example “其他 Python 实现” → `#其他-python-实现`.
   - **External links**: official docs, project home pages, the page meant by “我们看这是某某官网给出的……” (look, this is what so-and-so's official site gives …) in the transcript. Link each target only once; do not give every API name a link.
   - **Backlinks**: when an old note has “之前的某一篇文章提到过” (an earlier article mentioned) or “以后有机会讲” (we'll cover it when there's a chance) pointing at this note's topic, add a link to this note on that sentence.
   - Done when: every topic listed in step 1 is linked; those that cannot be linked go into the report.

6. **Add code, figures and terms (as needed).**
   - Place the code the user gave in the transcript's order, after the paragraph where the transcript mentions it, such as “我们看下面这个程序” (let's look at the program below) or “这里这个函数” (this function here). Keep the code as it is; do not rewrite it. For code whose position cannot be matched, say in the report where you put it.
   - Add `run` + `output` only when the transcript demonstrates complete code that runs on its own. Record the output after actually running it locally with `python3 xxx.py`, without `-u`: the output panel claims to be a real run result, and once output written by inference differs from what readers get when they run it themselves, trust is lost; `-u` makes print interleave in multithreaded code, and the user does not normally run it that way. When numbers in the transcript differ from the real run, change the body to the real run's result and say so in the report.
   - When the user gives several versions of the same program changed step by step (often as commented-out blocks of code), follow the notes in the same directory (such as 《类装饰器》 (Class decorators)) and use `<CodeWalkthrough variant="..." step={n} />` instead (it needs `import`, so save the note as `.mdx`), with `nav` on the last instance: the data goes in `src/data/codeWalkthroughs/<variant>.js`, one complete `main.py` snapshot per step + the real-run `runs`; when the transcript mentions “第 N 行” (line N), give that step `lines: [[N, N]]`. A new variant must be registered both in `src/data/codeWalkthroughs/index.js` and in the `supported` allowlist of `src/components/ProjectCodeViewer/actions.test.mjs`, or CI's component tests fail.
   - When the behavior the transcript describes holds only in old Python versions (for example “这里会报错” (this raises an error), which newer versions no longer do), ask the user first; when the user chooses to keep the transcript's statement, record the output from a real run on the old version with `uv run --no-project --python 3.x`, and add an `:::info` after that step explaining the newer behavior.
   - When pasting CPython source, follow the existing notes: `` ```c title="Python/ceval.c" showLineNumbers=起始行 {高亮} ``.
   - When the user wants figures, draw them with the skill the user names (academy-diagram-design or diagram-design), following it for how to draw and where to store them; if the user has not named one, ask first; do not decide yourself. Pick the transcript paragraphs that describe a structure, process or comparison in words, and make two or three figures per article. A figure goes after the transcript paragraph that talks about it; the transcript is the lead-in sentence, with nothing added; the alt is one sentence giving the figure's conclusion, and specific numbers are left to the labels in the figure. If the same thing is said three times in the lead-in, the alt and the figure, the user will point out the repetition.
   - Terms where readers may get stuck can use `<Term tip="...">词</Term>` (registered globally).
   - When the user gave no code and asked for no figures, this step only considers whether to add term explanations.
   - Done when: every piece of code the user gave is placed, and every `run` output was recorded from a real run.

7. **Self-check.** Run on the new note and on every old note you changed:

   ```bash
   node .claude/skills/note/scripts/check_note.mjs <笔记.md>...
   ```

   It compiles as MDX (unclosed components and bare `<` and `{` are reported right here), and checks whether link text contains inline code, whether the files of relative links and images exist, and whether `#锚点` anchors match subheadings and `id`s. Results come in a few seconds, without waiting for CI; also, CI only reports a WARNING for broken anchors and deploys anyway, so only this step stops broken anchors.
   When the repository has no dependencies installed, the script reports “缺依赖” (missing dependencies) (exit code 2, kept apart from 1 for problems in the note). Then install the five packages into the scratchpad with the command it prints, and rerun with `NOTE_CHECK_DEPS=<那个目录>`; leave the full dependencies to CI.
   Done when: the output is “没有问题” (no problems).

8. **Commit and watch CI.** This KVM does not run `npm run build`; verification is left to CI (other computers can build locally as AGENTS.md says). When CI fails it does not deploy, so pushing directly is safe.
   - `git add` only the files changed this time, not `git add -A`: the working tree may have other uncommitted changes.
   - Write the commit message in Chinese, in a format such as `docs(python): 新增 CPython 笔记，GIL 笔记补上跳转`, with no trailer of any kind (Co-Authored-By and the like).
   - Push straight to `main`.
   - Get this commit's run id with `gh run list --commit "$(git rev-parse HEAD)" -L 1 --json databaseId -q '.[0].databaseId'`; right after the push it may not exist yet, so wait a few seconds and try again. Do not use `gh run list -L 1`: it may get the previous run and report a false “pass”.
   - Run `gh run watch <id> --exit-status` in the background and print its exit code: CI with deployment and live checks takes five minutes or more, longer than the time limit of a foreground command. On failure, find the cause with `gh run view <id> --log-failed` (usually a broken link).
   - Done when: the exit code of `gh run watch` is 0.

## Report

In Chinese, concise:
- Which files changed;
- Every place in the body that is not copied as it is, item by item (video → article replacements, recognition-error fixes, added characters);
- Which subheadings, and which on-site and external links, were added;
- Facts in the transcript that may be outdated but were not changed, asking the user to decide whether to add a note;
- For YouTube transcripts, also the two items of the “Extra items for the report” section at the end of references/youtube.md;
- The CI result.
