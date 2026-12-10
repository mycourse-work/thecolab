#!/usr/bin/env python3
"""WebVTT captions from vo/lines.json (ElevenLabs word timings). Caption words = vo/clips.py caption text,
word for word. Cues follow the spoken pieces (split at punctuation), max 2 lines x 42 chars, min 1.0 s,
cue start = first word start, end = last word end + 0.15 s (never past the next cue). Protected phrases are
never split across lines or cues. Usage: build_vtt.py <video_dir> <out.vtt>"""
import json, pathlib, sys
J = pathlib.Path(sys.argv[1]); OUT = pathlib.Path(sys.argv[2])
PROTECT = ["New Zealand", "New Zealand’s", "0800 114 115", "Hong Kong", "25 million US dollars", "63 days", "five days",
           "80 to 90 percent", "te reo Māori", "Cyber Security Centre", "two-factor authentication", "9 December",
           "social media", "machine speed", "family word", "secret family word", "In 2018 and 2019",
           "where its own AI tool", "going public", "two-factor authentication for email", "video call", "your family word", "the NCSC", "video and voice", "spy campaign"]
# r5c QA: "word or phrase" and "NCSC on" no longer protected, so cue 41 breaks "...to the NCSC / on 0800 114 115."
# and cue 48 "Choose your family word / or phrase together." (no orphan); no other cue changes
WEAK = {"the", "a", "an", "to", "its", "and", "of", "on", "your", "after", "going", "in", "for", "with", "that", "by", "or"}
L = json.loads((J / "vo" / "lines.json").read_text())

def fits(words):
    return len(" ".join(words)) <= 84

def breaks_protected(a, b):
    j = " ".join(a) + " " + " ".join(b)
    for p in PROTECT:
        if p in j and p not in " ".join(a) and p not in " ".join(b): return True
    return False

def wrap2(words):
    s = " ".join(words)
    if len(s) <= 42: return [s]
    best = None
    for k in range(1, len(words)):
        a, b = words[:k], words[k:]
        la, lb = " ".join(a), " ".join(b)
        if len(la) > 42 or len(lb) > 42 or breaks_protected(a, b): continue
        sc = abs(len(la) - len(lb)) - (10 if la[-1] in ",.:;?" else 0) + (25 if a[-1].lower() in WEAK else 0)
        if best is None or sc < best[0]: best = (sc, [la, lb])
    assert best, f"cannot wrap: {s}"
    return best[1]

def split_chunk(ws):
    """split a word list into chunks that each fit 2x42, preferring punctuation and balanced sizes"""
    if fits([w["word"] for w in ws]):
        try: wrap2([w["word"] for w in ws]); return [ws]
        except AssertionError: pass
    best = None
    for k in range(2, len(ws) - 1):
        a, b = [w["word"] for w in ws[:k]], [w["word"] for w in ws[k:]]
        if breaks_protected(a, b): continue
        sc = abs(len(" ".join(a)) - len(" ".join(b))) - (15 if a[-1][-1] in ",.:;?" else 0) + (30 if a[-1].lower() in WEAK else 0)
        if best is None or sc < best[0]: best = (sc, k)
    k = best[1]
    return split_chunk(ws[:k]) + split_chunk(ws[k:])

cues = []
for sc in L:
    for p in sc["pieces"]:
        ws = [{"word": w["word"], "s": sc["start"] + w["s"], "e": sc["start"] + w["e"]} for w in p["words"]]
        for ch in split_chunk(ws):
            cues.append({"words": ch, "s": ch[0]["s"], "e": ch[-1]["e"] + 0.15})
# merge short cues forward when they fit, then fix overlaps and minimum duration
i = 0
while i < len(cues) - 1:
    c, n = cues[i], cues[i + 1]
    if c["e"] - c["s"] < 1.0 and fits([w["word"] for w in c["words"] + n["words"]]) and n["s"] - c["e"] < 1.0:
        try:
            wrap2([w["word"] for w in c["words"] + n["words"]])
            cues[i] = {"words": c["words"] + n["words"], "s": c["s"], "e": n["e"]}; del cues[i + 1]; continue
        except AssertionError: pass
    i += 1
for i, c in enumerate(cues):
    nxt = cues[i + 1]["s"] - 0.02 if i + 1 < len(cues) else c["e"] + 2
    if c["e"] - c["s"] < 1.0: c["e"] = min(c["s"] + 1.0, nxt)
    c["e"] = min(c["e"], nxt)
def ts(x):
    ms = int(round(x * 1000)); return f"{ms//3600000:02d}:{ms//60000%60:02d}:{ms//1000%60:02d}.{ms%1000:03d}"
out = ["WEBVTT", ""]
for i, c in enumerate(cues, 1):
    out += [str(i), f"{ts(c['s'])} --> {ts(c['e'])}"] + wrap2([w["word"] for w in c["words"]]) + [""]
OUT.write_text("\n".join(out))
spoken = [w["word"] for sc in L for p in sc["pieces"] for w in p["words"]]
assert [w["word"] for c in cues for w in c["words"]] == spoken
short = [c for c in cues if c["e"] - c["s"] < 0.999]
print(f"{OUT}: {len(cues)} cues, {len(spoken)} words match; cues under 1 s: {len(short)}")
