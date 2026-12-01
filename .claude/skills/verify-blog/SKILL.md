---
name: verify-blog
description: 在真实浏览器里验证小熊的博客（huangsitao.fun）：用 agent-browser 像读者一样打开线上页面、点按钮，留下截图和页面状态作证据。用于改了组件、主题覆盖、插件或带交互的正文之后的验收，用户说“去页面上看看 / 点一下 / 验证一下”，以及排查某个页面功能是不是坏了。
---

# 验证博客页面

站点是静态网页，读者能碰的只有浏览器里的页面。验证就是在线上页面上走一遍读者的操作，记下操作前后的状态。驱动工具是 agent-browser，会话名固定为 `verify-blog`。功能清单在 [features/README.md](features/README.md)，每个功能一个文件，写了从哪进、怎么点、看到什么算对。

一次验证走五步：上线 → 检查 → 驱动 → 存证据 → 清理。每一步末尾写了完成标准。

## 1. 上线

验证的对象是部署后的 `https://huangsitao.fun`。它是只读的静态文件，几轮验证同时打开也不会互相影响。

1. 改动照项目的提交规则提交，推到 `main`。
2. 等 CI 跑完。推送后要过几秒 run 才出现，`id` 为空就过一会儿再取：

   ```bash
   id=$(gh run list --commit "$(git rev-parse HEAD)" -L 1 --json databaseId -q '.[0].databaseId')
   gh run watch "$id" --exit-status
   ```

   CI 失败就不会部署，线上还是旧版本。失败原因用 `gh run view "$id" --log-failed` 看。

完成标准：CI 通过。

## 2. 检查

先定这一轮的证据目录，再把检查结果存进去。证据放 `test-results/verify-blog/<时间>-<功能名>/`，这个目录被 git 忽略，清理时不删。时间精确到秒，先跑一次 `date +%Y%m%d-%H%M%S` 得到它。Bash 调用之间不保留 shell 变量，之后每次调用都把下面第一行原样再写一遍：

```bash
E=$PWD/test-results/verify-blog/20261201-093015-run-output   # 换成你的时间和功能名
mkdir -p "$E"
.claude/skills/verify-blog/scripts/doctor.sh > "$E/doctor.txt"; rc=$?; cat "$E/doctor.txt"; echo "exit=$rc"
```

脚本只读：不开浏览器，不写文件。它逐行报告 `ok` / `FAIL` / `skip`，有 `FAIL` 时退出码为 1：

- **线上版本号**：读 `/walkthrough-revision.json`（CI 构建时写入）。线上版本要“包含”期望的提交：就是它，或者是它之后的提交（别人在你之后又推送了）。不带参数时期望的是本地 HEAD，要验证别的提交就把提交号作为参数传进去。对不上时，它会说明是还没推送，还是 CI 没跑完。
- **页面**：`/` 和 `/bloglist/` 返回 200。
- **浏览器会话**：`verify-blog` 已经存在，说明另一轮验证正在用它。别驱动它，也别关它，等它结束或者问用户。别的会话已经有 2 个时，kvm 上的 agent-browser 包装脚本会拒绝再开（退出码 75）。这时等别的会话关掉，不绕过这个限制。
- **可用内存**：少于 400MB 不开浏览器。

开了会话以后再检查，要带 `--own-session`：`.claude/skills/verify-blog/scripts/doctor.sh --own-session`。这时 `verify-blog` 存在才算正常，不存在说明浏览器挂了，要重新开。下面两种时候要再检查：页面表现出乎意料时（找不到元素、白屏、报错），以及同一轮接着验证下一个功能、给它建新证据目录时。先确认站点和浏览器本身没问题，再去怀疑功能。

完成标准：退出码 0。

## 3. 驱动

开会话，桌面宽度，深色主题：

```bash
agent-browser --session verify-blog set viewport 1440 1000
agent-browser --session verify-blog open "https://huangsitao.fun/docs/python/弱引用/?docusaurus-theme=dark"
agent-browser --session verify-blog wait --fn '!!document.querySelector("article h1")'
```

最后一条成功返回，页面才算可用。第一条报 `No usable sandbox!` 时，说明这台 Ubuntu 不允许 Chrome 用沙盒：命令前加 `AGENT_BROWSER_ARGS=--no-sandbox` 再开。Claude Code 在 kvm 上已经在 `~/.claude/settings.json` 里设好了这个变量，别的 agent 要自己带上。

然后打开要验证的功能文件，照它的步骤做。所有功能通用的约定：

