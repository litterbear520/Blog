# 组件

正文里能用的组件和各自的数据位置。`Term`、`QuickCheck`、`ReadMore`、`LessonMeta`、`VideoFigure`、`FigCaption`、`ChapterNav`、`LinkCard` 在 `src/theme/MDXComponents/index.js` 全局注册，docs / blog 正文直接写，不用 import。新组件要在这张表登记，并在 `plugins/copy-markdown-source/convert.mjs` 的 `RENDERERS` 里写明怎么转成文字。

| 组件 | 写法与约定 | 数据 |
| ---- | ---- | ---- |
| `ChapterNav` | `<ChapterNav title="目录速查" items={[{title, description, href}]} />`：复用课程索引的 DocCard 卡片，包含标题、简介和跳转链接。桌面两列、手机单列；文章内链接使用实际标题锚点。标题默认“章节导航”；导出 Markdown 时保留标题、简介和链接 | |
| `Term` | `<Term tip="解释">LOAD_FAST</Term>`：术语悬停或聚焦时弹出解释，弹层 fixed 定位，表格这类滚动容器裁不到 | 坐标计算在 `placement.mjs`，带单测 |
| `QuickCheck` | `<QuickCheck question options />`：课文里当场判对错的单选，每个选项带解释，可改选，不计分 | 校验在 `model.mjs`，带单测 |
| `ReadMore` | `<ReadMore title="...">`：折叠卡，标题写成读者会问的问题；传 `id` 后正文可用 `[文字](#id)` 跳过来并自动展开（视频笔记开头的简介块就是 `id="简介"`） | |
| `LessonMeta` | `<LessonMeta lesson minutes />`：课文标题下的课序和时长，数字由 `/lesson` 的 `lesson_lint.py` 算出并核对 | |
| `VideoFigure` | `<VideoFigure src={clip} poster={clipPoster} fig="A" label="画面描述">图注</VideoFigure>`：正文里的视频一律用它，不手写 `<video>`。原生播放器 + 封面图 + 预留宽高（默认 1920×1080，其他尺寸写 `width` / `height`），封面图和视频索引都是滚到视口附近才加载；文章开头首屏就能看到的视频加 `eager`，封面图直接出，并在 `<head>` 里高优先级预加载（这时 `remark-eager-lead-image` 不再提升后面图片的优先级）；`loop` 是当动图用的无声循环短片：滚进视口自动播、滚出暂停，读者在视口里按了暂停就一直停着；右下角带暂停 / 播放按钮，加 `controls` 换成原生播放条（长一点、读者可能想拖进度的片子）；开了“减少动态效果”时只出封面图和“播放视频”按钮，点了才播。两个模型左右对比的片子写 `sides={['左边', '右边']}`，视频上方多一条左右标签；`preload="none"` 给索引很大的长视频；不写图注就只有视频，可放进 `Tabs`。视频和封面图放文章文件夹，在 `.mdx` 里 `import` 进来；视频用 H.264 MP4，索引放文件开头（`-movflags +faststart`）。保留原片的分辨率和画质：原片已是 H.264 时直接用原文件（只重排索引：`-c copy -movflags +faststart`），只在截取片段时重新编码，用 `-crf 23` 或更小的值；缩到 720p 或为压文件大小降码率，细节多的 3D 画面会明显发糊 | 加载逻辑在 `lazy.mjs`，带单测；外框和图注在 `FigureFrame` |
| `ResultFigures` | 实验结果图，要 `import { ScoreTable, BarFigure, RaceFigure } from '@site/src/components/ResultFigures'`。`ScoreTable` 是大号数字的对阵表（`columns`、`rows=[['名字', 数1, 数2…]]`、`focal` 标出主角那一列）；`BarFigure` 是横向百分比条（`bars=[{name, value, focal}]`）；`RaceFigure` 是“谁先填满”的赛跑：每条跑道 1000 个方块按实测耗时填满（`lanes=[{name, ms, runs, found, note, focal}]`），滚进视口开始，有“再放一次”，减少动态效果时直接显示终态。三个都带 `fig`、`label` 和子内容图注，外框和 `VideoFigure` 一样 | 外框在 `FigureFrame` |
| `LinkCard` | `<LinkCard href="原文网址" />`：网页封面卡片（封面图、标题、来源），整张卡是链接，用在原文带链接预览卡片的地方。网址先在 `src/data/linkCards.js` 登记：外站写 `title`（对方页面标题，照原文）、`site`、`image`（下载到 `static/img/link-cards/`）、`width`、`height`；站内有那篇的译文或转载时只写 `slug`，卡片跳站内、标题和封面取 `posts.js`。单测扫全站：没登记的卡片、站内已有译文却还指外站的登记都会报错；导出的 `.md` 写成链接 | `src/data/linkCards.js`；解析在 `model.mjs`，带单测 |
| `FigCaption` | `<FigCaption>图注</FigCaption>`：写在图片、`Diagram`、`Tabs` 或表格的下一行，正体小字、浅一级文字色，离上面那一块 10px；导出的 `.md` 里写成斜体段落。视频的图注写进 `VideoFigure` 的子内容 | |
| `AgentLoopViz` | `<AgentLoopViz variant="..." />`：Agent 循环分镜动画，第 0 帧就是结构图。对话内容示意即可，但工具名、字段、`stop_reason` 必须和代码一致 | `src/data/agentRuns/` |
| `CodeWalkthrough` | “一步步改代码”的演练（如 `docs/python/unittest.mdx`）。每一步只写本步改动的文件（`null` 表示删除）、说明和可运行命令；只写 `file` + `lines: [[起, 止]]` 的步骤用来在同一份代码里逐段讲。文章每节写 `<CodeWalkthrough variant="..." step={3} />` 停在对应步骤，只给最后一个实例加 `nav`。终端输出必须是本地实跑录下来的 | `src/data/codeWalkthroughs/` |
| `McpWalkthrough` | `<McpWalkthrough variant="..." />`：分步说明 + 代码查看器 | `src/data/mcpWalkthroughs/`；高亮行号可用 `src/data/focusRange.js` 的语义锚点算 |
| `ProjectCodeViewer` | 上面两种演练共用的代码查看器，唯一实现，新演练别另写一份 | 界面文案在 `src/data/projectViewerUI.js` |
| `Diagram` | `<Diagram variant="..." />`：diagram-design 技能画的 SVG 原样嵌入，另有手写场景图用的 `s-*` 零件。SVG 里只写类名，配色由 `styles.module.css` 映射到令牌 | `src/data/diagrams/`，类名清单见下文“Diagram 的类名” |
| `MessageFlow` | `<MessageFlow variant="..." upTo={n} />`：消息流（泳道）图，`upTo` 只画前 n 项 | `src/data/messageFlows/`，数据形状见下文“MessageFlow 的数据形状”；校验在 `model.mjs`，带单测 |
| `McpQuiz` | `<McpQuiz questions={...} />`：单选测验，题目带 `explain` 时交卷后逐题显示解析 | `src/data/mcp*Quiz.js` |
| `CourseHero` | 课程索引页顶部信息卡（在 `McpCourse/`） | |
| `InfoCards` | `CardGrid`（可编号）+ `Card` + `SkillList` + `LinkCallout` | |
| `GitWorkflowViz` | Git 工作流分步演示，在 `docs/Git工作流/index.mdx` 里用 `BrowserOnly` 挂载 | `steps.js` |
| `Snow` | 不写进正文。雪季（每年 12 月 1 日到 2 月底，台北时间，用户 12-24 定）全站下雪、首页的雨停下，由 `Root.js` 挂载，导航栏的停雪按钮是 `custom-snowToggle`。雪画在 Worker 里的 OffscreenCanvas 上，为什么不用 CSS 动画写在 `Sky.jsx` 开头。季节外预览：浏览器控制台里 `localStorage.setItem('blog-snow-preview', 'on')` | 雪季、雪花布局和每片雪的位置在 `model.mjs`，带单测 |
| 其他 | `CsvTable`、`SkillCard`（SkillHub）、`CopyMarkdownButton`（由 `Root.js` 注入到有 `.md` 的页面标题旁）、`Lightbox`（markdown 图片和 `Diagram` 共用的放大弹层） | |

