#!/usr/bin/env python3
"""Word-timed WebVTT from vo/lines.json (ElevenLabs alignment). Cues never cross a clip, hold at most
2 lines of <= 42 characters, start on their first spoken word, and never split protected phrases.
Usage (from the video folder): python3 tools/vtt.py build/<name>.vtt"""
import json, pathlib, sys
root = pathlib.Path.cwd(); L = json.loads((root / "vo/lines.json").read_text())
PROTECT = ["New Zealand", "New Zealanders", "New Zealand’s", "The Colab", "Own Your Online", "Privacy Commissioner", "Privacy Act",
           "two-factor authentication", "Multi-factor authentication", "multi-factor authentication", "potential national significance",
           "default login", "small office", "June 2026", "December 2025", "February 2026", "May 2026", "April 2026", "July 2026",
           "110,000 to 120,000", "26,000 New", "aged care facilities", "tertiary providers", "the people affected", "watch out for phishing", "default login", "the next person", "subscribed providers", "medical centre", "the US and elsewhere", "the affected passwords", "attack on someone else", "infrastructure control systems", "many aged care", "learning platform", "a learning platform", "medication management platform", "the next person", "aged care", "community pharmacies", "tertiary providers", "local councils", "supplier’s security"]
MAXC = 42
def fmt(x):
    ms = int(round(x * 1000)); return f"{ms//3600000:02d}:{ms//60000%60:02d}:{ms//1000%60:02d}.{ms%1000:03d}"
def splits_protected(a, b):
    j = a + " " + b
    return any(p in j and p not in a and p not in b for p in PROTECT)
def wrap(ws):
    s = " ".join(ws)
    if len(s) <= MAXC: return [s]
    best = None
    for k in range(1, len(ws)):
        a, b = " ".join(ws[:k]), " ".join(ws[k:])
        if len(a) > MAXC or len(b) > MAXC or splits_protected(a, b): continue
        sc = abs(len(a) - len(b)) - (10 if a[-1] in ",:;.?" else 0)
        if best is None or sc < best[0]: best = (sc, [a, b])
    return best[1] if best else None
cues = []
for sid, sc in L["scenes"].items():
    for c in sc["clips"]:
        W = c["words"]; i = 0
        while i < len(W):
            # longest run from i that wraps into <= 2 lines; prefer ending at punctuation
            ok = []
            for j in range(i + 1, len(W) + 1):
                if wrap([w["w"] for w in W[i:j]]) is None: break
                ok.append(j)
            def clean(k):  # a cue end must not cut a protected phrase in two
                a = " ".join(w["w"] for w in W[i:k]); b = " ".join(w["w"] for w in W[k:])
                return k == len(W) or not splits_protected(a, b)
            ok = [k for k in ok if clean(k)] or ok
            j = ok[-1]
            if j < len(W):
                punct = [k for k in ok if W[k - 1]["w"][-1] in ",:;.?" and len(" ".join(w["w"] for w in W[i:k])) >= 24]
                if punct: j = punct[-1]
                # if the rest fits in one more cue, balance the two cues instead of leaving an orphan
                txt = lambda a, b: " ".join(w["w"] for w in W[a:b])
                two = [k for k in ok if wrap([w["w"] for w in W[k:]]) is not None]
                if two: j = max(two, key=lambda k: (min(len(txt(i, k)), len(txt(k, len(W)))), W[k - 1]["w"][-1] in ",:;.?"))
                rest = len(W) - j
                if rest <= 3 and len(ok) > 3: j = ok[-4] if ok[-4] > i and clean(ok[-4]) else j  # avoid 1-2 word orphan cues
            chunk = W[i:j]
            s = sc["start"] + chunk[0]["s"]; e = sc["start"] + chunk[-1]["e"] + 0.15
            cues.append([s, e, wrap([w["w"] for w in chunk])]); i = j
for k in range(len(cues)):
    if k + 1 < len(cues): cues[k][1] = min(max(cues[k][1], cues[k][0] + 1.0), cues[k + 1][0] - 0.02)
    cues[k][1] = min(cues[k][1], L["total"])
out = ["WEBVTT", ""]
for n, (s, e, lines) in enumerate(cues, 1):
    out += [str(n), f"{fmt(s)} --> {fmt(e)}", *lines, ""]
pathlib.Path(sys.argv[1]).write_text("\n".join(out))
print(f"{len(cues)} cues, min {min(e - s for s, e, _ in cues):.2f}s, max line {max(len(l) for *_, ls in cues for l in ls)}")
