# AGENTS.md

小熊 (Little Bear)'s blog: a Chinese personal tech blog on Docusaurus 3.10 (with `future.v4: true`) + React 19, domain huangsitao.fun, deployed on GitHub Pages, dark theme by default.

## Commands

```bash
npm start                    # 开发服务器（端口 3003，热更新，日常写内容用这个）
npm run build                # 构建；prebuild 先跑全部单测，其中 test:code-viewer 会启动 Chromium
npm run build && npm run serve  # 构建后预览（模拟生产环境，提交前确认用这个）
npm run test:<名>            # 单测，名字见 package.json 的 test:*
npm run cover -- <slug> --preview  # 渲染博客封面，用法见 tools/covers/README.md
```

## Deployment

`.github/workflows/update.yaml` has two jobs. The repository's Pages source is GitHub Actions:

- `build` (a push to any branch): unit tests → Chromium layout tests → `npm run build --ignore-scripts` → `tools/walkthrough-browser.mjs` fully checks the walkthrough pages at desktop and phone widths, then clicks the TOC on one long blog post and one long note, to confirm that images hold their width and height before they load and that a jump lands on the heading. `tools/ci-scope.mjs` compares this change with the live version, and skips all browser steps when only content such as articles and images changed.
- `deploy` (only `main`): deploys with `actions/deploy-pages`, then spot-checks live pages (`WALKTHROUGH_SMOKE=1`); for a content-only change it only confirms that the new version is live.

A new push to the same branch cancels an unfinished build. A deployment that has already started is not cancelled.

## Framework notes

- The site runs in Docusaurus v4 mode, and some APIs differ from v3: when the work touches framework APIs, configuration or plugin usage, first look up the latest Docusaurus docs with context7, then start.
- Two content plugins: docs and blog (the list page is the custom `/bloglist`). The admonition keywords, `remark-run-output` and `remark-eager-lead-image` are configured once in each of the two plugins; when you change them, change both places together.
- To add a docs category: create a directory under `docs/` and add an `index.md`.

## Directories

| Path | Contents |
| ---- | ---- |
| `blog/<slug>/index.md(x)` | One folder per article; body images go in the same directory |
| `docs/<category>/` | Notes; MCP courses are in `docs/MCP/<course name>/` |
| `src/components/` | Components; the list is in its `README.md` |
| `src/data/` | Component data: one file per variant, registered in `index.js` in the same directory; also `posts.js` (title, date, category and cover of every blog post, shared by the blog list and the collection page), `collection.js` (the collection page's groups: individuals by author, official articles by the website the original is on), `shortPosts.js` (the collection page's short posts), `authorAvatars.js` (the avatars next to author names on the collection page; register only authors without short posts), `linkCards.js` (web page cover cards for `LinkCard` in the body), `skills.js` (SkillHub), `reposts.js` (the list of translations and reposts), `swatches.json` (cover background colors), `mcp*Quiz.js` (question banks) |
| `src/theme/` | Swizzle overrides; see “Theme overrides” below |
| `src/css/custom.css` | Global styles and theme tokens |
| `src/pages/` | `index.js` home page, `bloglist.js` blog list (`/bloglist`), `collection.js` collection (`/collection`), `skills.js` SkillHub (`/skills`) |
| `plugins/` | `copy-markdown-source/` (after the build, generates a `.md` with the same name for every page and `llms.txt` at the site root; a new component must be registered in `RENDERERS` in `convert.mjs` with how to convert it; unit tests in `tools/copy-markdown.test.mjs`), `remark-run-output.js` (unit tests in `tools/plugins.test.mjs`, which also scans the whole site to check that every `run` fence has an `output`), `remark-eager-lead-image.js` (the first image among the first 4 blocks of the body is the above-the-fold header image, switched to load immediately at high priority; other images stay lazy-loaded; unit tests as above) |
| `tools/` | `covers/` cover pipeline; `figure-l10n/` localization of repost figures into Chinese; `*.test.mjs` unit tests; `walkthrough-browser.mjs` CI browser checks (uses `data-module.mjs` to import the data files of `src/data/` in Node; data files can import other files) |
| `.claude/skills/` | `blog-cover`, `lesson`, `note`, `verify-blog` (clicks through live pages like a reader and keeps evidence); usage is in each one's `SKILL.md`. The cross-project `/explain` and `academy-diagram-design` (Academy courseware-style figures) are in the global `~/.claude/skills/`; they are the copies in the public skill repository littlebear-skills. The conventions for using `academy-diagram-design` in the blog are in “Academy courseware-style figures” below |
| `.superpowers/specs/` | Design docs from brainstorming, written as `YYYY-MM-DD-<topic>-design.md`. Git ignores this directory; the docs stay only locally and are not committed. Every file under `docs/` is published as a web page |

