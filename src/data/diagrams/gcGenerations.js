export default `<svg viewBox="0 0 768 336" xmlns="http://www.w3.org/2000/svg" role="img" aria-labelledby="gc-generations-title gc-generations-desc">
  <title id="gc-generations-title">三个 generation 的触发条件和对象的去向</title>
  <desc id="gc-generations-desc">这张图说明 CPython 的三代垃圾回收：新建的容器先放进 generation 0，没被回收的对象依次进入 generation 1 和 generation 2；generation 0 数新容器的数量，generation 1 和 2 数上一代回收的次数，generation 2 还要求没检测过的对象占 25% 以上；选哪一代回收时，从 generation 2 看到 0，选中一个就停。适用于 Python 3.14.0 到 3.14.4 以外的版本。</desc>
  <defs>
    <marker id="gc-generations-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="10" markerHeight="10" markerUnits="userSpaceOnUse" orient="auto"><path class="mk" d="M1,1 L9,5 L1,9"/></marker>
  </defs>

  <text class="t-sub" x="728" y="44" text-anchor="end">Python 3.14.0–3.14.4 不适用</text>

  <path class="arrow" d="M132,52 V99" marker-end="url(#gc-generations-arrow)"/>
  <text class="t-sub" x="144" y="80">新建的容器</text>
  <path class="arrow" d="M224,160 H291" marker-end="url(#gc-generations-arrow)"/>
  <text class="t-sub" x="258" y="148" text-anchor="middle">没被回收</text>
  <path class="arrow" d="M476,160 H543" marker-end="url(#gc-generations-arrow)"/>
  <text class="t-sub" x="510" y="148" text-anchor="middle">没被回收</text>

  <rect class="n-neutral" x="40" y="100" width="184" height="120" rx="8"/>
  <text class="t-name" x="132" y="132" text-anchor="middle">generation 0</text>
  <text class="t-sub" x="132" y="160" text-anchor="middle">新容器的数量</text>
  <text class="t-sub" x="132" y="180" text-anchor="middle">超过 700（3.13 起是 2000）</text>
  <rect class="n-neutral" x="292" y="100" width="184" height="120" rx="8"/>
  <text class="t-name" x="384" y="132" text-anchor="middle">generation 1</text>
  <text class="t-sub" x="384" y="160" text-anchor="middle">generation 0 的回收次数</text>
  <text class="t-sub" x="384" y="180" text-anchor="middle">超过 10</text>
  <rect class="n-focal" x="544" y="100" width="184" height="120" rx="8"/>
  <text class="t-name" x="636" y="132" text-anchor="middle">generation 2</text>
  <text class="t-sub" x="636" y="160" text-anchor="middle">generation 1 的回收次数</text>
  <text class="t-sub" x="636" y="180" text-anchor="middle">超过 10，并且没检测过的</text>
  <text class="t-sub" x="636" y="200" text-anchor="middle">对象占 25% 以上</text>

  <path class="arrow" d="M636,260 H133" marker-end="url(#gc-generations-arrow)"/>
  <text class="t-sub" x="384" y="288" text-anchor="middle">选哪一代回收：先看 generation 2，再看 1，最后看 0，选中一个就停</text>
</svg>
`;
