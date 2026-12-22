import { test, beforeEach } from 'node:test';
import assert from 'node:assert/strict';
import { attachLazyVideo } from './lazy.mjs';

// 假的浏览器环境：IntersectionObserver 由测试手动触发，video 只记播放状态和事件。
let observers;
let reduced;

class FakeObserver {
  constructor(callback, options) {
    this.callback = callback;
    this.options = options;
    this.live = true;
    observers.push(this);
  }
  observe() {}
  disconnect() {
    this.live = false;
  }
}

function fakeVideo() {
  const listeners = {};
  const video = {
    paused: true,
    ended: false,
    muted: false,
    poster: '',
    preload: 'none',
    dataset: {},
    networkState: 0,
    NETWORK_EMPTY: 0,
    NETWORK_IDLE: 1,
    readyState: 0,
    played: { length: 0 },
    load() {},
    addEventListener(type, fn) {
      (listeners[type] ??= []).push(fn);
    },
    removeEventListener(type, fn) {
      listeners[type] = (listeners[type] ?? []).filter((f) => f !== fn);
    },
    emit(type) {
      (listeners[type] ?? []).forEach((fn) => fn());
    },
    play() {
      if (this.paused) {
        this.paused = false;
        this.emit('play');
      }
      return Promise.resolve();
    },
    pause() {
      if (!this.paused) {
        this.paused = true;
        this.emit('pause');
      }
    },
    listeners,
  };
  return video;
}

// 只取“看见了才播”的那个观察器（threshold 0.25）。
const visibility = () => observers.find((o) => o.options?.threshold === 0.25 && o.live);
const scroll = (inView) => visibility().callback([{ isIntersecting: inView }]);

beforeEach(() => {
  observers = [];
  reduced = false;
  globalThis.IntersectionObserver = FakeObserver;
  globalThis.matchMedia = () => ({ matches: reduced });
  globalThis.requestAnimationFrame = (fn) => fn();
  globalThis.document = { hidden: false };
});

test('循环视频滚进视口自动播，滚出去暂停，滚回来接着播', () => {
  const video = fakeVideo();
  attachLazyVideo(video, { loop: true });
  assert.equal(video.muted, true);
  scroll(true);
  assert.equal(video.paused, false);
  scroll(false);
  assert.equal(video.paused, true);
  assert.equal(video.dataset.userPaused, undefined);
  scroll(true);
  assert.equal(video.paused, false);
});

test('读者在视口里自己暂停（包括原生控件），滚出去再回来也不自动播', () => {
  const video = fakeVideo();
  attachLazyVideo(video, { loop: true });
  scroll(true);
  video.pause();
  assert.equal(video.dataset.userPaused, '');
  scroll(false);
  scroll(true);
  assert.equal(video.paused, true);
  video.play();
  assert.equal(video.dataset.userPaused, undefined);
  scroll(false);
  scroll(true);
  assert.equal(video.paused, false);
});

test('切到别的标签页时浏览器暂停的，不算读者暂停', () => {
  const video = fakeVideo();
  attachLazyVideo(video, { loop: true });
  scroll(true);
  globalThis.document.hidden = true;
  video.pause();
  assert.equal(video.dataset.userPaused, undefined);
});

test('开了减少动态效果不自动播；读者点了播放视频（autoplay: true）后照常自动播', () => {
  reduced = true;
  const video = fakeVideo();
  const detach = attachLazyVideo(video, { loop: true });
  assert.equal(visibility(), undefined);
  detach();
  attachLazyVideo(video, { loop: true, autoplay: true });
  scroll(true);
  assert.equal(video.paused, false);
});

test('卸载后不再响应滚动和暂停', () => {
  const video = fakeVideo();
  const detach = attachLazyVideo(video, { loop: true });
  scroll(true);
  detach();
  assert.equal(visibility(), undefined);
  assert.equal((video.listeners.pause ?? []).length, 0);
  assert.equal((video.listeners.play ?? []).length, 0);
});

test('不循环的视频不自动播，只在靠近时把 preload 改成 metadata', () => {
  const video = fakeVideo();
  attachLazyVideo(video, { poster: '/p.jpg' });
  assert.equal(visibility(), undefined);
  observers.forEach((o) => o.callback([{ isIntersecting: true }]));
  assert.equal(video.poster, '/p.jpg');
  assert.equal(video.preload, 'metadata');
  assert.equal(video.paused, true);
});
