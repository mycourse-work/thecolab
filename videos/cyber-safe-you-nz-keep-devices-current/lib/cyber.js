// Drawing helpers for the cyber-safe-you-nz lesson videos (lane B). Canvas 2D, 1920x1080.
// Rules baked in: body >= 36 px, titles >= 44 px, all teaching content above y = 800,
// source + date line at y ~ 770-790 in 28 px (never advice), lining numerals via E.setup().
import * as S from './style.js';
import * as E from './extra.js';

export const { C, ease, seg, appear, clamp, lerp } = S;
export const RED = '#B91C1C', GREEN = '#2F6F44', AMBER = '#9A4508';

// Scene header = the lesson 1-2 master (lane A lib/cy.js header(), STEER S5): eyebrow Inter 30 px accent at baseline 96,
// title Playfair 64 px at baseline 172 (+74 per extra line), progress dots x 1660 + i*44, y 82, 12 px high, active 32 wide,
// others 14. o.allDone (closing): every dot filled, none active. Returns the y just below the title.
export function header(eyebrow, title, t, ch, o = {}) {
	if (eyebrow) S.text(eyebrow.toUpperCase(), 120, 96, { size: 30, color: C.accent, bg: C.bg, tag: 'eyebrow' });
	let y = 96;
	if (title) {
		const size = o.titleSize || 64;
		const lines = S.wrap(title, 'display', size, o.maxW || 1500);
		lines.forEach((ln, i) => S.text(ln, 120, 172 + i * (size + 10), { kind: 'display', size, color: C.ink, bg: C.bg, tag: 'headline' }));
		y = 172 + (lines.length - 1) * (size + 10) + 30;
	}
	const ctx = S.getCtx();
	ctx.save();
	for (let i = 0; i < 4; i++) {
		const on = o.allDone || i === ch - 1;
		const w = !o.allDone && i === ch - 1 ? 32 : 14, cx = 1660 + i * 44;
		ctx.beginPath(); ctx.roundRect(cx - w / 2, 82, w, 12, 6);
		ctx.fillStyle = on ? C.accent : C.lineStrong; ctx.fill();
	}
	ctx.restore();
	return y;
}

// Source line (STEER S1, 10 Dec): ONE short line `Publisher · page · date`, 42 px Inter regular, #2B333D on cream /
// #EDE8E0 on dark, baseline 790 (descenders end <= 800). Reserved band y 735-800: all other content ends at y <= 710.
export const SRC_Y = 790;
export function source(str, t, t0 = 0.4, o = {}) {
	const a = appear(t, t0, 0.5) * (o.alpha ?? 1);
	S.text(str, o.x ?? 120, SRC_Y, { kind: 'bodyReg', size: 42, color: o.dark ? '#EDE8E0' : '#2B333D', align: o.align || 'left', alpha: a, bg: o.bg || (o.dark ? C.dark : C.bg), tag: 'source' });
}

// Photo fade at the scene edges, so a photo never hard-cuts against a cream frame: fades in over the first
// 0.4 s (unless o.noIn) and out over the last 0.4 s (unless o.noOut). Text and cards are not faded.
export function edge(t, d, o = {}) {
	const i = o.noIn ? 1 : ease.inOut(seg(t, 0, 0.4));
	const out = o.noOut ? 1 : 1 - ease.inOut(seg(t, d - 0.4, d));
	return Math.min(i, out);
}

// Brand logo, only on the title card and the closing card; (x, y) = top-left, bottom edge kept <= 800.
export function logo(x, y, w = 170, a = 1) {
	S.logoCentre(x + w / 2, y + (w * 203 / 600) / 2, w, a);
}

// Photo, cover-cropped into a rounded rect, with a slow push (scale 1.00 -> 1.05 across the scene).
export function photo(img, x, y, w, h, t, d, o = {}) {
	const ctx = S.getCtx();
	const p = ease.inOut(seg(t, 0, d));
	const sc = (o.from ?? 1.0) + ((o.to ?? 1.05) - (o.from ?? 1.0)) * p;
	ctx.save();
	ctx.globalAlpha *= o.alpha ?? 1;
	S.rrect(x, y, w, h, o.r ?? 24); ctx.clip();
	const ir = img.width / img.height, br = w / h;
	let dw = w, dh = h; if (ir > br) { dh = h; dw = h * ir; } else { dw = w; dh = w / ir; }
	dw *= sc; dh *= sc;
	const fx = o.fx ?? 0.5, fy = o.fy ?? 0.5; // focus point (0..1 of the image) stays put while zooming
	// image point (fx, fy) sits at frame point (px, py) (default: the same point), clamped so the image always covers the frame
	let dx = x + w * (o.px ?? fx) - dw * fx, dy = y + h * (o.py ?? fy) - dh * fy;
	dx = Math.min(x, Math.max(x + w - dw, dx)); dy = Math.min(y, Math.max(y + h - dh, dy));
	ctx.drawImage(img, dx, dy, dw, dh);
	if (o.dim) { ctx.fillStyle = `rgba(20,28,38,${o.dim})`; ctx.fillRect(x, y, w, h); }
	ctx.restore();
	// map image coords (0..1) -> canvas coords, for hotspots
	return (u, v) => [dx + u * dw, dy + v * dh];
}

