#!/usr/bin/env bash
# 无头浏览器不给页面读写剪贴板的权限（agent-browser clipboard read / write 都报 NotAllowedError）。
# 这里照读者的做法：在页面上放一个临时文本框，用 Ctrl+C 放进剪贴板，用 Ctrl+V 粘贴出来。文本框用完就删。
#
#   .claude/skills/verify-blog/scripts/clipboard.sh seed            # 往剪贴板放占位文字 vb-placeholder
#   .claude/skills/verify-blog/scripts/clipboard.sh paste <文件>    # 把剪贴板的内容粘贴出来，原样写进文件
#
# 先 seed 再让页面复制，粘贴出来的内容变了，才能证明是这次复制进去的。
set -euo pipefail

usage() { sed -n '2,8p' "$0" | sed 's/^# \{0,1\}//' >&2; exit 2; }
ab() { agent-browser --session verify-blog "$@"; }

# 建一个聚焦、全选的临时文本框，参数是它的初始文字（JS 字符串字面量）
box() {
  ab eval "(() => {
    document.getElementById('vb-clip')?.remove();
    const t = document.createElement('textarea');
    t.id = 'vb-clip';
    t.style.cssText = 'position:fixed;top:0;left:0;width:200px;height:50px;z-index:99999';
    t.value = $1;
    document.body.append(t);
    t.focus();
    t.select();
    return document.activeElement === t;
  })()" | grep -qx true || { echo "临时文本框没拿到焦点" >&2; exit 1; }
}
cleanup() { ab eval 'document.getElementById("vb-clip")?.remove()' >/dev/null; }

case ${1:-} in
  seed)
    [ $# -eq 1 ] || usage
    box '"vb-placeholder"'
    ab press Control+c >/dev/null
    cleanup
    ;;
  paste)
    [ $# -eq 2 ] || usage
    box '""'
    ab press Control+v >/dev/null
    ab eval 'document.getElementById("vb-clip").value' \
      | python3 -I -c 'import json, sys; sys.stdout.write(json.load(sys.stdin))' > "$2"
    cleanup
    ;;
  *) usage ;;
esac
