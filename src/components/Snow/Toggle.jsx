import React from 'react';
import { Snowflake } from 'lucide-react';
import { setSnowing, useSnowSeason, useSnowing } from './store';
import styles from './styles.module.css';

/**
 * 导航栏里停雪、再下雪的按钮。自己动、一直动的东西要能停（WCAG 2.2.2）。
 * 不在雪季、手机抽屉菜单里都不画；选了减少动态效果时由样式藏起来。
 */
export default function SnowToggle({ mobile }) {
  const season = useSnowSeason();
  const snowing = useSnowing();
  if (!season || mobile) return null;
  const label = snowing ? '停止下雪' : '下雪';
  return (
    <button
      type="button"
      className={`clean-btn ${styles.toggle}`}
      data-off={snowing ? undefined : ''}
      aria-label={label}
      title={label}
      onClick={() => setSnowing(!snowing)}>
      <Snowflake aria-hidden="true" strokeWidth={1.8} />
    </button>
  );
}
