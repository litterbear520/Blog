module.exports = {
  swatch: 'heather',
  seed: 5,
  draw(d, m) {
    d.cut([[50, 470], [140, 390], [865, 378], [950, 462], [944, 820], [860, 900], [145, 890], [58, 812]], { amp: 5 });
    const cy = 640;
    const left = [90, 190, 320, 200, 110];
    left.forEach((h, i) => {
      const x = 130 + i * 48;
      d.brush([[x, cy - h / 2], [x, cy + h / 2]], { amp: 1 });
    });
    d.link([[385, cy], [505, 535], [630, 745], [750, cy]], { r: 26 });
    const right = [140, 270, 150];
    right.forEach((h, i) => {
      const x = 812 + i * 48;
      d.brush([[x, cy - h / 2], [x, cy + h / 2]], { amp: 1 });
    });
    d.dashed([[850, 330], [720, 130], [290, 130], [222, 205]], { dash: 44, gap: 32 });
    d.arrow([[196, 252], [158, 318]], { head: 50 });
  },
};
