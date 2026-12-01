#!/usr/bin/env bash
# 驱动之前的只读检查：线上站点值不值得驱动。不开浏览器，不写文件。
#
#   .claude/skills/verify-blog/scripts/doctor.sh                  # 开会话之前；期望线上包含本地 HEAD
#   .claude/skills/verify-blog/scripts/doctor.sh <提交号>         # 期望线上包含这个提交
#   .claude/skills/verify-blog/scripts/doctor.sh --own-session    # 本轮已经开了 verify-blog 会话，中途复查
#
# “包含”指线上版本就是这个提交，或者是它之后的提交（别人在你之后又推送了）。
# 每项一行：ok / FAIL / skip。有 FAIL 时退出码 1。
set -u

own=0
if [ "${1:-}" = --own-session ]; then own=1; shift; fi
base=https://huangsitao.fun
session=verify-blog
expect=${1:-$(git rev-parse HEAD 2>/dev/null)}
failed=0

ok()   { printf 'ok    %s\n' "$*"; }
fail() { printf 'FAIL  %s\n' "$*"; failed=1; }
skip() { printf 'skip  %s\n' "$*"; }
get()  { curl -fsS --max-time 15 "$@"; }

# 版本号由 CI 构建时写进 walkthrough-revision.json
marker=$(get "$base/walkthrough-revision.json?verify=$(date +%s)" 2>/dev/null)
live=$(printf '%s' "$marker" | sed -n 's/.*"revision" *: *"\([0-9a-f]*\)".*/\1/p')
if [ -z "$live" ]; then
  fail "读不到线上版本号：$base/walkthrough-revision.json"
elif [ "$live" = "$expect" ]; then
  ok "线上版本 = ${expect:0:9}"
elif git merge-base --is-ancestor "$expect" "$live" 2>/dev/null; then
  ok "线上版本 ${live:0:9} 比 ${expect:0:9} 新，已包含它"
else
  fail "线上版本是 ${live:0:9}，期望 ${expect:0:9}"
  if [ -n "$(git branch -r --contains "$expect" 2>/dev/null)" ]; then
    run=$(gh run list --commit "$expect" -L 1 --json status,conclusion,url \
      -q '.[0] | "\(.status) \(.conclusion) \(.url)"' 2>/dev/null)
    echo "      这个提交已推送；CI：${run:-还没出现}。等部署完成再检查。"
  else
    echo "      这个提交还不在远端分支上：先推送，等 CI 部署。"
  fi
fi

for path in / /bloglist/; do
  code=$(get -o /dev/null -w '%{http_code}' "$base$path" 2>/dev/null)
  if [ "$code" = 200 ]; then ok "$path 返回 200"; else fail "$path 返回 ${code:-无应答}"; fi
done

if ! command -v agent-browser >/dev/null; then
  fail "找不到 agent-browser"
else
  sessions=$(agent-browser session list 2>/dev/null | sed -n 's/^  *//p')
  others=$(printf '%s\n' "$sessions" | grep -cvx -e "$session" -e '')
  if printf '%s\n' "$sessions" | grep -qx "$session"; then
    if [ $own = 1 ]; then ok "本轮的 $session 会话在"; else fail "已有名为 $session 的浏览器会话：另一轮验证可能正在用它，别驱动也别关它"; fi
  else
    if [ $own = 1 ]; then fail "本轮的 $session 会话不在了：照 SKILL.md 第 3 步重新开"; else ok "$session 会话空闲"; fi
  fi
  if [ $own = 0 ] && [ "$others" -ge 2 ]; then
    fail "已有 $others 个别的浏览器会话，kvm 的 agent-browser 包装脚本会拒绝再开（退出码 75）"
  else
    ok "别的浏览器会话 $others 个"
  fi
fi

if [ -r /proc/meminfo ]; then
  mb=$(awk '/^MemAvailable:/ {print int($2 / 1024)}' /proc/meminfo)
  if [ "$mb" -ge 400 ]; then ok "可用内存 ${mb}MB"; else fail "可用内存只有 ${mb}MB，一个无头 Chrome 约要 250MB"; fi
else
  skip "可用内存：这台机器没有 /proc/meminfo"
fi

exit $failed
