#!/bin/sh
# Đóng gói để tải nhanh: gộp toàn bộ JS theo thứ tự trong dev.html thành 1 file nén, nén CSS,
# rồi sinh index.html dùng bản đóng gói. Sửa code ở src/ và dev.html, sau đó chạy:
#   ./scripts/build.sh            (cần Node; esbuild được tải tự động qua npx)
# Mỗi lần build đổi số phiên bản: tên file đóng gói mang số phiên bản (dist/app-<V>.js, dist/app-<V>.css) nên trình duyệt
# và máy chủ không thể dùng lại bản cũ trong bộ nhớ đệm (thêm ?v= là chưa đủ: có nơi lưu đệm bỏ qua phần ?v=).
# Ghi version.json: gói tải lỗi thì app so số này để biết file cũ đã bị thay (sessionsload.js).
set -e
cd "$(dirname "$0")/.."
# Gộp main còn sót dấu xung đột thì dừng, không đóng gói (23/12/2026: từng đẩy nhầm bản như vậy, app trắng trang vài phút)
if X=$(grep -rlE '^(<<<<<<<|>>>>>>>) ' src docs scripts huong-dan dev.html admin.html); then echo "Còn dấu xung đột chưa gỡ:"; echo "$X"; exit 1; fi
# Bản dựng cũ trong dist/ bị dính dấu xung đột (trang cũ còn đệm sẽ trắng): lấy lại bản lành từ lịch sử git, không có thì xóa
for f in $(grep -rlE '^(<<<<<<<|>>>>>>>)' dist 2>/dev/null); do
  ok=''; for c in $(git log --all -m --format=%h -- "$f" | head -20); do git show "$c:$f" > /tmp/ban-lanh 2>/dev/null || continue; [ -s /tmp/ban-lanh ] || continue; grep -qE '^(<<<<<<<|>>>>>>>)' /tmp/ban-lanh && continue; cp /tmp/ban-lanh "$f"; ok=1; break; done
  [ -n "$ok" ] || rm -f "$f"; echo "Lấy lại bản lành: $f"
