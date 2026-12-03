module.exports = {
  swatch: 'heather',
  seed: 55,
  draw(d, m) {
    const x0 = 80, x1 = 900, base = 900, n = 4;
    const sw = (x1 - x0) / n, rise = 165;
    const poly = [[x0, base]];
    for (let i = 0; i < n; i++) {
      const y = base - 150 - rise * i + (i === 0 ? 0 : 0);
      poly.push([x0 + sw * i, y], [x0 + sw * (i + 1), y]);
    }
    poly.push([x1, base]);
    d.cut(poly, { amp: 5 });
    const fx = x1 - 40, top = base - 150 - rise * (n - 1);
    d.cut([[fx - 8, 50], [fx + 90, 95], [fx - 8, 150]], { amp: 3 });
    d.brush([[fx, top - 30], [fx + 2, 40]], { amp: 1 });
    const land = (i) => [x0 + sw * i + sw * 0.3, base - 150 - rise * i];
    const start = land(0);
    d.dot(start[0], start[1] - 50, 26);
    let from = [start[0] + 30, start[1] - 90];
    [1, 2, 3].forEach((i) => {
      const to = land(i);
      const peak = Math.min(from[1], to[1]) - 150;
      d.brush([from, [from[0] + 20, peak + 30], [(from[0] + to[0]) / 2 + 20, peak], [to[0] - 10, peak + 50], [to[0], to[1] - 30]], { amp: 1.5, taper: 0.05 });
      from = [to[0], to[1] - 30];
    });
  },
};
