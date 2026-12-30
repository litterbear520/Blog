# AGENTS.md

小熊的博客：Docusaurus 3.10（开启 `future.v4: true`）+ React 19 的中文个人技术博客，域名 huangsitao.fun，GitHub Pages 部署，默认暗色主题。

## 命令

```bash
npm start                    # 开发服务器（端口 3003，热更新，日常写内容用这个）
npm run build                # 构建；prebuild 先跑全部单测，其中 test:code-viewer 会启动 Chromium
npm run build && npm run serve  # 构建后预览（模拟生产环境，提交前确认用这个）
npm run test:<名>            # 单测，名字见 package.json 的 test:*
npm run cover -- <slug> --preview  # 渲染博客封面，用法见 tools/covers/README.md
```

## 部署

`.github/workflows/update.yaml` 分两个 job，仓库的 Pages 来源是 GitHub Actions：

- `build`（任意分支 push）：单测 → Chromium 布局测试 → `npm run build --ignore-scripts` → `tools/walkthrough-browser.mjs` 在桌面和手机宽度全量验证演练页，再在一篇长博文和一篇长笔记上点目录，确认图片加载前已按宽高占好位置、跳转落在标题上。`tools/ci-scope.mjs` 拿这次改动和线上版本比，只改了文章、图片这类内容时跳过所有浏览器步骤。
- `deploy`（只有 `main`）：`actions/deploy-pages` 部署，再抽查线上页面（`WALKTHROUGH_SMOKE=1`）；纯内容改动只确认新版本已经上线。

同一分支的新 push 会取消未完成的构建，已经开始的部署不取消。

## 框架注意事项

- 站点运行在 Docusaurus v4 模式，部分 API 与 v3 不同：涉及框架 API、配置、插件用法时，先用 context7 查 Docusaurus 最新文档，再动手。
- 两个内容插件：docs、blog（列表页是自定义的 `/bloglist`）。提示块关键字、`remark-run-output` 和 `remark-eager-lead-image` 在两个插件里各配一遍，改动时两处一起改。
- 新增文档分类：在 `docs/` 下建目录并加 `index.md`。

## 目录

| 路径 | 内容 |
| ---- | ---- |
| `blog/<slug>/index.md(x)` | 一篇文章一个文件夹，正文图片放同目录 |
| `docs/<分类>/` | 笔记；MCP 课程在 `docs/MCP/<课程名>/` |
| `src/components/` | 组件，清单见其中的 `README.md` |
| `src/data/` | 组件数据：一个 variant 一个文件，在同目录 `index.js` 登记；另有 `posts.js`（全部博文的标题、日期、分类、封面，博客列表和收藏页共用）、`collection.js`（收藏页的分组：个人按作者，官方文章按原文所在的网站）、`shortPosts.js`（收藏页的短帖）、`authorAvatars.js`（收藏页作者名旁边的头像，只登记没有短帖的作者）、`linkCards.js`（正文 `LinkCard` 的网页封面卡片）、`skills.js`（SkillHub）、`reposts.js`（译文和转载名单）、`swatches.json`（封面底色）、`mcp*Quiz.js`（题库） |
| `src/theme/` | swizzle 覆盖，见下文“主题覆盖” |
| `src/css/custom.css` | 全局样式和主题令牌 |
| `src/pages/` | `index.js` 首页、`bloglist.js` 博客列表（`/bloglist`）、`collection.js` 收藏（`/collection`）、`skills.js` SkillHub（`/skills`） |
| `plugins/` | `copy-markdown-source/`（构建后给每页生成同名 `.md` 和站点根目录的 `llms.txt`；新组件要在 `convert.mjs` 的 `RENDERERS` 里登记怎么转，单测在 `tools/copy-markdown.test.mjs`）、`remark-run-output.js`（单测在 `tools/plugins.test.mjs`，还会扫全站检查每个 `run` 围栏都配了 `output`）、`remark-eager-lead-image.js`（正文前 4 个块里的第一张图当首屏头图，改成立即加载、高优先级，其余图片保持懒加载；单测同上） |
| `tools/` | `covers/` 封面流水线；`figure-l10n/` 转载配图汉化；`*.test.mjs` 单测；`walkthrough-browser.mjs` CI 浏览器验证（用 `data-module.mjs` 在 Node 里导入 `src/data/` 的数据文件，数据文件可以引用别的文件） |
| `.claude/skills/` | `blog-cover`、`lesson`、`note`、`verify-blog`（在线上页面里像读者一样点一遍、留证据），用法见各自 `SKILL.md`。跨项目通用的 `/explain` 和 `academy-diagram-design`（Academy 课件风配图）在全局 `~/.claude/skills/`，是公开技能仓库 littlebear-skills 里那份；在博客里用 `academy-diagram-design` 的约定见下文“Academy 课件风配图” |
| `.superpowers/specs/` | brainstorming 的设计文档，写成 `YYYY-MM-DD-<topic>-design.md`。这个目录被 git 忽略，文档只留在本地，不提交；`docs/` 下的文件都会发布成网页 |

