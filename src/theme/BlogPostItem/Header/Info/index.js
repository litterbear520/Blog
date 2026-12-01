import React from 'react';
import Info from '@theme-original/BlogPostItem/Header/Info';
import { useBlogPost } from '@docusaurus/plugin-content-blog/client';
import REPOSTS from '@site/src/data/reposts';
import styles from './styles.module.css';

// 标题下的“日期 · 阅读时长”后面接上“ · 译文”或“ · 转载”，名单和博客列表卡片共用。
// 原组件没开放复制改写，所以包一层，把标签排在它同一行。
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
