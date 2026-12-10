// Shared style sheet + drawing library for every scene. Canvas 2D, 1920x1080.
// A scene page imports this, calls setup(), and defines window.renderAt(t) (t in seconds, scene-local).
// Every text draw goes through text()/headline()/subline() so check.mjs can see the boxes in window.__boxes.

export const W = 1920, H = 1080, FPS = 30;

export const C = {
	bg: '#F4F1EA', surface: '#FFFFFF', surface2: '#FAF8F3',
	ink: '#263341', ink2: '#465565', muted: '#5A6776', heading: '#3B4E62',
	line: '#E3DED3', lineStrong: '#CEC8BA',
	accent: '#036DA0', accentSoft: '#E4F4FD', accentLine: '#B5DFF6', sky: '#05A5F1',
	dark: '#1F2B38',
	// illustration-only tones (muted, sit under the brand palette)
	grass: '#B9C79E', grassDark: '#8FA276', soil: '#D9CBB0', water: '#9FD3EE',
};

export const FONT = {
	display: '500 {s}px "Playfair Display", Georgia, serif',
	body: '600 {s}px Inter, system-ui, sans-serif',
	bodyReg: '400 {s}px Inter, system-ui, sans-serif',
};
export const font = (kind, size) => FONT[kind].replace('{s}', size);

// Layout: safe area and the standard places for headline/subline/illustration/logo.
export const SAFE = { x: 120, y: 90, w: W - 240, h: H - 180 };
export const LAYOUT = {
	headline: { x: 120, y: 150, size: 68, maxW: 1500 },
	subline: { x: 120, y: 236, size: 34, maxW: 1500 }, // pushed down 78px per extra headline line
	art: { x: 120, y: 340, w: 1680, h: 600 }, // illustration zone
	logo: { w: 170, right: 70, bottom: 54 },
};

// ---------- timing ----------
export const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
export const lerp = (a, b, p) => a + (b - a) * p;
export const seg = (t, a, b) => clamp((t - a) / (b - a)); // 0..1 progress of t through [a,b]
export const ease = {
	out: (p) => 1 - Math.pow(1 - p, 3),
	inOut: (p) => (p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2),
	back: (p) => { const c = 1.5; return 1 + (c + 1) * Math.pow(p - 1, 3) + c * Math.pow(p - 1, 2); },
};
// standard "appear" = fade + 24px rise over 0.6s from t0
export const appear = (t, t0, dur = 0.6) => ease.out(seg(t, t0, t0 + dur));

// ---------- setup ----------
let ctx, logoImg, logoLightImg;
export async function setup() {
	const c = document.getElementById('c');
	c.width = W; c.height = H;
	ctx = c.getContext('2d');
	const base = new URL('..', import.meta.url).href;
	const faces = [
		new FontFace('Inter', `url(${base}assets/fonts/inter-latin.woff2)`, { weight: '400 600' }),
		new FontFace('Playfair Display', `url(${base}assets/fonts/playfair-display-latin.woff2)`, { weight: '500' }),
	];
	for (const f of faces) document.fonts.add(await f.load());
	logoImg = await loadImg(`${base}assets/logo.png`);
	logoLightImg = await loadImg(`${base}assets/logo-light.png`);
	return ctx;
}
const loadImg = (src) => new Promise((r, j) => { const i = new Image(); i.onload = () => r(i); i.onerror = j; i.src = src; });
export const getCtx = () => ctx;
// draw fn() into an offscreen layer, then composite it at one opacity (a group fade: pill and its text fade together)
let layerCv;
export function withLayer(alpha, fn) {
	if (alpha <= 0) return;
	const main = ctx;
	if (!layerCv) { layerCv = document.createElement('canvas'); layerCv.width = W; layerCv.height = H; }
	ctx = layerCv.getContext('2d'); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.clearRect(0, 0, W, H);
	try { fn(); } finally { ctx = main; }
	ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha *= alpha; ctx.drawImage(layerCv, 0, 0); ctx.restore();
}

