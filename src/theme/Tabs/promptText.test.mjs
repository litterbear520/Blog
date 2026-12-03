// 提示词卡片复制的原文：node --test src/theme/Tabs/promptText.test.mjs
import assert from 'node:assert/strict';
import test from 'node:test';
import {promptText} from './promptText.mjs';

// 模拟 Docusaurus 渲染出的代码：每行一个 .token-line，空行的内容是 "\n"
const code = (...lines) => ({
  querySelectorAll: (selector) => {
    assert.equal(selector, '.token-line');
    return lines.map((textContent) => ({textContent}));
  },
});

test('lines join with a single newline', () => {
  assert.equal(promptText(code('/poteto-mode 我要去睡了。', '完成的定义是：', '/loop 一直跑到完成。')), '/poteto-mode 我要去睡了。\n完成的定义是：\n/loop 一直跑到完成。');
});

test('a blank line stays one blank line', () => {
  assert.equal(promptText(code('第一段', '\n', '第二段')), '第一段\n\n第二段');
});

test('a single line has no trailing newline', () => {
  assert.equal(promptText(code('/bro')), '/bro');
});
