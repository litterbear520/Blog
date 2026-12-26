// 跳到一位作者后打聚光灯：滚动停下时给这一节加 data-flash，样式让别的作者暗下去一会儿。
// 同一时间最多一节亮着：又跳了别处、读者自己滚动或离开页面时，正在放的熄掉，还没放的不再放。
// afterScroll(done) 在滚动停下后调用 done，页面里传真实的，测试里传假的
export function createSpotlight(afterScroll) {
  let turn = 0;
  let lit = null;
  let onEnd = null;

  function stop() {
    turn += 1;
    if (!lit) return;
    lit.removeEventListener('animationend', onEnd);
    lit.removeAttribute('data-flash');
    lit = null;
  }

  function jump(el) {
    stop();
    const mine = turn;
    afterScroll(() => {
      if (mine !== turn) return;
      void el.offsetWidth; // 同一位作者连点两次时让动画从头再放
      el.setAttribute('data-flash', '');
      lit = el;
      // 只认这一节自己的动画放完，里面元素冒上来的不算
      onEnd = (e) => { if (e.target === el) stop(); };
      el.addEventListener('animationend', onEnd);
    });
  }

  return { jump, stop };
}
