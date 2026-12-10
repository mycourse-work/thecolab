# What each of us can do (video source)

Lesson video for the module `modules/cyber-safe-society-nz-what-we-can-do`. Everything needed to rebuild it is in this folder.

## Rebuild
`./build.sh` re-renders every scene and writes the MP4, VTT captions and poster into the module's `assets/`.
`./build.sh s04 s05` re-renders only those scenes, then re-joins and re-mixes (the other scene renders are reused from `out/scenes/`).
Needs Python 3 with numpy, Node 22+ (`NODEBIN=/usr/bin/node` by default), Playwright Chromium and FFmpeg. No API key is needed:
the narration clips are checked in under `vo/clips/`. On the shared build machine, run heavy steps through the slot queue:
`HEAVY=/home/kev/kev-data/cyber-courses/build/bin/heavy ./build.sh`.

## How it fits together
- `script.json`: every narration clip: scene id, clip id, caption text (what is shown and spoken), TTS text (acronyms spelled
  out letter by letter, numbers written as spoken).
- `tools/vo_gen.py`: makes missing or changed clips with ElevenLabs `eleven_v4` at normal speed (no speed setting, no atempo),
  same narrator and settings as the using-ai-safely-nz videos, via /with-timestamps so each clip has character timings.
- `tools/timeline.py`: cuts clips at sentence and clause breaks and places them with short pauses (every gap <= 1.5 s) to reach
  teaching pace. Writes `build/timeline.json` and `scenes/timeline.js` (scene lengths and the time each word is spoken).
- `scenes/sNN.html`: one Canvas 2D scene each, using `lib/style.js` (TheColab kit) and `lib/soc.js` (shared helpers). Cards are
  timed to words with `at(SID, 'word')`, so changing narration re-times the cards automatically.
- `tools/render.mjs`: renders a scene (`--stills t,t` for stills plus a layout check). `tools/music.py`: stdlib music bed.
  `tools/mix.py`: narration over music, 9 dB ducking. `tools/vtt.py`: captions from the word timings.
- `storyboard.md`: the scene plan and the exact on-screen text.

## To change a line of narration
Edit the clip in `script.json`, run `python3 tools/vo_gen.py <clip id>` (needs ElevenLabs access), then `./build.sh <scene ids>`.
Check `build/timeline.txt` for the words-per-minute and the longest pause.

## Provenance
- Narration: ElevenLabs `eleven_v4`, voice hp7ETPcMxGdsmsPtJd8I, generated 11 Dec 2026.
- Photos (l4-family-help.png, l4-club-treasurer.png): generated with GPT Image through kev-image on 11 Dec 2026; stored once, in the module's `assets/`, and
  copied here by `build.sh`.
- Music: synthesised by `tools/music.py` (no samples).
- Fonts: Inter and Playfair Display (SIL Open Font License). Logo: TheColab.
