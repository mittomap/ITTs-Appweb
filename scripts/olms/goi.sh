#!/usr/bin/env bash
# CỬA DUY NHẤT gọi tới OLMS. Chỉ có đăng nhập và ĐỌC (GET) các mục bài học ở danh sách bên dưới. Không có đường ghi, sửa, xóa; không đọc được học viên, đơn hàng, quản trị viên.
# Script khác trong thư mục này không được tự gọi mạng (cap-nhat-test.js kiểm, smoke-test chặn đẩy nếu vi phạm).
#   goi.sh dang-nhap                              nhận JSON tài khoản qua stdin, in câu trả lời
#   goi.sh doc <mục> <file lưu, - = in ra> [tham số=giá trị ...]
#   goi.sh tep <tên tệp> <file lưu>             tải một ảnh, file nghe công khai, không gửi mã đăng nhập (tep.js)
#   goi.sh thu                                    máy chủ có trả lời không
# Mã thoát 9 = bị chặn vì ngoài phạm vi chỉ đọc.
set -euo pipefail
B=https://olms.ieltsthetutors.edu.vn
# -q: bỏ qua ~/.curlrc; không theo chuyển hướng; chỉ https
C=(curl -q -g -sS --proto '=https' --retry 3)
chan() { echo "Chặn: $1. Công cụ chỉ được đọc bài học trên OLMS." >&2; exit 9; }
case "${1:-}" in
  dang-nhap)
    [ $# = 1 ] || chan "đăng nhập không nhận thêm tham số"
    exec "${C[@]}" -m 60 -H 'Content-Type: application/json' --data-binary @- "$B/api/users/login" ;;
  doc)
    MUC=${2:-}; OUT=${3:-}; shift 3 || chan "thiếu tham số"
    case "$MUC" in online_lectures|online_lessons|vstep_tests|aptis_tests|vstep_periodic_tests|aptis_periodic_tests|media|vocabulary|words|dictations) ;; *) chan "mục \"$MUC\" không nằm trong danh sách được đọc" ;; esac
    case "$OUT" in ''|-?*) chan "file lưu không hợp lệ" ;; esac
    Q=(); for t in "$@"; do
      # depth tối đa 1: sâu hơn thì OLMS có thể kèm hồ sơ người dùng liên kết
      if [[ "$t" =~ ^(limit|page)=[0-9]{1,5}$ || "$t" =~ ^depth=[01]$ || "$t" = sort=createdAt || "$t" = 'select[updatedAt]=true' ]] || [[ "$MUC" = media && "$t" =~ ^where\[id\]\[in\]=[A-Za-z0-9,-]+$ ]]; then :; else chan "tham số \"${t%%=*}\""; fi
      Q+=(--data-urlencode "$t"); done
    # --get: tham số nằm trên địa chỉ, lệnh luôn là GET
    # file mã đăng nhập chỉ được chứa đúng một mã, nên không chèn được lệnh nào vào curl; mã đi qua ống, không hiện trong danh sách tiến trình
    MA=$(cat "${OLMS_COOKIE_CFG:?thiếu OLMS_COOKIE_CFG}"); [[ "$MA" =~ ^[A-Za-z0-9._-]+$ ]] || chan "file mã đăng nhập có nội dung lạ"
    exec "${C[@]}" -f -m 90 --get --request GET -H @<(printf 'Cookie: payload-token=%s\n' "$MA") -o "$OUT" "${Q[@]}" "$B/api/$MUC" ;;
  tep)
    [ $# = 3 ] || chan "tải tệp cần tên và chỗ lưu"
    [[ "$2" != *[/?#\\]* && "$2" != *..* && ! "$2" =~ %(2[FfEe]|5[Cc]|3[Ff]) && -n "$2" ]] || chan "tên tệp không hợp lệ"
    case "$3" in ''|-*) chan "file lưu không hợp lệ" ;; esac
    exec "${C[@]}" -f -m 180 --request GET -o "$3" "$B/api/media/file/$2" ;;
  thu) # chỉ hỏi máy chủ có trả lời không, không đăng nhập; in mã trả lời
    exec "${C[@]}" -m 30 --get --request GET -o /dev/null -w '%{http_code}' "$B/api/online_lessons" ;;
  *) chan "lệnh \"${1:-}\"" ;;
esac
