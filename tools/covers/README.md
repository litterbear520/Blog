# 博客封面生成工具

用代码生成 claude.com/blog 风格的博客封面：纯色底 + 纸白剪纸块 + 墨黑毛笔线，不放文字。
渲染在 Node 里完成（`@resvg/resvg-js`），不需要浏览器。

## 用法

```bash
npm run cover -- <slug> --preview   # recipes/<slug>.js → static/img/blog/cover-<slug>.svg + .preview/<slug>.png（画布）/ <slug>-card.png（卡片）
npm run cover -- --motifs           # 母题总览 → .preview/motifs.png
npm run cover -- --all --preview    # 重渲所有配方
npm run cover -- --sheet            # 所有配方拼成一张 → .preview/sheet.png，看整体是否统一
npm run test:covers                 # 已提交的 SVG 是不是配方渲出来的、尺寸规则、三处登记；构建前自动跑
```

流程（Claude Code 里用 `/blog-cover <slug>` 可自动走完）：

1. 复制 `recipes/example.js` 为 `recipes/<slug>.js`，改 `swatch`、`seed`、`draw`
2. 渲染并看预览，调坐标或换 seed 直到满意
3. `src/data/posts.js` 加 `swatch: '<名>'` 和 `cover: '/img/blog/cover-<slug>.svg'`
4. 在下面的封面清单加一行

## 文件

| 路径 | 说明 |
| ---- | ---- |
| `render.js` | 命令行入口 |
| `lib/doodle.js` | 绘图原语：cut / disc / brush / link / arrow / dot / ring / dashed / at |
| `lib/motifs.js` | 母题库（16 个）；局部坐标以 (0,0) 为中心，标称尺寸 600–750 |
| `recipes/*.js` | 每篇文章一个配方：`{ swatch, seed, draw(d, m) }` |
| `legacy/` | v1 浏览器截图流水线：只剩订阅文章头图 hero-subscribe-claude.png 的配方，仅供追溯 |
| `.preview/` | 预览 PNG，已 gitignore |

## 绘图原语（`d`）

画布 1000×1000。`d.at({ x, y, s, rot, flip }, fn)` 在平移 / 缩放 / 旋转 / 左右镜像下执行 fn，可嵌套；母题都靠它摆位。
线宽 `w`、圆点半径 `r`、纸片毛糙度 `amp` 都按画布像素算，不随 `s` 缩放，全图才统一。后画的压在上面，所以先画纸片再画墨线。

| 函数 | 画什么 | 关键参数 |
| ---- | ---- | ---- |
| `cut(pts, o)` | 剪纸块：直边多边形，顶点略歪，长边偶尔一个小折角，不描边 | `amp`、`kink`、`color`（默认纸白，`d.tint` 是底色深一档） |
| `disc(cx, cy, r, o)` | 剪纸圆：看得出棱的不规则多边形 | `sides`（8–11 像剪的，14 以上接近圆） |
| `brush(pts, o)` | 毛笔线；2 点直线，3 点以上平滑成曲线 | `w` 默认 20、`smooth: false` 保留硬转角、`closed`、`trim` 把两头裁到离画布边 N 像素内、`color`（纸白线用 `d.PAPER`） |
| `link(pts, o)` | 折线 + 实心节点 | `r` 节点半径、`dots`：`all` / `ends` / `none` / 下标数组 |
| `arrow(pts, o)` | 线 + 开口 `<` 箭头 | `head` |
| `dot(cx, cy, r)` / `ring(cx, cy, r)` | 实心墨点 / 墨线圆环 | |
| `dashed(pts, o)` | 虚线 | `dash`、`gap` |
| `rect(x, y, w, h)` / `circle(cx, cy, r, n)` | 生成点数组 | |

## 母题（`m`）

