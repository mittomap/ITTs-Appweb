#!/bin/sh
# Đóng bản xem thử Bài 1 khóa nền A1–A2 và Bài 2 khóa S+W 2 vào một thư mục riêng, không đụng app đang chạy (không nối vào dev.html). Dùng: sh scripts/be-giang/ban-thu.sh /tmp/ban-thu [nen|sw2]; tham số sau là bài mở ra đầu tiên
set -e
cd "$(dirname "$0")/../.."; R=${1:-/tmp/ban-thu}; rm -rf "$R"; mkdir -p "$R/assets/toeic"
for f in $(grep -o 'src="src/js/[^"?]*' dev.html | sed 's/src="//'); do printf '\n;\n'; cat "$f"; [ "$f" = src/js/data/sessions-toeic-750.js ] && { printf '\n;\n'; cat src/js/data/sessions-toeic-sw2.js src/js/data/sessions-toeic-nen.js; }; [ "$f" = src/js/data/toeic.js ] && { printf '\n;\n'; cat scripts/be-giang/ban-thu/khoa-sw2.js; }; done > "$R/app.src.js"
{ echo "window.BAN_THU='${2:-sw2}';"; cat "$R/app.src.js"; } > "$R/a.js"; mv "$R/a.js" "$R/app.src.js"
npx --yes esbuild@0.28.2 "$R/app.src.js" --minify --target=es2019 --legal-comments=none --log-level=error --outfile="$R/app.js"; rm "$R/app.src.js"
npx --yes esbuild@0.28.2 src/css/app.css --minify --log-level=error --outfile="$R/app.css"
node -e 'const fs=require("fs");let h=fs.readFileSync("dev.html","utf8"),n=0;h=h.replace(/<script src="src\/js\/[^>]*><\/script>\n?/g,()=>n++?"":"<script src=\"app.js\"></script>\n").replace(/src\/css\/app\.css\?v=\d+/g,"app.css").replace(/<title>[^<]*/,"<title>"+(process.argv[2]==="nen"?"Bản thử khóa nền A1–A2, Buổi 1":"Bản thử bài học TOEIC")).replace(/(<meta name="claude:search" content=")[^"]*/,"$1Bản xem thử một bài học tiếng Anh tương tác: video có câu hỏi, bài nghe, điền từ, đóng vai nói. Học viên trả lời, xem giải thích và làm câu tương tự khi sai.").replace(/<script src="content-data\.js[^>]*><\/script>/,"");fs.writeFileSync(process.argv[1]+"/index.html",h)' "$R" "${2:-sw2}"
for d in assets/*; do case $d in assets/toeic|assets/gioi-thieu) ;; *) cp -r "$d" "$R/assets/";; esac; done
[ "${2:-sw2}" = nen ] && M=nen-b1 || M='sw2-b2 nen-b1'
for m in $M; do cp -r assets/toeic/$m "$R/assets/toeic/"; cp assets/toeic/be-$m-*.mp4 "$R/assets/toeic/"; done
