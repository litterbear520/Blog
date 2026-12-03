module.exports = {
  swatch: 'olive',
  seed: 7,
  draw(d, m) {
    d.at({ x: 370, y: 520, rot: -2 }, () => m.shape(d, { kind: 'square', size: 630 }));
    d.at({ x: 845, y: 220, rot: 6 }, () => m.shape(d, { kind: 'tri', size: 240, color: d.tint }));
    d.at({ x: 845, y: 790 }, () => m.shape(d, { kind: 'disc', size: 250 }));
    d.dot(410, 520, 34);
    d.arrow([[465, 480], [600, 350], [815, 275]], { head: 44 });
    d.arrow([[465, 560], [610, 700], [805, 775]], { head: 44 });
  },
};
