import React from 'react';
import styles from './InfoCards.module.css';

export function CardGrid({ columns = 3, numbered = false, children }) {
  return (
    <div
      className={`${styles.grid} ${numbered ? styles.numbered : ''}`}
      style={{ '--cards-columns': columns }}
    >
      {children}
    </div>
  );
}

export function Card({ title, sub, tone, children }) {
  return (
    <div className={`${styles.card} ${tone === 'accent' ? styles.accent : ''}`}>
      {title && <b className={styles.title}>{title}</b>}
      {sub && <i className={styles.sub}>{sub}</i>}
      <div className={styles.body}>{children}</div>
    </div>
  );
}

export function SkillList({ items }) {
  return (
    <ul className={styles.skills}>
      {items.map(([id, name]) => (
        <li key={id}>
          <span className={styles.skillName}>{name}</span>
          <code className={styles.skillId}>{id}</code>
        </li>
      ))}
    </ul>
  );
}

export function LinkCallout({ label, href, linkText, children }) {
  return (
    <div className={styles.callout}>
      <div>
        {label && <small className={styles.label}>{label}</small>}
        <div className={styles.body}>{children}</div>
      </div>
      {href && (
        <a className={styles.button} href={href} target="_blank" rel="noopener noreferrer">
          {linkText || href}
        </a>
      )}
    </div>
  );
}
