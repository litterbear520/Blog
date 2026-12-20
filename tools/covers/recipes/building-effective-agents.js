module.exports = {
  swatch: 'olive',
  seed: 3,
  draw(d, m) {
    d.at({ x: 190, y: 620, rot: -4 }, () => m.shape(d, { kind: 'square', size: 240 }));
    d.at({ x: 500, y: 620 }, () => m.shape(d, { kind: 'disc', size: 260 }));
    d.at({ x: 810, y: 630, rot: 3 }, () => m.shape(d, { kind: 'tri', size: 260 }));
    d.link([[190, 620], [500, 620], [810, 650]], { r: 28 });
    d.arrow([[810, 450], [785, 260], [500, 165], [215, 260], [190, 450]], { head: 40 });
  },
};
