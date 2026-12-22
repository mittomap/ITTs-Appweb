#!/usr/bin/env bash
# Video người thật dài cho Demo 1, phần 2: ghép 3 tập Everyday Grammar của VOA Learning English, bỏ hình hiệu đầu cuối.
# VOA ghi rõ chữ, tiếng, ảnh, video của Learning English thuộc miền công cộng, được dùng lại (kể cả thương mại), ghi nguồn learningenglish.voanews.com.
# Tải bản 360p ở nút Direct link của từng trang rồi chạy: bash scripts/toeic-mau/dai-voa.sh 4974881.mp4 5057110.mp4 6415737.mp4
#   https://learningenglish.voanews.com/a/4974881.html (Adverbs), /a/5057110.html (Really), /a/6415737.html (Determiners and Adjectives)
# Mốc trong video ghép: tập 1 từ 0, tập 2 từ 108.4, tập 3 từ 211.9, hết ở 319.4 giây.
set -euo pipefail
out="$(cd "$(dirname "$0")/../.." && pwd)/assets/toeic/mau-video-dai.mp4"
n='fps=25,scale=640:360,setsar=1,setpts=PTS-STARTPTS'; a='aresample=44100,aformat=channel_layouts=mono,loudnorm=I=-18:TP=-2,aresample=44100,asetpts=PTS-STARTPTS'
ffmpeg -y -loglevel error -ss 5.5 -t 108.4 -i "$1" -ss 5.5 -t 103.5 -i "$2" -ss 7.6 -t 107.5 -i "$3" \
  -filter_complex "[0:v]$n[v0];[0:a]$a[a0];[1:v]$n[v1];[1:a]$a[a1];[2:v]$n[v2];[2:a]$a[a2];[v0][a0][v1][a1][v2][a2]concat=n=3:v=1:a=1[v][x]" \
  -map '[v]' -map '[x]' -c:v libx264 -preset slow -crf 27 -g 25 -c:a aac -b:a 64k -movflags +faststart "$out"
