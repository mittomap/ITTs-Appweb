#!/usr/bin/env bash
# Chạy trọn bộ kiểm như smoke-test.js nhưng song song (3 việc một lúc), nhanh hơn khoảng 2 lần. Nhật ký từng bài: /tmp/kiem/<tên>.log
# Cần máy chủ ở cổng 8765. Không gồm mentor-e2e.js: bài này đo giờ thật, đổi phần Mentor thì chạy riêng sau khi bộ này xong.
cd "$(dirname "$0")/.."; mkdir -p /tmp/kiem; rm -f /tmp/kiem/*.log
node scripts/khung.js --neu-cu || exit 1 # trang html không nằm trong git
export SMOKE_CHINH=1
# Trình duyệt có lúc đứng im giữa bài: quá 35 phút thì cắt, tính là hỏng để chạy lại, không treo cả lượt (trên máy GitHub smoke-test, mot-cau-test chạy một mình đã mất 15 phút, chạy chung thì hơn 20: hạn 20 phút từng cắt oan, 30/12/2026). Máy Mac không có sẵn lệnh timeout thì chạy không hạn
command -v timeout >/dev/null && export HAN='timeout -k 10 35m' || export HAN=
# Danh sách bài con lấy thẳng từ smoke-test.js, thêm bài ở đó là ở đây tự có
L="smoke-test.js $(grep -o "'[a-z/-]*-test\.js'" scripts/smoke-test.js | tr -d "'" | sort -u | grep -v '^smoke-test') ../test/tich-hop/bam-het.cjs ../test/tich-hop/sua-truc-tiep.cjs ../test/tich-hop/don-hang.cjs"
# PHAN=2/4 (CI dùng): chỉ chạy phần 2 trong 4 phần. Bài dài đứng đầu để chia đều; bốn phần cộng lại luôn đủ mọi bài
NANG="smoke-test.js mot-cau-test.js ../test/tich-hop/bam-het.cjs nhom-viec-test.js noi-gia-test.js bam-test.js bo-cuc-test.js ngat-dong-test.js link-test.js"
if [ -n "${PHAN:-}" ]; then
  L=$({ for t in $NANG; do case " $(echo $L) " in *" $t "*) echo "$t";; esac; done; for t in $L; do case " $NANG " in *" $t "*) ;; *) echo "$t";; esac; done; } | awk -v i="${PHAN%/*}" -v n="${PHAN#*/}" 'NR % n == i % n')
  [ -n "$L" ] || { echo "PHAN=$PHAN không có bài nào"; exit 1; }
fi
[ "${LIET:-}" = 1 ] && { printf '%s\n' $L; exit 0; } # LIET=1: chỉ in danh sách bài
printf '%s\n' $L | xargs -P ${SONG:-3} -I{} sh -c 'n=$(echo {} | tr / -); s=$(date +%s); $HAN node scripts/{} > /tmp/kiem/$n.log 2>&1 && echo "đạt  {}  $(( $(date +%s) - s ))s" || echo "LỖI  {}  (/tmp/kiem/$n.log)"' | tee /tmp/kiem/tong.txt
H=$(sed -n 's/^LỖI  \([^ ]*\) .*/\1/p' /tmp/kiem/tong.txt); [ -z "$H" ] && exit 0
[ "${LAI:-}" = 1 ] || exit 1
# LAI=1 (CI dùng): bài hỏng chạy lại một mình, một lần; vẫn hỏng mới tính là lỗi và in nhật ký
kq=0; qua=
for t in $H; do
  n=$(echo "$t" | tr / -)
  echo "Lần 1 hỏng: $t"; grep -E 'FAIL|LỖI|✗|Error' "/tmp/kiem/$n.log" | head -5 | cut -c1-300 # không có dòng nào: bài bị cắt vì quá hạn
  if $HAN node "scripts/$t" > "/tmp/kiem/$n.lai.log" 2>&1; then echo "đạt lần 2  $t"; qua="$qua $t"
  else echo "FAIL $t (hỏng cả hai lần)"; grep -A3 -E 'FAIL|LỖI|✗' "/tmp/kiem/$n.lai.log" | head -40; tail -15 "/tmp/kiem/$n.lai.log"; kq=1; fi
done
[ -n "$qua" ] && echo "::warning::Lần 1 hỏng, chạy lại thì đạt:$qua"
exit $kq
