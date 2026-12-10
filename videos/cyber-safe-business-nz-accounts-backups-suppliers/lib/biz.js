// Shared helpers for the cyber-safe-business-nz lesson videos (lane B).
// Every reveal is keyed to a spoken word: at('word') returns the scene-local start time of that word,
// read from scenes/timing.js (generated from the measured narration by tools/vo.py timeline).
import * as S from './style.js';
import * as E from './extra.js';
import { T } from '../scenes/timing.js';

export const C = S.C;
export const ST = E.STATUS;
export const CH = ['Logins', 'Backups', 'Suppliers', 'This week'];
export const LESSON = 3;
export const CONTENT_BOTTOM = 790; // keep every content box above this (captions + player controls below)
export const SOURCE_INK = '#34424F';

const norm = (w) => w.toLowerCase().replace(/[^a-z0-9']/g, '');

export async function scene(id) {
	await E.setup();
	const sc = T[id];
	if (!sc) throw new Error('no timing for ' + id);
	window.SCENE = { duration: sc.dur };
	const at = (word, n = 1, lead = 0.15) => {
		let k = 0;
		for (const [w, s] of sc.words) if (norm(w) === norm(word) && ++k === n) return Math.max(0, s - lead);
		throw new Error(`${id}: word "${word}" #${n} not in narration`);
	};
	return { D: sc.dur, at, chapter: sc.chapter, words: sc.words };
}

// header: eyebrow (chapter name), title, chapter pills, source note top-right (26 px)
export function header(title, t, chapter, source, eyebrow) {
	const p = 0.88 + 0.12 * S.ease.out(S.seg(t, 0, 0.35));
	S.text(('Lesson ' + LESSON + ' · ' + (eyebrow || CH[chapter - 1])).toUpperCase(), 120, 80, { size: 30, color: C.accent, alpha: p, tag: 'eyebrow' });
	S.text(curly(title), 120, 160, { kind: 'display', size: 64, color: C.ink, alpha: p, tag: 'headline' });
	const ctx = S.getCtx();
	for (let i = 0; i < 4; i++) {
		ctx.beginPath();
		ctx.roundRect(1656 + i * 38, 58, i === chapter - 1 ? 30 : 14, 10, 5);
		ctx.fillStyle = i === chapter - 1 ? C.accent : C.lineStrong;
		ctx.fill();
	}
	// source + date: 34 px dark slate (>= 7:1 on the cream), right-aligned on the eyebrow line, clear of the chapter pills
	if (source) S.text(curly(source), 1620, 84, { kind: 'bodyReg', size: 34, color: SOURCE_INK, alpha: p, tag: 'source' , align: 'right' });
}

export const appear = S.appear;
export const ease = S.ease;
export const seg = S.seg;
export const curly = (s) => String(s).replace(/'/g, '\u2019');
export const text = (str, x, y, o) => S.text(curly(str), x, y, o);
export const card = S.card;

// numbered badge circle
export function num(n, cx, cy, r, fill, alpha = 1, fg = '#FFFFFF') {
	const ctx = S.getCtx();
	ctx.save(); ctx.globalAlpha *= alpha;
	ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fillStyle = fill; ctx.fill();
	ctx.restore();
	S.text(String(n), cx, cy + r * 0.05, { kind: 'body', size: Math.round(r * 1.05), color: fg, align: 'center', baseline: 'middle', alpha, bg: fill, tag: 'num' });
}

// check mark drawn with progress p
export function tick(cx, cy, s, p, col = ST.safe.solid) {
	const ctx = S.getCtx();
	if (p <= 0) return;
	ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = s * 0.16; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
	ctx.beginPath();
	const pts = [[-0.45, 0.02], [-0.12, 0.34], [0.48, -0.36]];
	const L1 = 0.5, q = Math.min(1, p);
	ctx.moveTo(cx + pts[0][0] * s, cy + pts[0][1] * s);
	if (q < L1) { const u = q / L1; ctx.lineTo(cx + (pts[0][0] + (pts[1][0] - pts[0][0]) * u) * s, cy + (pts[0][1] + (pts[1][1] - pts[0][1]) * u) * s); }
	else { ctx.lineTo(cx + pts[1][0] * s, cy + pts[1][1] * s); const u = (q - L1) / (1 - L1); ctx.lineTo(cx + (pts[1][0] + (pts[2][0] - pts[1][0]) * u) * s, cy + (pts[1][1] + (pts[2][1] - pts[1][1]) * u) * s); }
	ctx.stroke(); ctx.restore();
}

export async function photo(name) { return E.loadImage(new URL(`../assets/${name}`, import.meta.url).href); }
export const photoCard = E.photoCard;
export const wrap = S.wrap;
export const logo = S.logoCorner;
export const begin = S.begin;
export const getCtx = S.getCtx;

// paragraph of wrapped lines; returns bottom y
export function para(str, x, y, maxW, o = {}) {
	const size = o.size || 40, lh = o.lh || size * 1.3;
	const lines = S.wrap(str, o.kind || 'bodyReg', size, maxW);
	lines.forEach((ln, i) => S.text(ln, x, y + i * lh, { kind: o.kind || 'bodyReg', size, color: o.color || C.ink, alpha: o.alpha ?? 1, bg: o.bg, align: o.align }));
	return y + lines.length * lh;
}

// fade the whole frame to the background over the last d seconds (scene-to-scene dissolve through the page colour)
export function fadeOut(t, D, d = 0.4) {
	const k = S.ease.inOut(S.seg(t, D - d, D));
	if (k <= 0) return;
	const ctx = S.getCtx(); ctx.save(); ctx.globalAlpha = k; ctx.fillStyle = C.bg; ctx.fillRect(0, 0, 1920, 1080); ctx.restore();
}

// scene-to-scene dissolve through the page colour: fade in over the first d s (not on the first scene)
// and out over the last d s, so no scene change is a hard cut
export function fadeIO(t, D, d = 0.2, first = false) {
	const kin = first ? 0 : 1 - S.ease.inOut(S.seg(t, 0, d));
	const kout = S.ease.inOut(S.seg(t, D - d, D));
	const k = Math.max(kin, kout);
	if (k <= 0) return;
	const ctx = S.getCtx(); ctx.save(); ctx.globalAlpha = k; ctx.fillStyle = C.bg; ctx.fillRect(0, 0, 1920, 1080); ctx.restore();
}
