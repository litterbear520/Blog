module.exports = {
  swatch: 'plum',
  seed: 23,
  draw(d, m) {
    const x0 = 70, w = 188, gap = 36, base = 940;
    const heights = [240, 420, 610, 850];
    heights.forEach((h, i) => {
      const x = x0 + (w + gap) * i;
      d.cut(d.rect(x, base - h, w, h), { amp: 5 });
    });
    const cx = x0 + (w + gap) * 2 + w / 2;
    d.arrow([[140, 540], [160, 280], [320, 110], [510, 110], [cx, 290]], { head: 46 });
  },
};
