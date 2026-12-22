#!/usr/bin/env bash
# Tải nội dung bài học từ OLMS về máy (CHỈ ĐỌC, chỉ gọi GET sau khi đăng nhập).
# Dùng: OLMS_COOKIE_CFG=<file cấu hình curl có dòng header Cookie> scripts/olms/tai-ve.sh <thư mục lưu, ngoài repo>
# Repo công khai: không ghi tài khoản, cookie, dữ liệu thô của OLMS vào repo.
set -euo pipefail
OUT=${1:?thiếu thư mục lưu}; CK=${OLMS_COOKIE_CFG:?thiếu OLMS_COOKIE_CFG}; B=${OLMS_URL:-https://olms.ieltsthetutors.edu.vn}
mkdir -p "$OUT/ol" "$OUT/vt" "$OUT/media"
n=$(curl -sS -m 60 -K "$CK" "$B/api/online_lessons?limit=1&depth=0" | node -pe 'Math.ceil(JSON.parse(require("fs").readFileSync(0)).totalDocs/20)')
# OLMS trả chậm khi gọi dồn: tối đa 3 lượt cùng lúc, trang nào hỏng thì chạy lại script là tải bù
ok() { node -e 'JSON.parse(require("fs").readFileSync(process.argv[1])).docs.length' "$1" 2>/dev/null; }
for i in $(seq 1 "$n"); do { [ -z "${LAI:-}" ] && ok "$OUT/ol/$i.json"; } || echo "$i"; done | xargs -r -P 3 -I{} curl -sS -m 90 -K "$CK" -o "$OUT/ol/{}.json" "$B/api/online_lessons?limit=20&page={}&depth=0&sort=createdAt"
for i in 1 2 3 4 5 6 7 8 9 10; do { [ -z "${LAI:-}" ] && ok "$OUT/vt/$i.json"; } || curl -sS -m 90 -K "$CK" -o "$OUT/vt/$i.json" "$B/api/vstep_tests?limit=20&page=$i&depth=1&sort=createdAt"; done
node -e '
const fs=require("fs"),d=process.argv[1],S=new Set();
const w=(v,k)=>{if(Array.isArray(v))v.forEach((x)=>w(x,k));else if(v&&typeof v==="object")Object.keys(v).forEach((q)=>w(v[q],q));else if((k==="audio"||k==="image")&&typeof v==="string")S.add(v)};
fs.readdirSync(d+"/ol").forEach((f)=>JSON.parse(fs.readFileSync(d+"/ol/"+f)).docs.forEach((x)=>w(x.content)));
const L=[...S].sort();for(let i=0;i<L.length;i+=40)console.log(L.slice(i,i+40).join(","));' "$OUT" | nl -w1 -s' ' | while read -r i ids; do
  curl -sS -m 60 -K "$CK" -G -o "$OUT/media/$i.json" --data-urlencode "where[id][in]=$ids" -d limit=100 -d depth=0 "$B/api/media"; done
echo "Đã tải: $(ls "$OUT/ol" | wc -l) trang bài học, $(ls "$OUT/vt" | wc -l) trang đề VSTEP, $(ls "$OUT/media" | wc -l) trang tệp nghe, hình"