// call at the top of every renderAt(t)
export function begin() {
	window.__boxes = [];
	ctx.setTransform(1, 0, 0, 1, 0, 0);
	ctx.globalAlpha = 1;
	ctx.fillStyle = C.bg;
	ctx.fillRect(0, 0, W, H);
}

// ---------- text ----------
// text(str, x, y, {kind, size, color, align, alpha, maxW, baseline, tag}) -> {w,h}. Records its box.
export function text(str, x, y, o = {}) {
	const size = o.size || 32;
	ctx.save();
	ctx.font = font(o.kind || 'body', size);
	ctx.fillStyle = o.color || C.ink;
	ctx.textAlign = o.align || 'left';
	ctx.textBaseline = o.baseline || 'alphabetic';
	ctx.globalAlpha *= o.alpha ?? 1;
	const w = ctx.measureText(str).width;
	if (ctx.globalAlpha > 0.02) ctx.fillText(str, x, y);
	ctx.restore();
	const left = o.align === 'center' ? x - w / 2 : o.align === 'right' ? x - w : x;
	const top = o.baseline === 'middle' ? y - size * 0.55 : o.baseline === 'top' ? y : y - size * 0.8;
	const m = ctx.getTransform();
	if ((o.alpha ?? 1) > 0.5)
		window.__boxes.push({ str, tag: o.tag || 'text', x: left * m.a + m.e, y: top * m.d + m.f, w: w * m.a, h: size * 1.05 * m.d, color: o.color || C.ink, bg: o.bg || C.bg, maxW: o.maxW });
	return { w, h: size };
}

// wrap words to maxW; returns lines
export function wrap(str, kind, size, maxW) {
	ctx.save(); ctx.font = font(kind, size);
	const words = str.split(' '), lines = [];
	let cur = '';
	for (const w of words) {
		const tryS = cur ? cur + ' ' + w : w;
		if (ctx.measureText(tryS).width > maxW && cur) { lines.push(cur); cur = w; } else cur = tryS;
	}
	if (cur) lines.push(cur);
	ctx.restore();
	return lines;
}

// Headline + subline in the standard place, with the standard entrance.
export function headline(str, t, t0 = 0.2, o = {}) {
	const L = { ...LAYOUT.headline, ...o };
	const p = appear(t, t0, 0.7);
	const lines = wrap(str, 'display', L.size, L.maxW);
	lastHeadlineLines = lines.length;
	lines.forEach((ln, i) => text(ln, L.x, L.y + i * L.size * 1.15 + (1 - p) * 24, { kind: 'display', size: L.size, color: C.ink, alpha: p, align: L.align, tag: 'headline' }));
	return lines.length;
}
let lastHeadlineLines = 1;
export function subline(str, t, t0 = 1.0, o = {}) {
	const L = { ...LAYOUT.subline, ...o };
	if (o.y === undefined) L.y += (lastHeadlineLines - 1) * 78;
	const p = appear(t, t0, 0.6);
	text(str, L.x, L.y + (1 - p) * 16, { kind: 'body', size: L.size, color: C.accent, alpha: p, align: L.align, tag: 'subline' });
}

// small brand logo bottom-right (scenes 1-4)
export function logoCorner(alpha = 1) {
	const L = LAYOUT.logo, h = (L.w * logoImg.height) / logoImg.width;
	ctx.save(); ctx.globalAlpha = alpha;
	ctx.drawImage(logoImg, W - L.right - L.w, H - L.bottom - h, L.w, h);
	ctx.restore();
}
// big centred logo (CTA); returns its height
export function logoCentre(cx, cy, w, alpha = 1, scale = 1) {
	const h = (w * logoImg.height) / logoImg.width;
	ctx.save(); ctx.globalAlpha = alpha; ctx.translate(cx, cy); ctx.scale(scale, scale);
	ctx.drawImage(logoImg, -w / 2, -h / 2, w, h);
	ctx.restore();
	return h;
}

