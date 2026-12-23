// 收藏页的纯数据部分：作者怎么分组排序、短帖正文怎么分段认链接。页面在 ../collection.js，单测在 model.test.mjs。
// 放在下划线开头的目录里，Docusaurus 不把它当成页面。

// 作者名做锚点：空格换成 -
export const authorId = (name) => `a-${name.replace(/\s+/g, '-')}`;

// 每位作者的文章和短帖排在同一节，新的在前。
// 作者按篇数从多到少，篇数相同时最近更新的在前；篇数少的作者会在网格里并排，这个顺序让每行刚好排满
export function groupAuthors({ posts, collection, shortPosts }) {
  const bySlug = new Map(posts.map((p) => [p.slug, p]));
  const names = [...new Set([...Object.keys(collection), ...shortPosts.map((s) => s.author)])];
  return names
    .map((name) => {
      const articles = (collection[name] ?? []).map((s) => bySlug.get(s)).filter(Boolean);
      const shorts = shortPosts.filter((s) => s.author === name).map((s) => ({ ...s, short: true }));
      const items = [...articles, ...shorts].sort((a, b) => b.date.localeCompare(a.date));
      return { name, id: authorId(name), posts: items };
    })
    .filter((a) => a.posts.length > 0)
    .sort((a, b) => b.posts.length - a.posts.length
      || b.posts[0].date.localeCompare(a.posts[0].date)
      || a.name.localeCompare(b.name));
}

// 网址到空白或中文标点为止；末尾的英文句读和没配对的右括号不算网址
const URL_RE = /https?:\/\/[^\s，。；：！？、）】」”]+/g;

function trimUrl(raw) {
  let url = raw.replace(/[.,;:!?'"]+$/, '');
  while (url.endsWith(')') && (url.match(/\(/g)?.length ?? 0) < (url.match(/\)/g)?.length ?? 0)) {
    url = url.slice(0, -1).replace(/[.,;:!?'"]+$/, '');
  }
  return url;
}

// 一行切成文字和链接：[{ text }, { text, href }, …]，链接文字去掉 https:// 和 www.
export function lineParts(line) {
  const parts = [];
  let last = 0;
  for (const m of line.matchAll(URL_RE)) {
    const href = trimUrl(m[0]);
    if (m.index > last) parts.push({ text: line.slice(last, m.index) });
    parts.push({ text: href.replace(/^https?:\/\/(www\.)?/, ''), href });
    last = m.index + href.length;
  }
  if (last < line.length) parts.push({ text: line.slice(last) });
  return parts;
}

// 空一行分段，段内换行照留：返回段落数组，每段是行数组
export function paragraphs(text) {
  return text.split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean).map((p) => p.split('\n'));
}

// 短帖卡的读屏名称：作者、日期和第一行，全文留到弹窗里读
export function cardLabel(post) {
  const first = post.zh.trim().split('\n')[0];
  const head = first.length > 40 ? `${first.slice(0, 40)}…` : first;
  return `${post.author} 的短帖，${post.date.replace(/-/g, '.')}：${head}`;
}
