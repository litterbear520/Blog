# multi-agent-orchestrator-2 配图术语表

沿用第一篇 `../multi-agent-orchestrator/GLOSSARY.md` 的叫法和字体（思源黑体）。

## 保留英文（原像素不动）

MCP、ACP、Claude Code、Codex、OpenCode、T3 Code、Orca、Paseo、delegate_task、Headless CLI、CLI、SDK A/B/C、stream-json、Git Worktree、Worktree A/B、Docker、auth/、Agent A/B、CODEOWNERS、API、Schema、Worker、api/*、ui/*、Rebase -> CI、Main、Agent Teams、Skill、DAG。

## 译名

| 原文 | 译名 |
| ---- | ---- |
| Orchestrator / Native Harness | 编排器 / 原生 Harness |
| Part 1 / Part 2 | 第一篇 / 第二篇 |
| Outward Tool Call / Downward Control | 向外的工具调用 / 向下的控制 |
| MCP Server / ACP Client / Model Calls Tools / Controlled Agent | MCP 服务器 / ACP 客户端 / 模型调用工具 / 受控的 Agent |
| Start / Steer / Approve / Stream | 启动 / 干预 / 审批 / 流式输出 |
| Native SDKs / Hybrid / Pragmatic Today | 原生 SDK / 混合 / 当下的务实做法 |
| Hard to steer / Private Protocol / Standard / Long-Tail / OSS Harnesses | 难以干预 / 私有协议 / 标准 / 长尾 / 开源 harness |
| File / Dir Lock / Shared Repo / Blocked / Most Common | 文件锁 / 目录锁 / 共享仓库 / 被阻塞 / 最常用 |
| Shared Runtime / Port / Cache / Keys / Container / Env | 共享的运行时 / 端口 / 缓存 / 密钥 / 容器 / 环境 |
| Isolates / Cost | 隔离 / 代价 |
| Preventing Logical Conflicts / Borrow proven human team norms | 防止逻辑冲突 / 借用人类团队验证过的规范 |
| Shared Contract / Ownership Boundaries / Merge Queue / Read-Only / Branch | 共享契约 / 归属边界 / 合并队列 / 只读 / 分支 |
| Determinism / Autonomy / Deterministic Graph / Soft Guidance | 确定性 / 自主性 / 确定性的图 / 软性引导 |
| Plan / Code / Test / Review | 规划 / 编码 / 测试 / 审查（正文写“规划 → 实现 → 跑测试 → 独立审查 → 合并”，第一格和正文统一成“规划”） |
| Sweet Spot for Coding / Nodes + Edges | 写代码的最佳平衡点 / 节点 + 边 |
| Rule: Code owns gates & budget. Model owns execution. | 原则：关卡和预算归代码，执行归模型。 |
| Outer Orchestration Sandbox (Project Boundary) / Unified Approval UI | 编排层的外层沙箱（项目边界）/ 统一的审批界面 |
| Intercepted Permissions / Builder Slot / Reviewer Slot | 拦截下来的权限请求 / 写代码的容器 / 做审查的容器（正文把 container slot 叫“容器”，图跟正文） |
| Open CLI (Weak / No Sandbox) / RW / RO | 开源 CLI（沙箱很弱或没有）/ 读写 / 只读 |
| Credential Proxy / External APIs / API Keys / Git Tokens / Never injected into workers | 凭据代理 / 外部 API / API 密钥 / Git token（和正文一致）/ 不会注入到 Worker 里 |
| Outer Sandbox / Drive / Isolate / Control / Sandbox / Proxy（头图） | 外层沙箱 / 驱动 / 隔离 / 管控 / 沙箱 / 代理 |
| From Demo to Production (Part 2)（头图） | 从 Demo 到生产（下） |
