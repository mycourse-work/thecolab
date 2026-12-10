#!/usr/bin/env python3
"""Narration, timeline and captions for one lesson video. Run from the video dir.

  python3 tools/vo.py gen [clipId ...]   ElevenLabs eleven_v4 /with-timestamps -> vo/clips/<id>.mp3 + .align.json
                                        (needs the `eleven` CLI with authorised access; skips clips whose text is unchanged)
  python3 tools/vo.py timeline          vo/clips -> vo/lines.json (word times) + scenes/timing.js (durations, word times)
  python3 tools/vo.py vtt OUT.vtt       captions from the word times (never from the script alone)
  python3 tools/vo.py mix               lays the clips on music.wav, ducks the bed, writes out/mix.wav (-14 LUFS, -2.0 dBTP, two-pass)

storyboard.json holds the spoken text ("clips"). Caption text is what is shown; TTS text is derived with PHRASES
so acronyms are read letter by letter and numbers are spoken the NZ way.
"""
import base64, hashlib, json, os, pathlib, re, subprocess, sys, tempfile, wave, array

ROOT = pathlib.Path.cwd()
SB = json.loads((ROOT / "storyboard.json").read_text())
CLIPS = ROOT / "vo" / "clips"
VOICE = "hp7ETPcMxGdsmsPtJd8I"   # same narrator as the using-ai-safely-nz videos
MODEL = "eleven_v4"              # normal speed, no speed setting, never atempo
SETTINGS = {"stability": 0.5, "similarity_boost": 0.75}
FFMPEG = os.environ.get("FFMPEG", "ffmpeg")

# caption phrase -> spoken phrase (whole words, punctuation kept outside)
PHRASES = [
    ("ncsc.govt.nz/report", "N C S C dot govt dot N Z slash report"),
    ("0800 114 115", "oh eight hundred, one one four, one one five"),
    ("9 December 2026", "the ninth of December, twenty twenty-six"),
    ("NCSC's", "N C S C's"), ("NCSC", "N C S C"), ("CISA's", "C I S A's"), ("CISA", "C I S A"),
    ("MFA", "M F A"), ("IT", "I T"), ("OPC", "O P C"), ("NotifyUs", "Notify Us"),
    ("111", "one one one"), ("72", "seventy-two"), ("21", "twenty-one"), ("10", "ten"), ("9", "nine"), ("7", "seven"),

]
MUSIC_GAIN = 0.45  # music bed well under the voice (ducked a further 9 dB while speaking)
LEAD, GAP, TAIL = 0.30, 1.33, 1.05   # r3: 0.15 s moved from scene lead to tail (same boundary silence, longer last-card hold)


def norm(w):
    return re.sub(r"[^\w']", "", w.lower().replace("’", "'"))


def to_tts(cap):
    out = cap
    for a, b in PHRASES:
        out = re.sub(r"(?<![\w-])" + re.escape(a) + r"(?![\w-])", b, out)
    return out


def clips():
    for s in SB["scenes"]:
        for k, cap in enumerate(s["clips"]):
            yield s, f"{s['id']}{chr(97 + k)}", cap


def gen(only):
    CLIPS.mkdir(parents=True, exist_ok=True)
    for s, cid, cap in clips():
        tts = to_tts(cap)
        h = hashlib.sha1((MODEL + VOICE + json.dumps(SETTINGS) + tts).encode()).hexdigest()[:12]
        meta_p = CLIPS / f"{cid}.align.json"
        if meta_p.exists() and json.loads(meta_p.read_text()).get("hash") == h and not (only and cid in only):
            continue
        if only and cid not in only and meta_p.exists():
            continue
        body = {"text": tts, "model_id": MODEL, "voice_settings": SETTINGS}
        with tempfile.TemporaryDirectory() as td:
            bp, rp = f"{td}/b.json", f"{td}/r.json"
            pathlib.Path(bp).write_text(json.dumps(body))
            subprocess.run(["eleven", "POST", f"/v1/text-to-speech/{VOICE}/with-timestamps", "--json", "@" + bp, "--out", rp], check=True, capture_output=True)
            r = json.loads(pathlib.Path(rp).read_text())
        (CLIPS / f"{cid}.mp3").write_bytes(base64.b64decode(r["audio_base64"]))
        meta_p.write_text(json.dumps({"hash": h, "caption": cap, "tts": tts, "alignment": r["alignment"]}, indent=1))
        print("gen", cid, tts)


