// 如何从零构建多 Agent 编排器：编排器把两个互不相识的 harness 组成一支团队。上方一块纸白大板是编排器，
// 板上一个墨点分出两条连线，接到下面一方一圆两块纸片（两种 harness）；两块纸片之间一条虚线箭头传消息
module.exports = {
  swatch: 'fig',
  seed: 7,
  draw(d, m) {
    d.cut([[60, 70], [935, 90], [920, 505], [75, 490]]);
    d.at({ x: 245, y: 775, s: 1.07, rot: -4 }, () => m.shape(d, { kind: 'square', size: 300 }));
    d.at({ x: 760, y: 775, s: 1.07, rot: 0 }, () => m.shape(d, { kind: 'disc', size: 300 }));
    d.link([[245, 700], [500, 250], [760, 700]], { r: 30, smooth: false });
    d.dashed([[430, 800], [548, 800]], { dash: 30, gap: 26 });
    d.arrow([[540, 800], [585, 800]], { head: 36 });
  },
};
