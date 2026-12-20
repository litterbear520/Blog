/**
 * 插件排在 Docusaurus 默认插件之后，本地图片已被 transformImage 换成 JSX 的 <img>，
 * 外链图片仍是 image 节点，两种都处理。
 */

export const LEAD_BLOCKS = 4;

const isSkipped = (node) =>
  node.type === 'mdxjsEsm' ||
  node.type === 'mdxFlowExpression' ||
  node.type === 'yaml' ||
  (node.type === 'heading' && node.depth === 1);

const isJsx = (node, name) =>
  (node.type === 'mdxJsxTextElement' || node.type === 'mdxJsxFlowElement') && node.name === name;

const isImage = (node) => node.type === 'image' || isJsx(node, 'img');

// 开头先出现的是视频（VideoFigure），首屏主角就是它，后面的图不再抢优先级
function findLeadMedia(node) {
  if (isImage(node) || isJsx(node, 'VideoFigure')) return node;
  for (const child of node.children || []) {
    const found = findLeadMedia(child);
    if (found) return found;
  }
  return null;
}

function markEager(node) {
  if (node.type === 'image') {
    node.data = node.data || {};
    node.data.hProperties = { ...node.data.hProperties, loading: 'eager', fetchPriority: 'high' };
    return;
  }
  const attrs = node.attributes.filter((a) => a.name !== 'loading' && a.name !== 'fetchPriority');
  attrs.push(
    { type: 'mdxJsxAttribute', name: 'loading', value: 'eager' },
    { type: 'mdxJsxAttribute', name: 'fetchPriority', value: 'high' },
  );
  node.attributes = attrs;
}

export default function remarkEagerLeadImage() {
  return (tree) => {
    let blocks = 0;
    for (const node of tree.children) {
      if (isSkipped(node)) continue;
      blocks += 1;
      if (blocks > LEAD_BLOCKS) return;
      const media = findLeadMedia(node);
      if (media) {
        if (isImage(media)) markEager(media);
        return;
      }
    }
  };
}