def wav_bounds(mp3):
    raw = subprocess.run([FFMPEG, "-v", "error", "-i", str(mp3), "-ac", "1", "-ar", "44100", "-f", "s16le", "-"], capture_output=True, check=True).stdout
    a = array.array("h", raw)
    win = 441
    act = [max(abs(x) for x in a[i:i + win]) > 0.01 * 32768 for i in range(0, len(a) - win, win)]
    s = act.index(True); e = len(act) - act[::-1].index(True)
    return s * 0.01, e * 0.01, len(a) / 44100


def tts_words(al):
    words, cur, ws, we = [], "", None, None
    for ch, s, e in zip(al["characters"], al["character_start_times_seconds"], al["character_end_times_seconds"]):
        if ch.isspace():
            if cur: words.append((cur, ws, we)); cur = ""
        else:
            if not cur: ws = s
            cur += ch; we = e
    if cur: words.append((cur, ws, we))
    return words


def align(cap, tw):
    """map caption words to spoken-word times using PHRASES spans"""
    ct = cap.split(); out = []; i = j = 0
    spans = [(a.split(), b.split()) for a, b in PHRASES]
    while i < len(ct):
        done = False
        for a, b in sorted(spans, key=lambda x: -len(x[0])):
            if [norm(x) for x in ct[i:i + len(a)]] == [norm(x) for x in a] and [norm(x[0]) for x in tw[j:j + len(b)]] == [norm(x) for x in b]:
                for k in range(len(a)):
                    out.append({"w": ct[i + k], "s": tw[j][1], "e": tw[j + len(b) - 1][2]})
                i += len(a); j += len(b); done = True; break
        if done: continue
        assert j < len(tw) and norm(ct[i]) == norm(tw[j][0]), f"align mismatch {ct[i]!r} vs {tw[j][0] if j < len(tw) else None!r} in {cap!r}"
        out.append({"w": ct[i], "s": tw[j][1], "e": tw[j][2]}); i += 1; j += 1
    assert j == len(tw), f"unused spoken words {tw[j:]} in {cap!r}"
    return out


P_SENT = float(os.environ.get("P_SENT", 1.38))   # total silence after . ? : ! (voice pause trimmed)
P_COMMA = float(os.environ.get("P_COMMA", 1.0))  # total silence after , ;
MAX_SIL = 1.45


def envelope(mp3):
    raw = subprocess.run([FFMPEG, "-v", "error", "-i", str(mp3), "-ac", "1", "-ar", "44100", "-f", "s16le", "-"], capture_output=True, check=True).stdout
    a = array.array("h", raw)
    return [max(abs(x) for x in a[i:i + 441]) for i in range(0, len(a) - 441, 441)]  # 10 ms frames


def segments(cid, words, env, s0, s1):
    """split one take at punctuation: returns [(file_a, file_b, word_idx_a, word_idx_b, extra_pause_after)]"""
    cuts = []
    for k in range(len(words) - 1):
        tail = words[k]["w"][-1]
        if tail in ".?:!,;":
            a, b = words[k]["e"], words[k + 1]["s"]
            lo, hi = int(max(a - 0.03, 0) * 100), int((b + 0.03) * 100) + 1
            seg = env[lo:hi] or [0]
            q = lo + min(range(len(seg)), key=lambda i: seg[i])
            if seg[q - lo] > 0.02 * max(env):   # no natural pause here: don't cut inside running speech
                continue
            cuts.append((q / 100, k, P_SENT if tail in ".?:!" else P_COMMA))
    out = []; fa = max(s0 - 0.05, 0); wa = 0
    for t, k, p in cuts:
        out.append((fa, t, wa, k, p)); fa = t; wa = k + 1
    out.append((fa, s1 + 0.12, wa, len(words) - 1, 0))
    return out


