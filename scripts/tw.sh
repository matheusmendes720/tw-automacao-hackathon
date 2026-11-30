#!/usr/bin/env bash
# tw.sh — kit de orquestração do hackathon TW (worktrees + branches + herdr).
# Convenção: <repo>--<id> ao lado do checkout principal; branch task/<id>-<slug>.
# Uso: tw.sh {new|ls|sync|state|rm|gc} [id] [slug]
set -euo pipefail

# Resolve o repo principal (checkout de `main`), independente de onde se está.
find_root() {
  local d="${TW_REPO:-}"
  if [ -n "$d" ] && [ -d "$d/.git" ]; then echo "$d"; return; fi
  d="$(git rev-parse --path-format=absolute --git-common-dir 2>/dev/null || true)"
  d="${d%/.git}"
  [ -n "$d" ] && [ -d "$d" ] && echo "$d"
}
ROOT="$(find_root "${1:-}")" || { echo "rode dentro do repo ou exporte TW_REPO=<path>"; exit 1; }
BRANCH_DEFAULT="${TW_BRANCH:-main}"

cmd="${1:-help}"; id="${2:-}"; slug="${3:-}"

case "$cmd" in
  new)
    [ -n "$id" ] && [ -n "$slug" ] || { echo "uso: tw.sh new <id> <slug>"; exit 1; }
    br="task/${id}-${slug}"
    wt="${ROOT}--${id}"
    [ -e "$wt" ] && { echo "worktree já existe: $wt"; exit 1; }
    git -C "$ROOT" fetch --no-tags origin "$BRANCH_DEFAULT" -q
    git -C "$ROOT" worktree add "$wt" -b "$br" "origin/$BRANCH_DEFAULT"
    if command -v herdr >/dev/null 2>&1; then
      herdr workspace create --cwd "$wt" --label "$id" >/dev/null 2>&1 \
        && echo "workspace herdr criado para $id" \
        || echo "(herdr indisponível aqui — só worktree)"
    fi
    echo "ok: $wt  [$br]"
    ;;
  ls)
    git -C "$ROOT" worktree list
    ;;
  sync)
    git -C "$ROOT" fetch --no-tags origin "$BRANCH_DEFAULT" -q
    if [ -n "$id" ]; then list="$ROOT--$id"; else list="$(git -C "$ROOT" worktree list --porcelain | awk '/^worktree /{print $2}' | grep -- "--" || true)"; fi
    for w in $list; do
      [ -d "$w" ] || continue
      b="$(git -C "$w" rev-parse --abbrev-ref HEAD)"
      [ "$b" = "$BRANCH_DEFAULT" ] && continue
      dirty="$(git -C "$w" status --porcelain | head -1)"
      if [ -n "$dirty" ]; then echo "pulado (sujo): $w [$b]"; continue; fi
      echo "rebase: $w [$b] sobre origin/$BRANCH_DEFAULT"
      git -C "$w" rebase "origin/$BRANCH_DEFAULT" || { echo "CONFLITO em $w — resolva manualmente"; git -C "$w" rebase --abort || true; }
    done
    ;;
  state)
    if [ -n "$id" ]; then list="$ROOT--$id"; else list="$(git -C "$ROOT" worktree list --porcelain | awk '/^worktree /{print $2}' | grep -- "--" || true)"; fi
    for w in $list; do
      [ -d "$w" ] || { echo "perdido: $w"; continue; }
      b="$(git -C "$w" rev-parse --abbrev-ref HEAD)"
      unpushed="$(git -C "$w" log --oneline "origin/$b..$b" 2>/dev/null | wc -l || echo -)"
      [ "$unpushed" = "-" ] && unpushed="?"
      dirty="$(git -C "$w" status --short | wc -l)"
      last="$(git -C "$w" log -1 --format='%cd %s' --date=short)"
      printf '%-28s [%s] sujos=%s não-pushados=%s  último: %s\n' "${w##*/}" "$b" "$dirty" "$unpushed" "$last"
    done
    ;;
  rm)
    [ -n "$id" ] || { echo "uso: tw.sh rm <id> [--force]"; exit 1; }
    w="${ROOT}--${id}"
    del="-d"; force=""
    [ "${3:-}" = "--force" ] && { del="-D"; force="-f"; }
    b="$(git -C "$w" rev-parse --abbrev-ref HEAD 2>/dev/null || true)"
    git -C "$ROOT" worktree remove $force "$w"
    if [ -n "$b" ] && [ "$b" != "main" ]; then
      git -C "$ROOT" branch $del "$b" 2>/dev/null || true
    else
      git -C "$ROOT" for-each-ref --format='%(refname:short)' "refs/heads/task/${id}-" | xargs -r git -C "$ROOT" branch $del
    fi
    echo "removido: $w"
    ;;
  gc)
    git -C "$ROOT" worktree prune -v
    git -C "$ROOT" for-each-ref --format='%(refname:short)' refs/heads/task/ | while read -r b; do
      n="${b#task/}"; n="${n%%-*}"
      [ -d "${ROOT}--${n}" ] || echo "branch órfã (sem worktree): $b"
    done
    ;;
  *)
    sed -n '2,4p' "$0"; exit 1
    ;;
esac
