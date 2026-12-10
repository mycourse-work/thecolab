#!/usr/bin/env python3
"""WebVTT captions from vo/timeline.json word times (ElevenLabs character timings).
usage: python3 tools/vtt.py out/<name>.vtt
Cues follow sentence and comma breaks, at most 2 lines of 42 characters, at least 1.0 s,
never split a protected phrase, and use the exact script words (curly apostrophes)."""
import json, pathlib, sys
J = pathlib.Path(__file__).resolve().parent.parent
MAXC, MAXL = 42, 2
PROTECT = ["New Zealand", "New Zealand’s", "Own Your Online", "Five Eyes", "IT provider", "two-factor sign-in",
           "Exchange Server", "Windows Server", "Windows 10", "9 December 2026", "24 to 48 hours", "October 2025", "January 2027",
           "of a flaw", "cyber agency", "edge devices", "remote-support tools", "remote-access gateways", "VPN gateways", "patient portal", "99,000 patients"]

def fmt(t):
    ms = int(round(t * 1000)); h, ms = divmod(ms, 3600000); m, ms = divmod(ms, 60000); s, ms = divmod(ms, 1000)
    return f"{h:02d}:{m:02d}:{s:02d}.{ms:03d}"

def broken(l1, l2):
    j = l1 + " " + l2
    return any(p in j and p not in l1 and p not in l2 for p in PROTECT)

def lines_for(words):
    t = " ".join(words)
    if len(t) <= MAXC: return [t]
    best = None
    for k in range(1, len(words)):
        a, b = " ".join(words[:k]), " ".join(words[k:])
        if len(a) > MAXC or len(b) > MAXC or broken(a, b): continue
        sc = abs(len(a) - len(b)) - (10 if a[-1] in ",.:;?" else 0) + (25 if k == 1 or k == len(words) - 1 else 0)
        if best is None or sc < best[0]: best = (sc, [a, b])
    return best[1] if best else None

def chunks(ws):
    """split one clip's words into cues that fit 2x42, preferring punctuation breaks."""
    if lines_for([w["w"] for w in ws]): return [ws]
    best = None
    for k in range(1, len(ws)):
        a, b = ws[:k], ws[k:]
        if not lines_for([w["w"] for w in a]) or broken(" ".join(w["w"] for w in a), " ".join(w["w"] for w in b)): continue
        sc = abs(len(a) - len(b)) - (8 if a[-1]["w"][-1] in ",.:;?" else 0)
        if best is None or sc < best[0]: best = (sc, k)
    k = best[1]
    return [ws[:k]] + chunks(ws[k:])

tl = json.load(open(J / "vo/timeline.json"))
cues = []
for sc in tl["scenes"]:
    for c in sc["clips"]:
        ws = [w for w in sc["words"] if w["clip"] == c["id"]]
        for ch in chunks(ws):
            cues.append({"s": sc["start"] + ch[0]["s"], "e": sc["start"] + ch[-1]["e"] + 0.15, "lines": lines_for([w["w"] for w in ch]), "n": len(ch)})
for i, q in enumerate(cues):  # no overlap; stretch short cues into the following silence
    nxt = cues[i + 1]["s"] if i + 1 < len(cues) else tl["total"]
    q["e"] = min(max(q["e"], q["s"] + 1.0), nxt - 0.02)
    assert q["e"] - q["s"] >= 0.9, q
assert sum(q["n"] for q in cues) == tl["words"]
out = ["WEBVTT", ""]
for i, q in enumerate(cues, 1):
    out += [str(i), f"{fmt(q['s'])} --> {fmt(q['e'])}", *q["lines"], ""]
pathlib.Path(sys.argv[1]).write_text("\n".join(out))
print(f"{len(cues)} cues, {tl['words']} words -> {sys.argv[1]}")
