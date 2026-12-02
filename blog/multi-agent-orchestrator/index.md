---
slug: multi-agent-orchestrator
title: 如何从零构建多 Agent 编排器（上）
date: 2026-12-02
image: /img/blog/hero-multi-agent-orchestrator.jpg
description: 把 Claude Code、Codex 这样的 harness 组成一支团队，编排器要解决能力注入、Agent 间通信、状态容错和上下文交接四个问题；T3 Code 和 Orca 在每一层各有不同的取舍。
---

![如何从零构建多 Agent 编排器：编排器居中，左下是 Claude Code，右下是 Codex，箭头上分别写着注入、消息、持久化、交接，两者之间有一封信在传递](/img/blog/hero-multi-agent-orchestrator.jpg)

最近，我一直在拆解 T3 Code、Orca 这类多 Agent 编排工具的架构。站在用户的角度，把不同厂商的模型放在一起协作，体验确实很爽。但真要让 Claude Code 和 Codex 配合干活，最难的部分几乎和提示词无关，全都是实打实的系统工程问题。

于是我反过来问了自己一个简单的问题：如果要从零做一个多 Agent 编排工具，从底向上需要哪些模块？每一层真正要做的工程权衡是什么？这篇不贴样板代码，直接从第一性原理出发，围绕每一层的目标和取舍来拆解整套架构。

{/* truncate */}

## 编排工具与 Agent harness

在聊架构之前，先得把两个经常混为一谈的概念分开：Agent <Term tip="包在模型外面的那层程序，负责组装上下文、执行工具调用、管理会话">harness</Term> 和编排工具。

Claude Code、Codex 这类官方工具属于原生 Agent harness。它们围绕模型提供了一整套运行环境，包括工具链、提示词格式和 Agent 循环。

想把一个模型的能力发挥到极致，用它自己的原生 harness 通常是最好的选择。因为这个模型在后训练阶段，就是专门针对这套循环和工具格式调教出来的。

你可能会问，OpenCode、DeepSeek Harness 这类 harness 不也能接入多家模型厂商，让不同模型共用同一个工作区吗？但这种多模型协作仍然发生在单个 harness 内部，所有模型共用的是同一套工具。

T3 Code 和 Orca 这类工具处在更上面一层，它们才是编排工具。编排工具并不打算取代底层的 Claude Code 或 Codex，而是把这些原本彼此隔离、互不知道对方存在的 harness 包起来，组建成一支团队。在同一个 harness 里跑多个模型相对容易，编排工具真正要解决的是跨 harness 协作。

![Agent Harness 与编排工具的对比。左边是单一 Harness：一个 Harness 里有模型 A 和模型 B，共用一套工具和循环，下面写着“简单：同一套工具，同一份上下文”。右边是编排工具：编排器（T3 Code / Orca）负责上下文与消息，下面挂着 Claude Code 和 Codex，各自带着原生工具，下面写着“困难：上下文互相隔离，没有直连通道”](./harness-vs-orchestrator.webp)

一旦把不同模型厂商的 harness 放到一起协作，四个环环相扣的工程问题就会依次冒出来：

- **能力注入**：底层模型怎么知道自己正运行在编排器里，并且可以调动其他 Agent？
- **Agent 间通信**：两个 Agent 之间没有直接连通的管道，消息和任务怎么流转？
- **状态与容错**：运行中随时可能意外崩溃，怎么保证全局状态完整不乱？
- **上下文交接**：每个 harness 都有各自隔离的 <Term tip="会话：一次对话从开始到结束的整段记录">session</Term>，切换模型时，怎么保住对话历史和提示词缓存？

## 第一步：让模型知道自己正运行在编排器里

编排器要做的第一件事不是调度，而是先教会底层模型两件事：

- 你正运行在我的宿主环境里；
- 你有能力调动其他 Agent。

目前主流的做法有两种：MCP，以及 CLI + <Term tip="技能：一份写给模型的使用说明，用到时才读进上下文">Skill</Term>。

- **MCP**（如 T3 Code）：编排器启动一个 MCP 服务器，把 `delegate_task` 这类编排动作注册为标准工具，再把它们的 JSON schema 直接注入模型 API 原生的 `tools` 参数里。
- **CLI + Skill**（如 Orca）：系统提示词会告诉模型去读一份 Skill 手册。需要协作时，模型自己去读手册，然后在终端里执行编排器的 CLI 命令。

