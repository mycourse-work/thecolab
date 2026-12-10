// Scene helpers for the ai-cyber-wave-nz videos (built on the Colab kit style.js + extra.js).
// Layout rules (from the M1 QA): all content inside y=40..800 (captions and player controls sit below),
// body text >= 36 px, titles >= 44 px, sources >= 28 px bottom-left, cards enter on their spoken words.
import * as S from './style.js';
import * as E from './extra.js';
import { TL } from '../scenes/timeline.js';
export { S, E };
export const { C, ease, seg, appear, clamp, lerp } = S;
export const CH = ['', '', '', ''];

// Timing from the measured VO: Q.at('s03b', 4) = scene-local start of word 4 of clip s03b.
export function timing(sid) {
	const sc = TL[sid];
	// an id matches its own clip and any split parts (s02a -> s02a, s02a1, s02a2 ...)
	const parts = (id) => { const p = sc.clips.filter((c) => c.id === id || (c.id.startsWith(id) && /^\d+$/.test(c.id.slice(id.length)))); if (!p.length) throw new Error(`no clip ${id}`); return p; };
	const words = (id) => parts(id).flatMap((c) => c.words);
	return {
		dur: sc.dur,
		at: (id, i = 0) => { const ws = words(id); return ws[Math.min(i, ws.length - 1)].s; },
		end: (id) => { const p = parts(id); return p[p.length - 1].end; },
		// first word whose text starts with `w` (case-insensitive), searching from word index `from`
		w: (id, word, from = 0) => {
			const ws = words(id);
			for (let i = from; i < ws.length; i++) if (ws[i].w.toLowerCase().replace(/[^a-z0-9,]/g, '').startsWith(word.toLowerCase())) return ws[i].s;
			throw new Error(`word ${word} not in ${id}`);
		},
	};
}

export async function setup(images = {}) {
	await E.setup();
	const out = {};
	for (const [k, src] of Object.entries(images)) out[k] = await E.loadImage(src);
	return out;
}

// Header (r4, lesson 1 template): kicker top-left 30 px accent at y 92, progress dots top-right (lesson 1 pills:
// active 30 x 10, others 12 x 10, 12 px apart, y 70). Content starts below the source band (y >= 270).
// r5 (SPEC-r5 3): 3 chapters: ch1 s01-s06, ch2 s07-s13, ch3 s14 (end card has no dots)
export function header(eyebrow, chapter, total = 3) {
	S.text(eyebrow.toUpperCase(), 120, 92, { size: 40, color: C.accent, bg: C.bg, tag: 'eyebrow' });
	progressDots(chapter, total);
}
export function progressDots(chapter, total = 3, a = 1) {
	const ctx = S.getCtx(); ctx.save(); ctx.globalAlpha *= a;
	const ws = Array.from({ length: total }, (_, i) => (i === chapter - 1 ? 30 : 12));
	let bx = 1800 - ws.reduce((a, b) => a + b, 0) - 12 * (total - 1);
	for (let i = 0; i < total; i++) {
		ctx.beginPath(); ctx.roundRect(bx, 70, ws[i], 10, 5);
		ctx.fillStyle = i === chapter - 1 ? C.accent : C.lineStrong; ctx.fill();
		bx += ws[i] + 12;
	}
	ctx.restore();
}

// Headline (r4, lesson 1 template): Playfair 66 px at baseline y 176, one line, on screen from frame 0.
// o.hero keeps the old free sizing for non-header uses.
export function title(str, t, t0 = 0, o = {}) {
	if (o.hero) {
		const size = o.size || 72, x = o.x ?? 120, y = o.y ?? 190, maxW = o.maxW || 1680;
		const p = t0 <= 0 ? 1 : appear(t, t0, 0.6);
		const lines = S.wrap(str, 'display', size, maxW);
		lines.forEach((ln, i) => S.text(ln, x, y + i * size * 1.12 + (1 - p) * 18, { kind: 'display', size, color: o.color || C.ink, alpha: p * (o.alpha ?? 1), bg: o.bg || C.bg, align: o.align, tag: 'headline' }));
		return y + (lines.length - 1) * size * 1.12;
	}
	const size = 66, p = t0 <= 0 ? 1 : appear(t, t0, 0.6);
	if (S.wrap(str, 'display', size, 1680).length > 1) throw new Error(`headline wraps: ${str}`);
	S.text(str, 120, 176, { kind: 'display', size, color: C.ink, alpha: p * (o.alpha ?? 1), bg: C.bg, tag: 'headline' });
	return 176;
}

