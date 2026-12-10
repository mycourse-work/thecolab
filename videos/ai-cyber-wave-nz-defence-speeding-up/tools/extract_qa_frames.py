#!/usr/bin/env python3
"""Extract Round 7 QA frames from the final rendered MP4:
- Clears old round 6 every-2s/, settled/, and qa-*.png sheets (keeps widget/)
- Extracts a frame every 2 seconds into qa-frames/every-2s/
- Extracts settled frame per scene (plus Beat 1 settled for two-beat s12 and s13) into qa-frames/settled/
- Writes round 7 contact sheets:
  - qa-round7-2s-sheet-*.png (384x216 tiles, phone scale)
  - qa-round7-settled-*.png (960x540 tiles)
  - qa-round7-phone-390px.png (exact 390x219 phone-width view of all settled/beat frames)"""
import json, pathlib, subprocess

WORK = pathlib.Path("/home/kev/work/colab-safety-m1")
MP4 = WORK / "video-build/out/using-ai-safely-nz-module-1.mp4"
LINES = WORK / "video-build/vo/lines.json"
QA = WORK / "qa-frames"
EV2 = QA / "every-2s"
SET = QA / "settled"

# Clean old round 1 frames and sheets (preserve widget/)
for d in (EV2, SET):
    d.mkdir(parents=True, exist_ok=True)
    for f in d.iterdir():
        if f.is_file():
            f.unlink()
for f in QA.glob("qa-*.png"):
    f.unlink()

# 1. Extract frame every 2 seconds (fps=0.5)
subprocess.run([
    "ffmpeg", "-y", "-loglevel", "error", "-i", str(MP4),
    "-vf", "fps=0.5", "-q:v", "2", str(EV2 / "t_%03d.jpg")
], check=True)
ev_files = sorted(EV2.glob("t_*.jpg"))
print(f"Extracted {len(ev_files)} every-2s frames -> {EV2}")

# 2. Extract settled frame per scene (plus Beat 1 settled for s12 and s13)
rows = json.loads(LINES.read_text())
settled_files = []
for r in rows:
    sid = r["id"]
    if sid == "s12":
        ts1 = r["start"] + 9.2
        out1 = SET / "s12_beat1_settled.png"
        subprocess.run([
            "ffmpeg", "-y", "-loglevel", "error", "-ss", f"{ts1:.3f}", "-i", str(MP4),
            "-frames:v", "1", str(out1)
        ], check=True)
        settled_files.append(out1)
    elif sid == "s13":
        ts1 = r["start"] + 11.2
        out1 = SET / "s13_beat1_settled.png"
        subprocess.run([
            "ffmpeg", "-y", "-loglevel", "error", "-ss", f"{ts1:.3f}", "-i", str(MP4),
            "-frames:v", "1", str(out1)
        ], check=True)
        settled_files.append(out1)
    ts = r["start"] + r["dur"] - 0.3
    out = SET / f"{sid}_settled.png"
    subprocess.run([
        "ffmpeg", "-y", "-loglevel", "error", "-ss", f"{ts:.3f}", "-i", str(MP4),
        "-frames:v", "1", str(out)
    ], check=True)
    settled_files.append(out)
print(f"Extracted {len(settled_files)} settled/beat scene frames -> {SET}")

def make_sheet(paths, out, cols=5, w=384, h=216):
    n = len(paths)
    inputs = []
    for p in paths:
        inputs += ["-i", str(p)]
    scales = ";".join([f"[{i}:v]scale={w}:{h}:flags=lanczos[v{i}]" for i in range(n)])
    layout = "|".join([f"{(i%cols)*w}_{(i//cols)*h}" for i in range(n)])
    stack_in = "".join([f"[v{i}]" for i in range(n)])
    fc = f"{scales};{stack_in}xstack=inputs={n}:layout={layout}:fill=white[out]"
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", *inputs, "-filter_complex", fc, "-map", "[out]", str(out)], check=True)
    print(f"Wrote contact sheet {out} ({n} frames, {w}x{h} each)")

# 3. Round 7 every-2s contact sheets (30 frames per 5x6 sheet at 384x216)
chunk = 30
for idx in range(0, len(ev_files), chunk):
    part = ev_files[idx:idx+chunk]
    make_sheet(part, QA / f"qa-round7-2s-sheet-{idx//chunk + 1}.png", cols=5, w=384, h=216)

# 4. Round 7 settled contact sheets (2x4 at 960x540)
make_sheet(settled_files[:8], QA / "qa-round7-settled-1.png", cols=2, w=960, h=540)
make_sheet(settled_files[8:], QA / "qa-round7-settled-2.png", cols=2, w=960, h=540)

# 5. Round 7 exact 390px phone-width sheet (all 16 settled/beat frames in 4x4 grid at 390x219)
make_sheet(settled_files, QA / "qa-round7-phone-390px.png", cols=4, w=390, h=219)
