// 图 1：MCP 与 ACP 方向相反。MCP、ACP、产品名、delegate_task 保留原像素。
window.SPEC = { src: 'src/multi-agent-orchestrator-2/fig01.jpg', items: [
  { r: [148, 50, 1228, 112], t: 'MCP 与 ACP：方向相反的两种协议', size: 54, weight: 700, anchor: 'middle' },
  { r: [155, 200, 378, 243], t: '编排器', size: 38, weight: 600, anchor: 'middle' },
  { r: [978, 200, 1245, 243], t: '原生 Harness', size: 36, weight: 600, anchor: 'middle' },
  { r: [555, 198, 822, 262], t: '第一篇：把能力\n开放给模型', size: 26, weight: 500, anchor: 'middle', lh: 1.2 },
  { r: [597, 308, 842, 335], t: '（向外的工具调用）', size: 24, weight: 500, bg: '#fde9a8', dx: -8, pad: 2 },
  { r: [182, 366, 352, 400], t: 'MCP 服务器', size: 29, weight: 500, anchor: 'middle', bg: '#ffffff' },
  { r: [998, 366, 1248, 400], t: '模型调用工具', size: 29, weight: 500, anchor: 'middle', bg: '#ffffff' },
  { r: [697, 395, 862, 428], t: '/ 读取状态', size: 26, weight: 500 },
  { r: [592, 516, 850, 547], t: '（向下的控制）', size: 24, weight: 500, dx: -8, pad: 2 },
  { r: [188, 560, 345, 593], t: 'ACP 客户端', size: 29, weight: 500, anchor: 'middle', bg: '#ffffff' },
  { r: [998, 558, 1242, 593], t: '受控的 Agent', size: 29, weight: 500, anchor: 'middle', bg: '#ffffff' },
  { r: [485, 618, 892, 652], t: '启动 / 干预 / 审批 / 流式输出', size: 27, weight: 500, anchor: 'middle' },
  { r: [460, 680, 915, 708], t: '第二篇：驱动和控制底层 harness', size: 22, weight: 500, anchor: 'middle' },
]};
