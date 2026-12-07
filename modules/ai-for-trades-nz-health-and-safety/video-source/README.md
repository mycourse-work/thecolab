# Module 3 video source

Keep safety decisions with people. 16:9, 1920 × 1080, 30 fps. Sixteen scenes across four chapters. Recorded narration uses ElevenLabs eleven_v4 at normal speed. The final voice clips are included for a reproducible build.

From this directory run:

```sh
./build.sh
```

Requirements: Node.js 22+, Playwright Chromium, Python 3 with NumPy, FFmpeg and FFprobe. Set NODE_BIN or CHROME to override the local executable paths if needed. The four generated photos are read from the parent module's assets. No media downloads or API keys are needed to rebuild from the final voices. Outputs: out/m3.mp4, out/m3-poster.jpg; captions: vo/captions.vtt. Copy these to the parent assets directory as ai-for-trades-nz-module-3.mp4, ai-for-trades-nz-module-3-poster.jpg and ai-for-trades-nz-module-3.vtt.

Sources, narration, storyboard, drawing code, timing, final voices and music generator are alongside this README.
