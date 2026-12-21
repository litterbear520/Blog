#!/usr/bin/env bash
# 把 verify-blog 会话里的一个元素瞬间滚到视口正中，确认那里没被别的东西盖住，打印它是第几个匹配（从 0 数）。
# 元素还没出现时最多等 10 秒（有些按钮要等网络请求或图片加载完才插进页面）。
# 截图前用它把要拍的东西摆进视口；click.sh 点击前也调用它。
#
#   .claude/skills/verify-blog/scripts/show.sh '<CSS 选择器>'               # 第一个匹配的元素
#   .claude/skills/verify-blog/scripts/show.sh '<CSS 选择器>' 2             # 第 3 个（从 0 数）
#   .claude/skills/verify-blog/scripts/show.sh '<CSS 选择器>' --text '跳过'  # 文字（去掉首尾空白）正好是“跳过”的那个
#
# 找不到或被盖住时退出码非 0。
set -euo pipefail

usage() { sed -n '2,10p' "$0" | sed 's/^# \{0,1\}//' >&2; exit 2; }
[ $# -ge 1 ] || usage
selector=$1 index=0 text=
case ${2:-} in
  '') ;;
  --text) [ $# -eq 3 ] || usage; text=$3 ;;
  *) [[ $2 =~ ^[0-9]+$ ]] || usage; index=$2 ;;
esac

json() { python3 -I -c 'import json, sys; print(json.dumps(sys.argv[1], ensure_ascii=False))' "$1"; }

found=$("$(dirname "$0")/ab.sh" --session verify-blog eval "(async () => {
  const text = $(json "$text");
  const deadline = Date.now() + 10000;
  let i, el;
  for (;;) {
    const all = [...document.querySelectorAll($(json "$selector"))];
    i = text ? all.findIndex((e) => e.textContent.trim() === text) : $index;
    el = all[i];
    if (el || Date.now() > deadline) break;
    await new Promise((r) => setTimeout(r, 100));
  }
  if (!el) return 'missing';
  el.scrollIntoView({ block: 'center', inline: 'nearest', behavior: 'instant' });
  const r = el.getBoundingClientRect();
  const hit = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2);
  return hit && (hit === el || el.contains(hit)) ? String(i) : 'covered';
})()")
found=${found//\"/}

if [ -n "$text" ]; then which="文字：$text"; else which="序号：$index"; fi
case $found in
  missing) echo "找不到：$selector（$which）" >&2; exit 1 ;;
  covered) echo "滚到正中后被别的元素盖住了：$selector" >&2; exit 1 ;;
  *[!0-9]*|'') echo "读不懂页面的返回：$found" >&2; exit 1 ;;
esac
echo "$found"
