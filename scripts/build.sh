#!/bin/sh
# Đóng gói để tải nhanh: gộp toàn bộ JS theo thứ tự trong dev.html thành 1 file nén, nén CSS,
# rồi sinh index.html dùng bản đóng gói. Sửa code ở src/ và dev.html, sau đó chạy:
#   ./scripts/build.sh            (cần Node; esbuild được tải tự động qua npx)
# Mỗi lần build đổi số phiên bản: tên file đóng gói mang số phiên bản (dist/app-<V>.js, dist/app-<V>.css) nên trình duyệt
# và máy chủ không thể dùng lại bản cũ trong bộ nhớ đệm (thêm ?v= là chưa đủ: có nơi lưu đệm bỏ qua phần ?v=).
# Ghi version.json để app đang mở nhận ra có bản mới.
set -e
cd "$(dirname "$0")/.."
V=$(date +%s)
ESB=${ESBUILD:-"npx --yes esbuild@0.28.2"}
node scripts/kiem-the-script.js # gộp main làm rơi thẻ <script> thì thêm lại (admin.html) hoặc dừng (dev.html)
sed -i -E "s/\?v=[0-9]+/?v=$V/g" dev.html admin.html src/js/app.js
sed -i -E "s#dist/app(-[0-9]+)?\.(js|css)#dist/app-$V.\2#g" admin.html
grep -q 'dist/app-[0-9]*\.js[^"]*" onerror' admin.html || sed -i -E 's#(<script src="dist/app-[0-9]+\.js\?v=[0-9]+")>#\1 onerror="if(!/[?\&]r=/.test(location.search))location.replace(location.pathname+\x27?r=\x27+Date.now()+location.hash)">#' admin.html
# Giữ lại các bản đóng gói trong 1 giờ gần nhất (ít nhất 12 bản): trang HTML cũ còn trong bộ nhớ đệm của trình duyệt
# (GitHub Pages cho đệm 10 phút; hv-<V>.js lỗi thì trang tự tải lại; update.js nhắc tải bản mới) vẫn tìm thấy đúng file
# nó trỏ tới, không bị trang trắng. Bản cũ hơn thì xóa, kể cả hv/bai/css mồ côi không còn app-<V>.js đi kèm.
# (17/12/2026: giữ 2 ngày làm dist/ phình 1841 file, 5,3 GB, gấp 5 lần giới hạn 1 GB của GitHub Pages.)
# (22/12/2026: nhiều thread đẩy liên tục, 6 giờ đã là 1.085 file, 3,6 GB, nên hạ còn 1 giờ.)
rm -f dist/app.js dist/app.css
KEEP_AFTER=$((V - 3600))
KEEP_LAST=$(ls dist/app-*.js 2>/dev/null | sed -E 's#.*app-([0-9]+)\.js#\1#' | sort -n | tail -n 12 | tr '\n' ' ')
for f in dist/app-*.js dist/app-*.css dist/hv-*.js dist/bai-*.js; do
  [ -e "$f" ] || continue
  n=$(basename "$f"); n=${n#*-}; n=${n%%.*}
  case "$n" in *[!0-9]*|'') continue;; esac
  case " $KEEP_LAST " in *" $n "*) continue;; esac
  if [ "$n" -lt "$KEEP_AFTER" ]; then rm -f "$f"; fi
done
mkdir -p dist
: > dist/app.src.js
for f in $(grep -o 'src="src/js/[^"?]*' dev.html | sed 's/src="//'); do
  printf '\n;/* %s */\n' "$f" >> dist/app.src.js
  cat "$f" >> dist/app.src.js
