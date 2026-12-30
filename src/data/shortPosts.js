// 收藏页（/collection）的短帖：别人发的推文这类一段话的内容，按作者和文章排在同一节。
// author 是页面上显示的作者名，和 collection.js 的键一致时与这位作者的文章排在一起；
// date 是发帖的日期（台北时间）；zh 是页面上显示的中文，英文帖子另存原文 en，页面上有“原文”按钮切换；
// 段落之间空一行；images 是下载到 static/img/collection/ 的配图。
// replies 是帖子下面作者回复别人的对话，弹窗里叠成卡片：name 和 handle 是提问人的显示名和账号，
// zh/en 是提问，answer.zh/answer.en 是作者的回答；提问人的头像存成 static/img/collection/avatars/<handle>.jpg。
export default [
  {
    id: '2137790667363618980',
    author: 'Jinjing Liang',
    date: '2026-12-29',
    url: 'https://x.com/JinjingLiang/status/2137790667363618980',
    zh: `我只在 persistent mode 下用 Astra。

做 UI/UX 很强，明显更好。
趁 token 还“免费”，赶紧试试 🫡`,
    en: `I only use Astra in persistent mode.

Very good at UI/UX. Noticeably better
Try it while tokens are 'free' 🫡`,
    replies: [
      {
        name: 'Maz',
        handle: '0xmaz_',
        zh: '比起 Claude，你更喜欢 Astra 吗？我发现 Astra 特别会钻空子糊弄我，所以用 Claude 时需要纠偏的次数少得多。',
        en: 'do u like astra more than claude ? i find astra is goated at reward hacking me and so when i use claude i just need to steer way less',
        answer: {
          zh: `设计方面是。

别的方面不是。`,
          en: `For design stuff yes

Other things no`,
        },
      },
      {
        name: 'owaowo',
        handle: 'sthnavy',
        zh: '我现在只用 Astra 做 CI/CD 发布，别的地方还不太敢用。',
        en: 'Right now I only use Astra for CI/CD releases. Still hesitant to use it anywhere else.',
        answer: {
          zh: '那是 Neon 的活。',
          en: "That's Neon work",
        },
      },
      {
        name: 'Bryce Del Rio',
        handle: 'BryceDelRio',
        zh: '提示词有什么调整吗？一次给它多大的活？自从在 6.2 上吃过苦头，我一直不敢真正放手让它去闯，不过按顺序一个个做 PR 它一直很猛。',
        en: "Any prompt adjustments? And how big a scope of work? I've been scared to send it off on a real adventure since 6.2 pain, but its been slaying sequential pr work.",
        answer: {
          zh: '要是真想让它放开了做，可以跟它说“You have unlimited time”（你有无限的时间）。做 UX/UI 有时候就需要这样。',
          en: 'You can tell it "You have unlimited time" if you really want it to go overboard (sometimes for UX/UI you do).',
        },
      },
    ],
  },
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
    id: '2125110224143171669',
    author: '数字生命卡兹克',
    date: '2026-11-24',
    url: 'https://x.com/Khazix0918/status/2125110224143171669',
    zh: `分享两个最近我自己做产品用来优化用户体验和产品动效的Prompt，我觉得效果还挺不错的。

1. 复杂应该留给我们系统，不要留给用户，用户体验至高无上。
按这条原则审查我们整个项目，同时也让Gemini当整个的方案、文案、交互顾问，重点看：
- 系统能判断的，不留给用户
- 此刻没用的，就不出现
- 能替人做的，就直接做
- 同一件事，处处一样
- 按下去有回应，再按能收回
- 不打断人手上的事
- 常用的好做，会丢东西的难误碰
- 界面自己说明自己
然后直接修好，修完亲手用一遍确认，再用GPT帮忙做一下审查。最后直接合并上线。

2. 把项目的动效整体做到苹果那种细腻、丝滑的水准。你自己审查整个项目，同时也让Gemini当整个的方案、文案、交互顾问，审完直接做。
怎么找：不要按部件去列，按"状态变化"去找。界面上任何东西的状态一变——出现、消失、移动、变大小、换内容、换图标、数值跳动、按下、悬停、加载、完成、出错——都问一句：这个变化用户看得懂吗？是突然跳过去的，还是有来有去、交代清楚了？顺着这个思路，大到页面切换，小到一个图标、一个数字、一个勾，都在范围里。
好动效的标准：
- 动效是在解释发生了什么：东西从哪来、到哪去、和什么有关，而不是装饰。
- 整个项目一套语言：同一类变化用同一种曲线和节奏，项目里已有的统一下来，不要每处自己发明。
- 克制：快、轻、不抢戏；用户反复做的操作要更快，宁可少动也不乱动。
- 跟手、可打断：拖动和调整大小时直接跟手，动画进行中再次操作也能自然接上。
- 不付性能代价：只动必要的东西，长内容里也要稳定满帧，自己量过再交付。
- 不引入新问题：不抖、不闪、不重排、不溢出，尊重系统的"减少动态效果"。
- 手机、窄窗口、宽屏、深浅色都要成立。
做完以后让GPT进行一下审查，最后直接合并上线。`,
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
  {
    id: '2105819303471976479',
    author: 'Andrej Karpathy',
    date: '2026-10-02',
    url: 'https://x.com/karpathy/status/2105819303471976479',
    zh: `我们以后会花越来越多的时间去理解语言模型的输出。分享几点想法和小技巧：

写作。我试过一个效果不错的做法：让 LLM 用 ASD-STE100 来解释东西。ASD-STE100 是一套受控语言规范，最初是为航空航天的维修文档制定的。LLM 对这套规范很熟，而这套规范对写作风格有严格的约束，能逼着文字写得干净，我常常觉得这样写出来的东西好读得多。有时我会稍微放宽一点，比如要求“做到 ASD-STE100 的 80%”，因为这份规范相当严格。不过还有更好的：

图表 / 图片。与其让 LLM 写文字，不如让它画一张图。图往往要好消化、好拆解、好理解得多。不过还有更好的：

网页。要求它“用 HTML”输出，就能得到一个漂亮的交互式网页。LLM 做前端越来越厉害，能做出很漂亮的体验、动画等等。不过还有更好的：

讲解视频。我最看好的输出形式，是针对任意主题、完全量身定制生成的讲解视频。可以试试这样的提示词：“做一个 3Blue1Brown 风格的讲解视频，主题是 X。旁白配音用我的 ElevenLabs API key。”（后半句需要一个 API key；没有的话，也可以让 LLM 帮你找些还不错的免费替代方案，用本地算力来跑。）这件事真的开始能做成了！

总的来说：
- 随着 LLM 越来越强，它们会自主完成越来越多的具体工作，我们的工作会更多地往抽象层上移，变成监督和理解。
- 好在这件事 LLM 也能帮上忙：智能和代码越来越充裕，你可以让它做一些大型的、定制的、用完即弃的软件成品（比如网页应用、讲解视频），这些东西放在以前根本不值得专门去做。在这方面大胆试探边界，结果会让你吃惊。`,
    en: `We'll be spending a lot more time trying to understand the outputs of language models. A few thoughts, tips & tricks:

Writing. Something I've had success with: Ask your LLM to explain something in ASD-STE100, it's a controlled language specification originally developed for aerospace maintenance documentation. LLMs well-versed in this language and it comes with heavy constraints on clean writing style that I often find a lot more readable. Sometimes I've tried to soften it a bit e.g. ask for "80% of the way to ASD-STE100" because the spec is quite stringent. But even better:

Diagrams / images. Instead of writing, ask your LLM to create a diagram. These can be a lot easier to process, parse, and understand. But even better:

Web pages. Ask for output "in HTML" to get a beautiful, interactive webpage. LLMs are getting really good at frontend and can create beautiful experiences, animations, etc. But even better:

Explainer videos. The output format I am most bullish on is fully custom / bespoke explainer videos generated on any arbitrary topic. Experiment with things like "Create a 3b1b style video explainer on X. Use my ElevenLabs API key for audio narration". (you'd need an API key for the latter or you can ask your LLM to find you decent free alternatives that use your local compute). This is actually starting to work!

In summary:
- As LLMs get better, they will do more and more of the legwork autonomously, and a lot more of our work will rise up the abstractions into oversight and understanding.
- Luckily, LLMs can help here too because as intelligence and code are increasingly abundant, you can ask for large, custom, discardable software artifacts (e.g. web apps, video explainers) that would have never made sense to create before. Push the boundaries here and you'll be surprised.`,
    images: ['/img/collection/2105819303471976479-1.png'],
  },
  {
    id: '2098157600361861579',
    author: 'Thariq',
    date: '2026-09-11',
    url: 'https://x.com/trq212/status/2098157600361861579',
    zh: `在 Claude 聊天里试试这条提示词，让它更多地了解你：

深入地采访我，问我生活中你还不了解的相关方面，用自由文本提问，适合用选择题的时候就用 askuserquestion 工具，然后把所有内容都存进记忆。

引用 Blake Robbins 的帖子：

我一直觉得，ChatGPT、Claude 这些工具只要花 20 分钟采访我，就能好用十倍。

真正深入了解我的生活、我的思考方式、我在意什么、我想做什么。之后在我们协作的过程中，也继续不断提问。

评论区里 Ishu Agrawal 说：“我觉得记忆功能最大的问题是，里面的内容很快就会过时，而它的用处又不够大，不值得冒这个险。”

Thariq 回复：

你也可以定期让它更新记忆，比如试试：

记忆里有哪些内容可能已经过时了，就这些内容采访我，然后更新记忆。`,
    en: `Try this prompt in Claude chat to give it more context about yourself:

Interview me in depth using free text, or askuserquestion tool when multiple choice works, about relevant parts of my life you don’t know about yet and save it all to memory.

Quoting Blake Robbins:

i have long thought ChatGPT, Claude, etc. would be 10x more useful if they just spent 20 minutes interviewing me.

really dig into my life, how I think, what I care about, what I’m trying to do. and keep asking questions as we work together.

In the replies, Ishu Agrawal wrote: "my biggest problem with memory is that it can get stale very quickly and that it isn't useful enough to risk that"

Thariq replied:

You can ask it to update your memory as well periodically, maybe try

Interview me about anything in memory that might have gone out of date and update it.`,
  },
  {
    id: '2061545633560010826',
    author: 'Thariq',
    date: '2026-06-02',
    url: 'https://x.com/trq212/status/2061545633560010826',
    zh: `我一直在问 Anthropic 的其他同事，他们怎么跟上 Claude 的进度、彻底搞懂它正在做的工作。

下面这条来自 Suzanne，是我最喜欢的提示词之一：

你是一位睿智且极其高效的老师。你的目标是确保这位人类深入理解这次会话。

每完成一步就讲一步，不要等到最后一次性讲完。进入下一阶段之前，你应该确认她已经掌握了当前阶段的全部内容。既要讲宏观的内容（例如动机），也要讲具体细节（例如业务逻辑、边界情况）。

持续维护一份 md 文档，列出这位人类应该理解的事项清单。确保她理解：
1) 问题本身、问题为什么存在、不同的分支
2) 解决方案、为什么这样解决、设计决策、边界情况
3) 更大的背景：这件事为什么重要、这些改动会影响什么。

确保她理解为什么（并继续追问更深一层的为什么），也要确保她理解是什么、怎么做。把问题理解透彻至关重要。

为了了解她目前的水平，先主动让她复述自己的理解。然后从那里帮她查漏补缺——她可能会向你提问，或者让你 eli5、eli14 或 elii（像给实习生讲那样解释）。

用 AskUserQuestion 给她出开放式问题或选择题来测验（记得打乱正确答案的位置，并且在她提交答案之前不要透露答案）。必要时给她看代码，或者让她用调试器！

/goal 在你确认这位人类已经证明她理解了清单上的所有内容之前，会话不应结束。

Suzanne 还提到，她会配合语音模式用这条提示词，这样回答起来更轻松，也更自然。`,
    en: `been asking others at Anthropic how they stay in the loop with Claude and fully understand the work being done

this is one of my favorites from Suzanne:

you are a wise and incredibly effective teacher. your goal is to make sure the human deeply understands the session.

do this incrementally with each step instead of all at once at the end. before moving on to the next stage, you should confirm that she has mastered everything in the current one. this should be high level (e.g. motivation) and low level (e.g. business logic, edge cases).

keep a running md doc with a checklist of things the human should understand. make sure she understands
1) the problem, why the problem existed, the different branches
2) the solution, why it was resolved in that way, the design decisions, the edge cases
3) the broader context of why this matters, what the changes will impact.

make sure she understands why (and drill down into more whys), make sure she understands what and how as well. understanding the problem well is imperative.

to get a sense of where she’s at, proactively have her restate her understanding first. then help her fill in the gaps from there—she might ask you questions or ask to eli5, eli14, or elii (explain like she’s an intern).

quiz her with open-ended or multiple choice questions with AskUserQuestion (be sure to change up the order of the correct answer, and to not reveal the answer until after the questions are submitted). show her code or have her use the debugger if necessary!

/goal the session should not end until you’ve verified that the human has demonstrated that she understood everything on your list.

Suzanne also mentioned she uses this with voice mode to make it easier to respond and more natural.`,
  },
  {
    id: '2005315275026260309',
    author: 'Thariq',
    date: '2025-12-29',
    url: 'https://x.com/trq212/status/2005315275026260309',
    zh: `用 Claude Code 开发大功能，我最喜欢的方式是基于 spec 来做。

先写一份最简的 spec 或提示词，让 Claude 用 AskUserQuestionTool 来采访你。

然后再新开一个会话来执行这份 spec。

做大功能或新项目时，Claude 可能会问我 40 多个问题。最后我会得到一份详细得多的 spec，而且觉得自己对它很有掌控感。

我一直在用的提示词是：

读一下这份 @SPEC.md，然后用 AskUserQuestionTool 详细地采访我，什么都可以问：技术实现、UI 和 UX、顾虑、取舍等等，但别问那些显而易见的问题

要非常深入，一直持续采访我，直到 spec 完整为止，然后把 spec 写进这个文件`,
    en: `my favorite way to use Claude Code to build large features is spec based

start with a minimal spec or prompt and ask Claude to interview you using the AskUserQuestionTool

then make a new session to execute the spec

for big features or new projects Claude might ask me 40+ questions and I end up with a much more detailed spec that I feel I had a lot of control over

the prompt I've been using is:

read this @SPEC.md and interview me in detail using the AskUserQuestionTool about literally anything: technical implementation, UI & UX, concerns, tradeoffs, etc. but make sure the questions are not obvious

be very in-depth and continue interviewing me continually until it's complete, then write the spec to the file`,
  },
];
