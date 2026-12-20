# 《重新审视 Claude Code 最佳实践》原动画出处

原文：[Rethinking Claude Code best practices](https://claude.dev/blog/rethinking-claude-code-best-practices/)（Lydia Hallie，claude.dev，2026-12-16）。正文取自 `https://claude.dev/blog/rethinking-claude-code-best-practices.md`。

原文有 12 段循环动画（H.264 MP4，30 帧/秒，宽 1312），每段带一张封面图。动画里的说明字幕、标签、对话框和按钮换成中文；代码、文件内容、命令、工具名（Read、Edit、Bash）、exit 1 / exit 2、CI、PR 保留原样。
`src/rethinking-claude-code-best-practices/` 不进仓库，要重渲时按下表把视频存成 `figNN.mp4`、封面图存成 `figNN.png`。

| 编号 | 原视频 | 原封面图 | 成品 |
| ---- | ---- | ---- | ---- |
| fig01 | https://claude.dev/media/a48a58440ad395c7b5e969859ee29c7316a1cee518320a2dd3f3bf3a0193d95e.mp4 | https://claude.dev/media/9dd91a96cc9e647e6289a5dbb77f7c40aef5ab8703603bcc7d827080e41551ac.png | manual-approvals.mp4、manual-approvals-poster.jpg |
| fig02 | https://claude.dev/media/90c24b78f0174b959503038690f9d16e74ece2e8453fec9733c64132c78178b3.mp4 | https://claude.dev/media/89908f0add111f0cfd5eb296ef806f6ea55b7062b40eb2d23b96d0cc84880a27.png | sessions-in-cloud.mp4、sessions-in-cloud-poster.jpg |
| fig03 | https://claude.dev/media/5fb348ce5a3f0bf23217fa3816083fd09b39ffef81133430bfe7d68a523ff3d4.mp4 | https://claude.dev/media/1dd875064ffe8167657999a045c06ce2a1e26445bacb3b6a1321a3614839157d.png | prompt-audit.mp4、prompt-audit-poster.jpg |
| fig04 | https://claude.dev/media/a1127a91cdaef8d6fa84537dffa06a5965dfc194c79d9f89488ddde7fa94335b.mp4 | https://claude.dev/media/4c385c079c87c45b68bad594847f0a7b67c5ab125bfc6f834ce39ea9f61eea80.png | auto-mode.mp4、auto-mode-poster.jpg |
| fig05 | https://claude.dev/media/eb95de4c718098806972eac0c62cfed8a0f7257fafccc2ff2973e8b743f9e9ea.mp4 | https://claude.dev/media/6c75e7f521832a1395dd5ba6d117adf151f115a06c1bb8b0be77cc11e276336f.png | deny-rule.mp4、deny-rule-poster.jpg |
| fig06 | https://claude.dev/media/c3df127a77a582b55edde7ffafea5541dab658c2fa79fa798f9b6c7a1f44deb1.mp4 | https://claude.dev/media/d39a602efc0390f26baa3a1fdda56e7c0435222970141b0e477dd6d1b7ca9f8c.png | sandbox.mp4、sandbox-poster.jpg |
| fig07 | https://claude.dev/media/aa54a078c1ac10513f9388ae7f2cb2bc922cb0156b4b46972bf3682627079aa1.mp4 | https://claude.dev/media/e5a7cfb262701cfd65fb12cf6580dba0adee1c14371081cd11124bc02a50dc0f.png | cloud-session.mp4、cloud-session-poster.jpg |
| fig08 | https://claude.dev/media/dc989092f99085a4ec59fb0a2a33fd26d28af49fbda3f8e8946ebab50079d3e9.mp4 | https://claude.dev/media/848dd6d9b0a30b48b0959cf9f28ce4d5315986b474ee9e085181b16f7704cc2b.png | checks.mp4、checks-poster.jpg |
| fig09 | https://claude.dev/media/24a21a9989968e043cdd230338717941834d08e1bb2aca6730cb9aca3a615f55.mp4 | https://claude.dev/media/6b01466222b5ac5ec1447c5218add99e4482693ab9095920ea5ae8ddd075639f.png | stop-hook.mp4、stop-hook-poster.jpg |
| fig10 | https://claude.dev/media/8b0e5064b19d5868b5672cf25d121cebf145f812bec456cedcba720e74370c8b.mp4 | https://claude.dev/media/3c845e831f1c89985e4ccb6a9ffc15e45d84bf40a740d59c666727d0c09739cb.png | ci-every-pr.mp4、ci-every-pr-poster.jpg |
| fig11 | https://claude.dev/media/144144a9744b029c84ddaf33f4cf6f441f74959fb8efcb868bfb71a44cd629af.mp4 | https://claude.dev/media/a73cac388691d3d366e8f40b7e59c1125e9c9b4d1ab4ce490430dc05466df372.png | claude-review.mp4、claude-review-poster.jpg |
| fig12 | https://claude.dev/media/63d7e0150e5928bb898663d2846f260207998ce98d72c5a7b60c8039ca05220c.mp4 | https://claude.dev/media/5feb626868559448234b3486be7d7fd1ab1ac7b24225e27241defe91ba6371a4.png | orchestrator.mp4、orchestrator-poster.jpg |

## 出图

规格 `figNN.py` 里每项的位置和参考帧是先用 macOS 的文字识别（Vision，经 `ocrmac`）逐帧找出英文再填的，`en` 是原文。

```bash
./rvideo rethinking-claude-code-best-practices/fig01 --frames 0,100,200 --debug   # 看找到的位置和分数
./rvideo rethinking-claude-code-best-practices/fig01 --poster                      # 成片 out/…/fig01.mp4 和封面图 fig01-poster.png
```

封面图在 Mac 上用 Pillow 转 JPEG（质量 88）。
