module.exports = {
  swatch: 'peach',
  seed: 5,
  draw(d, m) {
    const ax = 455, top = 62, base = 922, half = 425, gap = 30, n = 6;
    const h = (base - top - gap * (n - 1)) / n;
    const hw = y => ((y - top) / (base - top)) * half;
    for (let i = 0; i < n; i++) {
      const y0 = top + i * (h + gap), y1 = y0 + h;
      const pts = i === 0
        ? [[ax, y0], [ax + hw(y1), y1], [ax - hw(y1), y1]]
        : [[ax - hw(y0), y0], [ax + hw(y0), y0], [ax + hw(y1), y1], [ax - hw(y1), y1]];
      d.cut(pts, { amp: 4, color: i === 2 ? d.tint : undefined });
    }
    d.arrow([[715, 875], [900, 520], [610, 140]], { head: 40 });
  },
};
