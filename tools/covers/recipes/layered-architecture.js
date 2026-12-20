module.exports = {
  swatch: 'coral',
  seed: 6,
  draw(d, m) {
    [130, 335, 540, 745].forEach((y, i) => {
      d.at({ x: 430, y: y + 60, rot: i % 2 ? 1.5 : -1.5 }, () => d.cut(d.rect(-370, -75, 740, 150), { amp: 4, color: i % 2 ? d.tint : undefined }));
    });
    d.arrow([[890, 110], [895, 500], [890, 900]], { head: 42 });
  },
};