// Pulsing ring + label pill pointing at a spot on a photo.
export function hotspot(x, y, label, t, t0, o = {}) {
	const ctx = S.getCtx();
	const a = appear(t, t0, 0.45) * (o.alpha ?? 1);
	if (a < 0.02) return;
	const r = o.r ?? 34;
	const pulse = (Math.sin((t - t0) * 3.2) + 1) / 2;
	ctx.save(); ctx.globalAlpha *= a;
	ctx.beginPath(); ctx.arc(x, y, r * (0.6 + 0.4 * a), 0, Math.PI * 2);
	ctx.lineWidth = 5; ctx.strokeStyle = '#FFFFFF'; ctx.stroke();
	ctx.beginPath(); ctx.arc(x, y, r * (1.15 + 0.35 * pulse), 0, Math.PI * 2);
	ctx.lineWidth = 3; ctx.strokeStyle = `rgba(255,255,255,${0.55 * (1 - pulse)})`; ctx.stroke();
	ctx.beginPath(); ctx.arc(x, y, 9, 0, Math.PI * 2); ctx.fillStyle = o.dot || C.accent; ctx.fill();
	ctx.restore();
	if (!label) return;
	const size = 40, side = o.side || 'right'; // polish D5: labels >= 40 px
	ctx.save(); ctx.font = S.font('body', size); const tw = ctx.measureText(label).width; ctx.restore();
	const pw = tw + 48, ph = 70;
	const lx = (side === 'right' ? x + r + 18 : side === 'left' ? x - r - 18 - pw : x - pw / 2) + (o.dx ?? 0);
	const ly = side === 'below' ? y + r + 16 : side === 'above' ? y - r - 16 - ph : y - ph / 2;
	ctx.save(); ctx.globalAlpha *= a;
	ctx.shadowColor = 'rgba(0,0,0,0.25)'; ctx.shadowBlur = 18; ctx.shadowOffsetY = 6;
	S.rrect(lx, ly + (1 - a) * 10, pw, ph, ph / 2); ctx.fillStyle = o.fill || C.dark; ctx.fill();
	ctx.restore();
	S.text(label, lx + 22, ly + ph / 2 + 2 + (1 - a) * 10, { size, color: '#FFFFFF', baseline: 'middle', alpha: a, bg: o.fill || C.dark, tag: 'hotspot' });
}

// Big number (lining numerals, thousands comma). It fades in at t0 showing the exact value: no count-up,
// because a paused mid-count frame would show a wrong figure next to its source and date (frame QA, 10 Dec).
export function counter(value, x, y, t, t0, d = 0, o = {}) {
	const v = Math.round(value).toLocaleString('en-NZ'); // always the true value (polish D2: no count-up)
	S.text(v, x, y, { kind: 'display', size: o.size || 220, color: o.color || C.ink, align: o.align || 'left', alpha: appear(t, t0, 0.4), bg: o.bg || C.bg, tag: 'counter' });
}

// Horizontal ranked bars. items: [{label, value, t0, note?}]; bars grow from their own t0.
export function rankBars(items, x, y, w, t, o = {}) {
	const ctx = S.getCtx();
	const max = o.max ?? Math.max(...items.map((i) => i.value));
	const rowH = o.rowH ?? 120, barH = o.barH ?? 56, labelW = o.labelW ?? 420;
	items.forEach((it, i) => {
		const a = appear(t, it.t0, 0.5);
		if (a < 0.02) return;
		const yy = y + i * rowH;
		S.text(it.label, x, yy + barH / 2 + 2, { size: 40, color: C.ink, baseline: 'middle', alpha: a, bg: o.bg || C.bg, tag: 'barlabel' });
		const p = ease.out(seg(t, it.t0 + 0.1, it.t0 + 1.0));
		const bw = Math.max(8, (w - labelW - 140) * (it.value / max) * p);
		ctx.save(); ctx.globalAlpha *= a;
		S.rrect(x + labelW, yy, bw, barH, 12); ctx.fillStyle = it.color || C.accent; ctx.fill();
		ctx.restore();
		S.text(String(it.value), x + labelW + bw + 22, yy + barH / 2 + 4, { kind: 'display', size: 56, color: C.ink, baseline: 'middle', alpha: a, bg: o.bg || C.bg, tag: 'barvalue' });
	});
}

