#!/usr/bin/env python3
"""Generate narration clips with ElevenLabs eleven_v4 (normal speed, no speed setting) through the
/with-timestamps route, so every clip has character timings for captions and card timing.
Run from the video folder:  python3 tools/vo_gen.py [--only s03a,s05b] [--force]
Needs the `eleven` CLI (reads the API key itself). Existing clips are kept unless --force/--only.
Clip ids are <scene><a,b,c...>. Text spoken = the second string of each clip in vo/script.json."""
import base64, json, os, pathlib, subprocess, sys, tempfile
VOICE = "hp7ETPcMxGdsmsPtJd8I"   # same narrator as the using-ai-safely-nz videos
MODEL = "eleven_v4"
SETTINGS = {"stability": 0.5, "similarity_boost": 0.75}
root = pathlib.Path.cwd(); clips = root / "vo" / "clips"; clips.mkdir(parents=True, exist_ok=True)
script = json.loads((root / "vo" / "script.json").read_text())
only = set(sys.argv[sys.argv.index("--only") + 1].split(",")) if "--only" in sys.argv else None
force = "--force" in sys.argv
for sc in script["scenes"]:
    for i, (cap, tts) in enumerate(sc["clips"]):
        cid = f"{sc['id']}{'abcdefgh'[i]}"
        mp3, al = clips / f"{cid}.mp3", clips / f"{cid}.align.json"
        if mp3.exists() and al.exists() and not force and (only is None or cid not in only):
            continue
        if only is not None and cid not in only and mp3.exists():
            continue
        body = {"text": tts, "model_id": MODEL, "voice_settings": SETTINGS}
        with tempfile.TemporaryDirectory() as td:
            bp = os.path.join(td, "b.json"); rp = os.path.join(td, "r.json")
            json.dump(body, open(bp, "w"))
            subprocess.run(["eleven", "POST", f"/v1/text-to-speech/{VOICE}/with-timestamps", "--json", "@" + bp, "--out", rp], check=True, capture_output=True)
            r = json.load(open(rp))
        mp3.write_bytes(base64.b64decode(r["audio_base64"]))
        al.write_text(json.dumps({"tts": tts, "alignment": r.get("alignment")}, indent=1))
        print("made", cid, flush=True)
print("vo_gen done")
