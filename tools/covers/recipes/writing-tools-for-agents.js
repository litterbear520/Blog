module.exports = {
  swatch: 'cactus',
  seed: 9,
  draw(d, m) {
    d.at({ x: 500, y: 520, s: 1.25 }, () => {
      m.window(d);
      d.link([[-250, 170], [-110, 40], [20, 90], [140, -40], [250, -110]], { r: 26 });
    });
  },
};
