#!/usr/bin/env bash
# Generate a local background video using ffmpeg.
# Produces a smooth, dark animated gradient with subtle aurora-like motion,
# inspired by the landing page styling. No external dependencies.
set -e

OUT="/home/z/my-project/public/assets/background.mp4"
mkdir -p "$(dirname "$OUT")"

# Build a smooth looping video using ffmpeg's gradients + hue rotation + zoompan.
# - 1280x720 keeps it light (~ <1MB for 12s).
# - 30fps, 12s loop, h264 + faststart for instant streaming.
# - The color expression cycles between slate/indigo/purple tones with motion.

ffmpeg -y \
  -f lavfi -i "color=c=0x020617:s=1280x720:d=12:r=30" \
  -f lavfi -i "nullsrc=s=1280x720:d=12:r=30" \
  -filter_complex "
    [1:v]geq=
      r='90  + 80*sin(2*PI*t/12 + X/180)                                      + 60*sin(2*PI*t/6 + Y/220)':\
      g='40  + 50*sin(2*PI*t/12 + Y/180 + 1.5)                                + 40*sin(2*PI*t/8 + X/240)':\
      b='120 + 90*sin(2*PI*t/12 + (X+Y)/200 + 3)                              + 50*sin(2*PI*t/7 + X/200)'
      [grad];
    [0:v][grad]blend=all_mode=screen:all_opacity=0.85[blended];
    [blended]hue=h=30*sin(t/4):s=1.05,
      zoompan=z='min(zoom+0.0008,1.10)':d=1:s=1280x720:fps=30,
      eq=brightness=-0.05:contrast=1.08:saturation=1.1,
      vignette=angle=PI/5,
      format=yuv420p
  " \
  -t 12 -r 30 -c:v libx264 -profile:v high -level 4.0 \
  -pix_fmt yuv420p -crf 26 -preset slow \
  -movflags +faststart \
  -an \
  "$OUT"

ls -lh "$OUT"