![模型怎样调用编排器：MCP 与 CLI + Skill。左边 MCP（T3 Code）：LLM 已载入工具 schema，每次调用都经过 MCP 服务器到编排器的 delegate_task、get_status，调用一次等待一次；优点是 schema 严格、可靠性高，缺点是每次调用都是一次 LLM 往返。右边 CLI + Skill（Orca）：Skill 手册告诉 LLM 怎么调用，LLM 把 CLI 写进一次 Bash 调用（git diff | jq | for -> orca dispatch），一次派出 3 个任务给编排器；优点是用管道一次分出多个任务、上下文开销低，缺点是 CLI 命令字符串可能写错](./mcp-vs-cli-skill.webp)

两种方案各有明显的取舍：

- **可靠性与规范性**：MCP 占优。参数类型和必填字段走的是模型原生的工具调用协议，底层有约束解码兜底，很少出错。用 CLI 时，模型要自己拼接 shell 命令字符串，记错参数、引号写岔，或者干脆跳过 Skill 手册凭记忆猜命令，这些情况都会发生。
- **复杂工作流编排**：CLI 占优。在一次 Bash 调用里，模型就能把编排命令直接串进 Unix 管道。它可以先跑 `git diff`，用 `jq` 解析输出，再套一层 `for` 循环，一次分出三个子任务。MCP 做不到这一点，每次工具调用都是孤立的一次往返。
- **接入成本**：CLI 几乎零门槛。只要一个 Agent 能操作终端（这也是编程 Agent 必备的能力），就能立刻接入编排器。相比之下，有些 Agent 要支持 MCP，还得额外装插件或者手动配置。
- **上下文开销**：CLI + Skill 轻得多。MCP 会在一开始就把所有已注册工具的完整 JSON schema 全塞进上下文，哪怕这一轮根本用不到编排功能，也得照付这部分 token 开销。CLI + Skill 则是按需加载。

| 对比维度 | MCP（如 T3 Code） | CLI + Skill（如 Orca） |
| ---- | ---- | ---- |
| 调用可靠性 | 高 | 中 |
| 工作流编排能力 | 弱 | 强 |
| 接入成本 | 中 | 极低 |
| 上下文开销 | 较高 | 低 |

## 核心问题：Agent 之间怎么通信？

模型能调用编排器之后，真正的架构难题才刚刚开始：当 Agent A 想让 Agent B 做一件事或回答一个问题时，这条消息到底怎么送达？

Agent 之间从不直接对话，编排器始终站在中间当传话人。这个中间层怎么设计，分出了两种截然不同的通信模型：一种是 <Term tip="远程过程调用：像调用函数一样发出请求，等对方返回结果">RPC</Term> 执行树，围绕 <Term tip="协调者：负责拆分任务、派给其他 Agent、汇总结果的那个 Agent">Coordinator</Term> 按“发请求、等返回”的方式派发任务；另一种是持久化 <Term tip="邮箱：每个 Agent 有自己的收信地址，发给它的消息先在这里排队">Mailbox</Term> 队列，借鉴 <Term tip="一种并发模型：每个 actor 有自己的信箱，彼此只靠发消息协作">Actor 模型</Term>，让每个 Agent 长期存活并拥有独立地址。

### T3 Code 风格：RPC 执行树

RPC 模型的体验很像异步函数调用：Coordinator 调用派发工具，拉起一个子 Agent，拿到线程句柄后就可以去忙别的事，同时异步等待这个子 Agent 完成任务并返回结果。这种做法的好处是简单，编排器几乎不用维护中间的运行状态。

但只要协作稍微复杂一点，短板就会暴露出来。假设一个负责后端的 <Term tip="领到子任务、具体干活的 Agent">Worker</Term> 写代码写到一半，不清楚接口规范里的某个字段名。由于纯 RPC 模型完全建立在“请求—返回”机制之上，这个 Worker 只能先停下手里的活，把问题当成阶段性结果退回给 Coordinator。哪怕编排器之后支持按同一个线程句柄恢复运行，每一次来回沟通仍然要绕道 Coordinator，变成新的一次往返。

![RPC 执行树（T3 Code 的做法）。Worker A 第一次运行时遇到问题卡住，返回并退出；Coordinator 被迫转达所有消息，带着答案新起一个 Worker A 第二次运行；Worker A 和 Worker B 之间没有直连。底部写着“每问一次就多一次 RPC 调用，主线程的上下文不断膨胀”](./rpc-execution-tree.webp)

