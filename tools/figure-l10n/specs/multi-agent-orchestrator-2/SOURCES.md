# 《如何从零构建多 Agent 编排器（下）》原图出处

原文：[How to Build a Multi-Agent Orchestrator from Scratch (Part 2)](https://x.com/ErwinWu000/status/2128133510900883789)（Erwin，X 长文）。离线页面里的图是 medium 尺寸，原图按下表从 pbs.twimg.com 取 `name=orig`，存成 `src/multi-agent-orchestrator-2/*.jpg`；这个目录不进仓库，改译名要重渲时照表重新下载。

| 编号 | 文章里的位置 | 成品文件 | 原图 |
| ---- | ---- | ---- | ---- |
| hero | 头图 | static/img/blog/hero-multi-agent-orchestrator-2.jpg | https://pbs.twimg.com/media/HYd0LYgbsAAJxlu?format=jpg&name=orig（1920×768） |
| fig01 | MCP？ACP？ | mcp-vs-acp.webp | https://pbs.twimg.com/media/HYd0T4TaAAA2-A8?format=jpg&name=orig |
| fig02 | 阶段 1：headless CLI | drive-harness-stages.webp | https://pbs.twimg.com/media/HYd0dlBbYAA5gTn?format=jpg&name=orig |
| fig03 | 核心问题：管理多 Agent 并发 | isolation-tiers.webp | https://pbs.twimg.com/media/HYd0qLqbAAAAyGL?format=jpg&name=orig |
| fig04 | 隔离真的是好选择吗？ | logical-conflicts.webp | https://pbs.twimg.com/media/HYd_EuibgAAAGh7?format=jpg&name=orig（1672×941） |
| fig05 | 1. 确定性的图编排 | determinism-vs-autonomy.webp | https://pbs.twimg.com/media/HYd1TVGb0AAGHAK?format=jpg&name=orig |
| fig06 | 编排层的沙箱 | outer-sandbox.webp | https://pbs.twimg.com/media/HYd5c7KaIAAklC3?format=jpg&name=orig |

## 出图

```bash
./rmac multi-agent-orchestrator-2/figNN        # 六张正文图
./rmac multi-agent-orchestrator-2/hero         # 头图，渲染后补虚线、贴下划线：
rsync -aq specs/ mac:figure-l10n/specs/ && ssh mac 'cd figure-l10n && uv run --with pillow python specs/multi-agent-orchestrator-2/dashfill.py && uv run --with pillow python specs/multi-agent-orchestrator/underline.py --slug multi-agent-orchestrator-2 --band 155,236 --stroke 880,215,1230,245 --chars 2 --skip 3 --gap 8' && rsync -aq mac:figure-l10n/out/ out/
```

成品转 WebP（质量 90），头图转 JPEG（质量 88）。术语表和第一篇共用叫法，见 `GLOSSARY.md`。
