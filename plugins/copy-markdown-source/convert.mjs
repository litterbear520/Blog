import path from 'node:path';
import { resolveCard } from '../../src/components/LinkCard/model.mjs';

const FENCE = /^(\s*)(`{3,}|~{3,})(.*)$/;
const ADMONITION_LABELS = { note: '备注', tip: '提示', info: '信息', important: '重要', warning: '注意', caution: '注意', danger: '危险' };

export function dedent(text) {
  const lines = text.replace(/^\n+|\s+$/g, '').split('\n');
  const indents = lines.filter((l) => l.trim()).map((l) => l.match(/^ */)[0].length);
  const cut = indents.length ? Math.min(...indents) : 0;
  return lines.map((l) => l.slice(cut)).join('\n');
}

const fenceOf = (code, lang = '') => {
  const longest = Math.max(2, ...[...code.matchAll(/`{3,}/g)].map((m) => m[0].length));
  const fence = '`'.repeat(longest + 1);
  return `${fence}${lang}\n${code.replace(/\n$/, '')}\n${fence}`;
};

const LANGS = { py: 'python', js: 'javascript', mjs: 'javascript', ts: 'typescript', tsx: 'tsx', jsx: 'jsx', json: 'json', sh: 'bash', md: 'markdown', yaml: 'yaml', yml: 'yaml', toml: 'toml', html: 'html', css: 'css', c: 'c', h: 'c', go: 'go', rs: 'rust', java: 'java' };
const langOf = (file) => LANGS[path.extname(file || '').slice(1).toLowerCase()] || '';

function jsxToText(src) {
  return src
    .replace(/<a\s[^>]*href=["']([^"']+)["'][^>]*>([\s\S]*?)<\/a>/g, '[$2]($1)')
    .replace(/<(strong|b)>([\s\S]*?)<\/\1>/g, '**$2**')
    .replace(/<code>([\s\S]*?)<\/code>/g, '`$1`')
    .replace(/<[^>]+>/g, '')
    .trim();
}

export function readOpenTag(text, start) {
  const m = /^<([A-Za-z][\w.]*)/.exec(text.slice(start));
  if (!m) return null;
  const name = m[1];
  let i = start + m[0].length;
  const attrs = {};
  while (i < text.length) {
    while (/\s/.test(text[i])) i++;
    if (text[i] === '/' && text[i + 1] === '>') return { name, attrs, selfClosing: true, end: i + 2 };
    if (text[i] === '>') return { name, attrs, selfClosing: false, end: i + 1 };
    const key = /^[\w:.-]+/.exec(text.slice(i));
    if (!key) throw new Error(`读不懂 <${name}> 的参数：${text.slice(i, i + 40)}`);
    i += key[0].length;
    while (/\s/.test(text[i])) i++;
    if (text[i] !== '=') {
      attrs[key[0]] = { kind: 'bool' };
      continue;
    }
    i++;
    while (/\s/.test(text[i])) i++;
    if (text[i] === '"' || text[i] === "'") {
      const q = text[i];
      const close = text.indexOf(q, i + 1);
      attrs[key[0]] = { kind: 'string', value: text.slice(i + 1, close) };
      i = close + 1;
    } else if (text[i] === '{') {
      const close = matchBrace(text, i);
      attrs[key[0]] = { kind: 'expr', value: text.slice(i + 1, close) };
      i = close + 1;
    } else {
      throw new Error(`读不懂 <${name}> 的参数 ${key[0]}`);
    }
  }
  throw new Error(`<${name}> 的开始标签没有结束`);
}

function matchBrace(text, open) {
  let depth = 0;
  for (let i = open; i < text.length; i++) {
    const c = text[i];
    if (c === '"' || c === "'") {
      i = skipString(text, i, c);
    } else if (c === '`') {
      i = skipTemplate(text, i);
    } else if (c === '/' && text[i + 1] === '*') {
      i = text.indexOf('*/', i + 2) + 1;
    } else if (c === '/' && text[i + 1] === '/') {
      i = text.indexOf('\n', i);
    } else if (c === '{') {
      depth++;
    } else if (c === '}') {
      depth--;
      if (depth === 0) return i;
    }
  }
  throw new Error('花括号没有配对');
}

