// @ts-check

import { themes as prismThemes } from 'prism-react-renderer';
import cursorTheme from './src/theme/prism-cursor-theme.js';
import cursorLightTheme from './src/theme/prism-cursor-light-theme.js';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import remarkRunOutput from './plugins/remark-run-output.js';
import remarkEagerLeadImage from './plugins/remark-eager-lead-image.js';

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: '小熊的博客',
  tagline: '专注于学习、开发和分享',
  favicon: 'img/icon2.png',

  future: {
    v4: true,
  },

  url: 'https://huangsitao.fun',
  baseUrl: '/',
  // GitHub Pages 会给目录页补结尾斜杠；生成的链接、canonical、sitemap 跟它一致，省掉一次 301
  trailingSlash: true,

  organizationName: 'litterbear520',
  projectName: 'Blog',

  onBrokenLinks: 'throw',


  i18n: {
    defaultLocale: 'zh-Hans',
    locales: ['zh-Hans'],
  },

  plugins: [
    './plugins/copy-markdown-source',
    // 字体样式表有 221 个 @font-face（gzip 后约 65KB），同步加载会挡住每页的首次绘制。
    // 这里改成先预加载、到了再生效：字体本来就是 font-display: swap，首屏先用系统字体，到了再换。
    () => ({
      name: 'async-font-stylesheet',
      injectHtmlTags: () => ({
        headTags: [
          {
            tagName: 'link',
            attributes: {
              rel: 'preload',
              href: '/fonts/google-fonts.css',
              as: 'style',
              onload: "this.onload=null;this.rel='stylesheet'",
            },
          },
          { tagName: 'noscript', innerHTML: '<link rel="stylesheet" href="/fonts/google-fonts.css">' },
        ],
      }),
    }),
  ],

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          sidebarPath: './sidebars.js',
          showLastUpdateTime: true,
          admonitions: { keywords: ['important'], extendDefaults: true },
          remarkPlugins: [remarkMath, remarkRunOutput, remarkEagerLeadImage],
          rehypePlugins: [rehypeKatex],
        },
        blog: {
          showReadingTime: true,
          showLastUpdateTime: true,
          admonitions: { keywords: ['important'], extendDefaults: true },
          remarkPlugins: [remarkRunOutput, remarkEagerLeadImage],
          routeBasePath: '/blog',
          blogSidebarCount: 0,
          feedOptions: {
            type: ['rss', 'atom'],
            xslt: true,
          },
          onInlineTags: 'warn',
          onInlineAuthors: 'warn',
          onUntruncatedBlogPosts: 'warn',
        },
        theme: {
          customCss: './src/css/custom.css',
        },
        sitemap: {
          lastmod: 'date',
          priority: null,
          changefreq: null,
        },
      }),
    ],
  ],

  stylesheets: [
    {
      href: '/katex/katex.min.css',
      integrity:
        'sha384-n8MVd4RsNIU0tAv4ct0nTaAbDJwPJzDEaqSD1odI+WdtXRGWt2kTvGFasHpSy3SV',
    },
  ],

  headTags: [
    {
      tagName: 'link',
      attributes: {
        rel: 'preload',
        href: '/fonts/inter-3100e775e8616cd2.woff2',
        as: 'font',
        type: 'font/woff2',
        crossorigin: 'anonymous',
      },
    },
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      image: 'img/social-card.jpg',
      colorMode: {
        defaultMode: 'dark',
        disableSwitch: false,
        respectPrefersColorScheme: false,
      },
      navbar: {
        logo: {
          alt: '小熊的博客',
          src: 'img/icon.png',
          width: 50,
          height: 50,
        },
        items: [
          {
            to: '/docs/MCP',
            label: '笔记',
            position: 'left'
          },
          { to: '/bloglist', label: '博文', position: 'left' },
          { to: '/collection', label: '收藏', position: 'left' },
          { to: '/skills', label: 'Skills', position: 'left' },
          // 雪季里停雪、再下雪的按钮，见 src/components/Snow
          { type: 'custom-snowToggle', position: 'right' },
          {
            href: 'https://github.com/litterbear520/Blog',
            position: 'right',
            className: 'header-github-link',
            'aria-label': 'GitHub 仓库',
          },
        ],
      },
      footer: {
        style: 'dark',
        copyright: 'Copyright © huangsitao 2026',
      },
      prism: {
        theme: cursorLightTheme,
        darkTheme: cursorTheme,
        additionalLanguages: ['bash', 'json', 'python', 'java', 'typescript', 'rust', 'go', 'cpp', 'c', 'diff'],
      },
    }),
};

export default config;
