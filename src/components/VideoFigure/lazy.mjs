export const POSTER_MARGIN = '1200px 0px';
export const NEAR_MARGIN = '600px 0px';

// 浏览器在 preload 从 none 改成 metadata 后会自己恢复被推迟的加载；
// 个别实现不恢复，这里补一次 load()。已经在加载、已有数据或已经播过的都不碰。
function resumeDeferredLoad(video) {
  const idle = video.networkState === video.NETWORK_EMPTY || video.networkState === video.NETWORK_IDLE;
  if (idle && video.readyState === 0 && video.paused && video.played.length === 0) {
    video.load();
  }
}

export function attachLazyVideo(video, { loop = false, preload = 'near', poster } = {}) {
  const cleanups = [];
  const hasObserver = typeof IntersectionObserver !== 'undefined';
  const reducedMotion =
    typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;
  const autoplay = loop && !reducedMotion;

  const warmUp = () => {
    video.preload = 'metadata';
    requestAnimationFrame(() => resumeDeferredLoad(video));
  };

  const once = (rootMargin, run) => {
    if (!hasObserver) {
      run();
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          observer.disconnect();
          run();
        }
      },
      { rootMargin },
    );
    observer.observe(video);
    cleanups.push(() => observer.disconnect());
  };

  if (poster && !video.poster) {
    once(POSTER_MARGIN, () => {
      video.poster = poster;
    });
  }

  if (preload !== 'none') once(NEAR_MARGIN, warmUp);

  if (loop) {
    video.muted = true;
    if (autoplay && !hasObserver) {
      video.play()?.catch(() => {});
    } else if (autoplay) {
      const visible = new IntersectionObserver(
        (entries) => {
          const entry = entries[entries.length - 1];
          if (!entry.isIntersecting) video.pause();
          else if (video.dataset.userPaused === undefined) video.play()?.catch(() => {});
        },
        { threshold: 0.25 },
      );
      visible.observe(video);
      cleanups.push(() => visible.disconnect());
    }
  }

  return () => cleanups.forEach((fn) => fn());
}
