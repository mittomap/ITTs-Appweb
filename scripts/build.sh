#!/bin/sh
# Đóng gói để tải nhanh: gộp toàn bộ JS theo thứ tự trong src/thu-tu-ma.json thành 1 file nén, nén CSS,
# rồi dựng các trang html của bản tĩnh (không vào git, xem scripts/khung.js). Sửa code ở src/, sau đó chạy:
#   ./scripts/build.sh            (cần Node; esbuild được tải tự động qua npx)
# Mỗi lần build đổi số phiên bản: tên file đóng gói mang số phiên bản (dist/app-<V>.js, dist/app-<V>.css) nên trình duyệt
# và máy chủ không thể dùng lại bản cũ trong bộ nhớ đệm (thêm ?v= là chưa đủ: có nơi lưu đệm bỏ qua phần ?v=).
# Ghi version.json: gói tải lỗi thì app so số này để biết file cũ đã bị thay (sessionsload.js).
set -e
cd "$(dirname "$0")/.."
# Gộp main còn sót dấu xung đột thì dừng, không đóng gói (23/12/2026: từng đẩy nhầm bản như vậy, app trắng trang vài phút)
if X=$(grep -rlE '^(<<<<<<<|>>>>>>>) ' src docs scripts); then echo "Còn dấu xung đột chưa gỡ:"; echo "$X"; exit 1; fi
# Bản dựng cũ trong dist/ bị dính dấu xung đột (trang cũ còn đệm sẽ trắng): lấy lại bản lành từ lịch sử git, không có thì xóa
for f in $(grep -rlE '^(<<<<<<<|>>>>>>>)' dist 2>/dev/null); do
  ok=''; for c in $(git log --all -m --format=%h -- "$f" | head -20); do git show "$c:$f" > /tmp/ban-lanh 2>/dev/null || continue; [ -s /tmp/ban-lanh ] || continue; grep -qE '^(<<<<<<<|>>>>>>>)' /tmp/ban-lanh && continue; cp /tmp/ban-lanh "$f"; ok=1; break; done
  [ -n "$ok" ] || rm -f "$f"; echo "Lấy lại bản lành: $f"
