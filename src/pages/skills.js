import React, { useState } from 'react';
import Layout from '@theme/Layout';
import clsx from 'clsx';
import SkillCard from '@site/src/components/SkillCard';
import { CATEGORIES, SKILLS } from '@site/src/data/skills';
import styles from './skills.module.css';

const FILTERS = ['全部', ...CATEGORIES, '个人'];
const matches = (skill, filter) =>
  filter === '全部' ||
  (filter === '个人' ? skill.source === '自建' : skill.category === filter);
const countOf = (filter) => SKILLS.filter((s) => matches(s, filter)).length;

export default function SkillsPage() {
  const [activeFilter, setActiveFilter] = useState('全部');
  const [expandedId, setExpandedId] = useState(null);

  const filtered = SKILLS.filter((s) => matches(s, activeFilter));

  return (
    <Layout title="Skills" description="我常用的和自己创建的 Claude 技能">
      <main className={styles.page}>
        <header className={styles.hero}>
          <span className={styles.heroLabel}>Skill Hub</span>
          <h1 className={styles.heroTitle}>Skills</h1>
          <p className={styles.heroSubtitle}>我常用的和自己创建的 Claude 技能</p>
          <div className={styles.heroDivider} />
        </header>

        <div className={styles.filters} role="group" aria-label="按分类筛选">
          {FILTERS.map((filter) => (
            <button
              key={filter}
              type="button"
              aria-pressed={activeFilter === filter}
              className={clsx(
                styles.filterBtn,
                activeFilter === filter && styles.filterActive,
              )}
              onClick={() => {
                setActiveFilter(filter);
                setExpandedId(null);
              }}
            >
              {filter}
              <span className={styles.filterCount}>{countOf(filter)}</span>
            </button>
          ))}
        </div>

        <section className={styles.grid}>
          {filtered.map((skill, i) => (
            <SkillCard
              key={skill.id}
              skill={skill}
              expanded={expandedId === skill.id}
              onToggle={() =>
                setExpandedId(expandedId === skill.id ? null : skill.id)
              }
              delay={Math.min(i, 5) * 100}
            />
          ))}
        </section>
      </main>
    </Layout>
  );
}
