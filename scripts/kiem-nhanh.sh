#!/usr/bin/env bash
# Chạy trọn bộ kiểm như smoke-test.js nhưng song song (3 việc một lúc), nhanh hơn khoảng 2 lần. Nhật ký từng bài: /tmp/kiem/<tên>.log
# Cần máy chủ ở cổng 8765. Không gồm mentor-e2e.js: bài này đo giờ thật, đổi phần Mentor thì chạy riêng sau khi bộ này xong.
cd "$(dirname "$0")/.."; mkdir -p /tmp/kiem; rm -f /tmp/kiem/*.log
export SMOKE_CHINH=1
# Danh sách bài con lấy thẳng từ smoke-test.js, thêm bài ở đó là ở đây tự có
L="smoke-test.js $(grep -o "'[a-z/-]*-test\.js'" scripts/smoke-test.js | tr -d "'" | sort -u | grep -v '^smoke-test')"
printf '%s\n' $L | xargs -P 3 -I{} sh -c 'n=$(echo {} | tr / -); node scripts/{} > /tmp/kiem/$n.log 2>&1 && echo "đạt  {}" || echo "LỖI  {}  (/tmp/kiem/$n.log)"' | tee /tmp/kiem/tong.txt
! grep -q '^LỖI' /tmp/kiem/tong.txt
