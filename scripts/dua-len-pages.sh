#!/usr/bin/env bash
# Đưa một commit đã có trên main sang nhánh GitHub Pages, kèm các trang html của bản tĩnh (main không giữ html từ 29/12/2026, scripts/khung.js dựng ra).
#   scripts/dua-len-pages.sh [commit, mặc định origin/main]     XEM=1: chỉ dựng, không đẩy
# Mỗi lần là một commit gộp trên nhánh Pages: cây file = commit đó + html. KHÔNG đẩy thẳng main sang nhánh này (trang của đội ngũ sẽ trắng), KHÔNG gộp nhánh này về main (html quay lại main).
set -euo pipefail
cd "$(dirname "$0")/.."
B=claude/project-thread-hwxu91 DAU='Trang html của bản tĩnh cho'
export GIT_AUTHOR_NAME="${GIT_AUTHOR_NAME:-$(git config user.name || echo itts-pages)}" GIT_AUTHOR_EMAIL="${GIT_AUTHOR_EMAIL:-$(git config user.email || echo itts-pages@users.noreply.github.com)}"
export GIT_COMMITTER_NAME="${GIT_COMMITTER_NAME:-$GIT_AUTHOR_NAME}" GIT_COMMITTER_EMAIL="${GIT_COMMITTER_EMAIL:-$GIT_AUTHOR_EMAIL}"
T=$(mktemp -d); trap 'git worktree remove --force "$T/w" 2>/dev/null || true; rm -rf "$T"' EXIT
# Bản chép chỉ có một phần lịch sử (máy trên mây) thì so nhầm: commit cũ của main bị coi là đẩy thẳng (31/12/2026)
[ "$(git rev-parse --is-shallow-repository)" = true ] && git fetch -q --unshallow origin main "+refs/heads/$B:refs/remotes/origin/$B"
for lan in 1 2 3; do # có người vừa đưa trước thì lấy lại rồi làm lại
  git fetch -q origin main "+refs/heads/$B:refs/remotes/origin/$B"
  c=$(git rev-parse "${1:-origin/main}^{commit}")
  git merge-base --is-ancestor "$c" origin/main || { echo "Commit ${c:0:8} chưa có trên main."; exit 1; }
  # Commit còn dấu xung đột thì build.sh đã dừng, gói dist là bản cũ: đưa lên là mất việc người khác vừa đẩy (30/12/2026)
  if git grep -lE '^(<<<<<<<|>>>>>>>) ' "$c" -- src next/man; then echo "Commit ${c:0:8} còn dấu xung đột ở file trên. Gỡ dấu, chạy build.sh, đẩy main rồi đưa lại."; exit 1; fi
  # Bản main đang nằm trên nhánh Pages: cha thứ hai của commit html ở đầu nhánh. Đầu nhánh không phải commit html (ai đó đẩy thẳng main sang) thì coi như chưa đưa
  dang=; [[ "$(git log -1 --format=%s "origin/$B")" == "$DAU"* ]] && dang=$(git rev-parse -q --verify "origin/$B^2" || true)
  if [ -n "$dang" ]; then
    git merge-base --is-ancestor "$c" "$dang" && { echo "Nhánh $B đã có ${c:0:8} hoặc mới hơn, không cần đưa."; exit 0; }
    git merge-base --is-ancestor "$dang" "$c" || { echo "Nhánh $B đang ở ${dang:0:8}, ${c:0:8} không nối tiếp nó. Chạy lại không kèm tham số để đưa đầu main."; exit 1; }
  fi
  la=$(git log --format='%h %s' "origin/main..origin/$B" | grep -v "^[0-9a-f]* $DAU" || true)
  [ -z "$la" ] || { echo "Nhánh $B có commit không nằm trong main (có người đẩy thẳng), gộp vào main rồi chạy lại:"; echo "$la"; exit 1; }
  git worktree remove --force "$T/w" 2>/dev/null || true
  git worktree add -q --detach --no-checkout "$T/w" "$c"
  ( cd "$T/w"; git read-tree "$c"; git checkout-index -aq; node scripts/khung.js; git add -f index.html '*/index.html' admin.html mentor.html 404.html dev.html )
  t=$(git -C "$T/w" write-tree); for f in index.html admin.html mentor.html 404.html thi-thu/index.html; do git cat-file -e "$t:$f" 2>/dev/null || { echo "Chưa dựng được $f"; exit 1; }; done
  m=$(git commit-tree "$t" -p "origin/$B" -p "$c" -m "$DAU ${c:0:8}: $(git log -1 --format=%s "$c")")
  [ "${XEM:-}" = 1 ] && { echo "Xem trước: $m"; exit 0; }
  if git push -q origin "$m:refs/heads/$B" 2>"$T/loi"; then echo "Đã đưa ${c:0:8} sang $B"; exit 0; fi
  echo "Lần $lan chưa đẩy được: $(grep -v '^hint' "$T/loi" | head -2 | tr '\n' ' ')"; sleep $((lan * 4))
done
echo "Đẩy 3 lần chưa được, chạy lại scripts/dua-len-pages.sh."; exit 1
