import Layout from '@theme/Layout';
import React, { useEffect, useRef, useState } from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import { useBaseUrlUtils } from '@docusaurus/useBaseUrl';
import styles from './collection.module.css';
import SWATCHES from '../data/swatches.json';
import POSTS from '../data/posts';
import COLLECTION from '../data/collection';

const BY_SLUG = new Map(POSTS.map((p) => [p.slug, p]));
const latin = (s) => /^[A-Za-z]/.test(s);

// 作者按篇数从多到少；篇数相同时英文名 A–Z 在前，中文名在后。每位作者的文章按日期从新到旧
const AUTHORS = Object.entries(COLLECTION)
  .map(([name, slugs]) => ({
    name,
    id: `a-${name.replace(/\s+/g, '-')}`,
    posts: slugs.map((s) => BY_SLUG.get(s)).filter(Boolean).sort((a, b) => b.date.localeCompare(a.date)),
  }))
  .sort((a, b) => b.posts.length - a.posts.length
    || latin(b.name) - latin(a.name)
    || a.name.localeCompare(b.name, latin(a.name) ? 'en' : 'zh-Hans-CN'));

// 节标题停在顶栏（手机上再加作者栏）下方这么远的地方
function topOffset(jump) {
  const nav = document.querySelector('.navbar')?.getBoundingClientRect().height ?? 60;
  const bar = getComputedStyle(jump).display === 'flex' ? jump.getBoundingClientRect().height : 0;
  return nav + bar + 24;
}

export default function CollectionPage() {
  const { withBaseUrl } = useBaseUrlUtils();
  const [current, setCurrent] = useState(AUTHORS[0]?.id);
  const jumpRef = useRef(null);
  const lock = useRef(null);
  const lockTimer = useRef(0);

  // 当前作者跟着滚动走：节标题越过基准线的最后一节；滚到页底时，点过的那节还在屏幕里就保持它
  useEffect(() => {
    const jump = jumpRef.current;
    let frame = 0;
    const spy = () => {
      frame = 0;
      if (lock.current) return;
      const line = topOffset(jump) + 1;
      let id = AUTHORS[0].id;
      for (const a of AUTHORS) {
        const el = document.getElementById(a.id);
        if (el && el.getBoundingClientRect().top <= line) id = a.id;
      }
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      setCurrent((prev) => {
        if (atBottom && prev) {
          const top = document.getElementById(prev)?.getBoundingClientRect().top;
          if (top >= 0 && top < window.innerHeight) return prev;
        }
        return id;
      });
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(spy); };
    window.addEventListener('scroll', onScroll, { passive: true });
    const start = decodeURIComponent(window.location.hash.slice(1));
    if (AUTHORS.some((a) => a.id === start)) go(start, false);
    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(frame);
      clearTimeout(lockTimer.current);
    };
  }, []);

  // 当前作者在作者栏里看不到时，把它滚进来（手机上横向居中）
  useEffect(() => {
    const jump = jumpRef.current;
    const link = jump?.querySelector(`[data-id="${CSS.escape(current)}"]`);
    if (!link) return;
    if (jump.scrollWidth > jump.clientWidth) {
      jump.scrollTo({ left: link.offsetLeft - (jump.clientWidth - link.offsetWidth) / 2, behavior: 'smooth' });
    } else if (link.offsetTop < jump.scrollTop || link.offsetTop + link.offsetHeight > jump.scrollTop + jump.clientHeight) {
      link.scrollIntoView({ block: 'nearest' });
    }
  }, [current]);

  function go(id, smooth) {
    const el = document.getElementById(id);
    if (!el) return;
    lock.current = id;
    setCurrent(id);
    window.history.replaceState(null, '', `#${id}`);
    window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - topOffset(jumpRef.current) + 1, behavior: smooth ? 'smooth' : 'instant' });
    // 只解除这一次跳转的锁：连点几位作者时，上一次的超时不能把新的锁放掉
    const release = () => { if (lock.current === id) lock.current = null; };
    window.addEventListener('scrollend', release, { once: true });
    clearTimeout(lockTimer.current);
    lockTimer.current = setTimeout(release, 1200);
  }

  return (
    <Layout title="收藏" description="别人写的好文章，译成中文收在这里">
      <main className={styles.page}>
        <header className={styles.head}>
          <h1 className={styles.title}>收藏</h1>
        </header>
        <div className={styles.wrap}>
          <nav className={styles.jump} ref={jumpRef} aria-label="作者">
            {AUTHORS.map((a) => (
              <a
                key={a.id}
                href={`#${a.id}`}
                data-id={a.id}
                className={clsx(styles.jumpLink, current === a.id && styles.jumpActive)}
                onClick={(e) => { e.preventDefault(); go(a.id, true); }}
              >
                {a.name}
              </a>
            ))}
          </nav>
          <div>
            {AUTHORS.map((a) => (
              <section key={a.id} id={a.id} className={styles.section}>
                <h2 className={styles.author}>{a.name}</h2>
                {a.posts.map((p) => (
                  <Link key={p.slug} to={`/blog/${p.slug}`} className={styles.item}>
                    <span className={styles.thumb} style={{ background: SWATCHES[p.swatch] }}>
                      {p.cover && <img src={withBaseUrl(p.cover)} alt="" loading="lazy" />}
                    </span>
                    <span className={styles.itemTitle}>{p.title}</span>
                    <time className={styles.date} dateTime={p.date}>{p.date.replace(/-/g, '.')}</time>
                  </Link>
                ))}
              </section>
            ))}
          </div>
        </div>
      </main>
    </Layout>
  );
}
