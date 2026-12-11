#!/bin/sh
# Làm lại video giới thiệu app bằng một lệnh (xem README.md cùng thư mục).
#   ./scripts/demo-video/make.sh [file ra .mp4]      mặc định: demo-video/gioi-thieu-app.mp4 ở gốc repo
# Cần: Node + Playwright (Chromium), Python 3 + numpy + Pillow, ffmpeg.
# Quay đúng bản đang có trong repo (index.html, admin.html đã build). Sửa src/ thì chạy scripts/build.sh trước.
set -e
cd "$(dirname "$0")/../.."
ROOT=$(pwd)
OUT=${1:-"$ROOT/demo-video/gioi-thieu-app.mp4"}
WORK=${WORK:-/tmp/itts-demo-video}
PORT=${PORT:-8765}
mkdir -p "$(dirname "$OUT")"
python3 -m http.server "$PORT" >/dev/null 2>&1 &
SRV=$!
trap 'kill $SRV 2>/dev/null || true' EXIT
sleep 1
node scripts/demo-video/record.js "$WORK" "http://localhost:$PORT/"
DUR=$(python3 -c "import json;e=json.load(open('$WORK/timeline.json'))['events'];t={x['type']:x['t'] for x in e};print(t['end']-t['start'])")
python3 scripts/demo-video/music.py "$WORK/music.wav" "$DUR"
python3 scripts/demo-video/render.py "$WORK" "$WORK/music.wav" "$OUT"
