# 《面向编码 Agent 的测试》原图出处

原文：[Testing for coding agents](https://x.com/addyosmani/status/2133821323004760171)（Addy Osmani，X 长文）。正文结构和图片地址取自 `https://api.fxtwitter.com/addyosmani/status/2133821323004760171` 的 `tweet.article`，原图另由用户存的离线页（Mac 上 `~/Documents/note/Testing for coding agents/`）核对过。`src/testing-coding-agents/` 不进仓库，要重渲时按下表重新下载。

原帖有 9 张图：头图和 7 张示意图在这里盖字汉化；最后一张 Pangram 检测截图是真实截图，原样保留成 `pangram.png`。示意图里的 TypeScript 报错 `Type 'string' is not assignable to type 'number'` 是编译器原话，保留英文。

| 编号 | 文章里的位置 | 原图 | 成品文件 |
| ---- | ---- | ---- | ---- |
| hero | 头图 | https://pbs.twimg.com/media/HZy7mYNbUAA7Emz.jpg | static/img/blog/hero-testing-coding-agents.jpg |
| fig01 | 开头，测试金字塔 | https://pbs.twimg.com/media/HZy7aCla0AAO6QM.jpg | test-pyramid.webp |
| fig02 | Agent 需要什么样的检查 | https://pbs.twimg.com/media/HZy9zwwbQAAi6dy.jpg | types-lint-build.webp |
| fig03 | 单元测试和集成测试 | https://pbs.twimg.com/media/HZy8vH0a0AAnAnz.jpg | unit-tests.webp |
| fig04 | 集成测试 | https://pbs.twimg.com/media/HZy9BKIb0AA1ZEP.jpg | integration-tests.webp |
| fig05 | 端到端测试 | https://pbs.twimg.com/media/HZy9PPjaQAAw-21.jpg | end-to-end-tests.webp |
| fig06 | 基于属性的测试 | https://pbs.twimg.com/media/HZy9byha4AExteV.jpg | property-based.webp |
| fig07 | TLA+ 规约 | https://pbs.twimg.com/media/HZy9m87bwAAaxG7.jpg | tla-plus.webp |

原图存成 `src/testing-coding-agents/hero.jpg`、`fig01.jpg` … `fig07.jpg`。

## 出图

每张图分两遍渲染，因为一份规格只能用一种中文字体：`figNNa.js`（头图是 `hero-a.js`）用思源宋体写标题、眉题、图注和金字塔标签，`figNN.js` 以第一遍的成品为底，用默认的思源黑体写副标题和小标签。

```bash
./rmac testing-coding-agents/fig01a && ./rmac testing-coding-agents/fig01   # 成品在 out/testing-coding-agents/fig01.png
./rmac testing-coding-agents/hero-a && ./rmac testing-coding-agents/hero
```

第二遍的 `src` 指向 `out/testing-coding-agents/figNNa.png`。`rmac` 不把本机的 `out/` 同步过去，这个文件是第一遍在 Mac 上直接写出的，所以两遍要在同一台机器上接着跑。

成品 PNG 在 Mac 上用 Pillow 转 WebP（质量 88，缩到 2000 宽）；头图转 JPEG（质量 88），因为 frontmatter 的 `image` 拿它当分享卡片图。