// r4: scene content sits 50 px lower than in r3 (the old bottom source line is gone; the band under the
// headline is reserved for the source). Call once after header/title; S.begin() resets the transform.
export const DY = 50;
export function shift(dy = DY) { S.getCtx().translate(0, dy); }

// Source line (r4, SPEC-v2): ONE line, 42 px Inter regular, ink #263341, in the reserved band directly under the
// headline (baseline y 240, text box ~206..250), on screen from the first frame, never moves. Drawn in page
// coordinates (ignores shift()). Throws if wider than maxW. Title cards pass o.y / o.maxW (left column).
export const SRC_Y = 240;
export function source(str, t, t0 = 0, o = {}) {
	if (Array.isArray(str)) throw new Error('r4: one source line only');
	const ctx = S.getCtx(); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
	ctx.font = S.font('bodyReg', 42); const w = ctx.measureText(str).width;
	if (w > (o.maxW || 1680)) { ctx.restore(); throw new Error(`source too wide (${Math.round(w)} px): ${str}`); }
	S.text(str, o.x ?? 120, o.y ?? SRC_Y, { kind: 'bodyReg', size: 42, color: C.ink, alpha: o.alpha ?? 1, bg: o.bg || C.bg, tag: 'source' });
	ctx.restore();
}

// Numbered step card (r4: lesson 1 stepCard look: filled accent circle r 30, white 36 px numeral, title 40 px,
// optional sub line 34 px). Card, numeral and words arrive together.
export function stepCard(n, title, x, y, w, h, a, o = {}) {
	if (a <= 0.01) return;
	const ctx = S.getCtx(), yy = y + (1 - a) * 16;
	S.card(x, yy, w, h, { alpha: a, fill: o.fill || C.surface, stroke: o.stroke || C.line });
	ctx.save(); ctx.globalAlpha *= a;
	ctx.beginPath(); ctx.arc(x + 56, yy + h / 2, 30, 0, Math.PI * 2); ctx.fillStyle = C.accent; ctx.fill();
	ctx.restore();
	S.text(String(n), x + 56, yy + h / 2 + 1, { size: 40, color: '#FFFFFF', align: 'center', baseline: 'middle', alpha: a, bg: C.accent });
	const size = o.size || 44, y0 = o.sub ? yy + h / 2 - 24 : yy + h / 2;  // r5c: same offsets/weight as lesson 1 (titleUp 24, subDown 28, sub in 'body')  // r5b: title 44 px, sub 40 px (SPEC-r5 8)
	S.text(title, x + 112, y0, { size, color: C.ink, baseline: 'middle', alpha: a, bg: o.fill || C.surface });
	if (o.sub) S.text(o.sub, x + 112, yy + h / 2 + 28, { size: o.subSize || 40, color: C.ink2, baseline: 'middle', alpha: a * (o.subA ?? 1), bg: o.fill || C.surface });
}

// Plain bullet row (r4: no tick beside lists that name an agency): small filled dot + label, same alpha.
export function bulletRow(label, x, y, a, o = {}) {
	if (a <= 0.01) return;
	const ctx = S.getCtx(), size = o.size || 42;
	ctx.save(); ctx.globalAlpha *= a; ctx.beginPath(); ctx.arc(x + 12, y - size * 0.32, 11, 0, Math.PI * 2); ctx.fillStyle = o.fill || C.accent; ctx.fill(); ctx.restore();
	S.text(label, x + 44, y + (1 - a) * 10, { size, color: o.color || C.ink, alpha: a, bg: o.bg || C.surface, kind: o.kind || 'body', tag: 'bullet' });
}

