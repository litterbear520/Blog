// 收藏页（/collection）的短帖：别人发的推文这类一段话的内容，按作者和文章排在同一节。
// author 是页面上显示的作者名，和 collection.js 的键一致时与这位作者的文章排在一起；
// date 是发帖的日期（台北时间）；zh 是页面上显示的中文，英文帖子另存原文 en，页面上有“原文”按钮切换；
// 段落之间空一行；images 是下载到 static/img/collection/ 的配图。
export default [
  {
    id: '2136923689232855137',
    author: 'Thariq',
    date: '2026-12-27',
    url: 'https://x.com/trq212/status/2136923689232855137',
    zh: `我最近很喜欢用这条提示词来避免 AI 味：

实现过程中，遇到我提示词里没写、涉及品味和设计的决定，随时记进一份清单。最后把这份清单输出给我，每项都写上你当时还考虑过哪些其他方案。`,
    en: `a prompt I've been liking to avoid slop:

while implementing this, keep a running list of the taste and design decisions you run into that weren't in my prompt. Output them for me at the end, along with the other options you considered for each one.`,
  },
  {
    id: '2135528443358097745',
    author: 'Jinjing Liang',
    date: '2026-12-23',
    url: 'https://x.com/JinjingLiang/status/2135528443358097745',
    zh: `我现在最喜欢的 AI 提示词：

“Get this 10000% right and ultra low risk”
（把这件事 10000% 做对，而且风险要极低）`,
    en: `My favorite AI prompt now:

"Get this 10000% right and ultra low risk"`,
  },
  {
    id: '2132202069406994826',
    author: 'Thariq',
    date: '2026-12-14',
    url: 'https://x.com/trq212/status/2132202069406994826',
    zh: `我觉得用 Agent 做复杂的新项目，最好的办法是：

- 写一份详细的 spec，让模型反过来向你提问
- 做可交互的 HTML 原型，覆盖核心流程、设计等（迭代到感觉不错为止）
- 把这些上下文交给 Agent，把任务拆开，一块一块做
- 按需要迭代
- 如果最后跑偏太多，就扔掉，带着新了解到的信息重来

直接拿一份 spec（更糟的是只靠一条提示词）一次性做完，效果还是不好，我通常都会后悔，就算模型能做到。`,
    en: `I think the best way to build complex new projects with agents is to:

- write a detailed spec, ask the model to interview you
- make interactive html mockups that cover the core flows, design, etc (iterate until it feels good)
- give the agent that context and break down the work,  build it piece by piece
- iterate as needed
- if you end up diverging too much, throw it out and start again with the new information you've learned

one shotting from a spec (or even worse, a prompt) is still bad, and I usually regret it, even if the models can do it`,
  },
  {
    id: '2130563337302004007',
    author: 'poteto',
    date: '2026-12-09',
    url: 'https://x.com/poteto/status/2130563337302004007',
    zh: `有时候你就是得给它来一句“咱们得再快很多才行。超、超、超、超、超、超快。让我开开眼。我相信你，老铁”。`,
    en: `sometimes you just gotta hit em with a "we need to go way faster. way, way, way, way, way, way faster. impress me. i believe in u big dawg"`,
  },
  {
    id: '2128595523787431957',
    author: 'poteto',
    date: '2026-12-04',
    url: 'https://x.com/poteto/status/2128595523787431957',
    zh: `你可以试试下面这条提示词

审计这个仓库里所有给 agent 看的非结构化文本（AGENTS.md、skills、cursor rules、架构和规格类的 Markdown 文档），尽可能把它们替换成可执行代码、类型定义、lint 规则和测试。然后用实测证明，哪些文字真的值它占用的 context window。

1. 盘点：列出每一份文档、规则和 skill 文件及其字节大小，把里面的每一条说明归为三类：
- 复述代码或类型定义（删掉）
- 能用工具检查（改成 lint 规则、编译器检查、带类型的 API 或测试，然后删掉文字）
- 只能靠判断的取舍（仅在足够精简时作为保留候选）

2. 裁剪并交给工具检查：先把能用工具检查的规则迁进 CI、lint 和测试里，删掉没用的文字，把根目录指令精简到只剩自动检查查不到的内容。

3. 在保留任何剩余的指令或 skills 之前，先跑一轮盲评消融（ablation）eval：
- 从这个仓库里挑 1 到 2 个有代表性的真实任务，配上客观评分标准（rubric）和高难度的测试用例（stress test）。
- 预先锁定（pre-register）裁剪规则再开跑，例如：文字更多的那组，中位数得分要比文字更少的那组至少高 2 分，否则就弃用文字更多的那组。
- 每种条件在干净的 commit 上跑 3 次全新、隔离的重复实验（replicate），各组之间只有被测文字不同，其余完全一致：
A：当前完整的指令和 skills
B：只保留领域知识的指令
C：只保留最精简的根目录指令（0 个 skills，无额外文档）
- 检查会话记录（transcript），看被测的文字有没有漏进不该有它的那一组（核实哪些文件真的被打开过，哪些只是挂在系统提示词里）。
- 用独立的 judge model 配合自动化验证测试打分，只盲评 diff 和构建产物（去掉分支名、SHA 和备注）。

4. 输出评分表，列出从未被打开过的文档和 skills，说明额外文字在哪些地方起了反作用、在哪些地方帮了忙，并按预先锁定的裁剪规则，删掉所有不达标的内容。反复出现的失败模式，用测试或 lint 规则拦住，不要再写新文字。`,
    en: `here's a prompt you can try

Audit all unstructured agent-facing text in this repo (AGENTS.md, skills, cursor rules, architecture/spec markdown docs) and replace as much of it as possible with executable code, types, lints, and tests. Then prove empirically what text actually earns its context window.

1. Inventory: list every doc, rule, and skill file, its byte size, and classify each claim into:
   - Restates code or types (delete)
   - Mechanically enforceable (convert into a linter, compiler check, typed API, or test, then delete the prose)
   - Irreducible judgment call (candidate to keep, only if concise)

2. Prune and enforce: move enforceable rules into CI/lints/tests first, delete the dead prose, and shrink root instructions to only what automated checks cannot catch.

3. Run a blinded ablation eval before keeping any remaining instructions/skills:
   - Pick 1 to 2 representative real tasks from this repo with an objective rubric and stress tests.
   - Pre-register a prune rule before running (for example: drop the larger text set unless its median beats the smaller set by at least 2 points).
   - Run 3 fresh isolated replicates per condition on clean commits that differ ONLY in the text under test:
     - A: full current instructions/skills
     - B: domain-only instructions
     - C: minimal root instructions only (0 skills/extra docs)
   - Audit transcripts for leaks (verify which files were actually opened vs just sitting in the system prompt).
   - Grade blinded diffs + built artifacts only (strip branch names, SHAs, and notes) using a separate judge model + automated probe tests.

4. Report the scorecard, which docs/skills were never opened, where extra text hurt or helped, and delete everything that fails the pre-registered prune rule. Turn any recurring failure modes into tests or lints, not new prose.`,
  },
  {
    id: '2127183911050690606',
    author: 'poteto',
    date: '2026-11-30',
    url: 'https://x.com/poteto/status/2127183911050690606',
    zh: `在提示词里顺手加点“empirical(ly)”，有点像作弊码

• be empirical（靠实测说话）
• prove empirically（用实测证明）`,
    en: `it’s kind of a cheat code to sprinkle in “empirical(ly)” into your prompts

• be empirical
• prove empirically`,
  },
  {
    id: '2126754224843473374',
    author: 'poteto',
    date: '2026-11-29',
    url: 'https://x.com/poteto/status/2126754224843473374',
    zh: `你的提示词听起来应该有点异想天开

• 把这个提速 100 倍
• 把代码库删掉一半，不能破坏任何功能
• 把我们修过的每个 bug 都写成 property test
• 找出所有隐含的不变式，给出形式化证明，或者找出反例`,
    en: `your prompts should feel a little delusional

• make this 100x faster
• delete half the codebase without breaking anything
• turn every bug we've ever fixed into a property test
• find all implicit invariants, formally prove them or find counterexamples`,
  },
  {
    id: '2123898792487576021',
    author: 'poteto',
    date: '2026-11-21',
    url: 'https://x.com/poteto/status/2123898792487576021',
    zh: `试试 pstack 里的 /no-comments！或者更好的办法是，让你的 agent 把它改成一条 lint 规则。

https://github.com/cursor/plugins/blob/main/pstack/skills/no-comments/SKILL.md`,
    en: `give /no-comments from pstack a try! or better yet, ask your agent to turn it into a lint rule

https://github.com/cursor/plugins/blob/main/pstack/skills/no-comments/SKILL.md`,
  },
  {
    id: '2123798388227403983',
    author: 'Matt Pocock',
    date: '2026-11-20',
    url: 'https://x.com/mattpocockuk/status/2123798388227403983',
    zh: `今日提示词（有点长）：

检查 <我的代码库 | 这部分代码> 里的每一条代码注释。

把每条注释归为以下四类：

- 复述代码（Tautology）：只是重复代码里已经能看出来的内容
- 借口（Excuse）：很多注释是在替凑合的实现开脱，让 agent 蒙混过关，接着这种实现会在代码里扩散开来
- 过时（Stale）：提到的代码或实现信息已经不再适用
- 决策记录（Decision Record）：记录代码里重要、但光看代码看不出来的决策

对每条注释做如下处理：

- 复述代码/过时：删掉注释
- 借口：删掉注释，并提一个 issue 修复这个凑合的实现
- 决策记录：移到 ADR 里

做完这些之后：

- 给 <我的代码库 | 这部分代码> 加一条禁止写注释的 lint 规则
- 考虑到这次 PR 不会把所有注释都删完，采用只减不增的策略（ratchet）
- 在这个仓库里创建一个 /delete-comment skill，方便以后重复这套流程
- 帮我估算一下，删掉所有注释能减少多少行代码

---

我被说服了——注释有害论`,
    en: `Prompt of the day (a long one):

Take a look at every code comment in <my codebase | this section of the code>.

Categorise each comment as:

- Tautology: simply repeats what is already visible from the code
- Excuse: many comments allow the agent to get away with a hacky implementation, which then gets propagated through the code
- Stale: references code or implementation information that is no longer relevant
- Decision Record: documents an important, non-obvious decision about the code

For each comment, take this action:

- Tautology/Stale: delete the comment
- Excuse: delete the comment and file an issue to fix the hacky implementation
- Decision Record: move it into an ADR

Once this is done:

- Create a lint rule banning comments for <my codebase | this section of the code>
- Take a ratchet approach, assuming not all comments will be deleted this PR
- Create a /delete-comment skill in this repository so we can repeat this process later
- Estimate for me how many lines of code we'll shed by deleting all comments

---

I'm sold - comments considered harmful`,
  },
  {
    id: '2119888414736859356',
    author: 'Matt Pocock',
    date: '2026-11-10',
    url: 'https://x.com/mattpocockuk/status/2119888414736859356',
    zh: `用好 grilling 的一个小技巧

与其讲“做什么”，不如多解释“为什么”。

反例：“我想给管理员做一个数据分析面板，带图表和筛选功能”

正例：“管理员现在看不到应用里重要数据的全貌”

如果你一上来就讲自己想好的方案，agent 就会照着这个方案走。它会以为重要的事都已经定好了，只追问你实现细节。

但如果你描述的是问题，就给了 agent 更大的发挥空间。

这样聊下来，对话会深入得多，质量也会高得多。`,
    en: `One tip to improve your grilling

Instead of talking about the 'what', try explaining more of the 'why'.

BAD: "I want to build an analytics panel for admins with graphs and filters"

GOOD: "Admins can't currently see an overview of the important data in the app"

If you start by explaining your proposed solution, the agent will stick to it. It'll assume all the important stuff is settled, and just grill you on implementation.

But if you describe the problem, you'll give the agent license to be more creative.

You'll end up with a much deeper, better conversation.`,
  },
  {
    id: '2118240689091908028',
    author: 'James',
    date: '2026-11-05',
    url: 'https://x.com/Jamesmv49/status/2118240689091908028',
    zh: `建议每个人都要注册一个美区 PayPal。

注册过程超级简单，你只需要：

1.美国节点，最好是家宽，不要用机场IP；

2.中国护照；

3.美国手机号；

4.谷歌邮箱；

5.从谷歌地图找一个真实的美国住宅地址，找免税州的；

6.一张招商银行的全币种信用卡。

注册地址：https://www.paypal.com/us/home

点击Sign Up开始注册。英文不好就把页面翻译成中文。

注册类型选个人的，选择在网页上注册，方便你翻译成中文。

往下按照要求填入你的个人邮箱、电话号码进行验证。

验证通过后，根据页面要求填写个人信息。姓名填写和护照一致的个人真实姓名的汉语拼音，名在前、姓在后；再填写美国地址，填写完之后就可以创建账户。

需要验证个人身份证件，国家选中国，证件类型选护照，千万不要用身份证，不然秒封。

个人身份验证通过后，再绑定你的招商银行的全币种信用卡。

再到你的美区Apple ID里面添加支付方式为PayPal。

用你的美区Apple ID订阅Claude，超级丝滑。美元支付，直接用人民币还款。我用两年了，特别稳。

注意：不是所有中国信用卡都可以用，我亲测招商银行的VISA全币种卡、万事达人民币普卡可以用。其他外币卡应该也可以。但那种双币种卡应该不行。自己可以去试试。

除了订阅AI，用美区PayPal海外网上支付的应用场景非常广泛。在跨境支付中具有重要的基础地位，与Wise和iFAST GB并列跨境金融基础设施三驾马车。`,
    images: ['/img/collection/2118240689091908028-1.jpg'],
  },
];
