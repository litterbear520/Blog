module.exports = {
  swatch: 'oat',
  seed: 5,
  draw(d, m) {
    d.at({ x: 450, y: 430, s: 1.08, rot: -3 }, () => {
      m.window(d);
      d.link([[-290, 60], [-210, -80], [-130, 30], [110, 110]], { r: 30 });
    });
    d.at({ x: 640, y: 610, s: 0.95, rot: 0 }, () => m.magnifier(d, { lens: false }));
  },
};
