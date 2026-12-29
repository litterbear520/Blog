// 从“做得对不对”到“做的是不是对的事”：一支大纸箭头指向一个墨线靶心，人管方向，不再盯着每一步
module.exports = {
  swatch: 'plum',
  seed: 3,
  draw(d, m) {
    d.at({ x: 345, y: 655, s: 1.0, rot: -35 }, () => m.bigArrow(d));
    d.ring(812, 322, 130);
    d.ring(812, 322, 60);
    d.dot(812, 322, 22);
  },
};
