# YouTube channel transcripts

These instructions are for transcripts from third-party YouTube channels (currently all the node, VPS and domain series of “无限芝士” (Wuxian Zhishi, “Infinite Cheese”)). The general rules of SKILL.md still apply; the points below are done on top of them. These transcripts are not the user's own talks, but what the user wants is still the speaker's own words: make only minimal replacements, and write every change into the report.

Every note made from a YouTube video gets the description block and the closing reference video (step 3 of SKILL.md); channel catchphrases and subtitle checking apply only to third-party channels, and when the video has no burned-in subtitles, skip the checking section.

Take the video ID from the link the user gave; if none was given, look in old notes that cite this video (the “参考视频” (reference video) at the end, links such as “第一期” (episode one) in the description); if still not found, ask the user.

## Body replacements

In addition to step 2 of SKILL.md, also do these:

- **Delete channel catchphrases as whole sentences**: the self-introduction at the start (“这里是无限芝士”, this is Wuxian Zhishi), group invitations in the middle (“欢迎加入 Telegram 群”, welcome to join the Telegram group), and at the end “频道以后会更新……” (the channel will update … later) and “欢迎关注” (please follow). These are said to video viewers and are no use to article readers. Keep signpost sentences such as “频道整理了……” (the channel has compiled …) and attach the matching link; sentences in the middle of the body that preview later content (“这两种方法频道会单独出视频讲解”, the channel will make separate videos explaining these two methods) are part of the explanation and are also kept; when the matching video already exists, attach its link.
- **Change “观众” (viewers) to “读者” (readers)**, for the same reason as “video → article”. Actions that only make sense for a video (“拖动进度条”, drag the progress bar) become the equivalent for an article (“往下翻”, scroll down), and are listed in the report.
- **Keep sentences that point at the screen**: “结果如图” (the result is as shown) and “出现这个界面就说明连接成功” (when this screen appears, the connection succeeded) are not deleted, and get no screenshots. Screenshots go out of date quickly, and the transcript itself already states the result.
- **Spoken section markers at the start of paragraphs** (“购买 VPS。” (Buying a VPS.), “节点被墙。” (The node is blocked.)) are deleted once they have been turned into subheadings, so they are not repeated under the subheading.
- **Keep the speaker's statements**: “这期视频不含任何广告” (this video contains no ads) becomes “这篇文章不含任何广告” (this article contains no ads) and is kept. The aff rebates in the description block do not count as sponsorship; the user confirmed this.
- **Corrections by the author in the description** (such as “视频中的 Vircs 已不再运营住宅 VPS”, Vircs in the video no longer runs residential VPSes) can go in an `:::info` after the paragraph that talks about it, starting with “[简介](#简介)补充：” (the description adds:). This is one of the two exceptions to “no admonitions” (the other is the old-Python-version note in step 6 of SKILL.md): without it, readers following the body would go looking for a vendor that has shut down.

## Citing other episodes

When the transcript says “可以看我的这期视频 / 这期教程” (you can watch this video / tutorial of mine), it means another episode of the same channel, not this one, so it must not be turned into “这篇文章” (this article) across the board:

- The site already has a note for that episode: change “这期视频” (this video) to “这篇文章” (this article) or “这篇教程” (this tutorial), linked to that note's relative path.
- The site does not have it yet: keep “这期” (this episode), link to the original YouTube video (take the address from the description), and list it in the report; the user may want it transcribed next.
- Backlinks: when writing a new note (the backlinks of step 5 of SKILL.md, committed together with the new note), change YouTube links in old notes that point at this video (such as “建议看[第一期视频]”, I suggest watching [episode one]) to link to the new note, with the wording changed to “文章” (article).

## Links and commands

- Vendors and tools in the body link to their official sites, such as [RackNerd](https://www.racknerd.com/); the aff links in the description stay only in the description block.
- When the transcript says “输入这串代码” (type this code) or “只需要这样一行命令” (you only need one command like this), the command is in the document linked from the description, usually a public Notion page. Opening it in a browser runs into a human verification check; fetch it with the script:

  ```bash
  python3 .claude/skills/note/scripts/notion_code.py <简介里的 Notion 链接>
  ```

  Copy it as a `bash` code block, after the paragraph that talks about it. Copy version numbers as they are, without changing them; when they differ from the versions in other notes, mention it in the report.
- When a demo domain or site name looks wrongly recognized (“infinchacylink.top”), correct it by looking up the real records with `dig` and `whois` (it was actually `inficheesylink.top`, registered at NameSilo).

## Checking recognition errors against burned-in subtitles

Wuxian Zhishi's videos have burned-in subtitles at the bottom of the frame, which are basically the speaker's own words. Doubtful spots that context alone cannot fix, such as numbers, IPs and English proper names, are checked against the subtitles. Fixes made this way include “18.2.20.2.” → “182、202”, “Allan” → “Arelion”, “对它来说” → “对他来说” (“for it” → “for him”).

Do this section after the body is written and the description is in place (steps 2–4 of SKILL.md): estimating moments uses the finished note and the chapter timestamps in the description.

1. Estimate the moment. Anchors are the description's chapter timestamps, paired with the first sentence of that chapter in the body:

   ```bash
   python3 .claude/skills/note/scripts/locate.py <笔记> --video <视频 ID> \
     --at "VPS 本质就是一台海外电脑=34" --at "高端 VPS 厂商不少=434" "疑点里的几个字"
   ```

   After the last chapter it extrapolates by speaking rate; when you know the video's total length, adding `--end <秒数>` makes it more accurate.

2. Grab frames and stitch the subtitle strips, then open the mosaic with Read to read the exact words. Grabbing frames keeps headless Chrome open for several minutes, so run it on the Mac and bring the mosaic back to this machine's scratchpad. Pass several doubtful spots in at once (overlapping time ranges are grabbed only once, and fewer seeks mean rate limiting comes later), and run the command in the background:

   ```bash
   .claude/skills/note/scripts/subtitle_frames_mac.sh <scratchpad 下的目录> <视频 ID> <秒数>...
   ```

   Only when `ssh mac` cannot connect, fall back to running `uv run --no-project --with pillow python .claude/skills/note/scripts/subtitle_frames.py <视频 ID> <秒数>... --out <directory>` directly on this machine, and say so in the report.

3. When the subtitles and the transcript disagree: if the subtitles are right, fix by the subtitles and note “对照字幕” (checked against subtitles) in the report. Subtitles can also be wrong (the subtitle says “此时未弹出套餐” (no plan pops up at this point), while the context is “会弹出” (it pops up)); when they conflict with the context, go by the context. Where the subtitles show the speaker's own wording (“专有名字”, “会员线路”), keep it; those are the speaker's words, not recognition errors.
4. When the frame-grabbing script (including the one run on the Mac) ends with exit code 3, YouTube is rate limiting; do not try again that day. Hand the remaining doubtful spots to the user to listen to, and write in the report the original text, your guess and the timestamped link `locate.py` gives.

## Extra items for the report

- Places fixed against the subtitles, and places kept as they are after checking;
- Doubtful spots that could not be verified: a table with three columns “原文 / 猜测 / 带时间的链接” (original / guess / timestamped link), asking the user to listen.
