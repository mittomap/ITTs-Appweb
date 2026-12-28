#!/usr/bin/env bash
# Tải kho đề từng kỹ năng (vstep_tests, aptis_tests) và đề thi thử đủ 4 kỹ năng (vstep_periodic_tests, aptis_periodic_tests). CHỈ ĐỌC, mọi lệnh gọi đi qua goi.sh.
# Dùng: OLMS_COOKIE_CFG=<file do dang-nhap.sh tạo> scripts/olms/tai-de.sh <thư mục lưu, ngoài repo>
# Kho đề tải depth=1 để có sẵn tên tệp nghe, ảnh. Đề thi tải depth=0: chỉ cần mã của bốn đề kỹ năng ghép thành.
set -euo pipefail
OUT=${1:?thiếu thư mục lưu}/de; GOI="$(dirname "$0")/goi.sh"
so() { node -e 'const j=JSON.parse(require("fs").readFileSync(process.argv[1]));if(!Array.isArray(j.docs))process.exit(1);console.log(j.docs.length)' "$1" 2>/dev/null; }
for k in vstep_tests:1 aptis_tests:1 vstep_periodic_tests:0 aptis_periodic_tests:0; do
  m=${k%:*}; d=${k#*:}; mkdir -p "$OUT/$m"
  n=$("$GOI" doc "$m" - limit=1 depth=0 | node -pe 'JSON.parse(require("fs").readFileSync(0)).totalDocs')
  for i in $(seq 1 $(((n + 19) / 20))); do
    { [ -z "${LAI:-}" ] && so "$OUT/$m/$i.json" >/dev/null; } || "$GOI" doc "$m" "$OUT/$m/$i.json" limit=20 "page=$i" "depth=$d" sort=createdAt; done
  co=0; for f in "$OUT/$m"/*.json; do co=$((co + $(so "$f" || echo 0))); done
  # Thiếu đề nào cũng coi là hỏng: chạy lại là tải bù
  [ "$n" -gt 0 ] && [ "$co" = "$n" ] || { echo "Tải thiếu $m: $co/$n" >&2; exit 1; }
  echo "$m: $co đề"
done
