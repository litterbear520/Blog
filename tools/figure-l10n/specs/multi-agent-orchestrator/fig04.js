// 图 4：持久化 Mailbox 队列。Worker A/B、Coordinator、Mailbox 保留英文。
window.SPEC = { src: 'src/multi-agent-orchestrator/fig04.jpg', items: [
  { r: [215, 45, 1160, 100], t: '持久化 Mailbox 队列（Orca 的做法）', size: 50, weight: 500, anchor: 'middle' },
  { r: [585, 200, 795, 240], t: '（不受打扰）', size: 30, weight: 500, anchor: 'middle' },
  { r: [80, 395, 270, 435], t: '（持久运行）', size: 30, weight: 500, anchor: 'middle' },
  { r: [72, 490, 272, 538], pad: 3, t: '原地挂起\n→ 被唤醒后接着干', size: 19, weight: 500, anchor: 'middle', lh: 1.25, bg: '#e4e9f1', color: '#101218' },
  { r: [1112, 425, 1300, 465], t: '（持久运行）', size: 30, weight: 500, anchor: 'middle' },
  { r: [1106, 490, 1306, 514], pad: 2, t: '空闲时读取队列', size: 20, weight: 500, anchor: 'middle', bg: '#e8eef5', color: '#101218' },
  { r: [335, 305, 490, 372], t: '1. 发出问题\n并挂起', size: 26, weight: 500, lh: 1.25 },
  // 原文第二行右边紧挨 Worker B 方框的左上角，分两项遮盖，免得切掉方框
  { r: [885, 303, 1125, 340], t: '2. 排队，等对方', size: 26, weight: 500, anchor: 'middle' },
  { r: [925, 340, 1052, 372], t: '空闲时送达', size: 26, weight: 500, anchor: 'middle', pad: 3 },
  { r: [890, 532, 1065, 565], t: '3. 发回答复', size: 26, weight: 500 },
  { r: [340, 532, 480, 600], t: '4. 原地\n唤醒 A', size: 26, weight: 500, anchor: 'middle', lh: 1.25 },
  { r: [575, 325, 805, 368], t: '编排器', size: 34, weight: 600, anchor: 'middle' },
  { r: [600, 475, 780, 505], t: 'Mailbox 队列', size: 24, weight: 500, anchor: 'middle' },
  { r: [530, 565, 852, 588], pad: 2, t: '路由 · 排队 · 挂起 · 唤醒', size: 20, weight: 500, anchor: 'middle', bg: '#fbe3d8', color: '#1a0e08' },
  { r: [100, 675, 1280, 725], t: '不用重启：路由、排队和唤醒都由编排器负责', size: 38, weight: 500, anchor: 'middle' },
]};
