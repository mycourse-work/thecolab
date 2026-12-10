// Shared helpers for the cyber-safe-you-nz lane A videos (TheColab theme, 1920x1080).
// Type minimums (M1 QA rules): body >= 36 px, card titles >= 44 px, labels >= 30 px; all content above y = 800.
import * as S from './style.js';
import * as E from './extra.js';
export { S, E };
export const { C } = S;
export const RED = { bg: '#FDECEC', fg: '#8E1B1B', bd: '#DC8585', solid: '#B91C1C' };
export const GREEN = { bg: '#E7F3EB', fg: '#1F5130', bd: '#7FBC94', solid: '#2F6F44' };
export const AMBER = { bg: '#FEF4E2', fg: '#7C3E06', bd: '#E2AC55', solid: '#B45309' };
export const CHAPTERS = 4;

export async function setup() { await E.setup(); }
// icons follow the alpha of the most recent box() (their card) unless o.alpha is given; header() resets it each frame
let LAST_A = 1;

// --- timing from the narration alignment (scenes/timing.js sets window.TIMING) ---
const norm = (w) => w.toLowerCase().replace(/[’']/g, "'").replace(/[^a-z0-9$]/g, '');
export function cue(sid, phrase, nth = 0) {
	const words = window.TIMING[sid].words;
	const p = phrase.split(/\s+/).map(norm);
	let hit = 0;
	for (let i = 0; i <= words.length - p.length; i++) {
		let ok = true;
		for (let k = 0; k < p.length; k++) if (norm(words[i + k][0]) !== p[k]) { ok = false; break; }
		if (ok) { if (hit === nth) return words[i][1]; hit++; }
	}
	throw new Error(`cue not found: ${sid} "${phrase}"`);
}
export const dur = (sid) => window.TIMING[sid].dur;

export const ap = (t, t0, d = 0.55) => S.appear(t, t0, d);

// --- header: eyebrow + title + chapter pills; returns y below title ---
export function header(eyebrow, title, t, ch, o = {}) {
	LAST_A = 1;
	const a = o.alpha ?? 1;
	if (eyebrow) S.text(eyebrow.toUpperCase(), 120, 96, { size: 30, color: C.accent, alpha: a, tag: 'eyebrow' });
	let y = 96;
	if (title) {
		const size = o.size || 64;
		const lines = S.wrap(title, 'display', size, o.maxW || 1500);
		lines.forEach((ln, i) => S.text(ln, 120, 172 + i * (size + 10), { kind: 'display', size, color: C.ink, alpha: a, tag: 'headline' }));
		y = 172 + (lines.length - 1) * (size + 10) + 30;
	}
	const ctx = S.getCtx();
	ctx.save(); ctx.globalAlpha = a;
	for (let i = 0; i < CHAPTERS; i++) {
		// o.allDone: wrap-up scenes show every step as done (all dots filled, none active)
		const on = o.allDone || i === ch - 1;
		const w = !o.allDone && i === ch - 1 ? 32 : 14, cx = 1660 + i * 44;
		ctx.beginPath(); ctx.roundRect(cx - w / 2, 82, w, 12, 6);
		ctx.fillStyle = on ? C.accent : C.lineStrong; ctx.fill();
	}
	ctx.restore();
	return y;
}

// source line (STEER S1): ONE short line "Publisher · page · date", 42 px Inter regular, #2B333D on cream
// (#EDE8E0 on dark), baseline y 790 so descenders end <= 800. Reserved band y 735-800: all other content ends at y <= 710.
export const SRC_Y = 790;
export const CONTENT_MAX_Y = 710;
export function source(str, t, t0 = 0.6, x = 120, o = {}) {
	S.text(str, x, SRC_Y, { kind: 'bodyReg', size: 42, color: o.dark ? '#EDE8E0' : '#2B333D', alpha: ap(t, t0) * (o.alpha ?? 1), tag: 'source' });
}

// content scenes carry no logo (SPEC 3); logo() is used on the title and closing cards only
export function footer() {}
// brand logo, right edge at x, bottom edge at y (STEER S1: out of the source band, bottom edge <= 710)
export function logo(x = 1800, y = 710, w = 170, alpha = 1) {
	const h = S.logoCentre(-9999, -9999, w, 0);
	S.logoCentre(x - w / 2, y - h / 2, w, alpha);
}

// rounded box helper
export function box(x, y, w, h, o = {}) {
	const ctx = S.getCtx();
	LAST_A = o.alpha ?? 1;
	ctx.save(); ctx.globalAlpha *= o.alpha ?? 1;
	if (o.shadow !== false) { ctx.shadowColor = 'rgba(38,51,65,0.12)'; ctx.shadowBlur = o.blur ?? 26; ctx.shadowOffsetY = 8; }
	S.rrect(x, y, w, h, o.r ?? 22); ctx.fillStyle = o.fill || C.surface; ctx.fill();
	ctx.shadowColor = 'transparent';
	if (o.stroke !== null) { ctx.lineWidth = o.lw ?? 2; ctx.strokeStyle = o.stroke || C.line; ctx.stroke(); }
	ctx.restore();
}

// message bubble with wrapped text; returns height
export function bubble(str, x, y, maxW, o = {}) {
	const size = o.size || 36, pad = o.pad || 24, lh = Math.round(size * 1.3);
	const lines = S.wrap(str, o.kind || 'bodyReg', size, maxW - pad * 2);
	const ctx = S.getCtx();
	ctx.save(); ctx.font = S.font(o.kind || 'bodyReg', size);
	const w = Math.min(maxW, Math.max(...lines.map((l) => ctx.measureText(l).width)) + pad * 2);
	ctx.restore();
	const h = lines.length * lh + pad * 1.6;
	const a = o.alpha ?? 1;
	const fill = o.fill || '#E9E6DF';
	const bx = o.side === 'right' ? x + maxW - w : x;
	ctx.save(); ctx.globalAlpha *= a;
	S.rrect(bx, y, w, h, 26); ctx.fillStyle = fill; ctx.fill();
	ctx.restore();
	lines.forEach((ln, i) => S.text(ln, bx + pad, y + pad * 0.8 + size * 0.85 + i * lh, { kind: o.kind || 'bodyReg', size, color: o.color || C.ink, alpha: a, bg: fill, tag: 'bubble' }));
	return h;
}

// stamp: rotated outlined label
export function stamp(str, cx, cy, o = {}) {
	const ctx = S.getCtx();
	const a = o.alpha ?? 1, sc = o.scale ?? 1, size = o.size || 44, col = o.color || RED.solid;
	ctx.save(); ctx.globalAlpha *= a; ctx.translate(cx, cy); ctx.rotate(o.rot ?? -0.12); ctx.scale(sc, sc);
	ctx.font = S.font('body', size);
	const w = ctx.measureText(str).width + 44, h = size * 1.6;
	ctx.fillStyle = o.fill || '#FFFFFF';
	S.rrect(-w / 2, -h / 2, w, h, 12); ctx.fill();
	ctx.lineWidth = 5; ctx.strokeStyle = col; ctx.stroke();
	ctx.fillStyle = col; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
	ctx.fillText(str, 0, 2);
	ctx.restore();
	// record box (approx, unrotated) for the layout check
	window.__boxes.push({ str, tag: 'stamp', x: cx - 10, y: cy - 10, w: 20, h: 20, color: '#B91C1C', bg: '#FFFFFF' });
}

// pill label with explicit colours; returns width
export function pill(str, x, y, o = {}) {
	const size = o.size || 32, ctx = S.getCtx(), a = o.alpha ?? 1;
	ctx.save(); ctx.font = S.font(o.kind || 'body', size);
	const w = ctx.measureText(str).width + size * 1.3, h = Math.round(size * 1.8);
	ctx.globalAlpha *= a;
	const bx = o.align === 'center' ? x - w / 2 : o.align === 'right' ? x - w : x;
	S.rrect(bx, y, w, h, h / 2); ctx.fillStyle = o.fill || C.accentSoft; ctx.fill();
	if (o.stroke) { ctx.lineWidth = 2; ctx.strokeStyle = o.stroke; ctx.stroke(); }
	ctx.restore();
	S.text(str, bx + w / 2, y + h / 2 + 1, { kind: o.kind || 'body', size, color: o.color || C.accent, align: 'center', baseline: 'middle', alpha: a, bg: o.fill || C.accentSoft, tag: 'pill' });
	return w;
}

// simple line icons drawn in a size s box centred at cx,cy
export function glyph(name, cx, cy, s, col = C.accent, o = {}) {
	const ctx = S.getCtx();
	const lw = o.lw || 0;
	ctx.save(); ctx.globalAlpha *= (o.alpha ?? LAST_A); ctx.translate(cx, cy); ctx.strokeStyle = col; ctx.fillStyle = col;
	ctx.lineWidth = lw || Math.max(3, s * 0.07); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
	const r = s / 2;
	switch (name) {
		case 'sms': // speech bubble with dots
			ctx.beginPath(); ctx.roundRect(-r * 0.9, -r * 0.7, r * 1.8, r * 1.2, r * 0.3); ctx.stroke();
			ctx.beginPath(); ctx.moveTo(-r * 0.4, r * 0.5); ctx.lineTo(-r * 0.6, r * 0.9); ctx.lineTo(-r * 0.05, r * 0.5); ctx.stroke();
			for (let i = -1; i <= 1; i++) { ctx.beginPath(); ctx.arc(i * r * 0.42, -r * 0.1, r * 0.09, 0, 7); ctx.fill(); }
			break;
		case 'mail':
			ctx.beginPath(); ctx.roundRect(-r * 0.9, -r * 0.6, r * 1.8, r * 1.2, r * 0.12); ctx.stroke();
			ctx.beginPath(); ctx.moveTo(-r * 0.85, -r * 0.5); ctx.lineTo(0, r * 0.1); ctx.lineTo(r * 0.85, -r * 0.5); ctx.stroke();
			break;
		case 'call': // handset
			ctx.beginPath();
			ctx.moveTo(-r * 0.55, -r * 0.75); ctx.quadraticCurveTo(-r * 0.95, -r * 0.2, -r * 0.35, r * 0.45);
			ctx.quadraticCurveTo(r * 0.2, r * 0.95, r * 0.75, r * 0.55);
			ctx.lineTo(r * 0.45, r * 0.15); ctx.lineTo(r * 0.15, r * 0.3);
			ctx.quadraticCurveTo(-r * 0.25, r * 0.05, -r * 0.3, -r * 0.3);
			ctx.lineTo(-r * 0.15, -r * 0.55); ctx.closePath(); ctx.stroke();
			break;
		case 'group': // two overlapping bubbles
			ctx.beginPath(); ctx.roundRect(-r * 0.95, -r * 0.75, r * 1.25, r * 0.9, r * 0.25); ctx.stroke();
			ctx.beginPath(); ctx.roundRect(-r * 0.2, -r * 0.2, r * 1.15, r * 0.85, r * 0.25); ctx.stroke();
			break;
		case 'web': // browser window
			ctx.beginPath(); ctx.roundRect(-r * 0.95, -r * 0.75, r * 1.9, r * 1.5, r * 0.15); ctx.stroke();
			ctx.beginPath(); ctx.moveTo(-r * 0.95, -r * 0.35); ctx.lineTo(r * 0.95, -r * 0.35); ctx.stroke();
			for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.arc(-r * 0.72 + i * r * 0.22, -r * 0.55, r * 0.06, 0, 7); ctx.fill(); }
			break;
		case 'lock':
			ctx.lineWidth *= 1.3;
			ctx.beginPath(); ctx.moveTo(-r * 0.4, -r * 0.05); ctx.lineTo(-r * 0.4, -r * 0.35); ctx.arc(0, -r * 0.35, r * 0.4, Math.PI, 0); ctx.lineTo(r * 0.4, -r * 0.05); ctx.stroke();
			ctx.beginPath(); ctx.roundRect(-r * 0.62, -r * 0.08, r * 1.24, r * 0.92, r * 0.12); ctx.fill();
			ctx.save(); ctx.fillStyle = o.bg || '#FFFFFF'; ctx.beginPath(); ctx.arc(0, r * 0.28, r * 0.13, 0, 7); ctx.fill(); ctx.fillRect(-r * 0.05, r * 0.3, r * 0.1, r * 0.24); ctx.restore();
			break;
		case 'check':
			ctx.beginPath(); ctx.moveTo(-r * 0.6, 0); ctx.lineTo(-r * 0.15, r * 0.45); ctx.lineTo(r * 0.65, -r * 0.45); ctx.stroke();
			break;
		case 'cross':
			ctx.beginPath(); ctx.moveTo(-r * 0.5, -r * 0.5); ctx.lineTo(r * 0.5, r * 0.5); ctx.moveTo(r * 0.5, -r * 0.5); ctx.lineTo(-r * 0.5, r * 0.5); ctx.stroke();
			break;
		case 'clock':
			ctx.beginPath(); ctx.arc(0, 0, r * 0.85, 0, 7); ctx.stroke();
			ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -r * 0.55); ctx.moveTo(0, 0); ctx.lineTo(r * 0.4, r * 0.2); ctx.stroke();
			break;
		case 'person':
			ctx.beginPath(); ctx.arc(0, -r * 0.35, r * 0.35, 0, 7); ctx.stroke();
			ctx.beginPath(); ctx.arc(0, r * 0.75, r * 0.7, Math.PI * 1.15, Math.PI * 1.85); ctx.stroke();
			break;
		case 'folder':
			ctx.beginPath(); ctx.moveTo(-r * 0.9, -r * 0.55); ctx.lineTo(-r * 0.3, -r * 0.55); ctx.lineTo(-r * 0.15, -r * 0.35); ctx.lineTo(r * 0.9, -r * 0.35);
			ctx.lineTo(r * 0.9, r * 0.65); ctx.lineTo(-r * 0.9, r * 0.65); ctx.closePath(); ctx.stroke();
			break;
		case 'arrow':
			ctx.beginPath(); ctx.moveTo(-r * 0.8, 0); ctx.lineTo(r * 0.7, 0); ctx.moveTo(r * 0.3, -r * 0.4); ctx.lineTo(r * 0.75, 0); ctx.lineTo(r * 0.3, r * 0.4); ctx.stroke();
			break;
		case 'bank':
			ctx.beginPath(); ctx.moveTo(-r * 0.9, -r * 0.3); ctx.lineTo(0, -r * 0.85); ctx.lineTo(r * 0.9, -r * 0.3); ctx.closePath(); ctx.stroke();
			for (let i = -1; i <= 1; i++) { ctx.beginPath(); ctx.moveTo(i * r * 0.55, -r * 0.15); ctx.lineTo(i * r * 0.55, r * 0.5); ctx.stroke(); }
			ctx.beginPath(); ctx.moveTo(-r * 0.9, r * 0.72); ctx.lineTo(r * 0.9, r * 0.72); ctx.stroke();
			break;
		case 'key':
			ctx.beginPath(); ctx.arc(-r * 0.45, 0, r * 0.35, 0, 7); ctx.stroke();
			ctx.beginPath(); ctx.moveTo(-r * 0.1, 0); ctx.lineTo(r * 0.9, 0); ctx.moveTo(r * 0.6, 0); ctx.lineTo(r * 0.6, r * 0.3); ctx.moveTo(r * 0.85, 0); ctx.lineTo(r * 0.85, r * 0.25); ctx.stroke();
			break;
		case 'blocked': // circle with a slash (no entry)
			ctx.beginPath(); ctx.arc(0, 0, r * 0.78, 0, 7); ctx.stroke();
			ctx.beginPath(); ctx.moveTo(-r * 0.55, r * 0.55); ctx.lineTo(r * 0.55, -r * 0.55); ctx.stroke();
			break;
		case 'fingerprint': // nested ovals, each open at the bottom by a different amount, plus a short core line
			[[0.2, 0.42], [0.36, 0.22], [0.52, 0.14], [0.68, 0.2], [0.84, 0.3]].forEach(([k, gap]) => {
				ctx.beginPath(); ctx.ellipse(0, r * 0.05, r * k * 0.78, r * k, 0, Math.PI * (0.5 + gap), Math.PI * (2.5 - gap)); ctx.stroke();
			});
			ctx.beginPath(); ctx.moveTo(0, -r * 0.02); ctx.lineTo(0, r * 0.3); ctx.stroke();
			break;
		case 'face': // face scan: four corner brackets, eyes, nose, mouth (paired with the "face" option, never with fingerprint)
			[[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(([sx, sy]) => {
				ctx.beginPath(); ctx.moveTo(sx * r * 0.85, sy * r * 0.45); ctx.lineTo(sx * r * 0.85, sy * r * 0.85); ctx.lineTo(sx * r * 0.45, sy * r * 0.85); ctx.stroke();
			});
			ctx.beginPath(); ctx.moveTo(-r * 0.3, -r * 0.32); ctx.lineTo(-r * 0.3, -r * 0.14); ctx.moveTo(r * 0.3, -r * 0.32); ctx.lineTo(r * 0.3, -r * 0.14); ctx.stroke();
			ctx.beginPath(); ctx.moveTo(r * 0.02, -r * 0.3); ctx.lineTo(r * 0.02, r * 0.06); ctx.lineTo(-r * 0.1, r * 0.06); ctx.stroke();
			ctx.beginPath(); ctx.arc(0, r * 0.06, r * 0.34, Math.PI * 0.2, Math.PI * 0.8); ctx.stroke();
			break;
		case 'device': // phone with a circular update arrow
			ctx.beginPath(); ctx.roundRect(-r * 0.5, -r * 0.9, r * 1.0, r * 1.8, r * 0.16); ctx.stroke();
			ctx.beginPath(); ctx.moveTo(-r * 0.12, r * 0.72); ctx.lineTo(r * 0.12, r * 0.72); ctx.stroke();
			ctx.beginPath(); ctx.arc(0, -r * 0.05, r * 0.27, -Math.PI * 0.35, Math.PI * 1.35); ctx.stroke();
			{ const ex = Math.cos(-Math.PI * 0.35) * r * 0.27, ey = -r * 0.05 + Math.sin(-Math.PI * 0.35) * r * 0.27;
			ctx.beginPath(); ctx.moveTo(ex - r * 0.16, ey - r * 0.04); ctx.lineTo(ex + r * 0.02, ey + r * 0.02); ctx.lineTo(ex + r * 0.04, ey - r * 0.17); ctx.stroke(); }
			break;
		case 'remote': // monitor with cursor arrow
			ctx.beginPath(); ctx.roundRect(-r * 0.9, -r * 0.7, r * 1.8, r * 1.15, r * 0.1); ctx.stroke();
			ctx.beginPath(); ctx.moveTo(-r * 0.35, r * 0.75); ctx.lineTo(r * 0.35, r * 0.75); ctx.stroke();
			ctx.beginPath(); ctx.moveTo(-r * 0.1, -r * 0.4); ctx.lineTo(-r * 0.1, r * 0.15); ctx.lineTo(r * 0.05, r * 0.0); ctx.lineTo(r * 0.25, r * 0.25); ctx.lineTo(r * 0.35, r * 0.15); ctx.lineTo(r * 0.15, -r * 0.05); ctx.lineTo(r * 0.35, -r * 0.1); ctx.closePath(); ctx.fill();
			break;
	}
	ctx.restore();
}

// door: a panel that swings open (p 0..1) inside a frame; label under
export function door(cx, cy, w, h, p, o = {}) {
	const ctx = S.getCtx(), a = o.alpha ?? 1;
	ctx.save(); ctx.globalAlpha *= a;
	const x = cx - w / 2, y = cy - h / 2;
	// opening (light)
	S.rrect(x, y, w, h, 10); ctx.fillStyle = o.light || '#FFF6DC'; ctx.fill();
	ctx.lineWidth = 6; ctx.strokeStyle = C.heading; ctx.stroke();
	// panel (perspective squeeze from hinge on left)
	const pw = w * (1 - 0.82 * p);
	ctx.beginPath();
	ctx.moveTo(x, y); ctx.lineTo(x + pw, y + h * 0.06 * p); ctx.lineTo(x + pw, y + h - h * 0.06 * p); ctx.lineTo(x, y + h); ctx.closePath();
	ctx.fillStyle = o.fill || C.accent; ctx.fill();
	// knob
	ctx.beginPath(); ctx.arc(x + pw - w * 0.14 * (1 - p * 0.8), cy, Math.max(4, w * 0.045), 0, 7); ctx.fillStyle = '#F4F1EA'; ctx.fill();
	ctx.restore();
}

// photo layer (cover crop) with optional rounded corners
export function photo(img, x, y, w, h, o = {}) { E.photoCard(img, x, y, w, h, o); }
export const loadImage = E.loadImage;
