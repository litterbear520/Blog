# multi-agent-orchestrator 配图术语表

图里的叫法和正文、alt 一致。字体用默认的思源黑体：原图是手绘线条配粗圆的无衬线字，小赖手写体太细，和保留下来的英文原像素放在一起不搭。

## 保留英文（原像素不动）

Claude Code、Codex、T3 Code、Orca、MCP、CLI、Skill、LLM、Coordinator、Worker A/B、(Run #1)/(Run #2)、Task #1、Dispatch #1/#2、Mailbox、Transactional Outbox、AppThread、ProviderThread、T1–T6、delegate_task、get_status、ENV: Agent ID、`git diff | jq | for -> orca dispatch`。

## 译名

两处没有照字面译，免得和正文打架：左图的 Native Harness 框里装着两个模型，正文却把“原生 harness”定义为 Claude Code、Codex 这类官方工具，所以写“一个 Harness”；双层交接图左边的 Tier 1/2/3 和正文的“两层”对不上，中间一行其实是编排器，所以写“上层 / 中间 / 下层”。

| 原文 | 译名 |
| ---- | ---- |
| Orchestrator / Orchestration Tool | 编排器 / 编排工具 |
| Single Harness / Native Harness（左图的框）/ Native Tools | 单一 Harness / 一个 Harness / 原生工具 |
| Shared Tools & Loop / Context & Messaging | 共用的工具和循环 / 上下文与消息 |
| Tool Schemas loaded / call / wait | 工具 schema 已载入 / 调用 / 等待 |
| MCP Server / Skill Manual | MCP 服务器 / Skill 手册 |
| Single Bash Call / 3 tasks at once | 一次 Bash 调用 / 一次派出 3 个任务 |
| RPC Execution Tree / Persistent Mailbox Queue | RPC 执行树 / 持久化 Mailbox 队列 |
| Forced to relay everything / New instance / No direct link | 被迫转达所有消息 / 新实例 / 没有直连 |
| Send ‘?’ / Persistent / unbothered / Suspends in place | 发出问题 / 持久运行 / 不受打扰 / 原地挂起 |
| Routes · Queues · Suspends · Wakes | 路由 · 排队 · 挂起 · 唤醒 |
| zombie tasks / stale workers | 僵尸任务 / 过期 Worker |
| Single DB Transaction / spawn cmd / Background Loop | 同一个数据库事务 / 启动命令 / 后台循环 |
| Stale -> Dropped / Accepted / Active | 已过期 → 丢弃 / 接收 / 当前 |
| Tier 1/2/3 / Full User Ledger / Native Sessions | 上层 / 中间 / 下层 / 完整的对话记录 / 原生 session |
| Paste delta / Pasted / Cache Reused | 补上增量 / 补上的 / 缓存复用 |
| Inject / Message / Persist / Handoff（头图） | 注入 / 消息 / 持久化 / 交接 |
