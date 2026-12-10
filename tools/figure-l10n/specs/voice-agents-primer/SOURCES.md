# 《语音代理架构》原图出处

原文：[Voice Agent Architecture: Cascade, Latency, and the Pipeline](https://manthanguptaa.in/posts/voice_agents_primer/)（Manthan Gupta）。

| 编号 | 文章里的位置 | 成品文件 | 原图地址 | 原图尺寸 |
| ---- | ---- | ---- | ---- | ---- |
| fig01 | 开头 TL;DR 之后 | voice-agent-architecture.webp | https://manthanguptaa.in/voice_agent_architecture.png（实际是 JPEG） | 1024×682 |
| fig02 | 流式 | voice-agent-pipeline.webp | https://manthanguptaa.in/voice_agent_pipeline.png | 1536×1024 |

## 出图

```bash
uv run --with pillow --with numpy python specs/voice-agents-primer/clean.py   # 生成 src/voice-agents-primer/figNN-clean.png
./rmac voice-agents-primer/fig01
./rmac voice-agents-primer/fig02
```

成品转成 WebP（质量 90）。原图里的红日、日文竖排短句（连同 fig01 里它下面的印章）和 fig01 左下角的浮世绘海浪由 `clean.py` 换成纸纹，规格的 `src` 指向清理后的 `-clean.png`。其余印章和“凡例”保留原像素。
