#!/usr/bin/env python3
"""Build the timeline from the narration clips and their ElevenLabs character timings.

Pace comes from pauses, never from changing the voice speed: each clip is cut at sentence and
clause breaks (between words, using the character timings) and the pieces are placed with short
silences (every gap <= 1.5 s). Writes:
  build/timeline.json  scenes, audio segments (clip, source in/out, place), words with global times
  scenes/timeline.js   window.TL = { scenes: {sNN: {dur, words:[{w,s,e,clip}]}} } with scene-local times
Run from this video's folder: python3 tools/timeline.py"""
import json, pathlib, re

HERE = pathlib.Path(__file__).resolve().parent.parent
SCRIPT = json.loads((HERE / "script.json").read_text())
CFG = SCRIPT.get("timing", {})
LEAD = CFG.get("lead", 0.45)          # scene start -> first speech
GAP_SENT = CFG.get("gap_sentence", 1.4)
GAP_CLAUSE = CFG.get("gap_clause", 0.9)
GAP_CLIP = CFG.get("gap_clip", 1.4)    # between clips in one scene
GAP_SCENE = CFG.get("gap_scene", 1.45)  # last speech of a scene -> first speech of next scene
END_HOLD = CFG.get("end_hold", 3.0)
MIN_SCENE = CFG.get("min_scene", {})   # {sid: seconds}
EXTRA = CFG.get("extra_after", {})     # {clipid: extra seconds after that clip}
NUM = {"zero": "0", "one": "1", "two": "2", "three": "3", "four": "4", "five": "5", "six": "6", "seven": "7",
       "eight": "8", "nine": "9", "ten": "10", "oh": "0"}


def norm(w):
    return re.sub(r"[^\w$]+", "", w.lower().replace("’", "'").replace("'", ""))


def tts_words(al):
    ch, st, en = al["characters"], al["character_start_times_seconds"], al["character_end_times_seconds"]
    out, cur, s0, e0 = [], [], None, None
    for c, s, e in zip(ch, st, en):
        if c.isspace():
            if cur: out.append(["".join(cur), s0, e0]); cur = []
        else:
            if not cur: s0 = s
            cur.append(c); e0 = e
    if cur: out.append(["".join(cur), s0, e0])
    return out


def map_words(cap, tw):
    """Caption tokens -> times. Equal tokens match 1:1; runs that differ (NCSC vs N C S C,
    7726 vs seven seven two six) share the span of TTS tokens up to the next anchor."""
    ct = cap.split(); cn = [norm(x) for x in ct]; tn = [norm(x[0]) for x in tw]
    res = [None] * len(ct); i = j = 0
    while i < len(ct):
        if j < len(tw) and cn[i] == tn[j]:
            res[i] = (tw[j][1], tw[j][2]); i += 1; j += 1; continue
        # find next anchor (i2, j2) with cn[i2] == tn[j2]
        best = None
        for i2 in range(i + 1, len(ct) + 1):
            if i2 == len(ct): best = (len(ct), len(tw)); break
            for j2 in range(j + 1, len(tw)):
                if cn[i2] == tn[j2]: best = (i2, j2); break
            if best: break
        i2, j2 = best
        assert j2 > j, f"cannot align {ct[i:i2]} in {cap!r}"
        s, e = tw[j][1], tw[j2 - 1][2]; n = i2 - i
        for k in range(n):
            res[i + k] = (s + (e - s) * k / n, s + (e - s) * (k + 1) / n)
        i, j = i2, j2
    return [{"w": ct[k], "s": res[k][0], "e": res[k][1]} for k in range(len(ct))]


