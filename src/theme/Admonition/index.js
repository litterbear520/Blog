import React from 'react';
import {processAdmonitionProps} from '@docusaurus/theme-common';
import Admonition from '@theme-original/Admonition';

const DEFAULT_TITLES = {
  note: '备注',
  tip: '提示',
  info: '信息',
  important: '重要',
  warning: '注意',
  caution: '注意',
  danger: '危险',
};

export default function AdmonitionWrapper(unprocessedProps) {
  const props = processAdmonitionProps(unprocessedProps);
  const title = props.title ?? DEFAULT_TITLES[props.type];
  return <Admonition {...props} title={title} />;
}
