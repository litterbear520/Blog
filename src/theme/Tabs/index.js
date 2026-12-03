/**
 * 包一层 @docusaurus/theme-classic 的 Tabs：
 * groupId="prompt-lang" 的中英提示词（一个 TabItem 里放一个代码块）画成一张提示词卡片：
 * 标签栏就是卡片表头，右边一个复制按钮复制当前显示的那份提示词；里面的代码块经
 * PromptCardContext 得知自己在卡片里，只留代码。其他 Tabs 原样渲染。
 */
import React, {useCallback, useEffect, useRef, useState} from 'react';
import clsx from 'clsx';
import Tabs from '@theme-original/Tabs';
import IconCopy from '@theme/Icon/Copy';
import IconSuccess from '@theme/Icon/Success';
import {PromptCardContext} from '@site/src/theme/CodeBlock/promptCard';
import {promptText} from './promptText.mjs';
import styles from './styles.module.css';

// 和 Docusaurus 的代码块复制按钮同一条路径：剪贴板接口只在 HTTPS 和 localhost 下有，
// 用局域网 HTTP 打开时改用 copy-text-to-clipboard
async function copyToClipboard(text) {
  if (navigator.clipboard) {
    return navigator.clipboard.writeText(text);
  }
  const {default: copy} = await import('copy-text-to-clipboard');
  return copy(text);
}

function CopyPromptButton({cardRef}) {
  const [copied, setCopied] = useState(false);
  const timeout = useRef(undefined);
  const copy = useCallback(() => {
    const code = cardRef.current?.querySelector('[role="tabpanel"]:not([hidden]) code');
    if (!code) {
      return;
    }
    copyToClipboard(promptText(code)).then(() => {
      setCopied(true);
      window.clearTimeout(timeout.current);
      timeout.current = window.setTimeout(() => setCopied(false), 1000);
    });
  }, [cardRef]);
  useEffect(() => () => window.clearTimeout(timeout.current), []);
  return (
    <button
      type="button"
      className={styles.copyButton}
      aria-label={copied ? '已复制' : '复制提示词'}
      title="复制提示词"
      onClick={copy}>
      {copied ? <IconSuccess className={styles.icon} /> : <IconCopy className={styles.icon} />}
    </button>
  );
}

function PromptCard(props) {
  const cardRef = useRef(null);
  return (
    <div ref={cardRef} className={clsx('prompt-card', styles.card)}>
      <PromptCardContext.Provider value>
        <Tabs {...props} className={clsx(props.className, styles.tabList)} />
      </PromptCardContext.Provider>
      <CopyPromptButton cardRef={cardRef} />
    </div>
  );
}

export default function TabsWrapper(props) {
  if (props.groupId === 'prompt-lang') {
    return <PromptCard {...props} />;
  }
  return <Tabs {...props} />;
}
