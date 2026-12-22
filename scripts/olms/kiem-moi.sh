#!/usr/bin/env bash
# In ra một mã băm của mọi bài trên OLMS (mã bài + ngày sửa). Mã giống lần trước (moc.json, khóa idx) = không có gì mới, khỏi tải. Chỉ đọc, vài giây.
set -euo pipefail
CK=${OLMS_COOKIE_CFG:?thiếu OLMS_COOKIE_CFG}; B=${OLMS_URL:-https://olms.ieltsthetutors.edu.vn}
for c in online_lectures online_lessons vstep_tests; do curl -g -sS -f -m 90 --retry 3 -K "$CK" "$B/api/$c?limit=5000&depth=0&select[updatedAt]=true"; echo; done \
  | node -e 'const L=require("fs").readFileSync(0,"utf8").trim().split("\n").map((x)=>JSON.parse(x).docs);if(L.length!==3||L.some((x)=>!x.length))process.exit(1);
      console.log(require("crypto").createHash("sha1").update(L.flat().map((d)=>d.id+d.updatedAt).sort().join()).digest("hex").slice(0,16))'