`screen` `easel` `window` `terminal` `chart` `network` `shape`（`kind: square / tri / disc / diamond / hourglass`）`bubble` `stairs` `book` `magnifier` `lock` `doc` `cursor` `bigArrow` `scribble`。
用法 `d.at({ x: 500, y: 520, s: 1.1, rot: -6 }, () => m.screen(d))`；长相跑一次 `--motifs` 看图。
`m.magnifier(d, { lens: false })` 去掉纸白镜片。

## 风格约定

对着 claude.com/blog 的封面逐条数出来的，偏离任何一条都会和参考站分得出来：

- 只有两色：墨黑 `#141413`、纸白 `#FAF9F5`；偶尔用底色深一档（`d.tint`）的色块代替纸白。SVG 透明，底色由 `swatch` 决定
- 纸片不描边；墨线画的是另一件东西（折线、连线、框架、光标），叠在纸片上面
- 纸片是剪刀剪的直边，圆是看得出棱的多边形；不要撕纸毛边
- 墨线约 20 粗，平滑、圆头；连线、箭头、框架全图一个粗细，母题里物件自身的粗笔（锁梁、放大镜手柄、终端提示符）粗一档
- 不画手：程序画出来的手显得僵、惊悚，动作改用光标、箭头、墨线表达
- 没有星芒、文字、数字、界面细节（窗口圆点、代码符号、文字横线）
- 一个主物件最长边 650 以上，其他东西叠在它上面
- 画面撑满（长边 85–95%），但线条和纸片都在画布内收尾，`render` 会报告越界、贴边、长边不在这个范围、纸片相隔不到 25；一张图至多两组东西
- 相邻纸片之间留 30 以上的底色缝，否则会糊成一块
- 列表卡片 180px 高、`object-fit: contain`，插图整体可见

## 底色

`src/data/swatches.json`，取自 claude.com 品牌色板：
clay `#d97757` · peach `#ebc9b7` · sky `#6a9bcc` · cactus `#bcd1ca` · plum `#827dbd` · mineral `#629987` · heather `#cbcadb` · oat `#e3dacc` · olive `#788c5d` · coral `#ebcece` · fig `#c46686`

11 个底色都已用过：新文章在和紧挨着那篇深浅相反的底色里，挑用得最少、又和相邻两篇不同色的。点名渲染某一篇时，`render` 会检查它和列表里的邻居是否撞色、深浅是否交替。

## 封面清单

