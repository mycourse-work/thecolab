#!/usr/bin/env python3
"""Pace + timeline builder for one video build dir.
usage: timeline.py <video-build-dir>

Reads vo/clips.json + vo/clips/<id>.wav + <id>.align.json (ElevenLabs eleven_v4 with-timestamps).
Splits each clip at its own punctuation pauses (cut at the middle of the silence between two words,
using the character timings), then lays the pieces out with fixed pauses (never over 1.5 s) so the
narration runs at teaching pace without slowing the voice. Writes:
  vo/lines.json          per scene: start, dur, words (caption words with local + global times), segments
  vo/scene-wavs/<sid>.wav  scene-local narration
  scenes/timing.js       window.TIMING = {sid: {dur, words:[[word, localStart, localEnd]...]}}
  out/vo-only.wav        the whole narration track
"""
import difflib, json, pathlib, re, sys, wave
import numpy as np

J = pathlib.Path(sys.argv[1]).resolve()
SR = 44100
LEAD, TAIL, TAIL_LAST = 0.45, 1.0, 3.0
import os
GAP_SENT, GAP_COMMA, GAP_CLIP = (float(x) for x in os.environ.get("GAPS", "1.40,1.00,1.40").split(","))   # speech-to-speech gaps (s); override per video in vo/gaps.txt via build.sh
MIN_HOLD = {}   # optional per-scene minimum duration, filled from vo/holds.json if present
hp = J / "vo" / "holds.json"
if hp.exists():
    MIN_HOLD = json.loads(hp.read_text())
# optional per-clip pause overrides (vo/clip_gaps.json), e.g. {"s03a": {"comma": 0.5, "sent": 0.8, "keep": ["thousand,"]}}
# "comma"/"sent" replace GAP_COMMA/GAP_SENT for the pieces inside that clip; "keep" lists TTS words never split after;
# "lead" (first clip of a scene only) replaces LEAD, the silence before the scene's first word.
# No file = old behaviour (backward compatible).
CLIP_GAPS = {}
cg = J / "vo" / "clip_gaps.json"
if cg.exists():
    CLIP_GAPS = json.loads(cg.read_text())

rows = json.load(open(J / "vo" / "clips.json"))
CL = J / "vo" / "clips"


def read_wav(p):
    with wave.open(str(p)) as w:
        a = np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(np.float32) / 32768
        assert w.getframerate() == SR and w.getnchannels() == 1
    return a


def tts_words(al):
    out, cur, ws, we = [], [], None, None
    for ch, s, e in zip(al["characters"], al["character_start_times_seconds"], al["character_end_times_seconds"]):
        if ch.isspace():
            if cur:
                out.append(["".join(cur), ws, we]); cur = []
        else:
            if not cur:
                ws = s
            cur.append(ch); we = e
    if cur:
        out.append(["".join(cur), ws, we])
    return out


def norm(w):
    return re.sub(r"[^a-z0-9]", "", w.lower().replace("’", "'"))


def map_caption(cap_tokens, tw):
    """caption tokens -> (start, end) using difflib alignment on normalised tokens; unequal blocks spread evenly."""
    a = [norm(x) for x in cap_tokens]
    b = [norm(x[0]) for x in tw]
    sm = difflib.SequenceMatcher(None, a, b, autojunk=False)
    res = [None] * len(a)
    for tag, i1, i2, j1, j2 in sm.get_opcodes():
        if tag == "equal":
            for k in range(i2 - i1):
                res[i1 + k] = (tw[j1 + k][1], tw[j1 + k][2])
        elif i2 > i1:
            if j2 > j1:
                s, e = tw[j1][1], tw[j2 - 1][2]
            else:  # caption tokens with no tts counterpart: squeeze at the boundary
                s = tw[j1 - 1][2] if j1 > 0 else tw[0][1]
                e = s + 0.05
            n = i2 - i1
            for k in range(n):
                res[i1 + k] = (s + (e - s) * k / n, s + (e - s) * (k + 1) / n)
    return res


timeline, segs_all = [], []
t_global = 0.0
total_words = 0
scene_ids = []
for r in rows:
    if r[0] not in scene_ids:
        scene_ids.append(r[0])