- **点击一律用 `click.sh`。** agent-browser 的 `click` 和 `find … click` 不会先把目标滚进视口：目标在视口外时，命令照样报 `✓ Done`，其实什么也没点到。`click.sh` 等目标出现（最多 10 秒），把它瞬间滚到视口正中，确认那里没被别的元素盖住，再用鼠标点：

  ```bash
  .claude/skills/verify-blog/scripts/click.sh '<CSS 选择器>'               # 第一个匹配的元素
  .claude/skills/verify-blog/scripts/click.sh '<CSS 选择器>' 2             # 第 3 个（从 0 数）
  .claude/skills/verify-blog/scripts/click.sh '<CSS 选择器>' --text '跳过'  # 文字正好是“跳过”的那个
  ```

  选择器优先用读者看得到的可读名称（`button[aria-label="…"]`）、`role` 和组件的 `data-*` 属性。
- **每次点击后确认结果。** 用 `wait --fn '<JS 条件>'` 等结果出现，或者读一次状态。`✓ Done` 只说明命令发出去了。不用固定的 `wait 2000`。
- **键盘操作**用 `agent-browser --session verify-blog press <键>`，作用在当前焦点上。
- **每条命令都带 `--session verify-blog`。** 别靠环境变量传会话名。
- **主题用地址参数。** 在地址后加 `?docusaurus-theme=dark` 或 `light`，这是 Docusaurus 自己读的参数。手机宽度用 `set viewport 390 844`。
- **地址照原样写中文和空格**，放在双引号里，agent-browser 会自己编码。
- **`eval` 的输出是 JSON。** 返回对象时用 `json.load` 读一次就行；返回字符串时外面带引号和转义，和文件比较前先解开。
- **预期值从源文件取**，不凭记忆写：预录输出在正文的 `output` 围栏里，演练和测验的数据在 `src/data/`。在 Node 里导入数据文件用 `tools/data-module.mjs`，它不依赖 `node_modules`，例子见 walkthrough 和 quiz 两个功能文件。

完成标准：功能文件列出的每一步都做了，每一步都看到了它写明的结果。做不到的步骤照第 4 步报告，不换一条更容易的路径顶替。

## 4. 存证据

证据都写进第 2 步建的 `$E`：

```bash
.claude/skills/verify-blog/scripts/show.sh '<要拍的元素>' > /dev/null
agent-browser --session verify-blog screenshot "$E/before.png"
# ……照功能文件操作……
.claude/skills/verify-blog/scripts/show.sh '<结果所在的元素>' > /dev/null
agent-browser --session verify-blog screenshot "$E/after.png"
agent-browser --session verify-blog eval '<读状态的 JS>' > "$E/state.json"
agent-browser --session verify-blog errors > "$E/errors.txt"
```

- **截图写绝对路径。** 相对路径会落进仓库根目录。
- **截整个视口，拍之前用 `show.sh` 把要拍的东西摆到正中。** `show.sh` 的参数和 `click.sh` 一样。带选择器的元素截图（`screenshot <选择器> <路径>`）在这个站点上得到的是一整块空白。

证据的标准：

- **走读者的路径。** 点按钮、按键、粘贴，不调用组件内部的函数，也不直接改 DOM 制造结果。只有浏览器以外的边界可以替代：剪贴板在无头浏览器里读不了，就粘贴到临时文本框里读（见 copy-page）。
- **操作和结果都要留。** 至少有操作前、操作后两张截图，外加一份操作后的状态文件。只有最后一屏不算证据。
- **核对副作用。** 复制的内容和 `.md` 文件逐字节比较，新标签页核对地址，演练核对高亮行号和数据文件。看起来对不算数。
- **做不到就照实报告。** 写明哪个功能的哪一步、试过的命令、缺的前提条件。

完成标准：证据目录里有 `doctor.txt`、操作前后的截图、状态文件和 `errors.txt`；状态文件里的值和功能文件写的预期一致；`errors.txt` 是空的。

## 5. 清理

```bash
agent-browser --session verify-blog close
agent-browser session list          # 不应再有 verify-blog
ls "$E"                             # 证据还在
```

只关本轮自己开的会话。第 2 步检查时就已经存在的 `verify-blog` 属于另一轮验证，不关它。中途失败、放弃或换方向时，也照这一步关掉自己的会话。失败那几次留下的证据目录是你自己的，可以删；别的运行留下的不动。

完成标准：`session list` 里没有本轮的 `verify-blog`，证据目录还在。

## 交付

报告里写：验证的提交和 CI 结果，验证过的页面的线上链接，每个功能是通过、失败还是做不到，以及证据目录的路径。用户自己打开链接看页面，所以截图只留给你和审查的人，不贴给用户当验收。
