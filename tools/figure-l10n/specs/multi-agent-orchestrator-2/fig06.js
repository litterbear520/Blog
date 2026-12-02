// 图 6：编排层的外层沙箱与原生沙箱。Claude Code、ACP、Worktree A/B、API、Git 保留原像素。
window.SPEC = { src: 'src/multi-agent-orchestrator-2/fig06.jpg', items: [
  { r: [60, 52, 1325, 115], t: '编排层的外层沙箱与原生沙箱', size: 54, weight: 700, anchor: 'middle' },
  { r: [465, 188, 1248, 228], t: '编排层的外层沙箱（项目边界）', size: 32, weight: 600, anchor: 'middle' },
  { r: [720, 258, 1000, 295], t: '统一的审批界面', size: 30, weight: 600, anchor: 'middle' },
  { r: [662, 335, 1064, 370], t: '拦截下来的权限请求（ACP）', size: 26, weight: 500, anchor: 'middle' },
  { r: [470, 412, 815, 448], t: '写代码的容器（读写）', size: 28, weight: 600, anchor: 'middle' },
  { r: [900, 412, 1268, 448], t: '做审查的容器（只读）', size: 28, weight: 600, anchor: 'middle' },
  { r: [575, 522, 712, 560], t: '沙箱', size: 30, weight: 600, anchor: 'middle' },
  // Open 换成“开源”，CLI 保留原像素
  { r: [1015, 482, 1094, 522], t: '开源', size: 30, weight: 600, anchor: 'end', pad: 3 },
  { r: [943, 522, 1262, 560], t: '（沙箱很弱或没有）', size: 27, weight: 500, anchor: 'middle' },
  { r: [690, 595, 760, 632], t: '（读写）', size: 26, weight: 500, dx: -6 },
  { r: [1126, 595, 1194, 632], t: '（只读）', size: 24, weight: 500, dx: -10 },
  { r: [245, 378, 398, 450], t: '凭据\n代理', size: 30, weight: 600, anchor: 'middle', lh: 1.15 },
  { r: [55, 440, 172, 508], t: '外部\nAPI', size: 28, weight: 500, anchor: 'middle', lh: 1.15 },
  { r: [242, 522, 390, 590], t: 'API 密钥 /\nGit token', size: 26, weight: 500, anchor: 'middle', lh: 1.2 },
  { r: [228, 612, 398, 672], t: '不会注入到\nWorker 里', size: 23, weight: 500, anchor: 'middle', lh: 1.2, pad: 2 },
]};
