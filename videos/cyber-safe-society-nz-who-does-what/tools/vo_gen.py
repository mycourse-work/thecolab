#!/usr/bin/env python3
"""Generate narration clips with ElevenLabs eleven_v4 at normal speed (no speed setting, no atempo),
via /with-timestamps so every clip carries character-level timings for captions and card timing.

Run from this video's folder:  python3 tools/vo_gen.py            (only clips that are missing)
                               python3 tools/vo_gen.py s04a s05b  (regenerate these)
Needs the `eleven` CLI (reads the API key itself). Writes vo/clips/<id>.mp3 and <id>.align.json.
Same narrator and settings as the using-ai-safely-nz videos: voice hp7ETPcMxGdsmsPtJd8I,
stability 0.5, similarity_boost 0.75."""
import base64, json, os, pathlib, subprocess, sys, tempfile

HERE = pathlib.Path(__file__).resolve().parent.parent
VOICE = os.environ.get("VOICE", "hp7ETPcMxGdsmsPtJd8I")
MODEL = "eleven_v4"
CLIPS = HERE / "vo" / "clips"


def gen(cid, tts):
    body = {"text": tts, "model_id": MODEL, "voice_settings": {"stability": 0.5, "similarity_boost": 0.75}}
    with tempfile.TemporaryDirectory() as td:
        bp = pathlib.Path(td) / "body.json"; rp = pathlib.Path(td) / "resp.json"
        bp.write_text(json.dumps(body))
        subprocess.run(["eleven", "POST", f"/v1/text-to-speech/{VOICE}/with-timestamps", "--json", "@" + str(bp),
                        "--out", str(rp)], check=True, capture_output=True, text=True)
        resp = json.loads(rp.read_text())
    (CLIPS / f"{cid}.mp3").write_bytes(base64.b64decode(resp["audio_base64"]))
    (CLIPS / f"{cid}.align.json").write_text(json.dumps({"tts": tts, "alignment": resp.get("alignment"),
                                                          "normalized_alignment": resp.get("normalized_alignment")}))
    print("generated", cid, flush=True)


def main():
    CLIPS.mkdir(parents=True, exist_ok=True)
    script = json.loads((HERE / "script.json").read_text())
    only = set(sys.argv[1:])
    for sid, cid, cap, tts in script["clips"]:
        have = (CLIPS / f"{cid}.mp3").exists() and (CLIPS / f"{cid}.align.json").exists()
        stale = have and json.loads((CLIPS / f"{cid}.align.json").read_text()).get("tts") != tts
        if cid in only or not have or stale:
            gen(cid, tts)


if __name__ == "__main__":
    main()
