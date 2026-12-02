// 图 3：RPC 执行树。Coordinator、Worker A/B、(Run #1)/(Run #2) 保留原像素。
window.SPEC = { src: 'src/multi-agent-orchestrator/fig03.jpg', items: [
  { r: [285, 55, 1090, 110], t: 'RPC 执行树（T3 Code 的做法）', size: 50, weight: 500, anchor: 'middle' },
  { r: [555, 230, 822, 258], t: '被迫转达所有消息', size: 22, weight: 500, anchor: 'middle' },
  { r: [160, 335, 420, 415], t: '1. 遇到问题卡住\n→ 返回并退出', size: 32, weight: 500, lh: 1.25 },
  { r: [740, 335, 1030, 418], t: '2. 带着答案新起\n一个 Worker A', size: 32, weight: 500, lh: 1.25 },
  { r: [237, 598, 357, 620], t: '退出并销毁', size: 20, weight: 500, anchor: 'middle', bg: '#e9eaea', color: '#202020' },
  { r: [620, 598, 756, 620], t: '新实例', size: 20, weight: 500, anchor: 'middle', bg: '#eaebeb', color: '#101010' },
  { r: [840, 588, 1012, 618], t: '没有直连', size: 24, weight: 500, anchor: 'middle' },
  { r: [110, 680, 1268, 728], t: '每问一次就多一次 RPC 调用 → 主线程的上下文不断膨胀', size: 38, weight: 500, anchor: 'middle' },
]};