// Quote card with a coloured rule on the left. lines: array of strings (pre-wrapped), size >= 40.
export function quote(lines, x, y, w, t, t0, o = {}) {
	const ctx = S.getCtx();
	const a = appear(t, t0, 0.6);
	if (a < 0.02) return;
	const size = o.size || 48, lh = Math.round(size * 1.3), pad = 48;
	const h = pad * 2 + lines.length * lh + (o.attr ? 74 : 0);
	const yy = y + (1 - a) * 18;
	S.card(x, yy, w, h, { r: 22, alpha: a });
	ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = o.rule || RED; ctx.fillRect(x, yy + 22, 10, h - 44); ctx.restore();
	lines.forEach((ln, i) => S.text(ln, x + pad + 16, yy + pad + size * 0.85 + i * lh, { kind: 'display', size, color: C.ink, alpha: a, bg: C.surface, tag: 'quote' }));
	if (o.attr) S.text(o.attr, x + pad + 16, yy + h - pad + 8, { kind: 'bodyReg', size: 40, color: C.ink2, alpha: a, bg: C.surface, tag: 'attr' });
	return h;
}

// Timeline: a line that grows left to right; points [{x (0..1), label, date, t0, color}]
export function timeline(points, x, y, w, t, t0, t1, o = {}) {
	const ctx = S.getCtx();
	if (o.line !== false) { // o.line false: the caller draws the axis (segment by segment)
		const p = ease.inOut(seg(t, t0, t1));
		ctx.save();
		ctx.lineCap = 'round'; ctx.lineWidth = 8; ctx.strokeStyle = C.lineStrong;
		ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + w * p, y); ctx.stroke();
		ctx.restore();
	}
	points.forEach((pt) => {
		const a = appear(t, pt.t0, 0.5);
		if (a < 0.02) return;
		const px = x + w * pt.x;
		ctx.save(); ctx.globalAlpha *= a;
		ctx.beginPath(); ctx.arc(px, y, 20 * (0.7 + 0.3 * a), 0, Math.PI * 2); ctx.fillStyle = pt.color || C.accent; ctx.fill();
		ctx.beginPath(); ctx.arc(px, y, 8, 0, Math.PI * 2); ctx.fillStyle = '#FFFFFF'; ctx.fill();
		ctx.restore();
		const al = pt.align || 'center';
		S.text(pt.date, px, y - 52 - (1 - a) * 10, { kind: 'display', size: 52, color: pt.color || C.ink, align: al, alpha: a, bg: o.bg || C.bg, tag: 'tl-date' });
		(Array.isArray(pt.label) ? pt.label : [pt.label]).forEach((ln, i) =>
			S.text(ln, px, y + 78 + i * 48 + (1 - a) * 10, { size: 40, color: C.ink2, align: al, alpha: a, bg: o.bg || C.bg, tag: 'tl-label' }));
	});
}

// iOS-style toggle that flips on at tOn (0.35 s). Returns nothing.
export function toggle(x, y, t, tOn, o = {}) {
	const ctx = S.getCtx();
	const p = ease.inOut(seg(t, tOn, tOn + 0.35));
	const w = o.w ?? 132, h = o.h ?? 72;
	ctx.save(); ctx.globalAlpha *= o.alpha ?? 1;
	S.rrect(x, y, w, h, h / 2);
	ctx.fillStyle = p > 0.5 ? GREEN : '#C9CED4'; ctx.fill();
	ctx.beginPath(); ctx.arc(x + h / 2 + (w - h) * p, y + h / 2, h / 2 - 6, 0, Math.PI * 2);
	ctx.fillStyle = '#FFFFFF'; ctx.shadowColor = 'rgba(0,0,0,0.2)'; ctx.shadowBlur = 6; ctx.fill();
	ctx.restore();
}

// Tick in a circle (done), drawn on at t0.
export function tickCircle(cx, cy, r, t, t0, col = GREEN) {
	const ctx = S.getCtx();
	const a = appear(t, t0, 0.35);
	if (a < 0.02) return;
	ctx.save(); ctx.globalAlpha *= a;
	ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fillStyle = col; ctx.fill();
	const p = ease.out(seg(t, t0 + 0.1, t0 + 0.45));
	ctx.lineWidth = r * 0.22; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.strokeStyle = '#FFFFFF';
	ctx.beginPath();
	const pts = [[-0.45, 0.02], [-0.12, 0.34], [0.5, -0.32]];
	ctx.moveTo(cx + pts[0][0] * r, cy + pts[0][1] * r);
	if (p < 0.4) { const q = p / 0.4; ctx.lineTo(cx + lerp(pts[0][0], pts[1][0], q) * r, cy + lerp(pts[0][1], pts[1][1], q) * r); }
	else { ctx.lineTo(cx + pts[1][0] * r, cy + pts[1][1] * r); const q = (p - 0.4) / 0.6; ctx.lineTo(cx + lerp(pts[1][0], pts[2][0], q) * r, cy + lerp(pts[1][1], pts[2][1], q) * r); }
	ctx.stroke(); ctx.restore();
}