// chapter progress dots, bottom-left (chapter n of total). Round 2: one dot per chapter.
// Use C.accent for any marker with text (white text on C.accent passes contrast; dark text on C.sky does not).
export function dots(n, total = 5) {
	for (let i = 0; i < total; i++) {
		ctx.beginPath();
		ctx.arc(128 + i * 26, H - 78, 6, 0, Math.PI * 2);
		ctx.fillStyle = i === n - 1 ? C.accent : C.lineStrong;
		ctx.fill();
	}
}

// ---------- shapes ----------
export function rrect(x, y, w, h, r = 18) {
	ctx.beginPath();
	ctx.roundRect(x, y, w, h, r);
}
// white card with soft shadow + hairline border
export function card(x, y, w, h, o = {}) {
	ctx.save();
	ctx.globalAlpha *= o.alpha ?? 1;
	ctx.shadowColor = 'rgba(38,51,65,0.10)'; ctx.shadowBlur = 24; ctx.shadowOffsetY = 8;
	rrect(x, y, w, h, o.r ?? 20);
	ctx.fillStyle = o.fill || C.surface; ctx.fill();
	ctx.shadowColor = 'transparent';
	ctx.lineWidth = 2; ctx.strokeStyle = o.stroke || C.line; ctx.stroke();
	ctx.restore();
}
// labelled pill/chip; returns width
export function chip(label, x, y, o = {}) {
	const size = o.size || 28;
	ctx.save(); ctx.font = font('body', size);
	const w = ctx.measureText(label).width + size * 1.4 + (o.icon ? size * 1.3 : 0), h = size * 1.9;
	ctx.restore();
	const a = o.alpha ?? 1;
	ctx.save(); ctx.globalAlpha *= a;
	rrect(x, y, w, h, h / 2);
	ctx.fillStyle = o.fill || C.accentSoft; ctx.fill();
	ctx.lineWidth = 2; ctx.strokeStyle = o.stroke || C.accentLine; ctx.stroke();
	if (o.icon) icon(o.icon, x + size * 0.7 + size * 0.5, y + h / 2, size * 0.9, o.color || C.accent);
	ctx.restore();
	text(label, x + size * 0.7 + (o.icon ? size * 1.3 : 0), y + h / 2 + 1, { size, color: o.color || C.accent, baseline: 'middle', alpha: a, bg: o.fill || C.accentSoft, tag: 'chip' });
	return w;
}

// phone outline; content drawn by fn(ctx, innerX, innerY, innerW, innerH) clipped to the screen
export function phone(x, y, w, h, fn, o = {}) {
	ctx.save(); ctx.globalAlpha *= o.alpha ?? 1;
	ctx.shadowColor = 'rgba(38,51,65,0.18)'; ctx.shadowBlur = 40; ctx.shadowOffsetY = 14;
	rrect(x, y, w, h, w * 0.14); ctx.fillStyle = C.dark; ctx.fill();
	ctx.shadowColor = 'transparent';
	const p = w * 0.045, ix = x + p, iy = y + p, iw = w - 2 * p, ih = h - 2 * p;
	rrect(ix, iy, iw, ih, w * 0.11); ctx.fillStyle = C.surface2; ctx.fill();
	ctx.save(); ctx.clip();
	if (fn) fn(ctx, ix, iy, iw, ih);
	ctx.restore();
	rrect(x + w / 2 - w * 0.14, iy + 10, w * 0.28, 22, 11); ctx.fillStyle = C.dark; ctx.fill(); // notch
	ctx.restore();
}

// chat bubble (tail bottom-left); returns nothing
export function bubble(x, y, w, h, o = {}) {
	ctx.save(); ctx.globalAlpha *= o.alpha ?? 1;
	rrect(x, y, w, h, 22); ctx.fillStyle = o.fill || C.accent; ctx.fill();
	ctx.beginPath(); ctx.moveTo(x + 26, y + h - 2); ctx.lineTo(x + 10, y + h + 22); ctx.lineTo(x + 54, y + h - 2); ctx.closePath(); ctx.fill();
	ctx.restore();
}

