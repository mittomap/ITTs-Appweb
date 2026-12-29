#!/usr/bin/env bash
# Đưa một commit đã có trên main sang nhánh GitHub Pages, kèm các trang html của bản tĩnh (main không giữ html từ 29/12/2026, scripts/khung.js dựng ra).
#   scripts/dua-len-pages.sh [commit, mặc định origin/main]
# Mỗi lần là một commit gộp trên nhánh Pages: cây file = commit đó + html. KHÔNG đẩy thẳng main sang nhánh này (trang của đội ngũ sẽ trắng); git tự từ chối vì hai nhánh không còn thẳng hàng.
set -euo pipefail
cd "$(dirname "$0")/.."
B=claude/project-thread-hwxu91 DAU='Trang html của bản tĩnh cho'
git fetch -q origin main "+refs/heads/$B:refs/remotes/origin/$B"
c=$(git rev-parse "${1:-origin/main}^{commit}")
git merge-base --is-ancestor "$c" origin/main || { echo "Commit ${c:0:8} chưa có trên main."; exit 1; }
git merge-base --is-ancestor "$c" "origin/$B" && { echo "Nhánh $B đã có ${c:0:8} hoặc mới hơn, không cần đưa."; exit 0; }
la=$(git log --format='%h %s' "$c..origin/$B" | grep -v "^[0-9a-f]* $DAU" || true)
# Nhánh Pages đang ở bản main mới hơn hoặc nhánh khác: chỉ dừng khi có commit không nằm trong main
for x in $(printf '%s' "$la" | cut -d' ' -f1); do git merge-base --is-ancestor "$x" origin/main || { echo "Nhánh $B có commit không nằm trong main (có người đẩy thẳng): $x. Gộp vào main rồi chạy lại."; exit 1; }; done
T=$(mktemp -d); trap 'git worktree remove --force "$T/w" 2>/dev/null || true; rm -rf "$T"' EXIT
git worktree add -q --detach --no-checkout "$T/w" "$c"
( cd "$T/w"; git read-tree "$c"; git checkout-index -aq -- ; node scripts/khung.js; git add -f index.html '*/index.html' admin.html mentor.html 404.html dev.html huong-dan/index.html )
t=$(git -C "$T/w" write-tree); git ls-tree --name-only "$t" index.html | grep -q . || { echo "Chưa dựng được index.html"; exit 1; }
m=$(git commit-tree "$t" -p "origin/$B" -p "$c" -m "$DAU ${c:0:8}: $(git log -1 --format=%s "$c")")
[ "${XEM:-}" = 1 ] && { echo "Xem trước: $m"; exit 0; }
git push -q origin "$m:refs/heads/$B"; echo "Đã đưa ${c:0:8} sang $B"
