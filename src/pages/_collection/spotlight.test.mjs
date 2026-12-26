import assert from 'node:assert/strict';
import test from 'node:test';
import { createSpotlight } from './spotlight.mjs';

function section(id) {
  const listeners = new Set();
  return {
    id,
    lit: false,
    offsetWidth: 0,
    setAttribute() { this.lit = true; },
    removeAttribute() { this.lit = false; },
    addEventListener(_type, fn) { listeners.add(fn); },
    removeEventListener(_type, fn) { listeners.delete(fn); },
    end(target = this) { [...listeners].forEach((fn) => fn({ target })); },
  };
}

// 假的 afterScroll：先记下回调，settle() 时才算滚动停下
function setup() {
  let pending = [];
  const spot = createSpotlight((done) => pending.push(done));
  const settle = () => { const run = pending; pending = []; run.forEach((done) => done()); };
  return { spot, settle };
}

test('滚动停下才亮，动画放完熄掉', () => {
  const { spot, settle } = setup();
  const a = section('a');
  spot.jump(a);
  assert.equal(a.lit, false);
  settle();
  assert.equal(a.lit, true);
  a.end();
  assert.equal(a.lit, false);
});

test('里面元素冒上来的动画结束不算', () => {
  const { spot, settle } = setup();
  const a = section('a');
  spot.jump(a);
  settle();
  a.end({ id: 'child' });
  assert.equal(a.lit, true);
});

test('还没停下读者就自己滚动，这次不再亮', () => {
  const { spot, settle } = setup();
  const a = section('a');
  spot.jump(a);
  spot.stop();
  settle();
  assert.equal(a.lit, false);
});

test('还没停下又跳了别处，只亮后跳的', () => {
  const { spot, settle } = setup();
  const a = section('a');
  const b = section('b');
  spot.jump(a);
  spot.jump(b);
  settle();
  assert.equal(a.lit, false);
  assert.equal(b.lit, true);
});

test('亮着时又跳了别处，前一节马上熄掉', () => {
  const { spot, settle } = setup();
  const a = section('a');
  const b = section('b');
  spot.jump(a);
  settle();
  spot.jump(b);
  assert.equal(a.lit, false);
  assert.equal(b.lit, false);
  settle();
  assert.equal(b.lit, true);
  a.end();
  assert.equal(b.lit, true);
});

test('亮着时读者自己滚动，马上熄掉', () => {
  const { spot, settle } = setup();
  const a = section('a');
  spot.jump(a);
  settle();
  spot.stop();
  assert.equal(a.lit, false);
});
