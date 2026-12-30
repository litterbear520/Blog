# Teaching patterns (讲法目录)

Academy lessons are not cast from one mold: the MCP courses teach concepts by contrasting two options, the API course derives each tool from a gap in one project that runs through the course, the Claude Code course explains the skeleton first and then the parts, the AI capabilities course has readers place a bet first and then unfolds, and every section of a tutorial page has readers predict first and then reveals. Lessons within one course are taught in different ways too.

When writing the outline, first decide which type each lesson's content belongs to (types can repeat, but two neighboring lessons must differ in opening, ending and the Academy lesson they follow; the section order in the table is the usual order for that type, and the ending can be swapped for any one in “Endings” below), then pick the opening, the teaching moves, the in-lesson checks and the ending from below, and write in the outline table which Academy lesson it follows. The scraped originals and screenshots are in `~/workspace/academy-research/` (`mcp-*`, `api-*`, `cc-*`, `cap-*`, `use-*`); sections 2, 3 and 8 of each `*-report.md` have more examples.

## Lesson types

| Lesson type | What it answers | Section order | Which Academy lesson it follows |
| ---- | ---- | ---- | ---- |
| Concept lesson | What X is, why it is needed | One intro paragraph → “X 解决的问题” (the problem X solves; a named scenario; often two options, the workable but costly one first, two figures) → “X 的工作原理” (how X works; 4–6 steps; when several parties go back and forth or there is a loop, a figure after the steps restates them; in Sampling and Roots this section has no figure) → “X 的优势” (benefits of X; a list with bold labels) → “何时使用 X” (when to use X) | MCP《Sampling》《Roots》, API《工具使用简介》 (Introduction to tool use) |
| Skeleton-first lesson | How a system works as a whole | One positioning sentence (a contrast with something familiar) → the skeleton: numbered steps, followed by a figure restating them → the few things the skeleton uses, one H2 and one paragraph each → “回顾” (recap), one paragraph tying them together | Claude Code《Claude Code 的工作原理》 (How Claude Code works) |
| Mechanism lesson | How a process happens step by step | Intro → “核心问题” (the core problem) → “工作原理” (how it works; first number through the whole chain, then one H3 per stage, one figure per stage) → “为什么这很重要” (why this matters) | MCP《STDIO 传输》 (STDIO transport), 《深入理解 StreamableHTTP》 (StreamableHTTP in depth) |
| Project-framing lesson | What this course will build, and what is missing | The goal (one sentence in a customer's own words) → why this is hard (list the gaps) → the tools we need (one tool per gap, with figures) | API《项目概述》 (Project overview) |
| Design-principle lesson | How a principle is put into practice | The principle → good and bad examples (a two-column “有 / 没有” (with / without) figure) → practices or self-check questions (“Claude 如何知道这个操作是否有效？” (how does Claude know whether this action worked?) plus a few practices) | API《智能体与工具》 (Agents and tools), 《环境检查》 (Environment inspection) |
| Trade-off lesson | When to turn it on, when to turn it off | A sequence of progressive scenario figures (each adds one element) → the approach and its cost (a list with bold labels) → “何时使用 X” (when to use X) with two sets of conditions | MCP《状态与 StreamableHTTP 传输》 (State and the StreamableHTTP transport) |
| Comparison lesson | How two things differ, which to pick | Paired sections, each saying how it is loaded or triggered, with a “将 X 用于：” (use X for:) list → fold the choice into one deciding question (“中间过程的工作重要吗？” (does the work in between matter?)) → a clear recommendation | 智能体技能入门 (Introduction to agent skills)《Skills 与其他 Claude Code 功能的比较》 (Skills compared with other Claude Code features), API《工作流与智能体》 (Workflows and agents) |
| Hands-on code lesson | How a piece of code is written step by step | Each section: one sentence “以下是……：” (here is …:) → 1–30 lines of code → one or two sentences of explanation; the complete program never appears in one piece, and a numbered “完整流程” (the complete flow) list pulls it together at the end | API《发送工具结果》 (Sending tool results), 《实现多轮》 (Implementing multiple turns) |
| Intuition lesson | Why it happens this way, when it goes wrong | Place a bet first (a quick check) → one sentence “X 更接近 A 而不是 B” (X is closer to A than to B) → a paired demonstration (once on the familiar path, once on the edge path) → explain that the strength and the weakness come from the same mechanism → failure modes and mitigation (“把边界推远”, push the boundary further out) | AI 能力 (AI capabilities)《下一个令牌预测》 (Next-token prediction), 《工作记忆》 (Working memory), 《试一试：工作记忆》 (Try it: working memory) |
| Hands-on tutorial | Building intuition by trying it yourself | A hook question → a quick-check warm-up (not scored) → several short sections, each one or two paragraphs plus a part where readers predict first and then see the result → read more (side paths) → “您现在可以做什么” (what you can do now) self-test list | 教程 (tutorials)《令牌》 (Tokens), 《参数记忆与上下文》 (Parametric memory and context) |
| Walkthrough page | Finding which lines in real code the lesson is about | See “Walkthrough page” below | MCP《采样演练》 (Sampling walkthrough) |

## Openings

On the line under H1, as Academy does, put the two labels for lesson number and duration: `<LessonMeta lesson={N} minutes={M} />` (a global component; no import needed). Do not estimate the numbers yourself; write what `lesson_lint.py` gives: the lesson number counts by the file numbers in the directory, and the duration is computed from character count, figures and quick checks; walkthrough pages get it too. The intro comes right under it.

- **One-sentence definition.** What X is, how it does it, what it brings (MCP《Sampling》).
- **A concrete question, plus a failed answer.** “如果有人问‘旧金山的天气怎么样？’Claude 只能回答‘很抱歉……’” (if someone asks “what's the weather in San Francisco?”, Claude can only answer “sorry…”) (API《工具使用简介》).
- **An experience the reader already has, then one rhetorical question that overturns it.** “信息越多意味着答案越好，对吗？并非总是如此。” (more information means a better answer, right? Not always.) (AI 能力《试一试：工作记忆》)
- **Place a bet first.** After the intro and before the first subheading, put one quick check, and its answer naturally becomes the route of this lesson (tutorial《参数记忆与上下文》: “这三种情况都会发生，本课将按此顺序逐一讲解” (all three cases happen, and this lesson covers them one by one in this order)).
- **Half-sentence bridge.** “编写完工具函数后，下一步是……” (after writing the tool function, the next step is …) (API《工具模式》 (Tool schemas)); speak only of the content, never the lesson name.

## Teaching moves

- **Contrast two options.** Two figures with the same layout, each followed by a paragraph “**选项 1：**” (Option 1:) (MCP《Sampling》).
- **The same figure, abstract first, then concrete.** The layout stays; only the labels change to the concrete scenario (API《工具使用简介》).
- **Skeleton first.** First number through the whole chain, then put a figure restating it; every element in the figure can be found in the steps (Claude Code《工作原理》 (How it works)).
- **Problem → mechanism → result, then the cost.** “这正是子代理发挥作用的地方……结果是……” (this is exactly where subagents come in … the result is …) “代价是您失去了对子代理如何得出结论的可见性” (the cost is that you lose visibility into how the subagent reached its conclusion) (Claude Code 101《子代理》 (Subagents), 子代理入门 (Introduction to subagents)《什么是子代理？》 (What are subagents?)).
- **Paired demonstration.** The same kind of question, once landing in familiar territory and once at the edge, with the results laid side by side (AI capabilities).
- **Replace the wrong mental model.** One sentence “X 更接近 A 而不是 B” (X is closer to A than to B), or a reframed question: “要问的不是……而是……” (the question to ask is not … but …) (AI capabilities).
- **Show the real failed output first, then the fix.** Lay out one wrong output as it is (API《链式工作流》 (Chaining workflows)).
- **Build from a toy model up to the real system.** First compute by hand with a few data points, then say that the real system does the same thing (AI 能力《试一试：下一个令牌预测》 (Try it: next-token prediction)).
- **Progressive figure sequence.** Each figure adds only one element to the one before (MCP《状态》 (State)).
- **Point out an inconspicuous detail.** “只加载名称和描述，而不是完整内容。这是一个重要的细节。” (only the name and description are loaded, not the full content. This is an important detail.) (智能体技能入门《创建您的第一个技能》 (Creating your first skill))
- **Anticipate the counter-question.** “您可能会想，为什么不……？关键在于……” (you might wonder, why not …? The key is …) (API《链式工作流》).

## In-lesson checks

- **Quick check** `<QuickCheck>`: one single-choice question, judged on the spot, with an explanation for every option; readers can change their choice; not scored. Put it after the intro as a warm-up, or after a mechanism has been explained; at most two per lesson. For lesson types where Academy puts no check, such as concept lessons and design-principle lessons, put one at the end of the “工作原理” (how it works) section (when that section's figure is itself the answer, put the question before the figure, so readers predict first and then see the figure): the question uses this lesson's concrete scenario and asks “这件事归谁做” (who does this) or “这一项放在哪” (where does this go), and the wrong options come from the misconceptions the lesson pointed out. The component itself shows “答对了。” (correct.), so the correct option's explanation no longer starts with “对。” (right.). The concept assessment at the end of the whole course is in [Course structure](course.md).
- **Read more** `<ReadMore title="读者会问的问题">`: edge cases and side paths go inside, so the main line is not interrupted (Claude Code《代码审查》 (Code review), the tutorials' “额外阅读” (additional reading)).
- **Tip** `:::tip[小提示]`: one practical suggestion outside the main line, at the end of a section (Claude Code).

## Endings

Within one course, pick by each lesson's type:

- **When to use X + one sentence of essence.** One sentence “在以下情况下……：” (in the following cases …:) plus three or four conditions, and a last sentence “X 本质上……” (X is essentially …) (MCP, API).
- **Recap.** One paragraph tying together the things in this lesson, with a last sentence saying why the next lesson is worth learning (“那个文件就是 CLAUDE.md，也是下一课的内容” (that file is CLAUDE.md, which is also the next lesson's content), Claude Code).
- **What's next.** One or two questions that turn the next lesson's topic into suspense (AI 能力《下一个令牌预测》).
- **Key takeaways** `:::important[关键要点]`: one or two sentences of conclusion, or a few items in the order “定义 / 能做什么 / 在哪里失效” (definition / what it can do / where it fails) (AI capabilities, the subagents course).
- **Self-test list.** “如果以下几句话对您都成立，您就掌握了这一课” (if the following sentences are all true for you, you have mastered this lesson), with three or four “您能……” (you can …) items (tutorials).
- **Practical implementation + one question to ask yourself.** “在设计您自己的……时，请始终问自己：“……？”” (when designing your own …, always ask yourself: “…?”), followed by “这可能意味着：” (this might mean:) plus three or four practices, and a last sentence “X 将……从……转变为……” (X turns … from … into …) (API《环境检查》). Common for design-principle lessons.
- **Maxim.** “如果某件事必须每次都毫无例外地发生，不要把它放进提示里，把它放进 hook 里。” (if something must happen every time without exception, don't put it in the prompt; put it in a hook.) (Claude Code《Hooks》)

## Walkthrough page

It comes right after the one or two lessons it covers, following MCP《采样演练》:

```mdx
---
description: 交互式练习：对照购物 Agent 的代码，逐步查看一次搜索怎样穿过工具边界。
---

import McpWalkthrough from '@site/src/components/McpWalkthrough';

# 工具边界演练

<LessonMeta lesson={3} minutes={12} />

交互式练习：对照购物 Agent 的代码，逐步查看一次搜索怎样穿过工具边界。点击“下一步”会自动打开对应文件并高亮相关代码；文件树里的任何文件都可以随时点开查看。

<McpWalkthrough variant="agentToolBoundary" />
```

- The H1 is “概念名 + 演练” (concept name + walkthrough); below it are the lesson number and duration labels, this one sentence and the component, with no sections.
- 4–8 steps, in the order a reader follows the code: first the entry point, then what happens after the call arrives. Step titles are short phrases of two to eight characters (“启动采样” (start sampling), “采样回调” (sampling callback), “连接回调” (connect the callback)), each with an explanation of one or two sentences; for how to write them, see the example at the end of [Reading feel](style.md).
