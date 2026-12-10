#!/usr/bin/env python3
"""VO clips via ElevenLabs eleven_v4 /with-timestamps (normal speed, same voice + settings as using-ai-safely-nz).
usage: vo_gen.py <video-build-dir> [--only id,id]
Reads <dir>/vo/clips.json rows [scene, chapter, id, caption, tts]; writes vo/clips/<id>.mp3/.wav/.align.json + clips_meta.json."""
import array, base64, json, os, pathlib, subprocess, sys, tempfile, wave
J = pathlib.Path(sys.argv[1]).resolve()
CL = J / "vo" / "clips"; CL.mkdir(parents=True, exist_ok=True)
VOICE = "hp7ETPcMxGdsmsPtJd8I"; MODEL = "eleven_v4"
FF = os.path.expanduser("~/.local/bin/ffmpeg")
only = set(sys.argv[3].split(",")) if len(sys.argv) > 3 and sys.argv[2] == "--only" else None
rows = json.load(open(J / "vo" / "clips.json"))

def bounds(p):
    with wave.open(str(p)) as w:
        n = w.getnframes(); sr = w.getframerate(); a = array.array("h", w.readframes(n))
    thr = 0.01 * 32768; win = sr // 100
    act = [max(abs(x) for x in a[i:i + win]) > thr for i in range(0, n, win)]
    s = act.index(True); e = len(act) - act[::-1].index(True)
    return s * win / sr, min(e * win / sr, n / sr), n / sr

meta = []
for sid, ch, cid, cap, tts in rows:
    mp3, wav, al = CL / f"{cid}.mp3", CL / f"{cid}.wav", CL / f"{cid}.align.json"
    regen = (only is None and not mp3.exists()) or (only is not None and cid in only)
    if regen:
        body = {"text": tts, "model_id": MODEL, "voice_settings": {"stability": 0.5, "similarity_boost": 0.75}}
        with tempfile.NamedTemporaryFile("w", suffix=".json", delete=False, dir=J / "vo") as tf:
            json.dump(body, tf); bp = tf.name
        rp = bp + ".resp.json"
        try:
            subprocess.run(["eleven", "POST", f"/v1/text-to-speech/{VOICE}/with-timestamps", "--json", "@" + bp, "--out", rp], capture_output=True, text=True, check=True)
            resp = json.loads(pathlib.Path(rp).read_text())
        finally:
            for f in (bp, rp):
                if os.path.exists(f): os.remove(f)
        mp3.write_bytes(base64.b64decode(resp["audio_base64"]))
        al.write_text(json.dumps({"alignment": resp.get("alignment"), "normalized_alignment": resp.get("normalized_alignment")}, indent=1))
        subprocess.run([FF, "-v", "error", "-y", "-i", str(mp3), "-ac", "1", "-ar", "44100", str(wav)], check=True)
    s0, s1, tot = bounds(wav)
    meta.append({"scene": sid, "chapter": ch, "id": cid, "caption": cap, "tts": tts, "words": len(cap.split()),
                 "speech_start": round(s0, 4), "speech_end": round(s1, 4), "speech_dur": round(s1 - s0, 4), "file_dur": round(tot, 4)})
    print(f"[{'NEW ' if regen else 'KEEP'}] {cid} words={len(cap.split()):2d} speech={s1-s0:5.2f}s", flush=True)
(CL / "clips_meta.json").write_text(json.dumps(meta, indent=1))
sp = sum(m["speech_dur"] for m in meta); wd = sum(m["words"] for m in meta)
print(f"DONE {len(meta)} clips, {wd} words, {sp:.1f}s speech ({wd/(sp/60):.0f} wpm active)")
