import React, { useEffect, useRef } from 'react';
import { useLocation } from '@docusaurus/router';
import styles from './styles.module.css';

/** 白雪，浅色页面上换成带点蓝的灰；首页的夜景不分深浅主题，一直是白雪 */
function lookOf(home) {
  const light = document.documentElement.getAttribute('data-theme') === 'light';
  return { kind: home ? 'home' : 'page', ink: light && !home ? '128 154 196' : '255 255 255' };
}

function sizeOf(canvas) {
  return {
    width: canvas.clientWidth || window.innerWidth,
    height: canvas.clientHeight || window.innerHeight,
    // 雪是软边圆点，高于 2 倍的屏幕看不出差别，只多耗电
    dpr: Math.min(window.devicePixelRatio || 1, 2),
  };
}

/**
 * 盖在每一页上的雪：一张画布交给 Worker 去画（OffscreenCanvas），主线程不参与每一帧。
 * 不用 CSS 动画：Docusaurus 的每个链接都挂着预取用的 IntersectionObserver，
 * 页面上只要有动画在跑，Chrome 就每帧在主线程重算这些观察器；
 * 笔记页上实测主线程占 6%，换成 Worker 后是 0.1%。
 * 首页的夜景下得密一些，还有几片离镜头很近的大雪花。
 * 浏览器不支持 OffscreenCanvas 时 Root.js 不会挂上它，首页照旧下雨。
 */
export default function Sky() {
  const skyRef = useRef(null);
  const workerRef = useRef(null);
  const homeRef = useRef(false);
  const { pathname } = useLocation();
  const home = pathname === '/';
  homeRef.current = home;

  useEffect(() => {
    // 画布每次挂载现建：一张画布只能交给 Worker 一次，开发模式下 effect 会跑两遍
    const canvas = document.createElement('canvas');
    skyRef.current.append(canvas);
    const worker = new Worker(new URL('./snow.worker.js', import.meta.url), { type: 'module' });
    workerRef.current = worker;
    // 切到后台就停笔。访客中途打开减少动态效果时，Root.js 直接把雪撤掉
    const still = () => document.hidden;
    const offscreen = canvas.transferControlToOffscreen();
    worker.postMessage(
      { type: 'start', canvas: offscreen, hidden: still(), ...sizeOf(canvas), ...lookOf(homeRef.current) },
      [offscreen],
    );

    const resized = new ResizeObserver(() => worker.postMessage({ type: 'resize', ...sizeOf(canvas) }));
    resized.observe(canvas);
    const onVisibility = () => worker.postMessage({ type: still() ? 'pause' : 'resume' });
    document.addEventListener('visibilitychange', onVisibility);
    // 换深浅主题时换雪的颜色
    const themed = new MutationObserver(() => worker.postMessage({ type: 'look', ...lookOf(homeRef.current) }));
    themed.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

    return () => {
      resized.disconnect();
      themed.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
      worker.terminate();
      workerRef.current = null;
      canvas.remove();
    };
  }, []);

  // 在首页和别的页面之间切换：换一种下法
  const first = useRef(true);
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    workerRef.current?.postMessage({ type: 'look', ...lookOf(home) });
  }, [home]);

  return <div ref={skyRef} className={styles.sky} aria-hidden="true" />;
}
