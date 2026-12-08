# Biosecurity and compliance explainer

A 16:9, 15-beat explainer about checking authorised sources and preparing audit evidence. The source follows the farm course Canvas style, with native WebVTT cues at line 61% and the bottom of the picture reserved for captions and player controls.

Requirements: Node 22+ at /usr/bin/node (or the existing local node binary), Playwright Chromium, Python 3 with Pillow and NumPy, and ffmpeg / ffprobe on PATH.

From this directory, run `bash build.sh` to rebuild the MP4, poster, hero and captions and copy them to the module's assets directory. This uses the three generated orchard, office and packhouse illustrations already checked in with the module. The script creates local copies of these illustrations. It generates a new timing file and captions from the included voice alignment records, checks layout at the start, middle and settled portion of every scene, then renders and mixes the original music bed. No API key or remote footage is required.

The included VO is ElevenLabs Paul, eleven_v4, normal speed. Only if re-recording, remove the corresponding voice clip and alignment JSON, then run `python3 tts.py` with an authorised `eleven` CLI. Do not alter playback speed.

The Inter and FAC Serif (renamed Playfair Display) subsets are identical to those in the existing FAC module, with the SIL Open Font License included alongside the fonts. The generated illustrations are illustrative, not records of actual orchard events.
