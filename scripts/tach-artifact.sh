#!/usr/bin/env bash
# Artifact chỉ nhận file dưới 32 MiB, dist/app-<V>.js (bản đủ cho admin) đã lớn hơn. Lệnh này dựng hai nửa cho BẢN SAO đem đăng, không đụng repo.
# Dùng: scripts/tach-artifact.sh <thư mục bản sao> <trang admin trong đó, vd admin.html hoặc index.html>  -> dist/app-<V>.js, dist/app2-<V>.js, sửa thẻ script của trang
set -e; O=$(cd "$1" && pwd); H="$O/$2"; cd "$(dirname "$0")/.."; V=$(node -p "require('./version.json').v")
ESB=${ESBUILD:-"npx --yes esbuild@0.28.2"}
T=$(mktemp -d); L=$(grep -o 'src="src/js/[^"?]*' dev.html | sed 's/src="//'); N=$(cat $L | wc -c); S=0
for f in $L; do s=$(wc -c < "$f"); [ $((S * 2)) -lt "$N" ] && n=1 || n=2; S=$((S + s)); { printf '\n;/* %s */\n' "$f"; cat "$f"; } >> "$T/$n.js"; done
P='https://mittomap.github.io/ITTs-Appweb/assets/'
for n in 1 2; do
  D="$O/dist/app${n#1}-$V.js"; mkdir -p "$O/dist"
  $ESB "$T/$n.js" --minify --target=es2019 --legal-comments=none --log-override:duplicate-object-key=error --log-level=warning --allow-overwrite --outfile="$D"
  sed -i "s#\"assets/\(olms\|aptis\|vstep\)/#\"${P}\1/#g" "$D"
done
rm -rf "$T"; grep -q "dist/app2-$V" "$H" || sed -i "s#<script src=\"dist/app-$V.js[^>]*></script>#&\n<script src=\"dist/app2-$V.js?v=$V\"></script>#" "$H"
grep -c "dist/app2-$V" "$H" >/dev/null && ls -la "$O"/dist/app*-"$V".js | awk '{print $5, $9}'
