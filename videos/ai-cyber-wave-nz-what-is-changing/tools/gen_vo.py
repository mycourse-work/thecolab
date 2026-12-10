#!/usr/bin/env python3
"""Generate VO clips with ElevenLabs eleven_v4 (normal speed, no speed setting, no atempo) via
/with-timestamps, so each clip has character timings for captions and card timing.
Same voice and settings as the using-ai-safely-nz videos (voice hp7ETPcMxGdsmsPtJd8I, stability 0.5,
similarity 0.75). Usage: gen_vo.py <video_dir> [--only id1,id2]
Writes vo/clips/<id>.mp3/.wav/.align.json and vo/clips/clips_meta.json."""
import array, base64, json, os, pathlib, subprocess, sys, tempfile, wave
J = pathlib.Path(sys.argv[1]).resolve()
sys.path.insert(0, str(J / "vo"))
from clips import CLIPS
CL = J / "vo" / "clips"; CL.mkdir(parents=True, exist_ok=True)
VOICE = "hp7ETPcMxGdsmsPtJd8I"; MODEL = "eleven_v4"
HEAVY = os.environ.get("HEAVY", "/home/kev/kev-data/cyber-courses/build/bin/heavy")
FFMPEG = os.environ.get("FFMPEG", "ffmpeg")
only = set(sys.argv[3].split(",")) if len(sys.argv) > 3 and sys.argv[2] == "--only" else None

def speech_bounds(p):
    with wave.open(str(p)) as w:
        n = w.getnframes(); sr = w.getframerate(); a = array.array("h", w.readframes(n))
    thr = 0.01 * 32768; win = sr // 100
    act = [max(abs(x) for x in a[i:i + win]) > thr for i in range(0, n, win)]
    s = act.index(True); e = len(act) - act[::-1].index(True)
    return s * win / sr, min(e * win / sr, n / sr), n / sr

meta = []
for sid, ch, cid, cap, tts in CLIPS:
    mp3, wav, al = CL / f"{cid}.mp3", CL / f"{cid}.wav", CL / f"{cid}.align.json"
    if (only is None and not al.exists()) or (only and cid in only):
        body = {"text": tts, "model_id": MODEL, "voice_settings": {"stability": 0.5, "similarity_boost": 0.75}}
        with tempfile.NamedTemporaryFile("w", suffix=".json", delete=False) as tf:
            json.dump(body, tf); bp = tf.name
        rp = bp + ".resp.json"
        try:
            subprocess.run(["eleven", "POST", f"/v1/text-to-speech/{VOICE}/with-timestamps", "--json", "@" + bp, "--out", rp],
                           capture_output=True, text=True, check=True)
            resp = json.loads(pathlib.Path(rp).read_text())
        finally:
            for f in (bp, rp):
                if os.path.exists(f): os.remove(f)
        mp3.write_bytes(base64.b64decode(resp["audio_base64"]))
        al.write_text(json.dumps({"alignment": resp.get("alignment"), "normalized_alignment": resp.get("normalized_alignment")}, indent=1))
        subprocess.run([HEAVY, FFMPEG, "-v", "error", "-y", "-i", str(mp3), "-ac", "1", "-ar", "44100", str(wav)], check=True)
        with open(J / "vo" / "chars.log", "a") as lf: lf.write(f"{cid} {MODEL} {len(tts)}\n")
        tag = "NEW "
    else:
        tag = "KEEP"
    s0, s1, tot = speech_bounds(wav)
    meta.append({"scene": sid, "chapter": ch, "id": cid, "caption": cap, "tts": tts, "words": len(cap.split()),
                 "speech_start": round(s0, 4), "speech_end": round(s1, 4), "speech_dur": round(s1 - s0, 4), "file_dur": round(tot, 4)})
    print(f"[{tag}] {cid} words={len(cap.split()):2d} speech={s1-s0:5.2f}s", flush=True)
(CL / "clips_meta.json").write_text(json.dumps(meta, indent=1))
sp = sum(m["speech_dur"] for m in meta); w = sum(m["words"] for m in meta)
print(f"DONE {len(meta)} clips, {w} words, {sp:.1f}s speech, {w/(sp/60):.0f} wpm active")
