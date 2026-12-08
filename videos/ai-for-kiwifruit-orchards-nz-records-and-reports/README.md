# Records and reports: regenerate the explainer

A single 16:9 explainer for the records-and-reports module of AI for NZ kiwifruit orchards. The renderer uses the Canvas 2D course explainer kit, in the caption-safe FAC convention: the teaching text remains above the native caption cue line and transport controls, with hard cuts between beats and short card entrances. The three chapter-opening pictures use the complete generated illustrations already in the module, without bottom ribbons or a baked-in progress bar. The body and status labels are sized for phone reading, and each reveal is timed to the ElevenLabs word alignment with a minimum two-second settled hold. No stock footage or external 3D models.

Requires Node 22+, headless Playwright Chromium, Python 3 with Pillow and NumPy, and ffmpeg/ffprobe on PATH. The checked-in voice clips and timestamp JSONs provide a complete offline rebuild. For new voice takes, run `python3 tts.py m1` with the authorised ElevenLabs CLI (Paul, eleven_v4, native speed). Do not use time stretching.

Run `bash build.sh` from this directory. It builds the MP4, WebVTT captions, poster and hero in the owning module's assets folder. `bash build.sh --check-only` runs the layouts and generates preview frames without exporting production assets. The automatic check samples every second plus beat boundaries, checking text size, safe area, contrast and overlap. Settled and 2-second frames are saved to qa/m1 for visual review.

The fonts are Playfair Display and Inter, with the OFL licence included. The soft-key score changes harmony by chapter, is equalised and ducked under speech, and resolves through the final visual hold. It is generated locally; the narration and examples are original for this module.
