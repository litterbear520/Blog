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

const PLAIN_LANGUAGES = new Set(['text', 'txt', 'plaintext', 'plain']);

export default function CodeBlockLayout({className}) {
  const {metadata} = useCodeBlockContext();
  const run = useRunOutput();
  const inPromptCard = useInPromptCard();
  const open = Boolean(run && run.open);
  const id = run?.blockId || undefined;
  const brokenLinks = useBrokenLinks();
  if (id) {
    brokenLinks.collectAnchor(id);
  }
  const language = metadata.language && !PLAIN_LANGUAGES.has(metadata.language) ? metadata.language : null;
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
