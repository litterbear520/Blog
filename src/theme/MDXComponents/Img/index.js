import React, { useCallback, useEffect, useRef, useState } from 'react';
import MDXImg from '@theme-original/MDXComponents/Img';
import Lightbox, { ZoomButton } from '@site/src/components/Lightbox';
import styles from './styles.module.css';

function reservedBox(width, height) {
  const w = Number(width);
  const h = Number(height);
  if (!(w > 0 && h > 0 && Number.isFinite(w) && Number.isFinite(h))) return null;
  return { '--img-w': w, '--img-h': h };
}

export default function Img(props) {
  const wrapRef = useRef(null);
  const [zoomable, setZoomable] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const img = wrapRef.current?.querySelector('img');
    if (!img) return undefined;

    const check = () => {
      setZoomable(img.naturalWidth > img.clientWidth + 8);
    };

    if (img.complete) check();
    img.addEventListener('load', check);
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(check) : null;
    ro?.observe(img);

    return () => {
      img.removeEventListener('load', check);
      ro?.disconnect();
    };
  }, [props.src]);

  const close = useCallback(() => setOpen(false), []);
  const box = reservedBox(props.width, props.height);

  return (
    <span ref={wrapRef} className={box ? `${styles.wrap} ${styles.sized}` : styles.wrap} style={box || undefined}>
      <MDXImg {...props} />
      {zoomable && <ZoomButton label="放大图片" onClick={() => setOpen(true)} />}
      {open && (
        <Lightbox label={props.alt ? `放大查看：${props.alt}` : '放大查看图片'} onClose={close}>
          <img src={props.src} alt={props.alt || ''} />
        </Lightbox>
      )}
    </span>
  );
}
