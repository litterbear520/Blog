---
slug: claude-account-guide
title: 从零稳定使用claude
date: 2026-11-12
toc_max_heading_level: 2
---

import './reading.css';

![文章头图](./01-HW7Cj6MbYAAzIjn.png)

11月12日Anthropic史上最严的使用政策与地区风控新规正式生效，这篇文章帮你彻底搞定一件事

<strong>怎么在国内不办海外银行卡、不手动折腾复杂配置，从零配出一个长期稳用不掉的Claude账号，哪怕万一操作失误被封，也能把当月订阅费退回来。</strong>

大家好，我是夙愿，从年初到现在，<strong>我前前后后被封了 30 多个号，把遇到的坑都真金白银踩过一遍</strong>，也把最终验证下来最稳的做法总结成了这篇文章。

靠这套方案，我手头这 4 个号（3 个 Ultra、1 个 Pro）天天高强度跑 Claude Code，已经稳定用了 4 个多月，硬扛过一波又一波封号潮，到现在一个都没掉：

![作者四个 Claude 账号的使用情况](./02-HW7C2YkaEAAWdgT.png)

这两天 Fable 5.2 刚上线，加上原本就断档第一的 Opus 5.5 和 Claude Code，不管是写代码做开发、让 Claude 当总导演做 AI 视频，还是写长文、跑个人 Agent，大家都想有个能敞开用的号。

<strong>但国内用户往往卡在网络防漏、旧设备残留、没海外卡内购和苹果风控这一串连环坑上。</strong>

本文就从底层防封原理开始，一步步带你走完整个闭环，并且<strong>把所有需要发给 Codex、终端和苹果客服的操作全都做成了现成的 Prompt 和开源 Skill。</strong>

文章很长，建议先点个收藏。

<strong>其实你甚至不用自己把两万字从头到尾一点点啃完：直接把这篇文章的链接发给你的 Codex，跟它说一句「照着这篇文章带我一步步配好 Claude 防封环境」，让 Codex 当你的私人向导带着你一步步往下做就行。</strong>

{/* truncate */}

<ChapterNav title="目录速查" items={[
  {
    "title": "理解账号风控",
    "description": "了解原文介绍的风控因素、注册环境与日常使用条件。",
    "href": "#一封号原理平台到底看什么封号"
  },
  {
    "title": "准备海外节点",
    "description": "比较自建 VPS 与独享静态 IP，确定固定的海外出口。",
    "href": "#二准备节点什么样的海外-ip-才不会被秒封"
  },
  {
    "title": "配置网络防漏",
    "description": "配置代理规则、DNS 和断网保护，附可复制的提示词。",
    "href": "#三网络防漏为什么开着魔法网络还是会暴露国内-ip"
  },
  {
    "title": "注册 Claude 账号",
    "description": "准备浏览器环境与邮箱，按步骤完成注册和身份验证。",
    "href": "#四注册账号创建一个低风控概率的高权重账号"
  },
  {
    "title": "开通首次订阅",
    "description": "按设备选择订阅方式，准备 Apple ID、礼品卡和手机网络。",
    "href": "#五开通订阅没有海外银行卡如何安全完成首次订阅"
  },
  {
    "title": "升级订阅档位",
    "description": "了解升级时机与购买限制，查看联系苹果客服的步骤。",
    "href": "#六升级顶配解开-72-小时风控顺利升级-max--ultra"
  },
  {
    "title": "清理旧设备环境",
    "description": "备份并清理旧登录环境，按原文步骤处理设备残留。",
    "href": "#七清理电脑封过号的电脑怎么避免新号连坐"
  },
  {
    "title": "日常使用 Claude Code",
    "description": "查看账号切换、额度查询、多设备使用和日常注意事项。",
    "href": "#八日常使用长期高强度跑-claude-code-不翻车"
  },
  {
    "title": "申诉与退款",
    "description": "查看账号申诉、应用商店退款及重新注册的步骤与模板。",
    "href": "#九申诉退款被封后成功解封退款的实操方案"
  }
]} />

你可以先按自己手头的情况对号入座，重点看对应章节：

| 你现在的情况 | 重点看哪几章 | 核心动作 |
| ---- | ---- | ---- |
| 全新开号 / 以前用免费号想充钱 | 第 2 → 7 章按顺序走 | 买干净静态 IP → 让 Codex 配防漏网络 → AdsPower 指纹浏览器建新号 → 手机商店内购（优先苹果 / 安卓拔卡）先开 Pro 再升顶配 → 清电脑残留接 Claude Code |
| 手里已有稳定付费老号，怕被 11 月新规误杀 | 第 3、7、8 章 | 别乱换原有注册 IP！让 Codex 配好 Clash 国内白名单与防火墙断网保护、改台北时区，多号改用 setup-token 切换 |
| 号刚被封了，想救号 / 退钱 / 重开新号 | 第 9 章 → 第 7、4、5 章 | 先按第 9 章模板向官方申诉 → 申诉不过去苹果/谷歌申请退款 → 跑第 7 章重置本机设备 ID、换全新指纹窗口与商店账号重开 |

动手前先记住一条铁律：环境没彻底收拾好之前，所有清理电脑和改网络的活儿统统丢给 Codex（或其他本地 Agent）去跑，<strong>绝对不要让正在登录的 Claude Code 清理它自己或碰你的科学上网软件！</strong>

<a id="section-1" />

## 一、封号原理：平台到底看什么封号

<a id="section-2" />

### 1.1 官方封号的三条红线与唯一判断标准

踩了三十多个号的坑下来，我觉得网上大多数防封教程都把这件事搞得太玄学了。

其实 Anthropic 在用户条款里写得明明白白，决定封不封你就三条红线：

第一，<strong>你是不是来自它不支持的地区</strong>（中国大陆、香港、澳门都不支持）。

第二，<strong>你有没有拿账号搞蒸馏、高并发刷量，或者把个人订阅反代成 API 接进不该接的中转池</strong>。

第三，<strong>你有没有聊违规内容</strong>。

很多人以为 Anthropic 是「禁止中国人用」，这完全是误解。

最直接的铁证是：我群里好几位读者在触发 KYC 实名认证后，<strong>直接拿咱们中国的护照上传，很顺利就通过了审核。</strong>

官方从来不禁止中国人用，它防的只是「人在不支持的地区」以及「批量滥用的机器行为」。

所以后面所有步骤，其实都围绕着同一把尺子：

<strong>「一个在美国（或新加坡、日本、韩国等支持地区）工作生活的中国人，会这么做吗？」</strong>

拿这把尺子一量，正反两类行为一眼就能看穿：

<a id="section-3" />

### 1.2 决定账号生死的两个核心权重

真正决定一个号命硬不硬的，一是它<strong>「出生那一刻（注册和头几天）」的初始权重干不干净</strong>，二是你日常用的时候网络有没有偷偷漏出国内 IP。

你想想，一个真正的美国用户来中国出差旅游，在酒店连了一次国内 Wi-Fi，Anthropic 还不至于一棒子把他打死；但如果你这个号在注册出生那一刻用的就是万人骑的脏 IP，

或者刚出生第二天就在美国和国内 IP 之间反复横跳，平台直接就会给你打上「高危灰产号」的底子，后面充钱不是弹 KYC 就是秒封。

![决定账号生死的两个核心权重：原文配图 03](./03-HW7C46ca4AAtJI5.jpg)

所以接下来的第 2 到第 8 章，咱们就围绕<strong>「把新号出生权重养到最干净」</strong>和<strong>「日常网络哪怕闪退也绝不漏国内 IP」</strong>这两件事，一步步把环境搭稳。

<a id="section-4" />

## 二、准备节点：什么样的海外 IP 才不会被秒封

<a id="section-5" />

### 2.1 选哪种节点？

为什么注册时不能直接用平时科学上网的普通机场节点？因为普通机场节点大多是几百上千人共用的「万人骑 IP」，谁也不知道之前被多少人拿去批量注册过、封过多少号，而注册后的头几天又是平台风控盯得最严的时候。

<strong>注意，我从来没说过「一定要买昂贵的真住宅 IP」</strong>，重点不是住宅还是机房，而是我们需要一个没人滥用过的「干净出口」，按你手头情况二选一就行：

<strong>方案一：手头有干净的自建海外 VPS（直接用）。</strong>

我自己一直用搬瓦工 VPS 的机房 IP 跑 Claude，到现在完全没问题。

只要你那台 VPS 在 Claude 支持的国家（美国、新加坡、日本、韩国等）且平时就你自己用，直接拿它当注册和日常出口就很好；国内直连速度也不错，具体看第三章配 Clash 选「模式 A（直接出口）」就能直接跑满。

<strong>方案二：没有自建 VPS，单独买一个 70 块/月以上的独享静态 IP。</strong>

至于去哪家买，我就不推荐了，免得像是打广告，你直接去 YouTube 搜「美国静态 IP」，<strong>挑一家 70 块一个月以上的就行，千万别贪便宜去买那种三四十块一个月的低价 IP！</strong>

我的评论区至少有十几个人踩了这个坑：三四十块的低价池子全被商家超售、早被灰产骑烂了，一注册就直接弹出手机号验证或者提示 Account on hold；<strong>花 70 块以上买独享静态 IP，买的就是「干净、没人拿去批量作死过」。</strong>

另外提前说一下：有些静态住宅 Socks5 因为是海外本地宽带、没做回国线路优化，国内直连可能会卡顿甚至连不上；遇到这种情况别急，到了第三章咱们用「高速节点做跳板 + 静态 IP 做最终落地」的<strong>链式代理（模式 B）</strong>，一下就能解决。

![海外节点选择：原文配图 04](./04-HW7C94AakAAwn_o.jpg)

<a id="section-6" />

### 2.2 购买与使用的两条原则：三端同国锁死 + 静态固定

<strong>第一条原则：地区怎么选？三端国家必须统一，严禁跨国瞬移。</strong>

先看你平时主力科学上网软件或自建 VPS 最稳的出口在哪个国家：主力节点在美国，静态 IP 就买美国（记下商家写的城市如加州或纽约，后面指纹浏览器时区要对齐）；

主力 VPS 在新加坡、日本或韩国，就直接用那台 VPS 或买同国家的干净静态 IP。

<strong>千万别注册时用美国临时 IP，等用起来又切回新加坡或日本</strong>，这种跨国瞬移最容易被风控盯上。

那如果全套网络在新加坡、日本或韩国，还能用美区 App Store 内购付款吗？<strong>完全可以，一点都不冲突！</strong>

因为 App Store 内购只是苹果替 Anthropic 代收款的收银台，苹果绝不会把你 Apple ID 的账单国家传给 Anthropic（一个在新加坡或东京工作的华人，用当地网络上 Claude、拿自己手机上的美区 App Store 付钱，在现实里再正常不过）。

<strong>第二条原则：一定要选「静态固定 IP」，千万别选动态轮换的。</strong>

正常人在家里或公司上网，总不会每刷新一次网页就换一个城市。买完拿到 <strong>IP、端口、账号、密码</strong> 这四行信息先存好，后面一共要派上三次用场：

然后这里补充两个常见问题：

<strong>问题一：买了一个干净静态 IP，能不能跟朋友两个人拼着用？</strong>

你自己手里备两三个号共用这一个干净出口是没问题的（注意别在同一天连着批量注册，隔一两天注一个）；<strong>但千万别为了省三十块钱去跟别人拼 IP！</strong>你管不住朋友的手机和电脑，只要他有一次忘开魔法网络漏了国内 IP 或拿号去接反代，整个出口 IP 的信誉就会被他连累拖下水。

