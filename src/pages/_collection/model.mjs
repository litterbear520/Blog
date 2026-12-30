// 收藏页的纯数据部分：作者怎么分组排序、短帖正文怎么分段认链接。页面在 ../collection.js，单测在 model.test.mjs。
// 放在下划线开头的目录里，Docusaurus 不把它当成页面。

// 作者名做锚点：空格换成 -
export const authorId = (name) => `a-${name.replace(/\s+/g, '-')}`;

// 中文按拼音比较。下面是拼音排序里每个字母开头的第一个字：一个汉字不小于哪个字，拼音首字母就是那个字母（没有 I、U、V 开头的拼音）
const PINYIN = new Intl.Collator('zh-Hans-CN-u-co-pinyin');
const FIRST_OF_LETTER = [['A', '阿'], ['B', '八'], ['C', '嚓'], ['D', '哒'], ['E', '妸'], ['F', '发'], ['G', '旮'], ['H', '哈'],
  ['J', '讥'], ['K', '咔'], ['L', '垃'], ['M', '痳'], ['N', '拏'], ['O', '噢'], ['P', '妑'], ['Q', '七'], ['R', '呥'], ['S', '仨'],
  ['T', '他'], ['W', '屲'], ['X', '夕'], ['Y', '丫'], ['Z', '帀']];

// 作者名的首字母：英文取第一个字母（大写），中文取第一个字的拼音首字母，都不是时归到 #
export function initialOf(name) {
  const c = name.trim()[0] ?? '';
  if (/[a-z]/i.test(c)) return c.toUpperCase();
  if (!/\p{Script=Han}/u.test(c)) return '#';
  return FIRST_OF_LETTER.filter(([, first]) => PINYIN.compare(c, first) >= 0).pop()?.[0] ?? '#';
}

// 每位作者的文章和短帖排在同一节，新的在前。
// 作者按首字母排（中文名按拼音首字母，大小写不分），同一个字母里再按全名排。
// avatar 是名字旁边的头像：avatars 里登记的优先，没登记的用这位作者短帖的 X 头像，都没有时为 null；
// mark 是没有头像时代替头像的字：名字的第一个字，英文大写
export function groupAuthors({ posts, collection, shortPosts, avatars = {} }) {
  const bySlug = new Map(posts.map((p) => [p.slug, p]));
  const names = [...new Set([...Object.keys(collection), ...shortPosts.map((s) => s.author)])];
  return names
    .map((name) => {
      const articles = (collection[name] ?? []).map((s) => bySlug.get(s)).filter(Boolean);
      const shorts = shortPosts.filter((s) => s.author === name).map((s) => ({ ...s, short: true }));
      const items = [...articles, ...shorts].sort((a, b) => b.date.localeCompare(a.date));
      const avatar = avatars[name] ?? (shorts[0] ? avatarOf(shorts[0]) : null);
      return { name, id: authorId(name), initial: initialOf(name), avatar, mark: [...name.trim()][0]?.toUpperCase() ?? '', posts: items };
    })
    .filter((a) => a.posts.length > 0)
    .sort((a, b) => a.initial.localeCompare(b.initial)
      || PINYIN.compare(a.name.toLowerCase(), b.name.toLowerCase()));
}

// 短帖在列表里的两行字，全用原文：开头一段是开场白（以冒号结尾，或是 20 个字以内、不带句末标点的一句话），
// 而且后面还有正文时，返回 { lead: 开场白, body: 后面的正文 }，页面把开场白加粗放第一行、正文放第二行；
// 否则 lead 为 null，body 是全文。段内换行并成一行，列表项去掉开头的 - 和 •
export function rowText(text) {
  const ps = paragraphs(text).map((lines) => lines.map((l) => l.replace(/^\s*(?:-\s+|•\s*)/, '').trim()).join(' '));
  const isLead = ps.length > 1 && (/[：:]$/.test(ps[0]) || (ps[0].length <= 20 && !/[。！？.!?]$/.test(ps[0])));
  return isLead ? { lead: ps[0], body: joinParagraphs(ps.slice(1)) } : { lead: null, body: joinParagraphs(ps) };
}

// 段落接成一行：上一段以标点结尾就直接接上，否则空一格，免得两段读成一句
function joinParagraphs(ps) {
  return ps.reduce((acc, p) => acc + (acc && !/[，。！？；：、）”…,.!?;:)]$/.test(acc) ? ' ' : '') + p, '');
}

// 短帖作者的 X 头像：static/img/collection/avatars/<帖子网址里的账号>.jpg
export function avatarOf(post) {
  return `/img/collection/avatars/${new URL(post.url).pathname.split('/')[1]}.jpg`;
}

// 回复里提问人的 X 头像：static/img/collection/avatars/<账号>.jpg
export const replyAvatar = (reply) => `/img/collection/avatars/${reply.handle}.jpg`;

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

// 短帖卡的读屏名称：作者、日期和第一行，有回复时加上条数，全文留到弹窗里读
export function cardLabel(post) {
  const first = post.zh.trim().split('\n')[0];
  const head = first.length > 40 ? `${first.slice(0, 40)}…` : first;
  const replies = post.replies?.length ? `，${post.replies.length} 条回复` : '';
  return `${post.author} 的短帖，${post.date.replace(/-/g, '.')}：${head}${replies}`;
}
