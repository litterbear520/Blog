import Layout from '@theme/Layout';
import React, { useState } from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import { useBaseUrlUtils } from '@docusaurus/useBaseUrl';
import styles from './bloglist.module.css';
import SWATCHES from '../data/swatches.json';
import REPOSTS from '../data/reposts';
import ALL_POSTS from '../data/posts';
import COLLECTION from '../data/collection';

const COLLECTED = new Set(Object.values(COLLECTION).flat());
const POSTS = ALL_POSTS.filter((p) => !COLLECTED.has(p.slug));

const CATEGORIES = ['全部', '教程', 'AI', '比赛'];

function formatDate(dateStr) {
  const d = new Date(dateStr);
  return d.toLocaleDateString('zh-CN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

export default function BlogListPage() {
  const [activeFilter, setActiveFilter] = useState('全部');
  const { withBaseUrl } = useBaseUrlUtils();

  const filtered =
    activeFilter === '全部'
      ? POSTS
      : POSTS.filter((p) => p.category === activeFilter);

  return (
    <Layout title="博客" description="记录技术探索与成长的旅程">
      <main className={styles.page}>
        <header className={styles.hero}>
          <span className={styles.heroLabel}>Blog</span>
          <h1 className={styles.heroTitle}>博客</h1>
          <p className={styles.heroSubtitle}>记录技术探索与成长的旅程</p>
          <div className={styles.heroDivider} />
        </header>

        <div className={styles.filters} role="group" aria-label="按分类筛选">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              aria-pressed={activeFilter === cat}
              className={clsx(
                styles.filterBtn,
                activeFilter === cat && styles.filterActive,
              )}
              onClick={() => setActiveFilter(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <section className={styles.grid}>
          {filtered.map((post, i) => (
            <Link
              key={post.slug}
              to={`/blog/${post.slug}`}
              className={styles.card}
              style={{ '--delay': `${Math.min(i, 5) * 120}ms` }}
            >
              <div
                className={styles.cardVisual}
                style={{ background: SWATCHES[post.swatch] }}
              >
                {post.cover && (
                  <CoverImage src={withBaseUrl(post.cover)} eager={i < 3} lead={i === 0} />
                )}
              </div>
              <div className={styles.cardContent}>
                <time className={styles.cardDate} dateTime={post.date}>
                  {formatDate(post.date)}
                </time>
                <h2 className={styles.cardTitle}>{post.title}</h2>
                <div className={styles.cardFooter}>
                  <span className={styles.cardTags}>
                    <span className={styles.cardTag}>{post.category}</span>
                    {REPOSTS[post.slug] && (
                      <span className={styles.cardTag}>{REPOSTS[post.slug]}</span>
                    )}
                  </span>
                  <span className={styles.cardArrow} aria-hidden="true">→</span>
                </div>
              </div>
            </Link>
          ))}
        </section>
      </main>
    </Layout>
  );
}

function CoverImage({ src, eager, lead }) {
  const [error, setError] = React.useState(false);

  if (error) return null;

  return (
    <img
      className={styles.coverImg}
      src={src}
      alt=""
      loading={eager ? 'eager' : 'lazy'}
      fetchPriority={lead ? 'high' : undefined}
      decoding="async"
      onError={() => setError(true)}
    />
  );
}
