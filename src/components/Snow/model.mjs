// 圣诞前后全站下雪：每年 12 月 20 日到次年 1 月 1 日（台北时间），其余日子首页照旧下雨。
// 这里是不碰浏览器的部分：雪季、每片雪的样子，和它在某一时刻落到了哪里。

/** 访客停掉雪以后写 'off'，以后的访问都不再下 */
export const OFF_KEY = 'blog-snow';
/** 预览开关：'on' 季节外也下，'off' 季节内也不下；在浏览器控制台里写 localStorage */
export const PREVIEW_KEY = 'blog-snow-preview';

const TAIPEI_OFFSET_MS = 8 * 3600 * 1000;

export function inSnowSeason(now, preview = null) {
  if (preview === 'on') return true;
  if (preview === 'off') return false;
  const taipei = new Date(now + TAIPEI_OFFSET_MS);
  const month = taipei.getUTCMonth() + 1;
  const day = taipei.getUTCDate();
  return (month === 12 && day >= 20) || (month === 1 && day === 1);
}

/**
 * 雪分几层远近：近的更大、更亮、落得更快，风把它吹得更远。
 * seconds 是落过一屏的秒数，wind 是落一屏被风吹偏的距离（屏宽的比例），
 * sway 是左右飘的幅度（屏宽的比例）和一个来回的秒数，soft 是雪片实心部分占半径的比例。
 */
const DEPTHS = [
  { opacity: [0.5, 0.66], seconds: 34, wind: -0.03, sway: [0.008, 7], soft: 0.62 },
  { opacity: [0.68, 0.82], seconds: 23, wind: -0.05, sway: [0.014, 9], soft: 0.58 },
  { opacity: [0.85, 0.97], seconds: 15, wind: -0.08, sway: [0.022, 11], soft: 0.52 },
  // 只在首页：几片离镜头很近、没对上焦的大雪花
  { opacity: [0.34, 0.48], seconds: 10, wind: -0.12, sway: [0.03, 13], soft: 0.34 },
];

/**
 * 每层同时在屏幕上的雪花数和直径（CSS 像素）。首页换掉了雨，下得密、雪片大；
 * 正文页上的雪小而稀，不挡字。手机上每层减半。
 */
export const KINDS = {
  page: { counts: [10, 8, 6, 0], sizes: [[3, 4], [4.5, 6], [6.5, 8.5], [0, 0]], dim: 0.85 },
  home: { counts: [42, 30, 16, 6], sizes: [[3, 4], [4.5, 6.5], [8, 11], [20, 30]], dim: 1 },
};

/** 每次访问看到的是同一片天：Park-Miller 伪随机，固定种子 */
function seeded(seed) {
  let state = seed;
  return () => (state = (state * 16807) % 2147483647) / 2147483647;
}

/** 算出每层雪花的样子和起点；phone 为 true 时每层只要一半 */
export function layoutSnow(kind, phone = false) {
  const spec = KINDS[kind];
  if (!spec) throw new Error(`unknown snow kind: ${kind}`);
  return DEPTHS.map((depth, at) => {
    const random = seeded(2026 + at * 101);
    const between = ([low, high]) => low + random() * (high - low);
    const count = phone ? Math.ceil(spec.counts[at] / 2) : spec.counts[at];
    return {
      id: at,
      seconds: depth.seconds,
      wind: depth.wind,
      soft: depth.soft,
      flakes: Array.from({ length: count }, () => ({
        x: random(),
        // 打开页面时雪已经在下了：每片从自己下落途中的某处开始
        y: random(),
        size: between(spec.sizes[at]),
        opacity: between(depth.opacity) * spec.dim,
        // 落得快慢、飘的幅度各有一点不同，一层雪不会排着队走
        pace: 0.85 + random() * 0.3,
        sway: depth.sway[0] * (0.6 + random() * 0.8),
        swaySeconds: depth.sway[1] * (0.75 + random() * 0.5),
        phase: random(),
      })),
    };
  }).filter((depth) => depth.flakes.length > 0);
}

const GOLDEN = 0.6180339887;
const fract = (n) => n - Math.floor(n);

/**
 * 一片雪在第 t 秒的位置（CSS 像素，雪片中心）。不记状态：同一个 t 永远是同一个位置。
 * 每落完一屏换一个横坐标（按黄金比例错开），所以同一片雪不会每圈都从同一处落下。
 */
export function flakeAt(flake, depth, t, width, height) {
  const margin = flake.size * 2;
  const travel = t / (depth.seconds * flake.pace) + flake.y;
  const lap = Math.floor(travel);
  const fall = travel - lap;
  // 风从侧面把雪吹进来：起点的范围比屏幕宽出这一层被吹偏的距离
  const reach = Math.abs(depth.wind) + flake.sway + 0.02;
  const start = fract(flake.x + lap * GOLDEN) * (1 + reach * 2) - reach;
  const swing = flake.sway * Math.sin(2 * Math.PI * (t / flake.swaySeconds + flake.phase));
  return {
    x: (start + depth.wind * fall + swing) * width,
    y: -margin + fall * (height + margin * 2),
  };
}

/** 最多每秒 60 帧：120Hz 的屏幕上隔一帧画一次，雪看不出差别，耗电减半 */
export const FRAME_MS = 1000 / 60;

export function shouldDraw(now, last) {
  // 留 2ms 余量：60Hz 的屏幕上两帧的间隔会在 16.7ms 上下抖动
  return now - last >= FRAME_MS - 2;
}
