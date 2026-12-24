// LinkCard 的纯数据部分：一个网址该画成哪张卡、点了去哪。页面在 index.jsx，单测在 model.test.mjs。

// 比较网址时不管协议、www、末尾的斜杠和大小写不同的域名
export function urlKey(href) {
  const u = new URL(href);
  const host = u.host.toLowerCase().replace(/^www\./, '');
  return `${host}${u.pathname.replace(/\/+$/, '')}${u.search}${u.hash}`;
}

// 返回 { href, title, site, image, width, height, swatch, internal }；
// 数据里写了 slug 的跳站内文章，标题和封面取 posts.js，封面画在文章的底色上，site 写成“站内译文”这类
export function resolveCard(href, { cards, posts, swatches, reposts = {} }) {
  const key = urlKey(href);
  const entry = Object.entries(cards).find(([url]) => urlKey(url) === key)?.[1];
  if (!entry) throw new Error(`LinkCard：src/data/linkCards.js 里没有 ${href}`);
  if (!entry.slug) return { href, internal: false, ...entry };
  const post = posts.find((p) => p.slug === entry.slug);
  if (!post) throw new Error(`LinkCard：posts.js 里没有 slug ${entry.slug}`);
  return {
    href: `/blog/${post.slug}`,
    title: post.title,
    site: `站内${reposts[post.slug] ?? '文章'}`,
    image: post.cover,
    swatch: swatches[post.swatch],
    internal: true,
  };
}

// 博文写明出处的那一行（文末“参考文章”“参考视频”，或开头“原文：”）里的网址 → 这篇博文的 slug。站内有译文或转载的网址，卡片该跳站内
export function repostSources(files) {
  const out = new Map();
  for (const { slug, text } of files) {
    const line = text.split('\n').find((l) => /^\*?(参考文章|参考视频|原文)：/.test(l.trim()));
    if (!line) continue;
    for (const m of line.matchAll(/\]\((https?:\/\/[^)\s]+)\)/g)) out.set(urlKey(m[1]), slug);
  }
  return out;
}
