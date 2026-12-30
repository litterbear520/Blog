# Course structure

## Files

```text
<位置>/<课程名>/
├── index.mdx                       # 课程索引页
├── <分组名>/                       # 中文目录名，不带编号；课少时可以不分组
│   ├── index.md                    # 分组页
│   ├── 01-english-slug.md(x)       # 概念课；没用组件时存 .md
│   ├── 02-english-slug.md(x)       # 下一个概念课
│   └── 03-english-slug-walkthrough.mdx  # 演练页，排在它讲的概念课后面
└── 评估/                           # 最后一个分组；不分组的课程，评估就是最后一页
    ├── index.md
    └── 01-concept-assessment.mdx
```

- **File names**: a two-digit number + an English slug. The number only sets the sidebar order and is removed from the URL (`01-tool-boundaries.mdx` → `/tool-boundaries`); a walkthrough page's slug ends in `-walkthrough`.
- **Rewriting a course that is already live**:
  - A lesson whose concept stays the same keeps its old slug, so old links do not break;
  - Keep the walkthrough variant when you can, and the allowlist needs no change; when a walkthrough moves to a different page (for example from a concept lesson to its own walkthrough page), change the page path in `tools/walkthrough-browser.mjs` with it, or CI's real-page test fails;
  - Delete figures and data files used only by old lessons, and update the registries with them;
  - On the topic's or course's index page, update the learning objectives and `lessonCount` to the new structure.
- **frontmatter** has only `description`: one sentence, which readers see on the TOC card. The H1 is the Chinese lesson name, without a number.
- **Group pages**: the frontmatter has `sidebar_position` and `description`; the body is an H1, a one-sentence introduction and `<DocCardList />`, following `docs/MCP/Model Context Protocol：高级主题/核心 MCP 功能/index.md`.

## Course index page

Follow `docs/MCP/Model Context Protocol：高级主题/index.mdx`:

1. frontmatter: `sidebar_position`, `description` (a one-sentence summary).
2. The H1 course name, with `<CourseHero level="入门|中级|高级" lessonCount={课数}>` wrapping the same summary sentence. When the course covers an open-source project, write `sourceHref` / `sourceLabel`, pointing to the project repository.
3. One paragraph of course description: what it covers, from where to where.
4. `## 学习目标` (learning objectives): 5–9 items, each starting with a verb and checkable after the course (“解释……” (explain …), “区分……” (distinguish …), “判断什么时候……” (judge when …)).
5. `## 前提条件` (prerequisites): what the reader must know first.
6. `## 课程内容` (course contents) plus `<DocCardList />`.

`lessonCount` counts every page in the course with a two-digit number: concept lessons, walkthrough pages and the concept assessment all count; group pages and index pages do not. The model is 5 + 6 + 1 = 12 (5 in 传输与通信 (transport and communication), 6 in 核心 MCP 功能 (core MCP features), 1 in 评估 (assessment)), and the 11 of 《Model Context Protocol 简介》 (Introduction to Model Context Protocol) is counted the same way.

## Concept assessment

The whole course has only one, at the very end; lessons do not get their own questions.

- **Page**: the frontmatter has `description: N 道单选题，正确率达到 70% 即通过。`; the H1 is “<主题>概念评估” (<topic> concept assessment); the body has only one component:

  ```mdx
  import McpQuiz from '@site/src/components/McpQuiz';
  import QUESTIONS, { PASSING_PERCENTAGE } from '@site/src/data/<课程>Quiz';

  <McpQuiz questions={QUESTIONS} passingPercentage={PASSING_PERCENTAGE} />
  ```

- **Question bank** `src/data/<课程>Quiz.js`: `export const PASSING_PERCENTAGE = 70;`, with a default export `[{ text, options, answer, explain }]`; `answer` is the index of the correct option in `options`. With `explain` written, after submission the list under the score card shows each question's result, the correct answer and the explanation; text in `反引号` (backticks) in question text, options and explanations renders as inline code.
- **Writing questions**: 8–10 questions, at least one per concept lesson, in lesson order. Write the question text as a scenario (“您的执行器收到一个本次会话没出现过的商品 ID，要把它加进购物车。它应该怎么做？” (your executor receives a product ID that has not appeared in this session and must add it to the cart. What should it do?)); test judgement, not memorized names. Each question has 4 options, and the wrong options come from the misconceptions the lessons pointed out.
- **Explanations**: one or two sentences per question; first say why the correct answer is right, then point out the option most easily chosen by mistake.
