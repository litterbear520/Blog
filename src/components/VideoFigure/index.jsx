import React, { useEffect, useRef, useState } from 'react';
import Head from '@docusaurus/Head';
import { Pause, Play } from 'lucide-react';
import { attachLazyVideo } from './lazy.mjs';
import styles from './styles.module.css';

const typeOf = (src) => (/\.webm(\?|$)/.test(src) ? 'video/webm' : 'video/mp4');

export default function VideoFigure({
  src,
  poster,
  label,
  fig,
  width = 1920,
  height = 1080,
  loop = false,
  preload = 'near',
  eager = false,
  children,
}) {
  const videoRef = useRef(null);
  const [failed, setFailed] = useState(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!videoRef.current) return undefined;
    return attachLazyVideo(videoRef.current, { loop, preload, poster: eager ? undefined : poster });
  }, [src, poster, eager, loop, preload]);

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      delete video.dataset.userPaused;
      video.play()?.catch(() => {});
    } else {
      video.dataset.userPaused = '';
      video.pause();
    }
  };

  return (
    <figure className={styles.figure}>
      {eager && poster && (
        <Head>
          <link rel="preload" as="image" href={poster} fetchpriority="high" />
        </Head>
      )}
      <div className={styles.frame}>
        <video
          ref={videoRef}
          className={styles.video}
          controls={!loop}
          loop={loop}
          muted={loop}
          playsInline
          preload="none"
          poster={eager ? poster : undefined}
          width={width}
          height={height}
          aria-label={label}
          style={{ aspectRatio: `${width} / ${height}` }}
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
        >
          <source src={src} type={typeOf(src)} onError={() => setFailed(true)} />
          <a href={src}>下载视频</a>
        </video>
        {loop && (
          <button
            type="button"
            className={styles.playToggle}
            onClick={togglePlay}
            aria-label={playing ? '暂停动画' : '播放动画'}
            title={playing ? '暂停' : '播放'}
          >
            {playing ? <Pause size={14} aria-hidden="true" /> : <Play size={14} aria-hidden="true" />}
          </button>
        )}
      </div>
      {failed && (
        <p className={styles.failed}>
          视频没能加载，可以<a href={src}>直接下载</a>后观看。
        </p>
      )}
      {children && (
        <figcaption className={styles.cap}>
          {fig && <b>图 {fig}</b>}
          <div>{children}</div>
        </figcaption>
      )}
    </figure>
  );
}