// Title card (r5, SPEC-r5 1 = lesson 1 W.TITLE geometry): kicker 30 px accent y 250, title lines y 380 / 510,
// ONE subtitle line y 600 (40 px ink2, max 840 px, throws if it wraps), photo [1000, 90, 800, 700].
// No pill, no source line, no logo. a = alpha (1 from frame 0); o.size steps the title down only if it would hit the photo.
export function titleCard(kicker, l1, l2, img, t, dur, a = 1, o = {}) {
	// r6: subtitle always Inter SEMIBOLD 40 px ink2 (lesson 1 style); if it is wider than 840 px the photo starts later
	// (keeps 40 px clear of the subtitle) instead of the subtitle dropping to the regular weight.
	const subW = o.sub ? measure(o.sub, 'body', 40) : 0, px = Math.max(1000, Math.ceil(120 + subW + 40));
	if (img) photo(img, px, 90, 1800 - px, 700, t, dur, { alpha: o.photoA ?? a });
	S.text(kicker, 120, 250, { size: 40, color: C.accent, alpha: a, tag: 'eyebrow' });
	const sz = o.size || 120;
	for (const l of [l1, l2]) if (measure(l, "display", sz) > 840) throw new Error(`title line hits the photo at ${sz} px: ${l} (${Math.round(measure(l, "display", sz))} px > 840: keep 40 px clear of the photo)`);
	S.text(l1, 120, 380, { kind: 'display', size: sz, color: C.ink, alpha: a, tag: 'hero' });
	S.text(l2, 120, 510, { kind: 'display', size: sz, color: C.ink, alpha: a, tag: 'hero' });
	if (o.sub) {
		window.__subtitle = `body 40 px, ${Math.round(subW)} px wide, photo x ${px}`;
		S.text(o.sub, 120, 600, { kind: 'body', size: 40, color: C.ink2, alpha: a, tag: 'subtitle' });
	}
}

// Closing card (r4, lesson 1 s14 design): kicker, title, one-line subtitle, logo right, two-line disclaimer.
// No course kicker or dots. `a` fades the main parts, `d` the disclaimer.
export function closeCard(kicker, title, sub, disc2, a = 1, sa = a, d = a) {
	S.text(kicker, 120, 300, { size: 40, color: C.accent, alpha: a, tag: 'eyebrow' });  // r5c: 40 px as lesson 1 (ENDC)
	S.text(title, 120, 430, { kind: 'display', size: 96, color: C.ink, alpha: a, tag: 'headline' });
	S.text(sub, 120, 540, { size: 40, color: C.ink2, alpha: sa });
	// r5b: disclaimer 40 px (SPEC-r5 8: no meaningful text under 40 px); throws if line 2 is wider than 1680 px
	// r6: the source list wraps to a second line when it is wider than 1680 px; the block keeps its last line at y 746
	// (nothing below), lines 56 px apart, all 40 px semibold ink2
	const dl = ['General information, not professional security advice.', ...disc2.split('\n').flatMap((l) => S.wrap(l, 'body', 40, 1680))]  // '\n' = chosen line break;
	if (dl.length > 3) throw new Error(`disclaimer too long: ${disc2}`);
	dl.forEach((ln, i) => S.text(ln, 120, 746 - (dl.length - 1 - i) * 56, { size: 40, color: C.ink2, alpha: d }));
	S.logoCentre(1580, 380, 340, a);
}

// Rounded card with optional fill; alpha-aware.
export function card(x, y, w, h, o = {}) { S.card(x, y, w, h, { r: o.r ?? 24, fill: o.fill, stroke: o.stroke, alpha: o.alpha ?? 1 }); }

// Wrapped body text (>= 36 px), returns height used.
export function body(str, x, y, maxW, o = {}) { return E.para(str, x, y, maxW, { size: o.size || 40, color: o.color || C.ink, bg: o.bg || C.surface, alpha: o.alpha ?? 1, kind: o.kind || 'bodyReg', lineHeight: o.lineHeight }); }

// A tick/check row: circle that fills with a tick at tick time, label beside it.
export function checkRow(label, x, y, t, t0, o = {}) {
	const p = appear(t, o.inAt ?? t0, 0.45), size = o.size || 42; // o.inAt: row arrives earlier, tick still on t0
	if (p < 0.01) return;
	const ctx = S.getCtx(), r = size * 0.62;
	ctx.save(); ctx.globalAlpha = p;
	ctx.beginPath(); ctx.arc(x + r, y - size * 0.32, r, 0, Math.PI * 2);
	ctx.fillStyle = o.fill || C.accent; ctx.fill();
	ctx.strokeStyle = '#fff'; ctx.lineWidth = size * 0.11; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
	const q = ease.out(seg(t, t0 + 0.15, t0 + 0.5)); // tick on its word
	ctx.beginPath(); ctx.moveTo(x + r * 0.55, y - size * 0.32); ctx.lineTo(x + r * 0.55 + r * 0.33 * Math.min(1, q * 2), y - size * 0.32 + r * 0.33 * Math.min(1, q * 2));
	if (q > 0.5) ctx.lineTo(x + r * 0.88 + r * 0.6 * (q - 0.5) * 2, y - size * 0.32 + r * 0.33 - r * 0.62 * (q - 0.5) * 2);
	ctx.stroke(); ctx.restore();
	S.text(label, x + r * 2 + 26, y + (1 - p) * 10, { size, color: o.color || C.ink, alpha: p, bg: o.bg || C.surface, kind: o.kind || 'body', tag: 'check' });
}