function skipString(text, i, q) {
  for (i++; i < text.length; i++) {
    if (text[i] === '\\') i++;
    else if (text[i] === q) return i;
  }
  return i;
}

function skipTemplate(text, i) {
  for (i++; i < text.length; i++) {
    if (text[i] === '\\') i++;
    else if (text[i] === '`') return i;
    else if (text[i] === '$' && text[i + 1] === '{') i = matchBrace(text, i + 1);
  }
  return i;
}

function findClose(text, name, from) {
  const re = new RegExp(`<${name}(?=[\\s/>])|</${name}\\s*>`, 'g');
  re.lastIndex = from;
  let depth = 1;
  for (let m; (m = re.exec(text));) {
    if (m[0].startsWith('</')) {
      depth--;
      if (depth === 0) return { start: m.index, end: m.index + m[0].length };
    } else {
      const tag = readOpenTag(text, m.index);
      if (!tag.selfClosing) depth++;
      re.lastIndex = tag.end;
    }
  }
  throw new Error(`<${name}> 没有闭合`);
}

export async function toMarkdown(source, ctx) {
  const { body, frontMatter } = splitFrontMatter(source);
  const scope = await importScope(body, ctx);
  const converted = await convertBlock(stripMdxComments(body), { ...ctx, scope });
  const md = tidy(converted);
  return withHeader(md, { ...ctx, frontMatter });
}

