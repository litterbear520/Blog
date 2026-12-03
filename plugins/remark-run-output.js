const bare = (meta) => (meta || '').replace(/"[^"]*"|'[^']*'/g, '');
const hasWord = (meta, word) => new RegExp(`(^|\\s)${word}(\\s|$)`).test(bare(meta));

export function parseStatus(meta) {
  if (hasWord(meta, 'hang')) return 'hang';
  if (hasWord(meta, 'empty')) return 'empty';
  const exit = bare(meta).match(/(?:^|\s)exit=(\d+)/);
  return exit ? `exit:${exit[1]}` : 'exit:0';
}

export function parseHighlight(meta) {
  const m = (meta || '').match(/\{([\d,\s-]+)\}/);
  if (!m) return undefined;
  const lines = new Set();
  m[1].split(',').forEach((part) => {
    const range = part.trim().match(/^(\d+)(?:-(\d+))?$/);
    if (!range) return;
    const from = Number(range[1]);
    const to = range[2] ? Number(range[2]) : from;
    for (let n = from; n <= to; n += 1) lines.add(n);
  });
  return lines.size ? [...lines].join(',') : undefined;
}

export function hasRunFlag(meta) {
  return hasWord(meta, 'run');
}

function walk(parent) {
  const children = parent.children;
  if (!Array.isArray(children)) return;
  for (let i = 0; i < children.length; i += 1) {
    const node = children[i];
    if (node.type === 'code' && hasRunFlag(node.meta)) {
      const next = children[i + 1];
      if (next && next.type === 'code' && next.lang === 'output') {
        node.data = node.data || {};
        const highlight = parseHighlight(next.meta);
        node.data.hProperties = {
          ...(node.data.hProperties || {}),
          'data-output': next.value,
          'data-output-status': parseStatus(next.meta),
          ...(highlight ? {'data-output-highlight': highlight} : {}),
        };
        children.splice(i + 1, 1);
      }
    }
    walk(node);
  }
}

export default function remarkRunOutput() {
  return (tree) => {
    walk(tree);
  };
}
