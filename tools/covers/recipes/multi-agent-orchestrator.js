module.exports = {
  swatch: 'fig',
  seed: 7,
  draw(d, m) {
    d.cut([[60, 70], [935, 90], [920, 505], [75, 490]]);
    d.at({ x: 245, y: 775, s: 1.07, rot: -4 }, () => m.shape(d, { kind: 'square', size: 300 }));
    d.at({ x: 760, y: 775, s: 1.07, rot: 0 }, () => m.shape(d, { kind: 'disc', size: 300 }));
    d.link([[245, 700], [500, 250], [760, 700]], { r: 30, smooth: false });
    d.dashed([[430, 800], [548, 800]], { dash: 30, gap: 26 });
    d.arrow([[540, 800], [585, 800]], { head: 36 });
  },
};
