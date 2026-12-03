module.exports = {
  swatch: 'oat',
  seed: 11,
  draw(d, m) {
    d.at({ x: 500, y: 460, s: 1.2 }, () => {
      m.screen(d);
      d.link([[-230, 80], [-80, -70], [70, 10], [230, -140]], { r: 26 });
    });
  },
};