// animated progressive polyline (paddock boundary, river...). p = 0..1 of length drawn
export function trace(pts, p, o = {}) {
	const segs = []; let L = 0;
	for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); segs.push(d); L += d; }
	let left = L * clamp(p);
	ctx.save();
	ctx.lineWidth = o.width || 6; ctx.strokeStyle = o.color || C.accent; ctx.lineJoin = 'round'; ctx.lineCap = 'round';
	if (o.dash) ctx.setLineDash(o.dash);
	ctx.beginPath(); ctx.moveTo(...pts[0]);
	for (let i = 1; i < pts.length && left > 0; i++) {
		const f = Math.min(1, left / segs[i - 1]);
		ctx.lineTo(lerp(pts[i - 1][0], pts[i][0], f), lerp(pts[i - 1][1], pts[i][1], f));
		left -= segs[i - 1];
	}
	ctx.stroke(); ctx.restore();
}

// bar chart growing with p; values 0..1
export function bars(x, y, w, h, values, p, o = {}) {
	const n = values.length, gap = o.gap ?? 10, bw = (w - gap * (n - 1)) / n;
	values.forEach((v, i) => {
		const pi = ease.out(clamp(p * n * 0.6 - i * 0.35));
		const bh = h * v * pi;
		rrect(x + i * (bw + gap), y + h - bh, bw, bh, 6);
		ctx.fillStyle = o.colors ? o.colors[i % o.colors.length] : o.color || C.accent; ctx.fill();
	});
}

// tick in a circle that pops with p
export function tick(cx, cy, r, p, o = {}) {
	if (p <= 0) return;
	const s = ease.back(clamp(p));
	ctx.save(); ctx.translate(cx, cy); ctx.scale(s, s);
	ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.fillStyle = o.fill || C.accent; ctx.fill();
	ctx.strokeStyle = '#fff'; ctx.lineWidth = r * 0.22; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
	ctx.beginPath(); ctx.moveTo(-r * 0.42, 0); ctx.lineTo(-r * 0.1, r * 0.32); ctx.lineTo(r * 0.45, -r * 0.34); ctx.stroke();
	ctx.restore();
}

