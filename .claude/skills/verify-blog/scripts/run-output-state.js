// 读出本页“运行输出”面板的状态。交给 agent-browser（经 ab.sh 在 Mac 上）执行，不单独运行：
//   .claude/skills/verify-blog/scripts/ab.sh --session verify-blog eval --stdin < .claude/skills/verify-blog/scripts/run-output-state.js > "$E/state-<步骤>.json"
({
  runButtons: document.querySelectorAll('button[aria-label="运行（显示预录输出）"]').length,
  panels: [...document.querySelectorAll('[role=region][aria-label="运行输出"]')].map((p) => {
    const lines = [...p.querySelectorAll('.run-output__line')];
    return {
      // 空行在页面上渲染成一个空格，换回空字符串才能和源文件比较
      lines: lines.map((l) => (l.textContent === ' ' ? '' : l.textContent)),
      highlighted: lines.flatMap((l, i) => (l.classList.contains('run-output__line--highlight') ? [i + 1] : [])),
      foot: p.querySelector('.run-output__foot > span')?.textContent ?? null,
      wrap: p.querySelector('.run-output__wrap')?.getAttribute('aria-pressed') ?? null,
    };
  }),
})