done
V=$(date +%s)
ESB=${ESBUILD:-"npx --yes esbuild@0.28.2"}
node next/scripts/goi-man.mjs # màn viết bằng React (next/man) gói thành src/js/man-react.js, man-sau.js
node scripts/kiem-the-script.js # gộp main làm rơi thẻ <script> thì thêm lại (admin.html) hoặc dừng (dev.html)
sed -i -E "s/\?v=[0-9]+/?v=$V/g" dev.html admin.html src/js/app.js
sed -i -E "s#dist/app(-[0-9]+)?\.(js|css)#dist/app-$V.\2#g" admin.html
grep -q 'dist/app-[0-9]*\.js[^"]*" onerror' admin.html || sed -i -E 's#(<script src="dist/app-[0-9]+\.js\?v=[0-9]+")>#\1 onerror="if(!/[?\&]r=/.test(location.search))location.replace(location.pathname+\x27?r=\x27+Date.now()+location.hash)">#' admin.html
# Giữ lại các bản đóng gói trong 1 giờ gần nhất (ít nhất 6 bản): trang HTML cũ còn trong bộ nhớ đệm của trình duyệt
# (GitHub Pages cho đệm 10 phút; gói nào lỗi vì đã xóa thì trang tự tải lại) vẫn tìm thấy đúng file
# nó trỏ tới, không bị trang trắng. Bản cũ hơn thì xóa, kể cả gói hv/hoc/sau/de/bai/css mồ côi không còn app-<V>.js đi kèm.
# (17/12/2026: giữ 2 ngày làm dist/ phình 1841 file, 5,3 GB, gấp 5 lần giới hạn 1 GB của GitHub Pages.)
# (22/12/2026: nhiều thread đẩy liên tục, 6 giờ đã là 1.085 file, 3,6 GB, nên hạ còn 1 giờ.)
# (28/12/2026: ảnh, file nghe OLMS nằm trong assets/olms/ khoảng 0,5 GB, nên giữ ít nhất 6 bản thay vì 12.)
rm -f dist/app.js dist/app.css
KEEP_AFTER=$((V - 3600))
KEEP_LAST=$(ls dist/app-*.js 2>/dev/null | sed -E 's#.*app-([0-9]+)\.js#\1#' | sort -n | tail -n 6 | tr '\n' ' ')
for f in dist/app-*.js dist/app-*.css dist/hv-*.js dist/hoc-*.js dist/sau-*.js dist/de-*.js dist/react-*.js dist/man-*.js dist/kho*-*.js dist/admin-*.js dist/bai-*.js; do
  [ -e "$f" ] || continue
  n=$(basename "$f"); n=${n%%.*}; n=${n##*-} # số phiên bản đứng cuối tên file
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
# Bản cho học viên (index.html) và Cổng Mentor (mentor.html): chia nhiều gói để trang đầu nhẹ (scripts/chia-goi.js nói gói nào có gì).
# Trang quản trị vẫn dùng dist/app-<V>.js (đủ nội dung).
GOI_TMP=$(mktemp -d)
NAMES=$(node scripts/chia-goi.js "$GOI_TMP")
GOI=$(node -e 'const [v,...n]=process.argv.slice(1),o={};n.forEach((x)=>{const [k,f]=x.split("=");o[k]="dist/"+f+"-"+v+".js?v="+v});console.log(JSON.stringify(o))' $V hoc=hoc sau=sau khotu=khotu khochep=khochep de=de react=react man=man $NAMES)
printf '%s' "$GOI" > dist/goi.json
{ printf 'window.ITTS_GOI = %s;\n' "$GOI"; cat "$GOI_TMP/hv.src.js"; } > "$GOI_TMP/hv2" && mv "$GOI_TMP/hv2" "$GOI_TMP/hv.src.js"
for f in "$GOI_TMP"/*.src.js; do
  n=$(basename "$f" .src.js); DUP=error; [ "$n" = admin ] && DUP=silent # admin.js có vài nhãn ghi hai lần, vô hại
  $ESB "$f" --minify --target=es2019 --legal-comments=none --log-override:duplicate-object-key=$DUP --log-level=warning --outfile=dist/$n-$V.js
done
rm -rf "$GOI_TMP"
$ESB src/css/app.css --minify --log-level=warning --outfile=dist/app-$V.css
rm dist/app.src.js
printf '{"v":"%s"}\n' "$V" > version.json
node scripts/trang-goi.js $V
# Trang tĩnh cho đường dẫn không dấu # (luyen-tap/index.html, admin/, 404.html...) và thẻ chia sẻ của index.html
node scripts/trang-tinh.js
# Màn mở đầu có sẵn trong index.html: chụp lại từ app vừa dựng, khác bản cũ thì ghi lại trang (không có Playwright thì giữ bản đã lưu)
[ "$(node scripts/man-dau.js)" = "đổi" ] && node scripts/trang-goi.js $V && node scripts/trang-tinh.js || true
rm dist/goi.json
echo "build $V: $(wc -c < dist/hv-$V.js) B js học viên (+ $(cat dist/hoc-$V.js dist/sau-$V.js dist/de-$V.js dist/react-$V.js dist/man-$V.js dist/bai-*-$V.js | wc -c) B tải sau), $(wc -c < dist/app-$V.js) B js admin, $(wc -c < dist/app-$V.css) B css"
# Đưa ngay file đóng gói mới vào git (16/12/2026: một lần đẩy chỉ commit các trang HTML mà quên dist/,
# trang thật trỏ tới file không có trên GitHub, admin hiện "Trang quản trị chưa mở được").
# smoke-test.js kiểm lại: mọi file trang HTML trỏ tới phải nằm trong git.
if git rev-parse --is-inside-work-tree >/dev/null 2>&1; then
  git add -A dist/ 2>/dev/null; git add dist/app-$V.js dist/app-$V.css index.html admin.html mentor.html dev.html version.json 404.html huong-dan/index.html $(node -p "require('./dist/trang-tinh.json').join(' ')") src/man-dau.html src/js/app.js src/js/react-nen.js src/js/man-react.js src/js/man-sau.js src/admin/man-qt.js 2>/dev/null || true
fi
