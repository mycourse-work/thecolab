// Build the Module 4 explainer, WebVTT, poster JPG, and run automated layout QA.
// Usage: /usr/bin/node tools/video/build_lesson.mjs m4 [--check-only]
import { readFileSync, writeFileSync, mkdirSync, readdirSync } from 'node:fs';
import { spawn, execFileSync } from 'node:child_process';
import { resolve, join } from 'node:path';
import { serve, launch } from './cdp.mjs';

const ROOT = resolve(new URL('.', import.meta.url).pathname);
const args = process.argv.slice(2);
const lid = args[0];
if (!lid) throw new Error('Usage: build_lesson.mjs m4 [--check-only]');
const CHECK_ONLY = args.includes('--check-only');

const META = { m4: { lesson: 'Module 4', title: 'Numbers and safe use', outBase: 'ai-for-kiwifruit-orchards-nz-numbers-and-safe-use', posterAt: 2.2 } };
const meta = META[lid];
if (!meta) throw new Error(`Unknown lesson id: ${lid}`);

const FPS = 30;
const voDir = join(ROOT, 'vo', lid);
const buildDir = join(ROOT, 'build', lid);
const outDir = join(ROOT, 'out');
const qaDir = join(ROOT, 'qa', lid);
mkdirSync(buildDir, { recursive: true });
mkdirSync(outDir, { recursive: true });
mkdirSync(qaDir, { recursive: true });

function parseWords(al) {
  const ws = []; let cur = null;
  al.characters.forEach((ch, i) => {
    if (/\s/.test(ch)) { if (cur) ws.push(cur); cur = null; return; }
    if (!cur) cur = { w: '', s: al.character_start_times_seconds[i] };
    cur.w += ch; cur.e = al.character_end_times_seconds[i];
  });
  if (cur) ws.push(cur);
  return ws;
}

const cleanCaptionWord = (w) => w
  .replace(/\bA-I\b/g, 'AI')
  .replace(/\bA\.I\./g, 'AI')
  .replace(/\bP-D-Fs\b/g, 'PDFs')
  .replace(/\bP-D-F\b/g, 'PDF')
  .replace(/\bC-S-Vs\b/g, 'CSVs')
  .replace(/\bC-S-V\b/g, 'CSV');

const jsonFiles = readdirSync(voDir).filter((f) => /^\d+\.json$/.test(f)).sort();
let t = 0;
const beats = jsonFiles.map((f, i) => {
  const j = JSON.parse(readFileSync(join(voDir, f), 'utf8'));
  const ws = parseWords(j.alignment);
  const speech = ws[ws.length - 1].e;
  const lead = i === 0 ? 0.75 : 0.35;
  const tail = i === jsonFiles.length - 1 ? 2.6 : 0.45;
  const dur = lead + speech + tail;
  const beat = {
    idx: i,
    text: j.text,
    start: t,
    dur,
    voAt: t + lead,
    speech,
    localWords: ws.map((w) => ({ w: cleanCaptionWord(w.w), s: lead + w.s, e: lead + w.e })),
    words: ws.map((w) => ({ w: cleanCaptionWord(w.w), s: t + lead + w.s, e: t + lead + w.e })),
  };
  t += dur;
  return beat;
});
const total = Math.ceil(t * FPS) / FPS;
const TL = { id: lid, lesson: meta.lesson, title: meta.title, total, beats };
writeFileSync(join(buildDir, 'timeline.json'), JSON.stringify(TL, null, 1));

