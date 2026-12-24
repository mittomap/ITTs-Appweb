#!/bin/sh
# Đóng bản xem thử Bài 2 khóa S+W 2 vào một thư mục riêng, không đụng app đang chạy (không nối vào dev.html). Dùng: sh scripts/be-giang/ban-thu.sh /tmp/ban-thu
set -e
cd "$(dirname "$0")/../.."; R=${1:-/tmp/ban-thu}; rm -rf "$R"; mkdir -p "$R/assets/toeic"
for f in $(grep -o 'src="src/js/[^"?]*' dev.html | sed 's/src="//'); do printf '\n;\n'; cat "$f"; [ "$f" = src/js/data/sessions-toeic-750.js ] && { printf '\n;\n'; cat src/js/data/sessions-toeic-sw2.js; }; [ "$f" = src/js/data/toeic.js ] && { printf '\n;\n'; cat scripts/be-giang/ban-thu/khoa-sw2.js; }; done > "$R/app.src.js"
npx --yes esbuild@0.28.2 "$R/app.src.js" --minify --target=es2019 --legal-comments=none --log-level=error --outfile="$R/app.js"; rm "$R/app.src.js"
npx --yes esbuild@0.28.2 src/css/app.css --minify --log-level=error --outfile="$R/app.css"
node -e 'const fs=require("fs");let h=fs.readFileSync("dev.html","utf8"),n=0;h=h.replace(/<script src="src\/js\/[^>]*><\/script>\n?/g,()=>n++?"":"<script src=\"app.js\"></script>\n").replace(/src\/css\/app\.css\?v=\d+/g,"app.css").replace(/<title>[^<]*/,"<title>Bản thử TOEIC S+W 2, Bài 2").replace(/<script src="content-data\.js[^>]*><\/script>/,"");fs.writeFileSync(process.argv[1]+"/index.html",h)' "$R"
for d in assets/*; do [ "$d" = assets/toeic ] || cp -r "$d" "$R/assets/"; done; cp -r assets/toeic/sw2-b2 "$R/assets/toeic/"; [ -f assets/toeic/be-sw2-b2-noi.mp4 ] && cp assets/toeic/be-sw2-b2-noi.mp4 "$R/assets/toeic/"; true
