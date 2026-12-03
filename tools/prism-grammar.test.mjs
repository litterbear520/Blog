// prism-grammar-tweaks.js 对 Python 的切分：node --test tools/prism-grammar.test.mjs
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { Prism } from 'prism-react-renderer';

// prism-grammar-tweaks.js 是 .js 里写的 ES 模块，按 data URL 导入
const source = readFileSync(new URL('../src/theme/prism-grammar-tweaks.js', import.meta.url), 'utf8');
const { default: refinePrismGrammars } = await import(`data:text/javascript;base64,${Buffer.from(source).toString('base64')}`);
refinePrismGrammars(Prism);

// 每个词元变成 { 类型, 别名, 文字 }；嵌套的词元展开
function tokens(code, language = 'python') {
  const out = [];
  const walk = (list) => {
    for (const t of list) {
      if (typeof t === 'string') continue;
      if (Array.isArray(t.content)) walk(t.content);
      // async-flow / for-in 里的 for、in 用别名带上 control-keyword，按 control-keyword 算
      else out.push({ type: [].concat(t.alias || []).includes('control-keyword') ? 'control-keyword' : t.type, alias: t.alias, text: String(t.content).trim() });
    }
  };
  walk(Prism.tokenize(code, Prism.languages[language]));
  return out;
}

const typeOf = (code, word) => tokens(code).find((t) => t.text === word)?.type;

test('flow and import keywords are control-keyword with the keyword alias', () => {
  const code = 'import os\nfrom a import b as c\nfor x in y:\n    if x:\n        return await f()\n    else:\n        break\n';
  for (const word of ['import', 'from', 'as', 'for', 'if', 'return', 'await', 'else', 'break']) {
    assert.equal(typeOf(code, word), 'control-keyword', word);
  }
  assert.equal(tokens(code).find((t) => t.text === 'if').alias, 'keyword');
});

test('def, class, lambda, async def and logical operators stay plain keywords', () => {
  const code = 'async def f(a):\n    return a and not b or c in d is e\nclass K: pass\ng = lambda: 1\nglobal z\n';
  for (const word of ['async', 'def', 'class', 'lambda', 'and', 'not', 'or', 'in', 'is', 'global']) {
    assert.equal(typeOf(code, word), 'keyword', word);
  }
});

test('the in of for … in is a control keyword, a membership in is not', () => {
  const found = tokens('ys = [x for x in xs if x in zs]\nasync for item in stream:\n    pass\n').filter((t) => t.text === 'in');
  assert.deepEqual(found.map((t) => t.type), ['control-keyword', 'keyword', 'control-keyword']);
  assert.equal(typeOf('async for item in stream:\n', 'async'), 'control-keyword');
  assert.equal(typeOf('for (i, x) in pairs(xs):\n', 'pairs'), 'function-call');
});

test('match and case are keywords only at the start of a line', () => {
  const code = 'match cmd:\n    case "go":\n        pass\nm = re.match(p, s)\n';
  const found = tokens(code);
  assert.equal(found.find((t) => t.text === 'match' && t.type === 'control-keyword')?.type, 'control-keyword');
  assert.equal(found.find((t) => t.text === 'case')?.type, 'control-keyword');
  assert.ok(!found.some((t) => t.text === 'match' && t.type !== 'control-keyword' && t.type === 'keyword'), 're.match is not a keyword');
});

test('a method named match is a function call', () => {
  assert.equal(typeOf('m = re.match(p, s)\n', 'match'), 'function-call');
});

test('a Markdown quote line is one blockquote token without the punctuation alias', () => {
  const [quote] = Prism.tokenize('> quoted text\n', Prism.languages.markdown).filter((t) => typeof t !== 'string');
  assert.equal(quote.type, 'blockquote');
  assert.deepEqual(quote.content.map((t) => (typeof t === 'string' ? t : t.type)), ['quote-mark', ' quoted text']);
});

test('self is its own token', () => {
  assert.equal(typeOf('self.name = name\n', 'self'), 'self');
});