这会立刻带来两个瓶颈：

- Coordinator 沦为消息中转站。它要反复处理零碎的恢复调用和重新派发，主线程的上下文很快就会被撑爆。
- Worker 之间无法互相沟通。哪怕 Worker A 只是想向 Worker B 问一个字段名，问题也必须经由 Coordinator 转交。整个团队的效率上限，全卡在 Coordinator 这一个点上。

### Orca 风格：持久化 Mailbox 队列

Mailbox 模型借鉴了 Actor 模型的思路：每个活跃的 Agent 都是一个持续存在的独立实体，有自己的 <Term tip="收件箱：存放发给这个 Agent 的消息的地方">inbox</Term> 地址。

还是拿刚才卡住的那个后端 Worker 举例。它不用停掉重来，而是直接给对应的队友发一条消息，然后原地挂起。编排工具收到这条消息后，会检查收件方的状态：如果对方正在执行工具调用，消息就在队列里等着，直到对方这一轮结束再投递。等回复到达，编排工具再把挂起的 Worker 从停下的位置直接唤醒。

这样就跳出了“调完即毁”的一次性执行模式。Worker 之间可以实现真正的双向异步通信和点对点协作，全程不用打扰 Coordinator。代价则是工程复杂度显著上升：编排工具现在必须亲自负责消息的路由和排队，以及 Agent 挂起、唤醒的整套生命周期管理。

![持久化 Mailbox 队列（Orca 的做法）。Worker A 发出问题并原地挂起；编排器的 Mailbox 队列负责路由、排队、挂起和唤醒，等 Worker B 空闲时送达；Worker B 发回答复，编排器把 Worker A 原地唤醒，它接着干。Coordinator 不受打扰。底部写着“不用重启：路由、排队和唤醒都由编排器负责”](./mailbox-queue.webp)

有意思的是，不只第三方编排器，前沿的原生 harness 在多轮协作上也在向 Mailbox 模式靠拢。各家的主要区别在于 Mailbox 存在哪里：

- **本地 JSON 文件**：Claude Code 的 Agent Teams 会给每个队友配一个本地 JSON 文件作为 inbox。
- **内存队列**：Codex Multi-Agent V2 把消息队列维护在进程内存里。
- **外部数据库**：Orca 把 Mailbox 存进 SQLite，重启也不丢消息，还能支持<Term tip="一个任务等它依赖的任务完成后，才自动开始执行">依赖触发</Term>。

## 状态持久化与容错

在接口和通信之下，是状态管理与崩溃恢复。

剥掉各种包装，底层做法其实很朴素：这些编排工具都会把运行状态持久化到外部数据库，或者配合文件锁存进 JSON 文件。真正的区别在于各家防的是故障的哪个阶段：执行之前，保证任务可靠地派发出去；还是执行之后，挡住过期的写入。

在派发之前，T3 Code 重点保证可靠送达。它的定位是一个多客户端同步的控制平面，各端之间的状态一致排在第一位。编排器既要更新数据库里的状态，又要拉起本地或远程的 Agent 进程。如果程序刚在数据库里把任务标成“运行中”，还没来得及真正启动进程就崩了，重启后就会留下一个僵尸任务。

T3 Code 用 <Term tip="事务性发件箱：把状态更新和待执行的命令写进同一个数据库事务，再由后台循环取出执行">Transactional Outbox</Term> 模式来解决这个问题。状态更新和待执行的派发命令会放进同一个数据库事务里提交，再由后台循环扫描并执行这些命令。这样即使断连或崩溃，还没执行的命令仍留在数据库里，重启后接着执行，所有接入的客户端都能保持严格同步。

