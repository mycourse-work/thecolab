# Before you paste

Build from the checked-in source and recorded ElevenLabs eleven_v4 takes at normal speed:

    CHROME=/usr/bin/google-chrome ./build.sh

Requires Python 3, Node 22+ (override with NODE_BIN), Chromium or Chrome, and FFmpeg (defaults to ~/.local/bin/ffmpeg, override with FFMPEG). No API key is needed. The two generated photos are copied from the module's assets; the fonts, Canvas renderer, narration takes and music generator are included. The build uses a short temporary directory in the checkout root to avoid Chromium socket path limits and caps FFmpeg threads. Each long step has a 900-second timeout. It writes the MP4, VTT and JPEG poster to the owning module.

The storyboard is in storyboard.json and storyboard.md. The exact narration is in vo-script.md and vo/lines.json. The build calculates scene lengths and writes build/timing.json. The reviewed, word-timed Whisper alignment in vo/aligned-transcript.txt provides one natural-phrase cue per line, each at least 1.2 seconds. The builder verifies the cue durations and writes them without splitting phrases. If narration changes, regenerate the alignment and review the scene-local marker times.

The 1920 × 1080, 30 fps movie uses 104px titles, 88px body text and 64px labels, with 96px side margins. Content ends at y840. The lesson uses a top-aligned video in a 7:5 box, minimum height 225px, to leave native controls and captions room below the picture. Preserve those styles when integrating the course.

For a layout-only check, after running the build once, run `python3 tools/assemble.py --timing-only` and `/usr/bin/node tools/render-scenes.mjs --stills`, with CHROME and a short TMPDIR inside the checkout set.
