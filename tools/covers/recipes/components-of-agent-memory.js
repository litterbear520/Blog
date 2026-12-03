module.exports = {
  swatch: 'heather',
  seed: 7,
  draw(d) {
    const O = [500, 505], R = 445, I = [705, 395], r = 365;
    const inside = (p, c, rr) => Math.hypot(p[0] - c[0], p[1] - c[1]) < rr;
    const outer = [];
    for (let k = 0; k <= 360; k += 2) {
      const a = (k * Math.PI) / 180, p = [O[0] + R * Math.cos(a), O[1] + R * Math.sin(a)];
      if (!inside(p, I, r)) outer.push(p);
    }
    let cut = 0;
    for (let i = 1; i < outer.length; i++) if (Math.hypot(outer[i][0] - outer[i - 1][0], outer[i][1] - outer[i - 1][1]) > 40) cut = i;
    const arc = outer.slice(cut).concat(outer.slice(0, cut));
    const a0 = arc[0], a1 = arc[arc.length - 1];
    const ang = p => Math.atan2(p[1] - I[1], p[0] - I[0]);
    let t0 = ang(a1), t1 = ang(a0);
    if (t1 < t0) t1 += 2 * Math.PI;
    let inner = [];
    for (let i = 1; i < 9; i++) inner.push([I[0] + r * Math.cos(t0 + ((t1 - t0) * i) / 9), I[1] + r * Math.sin(t0 + ((t1 - t0) * i) / 9)]);
    if (!inside(inner[4], O, R)) {
      t1 -= 2 * Math.PI; inner = [];
      for (let i = 1; i < 9; i++) inner.push([I[0] + r * Math.cos(t0 + ((t1 - t0) * i) / 9), I[1] + r * Math.sin(t0 + ((t1 - t0) * i) / 9)]);
    }
    const step = Math.max(1, Math.floor(arc.length / 11));
    const outerPts = arc.filter((_, i) => i % step === 0 || i === arc.length - 1);
    d.cut(outerPts.concat(inner), { amp: 5 });
    const N = [[205, 425], [300, 670], [480, 820], [395, 505], [640, 715], [815, 805]];
    d.link([N[0], N[3], N[1], N[0]], { r: 26, dots: 'all', smooth: false });
    d.link([N[1], N[2], N[4], N[3]], { r: 26, dots: 'all', smooth: false });
    d.link([N[4], N[5]], { r: 26, dots: 'all' });
  },
};