export function splitFrontMatter(source) {
  const m = /^﻿?---\r?\n([\s\S]*?)\r?\n---[ \t]*(?:\r?\n|$)/.exec(source);
  if (!m) return { body: source, frontMatter: {} };
  const frontMatter = {};
  for (const line of m[1].split('\n')) {
    const kv = /^([\w-]+):\s*(.*)$/.exec(line);
    if (kv) frontMatter[kv[1]] = kv[2].replace(/^(['"])(.*)\1$/, '$2');
  }
  return { body: source.slice(m[0].length), frontMatter };
}

function stripMdxComments(body) {
  return mapProse(body, (text) => text.replace(/\{\/\*[\s\S]*?\*\/\}/g, ''));
}

function mapProse(text, fn) {
  const out = [];
  let prose = [];
  let fence = null;
  for (const line of text.split('\n')) {
    const m = FENCE.exec(line);
    if (fence) {
      out.push(line);
      if (m && m[2][0] === fence[0] && m[2].length >= fence.length && !m[3].trim()) fence = null;
    } else if (m) {
      out.push(fn(prose.join('\n')));
      prose = [];
      fence = m[2];
      out.push(line);
    } else {
      prose.push(line);
    }
  }
  out.push(fn(prose.join('\n')));
  return out.join('\n');
}

function proseOnly(text) {
  let fence = null;
  return text.split('\n').map((line) => {
    const m = FENCE.exec(line);
    if (fence) {
      if (m && m[2][0] === fence[0] && m[2].length >= fence.length && !m[3].trim()) fence = null;
      return '';
    }
    if (m) { fence = m[2]; return ''; }
    return line;
  }).join('\n');
}

async function findFile(abs) {
  const { existsSync, statSync } = await import('node:fs');
  for (const c of [abs, `${abs}.js`, `${abs}.mjs`, path.join(abs, 'index.js')]) {
    if (existsSync(c) && statSync(c).isFile()) return c;
  }
  throw new Error(`找不到 ${abs}`);
}

async function importScope(body, ctx) {
  const scope = {};
  const imports = proseOnly(body).match(/^import\s+[\s\S]*?from\s+['"][^'"]+['"];?\s*$/gm) || [];
  for (const stmt of imports) {
    const [, clause, spec] = /^import\s+([\s\S]*?)\s+from\s+['"]([^'"]+)['"]/.exec(stmt);
    if (/^@(theme|docusaurus)\//.test(spec) || /\/components\//.test(spec)) continue;
    const abs = spec.startsWith('@site/') ? path.join(ctx.siteDir, spec.slice(6)) : path.resolve(path.dirname(ctx.file), spec);
    if (/\.(png|jpe?g|gif|webp|svg|mp4|webm|mov|pdf|zip)$/i.test(spec)) {
      const name = clause.trim();
      scope[name] = ctx.resolveAsset(abs) ?? spec;
      continue;
    }
    const mod = await ctx.loadModule(await findFile(abs));
    const def = /^(\w+)/.exec(clause);
    if (def && !clause.trim().startsWith('{')) scope[def[1]] = mod.default;
    for (const [, inner] of clause.matchAll(/\{([^}]*)\}/g)) {
      for (const part of inner.split(',').map((s) => s.trim()).filter(Boolean)) {
        const [orig, alias = orig] = part.split(/\s+as\s+/);
        scope[alias] = mod[orig];
      }
    }
  }
  return scope;
}

function evalExpr(expr, scope) {
  const src = expr.trim();
  if (src.startsWith('<')) return { jsx: src };
  const names = Object.keys(scope);
  return new Function(...names, `return (${src});`)(...names.map((n) => scope[n]));
}

function attrValue(attr, scope) {
  if (!attr) return undefined;
  if (attr.kind === 'bool') return true;
  if (attr.kind === 'string') return attr.value;
  return evalExpr(attr.value, scope);
}

const textOf = (value) => (value && typeof value === 'object' && 'jsx' in value ? jsxToText(value.jsx) : value);

async function convertBlock(text, ctx) {
  const out = [];
  const lines = text.split('\n');
  const starts = [];
  lines.reduce((pos, line) => (starts.push(pos), pos + line.length + 1), 0);
  const lineAt = (pos) => {
    let lo = 0;
    while (lo < starts.length - 1 && starts[lo + 1] <= pos) lo++;
    return lo;
  };

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const fence = FENCE.exec(line);
    if (fence) {
      let j = i + 1;
      while (j < lines.length) {
        const m = FENCE.exec(lines[j]);
        if (m && m[2][0] === fence[2][0] && m[2].length >= fence[2].length && !m[3].trim()) break;
        j++;
      }
      out.push(renderFence(lines.slice(i, j + 1), ctx));
      i = j;
      continue;
    }
    const t = line.trim();
    if (/^import\s/.test(t)) {
      while (i < lines.length && !/from\s+['"][^'"]+['"]/.test(lines[i]) && !/^import\s+['"]/.test(lines[i].trim())) i++;
      continue;
    }
    if (/^export\s+(const|default|function)\b/.test(t)) continue;
    const adm = /^:::(\w+)(?:\[(.*)\])?\s*$/.exec(t);
    if (adm) {
      let j = i + 1;
      let depth = 1;
      let inFence = null;
      for (; j < lines.length; j++) {
        const m = FENCE.exec(lines[j]);
        if (inFence) {
          if (m && m[2][0] === inFence[0] && m[2].length >= inFence.length && !m[3].trim()) inFence = null;
          continue;
        }
        if (m) { inFence = m[2]; continue; }
        if (/^:::\w/.test(lines[j].trim())) depth++;
        else if (lines[j].trim() === ':::' && --depth === 0) break;
      }
      const inner = await convertBlock(lines.slice(i + 1, j).join('\n'), ctx);
      const label = adm[2] || ADMONITION_LABELS[adm[1]] || adm[1];
      out.push(['', `**${label}**`, '', ...tidy(inner).split('\n')].map((l) => (l ? `> ${l}` : '>')).join('\n').replace(/^>\n/, ''));
      i = j;
      continue;
    }
    if (/^<[A-Z]/.test(t) && !/^<Term\b/.test(t)) {
      const at = starts[i] + line.indexOf('<');
      const tag = readOpenTag(text, at);
      let children = '';
      let end = tag.end;
      if (!tag.selfClosing) {
        const close = findClose(text, tag.name, tag.end);
        children = text.slice(tag.end, close.start);
        end = close.end;
      }
      out.push('', await renderComponent(tag, children, ctx), '');
      i = lineAt(end - 1);
      const rest = text.slice(end, starts[i] + lines[i].length);
      if (rest.trim()) out.push(inline(rest, ctx));
      continue;
    }
    out.push(inline(line, ctx));
  }
  return out.join('\n');
}

function renderFence(block, ctx) {
  const [, indent, mark, meta] = FENCE.exec(block[0]);
  const words = meta.trim();
  const lang = words.split(/\s+/)[0] || '';
  const title = /title=["']([^"']+)["']/.exec(words)?.[1];
  const body = block.slice(1, -1);
  if (lang === 'output') {
    const status = words.slice(6);
    const exit = /exit=(\d+)/.exec(status)?.[1];
    if (/(^|\s)empty(\s|$)/.test(status)) return `${indent}运行后没有输出。`;
    const label = /(^|\s)hang(\s|$)/.test(status) ? '输出（程序不会自己退出，按 Ctrl+C 结束）：'
      : exit && exit !== '0' ? `输出（退出码 ${exit}）：` : '输出：';
    return [`${indent}${label}`, '', `${indent}${mark}text`, ...body, `${indent}${mark}`].join('\n');
  }
  if (mark.length > 3) return block.join('\n');
  const head = `${indent}${mark}${lang}`;
  return [...(title ? [`${indent}\`${title}\`：`, ''] : []), head, ...body, block[block.length - 1]].join('\n');
}

function inline(line, ctx) {
  let s = line
    .replace(/<Term\s+tip=(?:"[^"]*"|'[^']*'|\{[^}]*\})\s*>([\s\S]*?)<\/Term>/g, '$1')
    .replace(/<(mark|span|u|small)\b[^>]*>([\s\S]*?)<\/\1>/g, '$2')
    .replace(/<(strong|b)>([\s\S]*?)<\/\1>/g, '**$2**')
    .replace(/<br\s*\/?>/g, '<br>')
    .replace(/\s+(style|className)=\{\{?[^}]*\}?\}/g, '')
    .replace(/^(#{1,6}\s.*?)\s*\{#[^}]+\}\s*$/, '$1');
  s = s.replace(/(!?)\[([^\]]*)\]\(([^)\s]+)((?:\s+"[^"]*")?)\)/g, (all, bang, label, href, title) => {
    const url = bang ? assetUrl(href, ctx) : linkUrl(href, ctx);
    return `${bang}[${label}](${url}${title})`;
  });
  return s;
}

function assetUrl(href, ctx) {
  if (/^[a-z][a-z0-9+.-]*:/i.test(href) || href.startsWith('#')) return href;
  if (href.startsWith('/')) return ctx.siteUrl + href;
  const abs = path.resolve(path.dirname(ctx.file), decodeURIComponent(href));
  return ctx.resolveAsset(abs) ?? href;
}

function linkUrl(href, ctx) {
  if (/^[a-z][a-z0-9+.-]*:/i.test(href)) return href;
  if (href.startsWith('#')) return ctx.pageUrl + href;
  const [p, hash] = href.split('#');
  const anchor = hash ? `#${hash}` : '';
  if (href.startsWith('/')) {
    if (/^\/(docs|blog)(\/|$)/.test(p) && !path.extname(p)) return `${ctx.siteUrl}${p.replace(/\/$/, '')}.md${anchor}`;
    return ctx.siteUrl + href;
  }
  const abs = path.resolve(path.dirname(ctx.file), decodeURIComponent(p));
  if (/\.mdx?$/.test(p)) {
    const url = ctx.pageUrlOf(abs);
    return url ? `${url}.md${anchor}` : href;
  }
  return ctx.resolveAsset(abs) ?? href;
}

async function renderComponent(tag, children, ctx) {
  const render = RENDERERS[tag.name];
  const props = {};
  for (const [k, a] of Object.entries(tag.attrs)) {
    if (k === 'children') continue;
    props[k] = a.kind === 'expr' && tag.name === 'BrowserOnly' ? undefined : attrValue(a, ctx.scope);
  }
  const inner = async () => tidy(await convertBlock(dedent(children), ctx));
  if (render) return render(props, inner, ctx);
  return children.trim() ? inner() : '';
}

let dataCache = new WeakMap();
async function data(ctx, rel) {
  if (!dataCache.has(ctx.loadModule)) dataCache.set(ctx.loadModule, new Map());
  const cache = dataCache.get(ctx.loadModule);
  if (!cache.has(rel)) cache.set(rel, ctx.loadModule(path.join(ctx.siteDir, rel)));
  return cache.get(rel);
}

const interactive = (ctx, what) => `（这里是${what}，请在网页上查看：${ctx.pageUrl}）`;

// 数据图：先写图里的数，再写图注（斜体），和网页上从上到下的顺序一致。
const figureText = (props, caption, body) => {
  const cap = [props.fig && `图 ${props.fig}`, caption.replace(/\s*\n\s*/g, ' ')].filter(Boolean).join('：');
  return [body, cap && `*${cap}*`].filter(Boolean).join('\n\n');
};

const RENDERERS = {
  ChapterNav: (props, inner, ctx) => `**${props.title ?? '章节导航'}**\n\n${(props.items ?? [])
    .map((item) => `- [${item.title}](${linkUrl(item.href, ctx)})${item.description ? `：${item.description}` : ''}`).join('\n')}`,
  Tabs: async (props, inner) => (props.title ? `**${props.title}**\n\n${await inner()}` : inner()),
  TabItem: async (props, inner) => `**${props.label ?? props.value}**\n\n${await inner()}`,
  ReadMore: async (props, inner) => `**${textOf(props.title) ?? props.label ?? '展开阅读'}**\n\n${await inner()}`,
  Details: async (props, inner) => inner(),
  CardGrid: (props, inner) => inner(),
  Card: async (props, inner) => {
    const title = [textOf(props.title), props.sub && `（${props.sub}）`].filter(Boolean).join('');
    return `**${title}**\n\n${await inner()}`;
  },
  SkillList: (props) => (props.items || []).map(([id, name]) => `- \`${id}\`：${name}`).join('\n'),
  LinkCallout: async (props, inner) => `${await inner()}\n\n[${props.linkText || props.label || props.href}](${props.href})`,
  LessonMeta: () => '',
  CourseHero: async (props, inner) => {
    const facts = [props.level && `难度：${props.level}`, props.lessonCount && `${props.lessonCount} 课`,
      props.sourceHref && `原课程：[${props.sourceLabel || 'Claude Academy'}](${props.sourceHref})`].filter(Boolean);
    return `${await inner()}\n\n${facts.join(' · ')}`;
  },
  DocCardList: (props, inner, ctx) => (ctx.childPages || [])
    .map((p) => `- [${p.title}](${p.url}.md)${p.description ? `：${p.description}` : ''}`).join('\n'),
  BrowserOnly: (props, inner, ctx) => interactive(ctx, '交互演示'),
  AgentLoopViz: (props, inner, ctx) => interactive(ctx, '分步动画'),
  GitWorkflowViz: (props, inner, ctx) => interactive(ctx, '交互演示'),
  CsvTable: (props) => {
    const rows = String(props.data || '').trim().split('\n').map((r) => r.split(',').map((c) => c.trim().replace(/\|/g, '\\|')));
    if (!rows.length) return '';
    return [rows[0], rows[0].map(() => '----'), ...rows.slice(1)].map((r) => `| ${r.join(' | ')} |`).join('\n');
  },
  ThemedImage: (props, inner, ctx) => {
    const src = props.sources?.light || props.sources?.dark;
    return src ? `![${props.alt || ''}](${assetUrl(src, ctx)})` : '';
  },
  LinkCard: async (props, inner, ctx) => {
    const card = resolveCard(props.href, {
      cards: (await data(ctx, 'src/data/linkCards.js')).default,
      posts: (await data(ctx, 'src/data/posts.js')).default,
      reposts: (await data(ctx, 'src/data/reposts.js')).default,
      swatches: {},
    });
    return `[${card.title}](${linkUrl(card.href, ctx)})（${card.site}）`;
  },
  FigCaption: async (props, inner) => `*${(await inner()).replace(/\s*\n\s*/g, ' ')}*`,
  VideoFigure: async (props, inner) => {
    const caption = (await inner()).replace(/\s*\n\s*/g, ' ');
    const label = [props.fig && `图 ${props.fig}`, caption].filter(Boolean).join('：') || '视频';
    const sides = props.sides?.length === 2 ? `（左：${props.sides[0]}，右：${props.sides[1]}）` : '';
    return `[视频：${label}](${props.src})${sides}${props.label ? ` — ${props.label}` : ''}`;
  },
  ScoreTable: async (props, inner) => {
    const head = [props.corner ?? '', ...(props.columns ?? [])];
    const table = [head, head.map(() => '----'), ...(props.rows ?? [])].map((r) => `| ${r.join(' | ')} |`).join('\n');
    return figureText(props, await inner(), table);
  },
  BarFigure: async (props, inner) => {
    const list = (props.bars ?? []).map((b) => `- ${b.name}：${b.value}${props.unit ?? '%'}`).join('\n');
    return figureText(props, await inner(), list);
  },
  RaceFigure: async (props, inner, ctx) => figureText(props, await inner(), props.label || interactive(ctx, '动画')),
  Diagram: async (props, inner, ctx) => {
    const svg = (await data(ctx, 'src/data/diagrams/index.js')).default[props.variant];
    const title = /<title[^>]*>([\s\S]*?)<\/title>/.exec(svg || '')?.[1]?.trim();
    const desc = /<desc[^>]*>([\s\S]*?)<\/desc>/.exec(svg || '')?.[1]?.trim();
    return `[图：${title || props.variant}]${desc ? ` ${desc}` : ''}`;
  },
  QuickCheck: (props) => quiz([{ text: props.question, options: props.options }], { heading: '快速检查' }),
  McpQuiz: (props) => quiz(props.questions || [], { heading: null }),
  McpWalkthrough: async (props, inner, ctx) => {
    const walk = (await data(ctx, 'src/data/mcpWalkthroughs/index.js')).default[props.variant];
    if (!walk) throw new Error(`McpWalkthrough 找不到 variant ${props.variant}`);
    return walk.steps.map((step, k) => {
      const parts = [`**${k + 1}. ${step.title}**`, ...blocks(step.body)];
      const code = walk.files?.[step.file];
      if (code != null && step.line) {
        const from = step.line, to = step.endLine ?? step.line;
        parts.push(`\`${step.file}\` 第 ${from === to ? from : `${from}–${to}`} 行：`, fenceOf(code.split('\n').slice(from - 1, to).join('\n'), langOf(step.file)));
      }
      return parts.join('\n\n');
    }).join('\n\n');
  },
  CodeWalkthrough: async (props, inner, ctx) => {
    const walk = (await data(ctx, 'src/data/codeWalkthroughs/index.js')).default[props.variant];
    if (!walk) throw new Error(`CodeWalkthrough 找不到 variant ${props.variant}`);
    const n = Math.min(Math.max(Number(props.step ?? 1), 1), walk.steps.length);
    return codeWalkthroughStep(walk.steps, n);
  },
};

function blocks(body = []) {
  return body.map((b) => {
    if (typeof b === 'string') return b;
    if (b.type === 'list') return b.items.map((item, i) => `${b.ordered ? `${i + 1}.` : '-'} ${item}`).join('\n');
    return b.text;
  });
}

export function codeWalkthroughStep(steps, n) {
  const snapshot = {};
  for (const step of steps.slice(0, n)) {
    for (const [file, content] of Object.entries(step.files || {})) {
      if (content === null) delete snapshot[file];
      else snapshot[file] = content;
    }
  }
  const step = steps[n - 1];
  const parts = [`**第 ${n} 步 · ${step.title}**`, ...blocks(step.body)];
  const range = ([from, to = from]) => (from === to ? `${from}` : `${from}–${to}`);
  const changedHere = (file) => Object.hasOwn(step.files || {}, file);
  if (step.lines?.length && step.file && snapshot[step.file] != null && !changedHere(step.file)) {
    const all = snapshot[step.file].split('\n');
    for (const [from, to = from] of step.lines) {
      parts.push(`\`${step.file}\` 第 ${range([from, to])} 行：`, fenceOf(all.slice(from - 1, to).join('\n'), langOf(step.file)));
    }
  } else {
    const changed = Object.keys(step.files || {}).filter((f) => snapshot[f] != null);
    const shown = step.file ? [step.file, ...changed.filter((f) => f !== step.file)] : changed;
    for (const file of shown) {
      if (snapshot[file] == null) continue;
      const focus = file === step.file && step.lines?.length ? `（重点看第 ${step.lines.map(range).join('、')} 行）` : '';
      parts.push(`\`${file}\`${focus}：`, fenceOf(snapshot[file], langOf(file)));
    }
  }
  for (const run of step.runs || []) {
    parts.push('```bash\n' + run.cmd + '\n```');
    if (run.output) parts.push(`输出${run.exit ? `（退出码 ${run.exit}）` : ''}：`, fenceOf(run.output, 'text'));
    else parts.push('运行后没有输出。');
  }
  return parts.join('\n\n');
}

function quiz(questions, { heading }) {
  const letters = 'ABCDEFGH';
  return questions.map((q, k) => {
    const options = (q.options || []).map((o) => (typeof o === 'string' ? { text: o } : o));
    const correct = options.findIndex((o, i) => o.correct || q.answer === i);
    const lines = [`**${heading ?? `第 ${k + 1} 题`}：** ${q.text}`, '', ...options.map((o, i) => `- ${letters[i]}. ${o.text}`)];
    if (correct >= 0) lines.push('', `答案：${letters[correct]}`);
    const explains = options.map((o, i) => (o.explain ? `- ${letters[i]}：${o.explain}` : null)).filter(Boolean);
    if (explains.length) lines.push('', ...explains);
    if (q.explain) lines.push('', `解析：${q.explain}`);
    return lines.join('\n');
  }).join('\n\n');
}

function tidy(text) {
  return mapProse(text, (t) => t.replace(/[ \t]+$/gm, (m, off, s) => (s[off - 1] && m === '  ' ? m : '')).replace(/\n{3,}/g, '\n\n'))
    .replace(/\n{3,}/g, '\n\n').trim();
}

function withHeader(md, ctx) {
  const meta = [`- 原文：<${ctx.pageUrl}>`];
  if (ctx.date) meta.push(`- 日期：${ctx.date}`);
  const description = ctx.description ?? ctx.frontMatter.description;
  const h1 = /^# .+$/m.exec(md);
  const startsWithH1 = h1 && md.slice(0, h1.index).trim() === '';
  const head = [`# ${startsWithH1 ? h1[0].slice(2) : ctx.title}`, '', ...(description ? [`> ${description}`, ''] : []), ...meta, '', '---', ''];
  const rest = startsWithH1 ? md.slice(h1.index + h1[0].length).replace(/^\n+/, '') : md;
  return `${head.join('\n')}\n${rest}\n`;
}
