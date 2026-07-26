#!/usr/bin/env python3
"""Generate a local background video using ffmpeg.
Produces a smooth dark animated gradient with subtle aurora motion.
"""
import subprocess
import os

OUT = "/home/z/my-project/public/assets/background.mp4"
os.makedirs(os.path.dirname(OUT), exist_ok=True)

# Use separate filter chain passed via -vf (single input video stream).
# Step 1: create base color video.
# Step 2: apply geq for animated RGB gradient.
# Step 3: hue rotation + vignette + format.
# Use -vf with comma-separated filters on a single color input.

# Use color input -> -vf chain (no filter_complex needed for single stream)
color_input = "color=c=0x020617:s=1280x720:d=12:r=30"

# Note: in geq, X/Y are pixel coords, T is time. Quote the entire -vf value.
vf = (
    "geq="
    "r='80+70*sin(2*PI*T/12+X/200)':"
    "g='35+45*sin(2*PI*T/12+Y/220+1.5)':"
    "b='110+80*sin(2*PI*T/12+(X+Y)/240+3)',"
    "eq=brightness=-0.05:contrast=1.10:saturation=1.15,"
    "vignette=angle=PI/5,"
    "format=yuv420p"
)

cmd = [
    "ffmpeg", "-y",
    "-f", "lavfi", "-i", color_input,
    "-vf", vf,
    "-t", "12",
    "-r", "30",
    "-c:v", "libx264",
    "-profile:v", "high",
    "-pix_fmt", "yuv420p",
    "-crf", "26",
    "-preset", "slow",
    "-movflags", "+faststart",
    "-an",
    OUT,
]

print("Running ffmpeg...")
result = subprocess.run(cmd, capture_output=True, text=True)
if result.returncode != 0:
    print("FFmpeg stderr (tail):")
    print(result.stderr[-2000:])
    raise SystemExit(1)

size_kb = os.path.getsize(OUT) // 1024
print(f"OK: {OUT} ({size_kb} KB)")
