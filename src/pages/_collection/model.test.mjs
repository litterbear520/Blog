import assert from 'node:assert/strict';
import test from 'node:test';
import { cardLabel, groupAuthors, lineParts, paragraphs } from './model.mjs';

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

test('只有短帖的作者也有一节，按篇数、再按最近日期排', () => {
  const authors = groupAuthors({
    posts,
    collection: { 甲: ['solo'], 'Jinjing Liang': [] },
    shortPosts: [short('1', 'Jinjing Liang', '2026-12-23'), short('2', '乙', '2026-11-05'), short('3', '乙', '2026-11-01')],
  });
  assert.deepEqual(authors.map((a) => [a.name, a.id, a.posts.length]), [
    ['乙', 'a-乙', 2],
    ['Jinjing Liang', 'a-Jinjing-Liang', 1],
    ['甲', 'a-甲', 1],
  ]);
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
