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
import AVATARS from '../data/authorAvatars';
import { avatarOf, cardLabel, groupAuthors, lineParts, paragraphs, replyAvatar, rowText } from './_collection/model.mjs';
import { createSpotlight } from './_collection/spotlight.mjs';

const AUTHORS = groupAuthors({ posts: POSTS, collection: COLLECTION, shortPosts: SHORT_POSTS, avatars: AVATARS });

const FIRST = AUTHORS[0]?.id;
// 首屏最多 7 行（手机上），这几行的封面立即加载，其余滚到附近再加载
const EAGER = new Set(AUTHORS.flatMap((a) => a.posts).slice(0, 7).filter((p) => !p.short).map((p) => p.slug));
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

// 顶栏下方基准线落在哪一节里就算读到哪一节；落在两节之间的空白里，算下一节
// chosen 是刚从目录或锚点跳去的作者，用户自己滚动后为空
function sectionAt(chosen) {
  const sections = AUTHORS.map((a) => document.getElementById(a.id)).filter(Boolean);
  if (!sections.length) return chosen ?? FIRST;
  const line = parseFloat(getComputedStyle(sections[0]).scrollMarginTop) + 1;
  const rects = sections.map((s) => s.getBoundingClientRect());
  const tops = rects.map((r) => r.top);
  const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
  if (atBottom) {
    // 到底以后最后几节的标题到不了基准线：刚跳去的是其中一位、标题还露在顶栏下方，就保持这位；
    // 用户自己滚到底，一律取最后一节
    const chosenTop = tops[sections.findIndex((s) => s.id === chosen)];
    if (chosenTop !== undefined && chosenTop >= line - 2 && chosenTop < window.innerHeight) return chosen;
    return sections[sections.length - 1].id;
  }
  const at = rects.findIndex((r) => r.bottom > line);
  return sections[at < 0 ? sections.length - 1 : at].id;
}

// 弹窗里的短帖正文：空一行分段，段内换行照留，网址做成链接
function Paragraphs({ text }) {
  return paragraphs(text).map((lines, i) => (
    <p key={i}>
      {lines.map((line, j) => (
        <React.Fragment key={j}>
          {j > 0 && <br />}
          {lineParts(line).map((part, k) => (part.href
            ? <a key={k} href={part.href} target="_blank" rel="noopener noreferrer">{part.text}</a>
            : part.text))}
        </React.Fragment>
      ))}
    </p>
  ));
}

// 帖子下面作者回复别人的对话：一段一张卡片，提问在上、作者的回答在下。
// 先叠着放，第一张整张露出来，后面几张压在下面只露出边；点一下摊开，摊开后可以收起
function Replies({ post, orig }) {
  const { withBaseUrl } = useBaseUrlUtils();
  const [spread, setSpread] = useState(false);
  const toggled = useRef(false);
  const peekRef = useRef(null);
  const foldRef = useRef(null);
  const replies = post.replies;
  const stacked = !spread && replies.length > 1;
  const text = (o) => (orig && o.en ? o.en : o.zh);
  const lang = orig && post.en ? 'en' : undefined;
  const cardsId = `replies-${post.id}`;

  // 摊开或收起以后，焦点落到换上来的那个按钮上，用键盘的读者不丢位置
  useEffect(() => {
    if (!toggled.current) return;
    (spread ? foldRef : peekRef).current?.focus();
  }, [spread]);
  const toggle = (next) => { toggled.current = true; setSpread(next); };
  // 叠着时点卡片任何地方都摊开；点的是卡片里的链接，或是在卡片里选字，不算
  const onCards = (e) => {
    if (!stacked || e.target.closest('a, button') || String(window.getSelection())) return;
    toggle(true);
  };

  return (
    <div className={styles.replies}>
      <div id={cardsId} className={clsx(styles.cards, stacked ? styles.stacked : spread && styles.spread)} onClick={onCards}>
        {replies.map((r, i) => (
          <article key={i} className={styles.card} aria-hidden={stacked && i > 0 ? 'true' : undefined}>
            <div className={styles.cardQ}>
              <img className={styles.cardAvatar} src={withBaseUrl(replyAvatar(r))} alt="" width="28" height="28" loading="lazy" decoding="async" />
              <div>
                <b>{r.name}</b>
                <div lang={lang}><Paragraphs text={text(r)} /></div>
              </div>
            </div>
            <div className={styles.cardA}>
              <img className={styles.cardAvatar} src={withBaseUrl(avatarOf(post))} alt="" width="28" height="28" loading="lazy" decoding="async" />
              <div lang={lang}>
                <span className={styles.srOnly}>{post.author}：</span>
                <Paragraphs text={text(r.answer)} />
              </div>
            </div>
          </article>
        ))}
        {stacked && (
          <button
            type="button"
            ref={peekRef}
            className={styles.peek}
            aria-expanded="false"
            aria-controls={cardsId}
            aria-label={`展开其余 ${replies.length - 1} 条回复`}
            onClick={() => toggle(true)}
          >
            {replies.slice(1).map((r, i) => <img key={i} src={withBaseUrl(replyAvatar(r))} alt="" width="18" height="18" />)}
            +{replies.length - 1}
          </button>
        )}
      </div>
      {spread && (
        <button type="button" ref={foldRef} className={styles.fold} aria-expanded="true" aria-controls={cardsId} onClick={() => toggle(false)}>
          收起
        </button>
      )}
    </div>
  );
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
      {post.replies?.length > 0 && <Replies post={post} orig={orig} />}
      <a className={styles.xLink} href={post.url} target="_blank" rel="noopener noreferrer" aria-label="在 X 上看原帖" title="在 X 上看原帖">
        <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
          <path fill="currentColor" d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z" />
        </svg>
      </a>
    </dialog>
  );
}

