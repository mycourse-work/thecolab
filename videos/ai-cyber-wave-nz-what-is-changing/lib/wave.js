// Shared helpers for the ai-cyber-wave-nz videos (lane A). Canvas 2D, 1920x1080, TheColab theme.
// Rules baked in: body text >= 36 px, titles >= 44 px, all teaching content above y = 800 (captions sit over the
// player bar), source line 42 px in a reserved band under the headline (r4, SPEC-v2), cards arrive complete on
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

// kicker (pass kicker(n): "THE AI WAVE · LESSON n") + display title, chapter dots top-right; returns y below the title
export function header(eyebrow, title, t, ch, nCh = 3, o = {}) {
	const a = o.alpha ?? 1;
	const p = a * (0.85 + 0.15 * ease.out(seg(t, 0, 0.4)));
	S.text(eyebrow.toUpperCase(), 120, KICKER_Y, { size: KICKER_SIZE, color: C.accent, alpha: p, tag: 'eyebrow' });
	const size = o.size || HEAD_SIZE;
	const lines = S.wrap(title, 'display', size, o.maxW || 1060);
	if (lines.length > 1) throw new Error(`headline wraps (the source band needs one line): ${title}`);
	lines.forEach((ln, i) => S.text(ln, 120, HEAD_Y + i * (size + 10), { kind: 'display', size, color: C.ink, alpha: p, tag: 'headline' }));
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
	return HEAD_Y + (lines.length - 1) * (size + 10) + 40;
}

// ---------- r4 template (SPEC-v2): one layout for all four lessons ----------
// Lessons 3-4 copy these constants and helpers as they are. All y values are at 1920x1080.
export const KICKER_SIZE = 40, KICKER_Y = 92;        // course kicker, top-left (header()); r5 section 8: no meaningful text under 40 px
export const HEAD_SIZE = 66, HEAD_Y = 176;           // headline baseline (header())
export const SOURCE_SIZE = 42;                       // source text px (SPEC-v2 1: at least 42, regular, #263341)
export const SOURCE_Y = 240;                         // source baseline: text box ~206-250, under the headline
export const SOURCE_MAXW = 1680;                     // one line only: source() throws if the text would wrap
export const BAND_BOTTOM = 270;                      // reserved band = headline bottom .. 20 px under the source box
export const CONTENT_TOP = 290;                      // scene content (cards, photos, labels incl. shadows) starts here
// title card (lesson 1 s01 since r5): kicker, two-line title, accent pill, subtitle, optional source, photo on the right
// r5 (SPEC-r5 1 + 8): scene 1, frame 0, everything at full opacity; ONE subtitle line at y 600, 40 px ink2, max 840 px
// (words cut to fit, never shrunk); no pill, no source.
export const TITLE = { kickerY: 250, line1Y: 380, line2Y: 510, size: 120, pillY: 580, pillSize: 40, subY: 600, subSize: 40, subMaxW: 840, sourceY: 776, photo: [1000, 90, 800, 700] };
// end card (lesson 1 s14): kicker, title, subtitle, two-line disclaimer, logo right (no course kicker, no dots)
export const ENDC = { kickerY: 300, titleY: 430, titleSize: 96, subY: 540, subSize: 40, disc1Y: 690, disc1Size: 40, disc2Y: 746, disc2Size: 40, // r5 s8: >= 40 px
	 maxW: 1240, discMaxW: 1710 /* r6: course disclaimer wording, ~1700 px, ends x 1820 (title-safe) */, logo: [1580, 380, 340] };
export const kicker = (n) => `THE AI WAVE · LESSON ${n}`;
// alpha for a scene's main visual (card, table, chart frame, photo): on screen from the first frame with the header
// (85% -> 100% in 0.4 s), so the frames on both sides of every join show a complete scene (SPEC-v2 3 and 6)
export const atCut = (t) => 0.85 + 0.15 * appear(t, 0, 0.4);

// source line (SPEC-v2 1): "Publisher · Short page · date", one line, 42 px regular, dark ink #263341,
// in the reserved band under the headline, at full opacity from the scene's first frame, never moves.
export function source(str, t, o = {}) {
	const maxW = o.maxW || SOURCE_MAXW;
	const lines = S.wrap(str, 'bodyReg', SOURCE_SIZE, maxW);
	if (lines.length > 1) throw new Error(`source line wraps: ${str}`);
	S.text(str, o.x ?? 120, o.y ?? SOURCE_Y, { kind: 'bodyReg', size: SOURCE_SIZE, color: C.ink, alpha: o.alpha ?? 1, tag: 'source' });
}

