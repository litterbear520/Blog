import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import CopyMarkdownButton from '../components/CopyMarkdownButton';
import { useReducedMotion, useSnowSeason, useSnowing } from '../components/Snow/store';

const mdUrlOf = (pathname) => `${pathname.replace(/\/$/, '')}.md`;
const hasMarkdown = new Map();
function checkMarkdown(pathname) {
  if (!hasMarkdown.has(pathname)) {
    hasMarkdown.set(pathname, fetch(mdUrlOf(pathname), { method: 'HEAD' })
      .then((r) => r.ok && /markdown|text\/plain/.test(r.headers.get('content-type') || ''))
      .catch(() => false));
  }
  return hasMarkdown.get(pathname);
}

// 画雪的组件和 Worker 单独成块，雪季里页面空闲下来才下载；主包里只有雪季判断和停雪按钮
function useSky() {
  const season = useSnowSeason();
  const snowing = useSnowing();
  const reduced = useReducedMotion();
  const [Sky, setSky] = useState(null);
  const wanted = season && snowing && !reduced;

  useEffect(() => {
    if (!wanted || Sky) return undefined;
    let cancelled = false;
    const load = () => {
      import('../components/Snow/Sky').then((module) => {
        if (!cancelled) setSky(() => module.default);
      });
    };
    if ('requestIdleCallback' in window) {
      const id = window.requestIdleCallback(load, { timeout: 2000 });
      return () => {
        cancelled = true;
        window.cancelIdleCallback(id);
      };
    }
    const id = window.setTimeout(load, 200);
    return () => {
      cancelled = true;
      window.clearTimeout(id);
    };
  }, [wanted, Sky]);

  return wanted && Sky ? <Sky /> : null;
}

export default function Root({ children }) {
  const sky = useSky();

  useEffect(() => {
    function isContentPage() {
      return /^\/(docs|blog)(\/|$)/.test(window.location.pathname);
    }

    async function injectButton() {
      if (!isContentPage()) return;
      if (document.querySelector('[data-copy-md-btn]')) return;

      const h1 = document.querySelector('article .markdown > header h1, article .markdown > h1, article > header > h1');
      if (!h1) return;

      const pathname = window.location.pathname;
      if (!(await checkMarkdown(pathname))) return;
      if (window.location.pathname !== pathname || !h1.isConnected || document.querySelector('[data-copy-md-btn]')) return;

      const container = document.createElement('span');
      container.setAttribute('data-copy-md-btn', 'true');
      const header = h1.parentElement;
      if (header && header.tagName === 'HEADER') {
        const line = parseFloat(getComputedStyle(h1).lineHeight) || h1.getBoundingClientRect().height;
        container.style.marginTop = `${Math.max(0, (line - 28) / 2)}px`;
        header.classList.add('copy-md-row');
        h1.after(container);
      } else {
        h1.style.display = 'flex';
        h1.style.alignItems = 'center';
        h1.style.justifyContent = 'space-between';
        container.style.marginLeft = '16px';
        h1.appendChild(container);
      }

      createRoot(container).render(<CopyMarkdownButton />);
    }

    injectButton();

    const observer = new MutationObserver(() => {
      injectButton();
    });

    observer.observe(document.body, {
      childList: true,
      subtree: true,
    });

    return () => observer.disconnect();
  }, []);

  return (
    <>
      {children}
      {sky}
    </>
  );
}