## 样式令牌

组件配色引用 `custom.css` 里的变量，不写死颜色：

- `--th-*`：底色、文字、线条，强调色 `--th-accent`（陶土）及其 `-fill` / `-border` / `-tint`。
- `--th-dg-*`：图表角色色 neutral / process / done / external，加 body、stroke、loop，深浅两套，画图的组件都用它。
- `--th-admonition-*`：提示块配色。

正文版式笔记、博文两处统一：留白和段落节奏照 Academy 课文，正文、图注、表格和代码块的字号、行高照 claude.dev 博客（宽屏正文 18px，手机 16px），数值写在 `custom.css` 里 `.theme-doc-markdown`（docs）和 `.blog-post-page .markdown`（博文）的规则上。标题字体、字重和配色是站点自己的风格，不跟参考站改。

## 组件

正文要用组件、新增或修改组件时，先读 `src/components/README.md`：每个组件的写法、约定和数据位置都在那里。`Term`、`QuickCheck`、`ReadMore`、`LessonMeta`、`VideoFigure`、`FigCaption`、`LinkCard` 全局注册，正文直接写；正文里的视频一律用 `VideoFigure`，图注一律用 `FigCaption`。

## 主题覆盖

- `MDXComponents/`：注册全局组件；`Table/` 给 markdown 表格套一层 `.md-table` 卡片（组件里手写的 `<table>` 不经过这层）；`Img/` 给 markdown 图片加放大按钮。样式在 `custom.css` 的 `.markdown .md-table` 规则。
- `Admonition/`：补中文默认标签；`Types.js` 注册自定义的 `important` 类型（关键字在两个内容插件的 `admonitions.keywords`）。样式照 GitHub alerts 的图标和配色，但不画左侧竖线，改用 8px 圆角卡片，靠淡底和淡边区分类型。
- `BlogPostItem/Header/Info/`：包住原组件，在博文标题下的日期行末尾接上 `src/data/reposts.js` 里的“译文”“转载”。
- `CodeBlock/`：代码块的 ▷ 运行按钮和预录输出面板，配合 `plugins/remark-run-output.js`。带语言、`title` 或 `run` 的代码块有表头（左边标题或语言名，右边按钮），`text` 这类不带语言的块没有表头、按钮浮在右上角；外框画在 `.theme-code-block` 上，颜色用 `--th-code-bg` / `--th-code-border`。
- `Tabs/`：`groupId="prompt-lang"` 的中英提示词画成提示词卡片，标签栏当表头，右边复制当前那份；写了 `title` 时标题在表头左边、语言标签靠右；提示词一行一段、不手动折行时（claude.dev 的原文就是这样）写 `paragraphs`，行间空出段距。每个 `TabItem` 里只放一个代码块。其他 Tabs 原样渲染。
- `NavbarItem/ComponentTypes.js`：登记导航栏项 `custom-snowToggle`（雪季的停雪按钮，组件在 `src/components/Snow/`）。
- `DocCard/Heading/Icon/` 覆盖成空组件，去掉卡片标题前的 emoji；`Icon/` 把深浅切换图标换成 Lucide 线条版；`prism-cursor-theme.js` / `prism-cursor-light-theme.js` 是深浅两套代码主题；`prism-include-languages.js` + `prism-grammar-tweaks.js` 加载语言并细化切分。

## 内容编写规范

### 文档

```yaml
---
sidebar_position: 1
---
# 页面标题
```

### 博客

一篇文章一个文件夹 `blog/<slug>/index.md`，正文图片放同一文件夹，用 `![](./xxx.png)` 相对引用；URL 由 frontmatter 的 `slug` 决定。同时在 `src/data/posts.js` 的数组里登记：

```javascript
{ title, date: 'YYYY-MM-DD', slug, category: '教程'|'AI'|'比赛', swatch, cover }
```

