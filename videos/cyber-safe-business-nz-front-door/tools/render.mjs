// Render one scene to video, or write stills + a layout check.
//   node tools/render.mjs scene1                 -> out/scenes/scene1.mp4 (W x H from lib/style.js, 30 fps, H.264)
//   node tools/render.mjs scene1 --stills 1,4,7.5 -> out/stills/scene1-t1.png ... + layout report (exit 1 on problems)
//   --gl swiftshader   for Three.js scenes on thebeast (egl = real GPU on omarchy). Keep ONE mode per video:
//                      the modes draw different pixels. Default off = --disable-gpu (2D only, fastest).
import { spawn } from 'node:child_process';
import { writeFile, mkdir } from 'node:fs/promises';
import { resolve } from 'node:path';
import { serve, launch, arg } from './cdp.mjs';

const ROOT = resolve(new URL('..', import.meta.url).pathname);
const args = process.argv.slice(2);
const name = args[0];
if (!name) throw new Error('usage: render.mjs sceneN [--stills t,t,...]');
const stills = arg(args, '--stills');
const FPS = 30;
// frame size + vertical text margin come from lib/style.js (W, H, optional CHECK_MARGIN_Y), so 9:16 jobs just re-theme style.js
const styleSrc = (await import('node:fs')).readFileSync(`${ROOT}/lib/style.js`, 'utf8');
const W = +(styleSrc.match(/export const W = (\d+)/) || [0, 1920])[1], H = +(styleSrc.match(/H = (\d+)/) || [0, 1080])[1];
const MY = +(styleSrc.match(/export const CHECK_MARGIN_Y = (\d+)/) || [0, 40])[1];

const srv = await serve(ROOT);
const gl = arg(args, '--gl', process.env.CHROME_GL || 'off');
if (gl !== 'off') console.log(`${name}: GL mode ${gl}`);
const chrome = await launch({ gl });
let code = 0;
try {
	const page = await chrome.newPage(W, H);
	await page.goto(`${srv.url}/scenes/${name}.html`);
	await page.eval(`(async () => { for (let i = 0; i < 3000 && !window.__ready; i++) await new Promise((r) => setTimeout(r, 20)); if (!window.__ready) throw new Error('scene never set window.__ready'); return 1; })()`);
	const dur = await page.eval('window.SCENE.duration');
	if (stills) {
		await mkdir(`${ROOT}/out/stills`, { recursive: true });
		for (const t of stills.split(',').map(Number)) {
			await writeFile(`${ROOT}/out/stills/${name}-t${t}.png`, await page.frame(t));
			const issues = await page.eval(`(${checkLayout.toString()})(window.__boxes, ${W}, ${H}, ${MY})`);
			issues.push(...await page.eval(`(${checkBand.toString()})()`));
			console.log(`${name} t=${t}: ${issues.length ? issues.join(' | ') : 'layout ok'}`);
			if (issues.length) code = 1;
		}
	} else {
		await mkdir(`${ROOT}/out/scenes`, { recursive: true });
		const out = `${ROOT}/out/scenes/${name}.mp4`;
		const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'png', '-i', '-',
			'-c:v', 'libx264', '-preset', 'medium', '-crf', '18', '-pix_fmt', 'yuv420p', '-r', String(FPS), out], { stdio: ['pipe', 'inherit', 'inherit'] });
		const n = Math.round(dur * FPS);
		for (let i = 0; i < n; i++) {
			const png = await page.frame(i / FPS);
			if (!ff.stdin.write(png)) await new Promise((r) => ff.stdin.once('drain', r));
		}
		ff.stdin.end();
		code = await new Promise((r) => ff.on('close', r));
		console.log(`${name}: ${n} frames -> ${out} (ffmpeg exit ${code})`);
	}
} finally {
	await chrome.close();
	srv.close();
}
process.exit(code);

// runs in the page: text off the edge, text overlapping text, low contrast, over max width
function checkLayout(boxes, W = 1920, H = 1080, MY = 40) {
	const out = [];
	const lum = (hex) => {
		const v = hex.replace('#', '').match(/../g).map((h) => parseInt(h, 16) / 255).map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
		return 0.2126 * v[0] + 0.7152 * v[1] + 0.0722 * v[2];
	};
	const ratio = (a, b) => { try { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); } catch { return 99; } };
	for (const b of boxes) {
		if (b.x < 60 || b.y < MY || b.x + b.w > W - 60 || b.y + b.h > H - MY) out.push(`OFF-EDGE "${b.str}" [${b.x | 0},${b.y | 0},${b.w | 0}x${b.h | 0}]`);
		if (b.maxW && b.w > b.maxW + 1) out.push(`TOO-WIDE "${b.str}"`);
		if (/^#[0-9a-f]{6}$/i.test(b.color) && /^#[0-9a-f]{6}$/i.test(b.bg) && ratio(b.color, b.bg) < 4.5) out.push(`LOW-CONTRAST "${b.str}" ${ratio(b.color, b.bg).toFixed(2)}`);
	}
	for (let i = 0; i < boxes.length; i++) for (let j = i + 1; j < boxes.length; j++) {
		const a = boxes[i], b = boxes[j];
		const ox = Math.min(a.x + a.w, b.x + b.w) - Math.max(a.x, b.x), oy = Math.min(a.y + a.h, b.y + b.h) - Math.max(a.y, b.y);
		if (ox > 2 && oy > 4) out.push(`OVERLAP "${a.str}" x "${b.str}"`);
	}
	return out;
}

// runs in the page (DECISIONS-R4 S): in a scene with a source line, nothing but the source line may be drawn in
// y 724-810. Checks text boxes and the pixels (anything not the cream background outside the source line's box;
// tolerance covers the film grain).
function checkBand() {
	if (!window.__sourceBand) return [];
	const out = [], boxes = window.__boxes;
	for (const b of boxes) if (b.tag !== 'source' && b.y + b.h > 724 && b.y < 810) out.push(`BAND text "${b.str}" [y ${b.y | 0}-${(b.y + b.h) | 0}]`);
	const src = boxes.filter((b) => b.tag === 'source').concat(window.__srcBoxes || []); // incl. lines mid cross-fade
	const cv = document.querySelector('canvas'), c = cv.getContext('2d');
	const d = c.getImageData(0, 724, cv.width, 86).data, bg = [0xF4, 0xF1, 0xEA];
	let bad = 0, ex = null;
	for (let y = 0; y < 86; y++) for (let x = 0; x < cv.width; x++) {
		const i = (y * cv.width + x) * 4;
		if (Math.abs(d[i] - bg[0]) + Math.abs(d[i + 1] - bg[1]) + Math.abs(d[i + 2] - bg[2]) < 40) continue;
		if (src.some((b) => x >= b.x - 4 && x <= b.x + b.w + 4 && y + 724 >= 736 && y + 724 <= 806)) continue;
		bad++; if (!ex) ex = [x, y + 724];
	}
	if (bad > 30) out.push(`BAND pixels ${bad} not background (first at ${ex})`);
	return out;
}
