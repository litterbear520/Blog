import React from 'react';
import styles from './styles.module.css';

export default function FigCaption({ children }) {
  return <p className={styles.caption}>{children}</p>;
}