// Numbered step badge (filled circle with a digit).
export function numBadge(n, cx, cy, r, a = 1, col = C.accent) {
	const ctx = S.getCtx();
	ctx.save(); ctx.globalAlpha *= a;
	ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fillStyle = col; ctx.fill(); ctx.restore();
	S.text(String(n), cx, cy + 2, { kind: 'display', size: Math.round(r * 1.26), color: '#FFFFFF', align: 'center', baseline: 'middle', alpha: a, bg: col, tag: 'num' });
}

// "Do this week" row, lesson 1 master layout (s13): white card w x 125, badge r 38 at x+75, text 44 px at y+80.
export function actionRow(n, str, x, y, w, t, t0, o = {}) {
	const a = appear(t, t0, 0.5);
	if (a < 0.02) return;
	const yy = y + (1 - a) * 12;
	S.card(x, yy, w, 125, { r: 22, alpha: a });
	numBadge(n, x + 75, yy + 62, 38, a);
	S.text(str, x + 145, yy + 80, { size: o.size || 44, color: C.ink, alpha: a, bg: C.surface, maxW: w - 170, tag: 'action' });
}

// Disclaimer line for the closing scene (SPEC-POLISH D4): 40 px Inter regular #2B333D, x 120, baseline 700 (above the source band).
export function disclaimer(str, t, t0, x = 120, y = 700) {
	S.text(str, x, y, { kind: 'bodyReg', size: 40, color: '#2B333D', alpha: appear(t, t0, 0.5), bg: C.bg, tag: 'disclaimer' });
}

// Light film grain over the whole frame (deterministic per frame).
export function grain(t, amt = 0.05) {
	const ctx = S.getCtx();
	const f = Math.floor(t * 30);
	ctx.save(); ctx.globalAlpha = amt;
	let s = f * 9301 + 49297;
	for (let i = 0; i < 1400; i++) {
		s = (s * 9301 + 49297) % 233280; const x = (s / 233280) * 1920;
		s = (s * 9301 + 49297) % 233280; const y = (s / 233280) * 1080;
		ctx.fillStyle = i % 2 ? '#000' : '#fff'; ctx.fillRect(x, y, 2, 2);
	}
	ctx.restore();
}

// Lifebuoy ring (lesson 4's title-card illustration, used here on the "Next lesson" card): red/white quarters, rope.
export function lifebuoy(cx, cy, r, a = 1, spin = 0) {
	const ctx = S.getCtx();
	const ri = r * 0.56;
	ctx.save(); ctx.globalAlpha *= a;
	ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.arc(cx, cy, ri, 0, Math.PI * 2, true); ctx.fillStyle = '#FFFFFF'; ctx.fill();
	for (let i = 0; i < 4; i++) {
		const a0 = spin + i * Math.PI / 2 + Math.PI / 4 - 0.38, a1 = a0 + 0.76;
		ctx.beginPath(); ctx.arc(cx, cy, r, a0, a1); ctx.arc(cx, cy, ri, a1, a0, true); ctx.closePath(); ctx.fillStyle = RED; ctx.fill();
	}
	ctx.lineWidth = Math.max(2, r * 0.02); ctx.strokeStyle = '#3B4E62';
	ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.stroke();
	ctx.beginPath(); ctx.arc(cx, cy, ri, 0, Math.PI * 2); ctx.stroke();
	ctx.restore();
}

// Soft dip through the cream background at a scene boundary (STEER S6, same as lesson 4's creamFade):
// fin = seconds fading up from cream at the start, fout = seconds fading to cream ending on the last frame.
export function creamFade(t, d, fin = 0, fout = 0) {
	const ctx = S.getCtx();
	let a = 0;
	if (fin) a = Math.max(a, 1 - seg(t, 0, fin));
	if (fout) a = Math.max(a, seg(t, d - fout - 1 / 30, d - 1 / 30));
	if (a <= 0) return;
	ctx.save(); ctx.globalAlpha = ease.inOut(a); ctx.fillStyle = C.bg; ctx.fillRect(0, 0, 1920, 1080); ctx.restore();
}
