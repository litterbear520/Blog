# 《如何从零构建多 Agent 编排器》原图出处

原文：[How to Build a Multi-Agent Orchestrator from Scratch](https://x.com/ErwinWu000/status/2127418399672463751)（Erwin，X 长文）。原图取自用户保存的离线页面（图片以 base64 内嵌），原样存成 `src/multi-agent-orchestrator/*.jpg`；这个目录不进仓库，改译名要重渲时从原帖重新下载，或请用户再给一次离线页面。

| 编号 | 文章里的位置 | 成品文件 | 原图尺寸 |
| ---- | ---- | ---- | ---- |
| hero | 头图 | static/img/blog/hero-multi-agent-orchestrator.jpg | 2000×800 |
| fig01 | 编排工具与 Agent harness | harness-vs-orchestrator.webp | 1376×768 |
| fig02 | 第一步 | mcp-vs-cli-skill.webp | 1376×768 |
| fig03 | T3 Code 风格：RPC 执行树 | rpc-execution-tree.webp | 1376×768 |
| fig04 | Orca 风格：持久化 Mailbox 队列 | mailbox-queue.webp | 1376×768 |
| fig05 | 状态持久化与容错 | outbox-vs-dispatch.webp | 1376×768 |
| fig06 | 切换模型时的上下文交接 | context-handoff.webp | 1376×768 |

## 出图

```bash
./rmac multi-agent-orchestrator/figNN          # 六张正文图
./rmac multi-agent-orchestrator/hero           # 头图，渲染后再贴标题下划线：
rsync -aq specs/ mac:figure-l10n/specs/ && ssh mac 'cd figure-l10n && uv run --with pillow python specs/multi-agent-orchestrator/underline.py' && rsync -aq mac:figure-l10n/out/ out/
```

原图是 JPEG，成品转成 WebP（质量 90，每张 60–95 KB）；头图转 JPEG（质量 88），因为 frontmatter 的 `image` 拿它当分享卡片图。