function buildVtt() {
  const all = beats.flatMap((b) => b.words);
  const cues = []; let cur = [];
  const textLen = (ws) => ws.map((w) => w.w).join(' ').length;
  for (let i = 0; i < all.length; i++) {
    const w = all[i];
    cur.push(w);
    const next = all[i + 1];
    const endPunct = /[.?!]$/.test(w.w);
    const gapNext = next ? next.s - w.e : 9;
    const nextWordLen = next ? next.w.length + 1 : 0;
    const isLastWordOfSentence = next && /[.?!]$/.test(next.w);
    if (endPunct || gapNext > 0.65) {
      cues.push(cur); cur = [];
    } else if (textLen(cur) > 68 && !isLastWordOfSentence) {
      cues.push(cur); cur = [];
    } else if (textLen(cur) + nextWordLen > 78 && !isLastWordOfSentence) {
      cues.push(cur); cur = [];
    } else if (textLen(cur) > 36 && /[,;:]$/.test(w.w) && !isLastWordOfSentence) {
      cues.push(cur); cur = [];
    }
  }
  if (cur.length) cues.push(cur);

  const merged = [];
  for (const c of cues) {
    if (c.length === 1 && merged.length && textLen(merged[merged.length - 1]) + c[0].w.length + 1 <= 84) {
      merged[merged.length - 1].push(...c);
    } else {
      merged.push(c);
    }
  }

  const ts = (x) => {
    const h = Math.floor(x / 3600), m = Math.floor(x / 60) % 60, s = (x % 60).toFixed(3).padStart(6, '0');
    return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${s}`;
  };
  const lines = ['WEBVTT', ''];
  merged.forEach((c, i) => {
    const text = c.map((w) => w.w).join(' ').replace(/\bA I\b/g, 'AI').replace(/Chat G P T/g,'ChatGPT')
      .replace(/June twenty twenty-five Kiwiflier/g, 'June 2025 Kiwiflier')
      .replace(/Gold three/g, 'Gold3')
      .replace(/seventeen dollars fifty-six/g, '$17.56')
      .replace(/five dollars seventy-five/g, '$5.75')
      .replace(/eleven dollars eighty-one/g, '$11.81')
      .replace(/fourteen thousand four hundred and sixty-nine/g, '14,469');
    let body = text;
    if (text.length > 42) {
      const mid = text.length / 2;
      let best = -1;
      for (let k = 0; k < text.length; k++) {
        if (text[k] === ' ' && (best < 0 || Math.abs(k - mid) < Math.abs(best - mid))) best = k;
      }
      if (best > 0) body = text.slice(0, best) + '\n' + text.slice(best + 1);
    }
    const end = Math.min(c[c.length - 1].e + 0.35, merged[i + 1] ? merged[i + 1][0].s - 0.02 : total);
    lines.push(`${ts(c[0].s)} --> ${ts(end)} line:61%`, body, '');
  });
  return lines.join('\n');
}

writeFileSync(join(outDir, `${meta.outBase}.vtt`), buildVtt());

function checkBoxes(boxes, allText = []) {
  const issues = [];
  const lum = (hex) => {
    const v = hex.replace('#', '').match(/../g).map((h) => parseInt(h, 16) / 255)
      .map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
    return 0.2126 * v[0] + 0.7152 * v[1] + 0.0722 * v[2];
  };
  const contrast = (a, b) => {
    try { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); }
    catch { return 99; }
  };
  for (const t of allText) {
    if (t.px < 44) issues.push(`TOO-SMALL "${t.str}" (${t.px}px < 44px)`);
  }
  for (const b of boxes) {
    if (b.x < 68 || b.x + b.w > 1852 || b.y < 20 || b.y + b.h > 550) {
      issues.push(`SAFE-ZONE "${b.str}" [${b.x | 0},${b.y | 0} -> ${(b.x + b.w) | 0},${(b.y + b.h) | 0}]`);
    }
    if (b.container) {
      const c = b.container;
      if (b.x < c.x + 6 || b.x + b.w > c.x + c.w - 6 || b.y < c.y + 4 || b.y + b.h > c.y + c.h - 4) {
        issues.push(`CARD-OVERFLOW "${b.str}" box=[${b.x | 0},${b.y | 0},${(b.x + b.w) | 0},${(b.y + b.h) | 0}] card=[${c.x | 0},${c.y | 0},${(c.x + c.w) | 0},${(c.y + c.h) | 0}]`);
      }
    }
    if (/^#[0-9a-f]{6}$/i.test(b.color) && /^#[0-9a-f]{6}$/i.test(b.bg)) {
      const r = contrast(b.color, b.bg);
      const minR = b.px >= 60 ? 3.0 : 4.5;
      if (r < minR) issues.push(`LOW-CONTRAST "${b.str}" ${r.toFixed(2)} (${b.color} on ${b.bg})`);
    }
  }
  for (let i = 0; i < boxes.length; i++) {
    for (let j = i + 1; j < boxes.length; j++) {
      const a = boxes[i], b = boxes[j];
      const ox = Math.min(a.x + a.w, b.x + b.w) - Math.max(a.x, b.x);
      const oy = Math.min(a.y + a.h, b.y + b.h) - Math.max(a.y, b.y);
      if (ox > 4 && oy > 5) issues.push(`OVERLAP "${a.str}" x "${b.str}" (${ox | 0}x${oy | 0})`);
    }
  }
  return issues;
}

const srv = await serve(ROOT);
const chrome = await launch({ gl: 'off' });
let exitCode = 0;

try {
  const page = await chrome.newPage(1920, 1080);
  await page.goto(`${srv.url}/stage.html?lesson=${lid}`);
  const initRes = await page.eval(`window.setupLesson(${JSON.stringify(TL)})`);
  console.log(`${lid}: loaded (${initRes.scenes} scenes, ${total.toFixed(2)}s)`);

  const sampleSet = new Set();
  for (let s = 0; s < total; s += 1) sampleSet.add(Number(s.toFixed(2)));
  for (const b of beats) {
    sampleSet.add(Number((b.start + 0.05).toFixed(2)));
    sampleSet.add(Number((b.start + b.dur - 0.15).toFixed(2)));
  }
  const sampleTimes = [...sampleSet].sort((a, b) => a - b);

  const allHits = [];
  for (const st of sampleTimes) {
    const res = await page.eval(`(() => { window.renderAt(${st}); return { boxes: window.__boxes, allText: window.__allText }; })()`);
    const hits = checkBoxes(res.boxes, res.allText);
    if (hits.length) allHits.push({ t: st, hits });
  }
  writeFileSync(join(qaDir, 'layout-check.json'), JSON.stringify({ lesson: lid, total, checked: sampleTimes.length, hits: allHits }, null, 2));
  if (allHits.length) {
    console.log(`${lid}: LAYOUT ISSUES (${allHits.length} frames):`);
    for (const h of allHits.slice(0, 25)) console.log(`  t=${h.t.toFixed(2)}s: ${h.hits.join(' | ')}`);
    exitCode = 1;
  } else {
    console.log(`${lid}: layout check CLEAN across all ${sampleTimes.length} sampled frames (0 issues)`);
  }

  for (const b of beats) {
    const st = Number((b.start + b.dur - 0.30).toFixed(2));
    const [b64] = await page.eval(`window.grabFrames([${st}], 0.92)`);
    writeFileSync(join(qaDir, `scene-${String(b.idx).padStart(2, '0')}-settled.jpg`), Buffer.from(b64, 'base64'));
  }

  const [posterB64] = await page.eval(`window.grabFrames([${meta.posterAt}], 0.94)`);
  writeFileSync(join(outDir, `${meta.outBase}-poster.jpg`), Buffer.from(posterB64, 'base64'));

  if (!CHECK_ONLY && exitCode === 0) {
    // Always use --continuous music bed
    const mixArgs = [join(ROOT, 'mix.py'), join(buildDir, 'timeline.json'), voDir, join(buildDir, 'mix.wav'), '--continuous'];
    execFileSync('python3', mixArgs, { stdio: 'inherit' });

    const outMp4 = join(outDir, `${meta.outBase}.mp4`);
    const ff = spawn('ffmpeg', [
      '-y', '-loglevel', 'error',
      '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'mjpeg', '-i', '-',
      '-i', join(buildDir, 'mix.wav'),
      '-c:v', 'libx264', '-preset', 'medium', '-threads', '4', '-crf', '22', '-pix_fmt', 'yuv420p', '-r', String(FPS),
      '-c:a', 'aac', '-b:a', '192k', '-shortest', '-movflags', '+faststart',
      outMp4,
    ], { stdio: ['pipe', 'inherit', 'inherit'] });

    const N = Math.round(total * FPS);
    const t0 = Date.now();
    for (let f = 0; f < N; f += 20) {
      const ts = [];
      for (let k = f; k < Math.min(N, f + 20); k++) ts.push(k / FPS);
      const imgs = await page.eval(`window.grabFrames(${JSON.stringify(ts)}, 0.92)`);
      for (const b64 of imgs) {
        if (!ff.stdin.write(Buffer.from(b64, 'base64'))) {
          await new Promise((r) => ff.stdin.once('drain', r));
        }
      }
      if (f % 600 === 0) {
        process.stdout.write(`${lid}: ${f}/${N} (${((Date.now() - t0) / 1000).toFixed(0)}s)\n`);
      }
    }
    ff.stdin.end();
    await new Promise((ok, no) => ff.on('close', (c) => (c === 0 ? ok() : no(new Error(`ffmpeg exited ${c}`)))));
    console.log(`${lid}: rendered ${outMp4} (${total.toFixed(2)}s, ${N} frames in ${((Date.now() - t0) / 1000).toFixed(1)}s)`);
  }
} finally {
  await chrome.close();
  srv.close();
}

process.exit(exitCode);
