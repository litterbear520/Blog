// 头图：标题和图中文字换成中文，Claude Code、Codex 保留原像素。
// “外层沙箱”比 Outer Sandbox 短，标签后面空出的一段虚线由 dashfill.py 从同一条虚线上复制补齐。
// 标题下那道橙色笔触一起盖掉，渲染后由 ../multi-agent-orchestrator/underline.py 缩放到“生产”下面贴回去（参数见 SOURCES.md）。
window.SPEC = { src: 'src/multi-agent-orchestrator-2/hero.jpg', items: [
  { r: [480, 75, 1440, 150], t: '多 Agent 编排器', size: 64, weight: 600, anchor: 'middle', x: 960, y: 112, color: '#0a0a0a' },
  { r: [480, 152, 1440, 240], t: '从 Demo 到生产（下）', size: 64, weight: 600, anchor: 'middle', x: 960, y: 188, color: '#0a0a0a' },
  { r: [676, 272, 875, 305], t: '外层沙箱', size: 28, weight: 500 },
  { r: [870, 335, 1080, 378], t: '编排器', size: 34, weight: 500, anchor: 'middle' },
  { r: [788, 407, 840, 428], t: '驱动', size: 22, weight: 500, anchor: 'middle', bg: '#dde4f0', pad: 1 },
  { r: [871, 407, 938, 428], t: '隔离', size: 22, weight: 500, anchor: 'middle', bg: '#dde4f0', pad: 1 },
  { r: [968, 407, 1043, 428], t: '管控', size: 22, weight: 500, anchor: 'middle', bg: '#dde4f0', pad: 1 },
  { r: [1074, 407, 1161, 428], t: '沙箱', size: 22, weight: 500, anchor: 'middle', bg: '#dde4f0', pad: 1 },
  { r: [640, 578, 705, 608], t: '代理', size: 24, weight: 500, bg: '#f9ecb7', pad: 2 },
]};
