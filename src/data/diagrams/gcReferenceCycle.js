export default `<svg viewBox="0 0 768 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-labelledby="gc-reference-cycle-title gc-reference-cycle-desc">
  <title id="gc-reference-cycle-title">删除变量前后，两个互相引用的 TreeNode 的引用数</title>
  <desc id="gc-reference-cycle-desc">这张图说明循环引用为什么不能靠引用计数回收：删除 node1 和 node2 之前，两个 TreeNode 各有两个引用；删除两个变量之后，left 和 parent 还让它们互相引用，引用数停在 1，到不了 0。</desc>
  <defs>
    <marker id="gc-reference-cycle-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="10" markerHeight="10" markerUnits="userSpaceOnUse" orient="auto"><path class="mk" d="M1,1 L9,5 L1,9"/></marker>
  </defs>

  <!-- 左：删除变量之前 -->
  <text class="t-band" x="24" y="52">删除变量之前</text>
  <path class="arrow" d="M84,116 V163" marker-end="url(#gc-reference-cycle-arrow)"/>
  <path class="arrow" d="M284,116 V163" marker-end="url(#gc-reference-cycle-arrow)"/>
  <path class="arrow" d="M144,184 H223" marker-end="url(#gc-reference-cycle-arrow)"/>
  <path class="arrow" d="M224,212 H145" marker-end="url(#gc-reference-cycle-arrow)"/>
  <text class="t-mono" x="184" y="172" text-anchor="middle">left</text>
  <text class="t-mono" x="184" y="232" text-anchor="middle">parent</text>
  <rect class="n-neutral" x="40" y="76" width="88" height="40" rx="8"/>
  <text class="t-mono-strong" x="84" y="100" text-anchor="middle">node1</text>
  <rect class="n-process" x="24" y="164" width="120" height="68" rx="8"/>
  <text class="t-name" x="84" y="194" text-anchor="middle">TreeNode</text>
  <text class="t-sub" x="84" y="216" text-anchor="middle">引用数 2</text>
  <rect class="n-neutral" x="240" y="76" width="88" height="40" rx="8"/>
  <text class="t-mono-strong" x="284" y="100" text-anchor="middle">node2</text>
  <rect class="n-process" x="224" y="164" width="120" height="68" rx="8"/>
  <text class="t-name" x="284" y="194" text-anchor="middle">TreeNode</text>
  <text class="t-sub" x="284" y="216" text-anchor="middle">引用数 2</text>

  <!-- 右：删除变量之后 -->
  <text class="t-band" x="424" y="52">del node1、del node2 之后</text>
  <path class="arrow" d="M544,184 H623" marker-end="url(#gc-reference-cycle-arrow)"/>
  <path class="arrow" d="M624,212 H545" marker-end="url(#gc-reference-cycle-arrow)"/>
  <text class="t-mono" x="584" y="172" text-anchor="middle">left</text>
  <text class="t-mono" x="584" y="232" text-anchor="middle">parent</text>
  <g class="s-dim"><rect class="n-neutral" x="440" y="76" width="88" height="40" rx="8"/><text class="t-mono" x="484" y="100" text-anchor="middle">node1</text></g>
  <rect class="n-process" x="424" y="164" width="120" height="68" rx="8"/>
  <text class="t-name" x="484" y="194" text-anchor="middle">TreeNode</text>
  <text class="t-label t-accent" x="484" y="216" text-anchor="middle">引用数 1</text>
  <g class="s-dim"><rect class="n-neutral" x="640" y="76" width="88" height="40" rx="8"/><text class="t-mono" x="684" y="100" text-anchor="middle">node2</text></g>
  <rect class="n-process" x="624" y="164" width="120" height="68" rx="8"/>
  <text class="t-name" x="684" y="194" text-anchor="middle">TreeNode</text>
  <text class="t-label t-accent" x="684" y="216" text-anchor="middle">引用数 1</text>
</svg>
`;
