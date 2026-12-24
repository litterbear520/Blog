import React from 'react';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import cards from '@site/src/data/linkCards';
import posts from '@site/src/data/posts';
import reposts from '@site/src/data/reposts';
import swatches from '@site/src/data/swatches.json';
import { resolveCard } from './model.mjs';
import styles from './styles.module.css';

// 网页封面卡片：封面图、标题、来源，整张卡是一个链接。站内有译文的跳站内，没有的去原文
export default function LinkCard({ href }) {
  const card = resolveCard(href, { cards, posts, swatches, reposts });
  const image = useBaseUrl(card.image);
  return (
    <Link to={card.href} className={styles.card}>
      <span className={styles.cover} style={card.swatch ? { background: card.swatch } : undefined}>
        <img
          className={card.internal ? styles.contain : styles.fill}
          src={image}
          alt=""
          width={card.width}
          height={card.height}
          loading="lazy"
          decoding="async"
        />
      </span>
      <span className={styles.text}>
        <span className={styles.title}>{card.title}</span>
        <span className={styles.site}>{card.site}</span>
      </span>
    </Link>
  );
}
