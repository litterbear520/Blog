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

// autoplay 不传时，循环视频在没开“减少动态效果”时自动播放；读者在减少动态效果下点了播放，调用方传 true。
export function attachLazyVideo(video, { loop = false, autoplay, preload = 'near', poster } = {}) {
  const cleanups = [];
  const hasObserver = typeof IntersectionObserver !== 'undefined';
  const reducedMotion =
    typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;
  const autoplayOn = loop && (autoplay ?? !reducedMotion);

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
    if (autoplayOn && !hasObserver) {
      video.play()?.catch(() => {});
    } else if (autoplayOn) {
      // 滚出视口时由这里暂停，滚回来接着播；读者在视口里自己暂停的（暂停按钮或原生控件），
      // 记成 userPaused，滚回来也不再自动播，直到读者自己再点播放。
      let inView = false;
      const onPause = () => {
        if (inView && !video.ended && !document.hidden) video.dataset.userPaused = '';
      };
      const onPlay = () => {
        delete video.dataset.userPaused;
      };
      video.addEventListener('pause', onPause);
      video.addEventListener('play', onPlay);
      const visible = new IntersectionObserver(
        (entries) => {
          inView = entries[entries.length - 1].isIntersecting;
          if (!inView) video.pause();
          else if (video.dataset.userPaused === undefined) video.play()?.catch(() => {});
        },
        { threshold: 0.25 },
      );
      visible.observe(video);
      cleanups.push(() => {
        visible.disconnect();
        video.removeEventListener('pause', onPause);
        video.removeEventListener('play', onPlay);
      });
    }
  }

  return () => cleanups.forEach((fn) => fn());
}
