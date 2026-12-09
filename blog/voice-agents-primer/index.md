---
slug: voice-agents-primer
title: 语音代理架构：级联、延迟与流水线
date: 2026-12-09
toc_max_heading_level: 2
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

第一次做出一个语音代理并亲自和它通话时，那种体验就像在 2003 年打卫星电话：动不动就冷场，语调生硬，偶尔我话还没说完，它就压着我的声音自顾自往下讲。同一个产品，文字版完全能用，语音版却根本没法用。也是在那一刻我才明白，文本工程和语音工程根本不是同一门手艺。

{/* truncate */}

只要引入音频，系统在延迟表现、出错方式和架构取舍上，就都和文本系统完全是两回事。语音代理不只是给 LLM 接了个扬声器。它是一条流水线，而流水线上的每一个阶段，都在和同一个限制较劲：时间。

**TL;DR**：生产级语音代理通常由语音转文字、LLM 和文字转语音组成，整条链路要在 500–800 毫秒内完成一次来回。到了 2026 年，级联架构（STT → LLM → TTS）依然是默认选择，因为每个阶段都能观测、也能单独替换。端到端语音模型跳过了转录环节，从而大幅压低了延迟。流式处理让各个阶段重叠执行，而不是首尾相接、把耗时一层层累加。至于这条流水线上的记忆问题，那是另一个独立课题，我放在了[本系列的下一篇](/blog/voice-agent-memory)里讲。

![实时语音代理架构：一条持续听、思考并说话的流式循环，包含回声消除、VAD、流式 STT、LLM、流式 TTS 和打断检测](./voice-agent-architecture.webp)

这篇文章会拆解语音代理流水线的实际运转方式，对比级联与端到端语音模型两条架构路线，算清楚手头的延迟预算，讲明什么是全双工以及它难在哪里，再聊一聊哪些设计决策决定了语音代理听起来像真人还是像机器人。

## 三阶段流水线

最常见的语音代理架构，核心就是三个依次衔接的阶段。

**语音转文字**（STT）负责接收麦克风采集的原始音频，将其转成 LLM 能处理的文本。主流方案包括 OpenAI Whisper（开源、准确率极高，但有延迟）、Deepgram（低延迟流式转录，经过生产环境验证）、AssemblyAI（准确率不错，支持流式传输）以及其他几家服务。这里的关键指标不只是词错误率（<Term tip="Word Error Rate，转录出错的词占总词数的比例，越低说明识别越准">WER</Term>），还包括*转录耗时*（time to transcript），也就是产出转录文本需要多久。一份准确率 98% 但要等 800 毫秒才出结果的转录，往往不如准确率 95%、150 毫秒就能出结果的方案好用。

**LLM** 是大脑。它接收转录文本，结合上下文和记忆，生成回复。文本场景里用的模型到这里照样能用，但提示词的写法得变：语音对话每一轮更短、更随意，而且模型绝对不能输出 Markdown、编号列表或大段文字。每一句回复都得适合自然地念出来。

**文字转语音**（TTS）把 LLM 生成的文本回复转成音频。市面上的方案从早期机械感很重的系统，到如今听起来几乎以假乱真的现代神经 TTS 都有，包括 ElevenLabs、Cartesia（延迟极低）、OpenAI TTS、PlayHT 等。在生产环境中，最关键的指标是*首个音频块时间*（time to first audio chunk），也就是用户要等多久才能听到第一声回应。

把这三个阶段拼在一起并不难，难的是让整段对话听起来流畅自然。

## 级联与端到端语音模型

在深入级联流水线之前，有必要先了解另一条架构路线——端到端语音模型。大约一年半以前，这条路线还几乎不存在。

级联就是上面讲的这套流程：STT 把音频转成文字，LLM 生成文字，TTS 再把文字转回音频。它的好处在于每个阶段都完全可控、完全可观测，而且各个组件可以独立替换。代价也很明显：首先是延迟，每个阶段都会增加耗时，而且没法总做到无缝重叠；其次是信息损失，LLM 听不见用户的语气和犹豫，只能看到转成文字的结果；再就是情绪表现单薄，LLM 察觉不到用户正在烦躁，TTS 也不会跟着内容自然调整语气。

端到端语音模型彻底跳过了转录这一步，直接输入音频、输出音频。代表性的方案包括 OpenAI Realtime API（基于 GPT-4o）、Kyutai Moshi 和 Sesame CSM。因为省去了独立的 STT 和 TTS 环节，延迟大幅下降。Kyutai Moshi 公布的响应延迟在 200–300 毫秒之间，比任何级联系统都更接近真人的对话节奏。模型的<Term tip="说话时的语调、节奏、重音和停顿等声音特征">韵律</Term>和情绪表现也更好，因为它直接听原始音频、直接生成音频，不会在转成文字的过程中把这些细节磨平。

