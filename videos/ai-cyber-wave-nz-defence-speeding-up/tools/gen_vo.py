#!/usr/bin/env python3
"""Generate VO clips with ElevenLabs eleven_v4 (normal speed, no speed setting, no atempo) via the
/with-timestamps route, so every clip carries character timings for captions and card cues.
Same narrator and settings as the using-ai-safely-nz videos (voice hp7ETPcMxGdsmsPtJd8I, stability 0.5,
similarity 0.75). Needs the `eleven` CLI (reads the key itself).
  python3 tools/gen_vo.py            # generate missing clips
  python3 tools/gen_vo.py s03b s05a  # regenerate these clips
Writes vo/clips/<id>.mp3 and vo/clips/<id>.align.json."""
import base64, json, os, pathlib, subprocess, sys, tempfile
ROOT = pathlib.Path(__file__).resolve().parent.parent
VOICE, MODEL = "hp7ETPcMxGdsmsPtJd8I", "eleven_v4"
clips = json.loads((ROOT / "vo/clips.json").read_text())
force = set(sys.argv[1:])
out = ROOT / "vo/clips"; out.mkdir(parents=True, exist_ok=True)
for sid, cid, cap, tts in clips:
    mp3 = out / f"{cid}.mp3"
    if mp3.exists() and cid not in force:
        continue
    body = {"text": tts, "model_id": MODEL, "voice_settings": {"stability": 0.5, "similarity_boost": 0.75}}
    with tempfile.TemporaryDirectory() as td:
        bp = pathlib.Path(td) / "b.json"; rp = pathlib.Path(td) / "r.json"
        bp.write_text(json.dumps(body))
        subprocess.run(["eleven", "POST", f"/v1/text-to-speech/{VOICE}/with-timestamps", "--json", "@" + str(bp), "--out", str(rp)], check=True, capture_output=True)
        resp = json.loads(rp.read_text())
    mp3.write_bytes(base64.b64decode(resp["audio_base64"]))
    (out / f"{cid}.align.json").write_text(json.dumps({"tts": tts, "alignment": resp.get("alignment"), "normalized_alignment": resp.get("normalized_alignment")}))
    print("made", cid, len(tts), "chars", flush=True)
