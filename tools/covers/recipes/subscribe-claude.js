module.exports = {
  swatch: 'peach',
  seed: 7,
  draw(d, m) {
    d.at({ x: 580, y: 385, s: 0.95, rot: 6 }, () => {
      d.cut(d.rect(-370, -230, 740, 460), { amp: 5, color: d.tint });
    });
    d.at({ x: 450, y: 580, s: 1.05, rot: -10 }, () => {
      d.cut(d.rect(-370, -230, 740, 460), { amp: 5 });
      d.brush([[-366, -110], [366, -110]], { w: 20, amp: 1.5 });
      d.brush(d.rect(-250, -75, 130, 100), { w: 20, amp: 1, closed: true, smooth: false });
    });
  },
};
