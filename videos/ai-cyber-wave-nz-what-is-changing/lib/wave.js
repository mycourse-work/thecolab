// Shared helpers for the ai-cyber-wave-nz videos (lane A). Canvas 2D, 1920x1080, TheColab theme.
// Rules baked in (from the M1 QA lessons): body text >= 36 px, titles >= 44 px, all teaching content above
// y = 800 (captions sit over the player bar), source + date top-right at a readable 26 px, cards enter on
// their words (timed from the ElevenLabs word timestamps in scenes/durations.js).
import * as S from './style.js';
import * as E from './extra.js';
import { DURATIONS, WORDS } from '../scenes/durations.js';

export const { C, ease, seg, appear, clamp, lerp } = S;
export { S, E };
export const RED = { bg: '#FDECEC', fg: '#8E1B1B', bd: '#DC8585', solid: '#B91C1C' };
export const GREEN = { bg: '#E7F3EB', fg: '#1F5130', bd: '#7FBC94', solid: '#2F6F44' };
export const AMBER = { bg: '#FEF4E2', fg: '#7C3E06', bd: '#E2AC55', solid: '#B45309' };

const norm = (w) => w.toLowerCase().replace(/[’']/g, "'").replace(/[“”"]/g, '').replace(/^[^\w$]+|[^\w$]+$/g, '');

// start time (scene-local seconds) of the first word of `phrase` (nth match)
export function wordAt(sid, phrase, nth = 0) {
	const ws = WORDS[sid]; const p = phrase.split(/\s+/).map(norm);
	let hit = 0;
	for (let i = 0; i + p.length <= ws.length; i++) {
		if (p.every((x, k) => norm(ws[i + k][0]) === x)) { if (hit++ === nth) return ws[i][1]; }
	}
	throw new Error(`phrase not found in ${sid}: ${phrase}`);
}
export function wordEnd(sid, phrase, nth = 0) {
	const ws = WORDS[sid]; const p = phrase.split(/\s+/).map(norm);
	let hit = 0;
	for (let i = 0; i + p.length <= ws.length; i++) {
		if (p.every((x, k) => norm(ws[i + k][0]) === x)) { if (hit++ === nth) return ws[i + p.length - 1][2]; }
	}
	throw new Error(`phrase not found in ${sid}: ${phrase}`);
}

export async function init(sid) {
	await E.setup();
	const D = DURATIONS[sid];
	window.SCENE = { duration: D };
	return { D, at: (p, n) => wordAt(sid, p, n), end: (p, n) => wordEnd(sid, p, n) };
}

// eyebrow + display title, chapter pills top-right; returns y below the title
export function header(eyebrow, title, t, ch, nCh = 3, o = {}) {
	const a = o.alpha ?? 1;
	const p = a * (0.85 + 0.15 * ease.out(seg(t, 0, 0.4)));
	S.text(eyebrow.toUpperCase(), 120, 92, { size: 30, color: C.accent, alpha: p, tag: 'eyebrow' });
	const size = o.size || 66;
	const lines = S.wrap(title, 'display', size, o.maxW || 1060);
	lines.forEach((ln, i) => S.text(ln, 120, 176 + i * (size + 10), { kind: 'display', size, color: C.ink, alpha: p, tag: 'headline' }));
	const ctx = S.getCtx();
	ctx.save(); ctx.globalAlpha = p;
	const ws = Array.from({ length: nCh }, (_, i) => (i === ch - 1 ? 30 : 12));
	let bx = 1800 - ws.reduce((a, b) => a + b, 0) - 12 * (nCh - 1);
	for (let i = 0; i < nCh; i++) {
		ctx.beginPath(); ctx.roundRect(bx, 70, ws[i], 10, 5);
		ctx.fillStyle = i === ch - 1 ? C.accent : C.lineStrong; ctx.fill();
		bx += ws[i] + 12;
	}
	ctx.restore();
	return 176 + (lines.length - 1) * (size + 10) + 40;
}

// source + date (r3 spec): one line under the headline at a fixed y (never reflowed), 32 px, dark ink (C.ink2).
// Throws if the line would wrap, so every source is written short enough to stay on one line.
export function source(str, t, o = {}) {
	const a = (o.alpha ?? 1) * appear(t, o.t0 ?? 0.3, 0.5);
	const maxW = o.maxW || 1680;
	const lines = S.wrap(str, 'bodyReg', 32, maxW);
	if (lines.length > 1) throw new Error(`source line wraps: ${str}`);
	S.text(str, o.x ?? 120, o.y ?? 246, { kind: 'bodyReg', size: 32, color: C.ink2, alpha: a, tag: 'source' });
}

