module.exports = {
  swatch: 'olive',
  seed: 5,
  draw(d, m) {
    d.at({ x: 645, y: 560, s: 1.28, rot: 3 }, () => m.lock(d));

    d.link([[95, 880], [240, 680], [90, 450], [225, 230]], { r: 26 });
    d.arrow([[262, 285], [460, 620]]);
  },
};
