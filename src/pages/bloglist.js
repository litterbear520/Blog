import Layout from '@theme/Layout';
import React, { useState } from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import { useBaseUrlUtils } from '@docusaurus/useBaseUrl';
import styles from './bloglist.module.css';
import SWATCHES from '../data/swatches.json';
import REPOSTS from '../data/reposts';

const POSTS = [
  {
    title: '重新审视 Claude Code 最佳实践',
    date: '2026-12-20',
    slug: 'rethinking-claude-code-best-practices',
    category: 'AI',
    swatch: 'plum',
    cover: '/img/blog/cover-rethinking-claude-code-best-practices.svg',
  },
  {
    title: '面向编码 Agent 的测试',
    date: '2026-12-19',
    slug: 'testing-coding-agents',
    category: 'AI',
    swatch: 'peach',
    cover: '/img/blog/cover-testing-coding-agents.svg',
  },
  {
    title: '我如何用 Claude Code 构建应用',
    date: '2026-12-15',
    slug: 'claude-code-build-apps',
    category: 'AI',
    swatch: 'olive',
    cover: '/img/blog/cover-claude-code-build-apps.svg',
  },
  {
    title: '语音代理架构：级联、延迟与流水线',
    date: '2026-12-09',
    slug: 'voice-agents-primer',
    category: 'AI',
    swatch: 'heather',
    cover: '/img/blog/cover-voice-agents-primer.svg',
  },
  {
    title: '从零稳定使用claude',
    date: '2026-11-12',
    slug: 'claude-account-guide',
    category: '教程',
    swatch: 'sky',
    cover: '/img/blog/cover-claude-account-guide.svg',
  },
  {
    title: 'OpenAI 招聘经理的求职建议',
    date: '2026-12-04',
    slug: 'openai-hiring-tips',
    category: 'AI',
    swatch: 'coral',
    cover: '/img/blog/cover-openai-hiring-tips.svg',
  },
  {
    title: '如何从零构建多 Agent 编排器（下）',
    date: '2026-12-03',
    slug: 'multi-agent-orchestrator-2',
    category: 'AI',
    swatch: 'mineral',
    cover: '/img/blog/cover-multi-agent-orchestrator-2.svg',
  },
  {
    title: '你的雄心是 Agent 的瓶颈',
    date: '2026-12-02',
    slug: 'ambition-agent-bottleneck',
    category: 'AI',
    swatch: 'peach',
    cover: '/img/blog/cover-ambition-agent-bottleneck.svg',
  },
  {
    title: '如何从零构建多 Agent 编排器（上）',
    date: '2026-12-02',
    slug: 'multi-agent-orchestrator',
    category: 'AI',
    swatch: 'fig',
    cover: '/img/blog/cover-multi-agent-orchestrator.svg',
  },
  {
    title: 'Claude Code 团队如何看待验证',
    date: '2026-11-30',
    slug: 'claude-code-verification',
    category: 'AI',
    swatch: 'oat',
    cover: '/img/blog/cover-claude-code-verification.svg',
  },
  {
    title: '毫无保留地分享一下，我是如何让Claude、GPT和Gemini完美协同的',
    date: '2026-11-24',
    slug: 'claude-gpt-gemini',
    category: 'AI',
    swatch: 'olive',
    cover: '/img/blog/cover-claude-gpt-gemini.svg',
  },
  {
    title: '所有代码都是 slop（除了我的）',
    date: '2026-11-18',
    slug: 'all-code-is-slop',
    category: 'AI',
    swatch: 'cactus',
    cover: '/img/blog/cover-all-code-is-slop.svg',
  },
  {
    title: '构建始终在线的 Agent',
    date: '2026-11-14',
    slug: 'building-always-on-agents',
    category: 'AI',
    swatch: 'clay',
    cover: '/img/blog/cover-building-always-on-agents.svg',
  },
  {
    title: 'Home Repo 模式',
    date: '2026-11-12',
    slug: 'home-repo-pattern',
    category: 'AI',
    swatch: 'coral',
    cover: '/img/blog/cover-home-repo-pattern.svg',
  },
  {
    title: '该用哪个 Claude 模型来构建？Fable、Opus、Sonnet 还是 Haiku',
    date: '2026-11-10',
    slug: 'which-claude-model',
    category: 'AI',
    swatch: 'plum',
    cover: '/img/blog/cover-which-claude-model.svg',
  },
  {
    title: 'Agent 记忆的组成部分',
    date: '2026-11-07',
    slug: 'components-of-agent-memory',
    category: 'AI',
    swatch: 'heather',
    cover: '/img/blog/cover-components-of-agent-memory.svg',
  },
  {
    title: 'Super-agent 设计探索：迈向更自主的 Agent 系统',
    date: '2026-11-06',
    slug: 'super-agent-design',
    category: 'AI',
    swatch: 'fig',
    cover: '/img/blog/cover-super-agent-design.svg',
  },
  {
    title: 'Super-agent是什么',
    date: '2026-11-06',
    slug: 'super-agent',
    category: 'AI',
    swatch: 'peach',
    cover: '/img/blog/cover-super-agent.svg',
  },
  {
    title: '揭秘 AI Agent 评测',
    date: '2026-11-02',
    slug: 'demystifying-evals',
    category: 'AI',
    swatch: 'sky',
    cover: '/img/blog/cover-demystifying-evals.svg',
  },
  {
    title: '如何评估语音代理',
    date: '2026-11-02',
    slug: 'evaluating-voice-agents',
    category: 'AI',
    swatch: 'cactus',
    cover: '/img/blog/cover-evaluating-voice-agents.svg',
  },
  {
    title: '10分钟学会设计Agent架构',
    date: '2026-11-01',
    slug: 'design-agent-architecture',
    category: 'AI',
    swatch: 'mineral',
    cover: '/img/blog/cover-design-agent-architecture.svg',
  },
  {
    title: '构建 Agent：什么时候该把子代理并入主 Agent 循环',
    date: '2026-10-27',
    slug: 'fold-subagents',
    category: 'AI',
    swatch: 'oat',
    cover: '/img/blog/cover-fold-subagents.svg',
  },
  {
    title: '如何驯服Claude',
    date: '2026-10-21',
    slug: 'tame-claude',
    category: '教程',
    swatch: 'olive',
    cover: '/img/blog/cover-tame-claude.svg',
  },
  {
    title: '如何更有雄心地使用 AI',
    date: '2026-10-19',
    slug: 'ambitious-with-ai',
    category: 'AI',
    swatch: 'coral',
    cover: '/img/blog/cover-ambitious-with-ai.svg',
  },
  {
    title: 'Claude Code mod 入门',
    date: '2026-10-14',
    slug: 'claude-code-mods-guide',
    category: 'AI',
    swatch: 'clay',
    cover: '/img/blog/cover-claude-code-mods-guide.svg',
  },
  {
    title: '在 Claude 和 Claude Code 中用好 Opus 5.5',
    date: '2026-09-24',
    slug: 'opus-5-5-guide',
    category: 'AI',
    swatch: 'heather',
    cover: '/img/blog/cover-opus-5-5-guide.svg',
  },
  {
    title: '语音代理中的记忆问题比你想的更难',
    date: '2026-09-09',
    slug: 'voice-agent-memory',
    category: 'AI',
    swatch: 'plum',
    cover: '/img/blog/cover-voice-agent-memory.svg',
  },
  {
    title: 'HTML 的惊人效果',
    date: '2026-07-08',
    slug: 'html-effectiveness',
    category: 'AI',
    swatch: 'oat',
    cover: '/img/blog/cover-html-effectiveness.svg',
  },
  {
    title: '探索你的未知领域',
    date: '2026-07-04',
    slug: 'fable-guide',
    category: 'AI',
    swatch: 'mineral',
    cover: '/img/blog/cover-fable-guide.svg',
  },
  {
    title: '如何自己订阅Claude',
    date: '2026-05-08',
    slug: 'subscribe-claude',
    category: '教程',
    swatch: 'peach',
    cover: '/img/blog/cover-subscribe-claude.svg',
  },
  {
    title: '善用工具弥补技术深度',
    date: '2026-03-13',
    slug: 'ai-and-depth',
    category: 'AI',
    swatch: 'sky',
    cover: '/img/blog/cover-ai-and-depth.svg',
  },
  {
    title: '阿里天池二手车价格预测Top2分享',
    date: '2025-07-04',
    slug: 'tianchi-top2',
    category: '比赛',
    swatch: 'cactus',
    cover: '/img/blog/cover-tianchi-top2.svg',
  },
];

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
                  <CoverImage src={withBaseUrl(post.cover)} eager={i < 3} />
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

function CoverImage({ src, eager }) {
  const [error, setError] = React.useState(false);

  if (error) return null;

  return (
    <img
      className={styles.coverImg}
      src={src}
      alt=""
      loading={eager ? 'eager' : 'lazy'}
      onError={() => setError(true)}
    />
  );
}