export function para(str, x, y, maxW, o = {}) {
	const size = o.size || 38, lh = o.lh || Math.round(size * 1.3);
	const lines = S.wrap(str, o.kind || 'body', size, maxW);
	lines.forEach((ln, i) => S.text(ln, x, y + i * lh, { kind: o.kind || 'body', size, color: o.color || C.ink, alpha: o.alpha ?? 1, bg: o.bg, align: o.align }));
	return y + (lines.length - 1) * lh;
}

export function rise(t, t0, d = 0.5) { const a = appear(t, t0, d); return { a, dy: (1 - a) * 18 }; }

// rounded photo with cover crop and a slow push-in
export function photo(img, x, y, w, h, t, D, o = {}) {
	const ctx = S.getCtx();
	const sc = 1 + 0.05 * ease.inOut(clamp(t / Math.max(D, 1)));
	const ir = img.width / img.height, br = w / h;
	let sw, sh; if (ir > br) { sh = img.height; sw = sh * br; } else { sw = img.width; sh = sw / br; }
	const fx = o.fx ?? 0.5, fy = o.fy ?? 0.5;
	const cw = sw / sc, chh = sh / sc;
	const sx = clamp((img.width - cw) * fx, 0, img.width - cw), sy = clamp((img.height - chh) * fy, 0, img.height - chh);
	ctx.save(); ctx.globalAlpha *= o.alpha ?? 1;
	S.rrect(x, y, w, h, o.r ?? 24); ctx.clip();
	ctx.drawImage(img, sx, sy, cw, chh, x, y, w, h);
	ctx.restore();
}

// numbered step card
export function stepCard(n, title, x, y, w, h, a, o = {}) {
	if (a <= 0.01) return;
	const ctx = S.getCtx();
	S.card(x, y + (1 - a) * 16, w, h, { alpha: a, fill: o.fill || C.surface, stroke: o.stroke || C.line });
	const yy = y + (1 - a) * 16;
	ctx.save(); ctx.globalAlpha *= a;
	ctx.beginPath(); ctx.arc(x + 56, yy + h / 2, 30, 0, Math.PI * 2); ctx.fillStyle = o.badge || C.accent; ctx.fill();
	ctx.restore();
	S.text(String(n), x + 56, yy + h / 2 + 1, { size: 36, color: '#FFFFFF', align: 'center', baseline: 'middle', alpha: a, bg: o.badge || C.accent });
	const lines = o.lines || S.wrap(title, 'body', o.size || 40, w - 140); // o.lines: hand-set break (no orphan word)
	const lh = (o.size || 40) * 1.22;
	// with a sub line the layout is reserved from the entrance: title sits above centre, sub fades in below it
	const y0 = o.sub ? yy + h / 2 - 22 : yy + h / 2 - ((lines.length - 1) * lh) / 2;
	lines.forEach((ln, i) => S.text(ln, x + 112, y0 + i * lh, { size: o.size || 40, color: C.ink, baseline: 'middle', alpha: a, bg: o.fill || C.surface }));
	if (o.sub) S.text(o.sub, x + 112, yy + h / 2 + 30, { size: 34, color: C.ink2, baseline: 'middle', alpha: a * (o.subA ?? 1), bg: o.fill || C.surface });
}

export function pill(label, x, y, o = {}) {
	const ctx = S.getCtx(); const size = o.size || 32;
	ctx.save(); ctx.font = S.font('body', size); const w = ctx.measureText(label).width + 44; ctx.restore();
	const a = o.alpha ?? 1;
	ctx.save(); ctx.globalAlpha *= a;
	S.rrect(o.align === 'right' ? x - w : x, y, w, size + 26, (size + 26) / 2);
	ctx.fillStyle = o.fill || C.accentSoft; ctx.fill();
	if (o.stroke) { ctx.lineWidth = 2; ctx.strokeStyle = o.stroke; ctx.stroke(); }
	ctx.restore();
	S.text(label, (o.align === 'right' ? x - w : x) + 22, y + (size + 26) / 2 + 1, { size, color: o.color || C.accent, baseline: 'middle', alpha: a, bg: o.fill || C.accentSoft });
	return w;
}

// r3 spec: the logo appears only on the final end card (s14), so the per-scene corner mark is gone
export function end() {}