def timeline():
    t = 0.0; scenes = []; extra = SB.get("holds", {}); leads = SB.get("leads", {})
    for s in SB["scenes"]:
        # leads (r4 QA, as lesson 3): per-scene start lead (default LEAD). With a hold added to the scene before, the cut
        # moves later in the same pause and every voice segment keeps its absolute time (s14: "This week:" plays over
        # the end of s13, the cut sits in the pause after "week:", so closing row 1 can arrive on "print")
        pos = leads.get(s["id"], LEAD); cl = []
        for k, cap in enumerate(s["clips"]):
            cid = f"{s['id']}{chr(97 + k)}"
            m = json.loads((CLIPS / f"{cid}.align.json").read_text())
            assert m["caption"] == cap, f"{cid} text changed: run gen"
            env = envelope(CLIPS / f"{cid}.mp3")
            act = [i for i, v in enumerate(env) if v > 0.01 * 32768]
            s0, s1 = act[0] / 100, (act[-1] + 1) / 100
            if k: pos += GAP
            words = align(cap, tts_words(m["alignment"]))
            segs = []
            thr = 0.02 * max(env)
            for fa, fb, wa, wb, pause in segments(cid, words, env, s0, s1):
                act = [i for i in range(int(fa * 100), min(int(fb * 100) + 1, len(env))) if env[i] > thr]
                if act:   # trim the voice's own silence so `pause` is the whole gap
                    fa, fb = max(fa, act[0] / 100 - 0.04), min(fb, (act[-1] + 1) / 100 + 0.06)
                off = pos - fa
                for w in words[wa:wb + 1]:
                    w["s"] = round(off + w["s"], 3); w["e"] = round(off + w["e"], 3)
                segs.append({"file": [round(fa, 3), round(fb, 3)], "at": round(pos, 3)})
                pos += (fb - fa) + pause
            cl.append({"id": cid, "caption": cap, "tts": m["tts"], "segments": segs,
                       "speech": [words[0]["s"], words[-1]["e"]], "words": words})
        dur = round(pos + TAIL + extra.get(s["id"], 0), 2)
        dur = round(round(dur * 30) / 30, 4)
        scenes.append({"id": s["id"], "chapter": s["chapter"], "start": round(t, 4), "dur": dur, "clips": cl})
        t = round(t + dur, 4)
    (ROOT / "vo" / "lines.json").write_text(json.dumps(scenes, indent=1))
    js = {sc["id"]: {"dur": sc["dur"], "chapter": sc["chapter"], "words": [[w["w"], w["s"], w["e"]] for c in sc["clips"] for w in c["words"]]} for sc in scenes}
    (ROOT / "scenes" / "timing.js").write_text("// generated by tools/vo.py timeline from the measured narration\nexport const T = " + json.dumps(js) + ";\nexport const TOTAL = " + str(t) + ";\n")
    allw = [(sc["start"] + w["s"], sc["start"] + w["e"]) for sc in scenes for c in sc["clips"] for w in c["words"]]
    gaps = [b[0] - a[1] for a, b in zip(allw, allw[1:])]
    nw = len(allw)
    print(f"total {t:.2f}s, words {nw}, wpm {nw / (t / 60):.1f}, max word gap {max(gaps):.2f}s (cap {MAX_SIL}), scenes {len(scenes)}")
    for sc in scenes: print(f"  {sc['id']} start {sc['start']:7.2f} dur {sc['dur']:6.2f}")
    assert max(gaps) <= 1.6, "silence gap too long"