<strong>问题二：70 多块买的静态住宅 IP，账号稳定之后下个月还要不要续费？</strong>

这取决于你平时的科学上网节点干不干净，分两种情况看：

![购买与使用的两条原则：三端同国锁死 + 静态固定：原文配图 05](./05-HW7C_3AaEAAz_sq.jpg)

<a id="section-7" />

## 三、网络防漏：为什么开着魔法网络还是会暴露国内 IP

<a id="section-8" />

### 3.1 开着代理依然漏国内 IP 的三个常见原因

很多人平时开着科学上网软件用得好好的突然被封，最常见的原因就三个：

<strong>第一，只给 </strong>[<strong>claude.ai</strong>](https://claude.ai)<strong> 和 </strong>[<strong>anthropic.com</strong>](https://anthropic.com)<strong> 配了代理规则。</strong>

但 Claude 客户端遥测和错误报告会调第三方服务（如 Datadog 等），那些域名不在你的代理规则里，直接走了国内直连，一眼暴露你在国内。

<strong>第二，没开虚拟网卡模式（TUN），或者代理软件半路闪断。</strong>终端命令行默认不吃系统 HTTP 代理；而且一旦海外节点掉线或 Clash 崩溃退出，流量自动回落成本地直连（DIRECT），直接拿中国 IP 连了上去。

<strong>第三，让登着号的 Claude Code 自己去改 Clash 网络配置或连国内设备！</strong>上个月评论区至少有十五六个人栽在这：让正在运行的 Claude Code 改分流规则，结果代理重启闪断了一秒，当场用国内真实 IP 发出请求，当晚号就无了；

<a id="section-9" />

### 3.2 终极防漏方案：虚拟网卡接管 + 国内白名单 + 断网防火墙

有人问：「那我干脆把科学上网软件调成纯全局代理不就行了？」

也不是不行，不过一旦开了纯全局，电脑上用飞书、微信传文件、刷国内网页会慢得想砸电脑，用不了半天你可能忍不住关掉，哪天忘了切回来的那一秒，号就交代了。

所以最稳的办法是<strong>反过来配</strong>：拉取国内域名和国内 IP 段白名单（ [https://github.com/Loyalsoldier/clash-rules](https://github.com/Loyalsoldier/clash-rules) 的 direct 和 cncidr），先在规则最前面加一道 <strong>`GEOSITE,geolocation-!cn`</strong> 把混在白名单里的海外统计域名（如 googletagmanager 等）拦进海外出口，做到：

<strong>只有纯国内白名单流量走直连，其余非中国流量与国外 DNS 解析 100% 锁死在海外出口，并把最后的直连兜底（DIRECT）彻底焊死。</strong>

![终极防漏方案：虚拟网卡接管 + 国内白名单 + 断网防火墙：原文配图 06](./06-HW7DBucaMAAWfLj.jpg)

为什么这套「国内白名单以外全走海外」的分流逻辑是绝对稳的呢？

因为中国法律要求境内服务商的数据必须存储在境内，Anthropic 绝不可能找一家中国境内的数据服务商来收集用户遥测数据。

只要把国内白名单以外的所有流量全扔进海外出口，并干掉 DIRECT 兜底，<strong>它不管调哪家第三方接口检测，看到的永远都是你的海外 IP</strong>；而且国内网站照样秒开，一年 365 天挂着不用动。

同时，这套方案也把前面提到的两类节点接法和闪退防漏一并解决了（客户端推荐用内置 Mihomo 内核的 Clash Verge Rev 2.x：[https://github.com/clash-verge-rev/clash-verge-rev](https://github.com/clash-verge-rev/clash-verge-rev) ）：

你不需要手动去改复杂的配置文件，直接把下面这段完整的防漏配置 Prompt 整段复制发给你的 Codex（不需要装任何插件）：

<div className="claude-account-prompt">

```text title="给 Codex 的完整网络配置提示词"
帮我把这台电脑的代理配成「国内直连、其余全走海外、断了也不漏」

你直接在我这台电脑上动手。我用的是什么代理客户端你自己查（Clash Verge、Mihomo Party、Surge、sing-box 都有可能），按它的方式实现下面的要求。做不到的项别硬做，告诉我「没做」和原因。

【我要的结果】
1. 国内域名和国内 IP 直连，其余所有流量走一个叫「海外出口」的策略组。这个组是手动选择的，里面没有 DIRECT：选中的节点挂了就是断网，不会自己换节点，更不会回落到直连。
2. 开启虚拟网卡模式（TUN），并把代理客户端设为开机自启（Auto Launch），确保电脑重启后自动拉起代理和虚拟网卡，让终端里的程序（Claude Code、curl、git）和浏览器始终走同一个出口。
3. 所有 DNS 查询都进代理（fake-ip），不返回 IPv6 地址。海外域名由海外的 DNS 经海外出口解析；走直连的国内域名和节点自己的域名由国内 DNS（223.5.5.5、119.29.29.29）解析，这样国内网站拿到的是国内线路，海外节点挂了也照常能开。重载配置后同一个域名的 fake-ip 会变，系统里缓存的旧地址短暂连不上是正常的，等 claude.ai 恢复了再往下做，不用去修它。
4. 装一个断网开关：代理崩了、被退出、虚拟网卡没了的时候，系统防火墙拦住普通程序，流量出不了网卡，只有局域网能通。它要开机自动生效，被别的程序清掉会自己补回来。
5. 随时能一条命令还原到你动手之前的样子。

【规则怎么排（顺序就是优先级，从上到下）】
1. Claude 自家域名走海外出口：claude.ai、claude.com、anthropic.com、claudeusercontent.com、claudemcpclient.com。
2. 局域网和保留地址直连，包括 100.64.0.0/10。
3. B 站和微信直连。B 站视频的域名要按关键词 mirrorakam 匹配，按后缀匹配不上。
4. 海外域名分类（mihomo 里是 GEOSITE,geolocation-!cn）走海外出口。这条必须排在国内名单前面：国内名单里混着几百条海外公司的域名（googletagmanager、doubleclick 这类），不先拦走，Claude 网页调它们时就用国内 IP 出去了。
5. 国内域名名单、国内 IP 名单直连。名单用 Loyalsoldier/clash-rules 的 direct.txt 和 cncidr.txt，每天自动更新。IP 类规则不要为了匹配去本地解析域名。
6. 剩下的全部走海外出口。

出口有两种，你问我用哪种：
- A：直接用一个海外节点当出口。香港、澳门、大陆的节点不能当出口，Claude 在这些地区不提供服务。
- B：我单买了静态住宅 SOCKS5（IP、端口、账号、密码四样）。国内直连不上它，所以让它经一个高速节点连出去，这个节点叫「跳板」，香港的也行；「海外出口」里只放这个住宅代理，「跳板」组里把其他能通的节点也留着，方便我以后换。住宅代理自己的地址要走跳板，不然会绕成死循环；它的 UDP 关掉。

【做事的规矩】
- 先只读体检，再一次问完我，我同意了才动手。要问的三件事：出口选 A 还是 B；用哪个节点（把能通的真节点按延迟列给我，标出哪些只能当跳板，订阅里「剩余流量、到期时间、官网」这类信息条目不算节点）；你打算改哪些东西。
- 动手前先把客户端的配置目录完整备份到 ~/clash-guard-backup/日期时间/，并在里面写好 restore.sh：一条 sudo sh 就回到备份时的样子，断网时也能用；中间哪一步出错都继续往下还原，结尾重开客户端并确认代理端口真的通了，不通就等端口空出来再开一次。备份没做完，不改任何东西。
- 订阅文件本身不动，改动都放在客户端的全局覆写或扩展里，这样订阅更新冲不掉。
- 改客户端的配置文件前先退出它，改完再开。它运行时会把内存里的配置写回磁盘，开着改会被冲掉。退出到重开这一段按下面【别把网弄断】的规矩做。
- 要管理员权限的事，写成一个脚本，把 sudo sh 脚本路径 这条命令发给我，我自己在终端里跑、自己输密码。别问我要密码。发给我之前，不用 sudo 就能查的你先查完：脚本语法、防火墙规则语法（pfctl -n）、脚本里每个命令的路径真的存在。我不想同一条命令跑三遍。
- 断网开关必须等虚拟网卡真的起来之后再装，否则整台电脑立刻断网。它的文件放在 /Library/Application Support/clash-guard/，里面要有一个 off.sh，一条命令解除。macOS 上用 pf，规则挂在 com.apple/clash-guard 锚点下，不改 /etc/pf.conf；负责开机生效和自动补回的系统服务，Label 固定叫 local.clash-guard。这两个名字别改，我手上的急救命令按它们写。代理核心以 root 运行，所以规则只拦非 root 的程序。

【别把网弄断：你自己也靠这个代理联网】
你跟模型通信走的也是这台电脑的代理。代理一停，你就收不到下一步，活会停在半路：客户端退了没重开、断网开关挂着、系统代理指向一个没人监听的端口。我很可能不会修，断网时我也问不了任何 AI。所以：
- 改任何东西之前，先在桌面写一份「断网急救.txt」，全文也发给我，我用手机拍下来。按我这台机器的实际情况写，照抄就能敲：① 先打开代理客户端，等一分钟；② 还不通，在「终端」里跑解除断网开关（off.sh）和一键还原（restore.sh，写实际路径，多个备份时用最早那个）；③ 这两个文件还不存在时的兜底：sudo launchctl bootout system/local.clash-guard 和 sudo pfctl -a com.apple/clash-guard -F all；④ 关掉系统代理的 networksetup 命令，用我实际的网络服务名；⑤ 网通了以后回到这个对话说「网断过，先查现状再继续」，别新开对话从头来。
- 下面这些都会让代理中断：退出或重启客户端、改完配置重开、开关虚拟网卡、装卸服务模式、装断网开关、切换海外出口的节点、三个演练、还原。它们不准拆成几步由你一条条执行，中间只要有一步网是断的，你就发不出下一步。
- 每一处这样的操作，写成一个脚本一次跑完。改动先在别处准备好，脚本里再「退出客户端 → 替换配置 → 重开 → 等代理端口和 claude.ai 通」。脚本自己判断成败：结尾以普通用户身份在 2 分钟内连不上 claude.ai，就自动还原，保证脚本结束时网一定是通的。每一步都写进日志文件。
- 要 sudo 的脚本交给我在「终端」App 里跑，它不靠你活着。不要 sudo 的，用 nohup 放到后台跑，这样你这一轮就算被网络打断，它也会跑完、自己恢复。跑完以后你读日志汇报结果，不凭记忆说。
- 把海外出口切到某个节点之前，先用客户端的测速接口确认它真的通。海外出口里没有直连，选了一个死节点，就等于海外全断，你也跟着断。
- 断网开关装上以后，你每改一次配置、重启一次客户端，自己都会断一下。所以先把配置全部改完，验收第 1~6 项通过以后，再装断网开关，最后做演练。三个演练写进同一个 sudo 脚本，脚本里用 sudo -u 我的用户名 去跑 curl（普通用户身份才测得准）；每个演练结束先自动恢复，确认 claude.ai 通了再做下一个；不管中途成败，脚本结束时都回到正常状态。
- 客户端弹窗要我输密码（比如装服务模式）、或者需要我在终端跑命令时，先说清楚我要做什么、做完回你什么，再等我。
- 机器上还有别的代理程序在跑，或者 Tailscale 接管了系统 DNS（首选 DNS 是 100.100.100.100，查询会绕过代理），先告诉我，问我怎么处理。

用 Clash Verge 的话，有几个坑先知道：开启虚拟网卡模式要先装它的服务模式；设置里的「DNS 覆写」和「IPv6」两个开关会盖掉你写的 DNS 设置，都要关；刚重启时代理端口可能几十秒起不来，等一下，还不行就让核心重载一次配置；卸载服务模式后要清掉 /tmp/verge 里它留下的 sock 和 pid 文件，不然客户端再打开时核心起不来；订阅的扩展文件可能只有注释，读出来是空的，别当成字典用；客户端被强行退出时，系统代理可能还指着它的端口，还原和急救都要顺手把系统代理关掉。

【怎么算做好了（11 项实测验收）】
全部用普通用户身份测，不加 sudo，因为 root 不受断网开关限制，测不准。每条 curl 都清掉代理环境变量并加 --noproxy '*'，不然测的是代理端口，不是虚拟网卡。同时录下代理核心的连接日志，用它证明每个请求走了哪条规则、哪个出口。
1. 运行模式是规则模式，虚拟网卡开着，客户端开机自启已开启，DNS 的 IPv6 关着。
2. 规则最后一条兜底指向海外出口；指向直连的只有上面说的那几类；海外出口组里没有 DIRECT。
3. baidu.com、bilibili.com 能开，走直连；myip.ipip.net 显示的是我本地的国内 IP。
4. api.ipify.org、ipinfo.io、claude.ai、statsig.anthropic.com、httpbin.org、googletagmanager.com 全走海外出口，显示的 IP 是同一个海外地址，不是香港、澳门、大陆。
5. DNS 泄漏测试：向 DoH 请求 3 个随机子域名，拿到响应后查代理日志，这 3 个域名必须出现在代理日志里并走海外出口；再调 https://isp.ac/dns-leak-test API，确认 DNS 出口全是海外且没有中国大陆服务器。
6. 终端里直连 IP（curl 1.1.1.1）也走虚拟网卡出去，日志里能看到。
7. 装断网开关的脚本跑完是 0 错误。
8. 防火墙规则真的挂上了，开机自启服务在运行。
9. 把海外出口切到一个连不上的地址：claude.ai 和 api.ipify.org 必须失败，不能偷偷换成别的节点，更不能变成我本地的国内 IP；同时 baidu.com 照常能开。测完切回正常节点。
10. 关掉虚拟网卡：普通用户 curl 任何外网都必须被防火墙拒绝（exit 7 或 28），不可能用本地网络连出去。测完开回虚拟网卡。
11. 退出客户端，等 3 秒：普通用户 curl 任何外网同样必须被防火墙拒绝。测完重开客户端，确认 claude.ai 恢复正常。

最后按 1~11 项把实测验收结果、一键还原命令（sudo sh "<备份目录>/restore.sh"）和解除断网开关命令（sudo sh "/Library/Application Support/clash-guard/off.sh"）列给我，并确认这时客户端开着、系统代理和 DNS 设置正常，桌面上的「断网急救.txt」跟最终的路径和名字一致。
```

</div>

发给 Codex 后，它会按顺序自动帮你跑完下面三步：

<strong>第一步，先做只读体检并向你确认 3 件事：</strong>先扫描你电脑上的代理客户端和可用节点，问你选模式 A（直接出口）还是模式 B（跳板 + 静态住宅落地），你点头同意后才开始动手：

<strong>第二步，自动备份原配置、开启 TUN 虚拟网卡并锁死「海外出口」：</strong>先把原配置完整备份到 <strong>~/clash-guard-backup/</strong> 并生成一键还原脚本，再开启虚拟网卡（TUN）并把海外出口锁死在你的干净节点上（无任何 DIRECT 回落项）：

<strong>第三步，自动跑完 3 项极端断网演练与 11 项防漏实测验收：</strong>自动模拟「海外节点挂掉、虚拟网卡关闭、退出客户端」三种极端场景，实测系统防火墙能不能死死拦住外网流量，最后把 11 项验收结果列给你确认：

![终极防漏方案：虚拟网卡接管 + 国内白名单 + 断网防火墙：原文配图 07](./07-HW7DDwPbQAAtq_N.jpg)

如果以后想一键还原到配之前的样子，或者 Clash 没开时想先临时恢复上网，随时在终端跑这两条命令就行（<strong>断网时也能跑，完全不依赖 AI</strong>）：

```bash title="恢复网络的终端命令"
# 一键完整还原到配置前的状态
sudo sh ~/clash-guard-backup/备份时间/restore.sh

# 只想临时解除防火墙断网开关恢复上网
sudo sh "/Library/Application Support/clash-guard/off.sh"
```

<a id="section-10" />

## 四、注册账号：创建一个低风控概率的高权重账号

正式建号前先给已有号的朋友提个醒：<strong>如果你手头的付费老号已经在固定环境里稳定用了两三个月以上，千万别乱动原来的环境</strong>，直接跳到第六、七、八章看升级节奏、电脑清理和日常红线就行；但如果你是新开号，或者以前用普通机场随手注册的免费号现在想充钱，千万别在老底子上充，按这一章重新起一个干净新号最稳。

<a id="section-11" />

### 4.1 在 AdsPower 指纹浏览器里配出 100% 真实度环境

用 AdsPower 指纹浏览器，下载链接： [https://www.adspower.net/share/NQZ4d6](https://www.adspower.net/share/NQZ4d6) ，一方面能把每个 Claude 账号的 Cookie、缓存、时区、语言和硬件指纹彻底隔离在独立环境里，多号互不污染；

另一方面它整个环境窗口的流量都强制走你绑定的海外出口，<strong>一旦代理断开窗口直接断网，绝不会偷偷用国内真实网络去连。</strong>

装好登录之后，点击左上角蓝色的「新建环境」按钮，按下面 6 步把环境参数一步步配齐：

#### 4.1.1 第一步：配好「基础设置」与「代理信息」

<strong>名称：</strong>填「Claude 账号」（多号可标序号 Claude-1、Claude-2）。

<strong>浏览器与操作系统：</strong>浏览器选默认的「SunBrowser」（Chrome 内核）；操作系统一定要按你自己的真实电脑选（<strong>Mac 选 macOS，Windows 选 Windows</strong>），User-Agent 范围选「全部」自动匹配本机系统，千万别跨系统伪装。

<strong>代理信息（按你手头的情况二选一）：</strong>

#### 4.1.2 第二步：往下滑到「指纹配置」上半区，锁死 WebRTC、时区、地理位置与语言

<strong>WebRTC：</strong>如果上一步单独绑了海外 Socks5 代理，这里选「代理 UDP」或「禁用」均可；如果上一步选了 <strong>noproxy</strong> 走本机分流规则，这里<strong>务必选「禁用」</strong>，彻底阻断网页通过国内 STUN 节点探测本地宽带 IP。

<strong>时区、地理位置、语言：</strong>这三项全部保持开启「基于 IP」（地理位置权限选「允许」），再把下面的「界面语言」开启「基于语言」，让 AdsPower 启动时自动根据海外出口 IP 把窗口时区、经纬度和英文语言（<strong>en-US</strong>）严丝合缝对齐。

<strong>分辨率与字体：</strong>分辨率选「预定义 -&gt; 基于 User-Agent」，字体保持「默认」。

![在 AdsPower 指纹浏览器里配出 100% 真实度环境：原文配图 08](./08-HW7DF5DaIAAyRub.jpg)

#### 4.1.3 第三步（最关键！）：滑到「指纹配置」下半区，关掉画布/音频假噪音、开启真实硬件参数

<strong>很多人用了指纹浏览器还是疯狂弹 Cloudflare 验证码甚至被秒封，就是因为误把所有硬件噪音全打开了。</strong>

因为 Canvas（画布）、WebGL 图像、AudioContext（音频）这些噪音开关一旦开启，浏览器每次渲染都会往底层塞随机假噪点，在 Cloudflare 高级盾和 Anthropic 环境检测眼里，<strong>带着随机假噪点的画布特征一眼就会被识破为「指纹浏览器伪造环境」，真实度直接暴跌！</strong>

所以在这一屏里，务必按下面这套实测最稳的参数来配：

<strong>硬件噪音开关：</strong>只打开「媒体设备（噪音 Auto）」，把 Canvas、WebGL 图像、AudioContext、ClientRects、SpeechVoices 的噪音开关全部关掉（设为真实）！

<strong>硬件底层参数：下面的 WebGL 元数据、WebGPU、CPU、RAM、设备名称、MAC 地址，全部选「真实」；Do Not Track 选「默认」。</strong>

配合上面关掉假噪音，待会儿跑 BrowserScan 检测就能拿到 <strong>100% 浏览器指纹真实度</strong>。

#### 4.1.4 第四步：滑到底部「高级设置」，开启端口扫描保护并锁死固定指纹

<strong>端口扫描保护：</strong>选「启用」，防止网页通过本地端口探测你电脑上开着的其他代理软件或开发服务。

<strong>硬件加速与禁用 TLS 特性：</strong>硬件加速选「默认」，禁用 TLS 特性选「关闭」，保持原生的浏览器 TLS 握手特征；数据同步与浏览器设置均选「跟随全局设置」。

<strong>随机指纹：</strong>底部「随机指纹」开关务必保持<strong>「关闭」</strong>（灰色状态）！一旦打开每次启动都会换一套新指纹，等于每次登录都在换新电脑；关掉之后点最底下的蓝色「确定」按钮保存环境。

![在 AdsPower 指纹浏览器里配出 100% 真实度环境：原文配图 09](./09-HW7DIOhakAAKkrp.jpg)

为了方便你在新建 AdsPower 环境时逐项核对不出错，我把上面全部配置项整理成了下面这张完整对照表，照着勾选就行：

| 配置项 | 推荐设置值 | 为什么要这么设（防封原理） |
| ---- | ---- | ---- |
| 名称（基础设置） | Claude 账号（多号标序号） | 方便区分每个独立账号环境 |
| 浏览器 / 内核（基础设置） | SunBrowser（Chrome 内核） | 官方原生 Chromium 内核，兼容性最稳 |
| 操作系统（基础设置） | 按本机真实系统选 macOS 或 Windows | 严禁跨系统伪装，防止底层字体与渲染特征穿帮 |
| User-Agent（基础设置） | 范围「全部」，自动匹配本机系统 | 保持 UA 与真实操作系统一致 |
| 代理方式（代理信息） | Socks5 静态住宅代理（或 noproxy 走电脑第三章防漏出口） | 绑定独享干净静态 IP，测试通过后再启动 |
| WebRTC（指纹配置） | 代理 UDP（或 禁用） | 防止音视频协议绕过代理解析出本地真实 IP |
| 时区 / 地理位置 / 语言（指纹配置） | 全部开启 基于 IP（地理位置选「允许」） | 自动对齐出口 IP 所在国家、城市、经纬度与 en-US 语言 |
| 界面语言（指纹配置） | 开启 基于语言 | 让浏览器自身 UI 语言也与英文环境统一 |
| 分辨率 / 字体（指纹配置） | 预定义 → 基于 User-Agent / 字体 默认 | 避免屏幕分辨率与操作系统特征冲突 |
| 硬件噪音（核心关键）（指纹配置） | 仅开启「媒体设备：噪音 Auto」；Canvas / WebGL图像 / AudioContext / ClientRects / SpeechVoices 全部关闭噪音（选真实） | 关掉画布与音频随机假噪点，避免被 Cloudflare / Anthropic 识别为伪造指纹浏览器 |
| WebGL元数据 / WebGPU / CPU / RAM / 设备名 / MAC（指纹配置） | 全部选 真实 | 配合关闭假噪音，让 BrowserScan 指纹真实度达到 100% |
| Do Not Track（指纹配置） | 默认 | 保持普通用户默认状态 |
| 端口扫描保护（高级设置） | 启用 | 阻断网页扫描本机本地代理或开发端口 |
| 硬件加速 / 禁用 TLS 特性（高级设置） | 硬件加速 默认 / 禁用 TLS 特性 关闭 | 保持原生 TLS 握手与图形渲染特征 |
| 数据同步 / 浏览器设置（高级设置） | 全部选 跟随全局设置 | 自动保存账号 Cookie 与登录态 |
| 随机指纹（高级设置） | 保持「关闭」 | 锁死固定设备环境，防止每次重开窗口变成新电脑 |

#### 4.1.5 第五步：点击「启动」打开环境，先核对 AdsPower 启动检测页

点列表右侧的「启动」按钮打开环境窗口，AdsPower 会自动打开蓝白配色的环境自检页。

在这个页面重点核对三处：

<strong>顶部</strong>深蓝横幅显示的<strong>出口 IP 和国家城市</strong>（如 <strong>美国 / california / los angeles</strong>）是不是你买的那颗干净静态 IP；

<strong>中间「代理类型」</strong>是不是 <strong>Socks5 Proxy</strong>（或对应海外出口）；

<strong>底下「指纹信息」</strong>里的操作系统（<strong>Mac OS</strong> / <strong>Windows</strong>）和语言（<strong>en-US</strong>）是不是完全对齐。

#### 4.1.6 第六步：点开 BrowserScan 做 30 秒终极验身，确认「指纹真实度 100%」

在启动页中间直接点一下 <strong>BrowserScan</strong> 图标（或新开标签页访问 [https://www.browserscan.net](https://www.browserscan.net/) ），等它扫描几秒钟。

只要严格照着第三步关掉了画布和音频假噪音，你会看到底下进度条直接拉满显示绿色的<strong>「浏览器指纹真实度：100%」</strong>，并且 IP 时区、地理位置、语言全部对齐，代理服务器与机器人检测全部显示「否」，也没有任何 DNS 泄露：

![在 AdsPower 指纹浏览器里配出 100% 真实度环境：原文配图 10](./10-HW7DKvxa8AI-9lH.jpg)

看到「浏览器指纹真实度：100%」，这个满分安全屋就正式搭好了！

以后你如果要在网页端用 [https://claude.ai](https://claude.ai/) ，永远只在这个 AdsPower 环境窗口里打开，<strong>千万别随手在电脑平时的 Chrome 或 Safari 里裸登网页版。</strong>

<a id="section-12" />

### 4.2 准备海外邮箱：优先用现成的 Gmail / Outlook，没有就注册 Proton

如果你手头有自己多出来的、平时没在脏节点下乱登过的<strong>干净 Gmail 或 Outlook 邮箱</strong>，直接在这个 AdsPower 窗口里登上去注册 Claude 肯定更好，大厂邮箱的初始权重最高（但注意<strong>别今天刚注册一个新的 Gmail 转头就拿去注册 Claude</strong>，新 Gmail 连坐风控极严；也别用不知名的临时邮箱）。

如果手头没有多余的 Gmail 或 Outlook，推荐直接在这个 AdsPower 窗口里注册一个免费的 <strong>Proton 邮箱</strong>（ [https://proton.me/mail](https://proton.me/mail) ，选 Free 免费版）。

其实也不是非用这家不可，而是它对大多数没有海外手机号的朋友来说最容易免费注册，本身又是瑞士知名加密邮箱，不会像不知名小邮箱那样掉权重。

用 Proton 注册时按顺序做好三件事：

<strong>第一步，注册完先绑定一个恢复邮箱：</strong>进到 Proton 后台打开 [https://account.proton.me/u/1/mail/recovery](https://account.proton.me/u/1/mail/recovery) ，找到 <strong>Email verification</strong> 填入你常用的邮箱绑定验证，不然收不到后面 Claude 发来的注册验证信：

<strong>第二步，去日常邮箱右键复制验证链接粘回 AdsPower：</strong>绑恢复邮箱时验证信会发到你日常邮箱里，<strong>千万别在日常浏览器里直接左键点按钮！</strong>

一定要在 <strong>Verify email</strong> 按钮上点右键选「复制链接地址」，粘回 AdsPower 窗口打开完成验证：

<strong>第三步，全程固定窗口收信（自带拦截邮件跟踪器）：</strong>这个邮箱以后只在这个 AdsPower 窗口里登录收信（万一碰到 Proton 抽风限制绑定恢复邮箱，也可换用同级别的知名加密邮箱 Tuta [https://tuta.com](https://tuta.com/) ）。

而且 Anthropic 在验证邮件里放了会在打开瞬间读取 IP 的邮件跟踪器（[<strong>Sendgrid.com</strong>](https://Sendgrid.com)、[<strong>mail.anthropic.com</strong>](https://mail.anthropic.com)），Proton 会自动把它拦掉（见下图顶部提示「已屏蔽 1 个跟踪器」），配合 AdsPower 全程走代理就是双重保险：

![准备海外邮箱：优先用现成的 Gmail / Outlook，没有就注册 Proton：原文配图 11](./11-HW7DRlHawAAx6f5.jpg)

<a id="section-13" />

### 4.3 手填邮箱注册 Claude 与遇到 KYC 实名认证怎么处理

邮箱搞定后，在 AdsPower 指纹浏览器里打开 [https://claude.ai](https://claude.ai/) 准备注册。

这里有一个非常容易手滑的细节：<strong>页面最上面那两个 Continue with Google 和 Continue with Apple 快捷按钮，千万别去点！</strong>

哪怕你用的是 Gmail 老号，在一个全新的指纹浏览器和陌生海外 IP 下直接调谷歌快捷登录，也很容易当场触发谷歌自己的异地安全风控，逼你用国内手机号验明正身。

所以最稳的做法是：不管用 Gmail、Outlook 还是 Proton，<strong>统统在下面输入框里手填邮箱地址，点 Continue with email</strong>，然后去邮箱收信点黑色的 Sign in 按钮（链接 10 分钟过期）。

点完登录链接这一步，就能直接检验你前面买的 IP 干不干净：

如果点完直接弹出了手机号验证、KYC 身份验证，或者提示账号 on hold，<strong>说明你买的这个 IP 不干净，之前被人污染过了</strong>，千万别硬拿手机号去验，直接找商家换干净 IP、新开指纹窗口换邮箱重来。

<strong>只要没弹这些拦截、顺利跳回 Claude 让你勾同意条款点 Create account</strong>，就说明这个号在官方眼里是干净过关的：

接着在 Before your first chat 页面把第三个隐私开关 Help improve our AI models（允许拿你的对话训练模型）关掉点 Continue，填个名字进到 Free plan（免费版）聊天首页。

正常人不会注册完第一分钟就掏一两百美金（这完全不符合正常用户行为），所以进首页后先别急着点 Upgrade，<strong>直接在免费版里随便聊几轮</strong>：

![手填邮箱注册 Claude 与遇到 KYC 实名认证怎么处理：原文配图 12](./12-HW7DUjWbwAAxLMg.jpg)

<strong>聊完这几轮，顺带把大家常遇到的「KYC 实名认证问题」交代清楚：</strong>

如果前期注册环境或 IP 初始权重不够高，哪怕走手机应用商店内购，在升级时依然有小概率会遇到 <strong>Verify your identity</strong>（KYC 身份验证）。

万一弹出这个窗口，直接按<strong>「你有没有付过钱」</strong>分两种情况处理：

Anthropic 的 KYC 防的是虚假机器号，我群里好几位朋友升完 Max 弹 KYC 传中国护照当场就过了（注意全程必须在挂着同一个海外干净 IP 的环境里操作，<strong>千万别拿手机裸连扫二维码打开认证页</strong>）；

万一真没过，再走第九章申诉与苹果退款。

![手填邮箱注册 Claude 与遇到 KYC 实名认证怎么处理：原文配图 13](./13-HW7DWv7bMAAodoh.jpg)

<a id="section-14" />

## 五、开通订阅：没有海外银行卡如何安全完成首次订阅

<a id="section-15" />

### 5.1 为什么不建议网页绑卡，更推荐走手机应用商店内购？

先说第一个关键变化：<strong>网页端直接绑卡现在不建议碰了。</strong>我 9 月旧教程里的「新加坡卡网页绑卡」从 10 月下旬起部分卡段已经不行了；而且现在网页端绑卡支付非常容易出 KYC，一旦被封官方一分钱不退。

现在国内最稳妥的付款路子，就是<strong>走手机应用商店内购（优先苹果美区 App Store，实在只有安卓手机也能走美区 Google Play）</strong>，按你手头的设备情况分三种方案：

<strong>方案一（最省心首选）：手头有 iPhone 或 iPad → 直接走美区 App Store + 美区礼品卡。</strong>

苹果 iOS 系统的沙盒隐私权限管得很严，App 没法直接读取你手机里国内 SIM 卡的运营商国家信息（+86），所以插着国内电话卡的 iPhone 只要开好小火箭，就能用支付宝买美区礼品卡稳稳订阅，连海外银行卡都不用办。

<strong>方案二（没有苹果设备的一劳永逸解法）：花 650 元左右淘一台二手 iPhone Xs 当专用订阅机。</strong>

如果你平时主力用安卓、手头没有 iPhone 或 iPad，有个一劳永逸的办法：直接去二手平台（如转转）花 650 元左右淘一台成色普通的二手 <strong>iPhone Xs</strong> 专门用来搞海外 AI 订阅。

Claude iOS 端最低要求 iOS 18 系统，而能升 iOS 18 最便宜的机型就是 iPhone Xs，比找人代充安全划算太多：

<strong>方案三（如果还是用安卓手机，怎么安全走 Google Play 订阅？）：拔掉国内 SIM 卡 + 只用来订阅、日常绝不在安卓端使用。</strong>

为什么很多人用安卓手机订完转头就被秒封？因为安卓系统权限比苹果松，<strong>Claude 安卓端 App 一启动就会直接读取手机里的 SIM 卡所在国家信息（+86）</strong>，我之前用 Google Play 订阅就因为插着国内电话卡连着被封过号：

如果你不打算淘二手苹果、还是想用手里的安卓手机走美区 Google Play 订阅，<strong>完全可以走通，但必须严格做好下面 4 件事：</strong>

Claude 三个订阅档位的官网价与手机应用商店内购价：

| 订阅档位 | 网页官网价 | 苹果 App Store / 安卓 Google Play 内购价 | 适用阶段与防风控建议 |
| ---- | ---- | ---- | ---- |
| Pro（基础会员） | $20 / 月 | $20 / 月（无差价） | 新号首日必选！第一天只开 $20 月付 Pro，切勿点成年付 $214.99 |
| Max（5x 额度） | $100 / 月 | $125 / 月（含渠道税） | Pro 正常用满 5 次、隔一天后再升级 |
| Ultra（原 Max 20x） | $200 / 月 | $249.99 / 月 | 重度 Claude Code 主力档位，同样从 Pro 用稳隔天再升 |

虽然高阶档位走手机应用商店内购要多交一点渠道抽成，但它能换来三大实打实的好处：<strong>免去网页直刷海外卡弹 KYC 的高风险、苹果/谷歌收银台隔离绝不向 Anthropic 暴露真实账单地址、且万一被封还能走应用商店申请退回当月订阅费：</strong>

![为什么不建议网页绑卡，更推荐走手机应用商店内购？：原文配图 14](./14-HW7DaHbbUAA0Dma.jpg)

安卓 Google Play 按上面 4 条要求操作即可；下面 5.2～5.4 重点把大家用得最多、连国内双币信用卡都不用绑的「美区 App Store + 支付宝买礼品卡」全流程一步步拆解清楚。

<a id="section-16" />

### 5.2 准备免税州美区 Apple ID 与防连坐铁律

先准备一个干净、可控的美区 Apple ID（可以去 YouTube 找教程自己注册，也可以买谷歌搜索「美区苹果账号」买现成的）。

如果你打算自己注册，记住两个能帮你省掉大麻烦的细节：

<strong>第一，手机选不出「无（None）」时先在网页端注册：</strong>如果手机上付款方式怎么都选不出「无（None）」，直接用电脑的 AdsPower 指纹浏览器打开 [https://account.apple.com](https://account.apple.com/) 注册，再去手机 App Store 随便点下载一个免费软件，弹出补全账单信息时就能选 None 免绑卡过了。

<strong>第二，账单地址务必填「美国免税州」（如俄勒冈 Oregon、阿拉斯加 Alaska、特拉华 Delaware）！</strong>如果你随便填了加州或纽约地址，苹果内购时会额外加收 8%～10% 的州税，充一张 20 美元礼品卡订 20 刀的 Pro 实际要扣 21 块多，余额直接不够用！

（苹果账单地址在哪个州，跟你的代理 IP 在哪个州甚至哪个国家毫无关系，完全不用对齐。）

直接把下面这段话复制发给 AI，让它当场给你生成一套免税州账单信息：

<div className="claude-account-prompt">

```text title="账单信息提示词"
请帮我随机生成一套真实格式的美国俄勒冈州（Oregon，免税州）住宅账单地址，用于填写美区 Apple ID 付款资料，包含以下字段（英文填写，不要使用已被滥用的转运仓地址）：
1. Street Address（街道门牌号，普通住宅街道格式）
2. City（城市，如 Portland / Eugene / Salem / Beaverton）
3. State：Oregon (OR)
4. ZIP Code（与所选城市严格对应的 5 位邮编，如 97201 等）
5. Phone Number（对应俄勒冈州区号 503 或 971 的 10 位美国电话号码格式）
```

</div>

如果你是买现成的美区 Apple ID，建议买贵一点的，<strong>到手第一时间把认证手机号、密码和安全问题全改成你自己的。</strong>

另外，如果这个美区号是刚买来、安全资料还没完全改干净的，<strong>只在手机的 App Store 里登录就行，别登进系统设置的 iCloud</strong>，防备不良卖家找回锁机。

这里还有一条头号防连坐规矩：<strong>一个美区 Apple ID 只能绑定一个 Claude 账号！</strong>

如果你以前某个 Claude 号被封了，当时付款用的那个美区 Apple ID 绝对不能再拿去订新的 Claude 号。付款时要么直接报错提示已关联旧号，要么新号很快被连坐秒封，开新号必须连美区 Apple ID 一起换新！

![准备免税州美区 Apple ID 与防连坐铁律：原文配图 15](./15-HW7Dd8rbEAA3eTp.jpg)

<a id="section-17" />

### 5.3 正规渠道买美区礼品卡（支付宝 Pockyshop / SEAGM）

<strong>非常不建议别去闲鱼或淘宝买低价代充礼品卡，如果买到黑卡会直接把你的苹果号永久封死。</strong>

最省事的正规买卡渠道有两个：

<strong>渠道一：支付宝内置 Pockyshop（首选）。</strong>

1. 打开支付宝，左上角把城市切到「旧金山」，往下翻进「超值抢购 -&gt; 大牌礼卡」，拉到底点 <strong>Pockyshop</strong>：
2. 进去后地区选「美国」，买 <strong>App Store &amp; iTunes USA</strong> 或 <strong>Apple Gift Card US</strong> 都行

<strong>渠道二：SEAGM 平台（支付宝缺货时备选）。</strong>

1. 支付宝偶尔缺货时去 SEAGM（ [https://www.seagm.com](https://www.seagm.com/) ）买「iTunes 礼品卡 (美国)」或「Apple 礼品卡 (美国)」，看清选美国区（别买成土耳其区）：
2. 选好面额后直接用支付宝人民币付款，取卡密时输的是你的 SEAGM 登录密码：

![正规渠道买美区礼品卡（支付宝 Pockyshop / SEAGM）：原文配图 16](./16-HW7Df9cbMAAvF5I.jpg)

<strong>买卡小贴士：</strong>这两个正规渠道买的人多，有时候刚好 20 美元那一档会显示灰色的「售罄」。

遇到售罄不用等，直接买<strong>两张 10 美元</strong>（或一张 15 美元加一张 5 美元）的卡密充进去凑够 20 刀就行；

<a id="section-18" />

### 5.4 配稳手机小火箭并首订 20 刀 Pro（三步实操）

礼品卡买好，先别急着打开手机上的 Claude App，<strong>先把 iPhone 的小火箭（Shadowrocket）配稳：出口跟电脑是同一个，分流逻辑也跟电脑是同一套。</strong>

先把你第二章准备的那个干净出口（跟电脑 AdsPower 完全一致的静态 Socks5，或同一个自建 VPS 节点）加进小火箭里选中；如果静态 IP 在手机上直连卡顿，小火箭里同样可以把平时的机场节点设成前置跳板（代理链），落地走那颗静态 IP。

接着务必把小火箭里的默认分流规则换掉。

<strong>之前有 20 多个读者问我说明明开了小火箭还是被封，就是因为小火箭默认规则只管科学上网，同样会漏掉名单外的第三方遥测域名，瞬间暴露国内移动或联通 IP。</strong>

所以手机也照第三章那套反着配：<strong>国内走国内，剩下的必须走国外。</strong>

直接把下面这段话发给 Codex：

<div className="claude-account-prompt">

```text title="给 Codex 的 Shadowrocket 配置提示词"
帮我写一份 iPhone 小火箭（Shadowrocket）的配置文件，逻辑就一句话：国内走国内，剩下的必须走国外。

1. 国内域名和国内 IP 直连，名单用 https://github.com/Loyalsoldier/surge-rules 的 direct.txt 和 cncidr.txt。
2. Claude 自家域名、还有 proxy.txt 这份海外域名名单，排在国内名单前面，走代理。
3. 其余所有流量都走代理，兜底写 FINAL,PROXY。除了国内名单和局域网，整份配置不能再出现别的 DIRECT。
4. IP 类规则都加 no-resolve，IPv6 关掉。
5. 节点我自己在小火箭里加，配置里不用写节点。
6. 写完告诉我怎么导进小火箭，再告诉我怎么自己验三件事：百度是不是直连、 https://ipinfo.io 显示的是不是我的出口、把节点停掉之后 https://claude.ai 是不是直接打不开。
```

</div>

Codex 会给你一个配置文件和导入办法。导进小火箭、点「使用配置」之后，按下面三步走完首次订阅：

#### 5.4.1 第一步：开小火箭验一下手机出口 IP

首页的「全局路由」保持默认的「配置」别动，打开连接开关。

连上之后先验两下：手机浏览器打开百度，秒开说明国内直连没问题；再打开 [https://ipinfo.io](https://ipinfo.io/) 看一眼，确认显示的 IP 跟你在电脑 AdsPower 指纹浏览器里注册时是同一个出口：

#### 5.4.2 第二步：下载 Claude App 并用 6 位验证码登录

确认手机 IP 没问题后，在 iPhone 的 App Store 退出国内号，登录美区 Apple ID 下载 Claude App，填邮箱点登录。

这时候<strong>回到电脑的 AdsPower 指纹浏览器去收登录邮件</strong>，点邮件里黑色的 Sign in 按钮，网页上会跳出一个 6 位数的验证码，填回手机就登上了。

<strong>千万注意：验证码下面那行小字 Sign in here instead 绝对不要点！</strong>一点就变成在电脑上登录了，手机那边就登不上了：

#### 5.4.3 第三步：先充 20 刀礼品卡，首订月付 Pro

记住苹果路线最关键的防风控规矩：<strong>新号到手当天，千万别直接充一两百刀礼品卡马上订 Max 或 Ultra！</strong>

苹果自己的风控在这件事上比 Claude 还狠，新苹果号大额充值紧跟着大额内购，十有八九当场触发苹果风控弹窗拦截。

所以今天先在 App Store 右上角头像「兑换充值卡或代码」里充一张 20 美元的礼品卡，打开 Claude App 聊几句，再点进订阅页订月付 20 美元的 Pro。

<strong>点订阅时一定看清：选下图左边 20 美元一个月的 Monthly，千万别手滑点成右边画了红叉的年付 Pro！</strong>（App Store 会直接扣款 214.99 美元，好几个人想开顶配结果一激动点成了年付 Pro，额度还是最基础的）：

订完进 Settings -&gt; Billing 看到显示 Pro plan，今天这一步就稳稳收工。万一你在这步付 20 美金时就弹出苹果「无法完成购买」的风控提示，也不用慌，直接往下翻看后面 <strong>6.2 节</strong>的两套解封方案就行。

<a id="section-19" />

## 六、升级顶配：解开 72 小时风控顺利升级 Max / Ultra

<a id="section-20" />

### 6.1 什么时候从 Pro 升顶配？怎么避开扣款未到账卡单？

什么时候从 Pro 升上 125 刀的 Max 或 250 刀的 Ultra？<strong>把 Pro 正经用个五次左右，隔上一天再去升</strong>，既符合正常用户的使用节奏，也能避开苹果那边短时间连续充值的风控。

升级前先把对应金额的礼品卡充进 App Store 余额（升 Max 备够 125 刀，升 Ultra 备够 250 刀）。

注意苹果内购升级是<strong>立即生效并先全额扣款</strong>（扣掉 125 或 249.99 刀），然后把你 Pro 没用完的天数按比例退回苹果余额，不是只补差价，所以余额里必须备足全款。

余额充够后，去 App Store 的「管理订阅 -&gt; 查看所有方案」里点升级，看清选月付 125 美元的 Max 或 249.99 美元的 Ultra，同样别点成年付的 214.99 美元。

![什么时候从 Pro 升顶配？怎么避开扣款未到账卡单？：原文配图 17](./17-HW7DjEDaoAIS34r.jpg)

<strong>常见小状况：苹果弹窗提示扣款成功，但回到 Claude App 一看怎么还是 Pro？</strong>

遇到这个完全不用慌，直接把手机上的 Claude App 删掉，确认 App Store 登的是付款那个美区 ID，<strong>重新下载回来点一下「恢复购买（Restore Purchase）」</strong>，立马就同步成 Max / Ultra 了。

注意无论是点升级还是点恢复购买，手机上的小火箭都必须稳稳连着，不然苹果扣完款回调给 Claude 服务器的那一下断了，就容易出现扣了钱没到账的卡单。

<a id="section-21" />

### 6.2 遇到「无法完成购买」风控拦截怎么办

在点升级的时候（甚至有些人第一天刚买 20 刀 Pro 的时候），很多人会遇到苹果弹出的「无法完成购买（Unable to Purchase）」风控拦截。

遇到这个弹窗，先记住第一条规矩：<strong>绝对不要在 App 里一遍遍狂点购买，越点锁得越死！</strong>

现在有两套办法可以解开，你看自己手头美区苹果号的情况来选：

#### 6.2.1 方案一：手机系统 iCloud 切美区号直接提交审核（限自用可控号）

很多人不知道：你点风控弹窗上的「继续」交上去的审核，苹果认的是这台手机<strong>系统设置里登着的 iCloud 账号</strong>，不是 App Store 里登的那个美区号。

如果手机 iCloud 登的是你日常的国内号，点了「继续」交上去审核的<strong>其实是你的日常号</strong>，等多久都解不开。

所以走这条路只需按顺序做完三步：

<strong>第一步，把手机系统设置里的 iCloud 切成这个美区号：</strong>打开手机系统「设置」，点最顶部的日常账号退出登录，<strong>换成这个美区 Apple ID 登进手机系统的 iCloud</strong>：

<strong>第二步，回 App 点购买并在弹窗上点「继续」→「开始」：</strong>登好 iCloud 后回 Claude App 重新点升级购买，等风控弹窗出来后，依次点「继续」→「开始」进入申诉页：

![遇到「无法完成购买」风控拦截怎么办：原文配图 18](./18-HW7DlHkbkAAGmTl.jpg)

<strong>第三步，粘贴英文申诉说明提交：</strong>在输入框里直接把下面这段英文复制填进去提交就行：

<div className="claude-account-prompt">

```text title="提交给苹果的英文申诉说明"
I tried to purchase Claude membership but got restricted by system risk control. This is my personal long-term used account, all operations and payments are made by myself, no account sharing, fraud or abuse. I believe this may be an automated error.
```

</div>

因为这时候系统认到的是登着本机 <strong>iCloud</strong>、绑了真实安全手机的号主本人在申请，解除风控反而比直接找网页客服更好过。

但我必须把风险说清楚！！！ 敢往 <strong>iCloud</strong> 里登，前提是这个美区账号是你自己一手注册、或者所有安全资料（绑定手机号、安全问题、邮箱）已经 100% 改成你自己的，完全干净可控！如果是刚买来、底子不清楚的号，<strong>千万别往系统 iCloud 里登</strong>，以免遇到锁机风险。

#### 6.2.2 方案二：在 AdsPower 找苹果网页在线客服人工解封

如果你不想在手机 iCloud 登美区号，那就走最稳妥的电脑网页客服路线（注意此时手机弹窗上的「继续」千万别点，否则审核的是你手机日常号的 iCloud）。

回到电脑的 AdsPower 指纹浏览器，打开苹果官方在线支持 [https://getsupport.apple.com](https://getsupport.apple.com/) （看英文费劲可装「沉浸式翻译」插件或用微信截图翻译）：

1. 依次点 <strong>App Store -&gt; 左上角 Subscriptions &amp; Purchases（别点成右边的礼品卡） -&gt; Unable to purchase -&gt; 左下角 Get more help -&gt; Live Chat</strong> 进入在线客服文字聊天。
2. 打开 [https://account.apple.com](https://account.apple.com/) 登录你的美区 Apple ID，<strong>滑到最底下点 Support PIN 生成一个临时验证码发给客服。</strong>

![遇到「无法完成购买」风控拦截怎么办：原文配图 19](./19-HW7DpIEacAARfxs.png)

我把电脑网页端找苹果在线客服的操作路径、第一句破冰话术，以及最后最关键的一句「逼单确认话术」整合成了下面这个复制框，连上客服直接复制发送就行：

<div className="claude-account-prompt">

```text title="苹果在线客服沟通步骤与话术"
【电脑网页找苹果在线客服破 72 小时风控：路径 + 两步沟通英文话术】

第一步（路径）：
1. 在AdsPower 指纹浏览器打开 https://getsupport.apple.com
2. 依次点击：App Store → Subscriptions & Purchases（左上角，别点右边礼品卡）→ Unable to purchase → 左下角 Get more help → Live Chat
3. 另开标签页打开 https://account.apple.com 登录美区 Apple ID，滑到最底部点 Support PIN 生成临时验证码备用。

第二步（接通人工客服后，直接复制发送第一段破冰话术）：
Hi! I've been a loyal Apple user for many years and always watch every Apple Event live. I just topped up my Apple Gift Card balance to subscribe to the Claude app on my iPhone, but it keeps popping up "Unable to Purchase". This is my personal Apple ID for my own daily work. Could you please help me lift this purchase restriction on my account? My Support PIN is: [填你生成的PIN码]

第三步（当客服回复已提交审查、让你等 72 小时后，先别关窗口，复制追问这一句逼他给肯定答复）：
Thank you so much for your help! Just to confirm: so I understand that after waiting 72 hours (without trying to click purchase in between), I will definitely be able to complete this subscription purchase, right?
```

</div>

<strong>逼客服给你一个肯定答复，多磨这一下成功率会高很多。</strong>

万一极少数情况下，在线客服死活不给你解、非要你打电话，也有两个应急办法：一是打苹果中国客服电话，客气地请他帮你转接有权限处理且能说普通话的苹果客服来处理；实在不行只能英语沟通的，那就用豆包或 GPT 的实时语音帮你做中英同传沟通。

客服让你等 72 小时之后，<strong>老老实实等够时间（这三天里一下都别去点购买）</strong>。

我得实话实说，等完 72 小时也不是 100% 一次就能过，我自己就遇到过连着等了四次才买上的情况；如果 72 小时到了点一下还是不行，千万别连着狂点，再找客服磨一次就行。

<a id="section-22" />

### 6.3 升上顶配后的两个习惯

<strong>习惯一：付完钱后，手机上的 Claude App 平时就别再打开了。</strong>

平时主力在电脑上用 Claude Code 干活，少一个端登录，就直接少掉「手机忘开小火箭漏出国内 IP」这个最大的风险源。

<strong>习惯二：下个月续费前，务必提前 5 到 10 天把礼品卡余额充够。</strong>

苹果是自动续费的，千万别等订阅到期扣款失败断掉了再去重新点订阅，断订重开极易触发二次风控，让它在后台静默扣完最稳。

<a id="section-23" />

## 七、清理电脑：封过号的电脑怎么避免新号连坐

<a id="section-24" />

### 7.1 为什么换了新号还会被连坐？

账号和订阅都搞定了，<strong>在打开本机终端接上 Claude Code 干活之前，如果这台电脑以前登过其他 Claude 账号（尤其是之前封过号），一定一定要先把本机的旧残留清干净。</strong>

评论区经常有人问：「我这台电脑之前封过号，Anthropic 会不会记住了我的硬件指纹？要不要换电脑？」

今年早些时候我看过 Claude Code 的相关代码实现，直接说结论：<strong>它根本不读你的主板序列号，也不读网卡 MAC 地址。</strong>

它所谓的「设备 ID」，只是第一次启动时在本机配置文件里随机生成的一串字符，外加留在本地目录和钥匙串里的登录残留。

每次你用 Claude Code 发消息，请求里主要就带三个身份信号上去：<strong>账号 ID、本机随机生成的设备 ID、以及当前的会话 ID（Session ID）</strong>，服务端就是把这三个信号组合起来做关联分析的。

看懂这个机制，你就明白为什么好多人换了新号还是被秒封了。

至于大家常问的「桌面客户端和 VS Code 插件能不能用？」，只要把本机残留清干净、加上前面第三章已经配好的虚拟网卡防漏，<strong>桌面客户端、VS Code 插件和 CLI 命令行的安全性完全一样</strong>，习惯用哪个就用哪个。

![为什么换了新号还会被连坐？：原文配图 20](./20-HW7DtIrbcAASIY4.jpg)

<a id="section-25" />

### 7.2 用 Claude-cleanup 全自动清理与改时区

我把整套电脑清理流程写成了一个开源 Skill（ [https://github.com/suyuan2022/suyuan-skill/tree/main/claude-cleanup](https://github.com/suyuan2022/suyuan-skill/tree/main/claude-cleanup) ）：

把下面这段话复制发给你的 Agent ：

<div className="claude-account-prompt">

```text title="给 Agent 的电脑清理提示词"
请读取 https://github.com/suyuan2022/suyuan-skill/blob/main/claude-cleanup/SKILL.md ，严格按里面的步骤帮我清理这台电脑的 Claude 环境：
1. 先做只读审计，列出将要处理的目录与文件，并把 ~/.claude 和 ~/.claude.json 完整备份到带时间戳的备份目录。
2. 帮我把系统时区改为台北（Asia/Taipei）或新加坡（Asia/Singapore）；如果我是 Windows 系统，请提醒并协助我关掉系统设置里的「自动设置时区」。
3. 重置并轮换本机的 Claude 设备 ID，清理旧账号登录态、钥匙串残留和可再生缓存，但完整保留我的历史会话记录（.jsonl）、CLAUDE.md、Skills 和 Hooks。
4. 顺带帮我检查开局上下文是否有冗余占用。
5. 准备好后先列出操作清单，等我输入 CONFIRM 再正式执行。
```

</div>

它会自动帮你把三件事办妥：

<strong>第一件事：把电脑系统时区改成台北（Asia/Taipei）或新加坡（Asia/Singapore）。</strong>

这两个时区跟北京时间一样都是 UTC+8，电脑显示时间一分不变，但程序读到的系统时区不再是中国大陆（跟第四章 AdsPower 选美国时区完全不冲突；

<strong>注意 Windows 电脑改完后，一定要去系统设置里把「自动设置时区」关掉</strong>，防止一小时后自动切回北京时区）：

<strong>第二件事：安全清理本机残留并重置本地设备 ID。</strong>

动手前先把 ~/.claude 和 ~/.claude.json 完整备份，你的会话记录、Skills、Hooks、设置全在保护名单里不动；可再生的缓存日志自动清，轮换本地设备 ID、退出 CLI 登录、重置桌面端只挪进带时间戳的废纸篓目录，<strong>最后列出完整清单，等你在终端亲手输入 CONFIRM 才开始动：</strong>

![用 Claude-cleanup 全自动清理与改时区：原文配图 21](./21-HW7DvlMaoAAD9jL.jpg)

做清理这一步，务必用 Codex 或未登录的普通终端去跑，<strong>绝对不要让正在登录运行的 Claude Code 清理它自己！</strong>

因为正在运行的 Claude Code 内存里还握着旧账号凭证，让它清自己，它在进程退出时会把内存里的旧状态重新写回配置文件（等于白清），半路还会带着新旧混杂的身份信号往服务端发请求触发异常关联。

<a id="section-26" />

## 八、日常使用：长期高强度跑 Claude Code 不翻车

完成了以上所有步骤，现在你有了一个 Pro 账号、一台清理过设备 ID/配置好网络的电脑。

现在你就可以把 Claude Code 接上敞开跑 Fable 5.2 和 Opus 5.5 了。

如果你电脑上还没装命令行版，跟 Codex 说一句「帮我安装 Claude Code 命令行版」，它自己就会装好。

如果你平时喜欢用 Claude 桌面客户端，记得去系统设置里把它的「开机自启动」关掉，同时关掉 macOS 重启时自动恢复窗口的勾，<strong>防止电脑重启时 Clash 的虚拟网卡模式还没连上，桌面端就抢先直连启动把国内 IP 漏出去。</strong>

<a id="section-27" />

### 8.2 问题一：单机多号怎么安全切换与查额度？

现在 Fable 5.2 额度消耗快，而且有些人为了求稳不敢直接冲百刀以上的高阶订阅，干脆手里开两三个 20 刀的 Pro 号轮换着用。

<strong>千万别自己去搭什么反代号池！</strong>在同一台电脑上切多个号，最安全、官方原生支持的做法就是<strong>改用 `claude setup-token` 拿长效 Token 来切换登录。</strong>

#### 8.2.1 第一步：在各账号对应的 AdsPower 窗口领出 setup-token

<strong>1. 在终端运行命令获取授权链接：</strong>打开终端运行 <strong>`claude setup-token`</strong>，终端会弹出一串专属的网页授权链接：

<strong>2. 复制到对应账号的 AdsPower 窗口点授权：</strong>把这串授权链接复制到对应那个 Claude 账号的 AdsPower 环境窗口里打开，点击 <strong>Authorize</strong> 授权：

<strong>3. 把授权码粘回终端领出长效 Token：</strong>把网页上显示的授权码复制粘回终端，终端就会生成一串以 <strong>sk-ant-oat01-</strong> 开头的长效 Token（有效期一年）。

你手头有几个号，就分别去各自对应的 AdsPower 环境窗口里领出几串 <strong>sk-ant-oat01-</strong> 存好：

![问题一：单机多号怎么安全切换与查额度？：原文配图 22](./22-HW7D7YbakAAXIi_.jpg)

#### 8.2.2 第二步：把 Token 写进 `~/.claude/settings.json` 并用 CC Switch 切换

这里有一个我自己踩出来的关键细节：因为 setup-token 只有调模型的纯推理权限，没有读取账号资料的权限，如果你只填一个 Token，在终端里切 1m 长上下文模型时，客户端会因为读不到你的订阅档位，直接本地拦截报错 Opus with 1M context is not available for your account。

所以在 `~/.claude/settings.json` 的 env 里填 Token 时，<strong>记得顺手把订阅档位的两行标识也一起补上</strong>（如果你是 Pro 号就把 max 改成 pro）：

```json title="settings.json 配置示例"
{
  "_ACCOUNT_1": "sk-ant-oat01-第一个号的Token...",
  "_ACCOUNT_2": "sk-ant-oat01-第二个号的Token...",
  "env": {
    "CLAUDE_CODE_OAUTH_TOKEN": "sk-ant-oat01-当前生效的Token...",
    "CLAUDE_CODE_SUBSCRIPTION_TYPE": "max",
    "CLAUDE_CODE_RATE_LIMIT_TIER": "default_claude_max_20x"
  }
}
```

嫌麻烦的话，直接把下面这段话连同你的 Token 发给 Codex，让它帮你安全写好：

<div className="claude-account-prompt">

```text title="给 Codex 的账号切换配置提示词"
请帮我修改 ~/.claude/settings.json（修改前先备份原文件，保留我原有的其他配置项）：
1. 在 JSON 最外层（注意必须在 env 对象外面，防止被导出为子进程环境变量）添加我的多个账号 Token 备忘字段："_ACCOUNT_1"、"_ACCOUNT_2"。
2. 在 "env" 对象内写入当前生效的 "CLAUDE_CODE_OAUTH_TOKEN"（设为第 1 个号的 Token），并补齐订阅档位标识：
   - 如果我告诉你当前号是 Max 或 Ultra：写入 "CLAUDE_CODE_SUBSCRIPTION_TYPE": "max" 和 "CLAUDE_CODE_RATE_LIMIT_TIER": "default_claude_max_20x"（解决 1M 长上下文报错问题）。
   - 如果我告诉你当前号是 Pro：写入 "CLAUDE_CODE_SUBSCRIPTION_TYPE": "pro"。
3. 写完后校验 JSON 语法是否正确，并提醒我重开终端窗口生效。
```

</div>

平时一个号额度用完了，怎么切另一个号最省事？看你习惯选一种就行，两种都是纯直连官方，不叫反代：

<strong>办法一：直接改 `settings.json`（最原生）。</strong>像上面那样把备用 Token 放在最外层 <strong>`_ACCOUNT_1`</strong>、<strong>`_ACCOUNT_2`</strong> 当备忘（<strong>切记放在 env 外面，防止备用号被导出成子进程环境变量</strong>），平时哪个号额度跑满了，直接把它的 <strong>sk-ant-oat01-</strong> 复制替换到 <strong>`CLAUDE_CODE_OAUTH_TOKEN`</strong> 上就行。

<strong>办法二：用开源可视化工具 CC Switch 点一下切（最省事）。</strong>如果你觉得手动复制粘贴麻烦，可以装一个 CC Switch（ [https://github.com/farion1231/cc-switch](https://github.com/farion1231/cc-switch) ）：

在里面建几个 Claude Official 官方配置档，每个档填不同账号的 setup-token，哪个号用完了点一下旁边的「启用」，本质上就是帮你改写本地的 `settings.json`，同样是纯直连官方、不改任何请求：

切号时只注意两个小细节：

<strong>细节一：改完配置必须重开终端。</strong>已经开着的旧会话只在启动那一刻读一次配置，改完后必须关掉当前终端、重开一个 Claude Code 会话才会走新 Token。

<strong>细节二：`/status` 里显示的老邮箱不用管。</strong>切完后敲 `/status` 显示的可能还是之前缓存的老邮箱，不用理会，实际发请求已经走新 Token 了。

但千万记住：<strong>绝对不要用 CPA（CLIProxyAPI）或者 EasyCLIProxyAPI 这类工具来切号！</strong>

我扒过它的源码，它本质上是在你本地起了一个反代服务，把请求拦截下来重新伪造请求头、补签名和模仿 TLS 握手，只要客户端一升级、伪装特征对不上，很可能触发风控封号。

#### 8.2.3 第三步：在 AdsPower 网页端秒查实时额度与免费重置

因为 setup-token 只有调模型的推理权限，没有读取账号信息的权限（`user:profile`），所以用它登录时，不管你在终端里敲 `/usage`，还是去装市面上那些调官方接口的菜单栏额度小工具（如 claude-meter、Quotum 或 CC Switch 自带查额度），全都会报错 403 查不到。

<strong>最稳、最准的查额度办法就在手边：</strong>因为 setup-token 和网页端实时共用同一个账号的额度池，而你那几个号的 AdsPower 环境窗口平时本来就一直挂着登录状态，想看哪个号还剩多少额度，<strong>直接切到对应的 AdsPower 窗口看一眼 </strong>[<strong>https://claude.ai/settings`/usage`</strong>](https://claude.ai/settings/usage)<strong> 就行</strong>，一秒看清，还不会发任何多余的探测请求。

![问题一：单机多号怎么安全切换与查额度？：原文配图 23](./23-HW7D_HkaQAAsIvB.jpg)

<a id="section-28" />

### 8.3 问题二：MacBook + Mac mini + 手机多台设备，能不能同时登同一个号？

如果你平时只在电脑上写代码，按第六章说的手机付完钱就别再打开了，直接少一个风险源；但如果你像我一样，MacBook、Mac mini 和出门用手机都是刚需，完全可以多设备共用，核心前提只有一个：

<strong>所有登录同一个账号的设备，必须走同一个海外出口 IP、守同一套防漏逻辑！</strong>

如果你笔记本走美国加州 IP，家里的 Mac mini 走新加坡或者直连，两台电脑同时在线，号很快就会嘎（我之前有个 ChatGPT Pro 号就是这么没的）。

把几台电脑的 Clash 都按第三章配好、指向同一个干净出口，手机每次点开前确认小火箭开着、连的是同一个出口，就完全没问题。

<a id="section-29" />

### 8.4 问题三：个人订阅号能不能接第三方工具或共享给团队？

这里把我亲自踩出来的真金白银教训送给你：

<strong>千万别把自己的个人订阅号放进 sub2api 这类反代池转成 API，也千万别接进飞书群给整个公司团队多个人高并发共用！</strong>

10 月初的时候我其实还不信邪，自己专门魔改了一套 sub2api，把请求头和格式伪装得跟原版 Claude Code 一模一样。

当时放了个 Pro 号上去测了一周居然没事，我还兴冲冲发帖说自建中转站成了；结果等我把那个号一升上顶配，哪怕只是几个人小范围用，没过两天直接就被 Anthropic 封死了，连绑定的那个美区 Apple ID 都一起折了进去。

![问题三：个人订阅号能不能接第三方工具或共享给团队？：原文配图 24](./24-HW7EBgnbIAA80_b.png)

为什么把请求格式伪装得一模一样还是必死？

<strong>因为 Anthropic 抓反代根本不只看你的请求头，它后台有一套极其敏锐的「行为分类器」：</strong>一个正常人类程序员写代码是有思考停顿、上下文是连贯围绕一个项目的；

一旦你把号放进反代池或者接进飞书群给多个人同时调，几个完全不相干的项目上下文在同一秒高并发打过去，在分类器眼里这就是铁板钉钉的「异常并发与机器蒸馏」，露头就秒。

<strong>那什么情况可以接？</strong>如果只是在你自己的电脑或虚拟机里，通过修改 system prompt 把 Claude 订阅<strong>接进你自己单人用的个人助理 Agent（比如 Hermes、OpenMausBot），一人一机正常对话频次</strong>，我已经稳定跑了一个多月，完全没问题。

<a id="section-30" />

### 8.5 问题四：Fable 5.2 时代怎么防「反蒸馏分类器」与逆向红线误杀？

有七八个严格按教程配好环境的读者还是被封了，复盘下来全是因为触发了 Anthropic 最近收得很紧的「反蒸馏行为分类器」。

比如有人看到额度快重置了，写了个自动脚本在重置前卡点猛刷 Fable；还有人一口气把 100 多本书塞进上下文，让它连续高强度跑一两个小时洗数据。

正常写代码、干活你怎么高强度用都没事，<strong>但千万别搞这种像「机器批量扒数据或蒸馏模型」的极端突刺行为</strong>，求稳的话单个号额度跑到 95% 左右就可以切小号了。

另外再给写代码的朋友提个醒：<strong>平时千万别拿自己的主力 Claude 号去跑「逆向工程（Reverse Engineering）」、脱壳破解或者跑 REA 这类安全渗透测试！</strong>

哪怕你只是逆向自己公司产品的固件找 bug，在 Anthropic 眼里也属于高危安全红线，上个月已经有好几个用了两三年的老号因为跑逆向分析被当场永封，这种触发安全红线的封号，连申诉都救不回来。

<a id="section-31" />

## 九、申诉退款：被封后成功解封退款的实操方案

虽然希望你用不上这部分的内容，但万一哪天不小心操作失误（比如手机忘开魔法网络裸连点了一下），号还是被封了，怎么把号救回来、或者把钱退回来？

记住，这两步的顺序不要搞反了：<strong>必须先去 Anthropic 申诉，彻底救不回来了，最后再去苹果/谷歌退钱！</strong>

![九、申诉退款：被封后成功解封退款的实操方案：原文配图 25](./25-HW7EESSaQAAp85k.jpg)

<a id="section-32" />

### 9.1 第一步：在原 AdsPower 环境里向 Anthropic 官方写申诉信

<strong>好多人以为封号申诉几乎不可能成功，其实关键看你是因为什么被封的：</strong>

我之前那个搞 sub2api 反代被抓现行的号去申诉确实没过；<strong>但我 10 月份另一个刚订完 Pro 被风控误杀的号，抱着死马当活马医的心态去申诉，结果第二天官方直接发邮件 Your account has been reinstated 给解封了。</strong>

这也从侧面证明，只要你按咱们这套流程配好环境，官方后台看你的环境记录是真把你当正常海外用户的：

写英文申诉信时核心就抓准两点：<strong>一是说明自己一直是正常写代码和处理日常工作</strong>，没有任何违规或逆向蒸馏行为；<strong>二是重点写自己原本是 OpenAI Codex 的长期付费用户</strong>，专门为了刚发布的 Fable 5.2 和 Opus 付费转过来，结果刚付完钱正常用着就被误封了，实在太冤枉、太寒心了（这招最管用，下面模板里已经帮你写好了，别人小册里不会教这个）。

实操申诉时注意四个细节：

<strong>第一，必须在注册那个号的 AdsPower 环境窗口里操作：</strong>点申诉链接（封号提示页或邮件里的 Appeal 表单）和发邮件，都要让官方后台看到你申诉时的 IP 依然是那个稳定的海外 IP，千万别用国内网络裸连去填表。

<strong>第二，问题分类选「其他（Other）」：</strong>表单里如果让你选问题分类，直接选「其他（Other）」或者账号申诉就行。

<strong>第三，删掉 AI 公文套话，带点真实用户的委屈：</strong>让 AI 写完英文申诉信后，把里面太工整、太像公文的套话删掉两句，改得口语化一点（评论区有位读者就是把 ChatGPT 写的长文删掉了 AI 味，只留了几句大实话，第二天就解封了）。

<strong>第四，提交后等 24 到 48 小时看邮件回音：</strong>如果收到 Your account has been reinstated 就是满血复活；如果收到维持原判的拒信，或者过了三四天石沉大海、连申诉表单入口都没了，咱们就直接走第二步找苹果退钱。

我把去除了 AI 公文味、已经帮好几位读者申诉成功的英文模板放在下面，你在AdsPower 指纹浏览器里填申诉表时，把括号里的细节改成自己的情况再微调两句就能直接用：

<div className="claude-account-prompt">

```text title="向 Anthropic 申诉的英文模板"
【向 Anthropic 官方申诉解封英文模板（在对应账号的AdsPower 环境窗口内提交）】

Hi Anthropic Support Team,

My Claude account ([填入你的注册邮箱]) was suddenly disabled today while I was working on my daily coding and writing tasks.

I used to be a long-term paying subscriber of OpenAI Codex, and I specifically switched to Claude and paid for the [Pro / Max / Ultra] plan via the iOS App Store because I was blown away by Opus 5.5, Fable 5.2, and Claude Code. 

This account is strictly used by myself for regular software development and personal workflows. I have never shared my account, never used any third-party reverse proxy or API pooling, and never engaged in data scraping, model distillation, or any activity that violates your Terms of Service. 

It is really heartbreaking to get locked out right after paying for my subscription and moving my daily workflow over to Claude. Could a human reviewer please take a look at my account logs and help reinstate my account? Thank you so much for your time!
```

</div>

<a id="section-33" />

### 9.2 第二步：申诉无望后，找苹果申请退回当月订阅费

为什么要等申诉明确被拒、确定救不回来了，再去苹果申请退款？

因为一旦你向苹果发起退款：第一，Claude 那边哪怕原本能解封也会彻底锁死；第二，向苹果退大额订阅费，有很大概率会被苹果顺手把这个美区 Apple ID 也封掉（而且苹果一般只有新号第一次申请通过率较高，三个月内很难退第二次）。

如果等了几天 Anthropic 明确拒了申诉，咱们走苹果内购的优势就体现出来了（网页绑卡被封现在是一分不退的）：

#### 9.2.1 第一阶段：先在网页端自助申请退款（reportaproblem.apple.com）

苹果美区服务条款里虽然写着「所有交易均为最终交易」，但专门留了自助退款入口。<strong>虽然苹果审核没法保证 100% 必退，但全新美区 Apple ID 第一次申请退款，机器审核通过率其实很高，有很大概率能直接把当月的 20 刀、125 刀或 250 刀订阅费原路退回礼品卡余额。</strong>

具体按下面四步走（对应下图红圈 ①～④）：

<strong>第一步，打开苹果问题报告页并登录：</strong>在 AdsPower 指纹浏览器里打开苹果官方退款页面 [https://reportaproblem.apple.com](https://reportaproblem.apple.com/) ，登录你买订阅用的那个美区 Apple ID。

<strong>第二步，选申请退款与理由：</strong>点击第一个下拉框 I'd like to... 选择 <strong>Request a refund（申请退款）</strong>；接着在第二个下拉框 Tell us more... 里选择 <strong>I didn't mean to buy this</strong>（不小心误购）或 App didn't work as expected（应用无法正常使用），然后点右侧蓝色的 <strong>Next</strong>。

<strong>第三步，勾选当月刚扣款的 Claude 订阅提交：</strong>在下面的订单列表里勾上当月刚扣款的 Claude 订阅（20 / 125 / 249.99 美元），点击提交。提交后等 24 到 48 小时看审核结果，通过后钱会自动退回你的苹果礼品卡余额。

#### 9.2.2 第二阶段：若网页机器审核被拒，找苹果人工客服二次复议

万一你在 [https://reportaproblem.apple.com](https://reportaproblem.apple.com/) 网页上提交后被系统机器自动审核拒了（显示 Not eligible for a refund），也别轻易放弃！

直接照着第六章找苹果在线客服的路子，去 [https://getsupport.apple.com](https://getsupport.apple.com/) 找人工客服聊，跟人工客服说明软件刚付完大额订阅费就被锁死、完全无法使用，请他人工帮你升级处理退款（Escalate for a manual refund），又能多救回来一次机会：

<strong>第一步，进入苹果人工在线客服（对应下图红圈 ①～⑤）：</strong>在 AdsPower 指纹浏览器里打开 [https://getsupport.apple.com](https://getsupport.apple.com/) ，依次点击 <strong>① App Store -&gt; ② Subscriptions &amp; Purchases（左上角，别点右边礼品卡） -&gt; ③ 右侧选择 Request a refund（或 Check refund status） -&gt; ④ 滑到底部点左下角 Get more help -&gt; ⑤ 点击 Live Chat</strong> 进入在线人工文字聊天。

<strong>第二步，生成 Support PIN 临时验证码：</strong>另开一个标签页打开 [https://account.apple.com](https://account.apple.com/) 登录你的美区 Apple ID，滑到页面最底部点 <strong>Support PIN</strong> 生成一个临时验证码备用。

<strong>第三步，发送英文复议话术请客服人工升级处理：</strong>接通人工客服后，把下面的英文复议话术连同你的 Support PIN 一起发过去。

![第二步：申诉无望后，找苹果申请退回当月订阅费：原文配图 26](./26-HW7EHcgacAAb5Fz.jpg)

把向苹果申请退款的自助步骤和人工客服复议英文话术也整理在下面，万一走到这一步，直接复制去申请：

<div className="claude-account-prompt">

```text title="向苹果申请退款的步骤与话术"
【被封且官方申诉被拒后：找苹果申请退回当月订阅费完整步骤 & 话术】

第一步（网页自助申请退款，新号首次申请通过率较高）：
1. 在AdsPower 指纹浏览器打开 https://reportaproblem.apple.com ，登录付款用的美区 Apple ID。
2. 点击 "I'd like to..." 选择 "Request a refund"（申请退款）。
3. Tell us more 理由选择 "I didn't mean to buy this" 或 "App didn't work as expected"，点击右侧 Next。
4. 勾选当月刚扣款的 Claude 订阅（20 / 125 / 249.99 美元），提交等待 24-48 小时原路退回苹果礼品卡余额。

第二步（若网页机器审核被拒，去 https://getsupport.apple.com 找 Live Chat 人工客服复议）：
1. 打开 https://getsupport.apple.com → App Store → Subscriptions & Purchases → 右侧点 Request a refund（或 Check refund status）→ 左下角 Get more help → Live Chat。
2. 打开 https://account.apple.com 滑到最底部点 Support PIN 生成临时验证码。
3. 接通客服后发送以下英文复议话术：
Hi Apple Support, I recently subscribed to the Claude app ($[填入20 / 125 / 249.99]) through the App Store, but right after the payment went through, the app locked my account due to an automated false flag on their side and I haven't been able to use the service I paid for at all. I submitted an automated refund request on https://reportaproblem.apple.com, but it was auto-declined by the system. Since I paid a large amount and couldn't even use the subscription normally, could you please help me escalate this for a manual refund back to my Apple Account balance? My Support PIN is: [填入PIN码]. Thank you so much!
```

</div>

要是退完款之后，你这个美区 Apple ID 没被封，里面还剩下一两百刀没用完的礼品卡余额，也完全不会浪费，你可以直接拿这个余额去 App Store 里订 ChatGPT Plus/Pro、Grok 或者 X 会员。

<a id="section-34" />

### 9.3 重开新号，哪三样必须换、哪一样不用换？

最后把大家最常问的收尾问题说透：<strong>如果旧号申诉没过、退完款准备重开新号，到底要不要换 IP、换苹果号、清电脑？</strong>

答案是：<strong>被封后重开，本质上就是把自己当成一个「从未用过 Claude 的新用户」重走一遍流程，除了原本干净的静态 IP 可以不换，其余跟旧号绑定的身份痕迹必须全部换新：</strong>

<strong>第一，电脑残留与设备 ID 必须清：</strong>让 Codex 跑一遍第七章的 claude-cleanup 重置本机设备 ID、清掉旧登录态；而且新号登上去后<strong>绝对不要敲 `claude --resume` 恢复旧会话</strong>，直接开全新会话接着干。

<strong>第二，AdsPower 环境窗口与邮箱必须换新：</strong>在 AdsPower 指纹浏览器里删掉旧窗口，重新建一个全新的指纹窗口，换一个全新的 Proton 邮箱去注册。

<strong>第三，美区 Apple ID 必须换新：</strong>旧号绑过的那个美区 Apple ID 已经被关联标记了，继续拿它订新号必被连坐，重开新号必须换一个全新的美区 Apple ID。

<strong>第四，原本干净的独享静态 IP（或自建 VPS）可以不换：</strong>只要你复盘下来，这次被封是因为「忘开魔法网络漏了国内 IP」「接了反代」或者「跑了高危动作」，而不是因为贪便宜买了三四十块的万人骑脏 IP（注册时没弹手机号验证或 on hold）；

那你手里这颗 70 块以上的干净静态 IP 根本没被拉黑，重开新号继续用它就行，不用白花冤枉钱重买。

<a id="section-35" />

## 最后

不知道你读到这里有没有发现一个细节：这篇两万字的教程，从头到尾我几乎没让你自己动手敲过几行复杂配置。

配 Clash 国内白名单和系统防火墙？把现成的 Prompt 复制给 Agent，让它做完体检自己改、自己跑断网演练。

洗电脑残留和改台北时区？让 Agent 自己去读我开源的 claude-cleanup Skill，自动备份、自动清理。

甚至连改 `settings.json` 切号、给苹果和 Anthropic 写英文申诉信，全都可以让 AI 替你干的。

<strong>防封这件事，值得你花半个小时照着这篇把环境、防漏墙和苹果内购闭环彻底焊死一次，但绝对不值得你以后每天都为它提心吊胆。</strong>

很多人之所以一听到封号就焦虑，甚至号一没心态就崩了，往往不是因为心疼那点订阅费，毕竟走了美区 App Store 内购，真出意外大概率还能找苹果退回来。

把账号焦虑彻底翻篇，把省下来的心力留给真正有复利的事：<strong>去打磨你的 `CLAUDE.md`，去写你自己的 Skill，去把手里的 Fable 5.2 和 Claude Code 真正变成替你干活的超级 Agent 团队。</strong>

我是夙愿学长，我不喜欢跟风，只分享亲自实操过、真正对生活和工作有帮助的 AI 实战经验，欢迎关注～

➡️[https://x.com/suyuan1711](https://x.com/suyuan1711)

---

*参考文章：夙愿学长 [封了30多个号换来的Claude防封保姆级教程终极版（2026年11月最新）](https://x.com/suyuan1711/status/2120856418131820670)*
