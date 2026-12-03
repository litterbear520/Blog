import React, { useEffect, useRef } from 'react';
import { useLocation } from '@docusaurus/router';
import useBrokenLinks from '@docusaurus/useBrokenLinks';
import styles from './styles.module.css';

export default function ReadMore({ id, title, label = '阅读更多', children }) {
  const ref = useRef(null);
  const { hash } = useLocation();
  useBrokenLinks().collectAnchor(id);

  useEffect(() => {
    if (!id) return undefined;
    const openIfTargeted = () => {
      if (decodeURIComponent(window.location.hash.slice(1)) === id && ref.current) {
        ref.current.open = true;
      }
    };
    openIfTargeted();
    window.addEventListener('hashchange', openIfTargeted);
    return () => window.removeEventListener('hashchange', openIfTargeted);
  }, [id, hash]);

  return (
    <details id={id} ref={ref} className={styles.card}>
      <summary className={styles.summary}>
        <span className={styles.text}>
          <span className={styles.label}>{label}</span>
          <span className={styles.title}>{title}</span>
        </span>
        <svg className={styles.chevron} viewBox="0 0 16 16" aria-hidden="true">
          <path d="M4 6l4 4 4-4" />
        </svg>
      </summary>
      <div className={styles.body}>{children}</div>
    </details>
  );
}
