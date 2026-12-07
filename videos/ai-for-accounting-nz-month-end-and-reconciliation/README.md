# Month-end and reconciliation explainer

Run `./build.sh` in this directory with Python 3, Node 22+, Playwright Chromium and FFmpeg on PATH. The build uses the checked-in narration takes (ElevenLabs eleven_v4, normal speed), draws the 12 storyboard scenes with the Colab Canvas kit, synthesises the music bed, and assembles the MP4, VTT and JPEG poster into the owning module. No API key or external footage is needed for a rebuild. The two generated images are copied from the module's assets.
On the lane host, the tested invocation is `CHROME=/usr/bin/google-chrome NODE_BIN=/usr/bin/node ./build.sh`.

`storyboard.json` contains the scene order, visual text, narration, and reveal times measured against narration. The build derives scene lengths from the takes, pads short holds and writes a frame-accurate timeline to `build/timing.json`.

To recreate the narration, with authorised ElevenLabs access, run `python3 tools/vo_tts.py 1 s01 s02 s03 s04 s05 s06 s07 s08 s09 s10 s11 s12` before building.

`vo/aligned-transcript.txt` is the speech recognition timing check of the fixed voice takes, reviewed against the script and corrected for punctuation and NZ spelling. The caption builder uses the reviewed phrase-level cue timings directly, with one line per cue (at most 42 characters, at least 1.19 seconds). If narration is replaced, regenerate and review that alignment before rebuilding.

For the QA fix, scene 9 retains the original take but trims at 13.35 seconds in the silence before its incorrect final sentence. No speed adjustment or regenerated voice is used; the remaining 11 takes are unchanged. If regenerating scene 9 from the corrected script, remove its trimEnd and realign the cues. The teaching region ends at y=742; retain the module-local 3:2 native video box and top-aligned 16:9 picture in video.md.
