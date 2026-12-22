#!/usr/bin/env bash
# Đăng nhập OLMS, ghi mã đăng nhập vào file NGOÀI repo. OLMS_USER=... OLMS_PASS=... scripts/olms/dang-nhap.sh <file>
# Mật khẩu đi qua stdin, không nằm trong dòng lệnh; không in câu trả lời của máy chủ (có mã đăng nhập). Mã thoát 3 = sai tài khoản, 4 = máy chủ không trả lời.
set -euo pipefail
CK=${1:?thiếu file cookie}; GOI="$(dirname "$0")/goi.sh"
: "${OLMS_USER:?thiếu OLMS_USER}" "${OLMS_PASS:?thiếu OLMS_PASS}"
: > "$CK"; chmod 600 "$CK"
node -e 'process.stdout.write(JSON.stringify({username:process.env.OLMS_USER.trim(),password:process.env.OLMS_PASS}))' \
  | { "$GOI" dang-nhap || true; } \
  | node -e 'let j={};try{j=JSON.parse(require("fs").readFileSync(0,"utf8"))}catch(e){console.error("OLMS không trả lời đúng dạng (máy chủ bận hoặc chặn).");process.exit(4)}
      if(!j.token){console.error("OLMS không nhận tài khoản: kiểm lại OLMS_USER, OLMS_PASS.");process.exit(3)}
      if(!/^[A-Za-z0-9._-]+$/.test(j.token)){console.error("Mã đăng nhập OLMS trả về có dạng lạ.");process.exit(4)}
      require("fs").writeFileSync(process.argv[1],j.token+"\n")' "$CK"
echo "Đăng nhập OLMS được."