// ---------- icons (centred at cx,cy, size s, stroke colour col) ----------
// names: rain, river, soil, grass, cow, scale, price, doc, play, question, lock, pin, chart
export function icon(name, cx, cy, s, col = C.accent) {
	ctx.save(); ctx.translate(cx, cy); ctx.strokeStyle = col; ctx.fillStyle = col;
	ctx.lineWidth = Math.max(2, s * 0.09); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
	const r = s / 2;
	ctx.beginPath();
	switch (name) {
		case 'rain': // drop
			ctx.moveTo(0, -r); ctx.bezierCurveTo(r * 0.9, -r * 0.05, r * 0.75, r, 0, r); ctx.bezierCurveTo(-r * 0.75, r, -r * 0.9, -r * 0.05, 0, -r); ctx.fill(); break;
		case 'river':
			for (const dy of [-0.4, 0.05, 0.5]) { ctx.moveTo(-r, dy * r); ctx.bezierCurveTo(-r * 0.5, (dy - 0.3) * r, -r * 0.1, (dy + 0.3) * r, r * 0.3, dy * r); ctx.quadraticCurveTo(r * 0.65, (dy - 0.2) * r, r, dy * r); }
			ctx.stroke(); break;
		case 'soil':
			ctx.moveTo(-r, -r * 0.2); ctx.lineTo(r, -r * 0.2); ctx.stroke(); ctx.beginPath();
			for (const [px, py] of [[-0.5, 0.25], [0.1, 0.45], [0.55, 0.15], [-0.15, 0.75], [0.6, 0.7]]) { ctx.moveTo(px * r + r * 0.12, py * r); ctx.arc(px * r, py * r, r * 0.12, 0, Math.PI * 2); }
			ctx.fill(); ctx.beginPath(); ctx.moveTo(-r * 0.3, -r * 0.2); ctx.quadraticCurveTo(-r * 0.3, -r * 0.8, r * 0.15, -r); ctx.stroke(); break;
		case 'grass':
			ctx.moveTo(-r, r); ctx.lineTo(r, r);
			ctx.moveTo(-r * 0.6, r); ctx.quadraticCurveTo(-r * 0.6, 0, -r * 0.9, -r * 0.5);
			ctx.moveTo(0, r); ctx.quadraticCurveTo(0, -r * 0.2, r * 0.15, -r);
			ctx.moveTo(r * 0.55, r); ctx.quadraticCurveTo(r * 0.55, 0, r * 0.9, -r * 0.4); ctx.stroke(); break;
		case 'cow': // simple head
			ctx.ellipse(0, r * 0.1, r * 0.55, r * 0.7, 0, 0, Math.PI * 2); ctx.stroke(); ctx.beginPath();
			ctx.ellipse(-r * 0.85, -r * 0.35, r * 0.3, r * 0.15, -0.3, 0, Math.PI * 2); ctx.moveTo(r * 1.15, -r * 0.35);
			ctx.ellipse(r * 0.85, -r * 0.35, r * 0.3, r * 0.15, 0.3, 0, Math.PI * 2); ctx.stroke(); ctx.beginPath();
			ctx.ellipse(0, r * 0.5, r * 0.4, r * 0.22, 0, 0, Math.PI * 2); ctx.stroke(); break;
		case 'scale': // dial weighing scale: round dial with needle on a platform base
			ctx.arc(0, -r * 0.28, r * 0.62, 0, Math.PI * 2); ctx.stroke(); ctx.beginPath();
			ctx.moveTo(0, -r * 0.28); ctx.lineTo(r * 0.32, -r * 0.6); ctx.stroke(); ctx.beginPath();
			ctx.arc(0, -r * 0.28, r * 0.1, 0, Math.PI * 2); ctx.fill(); ctx.beginPath();
			ctx.moveTo(-r * 0.75, r * 0.62); ctx.lineTo(-r * 0.55, r * 0.34); ctx.lineTo(r * 0.55, r * 0.34); ctx.lineTo(r * 0.75, r * 0.62); ctx.closePath(); ctx.fill();
			ctx.beginPath(); ctx.moveTo(-r, r * 0.86); ctx.lineTo(r, r * 0.86); ctx.stroke(); break;
		case 'price':
			ctx.font = `700 ${s * 1.0}px Inter`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('$', 0, r * 0.05); break;
		case 'doc':
			ctx.moveTo(-r * 0.7, -r); ctx.lineTo(r * 0.35, -r); ctx.lineTo(r * 0.7, -r * 0.65); ctx.lineTo(r * 0.7, r); ctx.lineTo(-r * 0.7, r); ctx.closePath();
			ctx.moveTo(-r * 0.4, -r * 0.3); ctx.lineTo(r * 0.4, -r * 0.3); ctx.moveTo(-r * 0.4, r * 0.1); ctx.lineTo(r * 0.4, r * 0.1); ctx.moveTo(-r * 0.4, r * 0.5); ctx.lineTo(r * 0.15, r * 0.5); ctx.stroke(); break;
		case 'play':
			ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.fill(); ctx.beginPath(); ctx.fillStyle = '#fff';
			ctx.moveTo(-r * 0.3, -r * 0.45); ctx.lineTo(r * 0.5, 0); ctx.lineTo(-r * 0.3, r * 0.45); ctx.closePath(); ctx.fill(); break;
		case 'question':
			ctx.font = `700 ${s * 1.1}px Inter`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('?', 0, r * 0.05); break;
		case 'lock':
			ctx.rect(-r * 0.7, -r * 0.1, r * 1.4, r * 1.05); ctx.moveTo(-r * 0.45, -r * 0.1); ctx.lineTo(-r * 0.45, -r * 0.45); ctx.arc(0, -r * 0.45, r * 0.45, Math.PI, 0); ctx.lineTo(r * 0.45, -r * 0.1); ctx.stroke(); break;
		case 'pin':
			ctx.moveTo(0, r); ctx.bezierCurveTo(-r * 1.1, -r * 0.1, -r * 0.6, -r, 0, -r); ctx.bezierCurveTo(r * 0.6, -r, r * 1.1, -r * 0.1, 0, r); ctx.fill();
			ctx.beginPath(); ctx.fillStyle = '#fff'; ctx.arc(0, -r * 0.35, r * 0.28, 0, Math.PI * 2); ctx.fill(); break;
		case 'chart':
			ctx.moveTo(-r, r); ctx.lineTo(r, r); ctx.stroke(); ctx.beginPath();
			[[-0.75, 0.3], [-0.2, -0.2], [0.35, -0.7]].forEach(([bx, top]) => ctx.rect(bx * r, top * r, r * 0.38, r - top * r - r * 0.08)); ctx.fill(); break;
	}
	ctx.restore();
}

