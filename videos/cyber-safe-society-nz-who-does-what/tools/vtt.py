#!/usr/bin/env python3
"""Captions from the narration word timings (build/timeline.json): one cue per spoken piece or
sentence, at most 2 lines of 42 characters, start = first word, end = last word + 0.15 s.
Run from this video's folder: python3 tools/vtt.py <out.vtt>"""
import json, pathlib, sys

HERE = pathlib.Path(__file__).resolve().parent.parent
KEEP = ["New Zealand", "New Zealanders", "0800 114 115", "0508 638 723", "Protect our communities", "What each of us can do", "Privacy Commissioner", "Department of Internal Affairs",
        "National Cyber Security Centre", "Own Your Online", "two-step verification", "Privacy Act", "bank details",
        "serious harm", "scam text", "official alert link"]
MAXC = 42


def ts(x):
    ms = int(round(x * 1000)); h, ms = divmod(ms, 3600000); m, ms = divmod(ms, 60000); s, ms = divmod(ms, 1000)
    return f"{h:02d}:{m:02d}:{s:02d}.{ms:03d}"


def bad_break(a, b):
    j = a + " " + b
    return any(k in j and k not in a and k not in b for k in KEEP)


def wrap(words):
    s = " ".join(words)
    if len(s) <= MAXC: return [s]
    best = None
    for k in range(1, len(words)):
        l1, l2 = " ".join(words[:k]), " ".join(words[k:])
        if len(l1) > MAXC or len(l2) > MAXC or bad_break(l1, l2): continue
        sc = abs(len(l1) - len(l2)) - (10 if l1[-1] in ",.:;?" else 0)
        if best is None or sc < best[0]: best = (sc, [l1, l2])
    return best[1] if best else None


def groups(words):
    """Split into cues at pauses > 0.35 s or sentence ends, then split anything that will not fit 2 lines."""
    cur, out = [], []
    for i, w in enumerate(words):
        cur.append(w)
        nxt = words[i + 1] if i + 1 < len(words) else None
        if nxt is None or nxt["s"] - w["e"] > 0.35 or w["w"][-1] in ".?!":
            out.append(cur); cur = []
    final = []
    for g in out:
        stack = [g]
        while stack:
            h = stack.pop(0)
            if wrap([w["w"] for w in h]): final.append(h); continue
            # split at the best comma near the middle, else the middle
            mid = len(h) // 2
            cands = [k for k in range(2, len(h) - 1) if h[k - 1]["w"].endswith(",")]
            k = min(cands, key=lambda k: abs(k - mid)) if cands else mid
            while bad_break(" ".join(w["w"] for w in h[:k]), " ".join(w["w"] for w in h[k:])) and k < len(h) - 1: k += 1
            stack[:0] = [h[:k], h[k:]]
    return final


def main():
    tl = json.loads((HERE / "build/timeline.json").read_text())
    words = tl["words"]; cues = groups(words)
    lines = ["WEBVTT", ""]
    for i, g in enumerate(cues):
        s = g[0]["s"]; e = g[-1]["e"] + 0.15
        if i + 1 < len(cues): e = min(e, cues[i + 1][0]["s"] - 0.02)
        e = max(e, s + 1.0) if i + 1 == len(cues) or cues[i + 1][0]["s"] - s >= 1.0 else e
        txt = "\n".join(wrap([w["w"] for w in g])).replace("'", "’")
        lines += [str(i + 1), f"{ts(s)} --> {ts(e)}", txt, ""]
    pathlib.Path(sys.argv[1]).write_text("\n".join(lines))
    spoken = " ".join(w["w"] for w in words); cued = " ".join(w["w"] for g in cues for w in g)
    assert spoken == cued
    print(len(cues), "cues; min cue", round(min(min(g[-1]["e"], 1e9) - g[0]["s"] for g in cues), 2), "s")


if __name__ == "__main__":
    main()
