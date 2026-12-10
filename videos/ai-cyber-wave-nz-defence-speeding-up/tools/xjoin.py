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
# r6: no cross-dissolve any more (two text layers collided mid-fade). Every scene change is a dip through the stage
# colour: the outgoing scene fades out over its last F frames, the incoming fades in over its first F frames.
# Scene start times are unchanged (each scene is trimmed to exactly its frame count), so VO/captions stay in sync.
F, BG = 6, "0xF4F1EA"
args, parts, labels = [], [], []
for i, s in enumerate(scenes):
    args += ["-i", str(ROOT / f"out/scenes/{s}.mp4")]
    n = round(durs[i] * 30)
    f = f"[{i}:v]settb=AVTB,fps=30,format=yuv420p,tpad=stop_mode=clone:stop_duration=0.5,trim=end_frame={n},setpts=PTS-STARTPTS"
    if i > 0: f += f",fade=t=in:st=0:d={F/30:.4f}:color={BG}"
    if i < len(scenes) - 1: f += f",fade=t=out:st={(n - F)/30:.4f}:d={F/30:.4f}:color={BG}"
    parts.append(f + f"[v{i}]"); labels.append(f"[v{i}]")
parts.append("".join(labels) + f"concat=n={len(scenes)}:v=1:a=0[vout]")
prev = "vout"
cmd = ["ffmpeg", "-y", "-loglevel", "error", *args, "-filter_complex", ";".join(parts), "-map", f"[{prev}]",
       "-c:v", "libx264", "-preset", "medium", "-crf", "18", "-pix_fmt", "yuv420p", "-r", "30", out]
subprocess.run(cmd, check=True)
print(f"xjoin: {len(scenes)} scenes, {len(scenes) - 1} dips of {F}+{F} frames, expected {sum(durs):.3f} s -> {out}")