(J / "vo" / "scene-wavs").mkdir(exist_ok=True)
vo_track = []
for si, sid in enumerate(scene_ids):
    clips = [r for r in rows if r[0] == sid]
    pieces = []  # (audio array, list of (word, s, e) local to the piece, gap_before)
    for ci, (_, ch, cid, cap, tts) in enumerate(clips):
        audio = read_wav(CL / f"{cid}.wav")
        al = json.loads((CL / f"{cid}.align.json").read_text())["alignment"]
        tw = tts_words(al)
        cap_tokens = cap.split()
        ctimes = map_caption(cap_tokens, tw)
        # split points: after tts words ending in sentence/clause punctuation (not the last)
        cuts = []  # (time, kind); comma cuts only between pieces of >= 3 words each
        lastcut = -1
        for k in range(len(tw) - 1):
            last = tw[k][0][-1]
            if tw[k][0] in CLIP_GAPS.get(cid, {}).get("keep", []):
                continue
            gap = tw[k + 1][1] - tw[k][2]
            since, remain = k - lastcut, len(tw) - 1 - k
            if last in ".?!:" and gap > 0.06:
                cuts.append(((tw[k][2] + tw[k + 1][1]) / 2, "sent", tw[k][2], tw[k + 1][1])); lastcut = k
            elif last in ",;" and gap > 0.06 and since >= 3 and remain >= 3:
                cuts.append(((tw[k][2] + tw[k + 1][1]) / 2, "comma", tw[k][2], tw[k + 1][1])); lastcut = k
        bounds = [0.0] + [c[0] for c in cuts] + [len(audio) / SR]
        kinds = ["clip" if ci > 0 else "first"] + [c[1] for c in cuts]
        for pi in range(len(bounds) - 1):
            a0, a1 = bounds[pi], bounds[pi + 1]
            seg_audio = audio[int(a0 * SR):int(a1 * SR)]
            words = [(cap_tokens[k], ctimes[k][0] - a0, ctimes[k][1] - a0) for k in range(len(cap_tokens))
                     if a0 <= (ctimes[k][0] + ctimes[k][1]) / 2 < a1]
            if not words:
                continue
            pieces.append({"audio": seg_audio, "words": words, "kind": kinds[pi], "clip": cid, "chapter": ch})
    # lay out
    t = LEAD
    placed = []
    prev_end = None
    for p in pieces:
        first_s = p["words"][0][1]
        if prev_end is None:
            onset = CLIP_GAPS.get(p["clip"], {}).get("lead", LEAD)  # optional per-clip scene lead (e.g. title card 0.8 s)
        else:
            g = {"sent": GAP_SENT, "comma": GAP_COMMA, "clip": GAP_CLIP}[p["kind"]]
            g = CLIP_GAPS.get(p["clip"], {}).get(p["kind"], g) if p["kind"] != "clip" else g
            onset = prev_end + g
        off = onset - first_s  # piece audio offset in scene time
        p["offset"] = off
        prev_end = off + p["words"][-1][2]
        placed.append(p)
    dur = prev_end + (TAIL_LAST if si == len(scene_ids) - 1 else TAIL)
    dur = max(dur, MIN_HOLD.get(sid, 0))
    dur = round(round(dur * 30) / 30, 4)  # whole frames
    buf = np.zeros(int(round(dur * SR)) + 1, np.float32)
    words = []
    for p in placed:
        i = int(round(p["offset"] * SR))
        a = p["audio"]
        if i < 0:
            a = a[-i:]; i = 0
        n = min(len(a), len(buf) - i)
        buf[i:i + n] += a[:n]
        for w, s, e in p["words"]:
            words.append([w, round(p["offset"] + s, 3), round(p["offset"] + e, 3), p["clip"]])
    buf = buf[:int(round(dur * SR))]
    with wave.open(str(J / "vo" / "scene-wavs" / f"{sid}.wav"), "wb") as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
        w.writeframes((np.clip(buf, -1, 1) * 32767).astype("<i2").tobytes())
    vo_track.append(buf)
    total_words += len(words)
    timeline.append({"id": sid, "chapter": clips[0][1], "start": round(t_global, 4), "dur": dur,
                     "caption": " ".join(c[3] for c in clips),
                     "words": [{"w": w, "s": s, "e": e, "gs": round(t_global + s, 3), "ge": round(t_global + e, 3), "clip": c} for w, s, e, c in words]})
    t_global += dur

(J / "vo" / "lines.json").write_text(json.dumps(timeline, indent=1, ensure_ascii=False))
(J / "out").mkdir(exist_ok=True)
full = np.concatenate(vo_track)
with wave.open(str(J / "out" / "vo-only.wav"), "wb") as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes((np.clip(full, -1, 1) * 32767).astype("<i2").tobytes())
tj = {sc["id"]: {"dur": sc["dur"], "words": [[x["w"], x["s"], x["e"]] for x in sc["words"]]} for sc in timeline}
(J / "scenes" / "timing.js").write_text("// generated by tools/timeline.py from the eleven_v4 alignment\nwindow.TIMING = " + json.dumps(tj, ensure_ascii=False) + ";\n")
# checks
allw = [(x["gs"], x["ge"]) for sc in timeline for x in sc["words"]]
gaps = []
for sc in timeline:
    pass
prev = None
maxgap = (0, None)
for sc in timeline:
    for x in sc["words"]:
        if prev is not None and x["gs"] - prev[0] > maxgap[0]:
            maxgap = (x["gs"] - prev[0], (prev[1], x["w"], x["gs"]))
        prev = (x["ge"], x["w"])
print(f"TOTAL {t_global:.2f}s ({int(t_global//60)}m{t_global%60:04.1f}s) words={total_words} wpm={total_words/(t_global/60):.1f}")
print(f"max speech gap {maxgap[0]:.2f}s at {maxgap[1]}")
for sc in timeline:
    print(f"  {sc['id']} start={sc['start']:7.2f} dur={sc['dur']:6.2f} words={len(sc['words'])}")
