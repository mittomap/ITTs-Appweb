#!/usr/bin/env bash
# Tải hai kho luyện thêm của OLMS: Bộ sưu tập từ vựng (vocabulary, words) và Chép chính tả (dictations). CHỈ ĐỌC, mọi lệnh gọi đi qua goi.sh.
# Dùng: OLMS_COOKIE_CFG=<file do dang-nhap.sh tạo> scripts/olms/tai-kho.sh <thư mục lưu, ngoài repo>. chay.sh tự gọi sau tai-ve.sh.
# Không đọc personal-vocab, vocab-progress (từ, tiến độ của từng học viên): goi.sh chặn.
set -euo pipefail
OUT=${1:?thiếu thư mục lưu}/kho; GOI="$(dirname "$0")/goi.sh"; mkdir -p "$OUT/w" "$OUT/m"
ok() { [ -z "${LAI:-}" ] && node -e 'process.exit(JSON.parse(require("fs").readFileSync(process.argv[1])).docs.length?0:1)' "$1" 2>/dev/null; }
ok "$OUT/topic.json" || "$GOI" doc vocabulary "$OUT/topic.json" limit=2000 depth=0
ok "$OUT/chep.json" || "$GOI" doc dictations "$OUT/chep.json" limit=2000 depth=0
n=$("$GOI" doc words - limit=1 depth=0 | node -pe 'Math.ceil(JSON.parse(require("fs").readFileSync(0)).totalDocs/2000)')
for i in $(seq 1 "$n"); do ok "$OUT/w/$i.json" || echo "$i"; done | xargs -r -P 3 -I{} "$GOI" doc words "$OUT/w/{}.json" limit=2000 page={} depth=0 sort=createdAt
# Địa chỉ file nghe, hình: hỏi theo mã, mỗi lượt 100 mã
node -e '
const fs=require("fs"),d=process.argv[1],J=(f)=>JSON.parse(fs.readFileSync(d+"/"+f)).docs,T=J("topic.json"),dung=new Set(T.flatMap((t)=>t.words||[])),S=new Set();
T.forEach((t)=>S.add(t.thumbnail));fs.readdirSync(d+"/w").forEach((f)=>J("w/"+f).forEach((w)=>dung.has(w.id)&&S.add(w.image)));
J("chep.json").forEach((x)=>{S.add(x.image);(x.sentences||[]).forEach((s)=>S.add(s.audio))});
const L=[...S].filter((x)=>typeof x==="string").sort();for(let i=0;i<L.length;i+=100)console.log(i/100+1+" "+L.slice(i,i+100).join(","))' "$OUT" > "$OUT/ma.txt"
while read -r i ids; do ok "$OUT/m/$i.json" || echo "$i $ids"; done < "$OUT/ma.txt" | xargs -r -P 3 -L 1 bash -c '"$0" doc media "$1/m/$2.json" "where[id][in]=$3" limit=100 depth=0' "$GOI" "$OUT"
node -e '
const fs=require("fs"),d=process.argv[1],can=fs.readFileSync(d+"/ma.txt","utf8").trim().split("\n"),co=fs.readdirSync(d+"/m").flatMap((f)=>JSON.parse(fs.readFileSync(d+"/m/"+f)).docs).length,tong=can.reduce((n,x)=>n+x.split(" ")[1].split(",").length,0);
if(fs.readdirSync(d+"/m").length<can.length||co<tong*0.9){console.error("Tải thiếu tệp nghe, hình: "+co+"/"+tong);process.exit(1)}console.log("Đã tải kho từ vựng, chép chính tả: "+co+"/"+tong+" tệp nghe và hình")' "$OUT"
