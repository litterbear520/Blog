#!/usr/bin/env bash
# 记下页面这次写进剪贴板的内容。
# 浏览器在 Mac 上无头运行，页面读写不了剪贴板：clipboard read / write 报 NotAllowedError，
# Ctrl+V 会让页面崩成 about:blank，Cmd+V 粘贴出来是空的。剪贴板在浏览器外面，所以换成在页面里截下它：
# seed 把 navigator.clipboard 的 writeText / write 换成记录器，页面按钮照常走自己的复制代码，写进去的文字留在页面里；
# paste 把记下的文字原样写进 kvm 上的文件。Mac 的系统剪贴板不会被碰到。
#
#   .claude/skills/verify-blog/scripts/clipboard.sh seed            # 装上记录器，清空记下的内容
#   .claude/skills/verify-blog/scripts/clipboard.sh paste <文件>    # 把这次记下的内容原样写进文件
#
# 每次点复制前都要 seed：记录器只在当前页面里，换页或刷新就没了；seed 也清掉上一次的内容，
# 粘贴出来有内容，才能证明是这次点击写进去的。没记下任何内容时 paste 退出码 1。
set -euo pipefail

usage() { sed -n '2,12p' "$0" | sed 's/^# \{0,1\}//' >&2; exit 2; }
ab() { "$(dirname "$0")/ab.sh" --session verify-blog "$@"; }

case ${1:-} in
  seed)
    [ $# -eq 1 ] || usage
    ab eval '(() => {
      const c = navigator.clipboard;
      if (!c) return false;
      window.__vbClip = null;
      c.writeText = async (text) => { window.__vbClip = String(text); };
      c.write = async (items) => {
        const blob = await items[0].getType("text/plain");
        window.__vbClip = await blob.text();
      };
      return true;
    })()' | grep -qx true || { echo "这个页面没有 navigator.clipboard，装不上记录器" >&2; exit 1; }
    ;;
  paste)
    [ $# -eq 2 ] || usage
    ab eval 'JSON.stringify(window.__vbClip ?? null)' \
      | python3 -I -c '
import json, sys
text = json.loads(json.load(sys.stdin))
if text is None:
    sys.exit("没记下任何内容：复制前没有 seed，或者页面没有写剪贴板")
sys.stdout.write(text)' > "$2"
    ;;
  *) usage ;;
esac
