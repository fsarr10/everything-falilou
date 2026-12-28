#!/usr/bin/env bash
# Boîte à outils FFmpeg pour montage vidéo, motion design et publicité.
set -euo pipefail

cmd="${1:-help}"
shift || true

case "$cmd" in
  crop-9-16)
    in="$1"; out="$2"
    ffmpeg -y -i "$in" -vf "scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920" -c:v libx264 -crf 18 -preset fast -c:a aac -b:a 192k "$out"
    ;;
  burn-subs)
    in="$1"; srt="$2"; out="$3"
    ffmpeg -y -i "$in" -vf "subtitles=${srt}:force_style='FontName=Arial,FontSize=16,PrimaryColour=&H00FFFFFF,OutlineColour=&H00141414,BorderStyle=1,Outline=2,Alignment=2,MarginV=55'" -c:v libx264 -crf 18 -c:a copy "$out"
    ;;
  mix-ducking)
    video="$1"; voice="$2"; music="$3"; out="$4"
    ffmpeg -y -i "$video" -i "$voice" -i "$music" \
      -filter_complex "[2:a]volume=0.22[bg];[1:a][bg]sidechaincompress=threshold=0.03:ratio=6:attack=20:release=250[ducked];[1:a][ducked]amix=inputs=2:duration=first[aout]" \
      -map 0:v:0 -map "[aout]" -c:v copy -c:a aac -b:a 192k -shortest "$out"
    ;;
  frames)
    in="$1"; outdir="${2:-frames_check}"
    mkdir -p "$outdir"
    ffmpeg -y -i "$in" -vf "fps=1,scale=720:-1" -q:v 4 "$outdir/frame_%03d.jpg"
    ;;
  *)
    cat << 'USAGE'
Usage:
  video-ops.sh crop-9-16 <in.mp4> <out.mp4>
  video-ops.sh burn-subs <in.mp4> <subs.srt> <out.mp4>
  video-ops.sh mix-ducking <video.mp4> <voice.mp3> <music.mp3> <out.mp4>
  video-ops.sh frames <in.mp4> [outdir]
USAGE
    ;;
esac
