import { useSyncExternalStore } from 'react';
import { OFF_KEY, PREVIEW_KEY, inSnowSeason } from './model.mjs';

function read(key) {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

// 雪画在 Worker 里的画布上：浏览器做不到时就不下雪，首页照旧下雨
function canDraw() {
  return (
    typeof Worker === 'function' &&
    typeof OffscreenCanvas === 'function' &&
    'transferControlToOffscreen' in HTMLCanvasElement.prototype
  );
}

// 一次访问只算一次会不会下雪：跨过午夜的那一刻不必跟着变
let season;
function getSeason() {
  if (season === undefined) season = canDraw() && inSnowSeason(Date.now(), read(PREVIEW_KEY));
  return season;
}

let snowing;
function getSnowing() {
  if (snowing === undefined) snowing = read(OFF_KEY) !== 'off';
  return snowing;
}

const listeners = new Set();

function subscribe(listener) {
  listeners.add(listener);
  // 另一个标签页停了雪，这一页也跟着停
  const onStorage = (event) => {
    if (event.key !== OFF_KEY && event.key !== null) return;
    snowing = read(OFF_KEY) !== 'off';
    listener();
  };
  window.addEventListener('storage', onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener('storage', onStorage);
  };
}

const serverSnapshot = () => false;

/** 现在是雪季、浏览器也画得了雪；服务端渲染和首次水合时是 false，雪只在浏览器里下 */
export function useSnowSeason() {
  return useSyncExternalStore(subscribe, getSeason, serverSnapshot);
}

/** 访客有没有停掉雪 */
export function useSnowing() {
  return useSyncExternalStore(subscribe, getSnowing, serverSnapshot);
}

const REDUCED = '(prefers-reduced-motion: reduce)';

function subscribeMotion(listener) {
  const query = window.matchMedia(REDUCED);
  query.addEventListener('change', listener);
  return () => query.removeEventListener('change', listener);
}

/** 访客要不要减少动态效果；中途改了设置，雪跟着停或开始下 */
export function useReducedMotion() {
  return useSyncExternalStore(subscribeMotion, () => window.matchMedia(REDUCED).matches, () => true);
}

/** 首页用它决定下雨还是交给雪 */
export function isSnowSeason() {
  return getSeason();
}

export function setSnowing(next) {
  snowing = next;
  try {
    if (next) window.localStorage.removeItem(OFF_KEY);
    else window.localStorage.setItem(OFF_KEY, 'off');
  } catch {
    // 无痕模式写不进去：只管这一次访问
  }
  listeners.forEach((listener) => listener());
}
