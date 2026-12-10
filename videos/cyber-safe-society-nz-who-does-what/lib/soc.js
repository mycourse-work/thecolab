// Shared helpers for the cyber-safe-society-nz videos (on top of lib/style.js).
// Layout rules: 1920x1080, ALL content above y = 800 (captions and the player control bar sit below),
// text >= 36 px for body, >= 44 px for card titles, >= 28 px for small labels and source lines.
import * as S from './style.js';
export { S };
const { C } = S;

export const SAFE_BOTTOM = 800;
export const RED = '#B3261E', REDSOFT = '#FDECEA', GREEN = '#1E6B3A', GREENSOFT = '#E6F4EA', AMBER = '#8A5300', AMBERSOFT = '#FFF3DC';

// ---------- word timing (from scenes/timeline.js, built from the narration timestamps) ----------
const norm = (w) => w.toLowerCase().replace(/[’']/g, '').replace(/[^\w$]+/g, '');
// at(sid, 'bank') -> scene-local start time (s) of the first spoken "bank"; at(sid, 'bank', 2) -> second.
// at(sid, 'phrase of words') matches consecutive words. Throws if not spoken (so timing never silently drifts).
export function at(sid, phrase, nth = 1) {
	const ws = window.TL.scenes[sid].words, p = phrase.split(/\s+/).map(norm);
	let n = 0;
	for (let i = 0; i + p.length <= ws.length; i++) {
		if (p.every((x, k) => norm(ws[i + k].w) === x) && ++n === nth) return ws[i].s;
	}
	throw new Error(`"${phrase}" (#${nth}) is not spoken in ${sid}`);
}
export const endOf = (sid, phrase, nth = 1) => {
	const ws = window.TL.scenes[sid].words, p = phrase.split(/\s+/).map(norm);
	let n = 0;
	for (let i = 0; i + p.length <= ws.length; i++) if (p.every((x, k) => norm(ws[i + k].w) === x) && ++n === nth) return ws[i + p.length - 1].e;
	throw new Error(`"${phrase}" not spoken in ${sid}`);
};
export const sceneDur = (sid) => window.TL.scenes[sid].dur;

// ---------- images ----------
export const loadImg = (src) => new Promise((r, j) => { const i = new Image(); i.onload = () => r(i); i.onerror = j; i.src = src; });
// Cover-crop an image into a rounded box with a slow push (zoom z0 -> z1 over the scene). fx,fy = focus 0..1.
export function photo(img, x, y, w, h, t, dur, o = {}) {
	const ctx = S.getCtx(), z = S.lerp(o.z0 ?? 1.0, o.z1 ?? 1.05, S.ease.inOut(S.clamp(t / dur)));
	const ir = img.width / img.height, br = w / h;
	let sw = br > ir ? img.width : img.height * br, sh = br > ir ? img.width / br : img.height;
	sw /= z; sh /= z;
	const sx = (img.width - sw) * (o.fx ?? 0.5), sy = (img.height - sh) * (o.fy ?? 0.5);
	ctx.save(); ctx.globalAlpha *= o.alpha ?? 1;
	if (o.shadow !== false) { ctx.shadowColor = 'rgba(38,51,65,0.18)'; ctx.shadowBlur = 30; ctx.shadowOffsetY = 10; }
	S.rrect(x, y, w, h, o.r ?? 24); ctx.fillStyle = '#ddd'; ctx.fill(); ctx.shadowColor = 'transparent';
	ctx.clip(); ctx.drawImage(img, sx, sy, sw, sh, x, y, w, h);
	ctx.restore();
}

// ---------- type ----------
// Eyebrow (small caps label) + title at the top-left. Title wraps at maxW. Returns bottom y of the title.
export function header(eyebrow, title, t, t0 = 0.1, o = {}) {
	const x = o.x ?? 120, size = o.size ?? 64, maxW = o.maxW ?? 1500;
	const a = S.appear(t, t0, 0.6), b = S.appear(t, t0 + 0.15, 0.7);
	if (eyebrow) S.text(eyebrow.toUpperCase(), x, 92 + (1 - a) * 12, { size: 30, color: C.accent, alpha: a, tag: 'eyebrow' });
	const lines = S.wrap(title, 'display', size, maxW);
	lines.forEach((ln, i) => S.text(ln, x, 172 + i * size * 1.12 + (1 - b) * 20, { kind: 'display', size, color: C.ink, alpha: b, tag: 'headline' }));
	return 172 + (lines.length - 1) * size * 1.12 + 20;
}
// Source line in the reserved band (y 728-800; nothing else may enter it): 32 px, darkest ink, x 120, baseline 770.
// Format "Source: <publisher, document> · <date or checked 11 Dec 2026>". o.plate = solid cream plate (photo scenes).
export const BAND_TOP = 728, CONTENT_BOTTOM = 712;
export function source(str, alpha = 1, o = {}) {
	if (alpha <= 0) return;
	if (o.plate) {
		const ctx = S.getCtx(); ctx.save(); ctx.font = S.font('bodyReg', 42); const w = ctx.measureText(str).width;
		ctx.globalAlpha *= alpha; S.rrect(96, 724, w + 48, 64, 12); ctx.fillStyle = C.bg; ctx.fill(); ctx.restore();
	}
	S.text(str, 120, 772, { kind: 'bodyReg', size: 42, color: C.ink, alpha, tag: 'source', bg: C.bg, maxW: 1680 });
}
// Cream wash for photo <-> cream joins: 0..1 over the first / last 0.4 s of the scene (STANDARDS 4).
export function creamEdges(t, D, o = {}) {
	const od = o.outDur ?? 0.45;
	const a = Math.max(o.in === false ? 0 : 1 - S.clamp(t / 0.4), o.out === false ? 0 : S.clamp((t - (D - od)) / (od - 1 / 30)));   // fully cream on the last frame (no jump at the join)
	if (a <= 0) return;
	const ctx = S.getCtx(); ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = C.bg; ctx.fillRect(o.x ?? 0, o.y ?? 0, o.w ?? 1920, o.h ?? 1080); ctx.restore();
}
// Small logo, top-right.
let logo;
export async function setupSoc() {
	const ctx = await S.setup();
	logo = await loadImg(new URL('../assets/logo.png', import.meta.url).href);
	return ctx;
}
export function logoTop() {
	// no corner logo on content slides: one header pattern across the four lessons (logo is on the title and closing cards)
}

// ---------- simple glyphs (drawn, not stock): name in bank, report (page with lines), phone, chat, sms, lock, check, cross, link, people, clock, key, alert, house
export function glyph(name, cx, cy, s, col = C.accent, lw) {
	const ctx = S.getCtx(), r = s / 2;
	ctx.save(); ctx.translate(cx, cy); ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = lw ?? Math.max(3, s * 0.08); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
	ctx.beginPath();
	switch (name) {
		case 'bank':
			ctx.moveTo(-r, -r * 0.35); ctx.lineTo(0, -r); ctx.lineTo(r, -r * 0.35); ctx.closePath(); ctx.stroke(); ctx.beginPath();
			for (const px of [-0.65, -0.22, 0.22, 0.65]) { ctx.moveTo(px * r, -r * 0.2); ctx.lineTo(px * r, r * 0.6); }
			ctx.moveTo(-r, r * 0.85); ctx.lineTo(r, r * 0.85); ctx.stroke(); break;
		case 'report': // a plain page with a folded corner and text lines (no shield, seal or badge shapes for agencies)
			ctx.moveTo(-r * 0.62, -r * 0.9); ctx.lineTo(r * 0.3, -r * 0.9); ctx.lineTo(r * 0.62, -r * 0.58); ctx.lineTo(r * 0.62, r * 0.9); ctx.lineTo(-r * 0.62, r * 0.9); ctx.closePath(); ctx.stroke();
			ctx.beginPath(); ctx.moveTo(r * 0.3, -r * 0.9); ctx.lineTo(r * 0.3, -r * 0.58); ctx.lineTo(r * 0.62, -r * 0.58); ctx.stroke();
			ctx.beginPath(); for (const [ly, lw] of [[-0.25, 0.8], [0.12, 0.8], [0.49, 0.55]]) { ctx.moveTo(-r * 0.36, r * ly); ctx.lineTo(-r * 0.36 + r * lw, r * ly); } ctx.stroke(); break;
		case 'phone':
			ctx.moveTo(-r * 0.75, -r * 0.55); ctx.quadraticCurveTo(-r * 0.75, -r * 0.95, -r * 0.35, -r * 0.9); ctx.lineTo(-r * 0.2, -r * 0.5); ctx.lineTo(-r * 0.4, -r * 0.25);
			ctx.quadraticCurveTo(-r * 0.1, r * 0.25, r * 0.25, r * 0.4); ctx.lineTo(r * 0.5, r * 0.2); ctx.lineTo(r * 0.9, r * 0.35); ctx.quadraticCurveTo(r * 0.95, r * 0.75, r * 0.55, r * 0.75);
			ctx.quadraticCurveTo(-r * 0.75, r * 0.55, -r * 0.75, -r * 0.55); ctx.stroke(); break;
		case 'chat':
			S.rrect(-r, -r * 0.75, r * 2, r * 1.3, r * 0.3); ctx.stroke(); ctx.beginPath(); ctx.moveTo(-r * 0.5, r * 0.55); ctx.lineTo(-r * 0.6, r); ctx.lineTo(-r * 0.1, r * 0.55); ctx.stroke(); break;
		case 'sms':
			S.rrect(-r * 0.6, -r, r * 1.2, r * 2, r * 0.22); ctx.stroke(); ctx.beginPath(); ctx.moveTo(-r * 0.3, -r * 0.4); ctx.lineTo(r * 0.3, -r * 0.4); ctx.moveTo(-r * 0.3, -r * 0.05); ctx.lineTo(r * 0.15, -r * 0.05); ctx.stroke(); ctx.beginPath(); ctx.arc(0, r * 0.65, r * 0.09, 0, 7); ctx.fill(); break;
		case 'lock':
			S.rrect(-r * 0.7, -r * 0.1, r * 1.4, r * 1.05, r * 0.15); ctx.stroke(); ctx.beginPath(); ctx.moveTo(-r * 0.42, -r * 0.1); ctx.lineTo(-r * 0.42, -r * 0.42); ctx.arc(0, -r * 0.42, r * 0.42, Math.PI, 0); ctx.lineTo(r * 0.42, -r * 0.1); ctx.stroke(); break;
		case 'check':
			ctx.moveTo(-r * 0.6, 0); ctx.lineTo(-r * 0.15, r * 0.45); ctx.lineTo(r * 0.65, -r * 0.45); ctx.stroke(); break;
		case 'cross':
			ctx.moveTo(-r * 0.5, -r * 0.5); ctx.lineTo(r * 0.5, r * 0.5); ctx.moveTo(r * 0.5, -r * 0.5); ctx.lineTo(-r * 0.5, r * 0.5); ctx.stroke(); break;
		case 'link':
			ctx.lineWidth *= 1.1; S.rrect(-r, -r * 0.3, r * 1.15, r * 0.6, r * 0.3); ctx.stroke(); ctx.beginPath(); S.rrect(-r * 0.15, -r * 0.3, r * 1.15, r * 0.6, r * 0.3); ctx.stroke(); break;
		case 'people':
			ctx.arc(-r * 0.35, -r * 0.35, r * 0.28, 0, 7); ctx.moveTo(r * 0.63, -r * 0.35); ctx.arc(r * 0.35, -r * 0.35, r * 0.28, 0, 7); ctx.stroke(); ctx.beginPath();
			ctx.moveTo(-r * 0.9, r * 0.7); ctx.quadraticCurveTo(-r * 0.35, -r * 0.15, r * 0.15, r * 0.7); ctx.moveTo(-r * 0.15, r * 0.7); ctx.quadraticCurveTo(r * 0.35, -r * 0.15, r * 0.9, r * 0.7); ctx.stroke(); break;
		case 'clock':
			ctx.arc(0, 0, r * 0.9, 0, 7); ctx.stroke(); ctx.beginPath(); ctx.moveTo(0, -r * 0.55); ctx.lineTo(0, 0); ctx.lineTo(r * 0.4, r * 0.25); ctx.stroke(); break;
		case 'key':
			ctx.arc(-r * 0.45, 0, r * 0.35, 0, 7); ctx.moveTo(-r * 0.1, 0); ctx.lineTo(r * 0.9, 0); ctx.moveTo(r * 0.6, 0); ctx.lineTo(r * 0.6, r * 0.3); ctx.moveTo(r * 0.85, 0); ctx.lineTo(r * 0.85, r * 0.25); ctx.stroke(); break;
		case 'alert':
			ctx.moveTo(0, -r * 0.9); ctx.lineTo(r * 0.95, r * 0.8); ctx.lineTo(-r * 0.95, r * 0.8); ctx.closePath(); ctx.stroke(); ctx.beginPath(); ctx.moveTo(0, -r * 0.3); ctx.lineTo(0, r * 0.25); ctx.stroke(); ctx.beginPath(); ctx.arc(0, r * 0.52, r * 0.07, 0, 7); ctx.fill(); break;
		case 'house':
			ctx.moveTo(-r * 0.85, -r * 0.05); ctx.lineTo(0, -r * 0.85); ctx.lineTo(r * 0.85, -r * 0.05); ctx.moveTo(-r * 0.65, -r * 0.2); ctx.lineTo(-r * 0.65, r * 0.8); ctx.lineTo(r * 0.65, r * 0.8); ctx.lineTo(r * 0.65, -r * 0.2); ctx.stroke(); break;
	}
	ctx.restore();
}

// ---------- lesson 3: the "map" of six places, carried through scenes s03-s09 ----------
export const PLACES = [
	{ key: 'bank', name: 'Your bank', job: 'Money lost', glyph: 'bank' },
	{ key: 'ncsc', name: 'NCSC', job: 'Report it', glyph: 'report' },
	{ key: 'police', name: 'Police', job: '111 or 105', glyph: 'phone' },
	{ key: 'netsafe', name: 'Netsafe', job: 'Online harm', glyph: 'chat' },
	{ key: 'dia', name: '7726', job: 'Scam texts', glyph: 'sms' },
	{ key: 'opc', name: 'Privacy Commissioner', job: 'Privacy breaches', glyph: 'lock' },
];
// Left-hand strip of the six places (x 60..400, y 140..704, clear of the source band). active = key to highlight. a = alpha.
export function placeStrip(active, a = 1) {
	const ctx = S.getCtx(), x = 60, w = 340, h = 84, gap = 12, y0 = 140;
	PLACES.forEach((p, i) => {
		const y = y0 + i * (h + gap), on = p.key === active;
		ctx.save(); ctx.globalAlpha *= a * (on ? 1 : 0.85);
		S.rrect(x, y, w, h, 18); ctx.fillStyle = on ? C.accent : C.surface; ctx.fill();
		ctx.lineWidth = 2; ctx.strokeStyle = on ? C.accent : C.line; ctx.stroke();
		ctx.restore();
		glyph(p.glyph, x + 50, y + h / 2, 42, on ? '#FFFFFF' : C.accent);
		// full name; "Privacy Commissioner" on two lines
		const lines = p.name === 'Privacy Commissioner' ? ['Privacy', 'Commissioner'] : [p.name];
		lines.forEach((ln, k) => S.text(ln, x + 92, y + h / 2 + 1 + (k - (lines.length - 1) / 2) * 34, { size: lines.length > 1 ? 30 : 32, color: on ? '#FFFFFF' : C.ink, baseline: 'middle', alpha: a, bg: on ? C.accent : C.surface, tag: 'strip' }));
	});
}

// ---------- lesson 4: the three circles, carried through ----------
export const CIRCLES = [
	{ key: 'family', name: 'Family' },
	{ key: 'club', name: 'Club or group' },
	{ key: 'community', name: 'Community' },
];
// Small badge of the three circles at top-right (x ~1500..1840, y 60..240), active highlighted.
export function circlesBadge(active, a = 1) {
	const ctx = S.getCtx(), cx = 1700, cy = 175, R = [40, 72, 104];
	ctx.save(); ctx.globalAlpha *= a;
	for (let i = 2; i >= 0; i--) {
		ctx.beginPath(); ctx.arc(cx, cy, R[i], 0, Math.PI * 2);
		ctx.fillStyle = CIRCLES[i].key === active ? C.accent : i === 0 ? '#D7ECF8' : i === 1 ? '#E7F2F9' : '#F1F6F9';
		ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = C.accentLine; ctx.stroke();
	}
	ctx.restore();
	const i = CIRCLES.findIndex((c) => c.key === active);
	if (i >= 0) S.text(CIRCLES[i].name, cx, cy + R[2] + 44, { size: 30, color: C.accent, align: 'center', alpha: a, tag: 'badge' });
}

// ---------- end-of-scene fade (steer 11 Dec: joins are checked per frame, no hard cuts) ----------
// Every scene except the last one in window.TL.scenes ends with a 0.3 s fade to the cream background.
// Wraps whatever renderAt the scene installs, so the scenes need no change.
{
	let wrapped;
	const ids = Object.keys((window.TL && window.TL.scenes) || {}), last = ids[ids.length - 1];
	const isLast = () => !!last && new RegExp(`/${last}\\.html$`).test(location.pathname);
	const fade = (t) => {
		const D = window.SCENE && window.SCENE.duration;
		if (!D || isLast()) return;
		const a = (window.SCENE.endFadeTo ?? 1) * S.ease.inOut(S.seg(t, D - 0.3, D - 1 / 30));   // fully cream on the last frame (endFadeTo < 1: a faint trace stays, dissolving into the next scene's fade-in)
		if (a > 0) { const c = S.getCtx(); c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = a; c.fillStyle = C.bg; c.fillRect(0, 0, 1920, 1080); c.restore(); }
	};
	Object.defineProperty(window, 'renderAt', {
		configurable: true,
		get() { return wrapped; },
		set(f) {
			wrapped = (t) => { const r = f(t); if (r && typeof r.then === 'function') return r.then(() => fade(t)); fade(t); return r; };
		},
	});
}
