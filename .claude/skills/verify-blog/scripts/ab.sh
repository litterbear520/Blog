#!/usr/bin/env bash
# 在 Mac 上跑 agent-browser：浏览器一律在 Mac 上开，不在 kvm 上开。
# 参数原样转过去（中文、空格、引号、换行都不用另外转义），标准输入也转过去，给 eval --stdin 用。
# screenshot 的路径写 kvm 上的绝对路径：先截到 Mac 的临时文件，再取回这个路径，Mac 上那份删掉。
#
#   .claude/skills/verify-blog/scripts/ab.sh --session verify-blog open "https://huangsitao.fun/"
#   .claude/skills/verify-blog/scripts/ab.sh --session verify-blog screenshot "$E/before.png"
#
# 退出码就是 Mac 上 agent-browser 的退出码；连不上 Mac 时是 ssh 的 255。
# 几条命令共用一条 ssh 连接，每条约 0.5 秒；不共用要 2 秒多，比“已复制”这类只显示 2 秒的提示还慢，等不到它。
# 这条连接空闲 120 秒自己断，别手动关：别的验证可能正在用它。
set -euo pipefail

host=${VERIFY_BLOG_HOST:-mac}
ssh_opts=(-o BatchMode=yes -o ConnectTimeout=15 -o ControlMaster=auto -o ControlPath=/tmp/verify-blog-ssh-%C -o ControlPersist=120)
args=("$@")
[ ${#args[@]} -gt 0 ] || { sed -n '2,11p' "$0" | sed 's/^# \{0,1\}//' >&2; exit 2; }

# screenshot 后面的最后一个参数是 .png / .jpg 结尾、不以 - 开头的，就当作 kvm 上的路径
local_shot= remote_shot=
for i in "${!args[@]}"; do
  [ "${args[$i]}" = screenshot ] || continue
  last=$(( ${#args[@]} - 1 ))
  path=${args[$last]}
  if [ "$last" -gt "$i" ] && [[ $path != -* && $path =~ \.(png|jpe?g)$ ]]; then
    local_shot=${args[$last]}
    remote_shot=/tmp/verify-blog-shot-$$-$RANDOM.${path##*.}
    args[last]=$remote_shot
  fi
  break
done

# 参数用 NUL 分隔再 base64，远端只看到字母数字，zsh 的 (@0) 按 NUL 拆回原样的参数
b64=$({ printf '%s' "${args[0]}"; [ ${#args[@]} -lt 2 ] || printf '\0%s' "${args[@]:1}"; } | base64 | tr -d '\n')
rc=0
remote() {
  ssh "${ssh_opts[@]}" "$host" \
    "zsh -lc 'agent-browser \"\${(@0)\$(print -rn -- $b64 | base64 -D)}\"'"
}
if [ -n "$remote_shot" ]; then
  # 输出里的 Mac 临时路径换成 kvm 上的路径
  out=$(remote) || rc=$?
  printf '%s\n' "${out//"$remote_shot"/"$local_shot"}"
else
  remote || rc=$?
fi

if [ -n "$remote_shot" ]; then
  if [ $rc -eq 0 ]; then
    mkdir -p "$(dirname "$local_shot")"
    scp -q "${ssh_opts[@]}" "$host:$remote_shot" "$local_shot" || rc=$?
  fi
  ssh "${ssh_opts[@]}" "$host" "rm -f '$remote_shot'" || true
fi
exit $rc
