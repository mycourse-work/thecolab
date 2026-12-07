# Module 2 video source

From the job site to the report. 16:9, 1920 × 1080, 30 fps. Sixteen scenes with four chapters. Narration uses ElevenLabs eleven_v4 at normal speed, with the same voice as module 1. Final clips are included for a reproducible build. Captions in vo/captions.vtt are timed against recorded speech.

From this directory, run:

```sh
./build.sh
```

Requirements: Node.js 22+ (or compatible Bun runtime), Playwright Chromium, Python 3 with NumPy, FFmpeg and FFprobe. The four generated images are read from the parent module's assets directory. No media downloads or API keys are needed to rebuild from the final voices. Outputs: out/m2.mp4, out/m2-poster.jpg; captions: vo/captions.vtt. Put the three outputs in the parent module's assets directory as ai-for-trades-nz-module-2.mp4, ai-for-trades-nz-module-2-poster.jpg and ai-for-trades-nz-module-2.vtt.

The storyboard, scene data, renderer, narration, timing, final voice clips and music generator are alongside this README.
