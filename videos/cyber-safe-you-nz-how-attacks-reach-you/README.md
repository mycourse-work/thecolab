# How attacks actually reach you: lesson video source

Run `./build.sh` in this folder. It rebuilds the 1920×1080 MP4, the WebVTT captions and the poster from the checked-in narration takes, and copies them into `modules/cyber-safe-you-nz-how-attacks-reach-you/assets/`. No API key or downloads are needed.

How it fits together:

- `vo/clips.json`: the narration script. Each row is `[scene, chapter, clip id, caption text, text sent to the voice]`. The voice text spells acronyms letter by letter ("N C S C") and numbers in words.
- `vo/clips/*.mp3` + `*.align.json`: the ElevenLabs `eleven_v4` takes (normal speed, same voice and settings as the using-ai-safely-nz videos) with their character timings from the `with-timestamps` endpoint. To re-record a line, run `python3 tools/vo_gen.py . --only s07b` (needs authorised ElevenLabs access through the `eleven` CLI).
- `tools/timeline.py`: splits each take at its own punctuation pauses and spaces the pieces (gaps in `vo/gaps.txt`, never over 1.5 s) to reach teaching pace without slowing the voice. Writes `vo/lines.json` (word timings) and `scenes/timing.js`.
- `scenes/all.js`: every scene, drawn on Canvas 2D with `lib/style.js` (TheColab theme), `lib/extra.js` and `lib/cy.js`. Cards enter on their spoken words through `cue(scene, phrase)`. `scenes/sNN.html` are one-line wrappers that `tools/render.mjs` renders (`node tools/render.mjs s03 --stills 5,20` writes stills and a layout check).
- `tools/assemble.sh`: music bed (`tools/music.py`, generated, no samples), ducked mix (`tools/mix.py`), two-pass loudness to −14 LUFS with a limiter, joins the scene MP4s, builds captions from the word timings (`tools/vtt.py`) and the poster.
- `tools/qa_frames.py`: frame-QA extraction (a frame every 2 s plus each scene's settled frame, and 390 px phone copies).

Re-render one scene and re-join: `node tools/render.mjs s07 && ./tools/assemble.sh . cyber-safe-you-nz-how-attacks-reach-you`.

Content stays above y≈800 so player controls and captions never cover it. The photos in `assets/img/` were generated for this lesson with GPT Image (see SOURCES.md).