![状态容错：Outbox 与 Task / Dispatch。左边 T3 Code 的 Transactional Outbox：在同一个数据库事务里写入 Task = 运行中和 Outbox 里的启动命令，后台循环再去启动 Agent 进程，不怕崩溃、各端同步，崩溃时不留下僵尸任务。右边 Orca 的 Task 与 Dispatch：Task #1 当前对应 Dispatch #2，Worker A（Dispatch #1）的结果已过期、被丢弃，Worker B（Dispatch #2）的结果被接收，挡住过期 Worker 的覆盖写入](./outbox-vs-dispatch.webp)

在派发之后，Orca 的重心是在多个终端、多个 git worktree 里并行调度，并隔离过期的 Worker。设想这样一个场景：一个任务先派给了 Worker A，Worker A 卡死了，Coordinator 等到超时，把任务改派给 Worker B。几分钟后，Worker A 突然恢复过来，把结果交回，直接覆盖了 Worker B 刚产出的新结果。

为了堵住这个漏洞，Orca 把逻辑上的 Task 和每次具体的 <Term tip="派发：把一个 Task 交给某个 Worker 的一次具体尝试，每次重新派都换一个新 ID">Dispatch</Term> 分开。每次重新派发，都会生成一个新的 Dispatch ID。过期的 Worker 拿着旧 ID 回报结果时，编排器直接丢弃。

这两种模式并不是二选一的对立关系，生产级别的编排器往往两个都需要。Transactional Outbox 重试时本身就可能触发重复派发，用 Dispatch ID 做隔离正好构成天然的第二道防线。

## 切换模型时的上下文交接

最后一个值得细看的设计，是 T3 Code 的上下文交接机制。

如果你每天都在用编排工具，对下面这个流程一定不陌生：在同一个对话里，先用 Codex 跑第 1–3 轮写完实现，第 4–5 轮切到 Claude Code 设计重构方案，第 6 轮再切回 Codex 动手改代码。

第 6 轮切回去时，最直接的做法是给 Codex 新开一个 session，把第 1–5 轮的对话记录从头重新发给它。但这样做有两个硬伤：

- Codex 在第 1–3 轮攒下的提示词缓存全部失效，你得重新按全价支付 token 费用。
- 更糟的是，Codex 在第 1–3 轮通过工具调用读过的所有文件内容全丢了，它只能把代码库重新读一遍。

![双层上下文交接（T3 Code）。上层 AppThread 是完整的对话记录：T1 到 T3 用 Codex，T4、T5 用 Claude Code，T6 切回 Codex。中间的编排器取出 T4–T5，发现 Codex 已同步到 T3，只自动补上 T4–T5。下层 ProviderThread 记录原生 session：Codex 原生 session 被复用，T1–T3 的缓存复用，补上 T4–T5 后运行 T6；Claude 原生 session 里是 T4–T5，已同步到 T5。底部写着“编排器只补增量，T1–T3 的缓存和工具调用记忆都保留”](./context-handoff.webp)

T3 Code 的解法是把一次对话拆成两层：

- `AppThread`（面向用户的对话记录）：完整记录从第 1 轮到第 6 轮的全部对话。
- `ProviderThread`（各 harness 的 session 映射表）：记录每个底层 harness（Codex、Claude Code 等）的原生 session ID，并配一个游标，标记这个 session 已经同步到第几轮。

第 6 轮切回 Codex 时，编排工具查一下映射表，发现 Codex 的原生 session 已经同步到了第 3 轮，只缺第 4 轮和第 5 轮。于是它直接复用原来的原生 session，只把缺的这两轮作为增量追加进去。如果第 7 轮再切回 Claude Code，走的也是完全一样的逻辑。

注意：提示词缓存有有效期，不同厂商从几分钟到一小时不等，隔得太久再切回去，缓存可能已经失效。

## 拼出完整架构

把这四层叠起来，就是一个多 Agent 编排工具的完整骨架：

- **能力注入**：选 MCP 换取严格的工具调用规范，还是选 CLI + Skill 换取管道灵活性和更低的上下文开销。
- **Agent 间通信**：选 RPC 执行树保持实现简单，还是选持久化 Mailbox 队列实现真正的异步点对点协作。
- **状态与容错**：用 Transactional Outbox 扛住崩溃，用 Task / Dispatch 分离挡住过期的 Worker。
- **上下文交接**：用两层记录追踪对话，配合增量同步，保住每个 harness 各自的提示词缓存和工具调用记忆。

[下一篇文章](/blog/multi-agent-orchestrator-2)，我们会继续探讨编排工具的另外几个方面：

- 如何在底层驱动各个 harness？
- 多个 Agent 同时干活时，怎么避免冲突？
- 不同 Agent 的工作权限该怎么管？

读完下一篇，你就掌握了从零搭出一个简易编排器所需的全部知识。如果不想错过下篇，欢迎继续关注。

---

*参考文章：[How to Build a Multi-Agent Orchestrator from Scratch](https://x.com/ErwinWu000/status/2127418399672463751)*
