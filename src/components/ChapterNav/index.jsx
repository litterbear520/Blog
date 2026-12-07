import React from 'react';
import styles from './styles.module.css';

export default function ChapterNav({title = '章节导航', children}) {
  return (
    <nav className={styles.nav} aria-label={title}>
      <p className={styles.title}>{title}</p>
      <div className={styles.links}>{children}</div>
    </nav>
  );
}
