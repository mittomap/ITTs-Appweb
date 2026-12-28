#!/usr/bin/env bash
# Đẩy bản main hiện tại sang repo bản chép (repo mà project Vercel của app đang nối). Repo này là bản gốc, chỉ sửa ở đây.
# CHỈ chạy --day khi anh nói "đồng bộ" hoặc "deploy" (anh chốt 28/12/2026): đẩy xong là Vercel tự triển khai.
#   scripts/day-ban-chep.sh <địa chỉ repo bản chép>           xem trước, không đẩy
#   scripts/day-ban-chep.sh <địa chỉ repo bản chép> --day     đẩy
# Bản chép không có .github/workflows: các lượt tự chạy (đưa lên GitHub Pages, lấy bài OLMS...) chỉ chạy ở bản gốc.
# Có ai sửa thẳng trên bản chép thì dừng và kể tên file, không ghi đè. Lần đầu thêm GOC=<commit gốc lúc chép>.
set -euo pipefail
cd "$(dirname "$0")/.."
url=${1:?Thiếu địa chỉ repo bản chép}
export GIT_INDEX_FILE; GIT_INDEX_FILE=$(mktemp -u); trap 'rm -f "$GIT_INDEX_FILE"' EXIT
cay() { git read-tree "$1"; git rm -rfq --cached --ignore-unmatch .github/workflows; git write-tree; }

git fetch -q origin main; moi=$(git rev-parse FETCH_HEAD)
git fetch -q "$url" main; chep=$(git rev-parse FETCH_HEAD)
goc=${GOC:-$(git log -1 --format=%B "$chep" | sed -n 's/^Ban-goc: //p')}
[ -n "$goc" ] || { echo 'Không biết bản chép lấy từ commit nào. Chạy lại với GOC=<commit>.'; exit 1; }
git cat-file -e "$goc^{commit}" || { echo "Máy này chưa có commit $goc, git fetch thêm rồi chạy lại."; exit 1; }

cu=$(cay "$goc")
la=$(git diff --no-renames --name-only "$cu" "$chep")
if [ -n "$la" ]; then echo "Bản chép có chỗ sửa riêng so với ${goc:0:8}, dừng. Đưa các chỗ này về bản gốc trước:"; echo "$la" | head -40; exit 2; fi
t=$(cay "$moi")
[ "$t" != "$(git rev-parse "$chep^{tree}")" ] || { echo "Hai bên đang giống nhau (bản gốc ${moi:0:8})."; exit 0; }
git diff --shortstat "$chep" "$t"
[ "${2:-}" = --day ] || { echo "Xem trước. Thêm --day để đẩy."; exit 0; }
c=$(git commit-tree "$t" -p "$chep" -m "Đồng bộ từ bản gốc ${moi:0:8}: $(git log -1 --format=%s "$moi")" -m "Ban-goc: $moi")
git push "$url" "$c:refs/heads/main"
echo "Đã đẩy ${moi:0:8} sang bản chép."