// soft pasture parcels for a map; deterministic
export function paddocks(x, y, w, h, alpha = 1) {
	ctx.save(); ctx.globalAlpha *= alpha;
	rrect(x, y, w, h, 24); ctx.fillStyle = '#E9E4D6'; ctx.fill(); ctx.clip();
	const cols = 5, rows = 3, tones = [C.grass, '#C7D3AE', '#AEBE93', '#D3DCBE', C.grassDark];
	for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) {
		const jx = ((i * 37 + j * 53) % 23) - 11, jy = ((i * 29 + j * 17) % 19) - 9;
		const px = x + (i * w) / cols + 6 + jx * 0.5, py = y + (j * h) / rows + 6 + jy * 0.5;
		rrect(px, py, w / cols - 12, h / rows - 12, 10); ctx.fillStyle = tones[(i * 3 + j * 2) % tones.length]; ctx.globalAlpha = 0.85 * alpha; ctx.fill();
	}
	ctx.restore();
}

// ---------- chapter title card (round 2) ----------
// Short card between chapters: "Chapter n" eyebrow, big Playfair title, accent rule, chapter dots.
export function chapterCard(n, title, t, dur, total = 5) {
	begin();
	const a = appear(t, 0.15, 0.6), b = appear(t, 0.45, 0.7), r = ease.inOut(seg(t, 0.5, 1.4));
	const out = 1 - ease.inOut(seg(t, dur - 0.45, dur));
	ctx.save(); ctx.globalAlpha = out;
	text('CHAPTER ' + n, W / 2, 440 + (1 - a) * 16, { size: 30, color: C.accent, align: 'center', alpha: a * out, tag: 'eyebrow' });
	const lines = wrap(title, 'display', 96, 1680);
	lines.forEach((ln, i) => text(ln, W / 2, 560 + i * 110 + (1 - b) * 24, { kind: 'display', size: 96, color: C.ink, align: 'center', alpha: b * out, tag: 'headline' }));
	const ry = 560 + (lines.length - 1) * 110 + 62, rw = 220 * r;
	ctx.fillStyle = C.accent; ctx.fillRect(W / 2 - rw / 2, ry, rw, 5);
	for (let i = 0; i < total; i++) {
		ctx.beginPath(); ctx.arc(W / 2 + (i - (total - 1) / 2) * 30, ry + 70, 7, 0, Math.PI * 2);
		ctx.fillStyle = i === n - 1 ? C.accent : C.lineStrong; ctx.globalAlpha = a * out; ctx.fill();
	}
	ctx.restore();
	logoCorner(a * out);
}
