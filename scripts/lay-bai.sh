#!/usr/bin/env bash
# Mã nguồn không còn giữ bài học, đề (đã chạy `npm run bai -- go`, docs/luong/next-postgres.md) thì lấy từ PostgreSQL ra file để bộ kiểm và công cụ OLMS chạy.
# Còn giữ bài thì không làm gì. Cần URL_DATABASE (trên GitHub: ô bí mật cùng tên, dùng tài khoản chỉ đọc cho bộ kiểm là đủ). File lấy ra nằm trong .gitignore, không lên repo.
#   scripts/lay-bai.sh            lấy file         scripts/lay-bai.sh --dung    lấy file rồi build
set -euo pipefail
cd "$(dirname "$0")/.."
[ -f src/js/data/sessions-vstep-b1ft.js ] && [ -z "${LAI_BAI:-}" ] && git ls-files --error-unmatch src/js/data/sessions-vstep-b1ft.js >/dev/null 2>&1 && exit 0
[ -n "${URL_DATABASE:-}" ] || { echo "Mã nguồn không còn giữ bài. Cần URL_DATABASE để lấy bài từ database."; exit 1; }
[ -d next/node_modules ] || (cd next && npm ci --silent --no-audit --no-fund)
(cd next && npm run -s bai -- lay)
[ "${1:-}" != --dung ] || ./scripts/build.sh > /dev/null
