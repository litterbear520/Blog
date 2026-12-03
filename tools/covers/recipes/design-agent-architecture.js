module.exports = {
  swatch: 'mineral',
  seed: 5,
  draw(d, m) {
    const cx = 420;
    const cy = 500;
    d.disc(cx, cy, 345, { sides: 11 });
    d.disc(cx, cy, 228, { sides: 10, color: d.tint });
    d.disc(cx, cy, 112, { sides: 9 });
    d.arrow([[935, 330], [575, 440]], { head: 42 });
    d.arrow([[575, 565], [935, 675]], { head: 42 });
  },
};