done
V=$(date +%s)
ESB=${ESBUILD:-"npx --yes esbuild@0.28.2"}
node next/scripts/goi-icon.mjs # bộ icon nét chung (src/icon-bang.json): src/js/icon-net.js
node next/scripts/goi-man.mjs # màn viết bằng React (next/man) gói thành src/js/man-react.js, man-sau.js
node next/scripts/goi-css.mjs # lớp Tailwind có dùng trong mã giao diện: src/css/tien-ich.css, src/admin/tien-ich-qt.css (docs/17-tailwind.md)
node scripts/kiem-the-script.js # gộp main làm rơi thẻ <script> thì thêm lại (quản trị) hoặc dừng (app)
node scripts/khung.js $V # dev.html, admin.html
sed -i -E "s/\?v=[0-9]+/?v=$V/g" src/js/app.js
# Giữ lại 2 bản đóng gói (30/12/2026, trước là 5 rồi 3: trang gần chạm 1 GB) gần nhất ĐÃ ĐẨY LÊN (origin/main) cạnh bản vừa dựng: trang HTML cũ còn trong bộ nhớ đệm của trình duyệt
# (GitHub Pages cho đệm 10 phút; gói nào lỗi vì đã xóa thì trang tự tải lại) vẫn tìm thấy đúng file
# nó trỏ tới, không bị trang trắng. Còn lại thì xóa: bản dựng thử trên máy chưa ai mở, gói hv/hoc/sau/de/bai/css mồ côi.
# Không giữ theo giờ nữa: mỗi bản khoảng 75 MB, ảnh và file nghe OLMS (assets/olms/) khoảng 0,5 GB, GitHub Pages giới hạn 1 GB cho cả trang.
rm -f dist/app.js dist/app.css
cac_ban() { sed -nE 's#^(.*/)?hv-([0-9]+)\.js$#\2#p' | sort -n | tail -n "$1" | tr '\n' ' '; }
KEEP_LAST=$(git ls-tree --name-only origin/main dist/ 2>/dev/null | cac_ban 2 || true)
[ -n "$KEEP_LAST" ] || KEEP_LAST=$(ls dist/hv-*.js 2>/dev/null | cac_ban 2 || true)
rm -f dist/app-*.js # gói trang quản trị (42 MB một bản) chỉ admin.html dùng, nạp trọn lúc mở trang: không giữ bản cũ, trang quản trị mở từ trước vẫn chạy (30/12/2026)
for f in dist/app-*.js dist/app-*.css dist/hv-*.js dist/hoc-*.js dist/sau-*.js dist/de-*.js dist/react-*.js dist/man-*.js dist/kho*-*.js dist/admin-*.js dist/bai-*.js; do
  [ -e "$f" ] || continue
  n=$(basename "$f"); n=${n%%.*}; n=${n##*-} # số phiên bản đứng cuối tên file
  case "$n" in *[!0-9]*|'') continue;; esac
  case " $KEEP_LAST " in *" $n "*) continue;; esac
  rm -f "$f"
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
{ printf 'window.ITTS_GOI = %s;\n' "$GOI"; cat "$GOI_TMP/hv.src.js"; } > "$GOI_TMP/hv2" && mv "$GOI_TMP/hv2" "$GOI_TMP/hv.src.js"
for f in "$GOI_TMP"/*.src.js; do
  n=$(basename "$f" .src.js); DUP=error; [ "$n" = admin ] && DUP=silent # admin.js có vài nhãn ghi hai lần, vô hại
  $ESB "$f" --minify --target=es2019 --legal-comments=none --log-override:duplicate-object-key=$DUP --log-level=warning --outfile=dist/$n-$V.js
done
rm -rf "$GOI_TMP"
cat src/css/app.css src/css/tien-ich.css > dist/app.src.css
$ESB dist/app.src.css --minify --log-level=warning --outfile=dist/app-$V.css
rm dist/app.src.js dist/app.src.css
printf '{"v":"%s"}\n' "$V" > version.json
node scripts/trang-goi.js $V
# Trang tĩnh cho đường dẫn không dấu # (luyen-tap/index.html, admin/, 404.html...) và thẻ chia sẻ của index.html
node scripts/trang-tinh.js
# Sơ đồ trang cho người tra (docs/so-do-trang.md); thiếu dòng thì chỉ nhắc, so-do-test.js mới báo lỗi
node scripts/so-do-trang.js || true
# Màn mở đầu có sẵn trong index.html: chụp lại từ app vừa dựng, khác bản cũ thì ghi lại trang (không có Playwright thì giữ bản đã lưu)
[ "$(node scripts/man-dau.js)" = "đổi" ] && node scripts/trang-goi.js $V && node scripts/trang-tinh.js || true
echo "build $V: $(wc -c < dist/hv-$V.js) B js học viên (+ $(cat dist/hoc-$V.js dist/sau-$V.js dist/de-$V.js dist/react-$V.js dist/man-$V.js dist/bai-*-$V.js | wc -c) B tải sau), $(wc -c < dist/app-$V.js) B js admin, $(wc -c < dist/app-$V.css) B css"
# Đưa ngay file đóng gói mới vào git (16/12/2026: một lần đẩy chỉ commit các trang HTML mà quên dist/,
# trang thật trỏ tới file không có trên GitHub, admin hiện "Trang quản trị chưa mở được").
# smoke-test.js kiểm lại: mọi file trang HTML trỏ tới phải nằm trong git.
if git rev-parse --is-inside-work-tree >/dev/null 2>&1; then
  # Trang html không vào main (scripts/khung.js); gộp nhánh cũ mà html quay lại git thì gỡ ra, file trên máy còn nguyên
  git ls-files -ci --exclude-standard -- '*.html' | xargs -r git rm -q --cached --
  git add -A dist/ 2>/dev/null; git add dist/app-$V.js dist/app-$V.css version.json src/man-dau.json src/thu-tu-ma.json src/js/app.js src/js/react-nen.js src/js/man-react.js src/js/man-sau.js src/admin/man-qt.js src/css/tien-ich.css src/admin/tien-ich-qt.css 2>/dev/null || true
fi