代价是，你会失去级联系统在工程上最顺手的那些能力：你很难检查模型到底“听到了”什么，也没法在下个季度随手换一个更好的 STT；工具调用和结构化输出的表现也更弱，因为模型听的和说的都是音频，这些本该写成文字的内容没法像在文本模型里那样直接生成；而且目前每分钟的通话成本，仍远高于在级联流水线里跑一个又小又快的 LLM。

放到 2026 年，绝大多数生产级语音代理——比如客服、电话系统，以及给现有系统加语音入口——依然更适合采用级联架构。可控性、可观测性以及成熟的组件生态，价值都超过了端到端模型在延迟上的优势。但对于更看重自然对话、不太依赖精确工具调用的场景（比如陪伴类产品、语言私教、免提助手），端到端模型已经具备了实打实的竞争力。在押注某一条路线之前，两条路线都值得先心里有数。

本文接下来的内容聚焦在级联架构上，因为工程上最有意思的挑战都集中在这里。

## 延迟预算

要让一场语音对话显得自然，从用户说完一句话，到听见代理回应的第一个字，总耗时需要控制在大约 500–800 毫秒以内。超过这个范围，用户就会察觉到延迟；超过 1.5 秒，体验就像出了故障。因此，想让语音代理显得自然，本质上是在和时间赛跑。

我们拆开看看，一个最朴素的串行语音代理，时间都花在了哪里：

| 阶段 | 典型延迟 |
| ---- | ---- |
| 音频采集 + <Term tip="语音活动检测，用来判断音频里什么时候有人在说话、什么时候停了">VAD</Term> 说话结束检测 | 100–300 毫秒 |
| STT 转录 | 150–400 毫秒 |
| LLM 首 token 延迟（TTFT） | 300–800 毫秒 |
| TTS 首个音频块 | 100–300 毫秒 |
| 网络开销 | 50–150 毫秒 |
| **总计** | **700 毫秒–1.95 秒** |

哪怕按最乐观的数字算，总耗时也已经踩在可接受的红线边缘；按悲观的情况算，听起来就像对方信号很差。正因如此，语音代理本质上是一道延迟工程题，而不只是 AI 问题。做得最好的语音产品，背后都是把每一毫秒都当成头等工程问题来抠的团队。

破局之道不是孤立地把每个阶段都提速一点（当然那也有用），真正能打通瓶颈的是**流式处理**——让各个阶段重叠运行，而不是排着队串行。

## 流式处理：压低延迟的唯一出路

在朴素的串行流水线里，你要等用户说完、等完整转录出来、发给 LLM、等完整回复生成完，最后再把整段文字交给 TTS。每一步都死等上一步结束，延迟就一层层叠加起来。

换成流式流水线后，LLM 一开始吐出 token，TTS 就立刻启动，不用等整段回复写完。LLM 一个 token 接一个 token 地往外流，TTS 边收边实时合成音频——通常会先缓存 5–15 个 token 再合成第一个音频块，免得播放时断断续续。

![语音代理流水线：从用户说完这一轮到代理输出首个音频块的流式循环与各阶段延迟](./voice-agent-pipeline.webp)

这样一来，LLM 还在生成第二句话时，用户就已经听到了回复的第一个字。ElevenLabs’ Conversational AI、Bland.ai 和 Retell AI 这些生产级语音系统，正是靠这种方式，在底层依然使用强力 LLM 的前提下，把端到端响应延迟压到了 600 毫秒以内。

## 半双工与全双工

选半双工还是全双工，是语音代理设计中最重要、却也最容易被低估的架构决策之一。

**半双工**就像对讲机里的“按住说话”：一方说完，另一方再说。用户说话时系统只管听，听完了再回复，回复完了再继续听。这种模式实现起来简单，但体验像在互发语音留言。拿来做简单的指令式交互（比如“定一个 5 分钟的闹钟”）没问题，拿来做自然对话就会让人很抓狂。

**全双工**才是真人对话的真实状态：双方可以同时开口、互相打断，可以在对方说到一半时顺嘴应一声“嗯嗯”，也能实时做出反应。实现全双工要难得多。系统必须一边听、一边生成并播放音频，这意味着你必须解决<Term tip="用户在代理说话时开口插话，代理要停下来听">打断</Term>问题。

