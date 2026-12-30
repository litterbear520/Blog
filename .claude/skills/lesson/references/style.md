# Reading feel

The goal is to read like the lessons on academy.claude.com: a few minutes to read, no paragraph is effortful, and nowhere does the reader have to stop and look something up elsewhere. Academy's courses differ in how they teach and in layout (see [Teaching patterns](skeletons.md)), but the reading feel is the same, and it is made of the things below. The numbers come from measuring 59 Academy lessons (the two MCP courses, the tools and agents chapters of 《使用 Claude API 构建》 (Building with the Claude API), Claude Code 101 and the subagents / skills courses, AI capabilities and limitations); `scripts/lesson_lint.py` checks against the same numbers.

## One concept per lesson

Each lesson covers only one concept; the body (not counting code and components) is mostly 600–1100 characters. When it does not fit, the lesson holds two concepts: split it into two lessons, or move the details into the walkthrough page; do not squeeze it in by compressing sentences.

To decide what goes in the body, ask only one question: **does the reader absolutely need to know this to understand the concept?** Field names, parameter limits and how functions call each other are implementation; they go in the walkthrough. Corner cases beyond the implementation get deleted, or go into “阅读更多” (read more).

## Paragraphs and sentences

- **One idea per paragraph.** Two or three sentences, 40–70 characters on average, never more than 120.
- **Short sentences with a full subject.** One sentence says one thing; avoid chaining several things together with semicolons.
- **A short intro.** Under H1, one paragraph of two or three sentences (at most three short paragraphs), then straight into the first H2. Following Academy's skills course and AI capabilities course, you can also put a “学完后，您将能够” (after this lesson, you will be able to) list card (three or four items) after the intro; within one course, either every lesson has it or none does.

## Explain only how it works

The body uses a teaching voice and states the mechanism directly: “执行器先检查这个工具是否开启” (the executor first checks whether this tool is enabled). Address the reader as “您” (you, polite); use “我们” (we) sparingly.

- **One named scenario is enough.** Take one concrete scenario from the reader's world, with names and numbers from the code: a customer's sentence, a product. Use it through the whole lesson; the body does not write identifiers such as product IDs, which are left for the walkthrough page. When figures and message flows quote the exact words of a real result, keep IDs as they are.
- **Few, precise code names.** The body keeps only the one or two names the reader will meet again in the walkthrough (such as a tool name); on first appearance, give the Chinese name alongside (“来源门控（`provenance`）” (provenance gating)), and afterwards use only one name through the whole lesson. Hands-on code lessons are the exception; there the code itself is the protagonist.
- **Keep only numbers that are the point themselves.** For example “逐字节” (byte for byte) in “每轮请求的工具定义逐字节相同” (the tool definitions of every request are identical byte for byte); details such as character limits and line counts do not go in the body.
- **Checking happens before writing.** Every sentence must match the code, but the body states the conclusion directly without giving sources: what the comments and tests say, rule numbers and a guide's exact words do not go in the body.
- **At most one metaphor.** Touch on it lightly with the pattern “更接近 A 而不是 B” (closer to A than to B).

## Bridges and endings

- **At most a half-sentence bridge at the start**: “编写完工具函数后，下一步是……” (after writing the tool function, the next step is …), speaking only of the content.
- **The middle covers only this lesson**: when earlier knowledge is needed, state that sentence directly with “请记住，……” (remember, …), so the reader does not have to turn back.
- **Pick the ending by lesson type** (see “Endings” in [Teaching patterns](skeletons.md)): “何时使用 X + 一句本质” (when to use X + one sentence of essence), “回顾” (recap), “接下来” (what's next), key takeaways, a self-test list or a maxim. The next lesson is mentioned only in the ending section, once.

## Subheadings

Subheadings let readers always know where they are: use the concept name plus an angle, with the same concept name repeated across the subheadings, so the TOC reads as this lesson's outline.

```text
Sampling 解决的问题 → Sampling 的工作原理 → Sampling 的优势 → 实现方式 → 何时使用 Sampling
Claude Code 与 Claude 有何不同 → 智能体循环 → 上下文 → 工具 → 权限 → 回顾
```

## Rhythm of figures and text

- **When explaining the problem and the mechanism, put a figure or a hands-on component every one or two paragraphs.** 1–4 figures per lesson; ending sections such as benefits and when to use get no figures.
- **First a sentence ending in a colon, then the figure, then one or two sentences of explanation after it.** When contrasting two options, each figure is followed by a paragraph “**选项 1：** ……” (Option 1: …).
- **Contrasts and lists are written as lists with bold labels** (“**降低服务器复杂性：** 服务器不需要直接集成语言模型” (Lower server complexity: the server does not need to integrate a language model directly)) or as paired sections; Academy lessons have no tables.
- **At most one or two admonitions per lesson**, using only the two kinds Academy uses: `:::tip[小提示]` at the end of a section, and `:::important[关键要点]` in the ending.

## Before and after a rewrite

**Intro and problem.** Before the rewrite, the intro had three paragraphs explaining the previous lesson, the reference implementation and this lesson's goal, and the first subheading began by explaining the prototype store:

> 一个 Agent 工具由两半组成：模型读到的**定义**，和执行器运行的**代码**。定义告诉模型能做什么、参数怎么填；代码把这次调用交给商店已有的系统。两半之间的那条线就是工具边界：线的一侧是模型的判断，另一侧是系统的逻辑。
>
> 在《循环与第一个工具》里，我们用一个 Python 函数在六条示例商品里做关键词匹配……默认配置下它有 21 个工具……
>
> 读完这一节，您将能够说出……

After the rewrite (the reading feel the user confirmed):

> 工具把商店已有的系统接给模型。模型只决定搜什么，检索、排序和校验都留在系统一侧。这条分工线就是工具边界。
>
> ## 工具边界解决的问题
>
> 假设顾客问：“有没有 200 美元以内的双人帐篷？”Agent 得先找出帐篷，再去掉超预算的。您有两个选择：
>
> （图：整个商品目录摊在模型面前）
>
> **选项 1：** 把整个目录放进上下文，让模型自己筛。几件商品时可行，但真实商店的目录放不进上下文，模型也看不到商店的排序信号。
>
> （图：模型发出一次搜索，商店返回结果）
>
> **选项 2：** 给模型一个搜索工具。模型只决定搜什么，找商品、排顺序交给商店自己的搜索系统。

**A table turned into a labeled list.** Before the rewrite it was a five-row table, each row one sentence of exactly what the model received. After the rewrite it says only what to do for each kind of failure, leaving the exact words to the walkthrough:

> - **参数不合要求：** 告诉模型哪个字段错了，改了再调。
> - **商品买不了：** 请模型告诉顾客，推荐有货的替代品，等顾客自己选。
> - **本店不提供：** 请模型直接告诉顾客。
> - **工具出故障：** 请模型用手上已有的信息继续。

**One walkthrough step.** Before the rewrite it was two paragraphs of about 200 characters, naming seven code names. After the rewrite:

> **整理参数**
> 执行器先整理参数：关键词过长会被截断，筛选条件不合规就把出错的字段退回给模型。整理好的参数交给后端，执行器自己不做检索。
