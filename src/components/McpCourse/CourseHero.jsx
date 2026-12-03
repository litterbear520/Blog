import React from 'react';
import styles from './CourseHero.module.css';

export default function CourseHero({ level, lessonCount, sourceHref, sourceLabel = 'Claude Academy', children }) {
  return (
    <div className={styles.hero}>
      <div className={styles.chips}>
        {level && <span className={styles.chip}>难度：{level}</span>}
        {lessonCount && <span className={styles.chip}>{lessonCount} 课</span>}
      </div>
      <div className={styles.body}>{children}</div>
      {sourceHref && (
        <div className={styles.source}>
          内容整理自{' '}
          <a href={sourceHref} target="_blank" rel="noopener noreferrer">
            {sourceLabel}
          </a>
        </div>
      )}
    </div>
  );
}
