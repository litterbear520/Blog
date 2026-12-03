import React, { useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import CopyMarkdownButton from '../components/CopyMarkdownButton';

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

export default function Root({ children }) {
  useEffect(() => {
    function isContentPage() {
      return /^\/(docs|roadmap|blog)(\/|$)/.test(window.location.pathname);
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

  return <>{children}</>;
}