## Style tokens

Component colors reference the variables in `custom.css`; do not hard-code colors:

- `--th-*`: background, text, lines; the accent color `--th-accent` (terracotta) and its `-fill` / `-border` / `-tint`.
- `--th-dg-*`: diagram role colors neutral / process / done / external, plus body, stroke, loop, in a dark and a light set. Every component that draws diagrams uses them.
- `--th-admonition-*`: admonition colors.

Body typography is the same for notes and blog posts: whitespace and paragraph rhythm follow Academy lessons; the font size and line height of body text, captions, tables and code blocks follow the claude.dev blog (18px body on wide screens, 16px on phones). The values are on the `.theme-doc-markdown` (docs) and `.blog-post-page .markdown` (blog posts) rules in `custom.css`. Heading font, weight and colors are the site's own style and do not follow the reference sites.

## Components

When the body needs a component, or when you add or change a component, first read `src/components/README.md`: how to write each component, its conventions and where its data lives are all there. `Term`, `QuickCheck`, `ReadMore`, `LessonMeta`, `VideoFigure`, `FigCaption` and `LinkCard` are registered globally; write them directly in the body. Every video in the body uses `VideoFigure`, and every caption uses `FigCaption`.

## Theme overrides

- `MDXComponents/`: registers the global components; `Table/` wraps markdown tables in a `.md-table` card (a `<table>` written by hand in a component does not go through this layer); `Img/` adds a zoom button to markdown images. The styles are in the `.markdown .md-table` rules of `custom.css`.
- `Admonition/`: adds Chinese default labels; `Types.js` registers the custom `important` type (the keywords are in `admonitions.keywords` of both content plugins). The style follows the icons and colors of GitHub alerts, but draws no vertical bar on the left; it uses an 8px rounded card instead, and types are told apart by a light background and a light border.
- `BlogPostItem/Header/Info/`: wraps the original component and appends “译文” (translation) or “转载” (repost) from `src/data/reposts.js` to the end of the date line under a blog post's title.
- `CodeBlock/`: the ▷ run button and the pre-recorded output panel of code blocks, working with `plugins/remark-run-output.js`. A code block with a language, `title` or `run` has a header (title or language name on the left, buttons on the right); a block without a language, such as `text`, has no header, and its buttons float at the top right. The outer frame is drawn on `.theme-code-block`, with the colors `--th-code-bg` / `--th-code-border`.
- `Tabs/`: Chinese and English prompts with `groupId="prompt-lang"` are drawn as a prompt card, with the tab bar as the header and a copy button on the right that copies the current one; when `title` is written, the title is on the left of the header and the language tabs are on the right; when a prompt has one paragraph per line with no manual line breaks (as the claude.dev originals do), write `paragraphs`, and the lines get paragraph spacing. Put only one code block in each `TabItem`. Other Tabs render as they are.
- `NavbarItem/ComponentTypes.js`: registers the navbar item `custom-snowToggle` (the stop-snow button of the snow season; the component is in `src/components/Snow/`).
- `DocCard/Heading/Icon/` are overridden with empty components to remove the emoji before card titles; `Icon/` replaces the dark/light toggle icon with the Lucide line version; `prism-cursor-theme.js` / `prism-cursor-light-theme.js` are the dark and light code themes; `prism-include-languages.js` + `prism-grammar-tweaks.js` load languages and refine tokenization.

## Content writing rules

### Docs

```yaml
---
sidebar_position: 1
---
# 页面标题
```

### Blog

One folder per article, `blog/<slug>/index.md`; body images go in the same folder and are referenced relatively with `![](./xxx.png)`; the URL is set by `slug` in the frontmatter. Also register the article in the array in `src/data/posts.js`:

```javascript
{ title, date: 'YYYY-MM-DD', slug, category: '教程'|'AI'|'比赛', swatch, cover }
```

