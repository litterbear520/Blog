import Layout from '@theme/Layout';
import React, { useEffect, useRef, useState } from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import { useBaseUrlUtils } from '@docusaurus/useBaseUrl';
import styles from './collection.module.css';
import SWATCHES from '../data/swatches.json';
import POSTS from '../data/posts';
import COLLECTION from '../data/collection';
import SHORT_POSTS from '../data/shortPosts';
import { cardLabel, groupAuthors, lineParts, paragraphs } from './_collection/model.mjs';

const AUTHORS = groupAuthors({ posts: POSTS, collection: COLLECTION, shortPosts: SHORT_POSTS });

const FIRST = AUTHORS[0]?.id;
const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// 作者改过名，旧锚点照样跳到这位作者
const RENAMED = { 'a-Lauren-Tan': 'a-poteto', 'a-Erwin-Wu': 'a-Erwin', 'a-夙愿': 'a-夙愿学长' };

function hashId() {
  try {
    const id = decodeURIComponent(window.location.hash.slice(1));
    return RENAMED[id] ?? id;
  } catch {
    return '';
  }
}

// 滚动停下后执行 done。scrollIntoView 返回的 Promise 在 Chrome 里滚动整页时会提前兑现，所以等 scrollend；
// 没有 scrollend 的浏览器，或者目标已在原位、根本没滚动时，100 毫秒内没有新的 scroll 事件就算停下
function afterScroll(done) {
  let timer = 0;
  const finish = () => {
    clearTimeout(timer);
    window.removeEventListener('scrollend', finish);
    window.removeEventListener('scroll', onScroll);
    done();
  };
  const onScroll = () => {
    clearTimeout(timer);
    timer = setTimeout(finish, 100);
  };
  window.addEventListener('scrollend', finish);
  window.addEventListener('scroll', onScroll, { passive: true });
  timer = setTimeout(finish, 100);
}

// 节标题越过顶栏下方的基准线就算读到这一节。几位作者并排在同一行时，当前作者在这一行里就保持它，否则取这一行的第一位
function sectionAt(prev) {
  const sections = AUTHORS.map((a) => document.getElementById(a.id)).filter(Boolean);
  if (!sections.length) return prev;
  const line = parseFloat(getComputedStyle(sections[0]).scrollMarginTop) + 1;
  const tops = sections.map((s) => s.getBoundingClientRect().top);
  const passed = tops.filter((t) => t <= line);
  let row = passed.length ? Math.max(...passed) : tops[0];
  const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
  if (atBottom) {
    // 到底以后最后几行越不过基准线：当前作者还在屏幕里就保持它，否则取最后一行
    const prevTop = tops[sections.findIndex((s) => s.id === prev)];
    if (prevTop !== undefined && prevTop >= 0 && prevTop < window.innerHeight) return prev;
    row = Math.max(...tops);
  }
  const inRow = sections.filter((_, i) => Math.abs(tops[i] - row) < 2).map((s) => s.id);
  return inRow.includes(prev) ? prev : inRow[0];
}

// 短帖正文。卡片本身是按钮，里面不能放 <p> 和链接，所以卡片上写 plain：段落用 <span>，网址只显示成文字
function Paragraphs({ text, plain = false }) {
  const Para = plain ? 'span' : 'p';
  return paragraphs(text).map((lines, i) => (
    <Para key={i} className={plain ? styles.para : undefined}>
      {lines.map((line, j) => (
        <React.Fragment key={j}>
          {j > 0 && <br />}
          {lineParts(line).map((part, k) => (part.href && !plain
            ? <a key={k} href={part.href} target="_blank" rel="noopener noreferrer">{part.text}</a>
            : part.text))}
        </React.Fragment>
      ))}
    </Para>
  ));
}

// 点在弹窗外面（背景上）才算点背景：弹窗的内边距也是 dialog 自己，只比 target 会把它当成背景。
// 按下和松开都在背景上才关，在正文里拖选文字、松手落到外面时不关
function outside(e) {
  const r = e.currentTarget.getBoundingClientRect();
  return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
}

