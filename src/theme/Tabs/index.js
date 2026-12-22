import React, {useCallback, useEffect, useRef, useState} from 'react';
import clsx from 'clsx';
import Tabs from '@theme-original/Tabs';
import IconCopy from '@theme/Icon/Copy';
import IconSuccess from '@theme/Icon/Success';
import {PromptCardContext} from '@site/src/theme/CodeBlock/promptCard';
import {promptText} from './promptText.mjs';
import styles from './styles.module.css';

// 剪贴板接口只在 HTTPS 和 localhost 下有，用局域网 HTTP 打开时改用 copy-text-to-clipboard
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

// title：写在表头左边的提示词名字（如“拼图提示词”），这时语言标签靠右，挨着复制按钮
// paragraphs：提示词一行一段（不手动折行）时写上，行与行之间空出段距，空行不再占一整行高；复制出来的文字不变
function PromptCard({title, paragraphs, ...props}) {
  const cardRef = useRef(null);
  return (
    <div
      ref={cardRef}
      className={clsx('prompt-card', styles.card, title && styles.titled, paragraphs && styles.paragraphs)}>
      {title && <div className={styles.title}>{title}</div>}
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
