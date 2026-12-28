#!/usr/bin/env bash
# In ra một mã băm của mọi bài, topic từ vựng, từ, bài chép chính tả trên OLMS (mã + ngày sửa). Mã giống lần trước (moc.json, khóa idx) = không có gì mới, khỏi tải. Chỉ đọc, vài giây.
set -euo pipefail
GOI="$(dirname "$0")/goi.sh"
for c in online_lectures online_lessons vocabulary dictations words vstep_tests aptis_tests vstep_periodic_tests aptis_periodic_tests; do "$GOI" doc "$c" - limit=30000 depth=0 'select[updatedAt]=true' || { [[ $c == *_tests ]] && echo '{"docs":[]}'; }; echo; done \
  | node -e 'const L=require("fs").readFileSync(0,"utf8").split("\n").filter((x)=>x.trim()).map((x)=>JSON.parse(x).docs);if(L.length!==9||L.slice(0,5).some((d)=>!d.length)){console.error("Tài khoản này không xem được danh mục khóa, bài học, từ vựng hoặc bài chép chính tả.");process.exit(1)}
      console.log(require("crypto").createHash("sha1").update(L.flat().map((d)=>d.id+d.updatedAt).sort().join()).digest("hex").slice(0,16))'
