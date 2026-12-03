module.exports = {
  swatch: 'sky',
  seed: 7,
  draw(d, m) {
    d.cut([[60, 450], [380, 450], [440, 935], [60, 935]]);
    d.cut([[622, 220], [940, 220], [940, 935], [555, 935]]);

    const L0 = [250, 452], L1 = [730, 152];
    const dx = L1[0] - L0[0], dy = L1[1] - L0[1];
    const len = Math.hypot(dx, dy);
    const ux = dx / len, uy = dy / len;
    const px = uy * 34, py = -ux * 34;
    const A = [L0[0] + px, L0[1] + py], B = [L1[0] + px, L1[1] + py];
    d.brush([[A[0] + px, A[1] + py], [B[0] + px, B[1] + py]]);
    d.brush([[A[0] - px, A[1] - py], [B[0] - px, B[1] - py]]);
    for (let t = 70; t < len - 30; t += 72) {
      const cx = A[0] + ux * t, cy = A[1] + uy * t;
      d.brush([[cx + px, cy + py], [cx - px, cy - py]]);
    }

    d.arrow([[498, 470], [498, 880]]);
  },
};
