/**
 * Swizzle 自 @docusaurus/theme-classic 的 CodeBlock/Layout：
 * - 表头：带语言、标题或预录输出的代码块，顶上一条表头，左边写标题（没有标题时写语言名），
 *   右边放 ▷ 运行、换行、复制按钮；text 这类不带语言的块不画表头，按钮放在代码右边单独一栏。
 * - 提示词卡片（src/theme/Tabs 包的 prompt-lang 标签页）里的代码块只留代码，
 *   外框、表头和复制按钮由卡片提供。
 * - 代码内容下方追加预录输出面板（RunOutput/Panel）。
 */
import React from 'react';
import clsx from 'clsx';
import useBrokenLinks from '@docusaurus/useBrokenLinks';
import {useCodeBlockContext} from '@docusaurus/theme-common/internal';
import Container from '@theme/CodeBlock/Container';
import Title from '@theme/CodeBlock/Title';
import Content from '@theme/CodeBlock/Content';
import Buttons from '@theme/CodeBlock/Buttons';
import RunOutputPanel from '@site/src/theme/CodeBlock/RunOutput/Panel';
import {useRunOutput} from '@site/src/theme/CodeBlock/RunOutput/context';
import {useInPromptCard} from '@site/src/theme/CodeBlock/promptCard';
import styles from './styles.module.css';

// 这些语言名不写进表头：它们表示“纯文本”，读者不需要知道
const PLAIN_LANGUAGES = new Set(['text', 'txt', 'plaintext', 'plain']);

export default function CodeBlockLayout({className}) {
  const {metadata} = useCodeBlockContext();
  const run = useRunOutput();
  const inPromptCard = useInPromptCard();
  const open = Boolean(run && run.open);
  // 锚点 id 来自 Content/String 解析的围栏 meta；登记给 Docusaurus 的坏链检查，跳到后由 custom.css 的 :target 闪一下边框
  const id = run?.blockId || undefined;
  const brokenLinks = useBrokenLinks();
  if (id) {
    brokenLinks.collectAnchor(id);
  }
  const language = metadata.language && !PLAIN_LANGUAGES.has(metadata.language) ? metadata.language : null;
  // 每个代码块都有 RunOutputProvider，没配 output 围栏时 output 是 null
  const hasRun = run?.output != null;
  const hasHeader = !inPromptCard && Boolean(metadata.title || language || hasRun);
  return (
    <Container
      as="div"
      id={id}
      className={clsx(
        className,
        metadata.className,
        open && 'run-output-open',
        inPromptCard
          ? 'code-block--in-prompt-card'
          : hasHeader
            ? 'code-block--with-header'
            : 'code-block--headless',
      )}>
      {hasHeader && (
        <div className={clsx('code-block-header', styles.codeBlockHeader)}>
          <span className={styles.codeBlockLabel}>
            {metadata.title ? <Title>{metadata.title}</Title> : language}
          </span>
          <Buttons className={styles.headerButtons} />
        </div>
      )}
      {hasHeader || inPromptCard ? (
        <div className={styles.codeBlockContent}>
          <Content />
        </div>
      ) : (
        // 没有表头：代码和按钮分成两栏，长行只在代码栏里横向滚动，不会滚到按钮底下
        <div className={clsx(styles.codeBlockContent, styles.headlessContent)}>
          <Content />
          <div className={styles.headlessButtons}>
            <Buttons className={styles.headlessButtonGroup} />
          </div>
        </div>
      )}
      <RunOutputPanel />
    </Container>
  );
}
