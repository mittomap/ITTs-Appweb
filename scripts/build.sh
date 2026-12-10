#!/bin/sh
# Đóng gói để tải nhanh: gộp toàn bộ JS theo thứ tự trong dev.html thành 1 file nén, nén CSS,
# rồi sinh index.html dùng bản đóng gói. Sửa code ở src/ và dev.html, sau đó chạy:
#   ./scripts/build.sh            (cần Node; esbuild được tải tự động qua npx)
# Mỗi lần build đổi số phiên bản: chống cache + ghi version.json để app nhắc người dùng tải lại.
set -e
cd "$(dirname "$0")/.."
V=$(date +%s)
ESB=${ESBUILD:-"npx --yes esbuild@0.28.2"}
sed -i -E "s/\?v=[0-9]+/?v=$V/g" dev.html admin.html src/js/app.js
mkdir -p dist
: > dist/app.src.js
for f in $(grep -o 'src="src/js/[^"?]*' dev.html | sed 's/src="//'); do
  printf '\n;/* %s */\n' "$f" >> dist/app.src.js
  cat "$f" >> dist/app.src.js
done
$ESB dist/app.src.js --minify --target=es2019 --legal-comments=none --log-level=warning --outfile=dist/app.js
$ESB src/css/app.css --minify --log-level=warning --outfile=dist/app.css
rm dist/app.src.js
# index.html = dev.html nhưng chỉ nạp 1 file JS và 1 file CSS
awk -v V="$V" '
  /<script src="src\/js\// { if (!done) { print "<script src=\"dist/app.js?v=" V "\"></script>"; done = 1 } next }
  { gsub(/src\/css\/app\.css\?v=[0-9]+/, "dist/app.css?v=" V); print }
' dev.html > index.html
printf '{"v":"%s"}\n' "$V" > version.json
echo "build $V: $(wc -c < dist/app.js) B js, $(wc -c < dist/app.css) B css"
