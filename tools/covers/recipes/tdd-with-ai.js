module.exports = {
  swatch: 'fig',
  seed: 8,
  draw(d, m) {
    d.at({ x: 430, y: 500, s: 1.42, rot: -3 }, () => m.doc(d));
    d.brush([[290, 520], [430, 670], [830, 230]], { w: 34, amp: 1.5, smooth: false });
  },
};
