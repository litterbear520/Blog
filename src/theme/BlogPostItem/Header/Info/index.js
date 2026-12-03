import React from 'react';
import Info from '@theme-original/BlogPostItem/Header/Info';
import { useBlogPost } from '@docusaurus/plugin-content-blog/client';
import REPOSTS from '@site/src/data/reposts';
import styles from './styles.module.css';

export default function InfoWrapper(props) {
  const { frontMatter } = useBlogPost();
  const label = REPOSTS[frontMatter.slug];
  if (!label) return <Info {...props} />;

  return (
    <div className={styles.row}>
      <Info {...props} />
      <span className={styles.repost}>{' · '}{label}</span>
    </div>
  );
}
