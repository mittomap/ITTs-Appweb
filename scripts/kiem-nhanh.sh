#!/usr/bin/env bash
# Chạy trọn bộ kiểm như smoke-test.js nhưng song song (3 việc một lúc), nhanh hơn khoảng 2 lần. Nhật ký từng bài: /tmp/kiem/<tên>.log
# Cần máy chủ ở cổng 8765. Không gồm mentor-e2e.js: bài này đo giờ thật, đổi phần Mentor thì chạy riêng sau khi bộ này xong.
cd "$(dirname "$0")/.."; mkdir -p /tmp/kiem; rm -f /tmp/kiem/*.log
node scripts/khung.js --neu-cu || exit 1 # trang html không nằm trong git
export SMOKE_CHINH=1
# Trình duyệt có lúc đứng im giữa bài: quá 20 phút thì cắt, tính là hỏng để chạy lại, không treo cả lượt (bài dài nhất khoảng 9 phút). Máy Mac không có sẵn lệnh timeout thì chạy không hạn
command -v timeout >/dev/null && export HAN='timeout -k 10 20m' || export HAN=
# Danh sách bài con lấy thẳng từ smoke-test.js, thêm bài ở đó là ở đây tự có
L="smoke-test.js $(grep -o "'[a-z/-]*-test\.js'" scripts/smoke-test.js | tr -d "'" | sort -u | grep -v '^smoke-test') ../test/tich-hop/bam-het.cjs ../test/tich-hop/sua-truc-tiep.cjs ../test/tich-hop/don-hang.cjs"
printf '%s\n' $L | xargs -P ${SONG:-3} -I{} sh -c 'n=$(echo {} | tr / -); $HAN node scripts/{} > /tmp/kiem/$n.log 2>&1 && echo "đạt  {}" || echo "LỖI  {}  (/tmp/kiem/$n.log)"' | tee /tmp/kiem/tong.txt
H=$(sed -n 's/^LỖI  \([^ ]*\) .*/\1/p' /tmp/kiem/tong.txt); [ -z "$H" ] && exit 0
[ "${LAI:-}" = 1 ] || exit 1
# LAI=1 (CI dùng): bài hỏng chạy lại một mình, một lần; vẫn hỏng mới tính là lỗi và in nhật ký
kq=0; qua=
for t in $H; do
  n=$(echo "$t" | tr / -)
  if $HAN node "scripts/$t" > "/tmp/kiem/$n.lai.log" 2>&1; then echo "đạt lần 2  $t"; qua="$qua $t"
  else echo "FAIL $t (hỏng cả hai lần)"; grep -E 'FAIL|LỖI|✗' "/tmp/kiem/$n.lai.log" | head -20; tail -15 "/tmp/kiem/$n.lai.log"; kq=1; fi
done
[ -n "$qua" ] && echo "::warning::Lần 1 hỏng, chạy lại thì đạt:$qua"
exit $kq