// 短帖行的字，全用原文：有开场白时开场白加粗一行、后面的正文一行；没有时正文排两行
function ShortRowText({ text }) {
  const { lead, body } = rowText(text);
  if (!lead) return <span className={styles.snippet}>{body}</span>;
  return (
    <span className={styles.snippetPair}>
      <span className={styles.lead}>{lead}</span>
      <span className={styles.leadBody}>{body}</span>
    </span>
  );
}

export default function CollectionPage() {
  const { withBaseUrl } = useBaseUrlUtils();
  const [current, setCurrent] = useState(FIRST);
  const [openPost, setOpenPost] = useState(null);
  const jumpRef = useRef(null);
  // 点了作者以后，滚动途中和到达之后都保持这位作者；这次滚动停下就松开，之后不管用滚轮、键盘还是拖滚动条都照常跟随
  const pinned = useRef(false);
  // 跳去的作者。滚到底时最后几节的标题到不了顶上，靠它记住跳去的是哪一位；用户一用滚轮、触摸或按键滚动就清掉
  const chosen = useRef(null);
  // 跳到一位作者以后，滚动停下时别的作者暗下去一会儿，只留这一位，看得出跳到的是哪一位
  const spotlight = useRef(null);
  spotlight.current ??= createSpotlight(afterScroll);
  const flash = (el) => spotlight.current.jump(el);

  useEffect(() => {
    const start = hashId();
    if (AUTHORS.some((a) => a.id === start)) {
      pinned.current = true;
      chosen.current = start;
      setCurrent(start);
      // 浏览器加载时会按锚点滚一次；页面在客户端才渲染出来的情况下没有，这里补上
      requestAnimationFrame(() => {
        const el = document.getElementById(start);
        if (!el) return;
        el.scrollIntoView({ block: 'start' });
        flash(el);
      });
    } else {
      setCurrent(sectionAt(null));
    }
    let frame = 0;
    let settle = 0;
    const unpin = () => { pinned.current = false; };
    // 读者自己滚动：聚光灯也熄掉，还没放的不再放
    const release = () => { pinned.current = false; chosen.current = null; spotlight.current.stop(); };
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
        setCurrent(sectionAt(chosen.current));
      });
    };
    // 同一页里只改锚点（地址栏、站内链接）时，跟到那位作者
    const onHash = () => {
      const id = hashId();
      const el = document.getElementById(id);
      if (!el || !AUTHORS.some((a) => a.id === id)) return;
      pinned.current = true;
      chosen.current = id;
      setCurrent(id);
      el.scrollIntoView({ block: 'start' });
      flash(el);
    };
    const onKey = (e) => {
      if (['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End', ' '].includes(e.key)) release();
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    if (hasScrollEnd) window.addEventListener('scrollend', unpin);
    window.addEventListener('wheel', release, { passive: true });
    window.addEventListener('touchstart', release, { passive: true });
    window.addEventListener('keydown', onKey);
    window.addEventListener('hashchange', onHash);
    return () => {
      window.removeEventListener('hashchange', onHash);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('scrollend', unpin);
      window.removeEventListener('wheel', release);
      window.removeEventListener('touchstart', release);
      window.removeEventListener('keydown', onKey);
      cancelAnimationFrame(frame);
      clearTimeout(settle);
      spotlight.current.stop();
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
    chosen.current = id;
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
        <div className={styles.list}>
          {AUTHORS.map((a) => (
            <section key={a.id} id={a.id} tabIndex={-1} className={styles.section} aria-labelledby={`${a.id}-h`}>
              <div className={styles.authorHead}>
                {a.avatar
                  ? <img className={styles.authorAvatar} src={withBaseUrl(a.avatar)} alt="" width="44" height="44" loading="lazy" decoding="async" />
                  : <span className={clsx(styles.authorAvatar, styles.authorMark)} aria-hidden="true">{a.mark}</span>}
                <h2 id={`${a.id}-h`} className={styles.author}>{a.name}</h2>
              </div>
              <ul className={styles.rows}>
                {a.posts.map((p) => (
                  <li key={p.short ? p.id : p.slug} className={styles.item}>
                    {p.short ? (
                      <button
                        type="button"
                        className={clsx(styles.row, styles.shortRow)}
                        aria-haspopup="dialog"
                        aria-label={cardLabel(p)}
                        onClick={() => setOpenPost(p)}
                      >
                        <ShortRowText text={p.zh} />
                        <span className={styles.rowEnd}>
                          {p.replies?.length > 0 && <span className={styles.pile} aria-hidden="true">{p.replies.length}</span>}
                          <time className={styles.date} dateTime={p.date}>{p.date.replace(/-/g, '.')}</time>
                        </span>
                      </button>
                    ) : (
                      <Link to={`/blog/${p.slug}`} className={styles.row}>
                        <span className={styles.thumb} style={{ background: SWATCHES[p.swatch] }}>
                          {p.cover && (
                            <img
                              src={withBaseUrl(p.cover)}
                              alt=""
                              width="81"
                              height="81"
                              loading={EAGER.has(p.slug) ? 'eager' : 'lazy'}
                              decoding="async"
                            />
                          )}
                        </span>
                        <span className={styles.rowTitle}>{p.title}</span>
                        <time className={styles.date} dateTime={p.date}>{p.date.replace(/-/g, '.')}</time>
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
        <ShortPostDialog key={openPost?.id} post={openPost} onClose={() => setOpenPost(null)} />
      </main>
    </Layout>
  );
}