// 点开一条短帖：弹窗里读全文，英文帖子可以切到原文
function ShortPostDialog({ post, onClose }) {
  const { withBaseUrl } = useBaseUrlUtils();
  const ref = useRef(null);
  const downOutside = useRef(false);
  // 每打开一条都从中文开始：页面上给这个组件写了 key={post.id}，换一条就是新的组件
  const [orig, setOrig] = useState(false);

  useEffect(() => {
    const dialog = ref.current;
    if (!post || !dialog || dialog.open) return;
    dialog.showModal();
    // showModal 默认把焦点给第一个按钮（关闭），鼠标点开也会描出焦点框；改成弹窗本身，Tab 照样能走到按钮
    dialog.focus();
  }, [post]);

  if (!post) return null;
  return (
    <dialog
      ref={ref}
      tabIndex={-1}
      className={styles.dialog}
      aria-labelledby="short-post-author"
      onClose={onClose}
      onPointerDown={(e) => { downOutside.current = e.target === e.currentTarget && outside(e); }}
      onClick={(e) => {
        if (downOutside.current && e.target === e.currentTarget && outside(e)) e.currentTarget.close();
        downOutside.current = false;
      }}
    >
      <div className={styles.dialogTools}>
        {post.en && (
          <div className={styles.lang} role="group" aria-label="显示语言">
            <button type="button" aria-pressed={!orig} onClick={() => setOrig(false)}>中</button>
            <button type="button" aria-pressed={orig} onClick={() => setOrig(true)}>EN</button>
          </div>
        )}
        <button type="button" className={styles.close} aria-label="关闭" onClick={() => ref.current.close()}>×</button>
      </div>
      <h2 id="short-post-author" className={styles.dialogAuthor}>{post.author}</h2>
      <time className={styles.date} dateTime={post.date}>{post.date.replace(/-/g, '.')}</time>
      <div className={styles.dialogText} lang={orig && post.en ? 'en' : undefined}>
        <Paragraphs text={orig && post.en ? post.en : post.zh} />
      </div>
      {post.images?.map((src) => (
        <img key={src} className={styles.dialogImage} src={withBaseUrl(src)} alt="" loading="lazy" decoding="async" />
      ))}
      <a className={styles.xLink} href={post.url} target="_blank" rel="noopener noreferrer" aria-label="在 X 上看原帖" title="在 X 上看原帖">
        <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
          <path fill="currentColor" d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z" />
        </svg>
      </a>
    </dialog>
  );
}

