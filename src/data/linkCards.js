// 正文里 <LinkCard href="…" /> 的封面卡片，键是原文写的网址。
// 外站页面写 title（对方页面的标题，照原文）、site（域名）、image（下载到 static/img/link-cards/ 的封面）和它的 width、height；
// 站内有这篇文章的译文或转载时只写 slug，卡片跳到站内，标题和封面取 posts.js。
export default {
  'https://claude.com/resources/articles/auto-mode-default-in-claude-code': {
    title: 'Auto mode is now the default in Claude Code for Pro, Max, Ultra, and Team plans',
    site: 'claude.com',
    image: '/img/link-cards/auto-mode-default-in-claude-code.png',
    width: 800,
    height: 419,
  },
  'https://claude.ai/code#settings/plugins/yours': {
    title: 'Claude Code',
    site: 'claude.ai',
    image: '/img/link-cards/claude-code-on-the-web.png',
    width: 616,
    height: 323,
  },
  'https://claude.ai/artifact/RdE6uE7WozcP2MLfx3BDky': {
    title: 'Home Depot, Illustrated',
    site: 'claude.ai',
    image: '/img/link-cards/home-depot-illustrated.jpg',
    width: 800,
    height: 419,
  },
  'https://claude.dev/blog/solving-code-review-at-anthropic/': {
    title: 'How the Claude Code team does code review',
    site: 'claude.dev',
    image: '/img/link-cards/solving-code-review-at-anthropic.png',
    width: 800,
    height: 419,
  },
};
