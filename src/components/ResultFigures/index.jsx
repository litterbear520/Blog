import React, { useCallback, useEffect, useId, useRef, useState } from 'react';
import FigureFrame from '@site/src/components/FigureFrame';
import styles from './styles.module.css';

// 战绩表：一行一个对手，数字放大；focal 是要突出的那一列（从 0 数）。
export function ScoreTable({ fig, corner, columns, rows, focal = 0, label, children }) {
  return (
    <FigureFrame fig={fig} caption={children}>
      <table className={styles.score} aria-label={label}>
        <thead>
          <tr>
            <th scope="col">{corner}</th>
            {columns.map((col) => (
              <th scope="col" key={col}>
                {col}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map(([name, ...values]) => (
            <tr key={name}>
              <th scope="row">{name}</th>
              {values.map((value, i) => (
                <td key={columns[i]} className={i === focal ? styles.focal : undefined}>
                  {value}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </FigureFrame>
  );
}

// 横向条形图：bars 是 { name, value, focal }，刻度按 max 均分。
export function BarFigure({ fig, bars, max = 100, ticks = [0, 25, 50, 75, 100], unit = '%', label, children }) {
  const pct = (v) => `${(v / max) * 100}%`;
  return (
    <FigureFrame fig={fig} caption={children}>
      <div className={styles.bars} role="img" aria-label={label}>
        {bars.map((bar) => (
          <div className={styles.barRow} key={bar.name} aria-hidden="true">
            <span className={styles.barName}>{bar.name}</span>
            <span className={styles.barTrack}>
              <span className={`${styles.bar} ${bar.focal ? styles.barFocal : ''}`} style={{ width: pct(bar.value) }} />
              <span className={`${styles.barValue} ${bar.focal ? styles.barValueFocal : ''}`}>
                {bar.value}
                {unit}
              </span>
            </span>
          </div>
        ))}
        <div className={styles.axis} aria-hidden="true">
          <span />
          <span className={styles.ticks}>
            {ticks.map((t) => (
              <span key={t} style={{ left: pct(t) }}>
                {t}
                {unit}
              </span>
            ))}
          </span>
        </div>
      </div>
    </FigureFrame>
  );
}

// 方块赛跑：每条跑道 squares 个方块，按真实耗时 ms 依次点亮；滚到视口里自动开跑，可以再放一次。
// 开了“减少动态效果”时直接画最后的样子，不放动画。
const COLS = 40;

function Lane({ lane, elapsed, squares }) {
  const id = useId().replace(/:/g, '');
  const rows = Math.ceil(squares / COLS);
  const done = Math.min(squares, Math.floor((Math.min(1, elapsed / lane.ms)) * squares));
  const full = Math.floor(done / COLS);
  const rest = done % COLS;
  const pattern = (on) => (
    <pattern id={`${id}${on ? 'f' : 'e'}`} width="20" height="20" patternUnits="userSpaceOnUse">
      <rect className={on ? styles.sqOn : styles.sq} x="2" y="2" width="16" height="16" />
    </pattern>
  );
  const clock = (Math.min(elapsed, lane.ms) / 1000).toFixed(2);
  return (
    <div className={`${styles.lane} ${lane.focal ? styles.laneFocal : ''}`}>
      <div className={styles.laneName}>{lane.name}</div>
      <svg className={styles.grid} viewBox={`0 0 ${COLS * 20} ${rows * 20}`} aria-hidden="true">
        <defs>
          {pattern(false)}
          {pattern(true)}
        </defs>
        <rect width={COLS * 20} height={rows * 20} fill={`url(#${id}e)`} />
        {full > 0 && <rect width={COLS * 20} height={full * 20} fill={`url(#${id}f)`} />}
        {rest > 0 && <rect y={full * 20} width={rest * 20} height="20" fill={`url(#${id}f)`} />}
      </svg>
      <div className={styles.clock} aria-hidden="true">
        {clock} 秒
      </div>
      <div className={styles.runs}>
        <span className={styles.dots} aria-hidden="true">
          {Array.from({ length: lane.runs }, (_, i) => (
            <i key={i} className={i < lane.found ? styles.dotOn : undefined} />
          ))}
        </span>
        {lane.note}
      </div>
    </div>
  );
}

export function RaceFigure({ fig, lanes, squares = 1000, replay = '再放一次', label, children }) {
  const ref = useRef(null);
  const total = Math.max(...lanes.map((l) => l.ms));
  // 服务端渲染和不支持动画时都显示跑完的样子；在浏览器里滚到附近才从 0 开跑。
  const [elapsed, setElapsed] = useState(total);
  const [running, setRunning] = useState(false);
  const [still, setStill] = useState(false);
  const frame = useRef(0);

  const play = useCallback(() => {
    cancelAnimationFrame(frame.current);
    const start = performance.now();
    setRunning(true);
    const tick = (now) => {
      const t = now - start;
      setElapsed(Math.min(t, total));
      if (t < total) frame.current = requestAnimationFrame(tick);
      else setRunning(false);
    };
    setElapsed(0);
    frame.current = requestAnimationFrame(tick);
  }, [total]);

  useEffect(() => {
    const reduce = typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce || typeof IntersectionObserver === 'undefined') {
      setStill(true);
      return undefined;
    }
    setElapsed(0);
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          observer.disconnect();
          play();
        }
      },
      { threshold: 0.5 },
    );
    observer.observe(ref.current);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame.current);
    };
  }, [play]);

  return (
    <FigureFrame fig={fig} caption={children}>
      <div ref={ref} className={styles.race}>
        <p className={styles.srOnly}>{label}</p>
        {!still && (
          <div className={styles.controls}>
            <button type="button" className={styles.replay} onClick={play} disabled={running}>
              {replay}
            </button>
          </div>
        )}
        <div className={styles.lanes}>
          {lanes.map((lane) => (
            <Lane key={lane.name} lane={lane} elapsed={elapsed} squares={squares} />
          ))}
        </div>
      </div>
    </FigureFrame>
  );
}
