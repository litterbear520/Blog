// 在 Worker 里画雪：页面的主线程一帧也不用为雪醒来，点击、滚动不受影响。
// 主线程只在开始、窗口大小变了、换主题或换页面、切到后台时发一条消息过来。
import { flakeAt, layoutSnow, shouldDraw } from './model.mjs';

const SPRITE = 64;
const FADE_IN_MS = 1800;

let ctx = null;
let width = 0;
let height = 0;
let dpr = 1;
let depths = [];
let sprites = [];
let ink = '255 255 255';
let kind = 'page';
let running = false;
let frame = 0;
let last = 0;
let startedAt = 0;

/** 一层一张软边圆点：实心部分占 soft，往外淡到透明；画雪时缩放着贴上去 */
function makeSprites() {
  sprites = depths.map((depth) => {
    const canvas = new OffscreenCanvas(SPRITE, SPRITE);
    const g = canvas.getContext('2d');
    const r = SPRITE / 2;
    const gradient = g.createRadialGradient(r, r, 0, r, r, r);
    gradient.addColorStop(0, `rgb(${ink})`);
    gradient.addColorStop(depth.soft, `rgb(${ink})`);
    gradient.addColorStop(1, `rgb(${ink} / 0)`);
    g.fillStyle = gradient;
    g.fillRect(0, 0, SPRITE, SPRITE);
    return canvas;
  });
}

function layout() {
  depths = layoutSnow(kind, width <= 600);
  makeSprites();
}

function resize(next) {
  width = next.width;
  height = next.height;
  dpr = next.dpr;
  ctx.canvas.width = Math.max(1, Math.round(width * dpr));
  ctx.canvas.height = Math.max(1, Math.round(height * dpr));
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

function draw(now) {
  frame = requestAnimationFrame(draw);
  if (!shouldDraw(now, last)) return;
  last = now;
  const t = now / 1000;
  const fade = Math.min(1, (now - startedAt) / FADE_IN_MS);
  ctx.clearRect(0, 0, width, height);
  for (let d = 0; d < depths.length; d += 1) {
    const depth = depths[d];
    const sprite = sprites[d];
    for (const flake of depth.flakes) {
      const { x, y } = flakeAt(flake, depth, t, width, height);
      if (x < -flake.size || x > width + flake.size) continue;
      ctx.globalAlpha = flake.opacity * fade;
      ctx.drawImage(sprite, x - flake.size / 2, y - flake.size / 2, flake.size, flake.size);
    }
  }
}

function play() {
  if (running || !ctx) return;
  running = true;
  last = 0;
  frame = requestAnimationFrame(draw);
}

function pause() {
  running = false;
  cancelAnimationFrame(frame);
}

self.onmessage = ({ data }) => {
  switch (data.type) {
    case 'start':
      ctx = data.canvas.getContext('2d');
      kind = data.kind;
      ink = data.ink;
      resize(data);
      layout();
      startedAt = performance.now();
      if (!data.hidden) play();
      break;
    case 'resize': {
      const wasPhone = width <= 600;
      resize(data);
      if (wasPhone !== width <= 600) layout();
      break;
    }
    case 'look':
      kind = data.kind;
      ink = data.ink;
      layout();
      break;
    case 'pause':
      pause();
      break;
    case 'resume':
      play();
      break;
    default:
  }
};
