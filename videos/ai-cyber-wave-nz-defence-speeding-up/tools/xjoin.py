#!/usr/bin/env python3
"""r5: join the scene videos with a short cross-fade at every scene change (no hard cuts), keeping every scene's
start time exactly where timeline.py put it (so build/vo.wav and the captions stay in sync).
Each scene except the last is extended by D seconds with its own settled last frame (tpad clone); the next scene
then fades in over its first D seconds on top of it. So the fade runs [B, B + D] at every boundary B, the outgoing
scene is at full opacity right up to B (reading time unchanged), and the total length = sum of scene durations.
  python3 tools/xjoin.py build/picture.mp4        (scene list and durations from build/timeline.json)"""
import json, pathlib, subprocess, sys
ROOT = pathlib.Path(__file__).resolve().parent.parent
D = 0.4
out = sys.argv[1] if len(sys.argv) > 1 else str(ROOT / "build/picture.mp4")
tl = json.loads((ROOT / "build/timeline.json").read_text())
scenes = list(tl["scenes"])
durs = [round(round(tl["scenes"][s]["dur"] * 30) / 30, 4) for s in scenes]
args, parts = [], []
for i, s in enumerate(scenes):
    args += ["-i", str(ROOT / f"out/scenes/{s}.mp4")]
    pad = f",tpad=stop_mode=clone:stop_duration={D}" if i < len(scenes) - 1 else ""
    parts.append(f"[{i}:v]settb=AVTB,fps=30,format=yuv420p{pad}[v{i}]")
prev, off = "v0", 0.0
for i in range(1, len(scenes)):
    off += durs[i - 1]
    parts.append(f"[{prev}][v{i}]xfade=transition=fade:duration={D}:offset={off:.4f}[x{i}]")
    prev = f"x{i}"
cmd = ["ffmpeg", "-y", "-loglevel", "error", *args, "-filter_complex", ";".join(parts), "-map", f"[{prev}]",
       "-c:v", "libx264", "-preset", "medium", "-crf", "18", "-pix_fmt", "yuv420p", "-r", "30", out]
subprocess.run(cmd, check=True)
print(f"xjoin: {len(scenes)} scenes, {len(scenes) - 1} cross-fades of {D} s, expected {sum(durs):.3f} s -> {out}")
