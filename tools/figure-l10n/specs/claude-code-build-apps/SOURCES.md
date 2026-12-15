# 《我如何用 Claude Code 构建应用》原图出处

原文：[How I use Claude Code to build apps](https://x.com/addyosmani/status/2132737146096353512)（Addy Osmani，X 长文）。正文、图片地址和视频地址都从 `https://api.fxtwitter.com/addyosmani/status/2132737146096353512` 的 `tweet.article` 取得；图片地址加 `?name=orig` 取原图。`src/claude-code-build-apps/` 不进仓库，要重渲时按下表重新下载。

原帖有 1 段视频和 17 张图。视频是游戏预告片，取 1694×720 的 MP4，在 Mac 上用 ffmpeg 缩到 1280 宽、两遍编码 1 Mbps（`trailer.mp4`），封面图用原帖的视频缩略图。5 张示意图和头图在这里盖字汉化；2 张表格图（fig05、fig12）在博文里改写成了 Markdown 表格；9 张是 Claude Code 终端和桌面应用的真实截图，保留英文；最后一张 Pangram 检测截图原样保留成 `pangram.png`。

| 编号 | 文章里的位置 | 原图 | 成品文件 |
| ---- | ---- | ---- | ---- |
| hero | 头图 | https://pbs.twimg.com/media/HZjIR-4bkAAiObf.png | static/img/blog/hero-claude-code-build-apps.jpg |
| fig04 | 3. Santa's Leap 关卡卡片 | https://pbs.twimg.com/media/HZj8Ibfa4AAB3CC.jpg | skip-to-zone.webp |
| fig06 | 3. 试玩流程 | https://pbs.twimg.com/media/HZjCFFfboAATZND.jpg | playtest-loop.webp |
| fig08 | 5. subagent 要知道多少 | https://pbs.twimg.com/media/HZjCaPGa8AA5Q0P.png | subagent-context.webp |
| fig10 | 6. 丢失的分数 | https://pbs.twimg.com/media/HZjCoDPaEAA-VSp.jpg | lost-score.webp |
| fig16 | 8. 谁来看什么 | https://pbs.twimg.com/media/HZjD1-aboAAFaJQ.jpg | who-reviews.webp |

## 出图

```bash
./rmac claude-code-build-apps/figNN     # 逐张渲染，成品在 out/claude-code-build-apps/
```

成品 PNG 和截图在 Mac 上用 Pillow 转成 WebP（质量 88，宽度超过 2000 的缩到 2000）；头图转 JPEG（质量 88），因为 frontmatter 的 `image` 拿它当分享卡片图。
