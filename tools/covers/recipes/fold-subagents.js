module.exports = {
  swatch: 'oat',
  seed: 7,
  draw(d, m) {
    d.disc(395, 520, 345, { sides: 11 });
    [[190, -6], [465, 4], [740, -3]].forEach(([y, rot]) => {
      d.at({ x: 870, y, rot }, () => d.cut(d.rect(-75, -75, 150, 150), { amp: 4 }));
    });
    const arc = [];
    for (let a = -60; a <= 235; a += 15) {
      const t = (a * Math.PI) / 180;
      arc.push([395 + 185 * Math.cos(t), 520 + 185 * Math.sin(t)]);
    }
    d.arrow(arc, { head: 40 });
    d.arrow([[875, 195], [630, 320]], { head: 34 });
    d.arrow([[870, 465], [635, 490]], { head: 34 });
    d.arrow([[875, 735], [635, 660]], { head: 34 });
  },
};
