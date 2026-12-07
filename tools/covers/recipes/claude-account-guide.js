module.exports = {
  swatch: 'oat',
  seed: 42,
  draw(d, m) {
    d.at({ x: 500, y: 500, s: 1.45 }, () => m.lock(d));
  },
};
