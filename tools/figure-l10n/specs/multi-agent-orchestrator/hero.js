// 头图：标题和图中四个动作词换成中文，Claude Code、Codex 保留原像素。
// 标题下那道橙色笔触一起盖掉，渲染后由 underline.py 把原笔触缩放到“编排器”下面贴回去。
window.SPEC = { src: 'src/multi-agent-orchestrator/hero.jpg', items: [
  { r: [505, 110, 1500, 204], t: '如何从零构建', size: 80, weight: 600, anchor: 'middle', x: 1000, y: 150, color: '#0a0a0a' },
  { r: [505, 205, 1500, 310], t: '多 Agent 编排器', size: 80, weight: 600, anchor: 'middle', x: 1000, y: 244, color: '#0a0a0a' },
  { r: [878, 378, 1122, 422], t: '编排器', size: 38, weight: 500, anchor: 'middle' },
  { r: [712, 428, 786, 462], t: '注入', size: 28, weight: 500, anchor: 'middle', pad: 3 },
  { r: [830, 478, 942, 512], t: '消息', size: 28, weight: 500, anchor: 'middle', pad: 3 },
  { r: [1085, 478, 1175, 512], t: '持久化', size: 28, weight: 500, anchor: 'middle', pad: 3 },
  { r: [1220, 428, 1325, 462], t: '交接', size: 28, weight: 500, anchor: 'middle' },
]};