## Diagram 的类名

`src/data/diagrams/` 一张图一个文件，`export default` 一个 SVG 字符串，写完在同目录 `index.js` 登记。图按 diagram-design 技能的规则画（类型选择、连线、间距、自检都以它为准），viewBox 宽 768，页面上按正文列宽缩放（1280 宽的屏幕上约 702px），高度随内容，课文配图常用 432（16:9）或 480（8:5）。

SVG 里不写颜色和字号，只写下面这些类名，映射在 `src/components/Diagram/styles.module.css`：

- 形状：`mask`（标签底）、`zone`（容器）、`band`（容器标题带）、`divider`（记录框分隔线）、`boundary`（边界虚线）；`n-neutral` 中性、`n-process` 处理、`n-done` 完成、`n-external` 外部、`n-focal` 结论框（每张图至多一个）；`em` 强调边（叠在 `n-*` / `zone` / `s-card` 上，换成回路蓝粗边）；`n-option` 选项标签（选项对照图底部那条，实心陶土底；紧跟的 `<text>` 是标签文字）。
- 连线：`arrow`、`arrow loop`（回路）；箭头 marker 里用 `mk` / `mk-loop`（开口 V 形）。
- 文字：`t-name` 名称、`t-band` 标题带、`t-sub` 说明、`t-note` 旁注、`t-label` 连线标签、`t-mono` / `t-mono-strong` 代码名、`t-code`（`t-note` 里的行内代码）、`t-accent` 强调色文字（和 `s-leader` 配对的标注）、`t-info` 蓝色文字。
- 场景：`s-window` 窗口、`s-bar` 窗口标题条、`s-bubble-user` 顾客 / 用户气泡、`s-bubble-agent` Agent 气泡、`s-card` 商品卡（写真实的名字和一项关键数据，不画图片占位）、`s-panel` 代码 / 终端面板（墨色实底）、`s-hl` 强调框（框住一个词或一行）、`s-leader` 强调色曲线标注、`s-dim` 淡化的元素（被禁用、没发生的路径）、`mk-accent` 强调色箭头、`t-msg` 气泡里的话（14px）、`t-who` 说话人、`t-panel` 面板里的代码。

