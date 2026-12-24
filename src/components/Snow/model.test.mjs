import { test } from 'node:test';
import assert from 'node:assert/strict';
import { FRAME_MS, KINDS, flakeAt, inSnowSeason, layoutSnow, shouldDraw } from './model.mjs';

const at = (iso) => Date.parse(iso);

test('雪季按台北时间从 12 月 1 日下到 2 月底', () => {
  assert.equal(inSnowSeason(at('2026-11-30T23:59:59+08:00')), false);
  assert.equal(inSnowSeason(at('2026-12-01T00:00:00+08:00')), true);
  assert.equal(inSnowSeason(at('2026-12-25T12:00:00+08:00')), true);
  assert.equal(inSnowSeason(at('2027-01-15T12:00:00+08:00')), true);
  assert.equal(inSnowSeason(at('2027-02-28T23:59:59+08:00')), true);
  assert.equal(inSnowSeason(at('2027-03-01T00:00:00+08:00')), false);
  assert.equal(inSnowSeason(at('2027-07-01T00:00:00+08:00')), false);
});

test('闰年的 2 月 29 日也下', () => {
  assert.equal(inSnowSeason(at('2028-02-29T12:00:00+08:00')), true);
  assert.equal(inSnowSeason(at('2028-03-01T00:00:00+08:00')), false);
});

test('季节的起止看台北时间，不看访客的时区', () => {
  // 台北已经 12 月 1 日，UTC 还是 11 月 30 日
  assert.equal(inSnowSeason(at('2026-11-30T16:00:00Z')), true);
  // 台北已经 3 月 1 日，UTC 还是 2 月 28 日
  assert.equal(inSnowSeason(at('2027-02-28T16:00:00Z')), false);
});

test('每年都会再下', () => {
  assert.equal(inSnowSeason(at('2030-12-24T20:00:00+08:00')), true);
});

test('预览开关能在季节外打开、在季节内关掉', () => {
  assert.equal(inSnowSeason(at('2027-07-01T00:00:00+08:00'), 'on'), true);
  assert.equal(inSnowSeason(at('2026-12-24T00:00:00+08:00'), 'off'), false);
  assert.equal(inSnowSeason(at('2026-12-24T00:00:00+08:00'), 'junk'), true);
});

const counts = (depths) => depths.map((d) => d.flakes.length);

test('每层的雪花数照 KINDS，手机减半，空层不出现', () => {
  assert.deepEqual(counts(layoutSnow('page')), [10, 8, 6]);
  assert.deepEqual(counts(layoutSnow('home')), KINDS.home.counts);
  assert.deepEqual(counts(layoutSnow('home', true)), [21, 15, 8, 3]);
  assert.throws(() => layoutSnow('nope'));
});

test('同一种页面每次算出的雪一样', () => {
  assert.deepEqual(layoutSnow('home'), layoutSnow('home'));
});

test('近处的雪更大、更快、被风吹得更远', () => {
  const [far, mid, near] = layoutSnow('page');
  const sizes = (d) => d.flakes.map((f) => f.size);
  assert.ok(Math.max(...sizes(far)) <= Math.min(...sizes(near)));
  assert.ok(far.seconds > mid.seconds && mid.seconds > near.seconds);
  assert.ok(Math.abs(far.wind) < Math.abs(near.wind));
});

test('雪片是看得见的软边圆点，不会全不透明', () => {
  for (const kind of ['page', 'home']) {
    for (const depth of layoutSnow(kind)) {
      assert.ok(depth.soft > 0 && depth.soft < 1);
      for (const flake of depth.flakes) {
        assert.ok(flake.size >= 2.5, `${kind} flake too small`);
        assert.ok(flake.opacity > 0.2 && flake.opacity < 1);
      }
    }
  }
});

const W = 1440;
const H = 900;

test('雪从屏幕上方外面落进来，落到下方外面，一圈正好一次下落的时间', () => {
  const [, , near] = layoutSnow('home');
  const flake = near.flakes[0];
  const lap = near.seconds * flake.pace;
  // 起点 y 是下落途中的比例：倒推出它在屏幕顶上外面的那一刻
  const top = (1 - flake.y) * lap;
  const enter = flakeAt(flake, near, top + 1e-6, W, H);
  const leave = flakeAt(flake, near, top + lap - 1e-6, W, H);
  assert.ok(enter.y < 0, `enters at ${enter.y}`);
  assert.ok(leave.y > H, `leaves at ${leave.y}`);
  for (let i = 1; i < 10; i += 1) {
    const a = flakeAt(flake, near, top + (lap * i) / 10, W, H);
    const b = flakeAt(flake, near, top + (lap * (i + 0.5)) / 10, W, H);
    assert.ok(b.y > a.y, '一直往下落');
  }
});

test('雪被风吹着往左偏，一屏内偏的距离和这一层的风一样', () => {
  const [, , near] = layoutSnow('home');
  const flake = { ...near.flakes[0], sway: 0 };
  const lap = near.seconds * flake.pace;
  const top = (1 - flake.y) * lap;
  const enter = flakeAt(flake, near, top + 1e-6, W, H);
  const leave = flakeAt(flake, near, top + lap - 1e-6, W, H);
  assert.ok(Math.abs(leave.x - enter.x - near.wind * W) < 0.5);
});

test('每落一圈换一个横坐标，长时间看雪铺满整个屏幕', () => {
  const [far] = layoutSnow('home');
  const flake = far.flakes[0];
  const lap = far.seconds * flake.pace;
  const xs = Array.from({ length: 40 }, (_, i) => flakeAt(flake, far, (1 - flake.y) * lap + lap * (i + 0.5), W, H).x);
  assert.ok(new Set(xs.map((x) => Math.round(x))).size > 35, '每圈都换地方');
  assert.ok(Math.min(...xs) < W * 0.15 && Math.max(...xs) > W * 0.85, '左右两边都落得到');
});

test('同一个时刻永远是同一个位置', () => {
  const [depth] = layoutSnow('page');
  const flake = depth.flakes[3];
  assert.deepEqual(flakeAt(flake, depth, 1234.5, W, H), flakeAt(flake, depth, 1234.5, W, H));
});

test('最多每秒 60 帧', () => {
  assert.equal(shouldDraw(16.7, 0), true);
  // 120Hz 的下一帧：跳过
  assert.equal(shouldDraw(8.3, 0), false);
  // 60Hz 的屏幕帧间隔略短于 16.67ms 时照样画
  assert.equal(shouldDraw(FRAME_MS - 1, 0), true);
});