// opening title card (lesson 1 s02 design). o: { pill, pillA, sub, subA, source } (alphas 0..1, timed by the scene)
export function titleCard(n, line1, line2, t, o = {}) {
	const a = 1; // r5: the first frame is the poster/thumbnail, so the title card is complete at full opacity on frame 0
	S.text(kicker(n), 120, TITLE.kickerY, { size: KICKER_SIZE, color: C.accent, alpha: a, tag: 'eyebrow' });
	S.text(line1, 120, TITLE.line1Y, { kind: 'display', size: TITLE.size, color: C.ink, alpha: a, tag: 'headline' });
	S.text(line2, 120, TITLE.line2Y, { kind: 'display', size: TITLE.size, color: C.ink, alpha: a, tag: 'headline' });
	if (o.pill) pill(o.pill, 120, TITLE.pillY, { alpha: o.pillA ?? 1, size: TITLE.pillSize });
	if (o.sub) {
		if (S.wrap(o.sub, 'body', TITLE.subSize, TITLE.subMaxW).length > 1) throw new Error(`title subtitle wraps: ${o.sub}`);
		para(o.sub, 120, TITLE.subY, TITLE.subMaxW, { size: TITLE.subSize, color: C.ink2, alpha: o.subA ?? 1 });
	}
	if (o.source) source(o.source, t, { y: TITLE.sourceY, maxW: TITLE.subMaxW });
}

// closing card (lesson 1 s14 design). credits = second disclaimer line, "Based on public guidance from ...".
export function endCard(kick, title, sub, credits, t, o = {}) {
	const a = 0.85 + 0.15 * appear(t, 0, 0.4); // content from frame 0 (no blank cream frame before the outro)
	if (S.wrap(title, 'display', ENDC.titleSize, ENDC.maxW).length > 1) throw new Error(`end title wraps: ${title}`);
	if (S.wrap(credits, 'body', ENDC.disc2Size, ENDC.discMaxW).length > 1) throw new Error(`disclaimer wraps: ${credits}`);
	S.text(kick, 120, ENDC.kickerY, { size: 40, color: C.accent, alpha: a });
	S.text(title, 120, ENDC.titleY, { kind: 'display', size: ENDC.titleSize, color: C.ink, alpha: a });
	if (S.wrap(sub, 'body', ENDC.subSize, ENDC.maxW).length > 1) throw new Error(`end subtitle wraps: ${sub}`); // r5: one line
	para(sub, 120, ENDC.subY, ENDC.maxW, { size: ENDC.subSize, color: C.ink2, alpha: o.subA ?? appear(t, 0.4, 0.5) }); // before the disclaimer (reading order)
	const d = appear(t, 0.7, 0.5);
	S.text('General information, not professional security advice.', 120, ENDC.disc1Y, { size: ENDC.disc1Size, color: C.ink2, alpha: d });
	S.text(credits, 120, ENDC.disc2Y, { size: ENDC.disc2Size, color: C.ink2, alpha: d });
	S.logoCentre(...ENDC.logo, a);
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
	const yy = o.noRise ? y : y + (1 - a) * 16; // r5c: noRise = fade only, the card never sits below its final y
	S.card(x, yy, w, h, { alpha: a, fill: o.fill || C.surface, stroke: o.stroke || C.line });
	ctx.save(); ctx.globalAlpha *= a;
	ctx.beginPath(); ctx.arc(x + 56, yy + h / 2, 30, 0, Math.PI * 2); ctx.fillStyle = o.badge || C.accent; ctx.fill();
	ctx.restore();
	S.text(String(n), x + 56, yy + h / 2 + 1, { size: 40, color: '#FFFFFF', align: 'center', baseline: 'middle', alpha: a, bg: o.badge || C.accent });
	const lines = o.lines || S.wrap(title, 'body', o.size || 40, w - 140); // o.lines: hand-set break (no orphan word)
	const lh = (o.size || 40) * 1.22;
	// with a sub line the title sits above centre and the sub below it; r4: the sub arrives with the card (subA only to hide)
	const y0 = o.sub ? yy + h / 2 - (o.titleUp ?? 22) : yy + h / 2 - ((lines.length - 1) * lh) / 2; // r5: titleUp/subDown for 44 + 40 px rows
	lines.forEach((ln, i) => S.text(ln, x + 112, y0 + i * lh, { size: o.size || 40, color: C.ink, baseline: 'middle', alpha: a, bg: o.fill || C.surface }));
	if (o.sub) S.text(o.sub, x + 112, yy + h / 2 + (o.subDown ?? 30), { size: o.subSize || 34, color: C.ink2, baseline: 'middle', alpha: a * (o.subA ?? 1), bg: o.fill || C.surface });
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
