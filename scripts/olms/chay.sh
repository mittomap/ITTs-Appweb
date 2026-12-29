#!/usr/bin/env bash
# Một lượt cập nhật nội dung từ OLMS, chạy bằng GitHub Actions (.github/workflows/olms.yml) hoặc tay trên máy có repo.
#   OLMS_USER=... OLMS_PASS=... scripts/olms/chay.sh          XEM=1: chỉ xem kết quả, không ghi, không đẩy.  LAI=1: tải lại dù OLMS không báo đổi.
# OLMS chỉ đọc. Dữ liệu thô nằm ở thư mục tạm, xóa khi xong. Chỉ đẩy khi build và mọi bài kiểm đều đạt.
set -euo pipefail
# Cả lượt nằm trong một hàm: giữa chừng git đổi file này sang bản mới thì bash vẫn chạy đúng bản đã đọc
chinh() {
cd "$(dirname "$0")/../.."
# Chạy tay trên máy: đang sửa dở thì dừng, kẻo việc dở đi theo lên app
[ -n "${GITHUB_ACTIONS:-}${XEM:-}" ] || [ -z "$(git status --porcelain)" ] || { echo "Repo đang có sửa dở, cất hoặc commit trước rồi chạy lại."; exit 1; }
TMP=$(mktemp -d); SRV=""; trap 'rm -rf "$TMP"; [ -n "$SRV" ] && kill "$SRV" 2>/dev/null || true' EXIT
SUM=${GITHUB_STEP_SUMMARY:-/dev/null}; LOG=docs/olms-nhat-ky.md; NGAY=$(TZ=Asia/Ho_Chi_Minh date '+%d/%m/%Y %H:%M'); PAGES=claude/project-thread-hwxu91
bao() { echo "$*"; echo "$*" >> "$SUM"; }
echo "## Cập nhật nội dung từ OLMS · $NGAY (giờ VN)" >> "$SUM"
hong() { bao "**Không đẩy gì lên app.** $1"; exit 1; }

export OLMS_COOKIE_CFG="$TMP/ck"
scripts/olms/dang-nhap.sh "$TMP/ck" || hong "Không đăng nhập được OLMS: kiểm lại hai ô bí mật OLMS_USER, OLMS_PASS, hoặc máy chủ OLMS đang bận."
unset OLMS_USER OLMS_PASS # đăng nhập xong thì các bước sau (build, trình duyệt) không cần thấy tài khoản
OLMS_IDX=$(scripts/olms/kiem-moi.sh) || hong "Không đọc được danh sách bài trên OLMS: tài khoản chưa được mở khóa nào, hoặc máy chủ bận."
export OLMS_IDX
if [ -z "${LAI:-}" ] && [ "$OLMS_IDX" = "$(node -p 'require("./scripts/olms/moc.json").idx||""')" ]; then bao "OLMS không có gì mới so với lần trước, app giữ nguyên."; exit 0; fi

for i in 1 2 3; do LAI= scripts/olms/tai-ve.sh "$TMP/olms" && break; [ "$i" = 3 ] && hong "Tải nội dung OLMS bị lỗi giữa chừng, lần chạy sau sẽ thử lại."; sleep 20; done
for i in 1 2 3; do LAI= scripts/olms/tai-kho.sh "$TMP/olms" && break; [ "$i" = 3 ] && hong "Tải từ vựng, bài chép chính tả từ OLMS bị lỗi giữa chừng, lần chạy sau sẽ thử lại."; sleep 20; done
# Đề thi thử, Luyện tập (docs/06): tài khoản không xem được kho đề hay tải lỗi thì giữ đề cũ, bài học vẫn cập nhật
DE=""; for i in 1 2; do LAI= scripts/olms/tai-de.sh "$TMP/olms" && DE=1 && break; sleep 20; done; [ -n "$DE" ] || bao "Chưa tải được kho đề từ OLMS, app giữ đề cũ."
lay_de() { : > "$TMP/de.log"; : > "$TMP/bao-de.md"; [ -n "$DE" ] || return 0; node scripts/olms/de.js "$TMP/olms" --bao "$TMP/bao-de.md" "$@" > "$TMP/de.log" 2>&1 || true; grep -v '^SO_DOI' "$TMP/de.log" | tail -20; }
node scripts/olms/chuyen.js "$TMP/olms" --xuat "$TMP/gen.json" > "$TMP/chuyen.log" || { tail -5 "$TMP/chuyen.log"; hong "Chuyển nội dung OLMS sang dạng của app bị lỗi."; }
# Mã nguồn không còn giữ bài thì bài nằm trong PostgreSQL: lấy ra file, gộp, kiểm, rồi ghi lại vào database. Mục đã sửa trong admin thì giữ nguyên
KHO=""; git fetch -q origin main; git cat-file -e origin/main:src/js/data/sessions-vstep-b1ft.js 2>/dev/null || KHO=1
lay_bai() { [ -z "$KHO" ] || LAI_BAI=1 scripts/lay-bai.sh || hong "Không lấy được bài từ database (kiểm ô bí mật URL_DATABASE)."; }
if [ -n "${XEM:-}" ]; then lay_bai; node scripts/olms/cap-nhat.js "$TMP/gen.json" --bao "$TMP/bao.md"; node scripts/olms/kho.js "$TMP/olms" --bao "$TMP/bao-kho.md"; lay_de --xem; cat "$TMP/bao.md" "$TMP/bao-kho.md" "$TMP/bao-de.md" >> "$SUM"; bao "Lượt xem thử, chưa ghi gì."; exit 0; fi

git config user.name >/dev/null || { git config user.name itts-olms; git config user.email itts-olms@users.noreply.github.com; }
# Gộp trên main mới nhất → build → kiểm; lúc đẩy mà main vừa có bản khác thì làm lại từ bản đó
for lan in 1 2 3; do
  git fetch -q origin main && git checkout -q -B olms-tu-dong origin/main
  lay_bai
  node scripts/olms/cap-nhat.js "$TMP/gen.json" --ghi --bao "$TMP/bao.md" | tee "$TMP/cn.log" || hong "$(sed -n "s/^DUNG=//p" "$TMP/cn.log" | grep . || echo "Gộp nội dung bị lỗi.")"
  # Bộ sưu tập từ vựng, Nghe chép chính tả: thay cả kho theo OLMS (bản sửa trong admin nằm ở bản xuất bản, không bị đè)
  node scripts/olms/kho.js "$TMP/olms" --ghi --bao "$TMP/bao-kho.md" | tee "$TMP/kho.log" || hong "$(sed -n "s/^DUNG=//p" "$TMP/kho.log" | grep . || echo "Ghi từ vựng, bài chép chính tả bị lỗi.")"
  lay_de
  cat "$TMP/bao-kho.md" "$TMP/bao-de.md" >> "$TMP/bao.md"
  # Ảnh, file nghe mới: tải về, nén, dùng bản trong app. Tệp nào chưa tải được thì bài tạm dùng địa chỉ OLMS, lượt sau thử lại
  node scripts/olms/tep.js "$TMP/olms" | tee "$TMP/tep.log" || hong "Nén ảnh, file nghe bị lỗi."
  # GitHub Pages tối đa 1 GB: gần ngưỡng thì dừng, không đẩy, báo ở lượt chạy
  node scripts/dung-luong.js > "$TMP/dl.log" || { cat "$TMP/dl.log"; hong "$(tail -1 "$TMP/dl.log")"; }
  bao "$(tr '\n' ' ' < "$TMP/dl.log")"
  GM=$(sed -n 's/^GIU_MOI=//p' "$TMP/cn.log"); DOI=$(($(sed -n 's/^SO_DOI=//p' "$TMP/cn.log") + $(sed -n 's/^SO_DOI=//p' "$TMP/kho.log") + $(sed -n 's/^SO_DOI=//p' "$TMP/tep.log") + $(sed -n 's/^SO_DOI=//p' "$TMP/de.log" | grep . || echo 0)))
  # nhật ký chỉ ghi lượt có thay đổi, hoặc danh sách đang giữ khác lần trước
  if [ "$DOI$GM" != 00 ]; then
  { echo "## $NGAY"; cat "$TMP/bao.md"; } > "$TMP/muc.md"
  node -e 'const fs=require("fs"),[f,m]=process.argv.slice(1),s=fs.readFileSync(f,"utf8"),i=s.indexOf("\n## "),h=i<0?s.trimEnd()+"\n":s.slice(0,i+1),L=(i<0?"":s.slice(i+1)).split(/\n(?=## )/).filter(Boolean);
    fs.writeFileSync(f,h.trimEnd()+"\n\n"+[fs.readFileSync(m,"utf8").trim()+"\n"].concat(L.map((x)=>x.trim()+"\n")).slice(0,30).join("\n"))' "$LOG" "$TMP/muc.md"
  fi
  if [ "$DOI" != 0 ]; then
    node scripts/check-sessions.js > "$TMP/kt.log" || { grep -v "^  !" "$TMP/kt.log" | tail -30 | tee -a "$SUM"; hong "Nội dung mới không qua bài kiểm buổi học (danh sách ở trên)."; }
    ./scripts/build.sh > "$TMP/build.log" 2>&1 || { tail -15 "$TMP/build.log"; hong "Build lỗi."; }
    git add src assets/olms dist *.html version.json huong-dan
    if [ -z "$SRV" ]; then python3 scripts/may-chu.py >/dev/null 2>&1 & SRV=$!; sleep 1; fi
    # chạy song song (~30 phút): kiểm tuần tự mất 45 phút, main có bản mới giữa chừng phải làm lại là quá giờ
    LAI=1 ./scripts/kiem-nhanh.sh > "$TMP/smoke.log" 2>&1 || { grep -E "FAIL|LỖI" "$TMP/smoke.log" | head -20 | tee -a "$SUM"; hong "Kiểm tự động không đạt (danh sách ở trên)."; }
  fi
  # Ghi vào database trước khi đẩy mốc: ghi lại lần nữa cũng không sao, còn đẩy mốc mà chưa ghi thì lần sau tưởng đã có
  if [ -n "$KHO" ] && [ "$DOI" != 0 ]; then (cd next && npm run -s bai -- nap --sau-lay) || hong "Không ghi được bài mới vào database."; fi
  git add src docs assets/olms scripts/olms/moc.json scripts/olms/tep.json
  git diff --cached --quiet && { bao "Không có gì mới."; exit 0; }
  git commit -q -m "[app] Tự cập nhật nội dung từ OLMS: $DOI chỗ"
  if git push -q origin HEAD:main; then
    [ "$DOI" = 0 ] || [ -n "$KHO" ] || git push -q origin "HEAD:$PAGES" || bao "Đã lên main nhưng chưa đưa được sang nhánh GitHub Pages; lần đẩy main kế tiếp (người hoặc công cụ) sẽ đưa."
    cat "$TMP/bao.md" >> "$SUM"; [ "$DOI" = 0 ] || bao "Đã qua kiểm tự động và đưa lên app."
    exit 0
  fi
  echo "main vừa có bản mới, làm lại trên bản đó."
done
hong "main liên tục có bản mới, chưa đẩy được. Lần chạy sau sẽ làm lại."
}
chinh; exit
