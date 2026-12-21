// 读出本页 MCP 分步演练的状态。交给 agent-browser（经 ab.sh 在 Mac 上）执行，不单独运行：
//   .claude/skills/verify-blog/scripts/ab.sh --session verify-blog eval --stdin < .claude/skills/verify-blog/scripts/walkthrough-state.js > "$E/state-<步骤>.json"
(() => {
  const root = document.querySelector('[data-guided-walkthrough]');
  const viewer = root.querySelector('[data-project-code-viewer]');
  const steps = [...root.querySelectorAll('[data-walkthrough-step] > button')];
  const nav = root.querySelector('[data-walkthrough-nav]').children;
  return {
    // 引导（“跳过 / 下一步”那一层）还在不在
    tour: [...root.querySelectorAll('button')].some((b) => b.textContent.trim() === '跳过'),
    // 展开的是第几步（从 0 数）
    expanded: steps.flatMap((b, i) => (b.getAttribute('aria-expanded') === 'true' ? [i] : [])),
    file: viewer.querySelector('select')?.value ?? null,
    focusLines: [...viewer.querySelectorAll('[data-focus]')].map((l) => Number(l.dataset.line)),
    prevDisabled: nav[0].disabled,
    nextDisabled: nav[1].disabled,
    overflowX: document.documentElement.scrollWidth > innerWidth + 1,
  };
})()