所谓**打断**，就是代理还在说话时，用户插话开口的情况。设计得当的全双工系统会通过 VAD 检测到用户开始说话，立刻切断自己的音频输出，取消排队待播的 TTS 音频块，转而处理新的输入。设计糟糕的系统则不管用户怎么插话，依然自顾自往下念，体验非常糟糕。

处理打断在技术上有三重难点。第一，你需要一个能把用户人声和扬声器播放的代理声音区分开来的语音活动检测（VAD）模型，否则代理会听见自己的声音，误以为有人打断了自己。第二，响应必须够快：VAD 一旦触发，音频输出要在几毫秒内切断，不能拖到 300 毫秒之后。第三，你还要决定怎么处理打断那一刻录到的半截音频——用户是真的开口了，还是不小心发出的杂音？

目前业内主流的做法是使用 [Silero VAD](https://github.com/snakers4/silero-vad)，这是一个轻量级的神经网络 VAD 模型，可以在本地运行，延迟极低（每 32 毫秒音频块约耗时 10 毫秒）。把它和<Term tip="音频信号处理技术，用来抵消扬声器播放后被麦克风再次收进来的声音">回声消除</Term>（从麦克风收音里滤掉代理自己的声音）结合起来，就能搭出一套靠谱的打断检测系统。

## 轮流发言管理

真人聊天并不是严格遵守“你说完、我再说”的交替节奏。我们会在对方说话时顺口附和（“嗯嗯”“对”），会在对方话音还没完全落定时就提前接话，也会借助韵律线索（语调、节奏、尾音渐弱）来示意“我说完了，该你了”。现有的语音代理处理起这些信号来，还显得很笨拙。

最简单的办法是根据音量大小判断说话是否结束：静音满 *N* 毫秒，就当用户说完了。问题在于，人边想边说时停顿 500 毫秒再正常不过，并不代表话已说完。等太久，代理显得反应迟钝；等太短，又会把用户的话硬生生截断。

更好的方案会把静音检测与韵律分析（语调有没有按陈述句收尾的规律降下来？）、语义分析（目前转录出来的文字是不是已经构成一个完整意思？）结合起来。有些系统还会用一个又小又快的 LLM，根据现有的转录文本预测用户这句话大概有没有说完，实际效果出奇地好。

这仍然是一个活跃的研究方向，[LiveKit Agents](https://github.com/livekit/agents) 框架就支持可插拔的<Term tip="判断用户这一轮是不是真的说完了、该轮到代理开口，通常会综合停顿和语义">轮次检测</Term>策略，其中就包括基于模型的方案。

## 完整架构

一套生产级语音代理流水线，大体就长文章开头那张图那样：一条持续听、思考并说话的流式循环。

对话状态（历史记录、记忆、上下文）放在 LLM 提示词里，每一轮对话都会重新组装。音频传输层（负责在用户设备和你的服务器之间来回搬运音频字节）通常分两种：浏览器端代理用 <Term tip="浏览器原生支持的实时音视频传输协议，延迟很低">WebRTC</Term>，电话系统代理则用 <Term tip="电话网络常用的两套协议：SIP 负责建立和挂断通话，RTP 负责传输实时音频流">SIP/RTP</Term>。

## 一个最小可用的语音代理

为了让前面的概念落到实处，下面是一段语音代理在实战中大致的串联代码。这是一条简化版的 <Term tip="开源的语音和多模态 AI 应用框架，后文的 LiveKit Agents 也是同类框架">Pipecat</Term> 风格流水线，展示各个部件怎样拼在一起。生产代码还会加上错误处理、可观测性和大量配置项，但底层架构完全一样。

```python
from pipecat.frames.frames import LLMMessagesFrame
from pipecat.pipeline.pipeline import Pipeline
from pipecat.pipeline.runner import PipelineRunner
from pipecat.pipeline.task import PipelineTask
from pipecat.services.deepgram import DeepgramSTTService
from pipecat.services.openai import OpenAILLMService
from pipecat.services.cartesia import CartesiaTTSService
from pipecat.transports.services.daily import DailyTransport
from pipecat.vad.silero import SileroVADAnalyzer

async def main():
    # 内置 VAD 和回声消除的 WebRTC 传输层
    transport = DailyTransport(
        room_url, token, "Voice Bot",
        DailyParams(
            audio_in_enabled=True,
            audio_out_enabled=True,
            vad_enabled=True,
            vad_analyzer=SileroVADAnalyzer(),
            transcription_enabled=False,
        ),
    )

    # 流水线的三个阶段
    stt = DeepgramSTTService(api_key=DEEPGRAM_KEY)
    llm = OpenAILLMService(api_key=OPENAI_KEY, model="gpt-4o-mini")
    tts = CartesiaTTSService(api_key=CARTESIA_KEY, voice_id=VOICE_ID)

    # 面向语音的系统提示词（下文详述）
    messages = [{
        "role": "system",
        "content": "You are a voice assistant. Keep replies short and natural."
    }]

    # 串联流水线：音频输入 → STT → LLM → TTS → 音频输出
    pipeline = Pipeline([
        transport.input(),
        stt,
        LLMMessagesFrame(messages),
        llm,
        tts,
        transport.output(),
    ])

    task = PipelineTask(pipeline)
    await PipelineRunner().run(task)
```

就这么简单。四十行代码，你就拥有了一个基于 WebRTC 的流式语音代理，自带 VAD、回声消除、打断处理和全双工音频能力。`DailyTransport`、`SileroVADAnalyzer` 以及各路流式服务背后藏着惊人的复杂度，但应用层的代码可以保持得非常精简。像 Pipecat 和 LiveKit Agents 这样的框架已经把编排层的脏活累活扛下来了，你只需要专注在产品真正独特的那部分上。

## 组件选型

具体选哪些组件，很大程度上取决于你的业务场景：

**追求最低延迟**：Deepgram Nova-2（STT）+ 蒸馏后的 7–8B 模型（LLM）+ Cartesia Sonic 或 ElevenLabs Flash（TTS）。这套组合能稳定把延迟压在 500 毫秒以内。

**追求最高准确率**：Whisper large-v3 或 AssemblyAI（STT）+ GPT-4o 或 Claude Sonnet（LLM）+ ElevenLabs Turbo（TTS）。准确率更高，但延迟会超过 800 毫秒。

**电话线路部署**：用 Twilio 处理音频传输，Deepgram 做 STT，配一个小尺寸 LLM，再用 ElevenLabs 或 AWS Polly 做 TTS。PSTN（公共电话网）本身会引入额外延迟——光<Term tip="播放前先缓存一小段音频，抵消网络时快时慢的影响，缓存越多延迟越高">抖动缓冲区</Term>通常就要占去 150–200 毫秒——设定响应时间目标时必须把这部分算进去。

**完全自托管、隐私优先**：Whisper.cpp（本地 STT）+ 通过 Ollama 运行的 Llama-3（本地 LLM）+ Coqui/VITS 或 Piper（本地 TTS）。非常适合私有化部署，具体延迟取决于你的硬件配置。

## 面向语音的 LLM 提示词

面向语音的提示词工程值得单独提一提。回复必须为“说出来”而写，而不是为“看”而写。这意味着：

- 不要用 Markdown 格式、项目符号或标题，这些符号会被 TTS 原封不动地念出来，听着十分怪异
- 多用短句，保持自然的说话节奏；从句层层嵌套的长难句，光靠听很难跟上
- 避免列清单，改用“首先……然后……最后……”这样的口语衔接
- 用词随意、口语化一些，念出来会更自然
- 在需要花时间计算或查询时，适度加一句过渡的话（比如“我帮您查一下”）

<Tabs groupId="prompt-lang">
<TabItem value="en" label="English">

```python
SYSTEM_PROMPT = """You are a voice assistant. Your responses will be spoken aloud.
Follow these rules strictly:
- Respond in natural conversational language, as you would speak it
- Never use bullet points, numbered lists, headers, or markdown
- Keep responses concise — 2-4 sentences for most answers
- Use natural speech patterns with contractions (you are, it is, I will)
- If you need more time to think, say 'let me think about that for a moment'
"""
```

</TabItem>
<TabItem value="zh" label="中文">

```python
SYSTEM_PROMPT = """你是一个语音助手，你的回复会被朗读出来。
请严格遵守以下规则：
- 用自然、口语化的语言回复，就像平时开口说话那样
- 绝对不要使用项目符号、编号列表、标题或 Markdown 格式
- 回复保持简洁，大多数回答控制在 2 到 4 句话
- 使用自然的日常口语和简略说法，避免生硬的书面语
- 如果需要多想一会儿，就说“让我稍微想一下”
"""
```

</TabItem>
</Tabs>

## 尚未解决的难题

上面讲的基础流水线，如今业内已经摸得很透了。真正把平庸的语音代理和出色的语音代理拉开差距的，是下面这几个难题。

**嘈杂环境**是语音代理最容易被低估的杀手。用户在咖啡馆打电话、旁边开着电视，或者孩子在同一个房间里说话，STT 的准确率都会断崖式下跌。模型照样会交出一份转录文本，只是内容是错的，而 LLM 还会信心满满地回答一个用户压根没问过的问题。Krisp 和 RNNoise 这类降噪工具对稳态噪声（空调、风扇、车流声）效果显著，但面对非稳态噪声（旁人说话、带人声的音乐、突然的巨响）就棘手得多。你可以在面向语音的提示词里打个补丁，让代理在识别置信度低时请用户再说一遍，但这只是权宜之计，算不上真正的解决方案。

**多说话人场景**是几乎没有生产级语音代理能处理好的情况。试想一通家庭客服电话：配偶和孩子都在同一间屋子里，时不时插两句嘴。代理的 STT 会把三个人的声音拼成一段东拼西凑的转录文本，LLM 随即对着一个谁也没提过的问题作答。解决思路是说话人分离（弄清楚*谁*说了*什么*）。Pyannote-audio 是目前最主流的开源方案，但加上它之后，每一轮都会多出 200–400 毫秒的延迟，而且对短句的识别准确率依然偏低。大多数团队干脆不去解决这个问题。

**长对话**会让语音代理比文本代理更快撞上上下文窗口上限，因为每一句话都要转录、保存，并在随后的每一轮里重新塞回上下文。一通 30 分钟的客服电话，光对话历史就能轻松堆出 6000–10000 个 token，这还没算系统提示词和 RAG 上下文。你需要一套记忆架构，负责总结更早的轮次、提取持久有效的事实、按需重新加载相关上下文——而且最要命的是，这一切都必须塞进同一份 500 毫秒的延迟预算里。这是这个领域最棘手的工程难题之一。

**口音与说话风格**会让 STT 的准确率天差地别。一个在美式英语基准测试里 WER 只有 5% 的模型，换到印度英语可能升到 15%，尼日利亚英语到 20%，面对口音较重的非母语者甚至会飙到 30%。Deepgram 和 AssemblyAI 在这方面进步很大，但如果你的产品面向全球用户，一定要拿真实用户的口音专门测一遍，别光信厂商宣传的基准分数。

## 后续方向

这篇入门文章讲的是整体架构，真正有意思的工程工作全在细节里。在后续文章中，我会逐层拆解延迟，看清每一毫秒究竟花在了哪儿；聊一聊打断问题，以及生产系统怎样正确实现全双工；讨论[在延迟预算内搭建记忆层](/blog/voice-agent-memory)，以及[评估语音代理](/blog/evaluating-voice-agents)（标准 LLM 评测完全漏掉了这部分）；还会讲到电话基础设施，包括 WebRTC 与 SIP 的取舍以及关键的<Term tip="把音频压缩传输并在另一端还原的格式或程序，不同方案在音质、带宽和延迟间权衡">编解码器</Term>选择，还有现代 TTS 如何表达情绪与韵律。

语音代理领域迭代极快，LiveKit、Daily、Pipecat 这类框架让底层基础设施的门槛比一年半前低了一大截。架构模式正在趋同，现在的难关全在细节里：让低延迟真正带来“对面坐着真人”的在场感，让记忆真正带来对话的延续感，让轮流发言真正像一场自然交谈。

如果你也在做这个方向的产品，欢迎随时找我聊聊。

---

*如果你觉得这篇文章有意思，欢迎告诉我你的想法。可以在 [Twitter](https://twitter.com/manthanguptaa)、[LinkedIn](https://www.linkedin.com/in/manthanguptaa/) 上分享，或者发邮件到 guptaamanthan01[at]gmail[dot]com 联系我。*

## 参考文献

- [Silero VAD](https://github.com/snakers4/silero-vad)：轻量级神经网络语音活动检测模型
- [LiveKit Agents](https://github.com/livekit/agents)：开源语音代理框架
- [Pipecat](https://github.com/pipecat-ai/pipecat)：面向语音与多模态 AI 应用的开源框架
- [Deepgram Nova-2](https://deepgram.com/)：低延迟流式 STT 服务
- [Cartesia Sonic](https://cartesia.ai/)：超低延迟神经网络 TTS 服务
- [Kyutai Moshi](https://kyutai.org/Moshi.pdf)：延迟低于 300 毫秒的开源端到端语音模型
- [OpenAI Realtime API](https://platform.openai.com/docs/guides/realtime)：基于 GPT-4o 的端到端语音接口
- ElevenLabs、Bland.ai 与 Retell AI 公开文档中的延迟基准数据

---

*参考文章：[Voice Agent Architecture: Cascade, Latency, and the Pipeline](https://manthanguptaa.in/posts/voice_agents_primer/)*