`swatch` is the card's solid background (names in `src/data/swatches.json`), and `cover` is the transparent SVG cover. Translated and reposted articles are also registered in `src/data/reposts.js` with the slug and a label (a foreign-language article translated into Chinese gets `'译文'` (translation); a reposted Chinese article, or a video turned into an article, gets `'转载'` (repost); the user's own writing is not registered). Articles written by other people (translations and reposts) must also be registered under the author's name in `src/data/collection.js`. Write the author name as the author shows it themself at the original link: on X use the display name (for example “夙愿学长”; the account suyuan1711 appears only in the link), for 公众号 (WeChat Official Accounts) and 抖音 (Douyin) use the account name, and for a personal website use the article's byline. Articles on Anthropic and Claude official websites, whoever the byline names, are registered to the group of the website the original is on (currently claude.dev, Claude Articles, Anthropic Research), so readers see the source at a glance; the group name follows the final address the original link opens to, not the section page the official site lists the article under. Official articles often move: claude.com/blog has been merged into Claude Articles, and the anthropic.com/engineering articles have moved under anthropic.com/research (the official site's Engineering page still lists them; the group name follows the address: Anthropic Research). Registered articles are listed only on the collection page (`/collection`); the blog list keeps only the user's own writing. The label shows at the end of “日期 · 阅读时长” (date · reading time) under the article page's title. Do not add a repost note in the body; the original link is written only at the end of the article.

**Collection short posts**: When the user sends one-paragraph content such as a tweet, do not create an article folder. Register it in `src/data/shortPosts.js` (fields at the top of the file). The collection page draws it as one row of original text in that author's section, with no image (the opening line bold on one line, then the body on one line; the rule is in `rowText` in `src/pages/_collection/model.mjs`), and clicking it opens the full text in a popup. Take the body and images from `https://api.fxtwitter.com/2/status/<id>`, which needs no login: in `raw_text.facets`, restore text that X mistook for a URL (for example “2.中国护照” split into `http://2.xn--fiqs8s`) according to `display`; translate English posts into Chinese in `zh`, and put the original in `en`; download images to `static/img/collection/<id>-<index>.jpg`; take a new author's avatar from `author.avatar_url` of the same API, replace `_normal` in the URL with `_200x200`, and save it as `static/img/collection/avatars/<account in the post's URL>.jpg` (`test:collection` checks that every short post has an avatar); write the author name by the rule above. Conversations where the author replied to others under the post go into this entry's `replies` (fields at the top of the file); in the popup they stack as cards and spread out when clicked. Only short posts carry replies; translated and reposted articles do not (the user decided 12-30). fxtwitter does not return other people's replies, so write the content from the screenshots or links the user gives; save the asker's avatar the same way as above as `avatars/<asker's account>.jpg`; for an account fxtwitter cannot find, use the address that `https://unavatar.io/x/<account>?json` gives, replacing `_400x400` with `_200x200`.

**Collection page author avatars**: Each author's avatar appears only once, next to the author name. An author with short posts uses the short posts' X avatar and needs no registration. For a new author who has only articles, save the avatar as a 200×200 JPG under `static/img/collection/avatars/` and register it in `src/data/authorAvatars.js`: for authors on X, get it the same way as the short-post avatars above (for an account fxtwitter cannot find, such as ErwinWu000, use `https://unavatar.io/x/<account>` instead); authors of personal websites use their GitHub avatar; official website groups use the site icon, centered in a square image on a `#f0eee6` background. When none can be found, do not register one; the page shows the first character of the name in a circle.

**List covers** are all generated by the `tools/covers/` pipeline (transparent SVGs of paper cut-outs + brush lines), so the whole site keeps one style. For a new article use `/blog-cover <slug>`; the manual process is in `tools/covers/README.md`.

**Article header images** (the large image at the start of the body) can use an editorial layout style or an image the user provides. They go in `static/img/blog/`, and the first line of the body brings them in with `![alt](/img/blog/xxx)`.

**Reposting foreign-language articles**: Download the figures into the article folder (the original site usually forbids cross-site hotlinking, and direct references break the images); replace the English in the figures with Chinese using `tools/figure-l10n/`; usage is in its README. Core concepts the article names, and terms developers normally say in English (memory, permissions, session, run, inbox, Worker and the like), keep the original word in both the body and the figures; on first appearance, use `Term` to give the Chinese name and a one-sentence explanation; the example is `blog/building-always-on-agents`. On the line under a figure write `<FigCaption>图注</FigCaption>`; when the original refers to figures by number, write `<FigCaption>图 N：……</FigCaption>`; a video's caption goes into `VideoFigure`. Terms in the figures are named the same as in the body, captions and alt. When a link in the original carries a web page cover card under it (such as a link preview in an X post), write `<LinkCard href="原文网址" />` in the same position; how to write it is in `src/components/README.md`. Do not carry over the original's author credits and acknowledgments, nor marketing and greetings unrelated to the body (holiday greetings, limited-time events, promotions and the like). At the end of the article, after `---`, write `*参考文章：[原标题](原文链接)*`.

### Courses

- To write one topic as a course, use `/lesson`: the course index page (`CourseHero` + learning objectives + `DocCardList`) → lessons (one concept per lesson, one or two quick checks in each lesson, placed as the lesson skill's `references/skeletons.md` says) and walkthroughs on their own pages → one concept assessment at the very end of the whole course (`McpQuiz` + `explain` explanations); lessons do not get their own questions. Which skill to use for figures (diagram-design or academy-diagram-design) follows what the user says each time; if the user has not said, ask first. Message exchanges use `MessageFlow`.
- MCP courses: `docs/MCP/<course name>/index.mdx` is the course index page; lessons go in subdirectories following the official grouping, with file names sorted by a numeric prefix like `01-xxx.md`; a walkthrough page contains only `<McpWalkthrough>`, and a quiz page contains only `<McpQuiz>`. The original site's `CodeCommand` becomes a bash code block, and `GenericPrompt` (user prompt card) becomes `:::info[用户提示]`.

### Academy courseware-style figures

When you draw figures with the `academy-diagram-design` skill, draw them the way the skill says. Below are the parts it leaves for the project to decide:

- **Rendering**: In the repository root run `CJK_FONTS_CSS=static/fonts/google-fonts.css node ~/.claude/skills/academy-diagram-design/scripts/render.mjs <figure>.svg`. With `CJK_FONTS_CSS` set, the Chinese in the figure uses the same self-hosted fonts as the body, and the skill also checks that they really loaded.
- **Where they go**: docs figures go in `docs/<category>/image/<document name>/<figure name>.webp`, with the SVG source in the same directory for later edits; blog post figures go in `blog/<slug>/`. The body references the WebP: `![一句话说明](image/<document name>/<figure name>.webp)`.
- **Ready examples**: the SVGs under `docs/服务器/image/`. For a single-row path see `VPS线路科普与选购/what-affects-speed.svg`; for a two-row comparison see `VPS线路科普与选购/premium-vs-ordinary.svg`; for dashed lines drawing a blocked path see `CDN节点原理与搭建/cdn-unblock.svg` and `VPS线路科普与选购/how-lines-are-sold.svg`; for bracket grouping see `从零搭建VPS翻墙节点/three-combos.svg`.
- **Replicating originals**: The Academy originals are in `docs/MCP/**/image/*.webp`. Names in the figures follow the wording docs/MCP already uses, such as “您的服务器” (your server), “选项1” (option 1), “用户消息” (user message), “助手消息” (assistant message).
- **Rendering many at once** (for example redrawing a whole course): run it on the Mac. Sync `static/fonts/` and the SVGs to render to the Mac at their relative paths in the repository, run the same command in the matching repository root, then bring the WebPs back. The Mac needs this skill, Node 22 or later, and Google Chrome.

### Code run output

Add `run` to a code fence and follow it directly with an `output` fence (one blank line between the two); at build time `plugins/remark-run-output.js` merges them into a code block with a ▷ button. The `output` meta gives the process state: `exit=0` (default), `exit=1`, `hang` (does not exit; needs Ctrl+C), `empty` (no output); adding `{3,7-9}` highlights lines 3, 7, 8 and 9 of the output (counting from 1), to mark where readers should look. Run the example locally first, then record its output as it is. Add `run` only to complete examples that run on their own; illustrative fragments (such as a lone `while` loop, or a deliberately wrong counterexample) do not get it. The fence meta can also give `id=xxx` to add an anchor to the code block, and the body jumps to it with `[文字](#xxx)`; `run`, `id=` and a highlight range `{1-3}` can be written together. This works in both docs and blog.

````markdown
```python run
print('hi')
```

```output exit=0
hi
```
````

### Other syntax

- **Admonitions**: `:::note / info / tip / important / warning / danger`; write a title as `:::warning[标题]` (v4 syntax; `[]` is required); without a title, the Chinese default label shows. When the title would be “提示” (tip), use `:::tip`; when it would be “注意” (caution), use `:::warning`; do not use `:::info[提示]`.
- **Tables**: do not align the vertical bars (to avoid markdownlint MD060); write the separator row as `| ---- | ---- |`. When a cell has several parallel items, write `<ul><li>一</li><li>二</li></ul>`, not `<br />` line breaks, or a wrapped line cannot be told apart from the next item; such tables automatically get three equal-width columns and looser line spacing.
- **Math**: KaTeX, which works only in docs; the blog does not have it configured.
- **Bold**: `**` does not take effect when its inner side touches full-width punctuation and its outer side touches a Chinese character (such as `**连接（Connect）**按钮`). Move the punctuation outside when you can; when you can't, use `<strong>` instead.
- **Code highlighting languages**: when a language you need has no highlighting, add it to `prism.additionalLanguages` in `docusaurus.config.js`.
- **SkillHub**: the data is in `src/data/skills.js`. The description is a free Chinese translation of the GitHub repository's About text; when the original is Chinese, copy it as it is. A collection repository's About does not describe single skills, so use the description in that skill's SKILL.md instead, taking only “what it does”, not the trigger conditions.
