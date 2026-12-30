// 一页提示词让代码库提速：一张剪纸提示词页，上面压一道墨线闪电
module.exports = {
  swatch: 'heather',
  seed: 7,
  draw(d, m) {
    d.at({ x: 470, y: 500, s: 1.35, rot: -6 }, () => m.doc(d));
    d.at({ x: 455, y: 515, s: 1.08 }, () => {
      d.brush([[40, -320], [-150, 30], [-10, 30], [-90, 320], [170, -60], [20, -60], [110, -320]],
        { w: 20, amp: 1.5, closed: true, smooth: false });
    });
  },
};
