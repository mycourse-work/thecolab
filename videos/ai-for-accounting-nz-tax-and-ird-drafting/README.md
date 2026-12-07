# Tax and Inland Revenue drafting explainer

Run `./build.sh` in this directory with Python 3, Node 22+ (override /usr/bin/node with NODE_BIN), Playwright Chromium and BtbN FFmpeg 8.1 at ~/.local/bin/ffmpeg (override with FFMPEG) or a compatible FFmpeg binary. It uses the committed ElevenLabs eleven_v4 takes at normal speed, the Colab Canvas kit and the original music generator. The lesson photos are copied from the module. The video lesson uses a taller native player box to keep captions and controls below the teaching content on phones. No external footage or API key is required for a rebuild.

`storyboard.json` holds the scene sequence, visual text and narration. `vo/beats.json` and `vo/hero-beats.json` hold the cue-aligned times of each row and banner. Only action rows have check marks. The build calculates clip timings from the fixed voice takes, renders the scenes, joins H.264 video and mixed AAC audio and copies the MP4, VTT and poster into the module. `vo/aligned-transcript.txt` records checked caption timings for these takes.

To recreate the narration with authorised ElevenLabs access, run `python3 tools/vo_tts.py 1 s01 s02 s03 s04 s05 s06 s07 s08 s09 s10 s11 s12 s13 s14 s15`. If voice takes change, review the transcript and retime the phrase-aligned caption and row/banner cues before building.
