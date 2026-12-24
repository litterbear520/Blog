import Layout from '@theme/Layout';
import React, { useEffect, useRef } from 'react';
import clsx from 'clsx';
import wallpaper from '@site/static/img/city.webp';
import wallpaper1280 from '@site/static/img/city-1280.webp';
import wallpaper1920 from '@site/static/img/city-1920.webp';
import portraitWallpaper from '@site/static/img/city-portrait.webp';
import wallpaperAvif from '@site/static/img/city.avif';
import wallpaper1280Avif from '@site/static/img/city-1280.avif';
import wallpaper1920Avif from '@site/static/img/city-1920.avif';
import portraitWallpaperAvif from '@site/static/img/city-portrait.avif';
import { isSnowSeason } from '@site/src/components/Snow/store';
import styles from './index.module.css';

function HomepageHeader() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    // 雪季里首页的雨换成全站的雪
    if (!canvas || isSnowSeason()) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    let drops = [];
    let animationId = 0;
    let lastTs = 0;
    let lastFrameTs = 0;
    let isInViewport = true;
    const FRAME_INTERVAL = 1000 / 30;

    let dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    let widthCss = 0;
    let heightCss = 0;

    const DENSITY_PER_PIXEL = 0.00012;
    const MIN_DROPS = 60;
    const MAX_DROPS = 400;

    function rand(min, max) {
      return Math.random() * (max - min) + min;
    }

    class Drop {
      constructor() {
        this.reset(true);
      }
      reset(randomY = false) {
        this.x = Math.random() * widthCss;
        this.length = rand(8, 22);
        this.y = randomY ? Math.random() * heightCss : -this.length;
        this.speed = this.length * rand(18, 32);
      }
      update(dt) {
        this.y += this.speed * dt;
        if (this.y > heightCss + 4) {
          this.reset(false);
        }
      }
    }

    function computeDesiredCount() {
      const isMobile = widthCss <= 600;
      const desired = Math.round(widthCss * heightCss * DENSITY_PER_PIXEL * (isMobile ? 0.6 : 1));
      return Math.max(isMobile ? 30 : MIN_DROPS, Math.min(isMobile ? 120 : MAX_DROPS, desired));
    }

    function ensureDrops() {
      const target = computeDesiredCount();
      if (drops.length < target) {
        for (let i = drops.length; i < target; i += 1) drops.push(new Drop());
      } else if (drops.length > target) {
        drops.length = target;
      }
    }

    function applyCanvasSize() {
      const nextWidth = canvas.clientWidth || window.innerWidth;
      const nextHeight = canvas.clientHeight || window.innerHeight;
      const nextDpr = Math.min(window.devicePixelRatio || 1, nextWidth <= 600 ? 1 : 1.5);
      if (nextWidth === widthCss && nextHeight === heightCss && nextDpr === dpr) return;
      widthCss = nextWidth;
      heightCss = nextHeight;
      dpr = nextDpr;

      canvas.width = Math.max(1, Math.floor(widthCss * dpr));
      canvas.height = Math.max(1, Math.floor(heightCss * dpr));

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.lineWidth = 1;
      ctx.strokeStyle = 'rgba(174,194,224,0.55)';

      ensureDrops();
    }

    function onResize() {
      applyCanvasSize();
    }

    function shouldAnimate() {
      return !document.hidden && !reducedMotion.matches && isInViewport;
    }

    function syncAnimation() {
      cancelAnimationFrame(animationId);
      animationId = 0;
      lastTs = 0;
      lastFrameTs = 0;
      if (reducedMotion.matches) {
        ctx.clearRect(0, 0, widthCss, heightCss);
      }
      if (shouldAnimate()) animationId = requestAnimationFrame(animate);
    }

    function animate(ts) {
      if (!shouldAnimate()) return;
      animationId = requestAnimationFrame(animate);
      const elapsed = ts - lastFrameTs;
      if (lastFrameTs && elapsed < FRAME_INTERVAL) return;
      lastFrameTs = ts - (elapsed % FRAME_INTERVAL);
      const dtMs = lastTs ? Math.min(100, ts - lastTs) : FRAME_INTERVAL;
      lastTs = ts;
      const dt = dtMs / 1000;

      for (let i = 0; i < drops.length; i += 1) drops[i].update(dt);

      ctx.clearRect(0, 0, widthCss, heightCss);
      ctx.beginPath();
      for (let i = 0; i < drops.length; i += 1) {
        const d = drops[i];
        ctx.moveTo(d.x, d.y);
        ctx.lineTo(d.x, d.y + d.length);
      }
      ctx.stroke();

    }

    window.addEventListener('resize', onResize);
    document.addEventListener('visibilitychange', syncAnimation);
    reducedMotion.addEventListener('change', syncAnimation);
    const observer = new IntersectionObserver(([entry]) => {
      isInViewport = entry.isIntersecting;
      syncAnimation();
    });
    observer.observe(canvas);

    applyCanvasSize();
    for (let i = 0; i < drops.length; i += 1) drops[i].reset(true);
    syncAnimation();

    return () => {
      window.removeEventListener('resize', onResize);
      document.removeEventListener('visibilitychange', syncAnimation);
      reducedMotion.removeEventListener('change', syncAnimation);
      observer.disconnect();
      if (animationId) cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <header className={clsx('hero hero--primary', styles.heroBanner)}>
      <picture>
        <source
          media="(max-width: 600px) and (max-aspect-ratio: 2/3)"
          srcSet={portraitWallpaperAvif}
          type="image/avif"
        />
        <source
          media="(max-width: 600px) and (max-aspect-ratio: 2/3)"
          srcSet={portraitWallpaper}
          type="image/webp"
        />
        <source
          srcSet={`${wallpaper1280Avif} 1280w, ${wallpaper1920Avif} 1920w, ${wallpaperAvif} 2560w`}
          sizes="max(100vw, 177.7vh)"
          type="image/avif"
        />
        <img
          className={styles.wallpaper}
          src={wallpaper}
          srcSet={`${wallpaper1280} 1280w, ${wallpaper1920} 1920w, ${wallpaper} 2560w`}
          sizes="max(100vw, 177.7vh)"
          width="2560"
          height="1440"
          alt=""
          fetchPriority="high"
          loading="eager"
        />
      </picture>
      <canvas ref={canvasRef} className={styles.rainCanvas} aria-hidden="true" />
    </header>
  );
}

export default function Home() {
  return (
    <Layout description="小熊的个人技术博客：AI Agent、Claude Code、MCP、服务器与网络、编程笔记">
      <main>
        <h1 className={styles.visuallyHidden}>小熊的博客</h1>
        <HomepageHeader />
      </main>
    </Layout>
  );
}