export default function CollectionPage() {
  const { withBaseUrl } = useBaseUrlUtils();
  const [current, setCurrent] = useState(FIRST);
  const [openPost, setOpenPost] = useState(null);
  const jumpRef = useRef(null);
  // 点了作者以后，滚动途中和到达之后都保持这位作者；这次滚动停下就松开，之后不管用滚轮、键盘还是拖滚动条都照常跟随
  const pinned = useRef(false);
  // 跳到一位作者以后，滚动停下时把这一节的名字和卡片闪一下：几位作者并排在一行时，看得出跳到的是哪一位。
  // 每跳一次加一，还没停下又跳了别处，前一次就不闪
  const jumps = useRef(0);

  function flash(el) {
    const n = ++jumps.current;
    afterScroll(() => {
      if (n !== jumps.current) return;
      el.removeAttribute('data-flash');
      void el.offsetWidth; // 同一位作者连点两次时让动画从头再放
      el.setAttribute('data-flash', '');
      el.addEventListener('animationend', () => el.removeAttribute('data-flash'), { once: true });
    });
  }

  useEffect(() => {
    const start = hashId();
    if (AUTHORS.some((a) => a.id === start)) {
      pinned.current = true;
      setCurrent(start);
      // 浏览器加载时会按锚点滚一次；页面在客户端才渲染出来的情况下没有，这里补上
      requestAnimationFrame(() => {
        const el = document.getElementById(start);
        if (!el) return;
        el.scrollIntoView({ block: 'start' });
        flash(el);
      });
    } else {
      setCurrent((prev) => sectionAt(prev));
    }
    let frame = 0;
    let settle = 0;
    const unpin = () => { pinned.current = false; };
    // 不支持 scrollend 的浏览器，滚动停 150 毫秒算停下
    const hasScrollEnd = 'onscrollend' in window;
    const onScroll = () => {
      if (pinned.current) {
        if (!hasScrollEnd) {
          clearTimeout(settle);
          settle = setTimeout(unpin, 150);
        }
        return;
      }
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        setCurrent((prev) => sectionAt(prev));
      });
    };
    // 同一页里只改锚点（地址栏、站内链接）时，跟到那位作者
    const onHash = () => {
      const id = hashId();
      const el = document.getElementById(id);
      if (!el || !AUTHORS.some((a) => a.id === id)) return;
      pinned.current = true;
      setCurrent(id);
      el.scrollIntoView({ block: 'start' });
      flash(el);
    };
    const onKey = (e) => {
      if (['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End', ' '].includes(e.key)) unpin();
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    if (hasScrollEnd) window.addEventListener('scrollend', unpin);
    window.addEventListener('wheel', unpin, { passive: true });
    window.addEventListener('touchstart', unpin, { passive: true });
    window.addEventListener('keydown', onKey);
    window.addEventListener('hashchange', onHash);
    return () => {
      window.removeEventListener('hashchange', onHash);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('scrollend', unpin);
      window.removeEventListener('wheel', unpin);
      window.removeEventListener('touchstart', unpin);
      window.removeEventListener('keydown', onKey);
      cancelAnimationFrame(frame);
      clearTimeout(settle);
      jumps.current += 1;
    };
  }, []);

  // 地址里的锚点跟着当前作者走，后退回来时停在离开前读到的作者；在第一位作者时不带锚点
  useEffect(() => {
    if (!current) return;
    const hash = current === FIRST ? '' : `#${encodeURIComponent(current)}`;
    if (window.location.hash !== hash) {
      window.history.replaceState(window.history.state, '', `${window.location.pathname}${window.location.search}${hash}`);
    }
    const jump = jumpRef.current;
    const link = jump?.querySelector(`[data-id="${CSS.escape(current)}"]`);
    if (!link) return;
    const behavior = reducedMotion() ? 'auto' : 'smooth';
    if (jump.scrollWidth > jump.clientWidth) {
      jump.scrollTo({ left: link.offsetLeft - (jump.clientWidth - link.offsetWidth) / 2, behavior });
    } else if (link.offsetTop < jump.scrollTop || link.offsetTop + link.offsetHeight > jump.scrollTop + jump.clientHeight) {
      jump.scrollTo({ top: link.offsetTop - jump.clientHeight / 2, behavior });
    }
  }, [current]);

  function go(e, id) {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    const el = document.getElementById(id);
    if (!el) return;
    pinned.current = true;
    setCurrent(id);
    el.scrollIntoView({ behavior: reducedMotion() ? 'auto' : 'smooth', block: 'start' });
    el.focus({ preventScroll: true });
    flash(el);
  }

  return (
    <Layout title="收藏" description="别人写的好文章和短帖，收在这里">
      <main className={styles.page}>
        <nav className={styles.jump} ref={jumpRef} aria-label="作者">
          {AUTHORS.map((a) => (
            <a
              key={a.id}
              href={`#${a.id}`}
              data-id={a.id}
              aria-current={current === a.id ? 'true' : undefined}
              className={clsx(styles.jumpLink, current === a.id && styles.jumpActive)}
              onClick={(e) => go(e, a.id)}
            >
              {a.name}
            </a>
          ))}
        </nav>
        <h1 className={styles.title}>收藏</h1>
        <div className={styles.grid}>
          {AUTHORS.map((a, ai) => (
            <section
              key={a.id}
              id={a.id}
              tabIndex={-1}
              className={styles.section}
              style={{ '--s4': Math.min(a.posts.length, 4), '--s2': Math.min(a.posts.length, 2) }}
              aria-labelledby={`${a.id}-h`}
            >
              <h2 id={`${a.id}-h`} className={styles.author}>{a.name}</h2>
              <div className={styles.cards}>
                {a.posts.map((p, pi) => (p.short ? (
                  <button
                    key={p.id}
                    type="button"
                    className={clsx(styles.card, styles.shortCard)}
                    aria-haspopup="dialog"
                    aria-label={cardLabel(p)}
                    onClick={() => setOpenPost(p)}
                  >
                    <span className={styles.quote}><Paragraphs text={p.zh} plain /></span>
                    <span className={styles.body}>
                      <time className={styles.date} dateTime={p.date}>{p.date.replace(/-/g, '.')}</time>
                    </span>
                  </button>
                ) : (
                  <Link key={p.slug} to={`/blog/${p.slug}`} className={styles.card}>
                    <span className={styles.cover} style={{ background: SWATCHES[p.swatch] }}>
                      {p.cover && (
                        <img
                          src={withBaseUrl(p.cover)}
                          alt=""
                          loading={ai === 0 && pi < 4 ? 'eager' : 'lazy'}
                          fetchPriority={ai === 0 && pi === 0 ? 'high' : undefined}
                          decoding="async"
                        />
                      )}
                    </span>
                    <span className={styles.body}>
                      <time className={styles.date} dateTime={p.date}>{p.date.replace(/-/g, '.')}</time>
                      <span className={styles.cardTitle}>{p.title}</span>
                    </span>
                  </Link>
                )))}
              </div>
            </section>
          ))}
        </div>
        <ShortPostDialog key={openPost?.id} post={openPost} onClose={() => setOpenPost(null)} />
      </main>
    </Layout>
  );
}