`swatch` 是卡片纯色底（名称见 `src/data/swatches.json`），`cover` 是透明 SVG 封面。译文和转载的文章另在 `src/data/reposts.js` 登记 slug 和标签（外文翻成中文写 `'译文'`，搬运中文文章或把视频整理成文写 `'转载'`，自己写的不登记）。别人写的文章（译文和转载）还要在 `src/data/collection.js` 登记到作者名下。作者名照原文链接里作者自己显示的名字写：X 上的用显示名（例如“夙愿学长”，账号 suyuan1711 只出现在链接里），公众号、抖音用账号名，个人网站用文章的署名。Anthropic 和 Claude 官方网站上的文章不论署名是谁，都登记到原文所在网站的组（现有 claude.dev、Claude Articles、Anthropic Research），让人一眼看出来源；组名照原文链接点开后的最终地址定，不看官网把文章列在哪个栏目页。官方文章常换位置：claude.com/blog 已并进 Claude Articles，anthropic.com/engineering 的文章已改到 anthropic.com/research 下（官网的 Engineering 页仍列着它们，组名照地址写 Anthropic Research）。登记了的文章只列在收藏页（`/collection`），博客列表只留自己写的。标签显示在文章页标题下“日期 · 阅读时长”的末尾。正文里不加转载说明，原文链接只写在文末。

**收藏短帖**：用户发来推文这类一段话的内容时，不建文章文件夹，登记进 `src/data/shortPosts.js`（字段见文件开头），收藏页把它画成作者那一节里的一行原文，不放图片（开场白加粗一行、后面的正文一行，规则在 `src/pages/_collection/model.mjs` 的 `rowText`），点开在弹窗里读全文。正文和配图从 `https://api.fxtwitter.com/2/status/<id>` 取，不用登录：`raw_text.facets` 里 X 误认成网址的文字（如“2.中国护照”被拆成 `http://2.xn--fiqs8s`）照 `display` 还原；英文帖译成中文写进 `zh`，原文写进 `en`；配图下载到 `static/img/collection/<id>-<序号>.jpg`；新作者的头像从同一个接口的 `author.avatar_url` 取，把网址里的 `_normal` 换成 `_200x200`，存成 `static/img/collection/avatars/<帖子网址里的账号>.jpg`（`test:collection` 检查每条短帖都有头像）；作者名照上面的规则写。作者在帖子下面回复别人的对话写进这条的 `replies`（字段见文件开头），弹窗里叠成卡片，点开摊开；只有短帖带回复，译文和转载文章不带（用户 12-30 定）。fxtwitter 不返回别人的回复，内容照用户给的截图或链接写；提问人的头像照上面的取法存成 `avatars/<提问人账号>.jpg`，fxtwitter 查不到的账号用 `https://unavatar.io/x/<账号>?json` 给出的地址，把 `_400x400` 换成 `_200x200`。

**收藏页作者头像**：每位作者的头像只放一次，在作者名旁边。有短帖的作者用短帖的 X 头像，不用登记；只有文章的新作者，头像存成 `static/img/collection/avatars/` 下 200×200 的 JPG，在 `src/data/authorAvatars.js` 登记：X 上的作者照上面短帖头像的取法（fxtwitter 查不到的账号，如 ErwinWu000，改用 `https://unavatar.io/x/<账号>`），个人网站的作者用 GitHub 头像，官方网站的组用网站图标，放在 `#f0eee6` 底的方图中间。都找不到时不登记，页面在圆里显示名字的第一个字。

**列表封面**全部由 `tools/covers/` 流水线生成（剪纸 + 毛笔线的透明 SVG），全站风格才统一。新文章用 `/blog-cover <slug>`，手动流程见 `tools/covers/README.md`。

**文章头图**（正文开头的大图）可以用编辑排版风或用户提供的图，放在 `static/img/blog/`，正文首行用 `![alt](/img/blog/xxx)` 引入。

**转载外文文章**：配图下载到文章文件夹（原站多半禁止跨站引用，直接引用会裂图）；图里的英文用 `tools/figure-l10n/` 换成中文，用法见其 README。文章点名的核心概念和开发者平时直接说英文的术语（memory、permissions、session、run、inbox、Worker 这类）在正文和图里都保留原词，第一次出现时用 `Term` 写中文名和一句解释，例子是 `blog/building-always-on-agents`。图下一行写 `<FigCaption>图注</FigCaption>`，原文按编号引用图时写成 `<FigCaption>图 N：……</FigCaption>`；视频的图注写进 `VideoFigure`。图里的术语和正文、图注、alt 叫法一致。原文链接下带网页封面卡片（如 X 帖子里的链接预览）的，照原位置写 `<LinkCard href="原文网址" />`，写法见 `src/components/README.md`。原文的作者与致谢不搬，和正文无关的营销与祝福（节日问候、限时活动、促销这类）也不搬。文末 `---` 后写 `*参考文章：[原标题](原文链接)*`。

### 课程

