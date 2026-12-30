import assert from 'node:assert/strict';
import test from 'node:test';
import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { importDataModule } from '../../../tools/data-module.mjs';
import { avatarOf, cardLabel, groupAuthors, initialOf, lineParts, paragraphs, replyAvatar, rowText } from './model.mjs';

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

test('短帖行：以冒号结尾的开场白单独放，后面的段落接成一行', () => {
  assert.deepEqual(rowText('今日提示词（有点长）：\n\n检查每一条注释。\n\n- 复述代码\n- 借口'),
    { lead: '今日提示词（有点长）：', body: '检查每一条注释。复述代码 借口' });
});

test('短帖行：不带句末标点的一句短话也算开场白，带句号的不算', () => {
  assert.deepEqual(rowText('你可以试试下面这条提示词\n\n审计这个仓库。'), { lead: '你可以试试下面这条提示词', body: '审计这个仓库。' });
  assert.deepEqual(rowText('建议每个人都注册一个美区 PayPal。\n\n注册很简单：'), { lead: null, body: '建议每个人都注册一个美区 PayPal。注册很简单：' });
});

test('短帖行：只有一段时没有开场白，段内换行并成空格', () => {
  assert.deepEqual(rowText('第一行\n第二行'), { lead: null, body: '第一行 第二行' });
  assert.deepEqual(rowText(''), { lead: null, body: '' });
});

test('短帖行：只去掉后面跟空格的 - 和 •，负号留着', () => {
  assert.deepEqual(rowText('温度：\n\n-5°C\n• 晴'), { lead: '温度：', body: '-5°C 晴' });
});

test('作者头像：登记的优先，没登记的用短帖的 X 头像，都没有时为空，用名字的第一个字代替', () => {
  const authors = groupAuthors({
    posts,
    collection: { 甲: ['old'], 乙: ['new'], 'boris cherny': ['solo'] },
    shortPosts: [short('1', '甲', '2026-12-14'), short('2', '丙', '2026-12-15')],
    avatars: { 甲: '/img/a.jpg' },
  });
  assert.deepEqual(authors.map((a) => [a.name, a.avatar, a.mark]), [
    ['丙', '/img/collection/avatars/u.jpg', '丙'],
    ['boris cherny', null, 'B'],
    ['甲', '/img/a.jpg', '甲'],
    ['乙', null, '乙'],
  ]);
});

test('每条短帖的作者、回复里的提问人和登记的作者头像都有文件', async () => {
  const data = (name) => importDataModule(fileURLToPath(new URL(`../../data/${name}`, import.meta.url))).then((m) => m.default);
  const [shortPosts, avatars] = await Promise.all([data('shortPosts.js'), data('authorAvatars.js')]);
  const replies = shortPosts.flatMap((s) => s.replies ?? []);
  const missing = [...shortPosts.map(avatarOf), ...replies.map(replyAvatar), ...Object.values(avatars)]
    .filter((src) => !existsSync(fileURLToPath(new URL(`../../../static${src}`, import.meta.url))));
  assert.deepEqual(missing, []);
});

test('登记头像的作者都在收藏页上，而且没有短帖', async () => {
  const data = (name) => importDataModule(fileURLToPath(new URL(`../../data/${name}`, import.meta.url))).then((m) => m.default);
  const [collection, shortPosts, avatars] = await Promise.all([data('collection.js'), data('shortPosts.js'), data('authorAvatars.js')]);
  const names = new Set([...Object.keys(collection), ...shortPosts.map((s) => s.author)]);
  assert.deepEqual(Object.keys(avatars).filter((n) => !names.has(n)), []);
  // 有短帖的作者用短帖的 X 头像：只有文章的作者后来发了短帖，就把他从 authorAvatars.js 删掉
  const withShorts = new Set(shortPosts.map((s) => s.author));
  assert.deepEqual(Object.keys(avatars).filter((n) => withShorts.has(n)), []);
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

test('有回复时读屏名称带上条数', () => {
  const post = { ...short('1', 'Jinjing Liang', '2026-12-29', '第一行'), replies: [{}, {}, {}] };
  assert.equal(cardLabel(post), 'Jinjing Liang 的短帖，2026.12.29：第一行，3 条回复');
});

test('回复的字段齐全；英文帖的回复也有英文原文', async () => {
  const shortPosts = await importDataModule(fileURLToPath(new URL('../../data/shortPosts.js', import.meta.url))).then((m) => m.default);
  const bad = shortPosts.flatMap((s) => (s.replies ?? [])
    .filter((r) => !r.name || !/^\w+$/.test(r.handle ?? '') || !r.zh || !r.answer?.zh || (s.en && (!r.en || !r.answer.en)))
    .map((r) => `${s.id} ${r.name}`));
  assert.deepEqual(bad, []);
});
