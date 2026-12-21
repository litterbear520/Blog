#!/usr/bin/env bash
# 在 verify-blog 会话里像读者一样点一个元素：先用 show.sh 滚到视口正中、确认没被盖住，再用鼠标点。
# agent-browser 在 Mac 上跑（ab.sh）。它自己的 click 不会先滚动：目标在视口外时它照样报“✓ Done”，其实什么也没点到。
# 参数和 show.sh 一样：
#
#   .claude/skills/verify-blog/scripts/click.sh '<CSS 选择器>'               # 第一个匹配的元素
#   .claude/skills/verify-blog/scripts/click.sh '<CSS 选择器>' 2             # 第 3 个（从 0 数）
#   .claude/skills/verify-blog/scripts/click.sh '<CSS 选择器>' --text '跳过'  # 文字（去掉首尾空白）正好是“跳过”的那个
#
# 找不到、被盖住或点击失败时退出码非 0。点完要自己确认结果出现了。
set -euo pipefail

index=$("$(dirname "$0")/show.sh" "$@")
"$(dirname "$0")/ab.sh" --session verify-blog find nth "$index" "$1" click >/dev/null
