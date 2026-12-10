#!/usr/bin/env python3
"""Narration clips: ElevenLabs eleven_v4, normal speed (no speed setting, no atempo), via
/with-timestamps so every clip has character timings for captions and card cues.
usage: python3 tools/vo_gen.py [--only s01a,s02b]   (run from this video dir; needs the `eleven` CLI + key)
Reads vo/script.json [[scene, clip, caption], ...]; writes vo/clips/<clip>.mp3 + .align.json,
and vo/clips/meta.json (speech bounds per clip). Spoken form comes from spoken() below."""
import base64, json, os, pathlib, re, subprocess, sys, tempfile, array, wave
J = pathlib.Path(__file__).resolve().parent.parent
VOICE, MODEL = "hp7ETPcMxGdsmsPtJd8I", "eleven_v4"   # same narrator + model as the using-ai-safely-nz videos
CLIPS = J / "vo/clips"; CLIPS.mkdir(parents=True, exist_ok=True)

SAY = [  # caption form -> spoken form (acronyms letter by letter, numbers as words)
    ("NCSC’s", "N C S C's"), ("NCSC", "N C S C"), ("CISA", "C I S A"), ("VPNs", "V P Ns"), ("VPN", "V P N"),
    (" US ", " U S "), (" IT ", " I T "), (" AI ", " A I "),
    ("about 186", "about one hundred and eighty-six"), ("1,821", "one thousand, eight hundred and twenty-one"), ("99,000", "ninety-nine thousand"),
    ("363", "three hundred and sixty-three"), ("187", "one hundred and eighty-seven"),
    ("245", "two hundred and forty-five"), ("337", "three hundred and thirty-seven"),
    ("9 December", "the ninth of December"), ("24 to 48", "twenty-four to forty-eight"),
    ("Windows 10", "Windows ten"), ("2016", "twenty sixteen"), ("2019", "twenty nineteen"),
    ("2023", "twenty twenty-three"), ("2024", "twenty twenty-four"), ("2025", "twenty twenty-five"),
    ("2026", "twenty twenty-six"), ("2027", "twenty twenty-seven"), ("’", "'"),
]
def spoken(cap):
    s = " " + cap + " "
    for a, b in SAY: s = s.replace(a, b)
    s = s.strip()
    return s[:1].upper() + s[1:]

def speech_bounds(wav_path):
    with wave.open(str(wav_path)) as w:
        n, sr = w.getnframes(), w.getframerate(); a = array.array("h", w.readframes(n))
    thr, win = 0.01 * 32768, sr // 100
    act = [max(abs(x) for x in a[i:i + win]) > thr for i in range(0, n, win)]
    s = act.index(True); e = len(act) - act[::-1].index(True)
    return s * win / sr, min(e * win / sr, n / sr), n / sr

def main():
    only = set(sys.argv[2].split(",")) if len(sys.argv) > 2 and sys.argv[1] == "--only" else None
    script = json.load(open(J / "vo/script.json"))
    meta = []
    for scene, cid, cap in script:
        tts = spoken(cap)
        mp3, wav, al = CLIPS / f"{cid}.mp3", CLIPS / f"{cid}.wav", CLIPS / f"{cid}.align.json"
        if (only is None and not mp3.exists()) or (only and cid in only):
            body = {"text": tts, "model_id": MODEL, "voice_settings": {"stability": 0.5, "similarity_boost": 0.75}}
            with tempfile.TemporaryDirectory() as td:
                bp, rp = f"{td}/b.json", f"{td}/r.json"
                json.dump(body, open(bp, "w"))
                subprocess.run(["eleven", "POST", f"/v1/text-to-speech/{VOICE}/with-timestamps", "--json", "@" + bp, "--out", rp],
                               capture_output=True, text=True, check=True)
                resp = json.load(open(rp))
            mp3.write_bytes(base64.b64decode(resp["audio_base64"]))
            al.write_text(json.dumps({"tts": tts, "alignment": resp.get("alignment")}, indent=1))
            print("NEW ", cid, tts, flush=True)
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(mp3), "-ac", "1", "-ar", "44100", str(wav)], check=True)
        s0, s1, tot = speech_bounds(wav)
        meta.append({"scene": scene, "id": cid, "caption": cap, "tts": tts, "speech_start": round(s0, 3),
                     "speech_end": round(s1, 3), "speech_dur": round(s1 - s0, 3), "file_dur": round(tot, 3)})
    (CLIPS / "meta.json").write_text(json.dumps(meta, indent=1, ensure_ascii=False))
    words = sum(len(m["caption"].split()) for m in meta); sp = sum(m["speech_dur"] for m in meta)
    print(f"{len(meta)} clips, {words} words, {sp:.1f}s speech ({words / sp * 60:.0f} wpm while speaking)")

if __name__ == "__main__":
    main()
