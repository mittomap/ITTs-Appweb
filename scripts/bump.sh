#!/bin/sh
# Đổi số phiên bản: chống cache cho mọi file và ghi version.json để app nhắc người dùng tải lại.
cd "$(dirname "$0")/.." || exit 1
V=$(date +%s)
sed -i -E "s/\?v=[0-9]+/?v=$V/g" index.html src/js/app.js
printf '{"v":"%s"}\n' "$V" > version.json
echo "version $V"
