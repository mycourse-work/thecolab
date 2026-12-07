# Client communication explainer

Run `./build.sh` in this directory with Python 3, Node 22+, Playwright Chromium and FFmpeg on PATH. The build uses the checked-in narration takes (ElevenLabs eleven_v4, normal speed), draws the 12 storyboard scenes with the Colab Canvas kit, synthesises the music bed, and assembles the MP4, VTT and JPEG poster into the owning module. No API key or external footage is needed for a rebuild. The two generated images are copied from the module's assets.

`storyboard.json` contains the scene order, visual text and narration. The build derives scene lengths from the takes, pads short holds, and writes a frame-accurate timeline to `build/timing.json`.

To recreate the narration, with authorised ElevenLabs access, run `python3 tools/vo_tts.py 1 s01 s02 s03 s04 s05 s06 s07 s08 s09 s10 s11 s12` before building.

`vo/aligned-transcript.txt` is the speech recognition timing check of the fixed voice takes, reviewed against the script and corrected for punctuation and NZ spelling. The caption builder uses these measured segment timings (splitting them into single-line cues for narrow native players). If narration is replaced, regenerate and review that alignment before rebuilding.

The movie is 1920×1080. The module's video element uses a 3:2 box with a 225 px minimum height, top-aligned 16:9 picture and a matching background: this leaves native controls room below the picture without cropping or stretching it. Teaching content reaches y=742, leaving the bottom 30% of the actual movie clear. Body copy is 76–84 px, heading size 120 px and labels 50 px. Native controls in a bare 16:9 player (without the module styling) can lift captions into the picture at narrow widths, so test with the published lesson's video markup. Checklist `tickAt` values are scene-local seconds derived from the fixed narration alignment, and the renderer encodes each tick at its own frame boundary. To check the layout without encoding, run `python3 tools/assemble.py --timing-only && node tools/render-scenes.mjs --stills`.