// Pill label.
export function pill(label, x, y, o = {}) {
	const ctx = S.getCtx(), size = o.size || 34;
	ctx.save(); ctx.font = S.font('body', size); const tw = ctx.measureText(label).width; ctx.restore();
	const w = tw + 48, h = size * 1.75, a = o.alpha ?? 1;
	ctx.save(); ctx.globalAlpha *= a; S.rrect(x, y, w, h, h / 2); ctx.fillStyle = o.fill || C.accentSoft; ctx.fill();
	if (o.stroke) { ctx.lineWidth = 2; ctx.strokeStyle = o.stroke; ctx.stroke(); } ctx.restore();
	S.text(label, x + w / 2, y + h / 2 + 1, { size, color: o.color || C.accent, align: 'center', baseline: 'middle', alpha: a, bg: o.fill || C.accentSoft, tag: 'pill' });
	return w;
}

// Photo panel with a slow 1.00 -> 1.04 push.
export function photo(img, x, y, w, h, t, dur, o = {}) { E.photoCard(img, x, y, w, h, { r: o.r ?? 24, scale: 1 + 0.04 * (t / dur), alpha: o.alpha ?? 1 }); }

// Counter: animates an integer from 0 to n between t0 and t0+d, with thousands separators.
export function countTo(n, t, t0, d = 1.4) { const p = ease.inOut(seg(t, t0, t0 + d)); return Math.round(n * p).toLocaleString('en-NZ'); }

export function logo() { S.logoCorner(1); }

// One line of mixed-colour text: segs = [['plain ', C.ink], ['highlight', C.accent]]. Records one box per segment.
export function rich(segs, x, y, o = {}) {
	const ctx = S.getCtx(), size = o.size || 52, kind = o.kind || 'display';
	ctx.save(); ctx.font = S.font(kind, size);
	const widths = segs.map(([s]) => ctx.measureText(s).width); ctx.restore();
	let cx = o.align === 'center' ? x - widths.reduce((a, b) => a + b, 0) / 2 : x;
	segs.forEach(([s, col], i) => { S.text(s, cx, y, { kind, size, color: col, alpha: o.alpha ?? 1, bg: o.bg || C.bg, tag: 'rich' }); cx += widths[i]; });
	return widths.reduce((a, b) => a + b, 0);
}
// Strike-through line drawn over [x, x+w] at baseline y (text size `size`), progress p.
export function strike(x, y, w, size, p, col = '#B91C1C') {
	if (p <= 0) return; const ctx = S.getCtx();
	ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = Math.max(4, size * 0.08); ctx.lineCap = 'round';
	ctx.beginPath(); ctx.moveTo(x, y - size * 0.3); ctx.lineTo(x + w * p, y - size * 0.3); ctx.stroke(); ctx.restore();
}
export function measure(str, kind, size) { const ctx = S.getCtx(); ctx.save(); ctx.font = S.font(kind, size); const w = ctx.measureText(str).width; ctx.restore(); return w; }

// r5: horizontal flow arrow from x0 to x1 at y, drawn to progress p (0..1), calm accent line + head.
export function arrow(x0, y, x1, p, o = {}) {
	if (p <= 0.01) return; const ctx = S.getCtx(), xe = x0 + (x1 - x0) * p;
	ctx.save(); ctx.globalAlpha *= o.alpha ?? 1; ctx.strokeStyle = o.color || C.accent; ctx.fillStyle = o.color || C.accent; ctx.lineWidth = 5; ctx.lineCap = 'round';
	ctx.beginPath(); ctx.moveTo(x0, y); ctx.lineTo(xe - 12, y); ctx.stroke();
	ctx.beginPath(); ctx.moveTo(xe + 4, y); ctx.lineTo(xe - 18, y - 15); ctx.lineTo(xe - 18, y + 15); ctx.closePath(); ctx.fill(); ctx.restore();
}
// r5: neutral outlined label (no alarm colour), returns its width.
export function calmLabel(label, x, y, a = 1, o = {}) {
	return pill(label, x, y, { size: o.size || 40, alpha: a, fill: o.fill || C.surface, color: o.color || C.ink, stroke: o.stroke || C.lineStrong });
}
