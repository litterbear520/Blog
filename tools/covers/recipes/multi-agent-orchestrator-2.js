module.exports = {
  swatch: 'mineral',
  seed: 9,
  draw(d, m) {
    d.cut([[60, 70], [935, 90], [920, 470], [75, 455]]);
    d.cut([[70, 540], [930, 525], [940, 935], [60, 945]], { color: d.tint });
    d.brush([[130, 615], [440, 610], [445, 870], [135, 875]], { closed: true, smooth: false });
    d.brush([[560, 610], [870, 615], [865, 870], [555, 865]], { closed: true, smooth: false });
    d.link([[287, 742], [500, 240], [712, 742]], { r: 30, smooth: false });
  },
};
