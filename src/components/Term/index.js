import React, { useCallback, useEffect, useId, useRef } from 'react';
import { placeTip } from './placement.mjs';
import styles from './styles.module.css';

export default function Term({ tip, children }) {
  const id = useId();
  const termRef = useRef(null);
  const tipRef = useRef(null);

  const place = useCallback(() => {
    const term = termRef.current;
    const el = tipRef.current;
    if (!term || !el) return;
    const anchor = term.getClientRects()[0] ?? term.getBoundingClientRect();
    const { left, top, side, arrow } = placeTip({
      anchor,
      tip: { width: el.offsetWidth, height: el.offsetHeight },
      viewportWidth: document.documentElement.clientWidth,
      topInset: document.querySelector('.navbar')?.getBoundingClientRect().bottom ?? 0,
    });
    el.style.setProperty('--tip-left', `${left}px`);
    el.style.setProperty('--tip-top', `${top}px`);
    el.style.setProperty('--tip-arrow', `${arrow}px`);
    el.dataset.side = side;
  }, []);

  const onKey = useCallback((e) => {
    if (e.key === 'Escape' && termRef.current) termRef.current.dataset.dismissed = '';
  }, []);

  const unfollow = useCallback(() => {
    window.removeEventListener('scroll', place, true);
    window.removeEventListener('resize', place);
    window.removeEventListener('keydown', onKey);
    if (termRef.current) delete termRef.current.dataset.dismissed;
  }, [place, onKey]);

  // capture 才收得到表格内部的滚动
  const show = useCallback(() => {
    place();
    window.addEventListener('scroll', place, { capture: true, passive: true });
    window.addEventListener('resize', place);
    window.addEventListener('keydown', onKey);
  }, [place, onKey]);

  useEffect(() => unfollow, [unfollow]);

  return (
    <span
      ref={termRef}
      className={styles.term}
      tabIndex={0}
      aria-describedby={id}
      onMouseEnter={show}
      onMouseLeave={unfollow}
      onFocus={show}
      onBlur={unfollow}
    >
      {children}
      <span ref={tipRef} role="tooltip" id={id} className={styles.tip}>
        {tip}
      </span>
    </span>
  );
}
