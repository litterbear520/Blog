import assert from 'node:assert/strict';
import test from 'node:test';
import { cardLabel, firstParagraph, groupAuthors, initialOf, lineParts, paragraphs } from './model.mjs';

const posts = [
  { slug: 'old', title: '旧文', date: '2026-07-08' },
  { slug: 'new', title: '新文', date: '2026-12-20' },
  { slug: 'solo', title: '单篇', date: '2026-12-01' },
];
const short = (id, author, date, zh = '一句话') => ({ id, author, date, url: `https://x.com/u/status/${id}`, zh });

test('同一作者的文章和短帖排在一节，新的在前', () => {
  const authors = groupAuthors({
    posts,
    collection: { 甲: ['old', 'new'] },
    shortPosts: [short('1', '甲', '2026-12-14')],
  });
  assert.deepEqual(authors.map((a) => a.name), ['甲']);
  assert.deepEqual(authors[0].posts.map((p) => p.slug ?? p.id), ['new', '1', 'old']);
  assert.equal(authors[0].posts[1].short, true);
});

test('只有短帖的作者也有一节；作者按首字母排，中文按拼音首字母，大小写不分', () => {
  const authors = groupAuthors({
    posts,
    collection: { 甲: ['solo'], 'Jinjing Liang': [], 小白debug: ['new'], poteto: ['old'] },
    shortPosts: [short('1', 'Jinjing Liang', '2026-12-23'), short('2', '数字生命卡兹克', '2026-11-05'), short('3', 'Addy', '2026-11-01')],
  });
  assert.deepEqual(authors.map((a) => [a.name, a.id, a.initial]), [
    ['Addy', 'a-Addy', 'A'],
    ['甲', 'a-甲', 'J'],
    ['Jinjing Liang', 'a-Jinjing-Liang', 'J'],
    ['poteto', 'a-poteto', 'P'],
    ['数字生命卡兹克', 'a-数字生命卡兹克', 'S'],
    ['小白debug', 'a-小白debug', 'X'],
  ]);
});

test('首字母：英文取第一个字母，中文取拼音首字母，别的归到 #', () => {
  assert.deepEqual(['poteto', 'Boris Cherny', '夙愿学长', '阿', '匝', '一', '7days', 'Ωmega'].map(initialOf),
    ['P', 'B', 'S', 'A', 'Z', 'Y', '#', '#']);
  // 同一个字母里拼音排在最前面的字（八、鹅、七、西都比常见的“芭蛾期昔”靠前），也归到这个字母
  assert.deepEqual(['八', '巴', '鹅', '七', '西', '扎', '凹'].map(initialOf), ['B', 'B', 'E', 'Q', 'X', 'Z', 'A']);
});

test('短帖在列表里只露第一段，段内换行并成空格', () => {
  assert.equal(firstParagraph('第一行\n第二行\n\n第二段'), '第一行 第二行');
  assert.equal(firstParagraph(''), '');
});

test('空一行分段，段内换行照留', () => {
  assert.deepEqual(paragraphs('第一段\n\n- 一\n- 二\n\n\n末段\n'), [['第一段'], ['- 一', '- 二'], ['末段']]);
});

test('网址做成链接，到中文标点或空白为止', () => {
  assert.deepEqual(lineParts('注册地址：https://www.paypal.com/us/home'), [
    { text: '注册地址：' },
    { text: 'paypal.com/us/home', href: 'https://www.paypal.com/us/home' },
  ]);
  assert.deepEqual(lineParts('看 https://a.com/x，再说'), [
    { text: '看 ' },
    { text: 'a.com/x', href: 'https://a.com/x' },
    { text: '，再说' },
  ]);
});

test('网址末尾的英文句读和没配对的右括号留在文字里', () => {
  assert.deepEqual(lineParts('See (https://example.org/post).'), [
    { text: 'See (' },
    { text: 'example.org/post', href: 'https://example.org/post' },
    { text: ').' },
  ]);
  assert.equal(lineParts('https://en.wikipedia.org/wiki/Foo_(bar).')[0].href, 'https://en.wikipedia.org/wiki/Foo_(bar)');
});

test('卡片的读屏名称只带作者、日期和第一行', () => {
  assert.equal(cardLabel(short('1', 'Thariq', '2026-12-14', '我觉得用 Agent 做复杂的新项目，最好的办法是：\n\n- 写 spec')),
    'Thariq 的短帖，2026.12.14：我觉得用 Agent 做复杂的新项目，最好的办法是：');
  assert.match(cardLabel(short('2', 'James', '2026-11-05', '长'.repeat(60))), /：长{40}…$/);
});
