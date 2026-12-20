import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import remarkRunOutput, { parseStatus, parseHighlight, hasRunFlag } from '../plugins/remark-run-output.js';
import remarkEagerLeadImage from '../plugins/remark-eager-lead-image.js';

const ROOT = path.resolve(import.meta.dirname, '..');

test('output 围栏的进程状态', () => {
  assert.equal(parseStatus(''), 'exit:0');
  assert.equal(parseStatus('exit=1 {2}'), 'exit:1');
  assert.equal(parseStatus('hang'), 'hang');
  assert.equal(parseStatus('hang {3,7-9}'), 'hang');
  assert.equal(parseStatus('{2} empty id=foo'), 'empty');
  assert.equal(parseStatus('title="exit=2 demo"'), 'exit:0');
  assert.equal(parseHighlight('exit=0 {3,7-9}'), '3,7,8,9');
  assert.equal(parseHighlight('exit=0'), undefined);
});

test('run 标记不会被 title 里的字误触发', () => {
  assert.equal(hasRunFlag('run'), true);
  assert.equal(hasRunFlag('title="a.py" run id=x {1-3}'), true);
  assert.equal(hasRunFlag('title="npm run build"'), false);
  assert.equal(hasRunFlag('showLineNumbers'), false);
});

test('run 围栏和后面的 output 围栏合并', () => {
  const tree = { type: 'root', children: [
    { type: 'code', lang: 'python', meta: 'run', value: 'print(1)' },
    { type: 'code', lang: 'output', meta: 'exit=1 {1}', value: '1' },
    { type: 'paragraph', children: [] },
  ] };
  remarkRunOutput()(tree);
  assert.equal(tree.children.length, 2);
  assert.deepEqual(tree.children[0].data.hProperties, {
    'data-output': '1', 'data-output-status': 'exit:1', 'data-output-highlight': '1',
  });
});

test('全站每个 run 围栏后面都紧跟 output 围栏，没有落单的 output', () => {
  const files = [];
  const walk = (dir) => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) walk(full);
      else if (/\.mdx?$/.test(entry.name)) files.push(full);
    }
  };
  ['docs', 'blog'].forEach((dir) => walk(path.join(ROOT, dir)));

  const problems = [];
  for (const file of files) {
    const lines = fs.readFileSync(file, 'utf8').split('\n');
    const fences = [];
    let open = null;
    lines.forEach((line, i) => {
      const mark = line.match(/^(\s*)(`{3,}|~{3,})(.*)$/);
      if (!mark) return;
      if (open) {
        if (mark[2][0] === open.mark[0] && mark[2].length >= open.mark.length && !mark[3].trim()) {
          fences.push({ ...open, endLine: i });
          open = null;
        }
        return;
      }
      const [lang = '', ...meta] = mark[3].trim().split(/\s+/);
      open = { mark: mark[2], indent: mark[1].length, lang, meta: meta.join(' '), line: i };
    });
    const rel = path.relative(ROOT, file);
    fences.forEach((fence, k) => {
      const next = fences[k + 1];
      const between = next ? lines.slice(fence.endLine + 1, next.line).join('').trim() : 'x';
      const paired = next && next.lang === 'output' && between === '' && next.indent === fence.indent;
      if (hasRunFlag(fence.meta) && fence.lang !== 'output' && !paired) problems.push(`${rel}:${fence.line + 1} run 围栏后面没有紧跟 output 围栏`);
      if (fence.lang === 'output') {
        const prev = fences[k - 1];
        const gap = prev ? lines.slice(prev.endLine + 1, fence.line).join('').trim() : 'x';
        if (!(prev && hasRunFlag(prev.meta) && gap === '')) problems.push(`${rel}:${fence.line + 1} output 围栏前面没有 run 围栏`);
      }
    });
  }
  assert.deepEqual(problems, []);
});

const p = (...children) => ({ type: 'paragraph', children });
const text = (value) => ({ type: 'text', value });
const jsxImg = (src) => ({
  type: 'mdxJsxTextElement', name: 'img',
  attributes: [{ type: 'mdxJsxAttribute', name: 'src', value: src }],
});
const attr = (node, name) => node.attributes.find((a) => a.name === name)?.value;

test('开头的图片改成立即加载、高优先级，后面的图不动', () => {
  const lead = jsxImg('a.png');
  const later = jsxImg('b.png');
  const tree = { type: 'root', children: [
    { type: 'mdxjsEsm', value: "import x from './x.mp4';" },
    { type: 'heading', depth: 1, children: [text('标题')] },
    p(text('第一段')),
    p(lead),
    p(later),
  ] };
  remarkEagerLeadImage()(tree);
  assert.equal(attr(lead, 'loading'), 'eager');
  assert.equal(attr(lead, 'fetchPriority'), 'high');
  assert.equal(attr(later, 'loading'), undefined);
});

test('第一张图在第四个正文块之后就不算开头图', () => {
  const img = jsxImg('a.png');
  const tree = { type: 'root', children: [
    p(text('1')), p(text('2')), p(text('3')), p(text('4')), p(img),
  ] };
  remarkEagerLeadImage()(tree);
  assert.equal(attr(img, 'loading'), undefined);
});

test('开头先是视频时，后面的图不改优先级', () => {
  const img = jsxImg('a.gif');
  const tree = { type: 'root', children: [
    { type: 'mdxJsxFlowElement', name: 'VideoFigure', attributes: [{ type: 'mdxJsxAttribute', name: 'eager', value: null }] },
    p(img),
  ] };
  remarkEagerLeadImage()(tree);
  assert.equal(attr(img, 'loading'), undefined);
  assert.equal(attr(img, 'fetchPriority'), undefined);
});

test('外链图片（image 节点）同样处理', () => {
  const img = { type: 'image', url: 'https://example.com/a.png' };
  const tree = { type: 'root', children: [p(img)] };
  remarkEagerLeadImage()(tree);
  assert.deepEqual(img.data.hProperties, { loading: 'eager', fetchPriority: 'high' });
});
