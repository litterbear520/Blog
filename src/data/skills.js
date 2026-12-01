// src/data/skills.js
// SkillHub 技能数据。新增技能 = 追加一个对象，无需改组件/页面。
// category 必须是 CATEGORIES 之一，筛选栏按 CATEGORIES 的顺序生成；数组也按这个顺序排。
// source 取值：'官方' | '社区' | '自建'，显示为卡片徽标；'自建' 的技能另外收进筛选栏的「个人」。
export const CATEGORIES = ['设计', '工程', '联网', '分析'];

export const SKILLS = [
  {
    id: 'frontend-design',
    name: 'frontend-design',
    author: 'anthropics',
    category: '设计',
    source: '官方',
    description:
      '新建或改版界面时，指导你做出有辨识度、经过考量的视觉设计：确定审美方向、处理字体排印，让每个选择都不像模板默认值。',
    install: [
      {
        label: 'npx',
        command:
          'npx skills add https://github.com/anthropics/skills --skill frontend-design',
      },
    ],
    repo: 'https://github.com/anthropics/skills',
  },
  {
    id: 'design-taste-frontend',
    name: 'design-taste-frontend',
    author: 'Leonxlnx',
    category: '设计',
    source: '社区',
    description:
      '让编程智能体拥有审美的技能：用艺术指导、参考图和浏览器检查，取代千篇一律的 AI 页面。',
    install: [
      {
        label: 'npx',
        command:
          'npx skills add https://github.com/Leonxlnx/taste-skill --skill design-taste-frontend',
      },
    ],
    repo: 'https://github.com/Leonxlnx/taste-skill',
  },
  {
    id: 'ui-ux-pro-max',
    name: 'ui-ux-pro-max',
    author: 'nextlevelbuilder',
    category: '设计',
    source: '社区',
    description:
      '为 AI 提供设计智能的技能，帮助在多个平台上构建专业的 UI/UX。',
    install: [
      {
        label: 'npx',
        command:
          'npx skills add nextlevelbuilder/ui-ux-pro-max-skill --skill ui-ux-pro-max',
      },
    ],
    repo: 'https://github.com/nextlevelbuilder/ui-ux-pro-max-skill',
  },
  {
    id: 'web-design-guidelines',
    name: 'web-design-guidelines',
    author: 'vercel-labs',
    category: '设计',
    source: '社区',
    description:
      '审查界面代码是否符合 Web Interface Guidelines。',
    install: [
      {
        label: 'npx',
        command:
          'npx skills add vercel-labs/agent-skills --skill web-design-guidelines',
      },
    ],
    repo: 'https://github.com/vercel-labs/agent-skills',
  },
  {
    id: 'diagram-design',
    name: 'diagram-design',
    author: 'cathrynlavery',
    category: '设计',
    source: '社区',
    description:
      '编辑排版风的图表设计，可用于 Claude Code、Codex、GitHub Copilot、Cursor 等编程智能体。45 种图表类型，输出自包含的 HTML + SVG，不加阴影，也告别粗糙的 Mermaid 图。',
    install: [
      {
        label: 'npx',
        command: 'npx skills add cathrynlavery/diagram-design',
      },
    ],
    repo: 'https://github.com/cathrynlavery/diagram-design',
  },
  {
    id: 'academy-diagram-design',
    name: 'academy-diagram-design',
    author: 'litterbear520',
    category: '设计',
    source: '自建',
    description:
      '画 Academy 课件风的配图：Lora 衬线字、米黄和陶土色块、粗黑箭头、压在箭头上的消息标签、消息表、底部结论条；出 SVG 源文件和 WebP 放进文档。',
    install: [
      {
        label: 'npx',
        command:
          'npx skills add litterbear520/littlebear-skills --skill academy-diagram-design',
      },
    ],
    repo: 'https://github.com/litterbear520/littlebear-skills/tree/main/skills/academy-diagram-design',
  },
  {
    id: 'superpowers',
    name: 'superpowers',
    author: 'obra',
    category: '工程',
    source: '社区',
    description:
      '一套真正管用的智能体技能框架和软件开发方法论。',
    install: [
      {
        label: 'Claude Code 插件',
        command: '/plugin install superpowers@claude-plugins-official',
      },
    ],
    repo: 'https://github.com/obra/superpowers',
  },
  {
    id: 'matt-pocock-skills',
    name: 'matt-pocock-skills',
    author: 'mattpocock',
    category: '工程',
    source: '社区',
    description:
      '写给真正工程师的技能，直接取自作者本人的 .agents 目录。',
    install: [
      {
        label: 'npx',
        command: 'npx skills@latest add mattpocock/skills',
      },
    ],
    repo: 'https://github.com/mattpocock/skills',
  },
  {
    id: 'find-skills',
    name: 'find-skills',
    author: 'vercel-labs',
    category: '工程',
    source: '社区',
    description: '帮助用户发现和安装智能体技能。',
    install: [
      {
        label: 'npx',
        command: 'npx skills add vercel-labs/skills --skill find-skills',
      },
    ],
    repo: 'https://github.com/vercel-labs/skills',
  },
  {
    id: 'pstack',
    name: 'pstack',
    author: 'poteto',
    category: '工程',
    source: '社区',
    description:
      '想走得快，先走得深。pstack 帮你少写代码、写更高质量的代码，它的智能体工作流很严谨，可以放心地并行跑。',
    install: [
      {
        label: 'Cursor',
        command: '/add-plugin pstack',
      },
      {
        label: 'Claude Code：添加插件市场',
        command: '/plugin marketplace add cursor/plugins',
      },
      {
        label: 'Claude Code：安装插件',
        command: '/plugin install pstack@cursor-plugins',
      },
    ],
    repo: 'https://github.com/cursor/plugins/tree/main/pstack',
  },
  {
    id: 'modern-web-guidance',
    name: 'modern-web-guidance',
    author: 'GoogleChrome',
    category: '工程',
    source: '社区',
    description: '让你的编程智能体跟上最新的网页开发最佳实践。',
    install: [
      {
        label: 'Claude Code：添加插件市场',
        command: '/plugin marketplace add GoogleChrome/modern-web-guidance',
      },
      {
        label: 'Claude Code：安装插件',
        command: '/plugin install modern-web-guidance@googlechrome',
      },
    ],
    repo: 'https://github.com/GoogleChrome/modern-web-guidance',
  },
  {
    id: 'html-plan',
    name: 'html-plan',
    author: 'anthropics',
    category: '工程',
    source: '社区',
    description:
      '把实现方案写成一页可交互的 HTML：一棵论点树，每个论点用一个界面草图、状态机、调用栈、数据结构或代码来证明，要你做的决定放在它所改变的论点上。',
    install: [
      {
        label: 'Claude Code：添加插件市场',
        command: '/plugin marketplace add anthropics/claude-plugins-community',
      },
      {
        label: 'Claude Code：安装插件',
        command: '/plugin install html-plan@claude-community',
      },
    ],
    repo: 'https://github.com/anthropics/claude-plugins-community/tree/main/html-plan',
  },
  {
    id: 'explain',
    name: 'explain',
    author: 'litterbear520',
    category: '工程',
    source: '自建',
    description:
      '按课程课文的讲法，在终端里讲清一个概念或一段代码的设计：先讲它解决的问题，再讲工作原理、实现、取舍和适用场合。',
    install: [
      {
        label: 'npx',
        command:
          'npx skills add litterbear520/littlebear-skills --skill explain',
      },
    ],
    repo: 'https://github.com/litterbear520/littlebear-skills/tree/main/skills/explain',
  },
  {
    id: 'agent-browser',
    name: 'agent-browser',
    author: 'vercel-labs',
    category: '联网',
    source: '社区',
    description:
      '给 AI 智能体用的浏览器自动化命令行工具。',
    install: [
      {
        label: 'npm（命令行本体）',
        command: 'npm i -g agent-browser && agent-browser install',
      },
      {
        label: 'npx（技能）',
        command: 'npx skills add vercel-labs/agent-browser',
      },
    ],
    repo: 'https://github.com/vercel-labs/agent-browser',
  },
  {
    id: 'web-access',
    name: 'web-access',
    author: 'eze-is',
    category: '联网',
    source: '社区',
    description:
      '给你的本机 Agent（如 Claude Code、Grok Bot 等）装上完整联网能力的 Skill：三层通道调度 + 浏览器 CDP + 并行分治，自动积累站点经验，不断优化联网效率。',
    install: [
      {
        label: 'npx',
        command: 'npx skills add eze-is/web-access',
      },
    ],
    repo: 'https://github.com/eze-is/web-access',
  },
  {
    id: 'context7',
    name: 'context7',
    author: 'upstash',
    category: '联网',
    source: '社区',
    description:
      'Context7 平台：为 AI 智能体提供最新的文档。',
    install: [
      {
        label: 'npx',
        command: 'npx ctx7 setup',
      },
    ],
    repo: 'https://github.com/upstash/context7',
  },
  {
    id: 'rea',
    name: 'rea',
    author: 'morluto',
    category: '分析',
    source: '社区',
    description:
      '借助智能体逆向分析任何东西，从应用行为一直深入到原生二进制。',
    install: [
      {
        label: 'npx（MCP + 技能）',
        command: 'npx rea-agents setup',
      },
    ],
    repo: 'https://github.com/morluto/rea',
  },
  {
    id: 'socratic-tutor',
    name: 'socratic-tutor',
    author: 'janestreet',
    category: '分析',
    source: '社区',
    description:
      '结构化的苏格拉底式辅导，把一个主题教到掌握：先摸底定级，再给出 0 到 5 级的技能地图，配合间隔复习和最后的评估。',
    install: [
      {
        label: 'npx',
        command:
          'npx skills add janestreet/agent_skills --skill socratic-tutor',
      },
    ],
    repo: 'https://github.com/janestreet/agent_skills/tree/master/socratic-tutor',
  },
  {
    id: 'eli5',
    name: 'eli5',
    author: 'anthropics',
    category: '分析',
    source: '社区',
    description:
      '像讲给五岁孩子听一样，用一页极其简单的图解讲清一个东西怎么运作。',
    install: [
      {
        label: 'Claude Code：添加插件市场',
        command: '/plugin marketplace add anthropics/claude-plugins-community',
      },
      {
        label: 'Claude Code：安装插件',
        command: '/plugin install eli5@claude-community',
      },
    ],
    repo: 'https://github.com/anthropics/claude-plugins-community/tree/main/eli5',
  },
  {
    id: 'boss-job-analyzer',
    name: 'boss-job-analyzer',
    author: 'litterbear520',
    category: '分析',
    source: '自建',
    description:
      '抓取 BOSS直聘(zhipin.com)某类岗位的招聘信息，生成 HTML 分析报告（技术栈/语言/学历薪资/加分项 + 可点击原文的岗位卡片墙）。',
    install: [
      {
        label: 'npx',
        command:
          'npx skills add litterbear520/littlebear-skills --skill boss-job-analyzer',
      },
    ],
    repo: 'https://github.com/litterbear520/littlebear-skills/tree/main/skills/boss-job-analyzer',
  },
];
