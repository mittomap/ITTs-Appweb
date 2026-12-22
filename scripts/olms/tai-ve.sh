#!/usr/bin/env bash
# Tải nội dung bài học từ OLMS về máy (CHỈ ĐỌC, chỉ gọi GET sau khi đăng nhập).
# Dùng: OLMS_COOKIE_CFG=<file do dang-nhap.sh tạo> scripts/olms/tai-ve.sh <thư mục lưu, ngoài repo>. Chạy trọn gói: chay.sh
# Repo công khai: không ghi tài khoản, cookie, dữ liệu thô của OLMS vào repo.
set -euo pipefail
OUT=${1:?thiếu thư mục lưu}; CK=${OLMS_COOKIE_CFG:?thiếu OLMS_COOKIE_CFG}; B=${OLMS_URL:-https://olms.ieltsthetutors.edu.vn}
mkdir -p "$OUT/ol" "$OUT/vt" "$OUT/media"
n=$(curl -sS -m 60 -K "$CK" "$B/api/online_lessons?limit=1&depth=0" | node -pe 'Math.ceil(JSON.parse(require("fs").readFileSync(0)).totalDocs/20)')
# Danh mục khóa › buổi › bài: nguồn để xếp bài vào đúng buổi của app
curl -sS -m 90 --retry 3 -K "$CK" -o "$OUT/lectures.json" "$B/api/online_lectures?limit=100&depth=0"
node -e 'if(!JSON.parse(require("fs").readFileSync(process.argv[1])).docs.length)process.exit(1)' "$OUT/lectures.json"
# OLMS trả chậm khi gọi dồn: tối đa 3 lượt cùng lúc, trang nào hỏng thì chạy lại script là tải bù
v=$(curl -sS -f -m 60 --retry 3 -K "$CK" "$B/api/vstep_tests?limit=1&depth=0" | node -e 'let s="";process.stdin.on("data",(d)=>s+=d).on("end",()=>console.log(Math.ceil(JSON.parse(s).totalDocs/20)))')
ok() { node -e 'JSON.parse(require("fs").readFileSync(process.argv[1])).docs.length' "$1" 2>/dev/null; }
for i in $(seq 1 "$n"); do { [ -z "${LAI:-}" ] && ok "$OUT/ol/$i.json" >/dev/null; } || echo "$i"; done | xargs -r -P 3 -I{} curl -sS -m 90 -K "$CK" -o "$OUT/ol/{}.json" "$B/api/online_lessons?limit=20&page={}&depth=0&sort=createdAt"
for i in $(seq 1 "$v"); do { [ -z "${LAI:-}" ] && ok "$OUT/vt/$i.json" >/dev/null; } || curl -sS -m 90 -K "$CK" -o "$OUT/vt/$i.json" "$B/api/vstep_tests?limit=20&page=$i&depth=1&sort=createdAt"; done
node -e '
const fs=require("fs"),d=process.argv[1],S=new Set();
const w=(v,k)=>{if(Array.isArray(v))v.forEach((x)=>w(x,k));else if(v&&typeof v==="object")Object.keys(v).forEach((q)=>w(v[q],q));else if((k==="audio"||k==="image")&&typeof v==="string")S.add(v)};
fs.readdirSync(d+"/ol").forEach((f)=>JSON.parse(fs.readFileSync(d+"/ol/"+f)).docs.forEach((x)=>w(x.content)));
const L=[...S].sort();for(let i=0;i<L.length;i+=40)console.log(L.slice(i,i+40).join(","));' "$OUT" | nl -w1 -s' ' | while read -r i ids; do
  { [ -z "${LAI:-}" ] && ok "$OUT/media/$i.json" >/dev/null; } || curl -sS -f --retry 3 -m 90 -K "$CK" -G -o "$OUT/media/$i.json" --data-urlencode "where[id][in]=$ids" -d limit=100 -d depth=0 "$B/api/media"; done
# Thiếu một trang nào cũng coi là hỏng (thiếu file nghe thì cả loạt bài tưởng nhầm là OLMS bỏ tiếng): chạy lại là tải bù
node -e '
const fs=require("fs"),[d,n,v]=process.argv.slice(1),L=(k)=>fs.readdirSync(d+"/"+k).flatMap((f)=>JSON.parse(fs.readFileSync(d+"/"+k+"/"+f)).docs);
const S=new Set(),w=(v,k)=>{if(Array.isArray(v))v.forEach((x)=>w(x,k));else if(v&&typeof v==="object")Object.keys(v).forEach((q)=>w(v[q],q));else if((k==="audio"||k==="image")&&typeof v==="string")S.add(v)};
const ol=L("ol"),vt=L("vt"),co=new Set(L("media").map((m)=>m.id));ol.forEach((x)=>w(x.content));
const mat=[...S].filter((x)=>!co.has(x));if(fs.readdirSync(d+"/ol").length<+n||fs.readdirSync(d+"/vt").length<+v||!vt.length){console.error("Tải thiếu trang");process.exit(1)}
console.log("Đã tải: "+ol.length+" bài học, "+vt.length+" đề, "+co.size+" tệp nghe và hình"+(mat.length?" (OLMS không còn "+mat.length+" tệp bài học nhắc tới)":""))' "$OUT" "$n" "$v"