- 一个主题写成一门课用 `/lesson`：课程索引页（`CourseHero` + 学习目标 + `DocCardList`）→ 课文（一课一个概念，课内一到两道快速检查，放法见 lesson 技能的 `references/skeletons.md`）和单独成页的演练 → 整门课最后一篇概念评估（`McpQuiz` + `explain` 解析），每课不单独出题。配图用哪个技能（diagram-design 或 academy-diagram-design）听用户当次的说法，没说就先问；消息往返用 `MessageFlow`。
- MCP 课程：`docs/MCP/<课程名>/index.mdx` 是课程索引页，课文按官方分组放子目录，文件名用 `01-xxx.md` 数字前缀排序；演练页只放 `<McpWalkthrough>`，测验页只放 `<McpQuiz>`。原站的 `CodeCommand` 写成 bash 代码块，`GenericPrompt`（用户提示卡）写成 `:::info[用户提示]`。

### Academy 课件风配图

用 `academy-diagram-design` 技能画图时，画法照技能，下面是它留给项目定的部分：

- **渲染**：在仓库根目录跑 `CJK_FONTS_CSS=static/fonts/google-fonts.css node ~/.claude/skills/academy-diagram-design/scripts/render.mjs <图>.svg`。设了 `CJK_FONTS_CSS`，图里的中文就和正文用同一套自托管字体，技能也会检查它真的加载上了。
- **放哪**：docs 的图放 `docs/<分类>/image/<文档名>/<图名>.webp`，SVG 源文件放在同一目录，以后改图用；博文的图放 `blog/<slug>/`。正文引用 WebP：`![一句话说明](image/<文档名>/<图名>.webp)`。
- **现成的例子**：`docs/服务器/image/` 下的 SVG。单行链路看 `VPS线路科普与选购/what-affects-speed.svg`，两行对比看 `VPS线路科普与选购/premium-vs-ordinary.svg`，虚线画被阻断的路径看 `CDN节点原理与搭建/cdn-unblock.svg` 和 `VPS线路科普与选购/how-lines-are-sold.svg`，括线分组看 `从零搭建VPS翻墙节点/three-combos.svg`。
- **复刻原图**：Academy 原图在 `docs/MCP/**/image/*.webp`。图里的叫法照 docs/MCP 已有的说法，如“您的服务器”“选项1”“用户消息”“助手消息”。
- **一次渲染很多张**（比如整门课重画）：放到 Mac 上跑。把 `static/fonts/` 和要渲染的 SVG 按仓库里的相对路径同步到 Mac，在对应的仓库根目录跑同样的命令，再把 WebP 取回。Mac 要有这个技能、Node 22 以上和 Google Chrome。

### 代码运行输出

代码围栏加 `run`，紧接一个 `output` 围栏（两段之间空一行），构建时由 `plugins/remark-run-output.js` 合并成带 ▷ 按钮的代码块。`output` 的 meta 写进程状态：`exit=0`（默认）、`exit=1`、`hang`（不退出，需 Ctrl+C）、`empty`（无输出）；再加 `{3,7-9}` 可高亮输出里的第 3、7、8、9 行（1 起数），标出读者该看的位置。输出要先在本地实跑一遍再如实录入。只给完整、能独立运行的示例加 `run`；示意片段（如单独一段 `while` 循环、故意写错的反例）不加。围栏 meta 还可以写 `id=xxx` 给代码块加锚点，正文用 `[文字](#xxx)` 跳转；`run`、`id=`、高亮范围 `{1-3}` 可以同时写。docs / blog 通用。

````markdown
```python run
print('hi')
```

```output exit=0
hi
```
````

### 其他写法

- **提示块**：`:::note / info / tip / important / warning / danger`，标题写成 `:::warning[标题]`（v4 语法，必须用 `[]`）；不写标题时显示中文默认标签。标题写“提示”就用 `:::tip`，写“注意”就用 `:::warning`，别用 `:::info[提示]`。
- **表格**：竖线不对齐（避免 markdownlint MD060），分隔行写 `| ---- | ---- |`。单元格里有多条并列内容时写 `<ul><li>一</li><li>二</li></ul>`，不用 `<br />` 分行，否则折行和下一条分不清；这种表格自动三列等宽、行距放松。
- **数学公式**：KaTeX，只在 docs 生效，博客没配。
- **加粗**：`**` 内侧紧挨全角标点、外侧紧挨汉字时不会生效（如 `**连接（Connect）**按钮`），能把标点挪到外面就挪，挪不了改用 `<strong>`。
- **代码高亮语言**：要用的语言没有高亮时，加进 `docusaurus.config.js` 的 `prism.additionalLanguages`。
- **SkillHub**：数据在 `src/data/skills.js`。描述是 GitHub 仓库简介（About）的中文意译，原文是中文就照搬；合集仓库的简介不讲单个技能，改用该技能 SKILL.md 的 description，只取“做什么”，不搬触发条件。
