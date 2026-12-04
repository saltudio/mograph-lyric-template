#!/usr/bin/env bash
# Gabung video (tanpa audio) + audio dengan fade in/out yang sama dengan gambar.
# Pakai: tools/mux.sh out/video-noaudio.mp4 lagu.wav 1.0 3.0 out/final.mp4
set -e
V=$1; A=$2; FI=${3:-1.0}; FO=${4:-3.0}; OUT=$5
D=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$V")
ST=$(python3 -c "print(max(0,$D-$FO))")
ffmpeg -y -i "$V" -i "$A" -filter_complex "[1:a]atrim=0:$D,afade=t=in:d=$FI:curve=qsin,afade=t=out:st=$ST:d=$FO:curve=qsin[a]" \
  -map 0:v -map "[a]" -c:v copy -c:a aac -b:a 320k -movflags +faststart -shortest "$OUT"
# share copy kecil (< 90 MB) untuk dikirim/diunggah
ffmpeg -y -i "$OUT" -c:v libx264 -crf 20 -preset slow -pix_fmt yuv420p -c:a copy -movflags +faststart "${OUT%.mp4}-share.mp4"
