# Season planning and labour explainer

Regenerate with `bash build.sh` from this directory. Requires Node, headless Chromium, Python 3 with Pillow and NumPy, ffmpeg and ffprobe. The voice clips and word alignment files are included. To re-record, run `python3 tts.py season` with an authorised ElevenLabs CLI connection (eleven_v4 at normal speed). The code draws the scenes with the FAC Canvas engine, using hard cuts to avoid overlapping teaching text and generates the music bed, WebVTT captions and poster; it uses the three generated orchard illustrations from the module's assets. Font licences are included.

Use `bash build.sh --check-only` for layout validation and settled frames without a full render. No stock footage or external assets.
