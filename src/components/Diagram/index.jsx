import React, { useCallback, useState } from 'react';
import clsx from 'clsx';
import DIAGRAMS from '@site/src/data/diagrams';
import Lightbox, { ZoomButton } from '@site/src/components/Lightbox';
import styles from './styles.module.css';

function withSuffix(svg, suffix) {
  return svg
    .replace(/\bid="([^"]+)"/g, `id="$1${suffix}"`)
    .replace(/url\(#([^)]+)\)/g, `url(#$1${suffix})`)
    .replace(/aria-labelledby="([^"]+)"/g, (_, ids) => `aria-labelledby="${ids.split(/\s+/).map((id) => id + suffix).join(' ')}"`);
}

export default function Diagram({ variant }) {
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);
  const svg = DIAGRAMS[variant];
  if (!svg) throw new Error(`Diagram: unknown variant "${variant}"`);
  const title = svg.match(/<title[^>]*>([^<]*)<\/title>/)?.[1];

  return (
    <figure className={styles.figure}>
      <div className={styles.scroller} dangerouslySetInnerHTML={{ __html: svg }} />
      <ZoomButton label="放大查看这张图" onClick={() => setOpen(true)} />
      {open && (
        <Lightbox label={title ? `放大查看：${title}` : '放大查看这张图'} onClose={close}>
          <div className={clsx(styles.figure, styles.zoomed)} dangerouslySetInnerHTML={{ __html: withSuffix(svg, '-zoom') }} />
        </Lightbox>
      )}
    </figure>
  );
}
