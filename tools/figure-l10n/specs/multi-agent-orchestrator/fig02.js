// 图 2：模型怎样调用编排器。MCP、CLI、Skill、LLM、T3 Code、Orca、delegate_task、get_status、ENV: Agent ID、命令行保留原像素。
window.SPEC = { src: 'src/multi-agent-orchestrator/fig02.jpg', items: [
  { r: [95, 40, 1285, 95], t: '模型怎样调用编排器：MCP 与 CLI + Skill', size: 48, weight: 700, anchor: 'middle' },
  { r: [246, 247, 484, 272], t: '工具 schema 已载入', size: 23, weight: 500, anchor: 'middle', bg: '#ffffff' },
  { r: [108, 328, 168, 356], t: '调用 1', size: 24, weight: 500, anchor: 'middle' },
  { r: [215, 328, 268, 356], t: '等待', size: 24, weight: 500, anchor: 'middle' },
  { r: [283, 328, 343, 356], t: '调用 2', size: 24, weight: 500, anchor: 'middle' },
  { r: [390, 328, 443, 356], t: '等待', size: 24, weight: 500, anchor: 'middle' },
  { r: [457, 328, 520, 356], t: '调用 3', size: 24, weight: 500, anchor: 'middle' },
  { r: [565, 328, 618, 356], t: '等待', size: 24, weight: 500, anchor: 'middle' },
  { r: [265, 410, 465, 455], t: 'MCP 服务器', size: 36, weight: 600, anchor: 'middle' },
  { r: [255, 540, 475, 585], t: '编排器', size: 36, weight: 600, anchor: 'middle' },
  { r: [180, 665, 580, 700], t: 'schema 严格，可靠性高', size: 28, weight: 500 },
  { r: [180, 705, 505, 740], t: '每次调用都是一次 LLM 往返', size: 28, weight: 500 },
  // 便签上的 Skill 保留原像素，只换下一行的 Manual
  { r: [783, 244, 895, 278], t: '手册', size: 32, weight: 600, anchor: 'middle' },
  { r: [925, 222, 1060, 280], t: '1. 告诉 LLM\n怎么调用', size: 24, weight: 500, lh: 1.2 },
  { r: [1052, 305, 1305, 336], t: '2. 把 CLI 写进 Bash', size: 24, weight: 500 },
  { r: [895, 398, 1150, 440], t: '一次 Bash 调用', size: 34, weight: 600, anchor: 'middle' },
  { r: [1102, 510, 1285, 545], t: '一次派出 3 个任务', size: 26, weight: 500 },
  { r: [910, 585, 1135, 630], t: '编排器', size: 36, weight: 600, anchor: 'middle' },
  { r: [818, 665, 1275, 700], t: '用管道一次分出多个任务，上下文开销低', size: 28, weight: 500 },
  { r: [818, 705, 1075, 740], t: 'CLI 命令字符串可能写错', size: 28, weight: 500 },
]};
