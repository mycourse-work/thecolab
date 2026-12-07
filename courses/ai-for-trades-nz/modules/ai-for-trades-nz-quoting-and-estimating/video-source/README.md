# Module 1 video source

Quote with checked facts. 16:9, 1920 × 1080, 30 fps. Sixteen scenes with four chapters. Recorded narration uses ElevenLabs eleven_v4 at normal speed. The final voice clips are included for a reproducible build. The captions in vo/captions.vtt were timed against the recorded speech and checked against the script.

From this directory, run:

```sh
./build.sh
```

Requirements: Node.js 22+ (or compatible Bun runtime), Playwright Chromium, Python 3 with NumPy, FFmpeg and FFprobe. The four generated images are read from the parent module's assets folder. No media downloads or API keys are needed to rebuild from the final voices. Outputs: out/m1.mp4, out/m1-poster.jpg; captions: vo/captions.vtt. Put the three outputs in the parent module's assets directory as ai-for-trades-nz-module-1.mp4, ai-for-trades-nz-module-1-poster.jpg, and ai-for-trades-nz-module-1.vtt.

Sources, scene captions, narration, scene drawing code, timing, original voices and music generator are alongside this README.
