#!/usr/bin/env python3
"""Build the VO timeline for one video from the ElevenLabs clips (eleven_v4, normal speed).
Pace comes only from silence between pieces of audio (Adam's rule: no atempo, no speed setting).
Each clip is cut at punctuation, at the midpoint between two words, and short pauses are put
between the pieces. Writes:
  vo/lines.json      scenes -> pieces with global onset, word timings (caption words) for cards + captions
  scenes/durations.js  scene durations + word cue table for scene code
  vo/vo.wav          the assembled narration (mono 44.1 kHz)
Usage: build_timeline.py <video_dir>"""
import array, json, pathlib, re, sys, wave
J = pathlib.Path(sys.argv[1]).resolve()
sys.path.insert(0, str(J / "vo"))
CL = J / "vo" / "clips"
meta = json.loads((CL / "clips_meta.json").read_text())
cfg = json.loads((J / "vo" / "pace.json").read_text()) if (J / "vo" / "pace.json").exists() else {}
P_COMMA = cfg.get("comma", 0.42); P_SENT = cfg.get("sentence", 0.85); P_CLIP = cfg.get("clip", 1.2)
LEAD = cfg.get("lead", 0.5); TAIL = cfg.get("tail", 1.0); END_HOLD = cfg.get("end_hold", 2.6)
SCENE_MIN = cfg.get("scene_min", {})  # optional per-scene minimum durations
TAIL_EXTRA = cfg.get("tail_extra", {})  # optional extra hold after the last word of a scene (reading time)
SENT_SCENE = cfg.get("sentence_scene", {})  # r5: optional per-scene sentence pause (where the TTS already leaves a long pause)
SR = 44100

def norm(w):
    w = w.lower().replace("’", "'").replace("“", "").replace("”", "")
    return re.sub(r"^[^\w$]+|[^\w$]+$", "", w)

def tts_words(al):
    out, cur, ws, we = [], [], None, None
    for ch, s, e in zip(al["characters"], al["character_start_times_seconds"], al["character_end_times_seconds"]):
        if ch.isspace():
            if cur: out.append(("".join(cur), ws, we)); cur = []
        else:
            if not cur: ws = s
            cur.append(ch); we = e
    if cur: out.append(("".join(cur), ws, we))
    return out

EXPAND = {"337": 4, "9": 3, "0800": 3, "114": 3, "115": 3, "7726": 4, "ai": 2, "ai-driven": 3, "cisa": 4, "us": 2,
          "uk's": 2, "ncsc": 4, "ncsc's": 4, "fbi": 3}
def n_tts(cap_tok):
    n = norm(cap_tok)
    if n in EXPAND: return EXPAND[n]
    if re.fullmatch(r"(19|20)\d\d", n): return 2
    return 1

def map_words(cap, tw):
    toks = cap.split(); out = []; ti = 0
    for ct in toks:
        if ti < len(tw) and norm(tw[ti][0]) == norm(ct):
            k = 1
        else:
            k = n_tts(ct)
        span = tw[ti:ti + k]
        assert span, (cap, ct)
        out.append({"word": ct, "s": span[0][1], "e": span[-1][2], "tts": " ".join(x[0] for x in span)})
        ti += k
    assert ti == len(tw), f"unused tts words {tw[ti:]} in {cap!r}"
    return out

def read_wav(p):
    with wave.open(str(p)) as w:
        assert w.getframerate() == SR and w.getnchannels() == 1
        return array.array("h", w.readframes(w.getnframes()))

timeline = []; t = 0.0
by_scene = {}
for m in meta: by_scene.setdefault(m["scene"], []).append(m)
pieces_audio = []  # (global_onset_sec, samples)
for sid in sorted(by_scene):
    clips = by_scene[sid]; pos = LEAD; pieces = []
    for ci, c in enumerate(clips):
        if ci: pos += P_CLIP
        al = json.loads((CL / f"{c['id']}.align.json").read_text())["alignment"]
        words = map_words(c["caption"], tts_words(al))
        audio = read_wav(CL / f"{c['id']}.wav")
        # split points after words ending in punctuation (not the last word)
        groups, cur = [], []
        for i, w in enumerate(words):
            cur.append(w)
            if i < len(words) - 1 and re.search(r"[,.:;?!]”?$", w["word"]):
                groups.append(cur); cur = []
        groups.append(cur)
        for gi, g in enumerate(groups):
            a0 = c["speech_start"] if gi == 0 else (groups[gi - 1][-1]["e"] + g[0]["s"]) / 2
            a1 = c["speech_end"] if gi == len(groups) - 1 else (g[-1]["e"] + groups[gi + 1][0]["s"]) / 2
            if gi:
                pos += SENT_SCENE.get(sid, P_SENT) if re.search(r"[.:;?!]”?$", groups[gi - 1][-1]["word"]) else P_COMMA
            seg = audio[int(a0 * SR):int(a1 * SR)]
            off = pos - a0  # local time = clip time + off
            gw = [{"word": w["word"], "s": round(w["s"] + off, 3), "e": round(w["e"] + off, 3)} for w in g]
            pieces.append({"clip": c["id"], "onset": round(pos, 3), "dur": round(len(seg) / SR, 3), "words": gw,
                           "src": [round(a0, 3), round(a1, 3)]})
            pieces_audio.append((t + pos, seg))
            pos += len(seg) / SR
    dur = pos + (END_HOLD if sid == sorted(by_scene)[-1] else TAIL) + TAIL_EXTRA.get(sid, 0)
    dur = max(dur, SCENE_MIN.get(sid, 0))
    dur = round(dur * 30) / 30  # whole frames
    words = [w for p in pieces for w in p["words"]]
    timeline.append({"id": sid, "chapter": clips[0]["chapter"], "start": round(t, 4), "dur": round(dur, 4),
                     "caption": " ".join(c["caption"] for c in clips), "pieces": pieces, "words": words})
    t += dur

total = t
n = int(round(total * SR)); mix = array.array("h", bytes(2 * n))
for g0, seg in pieces_audio:
    i0 = int(round(g0 * SR))
    for k, v in enumerate(seg):
        if i0 + k < n: mix[i0 + k] = v
with wave.open(str(J / "vo" / "vo.wav"), "w") as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes(mix.tobytes())
(J / "vo" / "lines.json").write_text(json.dumps(timeline, indent=1))
dj = {s["id"]: s["dur"] for s in timeline}
cues = {s["id"]: [[w["word"], w["s"], w["e"]] for w in s["words"]] for s in timeline}
(J / "scenes" / "durations.js").write_text("// generated by build_timeline.py from the VO alignment\n"
    f"export const DURATIONS = {json.dumps(dj)};\nexport const TOTAL = {round(total, 3)};\n"
    f"export const WORDS = {json.dumps(cues)};\n")
# checks
nw = sum(len(c["caption"].split()) for c in meta)
gaps = []
allp = [(s["start"] + p["onset"], s["start"] + p["onset"] + p["dur"]) for s in timeline for p in s["pieces"]]
for i in range(1, len(allp)): gaps.append(allp[i][0] - allp[i - 1][1])
print(f"TOTAL {total:.1f}s ({int(total//60)}:{total%60:04.1f}) words {nw} -> {nw/(total/60):.1f} wpm; max gap {max(gaps):.2f}s")
for s in timeline: print(f"  {s['id']} start {s['start']:6.1f} dur {s['dur']:5.2f} pieces {len(s['pieces'])}")
