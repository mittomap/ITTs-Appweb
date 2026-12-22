#!/usr/bin/env bash
# In ra một mã băm của mọi bài trên OLMS (mã bài + ngày sửa). Mã giống lần trước (moc.json, khóa idx) = không có gì mới, khỏi tải. Chỉ đọc, vài giây.
set -euo pipefail
GOI="$(dirname "$0")/goi.sh"
for c in online_lectures online_lessons vstep_tests; do "$GOI" doc "$c" - limit=5000 depth=0 'select[updatedAt]=true' || { [ "$c" = vstep_tests ] && echo '{"docs":[]}'; }; echo; done \
  | node -e 'const L=require("fs").readFileSync(0,"utf8").split("\n").filter((x)=>x.trim()).map((x)=>JSON.parse(x).docs);if(L.length!==3||!L[0].length||!L[1].length){console.error("Tài khoản này không xem được danh mục khóa hoặc bài học nào.");process.exit(1)}
      console.log(require("crypto").createHash("sha1").update(L.flat().map((d)=>d.id+d.updatedAt).sort().join()).digest("hex").slice(0,16))'
