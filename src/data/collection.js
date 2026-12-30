// 收藏页（/collection）：别人写的文章的译文和转载，按作者分组；官方发表的文章按原文所在的网站分组（claude.dev、Claude Articles、Anthropic Research）。
// 键是页面上显示的作者名或网站名，值是文章 slug；标题、日期和封面取 posts.js。
// 登记在这里的文章不再出现在博客列表。
export default {
  'Addy Osmani': ['testing-coding-agents', 'claude-code-build-apps', 'ambition-agent-bottleneck'],
  'claude.dev': ['opus-5-6-guide', 'claude-code-mods-guide', 'rethinking-claude-code-best-practices', 'claude-code-verification', 'which-claude-model', 'opus-5-5-guide'],
  'Claude Articles': ['building-always-on-agents', 'fold-subagents', 'commerce-agents-anatomy'],
  'Anthropic Research': ['components-of-agent-memory', 'demystifying-evals', 'writing-tools-for-agents', 'building-effective-agents'],
  Erwin: ['multi-agent-orchestrator', 'multi-agent-orchestrator-2'],
  'Manthan Gupta': ['voice-agents-primer', 'evaluating-voice-agents'],
  'DeepSeek Harness': ['super-agent-design'],
  'Felix Rieseberg': ['ambitious-with-ai'],
  poteto: ['all-code-is-slop'],
  'Matt Pocock': ['home-repo-pattern'],
  Thariq: ['html-effectiveness', 'how-fable-changed-my-work'],
  'Boris Cherny': ['how-i-use-claude-code', 'how-i-prompt-claude'],
  'Wulfie Bain': ['openai-hiring-tips'],
  'Theo - t3.gg': ['theo-codebase-prompts'],
  夙愿学长: ['claude-account-guide'],
  数字生命卡兹克: ['claude-gpt-gemini'],
  小白debug: ['super-agent'],
};
