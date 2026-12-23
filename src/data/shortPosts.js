// 收藏页（/collection）的短帖：别人发的推文这类一段话的内容，按作者和文章排在同一节。
// author 是页面上显示的作者名，和 collection.js 的键一致时与这位作者的文章排在一起；
// date 是发帖的日期（台北时间）；zh 是页面上显示的中文，英文帖子另存原文 en，页面上有“原文”按钮切换；
// 段落之间空一行；images 是下载到 static/img/collection/ 的配图。
export default [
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
