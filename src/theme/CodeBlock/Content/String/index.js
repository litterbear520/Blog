import React from 'react';
import {useThemeConfig} from '@docusaurus/theme-common';
import {
  CodeBlockContextProvider,
  createCodeBlockMetadata,
} from '@docusaurus/theme-common/internal';
import CodeBlockLayout from '@theme/CodeBlock/Layout';
import {RunOutputProvider} from '@site/src/theme/CodeBlock/RunOutput/context';
import {useCodeWordWrap} from '@site/src/theme/CodeBlock/useCodeWordWrap';

function useCodeBlockMetadata(props) {
  const {prism} = useThemeConfig();
  return createCodeBlockMetadata({
    code: props.children,
    className: props.className,
    metastring: props.metastring,
    magicComments: prism.magicComments,
    defaultLanguage: prism.defaultLanguage,
    language: props.language,
    title: props.title,
    showLineNumbers: props.showLineNumbers,
  });
}

// createCodeBlockMetadata 不会把 metastring 透传出来，所以必须在这里解析
function parseBlockId(metastring) {
  return metastring?.match(/(?:^|\s)id=([\w-]+)/)?.[1];
}

export default function CodeBlockString(props) {
  const metadata = useCodeBlockMetadata(props);
  const wordWrap = useCodeWordWrap();
  return (
    <RunOutputProvider
      output={props['data-output']}
      status={props['data-output-status']}
      highlight={props['data-output-highlight']}
      blockId={parseBlockId(props.metastring)}>
      <CodeBlockContextProvider metadata={metadata} wordWrap={wordWrap}>
        <CodeBlockLayout />
      </CodeBlockContextProvider>
    </RunOutputProvider>
  );
}
