// 跟 Claude 说话就像跟同事说话：一只纸白对话气泡和一只墨线气泡错开叠放，像一来一回的两句话
// 圆角矩形的气泡，尾巴从底边伸出；tail 给尾巴在底边的起点和尖的位置
function bubble(x0, y0, x1, y1, r, tail) {
  const pts = [];
  const corner = (cx, cy, a0) => {
    for (let a = a0; a <= a0 + 90; a += 30) {
      const t = (a * Math.PI) / 180;
      pts.push([cx + r * Math.cos(t), cy + r * Math.sin(t)]);
    }
  };
  corner(x0 + r, y0 + r, 180);
  corner(x1 - r, y0 + r, 270);
  corner(x1 - r, y1 - r, 0);
  const [ta, tb, tip] = tail;
  pts.push([Math.max(ta, tb), y1], tip, [Math.min(ta, tb), y1]);
  corner(x0 + r, y1 - r, 90);
  return pts;
}

module.exports = {
  swatch: 'fig',
  seed: 7,
  draw(d) {
    d.at({ x: 505, y: 495, s: 1.06 }, () => {
      d.cut(bubble(-60, -40, 410, 300, 70, [250, 170, [330, 420]]), { amp: 5 });
      d.brush(bubble(-410, -330, 120, 20, 80, [-200, -280, [-330, 140]]), { w: 20, amp: 2, closed: true, smooth: false });
      [70, 175, 280].forEach((x) => d.dot(x, 130, 26));
    });
  },
};