| 文章 slug | 底色 | 封面文件 | 配方 |
| ---- | ---- | ---- | ---- |
| theo-codebase-prompts | heather | cover-theo-codebase-prompts.svg | recipes/theo-codebase-prompts.js |
| how-i-use-claude-code | clay | cover-how-i-use-claude-code.svg | recipes/how-i-use-claude-code.js |
| opus-5-6-guide | oat | cover-opus-5-6-guide.svg | recipes/opus-5-6-guide.js |
| rethinking-claude-code-best-practices | plum | cover-rethinking-claude-code-best-practices.svg | recipes/rethinking-claude-code-best-practices.js |
| testing-coding-agents | peach | cover-testing-coding-agents.svg，头图 hero-testing-coding-agents.jpg | recipes/testing-coding-agents.js |
| claude-code-build-apps | olive | cover-claude-code-build-apps.svg，头图 hero-claude-code-build-apps.jpg | recipes/claude-code-build-apps.js |
| voice-agents-primer | heather | cover-voice-agents-primer.svg | recipes/voice-agents-primer.js |
| claude-account-guide | sky | cover-claude-account-guide.svg | recipes/claude-account-guide.js |
| openai-hiring-tips | coral | cover-openai-hiring-tips.svg | recipes/openai-hiring-tips.js |
| multi-agent-orchestrator-2 | mineral | cover-multi-agent-orchestrator-2.svg，头图 hero-multi-agent-orchestrator-2.jpg | recipes/multi-agent-orchestrator-2.js |
| ambition-agent-bottleneck | peach | cover-ambition-agent-bottleneck.svg，头图 hero-ambition-agent-bottleneck.jpg | recipes/ambition-agent-bottleneck.js |
| multi-agent-orchestrator | fig | cover-multi-agent-orchestrator.svg，头图 hero-multi-agent-orchestrator.jpg | recipes/multi-agent-orchestrator.js |
| claude-code-verification | oat | cover-claude-code-verification.svg | recipes/claude-code-verification.js |
| claude-gpt-gemini | olive | cover-claude-gpt-gemini.svg | recipes/claude-gpt-gemini.js |
| all-code-is-slop | cactus | cover-all-code-is-slop.svg | recipes/all-code-is-slop.js |
| building-always-on-agents | clay | cover-building-always-on-agents.svg | recipes/building-always-on-agents.js |
| home-repo-pattern | coral | cover-home-repo-pattern.svg | recipes/home-repo-pattern.js |
| which-claude-model | plum | cover-which-claude-model.svg | recipes/which-claude-model.js |
| components-of-agent-memory | heather | cover-components-of-agent-memory.svg，头图 components-of-agent-memory.jpg | recipes/components-of-agent-memory.js |
| super-agent-design | fig | cover-super-agent-design.svg | recipes/super-agent-design.js |
| super-agent | peach | cover-super-agent.svg | recipes/super-agent.js |
| demystifying-evals | sky | cover-demystifying-evals.svg | recipes/demystifying-evals.js |
| evaluating-voice-agents | cactus | cover-evaluating-voice-agents.svg | recipes/evaluating-voice-agents.js |
| tdd-with-ai | fig | cover-tdd-with-ai.svg | recipes/tdd-with-ai.js |
| layered-architecture | coral | cover-layered-architecture.svg | recipes/layered-architecture.js |
| design-agent-architecture | mineral | cover-design-agent-architecture.svg | recipes/design-agent-architecture.js |
| fold-subagents | oat | cover-fold-subagents.svg | recipes/fold-subagents.js |
| tame-claude | olive | cover-tame-claude.svg | recipes/tame-claude.js |
| ambitious-with-ai | coral | cover-ambitious-with-ai.svg，头图 hero-ambitious-with-ai.jpg（戈雅《飞行之法》，公有领域） | recipes/ambitious-with-ai.js |
| claude-code-mods-guide | clay | cover-claude-code-mods-guide.svg | recipes/claude-code-mods-guide.js |
| how-i-prompt-claude | fig | cover-how-i-prompt-claude.svg | recipes/how-i-prompt-claude.js |
| opus-5-5-guide | heather | cover-opus-5-5-guide.svg | recipes/opus-5-5-guide.js |
| building-effective-agents | olive | cover-building-effective-agents.svg | recipes/building-effective-agents.js |
| writing-tools-for-agents | cactus | cover-writing-tools-for-agents.svg | recipes/writing-tools-for-agents.js |
| commerce-agents-anatomy | sky | cover-commerce-agents-anatomy.svg | recipes/commerce-agents-anatomy.js |
| voice-agent-memory | plum | cover-voice-agent-memory.svg | recipes/voice-agent-memory.js |
| html-effectiveness | oat | cover-html-effectiveness.svg，头图 hero-html-effectiveness.jpg | recipes/html-effectiveness.js |
| fable-guide | mineral | cover-fable-guide.svg，头图 hero-field-guide-fable.jpg | recipes/fable-guide.js |
| how-fable-changed-my-work | plum | cover-how-fable-changed-my-work.svg | recipes/how-fable-changed-my-work.js |
| subscribe-claude | peach | cover-subscribe-claude.svg，头图 hero-subscribe-claude.png（legacy/hero-subscribe-ticket.html） | recipes/subscribe-claude.js |
| ai-and-depth | sky | cover-ai-and-depth.svg | recipes/ai-and-depth.js |
| tianchi-top2 | cactus | cover-tianchi-top2.svg | recipes/tianchi-top2.js |
