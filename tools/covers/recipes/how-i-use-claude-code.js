// 云端的 Project：一大块剪纸云，上面一组墨线节点，像一个主 session 派出几个 subagent
function cloud() {
  // 上沿是四个圆的上轮廓：每隔一段取一点，剪出来看得出棱，两圆相接处自然凹进去
  const circles = [[-255, 75, 130], [-55, -45, 170], [165, -5, 150], [320, 90, 105]];
  const top = (x) => Math.min(...circles
    .filter(([cx, , r]) => Math.abs(x - cx) < r)
    .map(([cx, cy, r]) => cy - Math.sqrt(r * r - (x - cx) ** 2)));
  // 两头各取端圆的下半个角，底边转角是圆的
  const arc = ([cx, cy, r], a0, a1) => {
    const out = [];
    for (let a = a0; a <= a1; a += 25) {
      const t = (a * Math.PI) / 180;
      out.push([cx + r * Math.cos(t), cy + r * Math.sin(t)]);
    }
    return out;
  };
  const [first, , , last] = circles;
  const pts = arc(first, 105, 180);
  for (let x = first[0] - first[2] + 30; x < last[0] + last[2] - 20; x += 32) pts.push([x, top(x)]);
  return [...pts, ...arc(last, 0, 75)];
}

module.exports = {
  swatch: 'clay',
  seed: 5,
  draw(d) {
    d.at({ x: 500, y: 560, s: 1.12 }, () => {
      d.cut(cloud(), { amp: 5 });
      d.link([[-210, 75], [-40, -55]], { r: 26, dots: 'all' });
      d.link([[-40, -55], [130, 35]], { r: 26, dots: 'all' });
      d.link([[-40, -55], [40, 100]], { r: 26, dots: 'all' });
      d.link([[130, 35], [280, 95]], { r: 26, dots: 'all' });
    });
  },
};