def gaps():
    """real silences between placed narration, measured from the audio (2% of clip peak), not the alignment"""
    L = json.loads((ROOT / "vo" / "lines.json").read_text()); spans = []
    for sc in L:
        for c in sc["clips"]:
            env = envelope(CLIPS / f"{c['id']}.mp3"); thr = 0.02 * max(env)
            for sg in c["segments"]:
                fa, fb = sg["file"]; act = [i for i in range(int(fa * 100), min(int(fb * 100) + 1, len(env))) if env[i] > thr]
                if act: spans.append((sc["start"] + sg["at"] + act[0] / 100 - fa, sc["start"] + sg["at"] + (act[-1] + 1) / 100 - fa))
    spans.sort(); g = sorted(((b[0] - a[1], round(a[1], 1)) for a, b in zip(spans, spans[1:])), reverse=True)
    print("longest silences (s, at):", [(round(x, 2), t) for x, t in g[:5]])
    return g[0][0]


PROTECT = ["New Zealand", "Privacy Act", "Privacy Commissioner", "0800 114 115", "9 December 2026", "Own Your Online", "The Colab", "multi-factor authentication", "remote-support tools", "IT provider", "finance systems", "72 hours", "cloud services", "social media"]


def wrap2(words, n=42):
    txt = " ".join(words)
    if len(txt) <= n: return [txt]
    best = None
    for k in range(1, len(words)):
        a, b = " ".join(words[:k]), " ".join(words[k:])
        if len(a) > n or len(b) > n: continue
        if any(p in txt and p not in a and p not in b for p in PROTECT): continue
        sc = abs(len(a) - len(b)) - (10 if a[-1] in ",.:;?" else 0)
        if best is None or sc < best[0]: best = (sc, [a, b])
    return best[1] if best else None


def vtt(out):
    scenes = json.loads((ROOT / "vo" / "lines.json").read_text())
    cues = []
    for sc in scenes:
        for c in sc["clips"]:
            ws = [dict(w, s=w["s"] + sc["start"], e=w["e"] + sc["start"]) for w in c["words"]]
            # greedy chunks: break at sentence/comma ends, max 2 lines of 42
            i = 0
            while i < len(ws):
                j = i + 1; last_ok = None; last_punct = None; last_sent = None
                while j <= len(ws):
                    if wrap2([w["w"] for w in ws[i:j]]) is None: break
                    last_ok = j
                    if ws[j - 1]["w"][-1] in ".,:;?" and j - i >= 3: last_punct = j
                    if ws[j - 1]["w"][-1] in ".:?" and j - i >= 2: last_sent = j
                    if j < len(ws) and ws[j]["s"] - ws[j - 1]["s"] > 2.2 and j - i >= 2: break   # long pause (onset to onset): end the cue here
                    j += 1
                k = last_ok if last_ok == len(ws) else (last_sent or last_punct or last_ok)
                rest = len(ws) - k
                if 0 < rest <= 3 and k - i >= 6: k -= (4 - rest)   # no one- to three-word tail cues (r3)
                cues.append({"s": ws[i]["s"], "e": ws[k - 1]["e"], "lines": wrap2([w["w"] for w in ws[i:k]])})
                i = k
            cues[-1]["e"] += 0.25
    for a, b in zip(cues, cues[1:]):
        if b["s"] - a["e"] < 0.3: a["e"] = max(a["e"], b["s"] - 0.04)
        a["e"] = min(a["e"], b["s"] - 0.04)
    for c in cues:
        if c["e"] - c["s"] < 1.0: c["e"] = c["s"] + 1.0
    for a, b in zip(cues, cues[1:]):
        a["e"] = min(a["e"], b["s"] - 0.04)
    f = lambda x: f"{int(x // 3600):02d}:{int(x % 3600 // 60):02d}:{x % 60:06.3f}"
    lines = ["WEBVTT", ""]
    for n, c in enumerate(cues, 1):
        lines += [str(n), f"{f(c['s'])} --> {f(c['e'])}", *[l.replace("'", "’") for l in c["lines"]], ""]
    pathlib.Path(out).write_text("\n".join(lines))
    spoken = " ".join(c["caption"] for sc in scenes for c in sc["clips"]).split()
    shown = " ".join(l for c in cues for l in c["lines"]).replace("’", "'").split()
    assert spoken == shown, "caption words differ from narration"
    print(f"{out}: {len(cues)} cues, min {min(c['e'] - c['s'] for c in cues):.2f}s")


