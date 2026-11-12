#!/usr/bin/env bash
# Cut short, muted, web-ready loops from a source video.
# Usage: scripts/cut-clips.sh <input.mp4> <name> <start1> [start2 ...]
#   e.g. scripts/cut-clips.sh ~/Downloads/office.mp4 gcc-office 00:00:12 00:01:05
# Each start makes one 10 second clip: public/media/company/<name>-<n>.mp4 plus a .jpg poster.
set -euo pipefail
IN="$1"; NAME="$2"; shift 2
OUT="public/media/company"; mkdir -p "$OUT"
n=1
for START in "$@"; do
  ffmpeg -y -v error -ss "$START" -t 10 -i "$IN" -an \
    -vf "scale=1280:-2:flags=lanczos,fps=30" -c:v libx264 -preset slow -crf 26 -pix_fmt yuv420p -movflags +faststart \
    "$OUT/$NAME-$n.mp4"
  ffmpeg -y -v error -ss 1 -i "$OUT/$NAME-$n.mp4" -frames:v 1 -q:v 4 "$OUT/$NAME-$n.jpg"
  echo "made $OUT/$NAME-$n.mp4 ($(du -h "$OUT/$NAME-$n.mp4" | cut -f1))"
  n=$((n + 1))
done
