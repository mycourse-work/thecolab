# How to rebuild this video (cyber-safe-society-nz-services-we-rely-on)

Everything needed to regenerate the lesson video is in this folder. Narration takes are checked in (vo/clips/*.mp3 with ElevenLabs character alignment in *.align.json), so a rebuild needs no API key.

Needs: Python 3 with numpy, Node 22+ with Playwright Chromium (tools/cdp.mjs launches it headless), FFmpeg on PATH.
On the shared build machine, prefix heavy steps with the slot wrapper: `HEAVY=/home/kev/kev-data/cyber-courses/build/bin/heavy ./build.sh ...`

- Full build: `./build.sh` (timeline -> music -> render every scene -> join -> mix -> mp4 + vtt + poster, copied into ../../modules/cyber-safe-society-nz-services-we-rely-on/assets/).
- Re-render one or more scenes, then re-join: `./build.sh s04 s07`
- Re-join only (after editing captions or the mix): `./build.sh join`
- Check a scene's layout without encoding: `node tools/render.mjs s04 --stills 2,5,9` (writes out/stills/, reports OFF-EDGE / OVERLAP / LOW-CONTRAST).

Files:
- vo/script.json: narration, one entry per scene, each clip = [caption text, text sent to TTS]. Acronyms are spelt out letter by letter in the TTS text (N C S C), years and numbers as words.
- tools/vo_gen.py: regenerates clips (ElevenLabs eleven_v4, normal speed, voice hp7ETPcMxGdsmsPtJd8I, with-timestamps route). `python3 tools/vo_gen.py --only s05b` remakes one clip. Needs ElevenLabs access through the `eleven` CLI.
- tools/timeline.py: places clips (0.5 s lead, 1.4 s between clips, 0.9 s tail; asserts no silence over 1.5 s), writes vo/lines.json and scenes/timing.js. Scenes time every entrance from narration words with `at(scene, 'phrase')` (lib/soc.js), so changing narration re-times the cards automatically; a removed cue word fails loudly.
- scenes/sNN.html: one Canvas 2D scene each (lib/style.js, lib/extra.js, lib/soc.js). storyboard.md is the spec.
- tools/music.py: code-generated calm bed (stdlib only). tools/mix.py: music at -31 dBFS RMS, ducked 9 dB under speech, 2-pass loudnorm to -14 LUFS / -2.5 dBTP (final AAC measures about -2 dBTP).
- tools/vtt.py: captions from the word timings (max 2 lines of 42 characters, protected phrases kept together).
- Photos: copied at build time from ../../modules/cyber-safe-society-nz-services-we-rely-on/assets/*.jpg into assets/img/.