def mix():
    import numpy as np
    scenes = json.loads((ROOT / "vo" / "lines.json").read_text())
    total = scenes[-1]["start"] + scenes[-1]["dur"]
    SR = 48000; N = int(round(total * SR))
    def load(p, ch):
        raw = subprocess.run([FFMPEG, "-v", "error", "-i", str(p), "-ac", str(ch), "-ar", str(SR), "-f", "f32le", "-"], capture_output=True, check=True).stdout
        return np.frombuffer(raw, np.float32).reshape(-1, ch)
    music = load(ROOT / "music.wav", 2)[:N]
    if len(music) < N: music = np.vstack([music, np.zeros((N - len(music), 2), np.float32)])
    vo = np.zeros(N, np.float32); g = np.ones(N, np.float32); t = np.arange(N) / SR
    for sc in scenes:
        for c in sc["clips"]:
            a = load(CLIPS / f"{c['id']}.mp3", 1)[:, 0]
            for sg in c["segments"]:
                fa, fb = int(sg["file"][0] * SR), min(int(sg["file"][1] * SR), len(a))
                seg = a[fa:fb].copy(); f = min(600, len(seg) // 4)   # r4: 12.5 ms fades at every join (DECISIONS-R4 N)
                seg[:f] *= np.linspace(0, 1, f); seg[len(seg) - f:] *= np.linspace(1, 0, f)
                i = int(round((sc["start"] + sg["at"]) * SR)); n = min(len(seg), N - i); vo[i:i + n] += seg[:n]
            on, off = sc["start"] + c["speech"][0], sc["start"] + c["speech"][1]
            d = np.clip(np.minimum((t - (on - 0.5)) / 0.25, ((off + 0.8) - t) / 0.55), 0, 1)
            g = np.minimum(g, 1 - (1 - 10 ** (-9 / 20)) * d)
    m = MUSIC_GAIN * music * g[:, None] + vo[:, None]
    (ROOT / "out").mkdir(exist_ok=True)
    pre = ROOT / "out" / "mix-pre.wav"
    with wave.open(str(pre), "wb") as w:
        w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
        w.writeframes((np.clip(m, -1, 1) * 32767).astype("<i2").tobytes())
    # two-pass loudnorm to -14 LUFS integrated, true peak -2.0 dBTP (DECISIONS item 10: -14 LUFS, TP <= -1.0)
    LN = "loudnorm=I=-14:TP=-2.0:LRA=11"   # -2.0 leaves margin for the AAC encode (measured -1.1 dBTP with -1.5)
    r = subprocess.run([FFMPEG, "-hide_banner", "-nostats", "-i", str(pre), "-af", LN + ":print_format=json", "-f", "null", "-"], capture_output=True, text=True, check=True)
    js = json.loads(r.stderr[r.stderr.rindex("{"):r.stderr.rindex("}") + 1])
    LN2 = LN + f":measured_I={js['input_i']}:measured_TP={js['input_tp']}:measured_LRA={js['input_lra']}:measured_thresh={js['input_thresh']}:offset={js['target_offset']}:linear=true"
    subprocess.run([FFMPEG, "-v", "error", "-y", "-i", str(pre), "-af", LN2, "-ar", str(SR), str(ROOT / "out" / "mix.wav")], check=True)
    print("out/mix.wav", round(total, 2), "s")


if __name__ == "__main__":
    cmd = sys.argv[1]
    if cmd == "gen": gen(set(sys.argv[2:]))
    elif cmd == "timeline": timeline()
    elif cmd == "vtt": vtt(sys.argv[2])
    elif cmd == "mix": mix()
    elif cmd == "gaps": gaps()
    elif cmd == "tts":
        for s, cid, cap in clips(): print(cid, "|", to_tts(cap))
