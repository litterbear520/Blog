import React, { useEffect, useRef, useState } from 'react';
import Head from '@docusaurus/Head';
import { Pause, Play } from 'lucide-react';
import FigureFrame from '@site/src/components/FigureFrame';
import { attachLazyVideo } from './lazy.mjs';
import styles from './styles.module.css';

const typeOf = (src) => (/\.webm(\?|$)/.test(src) ? 'video/webm' : 'video/mp4');
const REDUCE = '(prefers-reduced-motion: reduce)';

function useReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    if (typeof matchMedia === 'undefined') return undefined;
    const query = matchMedia(REDUCE);
    const sync = () => setReduced(query.matches);
    sync();
    query.addEventListener?.('change', sync);
    return () => query.removeEventListener?.('change', sync);
  }, []);
  return reduced;
}

export default function VideoFigure({
  src,
  poster,
  label,
  fig,
  sides,
  width = 1920,
  height = 1080,
  loop = false,
  controls = false,
  preload = 'near',
  eager = false,
  children,
}) {
  const videoRef = useRef(null);
  const [failed, setFailed] = useState(false);
  const [playing, setPlaying] = useState(false);
  const reduced = useReducedMotion();
  const [chosen, setChosen] = useState(false);
  // 减少动态效果时先只给“播放视频”一个入口，读者选了播放再出原生播放条，免得两个播放按钮叠在一起
  const choosing = loop && reduced && !chosen;
  const nativeControls = (controls || !loop) && !choosing;

  // 自动播放与否由 attachLazyVideo 当场读“减少动态效果”；读者点了“播放视频”后才强制打开。
  // reduced 也放进依赖，读者中途切换系统设置时重新挂一次。
  useEffect(() => {
    if (!videoRef.current) return undefined;
    const autoplay = chosen ? true : undefined;
    return attachLazyVideo(videoRef.current, { loop, autoplay, preload, poster: eager ? undefined : poster });
  }, [src, poster, eager, loop, preload, reduced, chosen]);

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) video.play()?.catch(() => {});
    else video.pause();
  };

  const choose = () => {
    setChosen(true);
    const video = videoRef.current;
    video?.play()?.catch(() => {});
    video?.focus({ preventScroll: true });
  };

  return (
    <FigureFrame fig={fig} caption={children}>
      {eager && poster && (
        <Head>
          <link rel="preload" as="image" href={poster} fetchpriority="high" />
        </Head>
      )}
      {sides && (
        <div className={styles.sides} aria-hidden="true">
          {sides.map((side) => (
            <span key={side}>{side}</span>
          ))}
        </div>
      )}
      <div className={styles.frame}>
        <video
          ref={videoRef}
          className={styles.video}
          controls={nativeControls}
          loop={loop}
          muted={loop}
          playsInline
          preload="none"
          poster={eager ? poster : undefined}
          width={width}
          height={height}
          tabIndex={nativeControls ? undefined : -1}
          aria-label={sides ? `${label}（左：${sides[0]}，右：${sides[1]}）` : label}
          style={{ aspectRatio: `${width} / ${height}` }}
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
        >
          <source src={src} type={typeOf(src)} onError={() => setFailed(true)} />
          <a href={src}>下载视频</a>
        </video>
        {choosing ? (
          <button type="button" className={styles.choose} onClick={choose} aria-label={`播放视频：${label ?? ''}`}>
            <span className={styles.pill}>
              <Play size={12} aria-hidden="true" />
              播放视频
            </span>
          </button>
        ) : (
          loop &&
          !controls && (
            <button
              type="button"
              className={styles.playToggle}
              onClick={togglePlay}
              aria-label={playing ? '暂停动画' : '播放动画'}
              title={playing ? '暂停' : '播放'}
            >
              {playing ? <Pause size={14} aria-hidden="true" /> : <Play size={14} aria-hidden="true" />}
            </button>
          )
        )}
      </div>
      {failed && (
        <p className={styles.failed}>
          视频没能加载，可以<a href={src}>直接下载</a>后观看。
        </p>
      )}
    </FigureFrame>
  );
}
