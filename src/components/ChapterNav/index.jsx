import React from 'react';
import DocCardLayout from '@theme/DocCard/Layout';
import styles from './styles.module.css';

export default function ChapterNav({title = '章节导航', items = []}) {
  return (
    <nav className={styles.nav} aria-label={title}>
      <p className={styles.title}>{title}</p>
      <section className="row">
        {items.map(({title: label, description, href}) => (
          <article key={href} className={`col col--6 ${styles.item}`}>
            <DocCardLayout
              item={{type: 'link', label, href, description}}
              title={label}
              description={description}
              href={href}
            />
          </article>
        ))}
      </section>
    </nav>
  );
}
