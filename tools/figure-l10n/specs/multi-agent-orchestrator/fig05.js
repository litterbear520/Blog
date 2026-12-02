// 图 5：状态容错。T3 Code、Transactional Outbox、Orca、Task、Dispatch、Worker A/B 和编号保留原像素。
window.SPEC = { src: 'src/multi-agent-orchestrator/fig05.jpg', items: [
  { r: [130, 55, 1245, 110], t: '状态容错：Outbox 与 Task / Dispatch', size: 48, weight: 700, anchor: 'middle' },
  { r: [85, 175, 650, 222], t: 'T3 Code：Transactional Outbox', size: 38, weight: 600, anchor: 'middle' },
  { r: [145, 225, 590, 262], t: '崩溃时不留下僵尸任务', size: 28, weight: 500, anchor: 'middle' },
  { r: [210, 310, 525, 345], t: '同一个数据库事务', size: 28, weight: 500, anchor: 'middle' },
  // Task = running 里的 Task 和等号保留，只换 running
  { r: [231, 385, 340, 420], t: '运行中', size: 28, weight: 500 },
  { r: [385, 375, 605, 435], t: 'Outbox：\n启动命令', size: 26, weight: 500, anchor: 'middle', lh: 1.25 },
  { r: [378, 512, 625, 548], t: '后台循环', size: 30, weight: 500 },
  // 椭圆里分两行遮盖，免得方形遮盖切到椭圆边框
  { r: [268, 609, 456, 642], t: '启动 Agent', size: 30, weight: 500, anchor: 'middle', bg: '#e09b7a', patch: [268, 609, 456, 642] },
  { r: [300, 644, 425, 679], t: '进程', size: 30, weight: 500, anchor: 'middle', bg: '#e09b7a', patch: [300, 644, 425, 679] },
  { r: [503, 655, 635, 720], t: '不怕崩溃\n各端同步', size: 26, weight: 500, anchor: 'middle', lh: 1.25 },
  { r: [806, 175, 1235, 222], t: 'Orca：Task 与 Dispatch', size: 38, weight: 600, anchor: 'middle' },
  { r: [760, 225, 1285, 262], t: '挡住过期 Worker 的覆盖写入', size: 28, weight: 500, anchor: 'middle' },
  { r: [870, 365, 1170, 400], t: '（当前：Dispatch #2）', size: 28, weight: 500, anchor: 'middle' },
  { r: [740, 478, 860, 545], t: '已过期\n→ 丢弃', size: 26, weight: 500, anchor: 'middle', lh: 1.25 },
  { r: [1200, 495, 1330, 528], t: '接收', size: 28, weight: 500 },
]};
