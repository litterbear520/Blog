# 《你的雄心是 Agent 的瓶颈》原图出处

原文：[Your Ambition is your Agent's Bottleneck](https://x.com/addyosmani/status/2128026328871952420)（Addy Osmani，X 长文）。原图取自用户保存的离线页面（图片以 base64 内嵌），原样存成 `src/ambition-agent-bottleneck/`；这个目录不进仓库，改译名要重渲时从原帖重新下载，或请用户再给一次离线页面。

原帖一共 19 张图。11 张手绘图在这里盖字汉化；6 张 Google 文档表格截图和 1 张提示词截图在博文里改写成了中文表格和 English / 中文 两个 tab；最后一张 Pangram 检测截图是真实截图，原样保留成 `pangram.png`。

| 编号 | 文章里的位置 | 成品文件 | 原图尺寸 |
| ---- | ---- | ---- | ---- |
| hero | 头图 | static/img/blog/hero-ambition-agent-bottleneck.jpg | 3000×1200 |
| fig01 | 蒸汽机和电动机 | factory-motor.webp | 1760×1166 |
| fig02 | 通常是你在设限 | task-ceiling.webp | 1760×1206 |
| fig03 | slop 也会规模化（印刷机） | printing-press.webp | 1760×1084 |
| fig05 | 阶梯 | bottleneck-ladder.webp | 1760×1096 |
| fig08 | 为什么不能明天就做完（帝国大厦） | empire-state.webp | 1760×1206 |
| fig09 | 产品雄心 1：backlog 四象限 | backlog-quadrant.webp | 1760×1116 |
| fig11 | 产品雄心 2：原型漏斗 | prototype-funnel.webp | 1760×996 |
| fig12 | 产品雄心 4：走出去再走回来 | walk-out.webp | 1760×1036 |
| fig14 | 10 倍、100 倍时卡住你的东西（库存） | inventory.webp | 1760×1076 |
| fig16 | 每个零都要挣来（回滚率） | revert-rate.webp | 1760×1036 |

## 出图

```bash
./rmac ambition-agent-bottleneck/figNN     # 逐张渲染，成品在 out/ambition-agent-bottleneck/
```

成品 PNG 在 Mac 上用 Pillow 转成 WebP（质量 90，每张 25–85 KB）；头图转 JPEG（质量 88），因为 frontmatter 的 `image` 拿它当分享卡片图。
