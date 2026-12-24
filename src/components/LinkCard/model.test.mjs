import assert from 'node:assert/strict';
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import test from 'node:test';
import { importDataModule } from '../../../tools/data-module.mjs';
import { repostSources, resolveCard, urlKey } from './model.mjs';

const ROOT = new URL('../../../', import.meta.url).pathname;

const posts = [{ slug: 'verify', title: '验证', cover: '/img/blog/cover-verify.svg', swatch: 'oat' }];
const swatches = { oat: '#e3dacc' };
const cards = {
  'https://claude.dev/blog/a/': { title: 'A', site: 'claude.dev', image: '/img/link-cards/a.png', width: 800, height: 419 },
  'https://claude.dev/blog/verify/': { slug: 'verify' },
};

test('网址比较不管协议、www、末尾斜杠和域名大小写', () => {
  assert.equal(urlKey('https://www.Claude.dev/blog/a/'), urlKey('http://claude.dev/blog/a'));
  assert.notEqual(urlKey('https://claude.ai/code#settings'), urlKey('https://claude.ai/code'));
});

test('外站卡片照数据画，点了去原文', () => {
  const card = resolveCard('https://claude.dev/blog/a', { cards, posts, swatches });
  assert.equal(card.internal, false);
  assert.equal(card.href, 'https://claude.dev/blog/a');
  assert.equal(card.title, 'A');
});

test('站内有译文的跳站内，标题、封面、底色取 posts.js', () => {
  const card = resolveCard('https://claude.dev/blog/verify/', { cards, posts, swatches, reposts: { verify: '译文' } });
  assert.deepEqual(card, {
    href: '/blog/verify', title: '验证', site: '站内译文', image: '/img/blog/cover-verify.svg', swatch: '#e3dacc', internal: true,
  });
});

test('没登记的网址和不存在的 slug 直接报错', () => {
  assert.throws(() => resolveCard('https://example.com/', { cards, posts, swatches }), /linkCards\.js 里没有/);
  assert.throws(() => resolveCard('https://claude.dev/blog/verify/', { cards: { 'https://claude.dev/blog/verify/': { slug: 'nope' } }, posts, swatches }), /没有 slug nope/);
});

test('从写明出处的那一行取原文网址', () => {
  const map = repostSources([
    { slug: 'x', text: '正文 [链接](https://a.com/1)\n\n---\n\n*参考文章：[甲](https://a.com/2/)、[乙](https://b.com/3)*\n' },
    { slug: 'video', text: '正文\n\n*参考视频：[视频](https://www.youtube.com/watch?v=1)（YouTube）*\n' },
    { slug: 'top', text: '---\nslug: top\n---\n\n原文：[帖子](https://x.com/u/status/9)\n\n正文' },
    { slug: 'mine', text: '自己写的，没有出处' },
  ]);
  assert.deepEqual([...map], [
    [urlKey('https://a.com/2'), 'x'], [urlKey('https://b.com/3'), 'x'],
    [urlKey('https://www.youtube.com/watch?v=1'), 'video'], [urlKey('https://x.com/u/status/9'), 'top'],
  ]);
});

// 下面两条查全站的真实数据
const blogFiles = () => readdirSync(join(ROOT, 'blog'), { withFileTypes: true })
  .filter((d) => d.isDirectory())
  .flatMap((d) => ['index.md', 'index.mdx'].map((f) => join(ROOT, 'blog', d.name, f)))
  .filter((f) => existsSync(f))
  .map((f) => ({ file: f, text: readFileSync(f, 'utf8') }))
  .map(({ file, text }) => ({ file, text, slug: /^slug:\s*(\S+)/m.exec(text)?.[1] }));

// 正文里用到 LinkCard 的页面：blog 和 docs 下所有 .md / .mdx
const contentFiles = (dir) => readdirSync(join(ROOT, dir), { recursive: true })
  .filter((f) => /\.mdx?$/.test(f))
  .map((f) => join(ROOT, dir, f))
  .map((file) => ({ file, text: readFileSync(file, 'utf8') }));

const data = async () => ({
  cards: (await importDataModule(join(ROOT, 'src/data/linkCards.js'))).default,
  posts: (await importDataModule(join(ROOT, 'src/data/posts.js'))).default,
  swatches: JSON.parse(readFileSync(join(ROOT, 'src/data/swatches.json'), 'utf8')),
});

test('站内已有译文或转载的网址，linkCards.js 里写成 slug，卡片跳站内', async () => {
  const { cards: real } = await data();
  const sources = repostSources(blogFiles());
  for (const [url, entry] of Object.entries(real)) {
    const slug = sources.get(urlKey(url));
    if (slug) assert.equal(entry.slug, slug, `${url} 在站内有 /blog/${slug}，linkCards.js 这条改成 { slug: '${slug}' }`);
  }
});

test('正文里每张 LinkCard 都登记了，外站封面文件都在', async () => {
  const { cards: real, posts: realPosts, swatches: realSwatches } = await data();
  for (const { file, text } of [...contentFiles('blog'), ...contentFiles('docs')]) {
    for (const m of text.matchAll(/<LinkCard\s+href="([^"]+)"/g)) {
      const card = resolveCard(m[1], { cards: real, posts: realPosts, swatches: realSwatches });
      assert.ok(card.title, `${file}：${m[1]} 没有标题`);
      if (!card.internal) assert.ok(existsSync(join(ROOT, 'static', card.image)), `${file}：${card.image} 不存在`);
    }
  }
});