`<svg>` 要带 `role="img"` 和 `aria-labelledby`，id 统一用这张图的文件名作前缀，`<desc>` 写成“这张图说明……”一整句。

## MessageFlow 的数据形状

`src/data/messageFlows/` 一张消息流（泳道）图一个文件，写完在同目录 `index.js` 登记。校验规则在 `src/components/MessageFlow/model.mjs`。

- `summary`：必填。读屏软件读的一段话：这张图说明了什么。
- `title`：可选。写成这张图要回答的问题，作为图的无障碍名称，不显示（课文配图不写图题）。
- `participants`：`[{ id, name, sub?, role? }]`，从左到右排列；`role` 取 `neutral` / `process` / `done` / `external`。
- `items`：从上到下，两种。
  - 消息 `{ from, to, label?, rows?, kind?, collapsed?, focal? }`：`label` 支持行内代码；`rows` 是 `[角色, 块类型, 内容]` 组成的小表，角色格按 user / assistant 自动上色；`kind` 为 `secondary` 时画成细线（次要消息）；`collapsed` 表示讲过的消息，折叠成斜体占位。
  - 注释 `{ note: 参与者 id 或 [两个 id], text, focal? }`：画在生命线上，用来写门控、判断这类发生在一方内部的事。
- `focal`：整张图最多一项，画成陶土色结论框。

页面里写 `<MessageFlow variant="名字" />`，加 `upTo={n}` 只画前 n 项，同一张图可以在几处逐步展开。
