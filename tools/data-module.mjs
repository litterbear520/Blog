import { existsSync, readFileSync, statSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';

const toDataURL = (text) => `data:text/javascript;base64,${Buffer.from(text).toString('base64')}`;

export function resolveSpecifier(fromFile, spec) {
  const base = resolve(dirname(fromFile), spec);
  for (const candidate of [base, `${base}.js`, `${base}.mjs`, join(base, 'index.js')]) {
    if (existsSync(candidate) && statSync(candidate).isFile()) return candidate;
  }
  throw new Error(`${fromFile} 引用的 ${spec} 找不到`);
}

export function headerEnd(text) {
  let pos = 0;
  let inStatement = false;
  let inComment = false;
  for (const line of text.split('\n')) {
    const t = line.trim();
    const next = pos + line.length + 1;
    if (inComment) {
      if (t.includes('*/')) inComment = false;
    } else if (inStatement) {
      if (/\bfrom\s*['"][^'"]+['"]/.test(t) || /^['"][^'"]+['"];?$/.test(t) || /^\}\s*;?$/.test(t)) inStatement = false;
    } else if (t === '' || t.startsWith('//')) {
    } else if (t.startsWith('/*')) {
      if (!t.includes('*/')) inComment = true;
    } else if (/^import\b/.test(t) || /^export\s*[{*]/.test(t)) {
      const done = /\bfrom\s*['"][^'"]+['"]/.test(t) || /^import\s*['"][^'"]+['"]/.test(t) || /^export\s*\{[^}]*\}\s*;?$/.test(t);
      if (!done) inStatement = true;
    } else {
      return pos;
    }
    pos = next;
  }
  return text.length;
}

const RELATIVE = /(\bfrom\s*|^\s*import\s*)(['"])(\.{1,2}\/[^'"]+)\2/gm;

export function dataModuleURL(file, cache = new Map()) {
  const abs = resolve(file);
  if (cache.has(abs)) return cache.get(abs);
  const text = readFileSync(abs, 'utf8');
  const end = headerEnd(text);
  const header = text.slice(0, end).replace(RELATIVE, (_, lead, quote, spec) => (
    `${lead}${quote}${dataModuleURL(resolveSpecifier(abs, spec), cache)}${quote}`
  ));
  const url = toDataURL(header + text.slice(end));
  cache.set(abs, url);
  return url;
}

export async function importDataModule(file) {
  return import(dataModuleURL(file));
}