def pieces(words, cid):
    """Split a clip's words into pieces at sentence ends (always) and clause commas (if both sides >= 3 words)."""
    cuts, last = [], 0
    for k, w in enumerate(words[:-1]):
        t = w["w"]
        sent = bool(re.search(r"[.?!]$", t)) or (t.endswith(":") and k + 1 - last >= 5)  # short "Next:", "This week:", "remember the order:" stay joined
        clause = t.endswith(",") and k + 1 - last >= 4 and len(words) - k - 1 >= 4
        if sent or clause:
            cuts.append((k + 1, "sent" if sent else "clause")); last = k + 1
    out, a = [], 0
    for b, kind in cuts + [(len(words), "end")]:
        out.append({"words": words[a:b], "kind": kind}); a = b
    return out


def main():
    scenes, segs, allw = [], [], []
    order = []
    for sid, cid, cap, tts in SCRIPT["clips"]:
        if not order or order[-1][0] != sid: order.append((sid, []))
        order[-1][1].append((cid, cap))
    t = 0.0
    for si, (sid, clips) in enumerate(order):
        start = t
        t += LEAD
        for ci, (cid, cap) in enumerate(clips):
            al = json.loads((HERE / "vo/clips" / f"{cid}.align.json").read_text())["alignment"]
            tw = tts_words(al); words = map_words(cap, tw)
            ps = pieces(words, cid)
            for pi, p in enumerate(ps):
                ws = p["words"]
                # source window: from just before first word to just after last word (cut inside the silences)
                prev_end = ps[pi - 1]["words"][-1]["e"] if pi else 0.0
                nxt = ps[pi + 1]["words"][0]["s"] if pi + 1 < len(ps) else None
                src_in = max(0.0, (prev_end + ws[0]["s"]) / 2) if pi else max(0.0, ws[0]["s"] - 0.06)
                src_out = (ws[-1]["e"] + nxt) / 2 if nxt is not None else ws[-1]["e"] + 0.25
                at = t - (ws[0]["s"] - src_in)
                segs.append({"clip": cid, "src_in": round(src_in, 3), "src_out": round(src_out, 3), "at": round(at, 3)})
                for w in ws:
                    allw.append({"w": w["w"], "s": round(at + w["s"] - src_in, 3), "e": round(at + w["e"] - src_in, 3),
                                 "clip": cid, "scene": sid})
                t = at + (ws[-1]["e"] - src_in)
                if pi + 1 < len(ps):
                    t += GAP_SENT if p["kind"] == "sent" else GAP_CLAUSE
            t += EXTRA.get(cid, 0.0)
            if ci + 1 < len(clips): t += GAP_CLIP
        last = si + 1 == len(order)
        end = t + (END_HOLD if last else GAP_SCENE - LEAD)
        end = max(end, start + MIN_SCENE.get(sid, 0))
        end = round(round(end * 30) / 30, 4)  # whole frames
        scenes.append({"id": sid, "start": round(start, 4), "dur": round(end - start, 4)})
        t = end
    total = scenes[-1]["start"] + scenes[-1]["dur"]
    # gaps between consecutive words of speech
    gaps = [allw[k + 1]["s"] - allw[k]["e"] for k in range(len(allw) - 1)]
    nwords = len(allw)
    summary = {"total": round(total, 3), "words": nwords, "wpm": round(nwords / total * 60, 1), "max_gap": round(max(gaps), 3),
               "segments": len(segs)}
    out = HERE / "build"; out.mkdir(exist_ok=True)
    (out / "timeline.json").write_text(json.dumps({"summary": summary, "scenes": scenes, "segments": segs, "words": allw}, indent=1))
    tl = {"total": total, "scenes": {}}
    for s in scenes:
        tl["scenes"][s["id"]] = {"start": s["start"], "dur": s["dur"], "words": [
            {"w": w["w"], "s": round(w["s"] - s["start"], 3), "e": round(w["e"] - s["start"], 3), "clip": w["clip"]}
            for w in allw if w["scene"] == s["id"]]}
    (HERE / "scenes/timeline.js").write_text("window.TL = " + json.dumps(tl) + ";\n")
    print(json.dumps(summary))
    for s in scenes: print(s["id"], s["start"], s["dur"])


if __name__ == "__main__":
    main()
