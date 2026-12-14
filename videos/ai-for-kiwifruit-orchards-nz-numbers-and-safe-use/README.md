# Regenerate the Numbers and safe use explainer

This module's video uses the existing FAC Canvas renderer, adapted to the kiwifruit module with original narration, diagrams and orchard illustrations. No outside footage or 3D assets. The lower half of the canvas is reserved for player captions and controls.

Requirements: Node 22+, Playwright Chromium (or set CHROME to a Chromium binary), Python 3 with Pillow and NumPy, ffmpeg and ffprobe. The committed ElevenLabs Paul eleven_v4 MP3s and timestamp JSONs are sufficient for a rebuild without an API key. Regenerate the narration with `python3 tts.py m4` only with authorised ElevenLabs access. Normal speed.

From this directory run `bash build.sh`. The MP4, VTT and poster are written to out/. The build also copies them to ../../modules/ai-for-kiwifruit-orchards-nz-numbers-and-safe-use/assets/. The hero is the generated checking-figures image cropped to 16:9. Run `bash build.sh --check-only` to inspect layout and settled stills without encoding.

See storyboard.md, vo-script.md and SOURCES.md. The source plates are regenerated from the checked-in module WebP illustrations. Fonts and their licence are inherited from the existing FAC renderer.
