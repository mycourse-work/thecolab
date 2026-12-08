# Module 3 video source

Run from this directory:

```sh
bash build.sh
```

Requires Python 3, Node >=22, Chromium (set CHROME if not in the Playwright cache), FFmpeg and FFprobe. The final recorded ElevenLabs eleven_v4 clips and character timestamps are included; no credentials are required for the build. The optional `python3 record.py` regenerates missing voice clips using the configured ElevenLabs CLI. If any clip is regenerated, re-transcribe it and update `word-timings.json` before rebuilding. The narration is played at original speed, with measured phrase pauses. Canvas style and original music generator are copied from the Colab explainer kit. The three original generated illustration PNGs are in the module assets folder, not external footage.

The build writes the MP4, poster and VTT into the companion module's assets directory. The storyboard holds the final narration, scene title and visual beat labels. The timeline script verifies the stored alignment and uses independently transcribed word timings from the final decoded voice clips (faster-whisper medium.en) for caption and visual cues. The render script uses Chromium Canvas 2D and 30 fps H.264, reusing settled frames.
