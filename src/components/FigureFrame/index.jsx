import React from 'react';
import styles from './styles.module.css';

// 正文里带图注的图框：视频和数据图共用一样的边框、底色和“图 X”图注。
export default function FigureFrame({ fig, caption, className, children }) {
  return (
    <figure className={[styles.figure, className].filter(Boolean).join(' ')}>
      {children}
      {caption && (
        <figcaption className={styles.cap}>
          {fig && <b>图 {fig}</b>}
          <div>{caption}</div>
        </figcaption>
      )}
    </figure>
  );
}