done
$ESB dist/app.src.js --minify --target=es2019 --legal-comments=none --log-override:duplicate-object-key=error --log-level=warning --outfile=dist/app-$V.js
# Bản cho học viên (index.html): nội dung buổi của các khóa phụ tải sau (src/js/sessionsload.js).
# Gói chính dist/hv-<V>.js chỉ có khung buổi của các khóa đó; nội dung đầy đủ ở dist/bai-<V>.js. Trang quản trị vẫn dùng dist/app-<V>.js (đủ nội dung).
LAZY=""
for f in $(grep -o 'src="src/js/[^"?]*' dev.html | sed 's/src="//'); do
  case "$f" in src/js/data/sessions-*.js) grep -q VSTEP_SESSIONS "$f" || LAZY="$LAZY $f";; esac
done
node scripts/split-sessions.js dist/stub.src.js dist/bai.src.js $LAZY
: > dist/hv.src.js
STUB=0
for f in $(grep -o 'src="src/js/[^"?]*' dev.html | sed 's/src="//'); do
  case " $LAZY " in *" $f "*) if [ $STUB = 0 ]; then cat dist/stub.src.js >> dist/hv.src.js; STUB=1; fi; continue;; esac
  printf '\n;/* %s */\n' "$f" >> dist/hv.src.js
  cat "$f" >> dist/hv.src.js
done
$ESB dist/hv.src.js --minify --target=es2019 --legal-comments=none --log-override:duplicate-object-key=error --log-level=warning --outfile=dist/hv-$V.js
$ESB dist/bai.src.js --minify --target=es2019 --legal-comments=none --log-override:duplicate-object-key=error --log-level=warning --outfile=dist/bai-$V.js
rm dist/hv.src.js dist/bai.src.js dist/stub.src.js
$ESB src/css/app.css --minify --log-level=warning --outfile=dist/app-$V.css
rm dist/app.src.js
# index.html = dev.html nhưng chỉ nạp 1 file JS và 1 file CSS
awk -v V="$V" '
  /<script src="src\/js\// { if (!done) { print "<script>window.ITTS_LAZY=\"dist/bai-" V ".js?v=" V "\"</script>"; print "<script src=\"dist/hv-" V ".js?v=" V "\" onerror=\"if(!/[?&]r=/.test(location.search))location.replace(location.pathname+\047?r=\047+Date.now()+location.hash)\"></script>"; done = 1 } next }
  { gsub(/src\/css\/app\.css\?v=[0-9]+/, "dist/app-" V ".css?v=" V); print }
' dev.html > index.html
# Trang tĩnh cho đường dẫn không dấu # (luyen-tap/index.html, admin/, 404.html...) và thẻ chia sẻ của index.html
node scripts/trang-tinh.js
# Cổng Mentor = trang quản trị chạy ở chế độ Mentor (src/admin/flag-mentor.js), cùng bản đóng gói
sed -e 's#src/admin/flag.js#src/admin/flag-mentor.js#' -e 's#<title>[^<]*</title>#<title>Cổng Mentor · The Tutors</title>#' -e 's#<meta name="robots"[^>]*>#&\n<meta name="description" content="Cổng Mentor The Tutors: điều hành buổi Mentor qua Zoom, học viên đã gặp, báo sự cố.">#' admin.html > mentor.html
printf '{"v":"%s"}\n' "$V" > version.json
echo "build $V: $(wc -c < dist/hv-$V.js) B js học viên (+ $(wc -c < dist/bai-$V.js) B nội dung tải sau), $(wc -c < dist/app-$V.js) B js admin, $(wc -c < dist/app-$V.css) B css"
# Đưa ngay file đóng gói mới vào git (16/12/2026: một lần đẩy chỉ commit các trang HTML mà quên dist/,
# trang thật trỏ tới file không có trên GitHub, admin hiện "Trang quản trị chưa mở được").
# smoke-test.js kiểm lại: mọi file trang HTML trỏ tới phải nằm trong git.
if git rev-parse --is-inside-work-tree >/dev/null 2>&1; then
  git add -A dist/ 2>/dev/null; git add dist/app-$V.js dist/app-$V.css dist/hv-$V.js dist/bai-$V.js index.html admin.html mentor.html dev.html version.json src/js/app.js 404.html $(node -p "require('./dist/trang-tinh.json').join(' ')") 2>/dev/null || true
fi
