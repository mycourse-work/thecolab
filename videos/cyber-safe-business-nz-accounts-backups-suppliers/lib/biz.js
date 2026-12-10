// Shared helpers for the cyber-safe-business-nz lesson videos (lesson 3), on lesson 1's template (DECISIONS-R4 T).
// Every reveal is keyed to a spoken word: at('word') returns the scene-local start time of that word,
// read from scenes/timing.js (generated from the measured narration by tools/vo.py timeline).
import * as S from './style.js';
import * as E from './extra.js';
import { T } from '../scenes/timing.js';

export const C = S.C;
export const ST = E.STATUS;
export const LESSON = 3;
export const EYEBROW = 'Protect your business · Lesson ' + LESSON;
export const CONTENT_BOTTOM = 790; // scenes without a source line
export const SOURCE_BOTTOM = 700; // scenes with a source line: cards (and their shadows) stay above the source band
export const SOURCE_INK = '#34424F';
export const BLUE = { bg: '#E4F4FD', fg: '#03577F', bd: '#9CD2F2', solid: '#036DA0' };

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
	return { D: sc.dur, at, words: sc.words };
}

// header (lesson 1 template): eyebrow steady at y 92, title Playfair 66 px at y 172; no chapter pills.
// source: one line (string) in the source band at the bottom (DECISIONS-R4 S), or an array of
// [fromSeconds, line] pairs that cross-fade 0.3 s as the fact changes.
export function header(title, t, source) {
	const p = 0.9 + 0.1 * S.ease.out(S.seg(t, 0, 0.35));
	S.text(EYEBROW.toUpperCase(), 120, 92, { size: 30, color: C.accent, tag: 'eyebrow' });
	S.text(curly(title), 120, 172, { kind: 'display', size: 66, color: C.ink, alpha: p, tag: 'headline', maxW: 1680 });
	if (!source) return;
	if (typeof source === 'string') return sourceLine(source, 1);
	source.forEach(([t0, ln], i) => {
		const next = source[i + 1];
		const a = (t0 <= 0 ? 1 : S.ease.inOut(S.seg(t, t0, t0 + 0.3))) * (next ? 1 - S.ease.inOut(S.seg(t, next[0], next[0] + 0.3)) : 1);
		if (a > 0.01) sourceLine(ln, a);
	});
}
// source band: Inter Regular 44 px, #34424F, x 120, alphabetic baseline y 786 (glyphs ~754-797), max 1640 px wide
export function sourceLine(str, alpha = 1) {
	S.text(curly(str), 120, 786, { kind: 'bodyReg', size: 44, color: SOURCE_INK, alpha, tag: 'source', maxW: 1640 });
}

export const appear = S.appear;
export const ease = S.ease;
export const seg = S.seg;
export const curly = (s) => String(s).replace(/'/g, '’');
export const text = (str, x, y, o) => S.text(curly(str), x, y, o);
export const card = S.card;

// numbered badge (template T2): white Playfair numeral centred in a solid accent-blue circle
export function num(n, cx, cy, r, _fill, alpha = 1) {
	const ctx = S.getCtx();
	ctx.save(); ctx.globalAlpha *= alpha;
	ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fillStyle = C.accent; ctx.fill();
	ctx.restore();
	S.text(String(n), cx, cy + 2, { kind: 'display', size: Math.round(r * 1.1), color: '#FFFFFF', align: 'center', baseline: 'middle', alpha, bg: C.accent, tag: 'num' });
}

// empty checkbox outline (lesson 1 s11): things to do, not things done
export function checkbox(cx, cy, s, a = 1) {
	const c = S.getCtx();
	c.save(); c.globalAlpha *= a;
	S.rrect(cx - s / 2, cy - s / 2, s, s, 10); c.fillStyle = '#FFFFFF'; c.fill();
	c.lineWidth = 4; c.strokeStyle = BLUE.solid; c.stroke();
	c.restore();
}

export async function photo(name) { return E.loadImage(new URL(`../assets/${name}`, import.meta.url).href); }
export const photoCard = E.photoCard;
export const wrap = S.wrap;
export const begin = S.begin;
export const getCtx = S.getCtx;
const ctx = () => S.getCtx();

// Scene transitions (lesson 1 transition() model, DECISIONS-R4 T5): a fade through the cream background split
// across the boundary (out: last 0.18 s of the outgoing scene, in: first 0.22 s of the incoming one), with the
// eyebrow and the colab logo held steady on top, so no frame is ever blank. Call last in renderAt.
export const FADE = { in: 0.22, out: 0.18 };
export function finish(t, D, o = {}) {
	const inD = o.inD ?? FADE.in, outD = o.outD ?? FADE.out;
	const aIn = o.first ? 0 : 1 - S.ease.inOut(S.seg(t, 0, inD));
	const aOut = o.last ? 0 : S.ease.inOut(S.seg(t, D - outD, D));
	const a = Math.max(aIn, aOut);
	if (a > 0.002) {
		const c = ctx(); c.save(); c.globalAlpha = a; c.fillStyle = C.bg; c.fillRect(0, 0, S.W, S.H); c.restore();
		S.text(EYEBROW.toUpperCase(), 120, 92, { size: 30, color: C.accent, tag: 'eyebrow2' });
		window.__boxes.pop(); // same box as the header's eyebrow
	}
	S.logoCorner(0.9);
}

// Icons: kit icons (E.safetyIcon: shield key person globe server cloud clock bell stop stopSquare trash
// eyeOff steps check arrowRight doc price) plus the ones this series needs.
export function icon(name, cx, cy, s, col = C.accent) {
	const kit = ['shield', 'key', 'person', 'globe', 'server', 'cloud', 'clock', 'bell', 'stop', 'stopSquare', 'trash', 'eyeOff', 'steps', 'check', 'arrowRight', 'doc', 'price'];
	if (kit.includes(name)) return E.safetyIcon(name, cx, cy, s, col);
	const c = ctx(), r = s / 2;
	c.save(); c.translate(cx, cy);
	c.strokeStyle = col; c.fillStyle = col; c.lineWidth = Math.max(3.5, s * 0.08); c.lineCap = 'round'; c.lineJoin = 'round';
	c.beginPath();
	switch (name) {
		case 'door': // closed door with knob
			c.roundRect(-r * 0.55, -r * 0.9, r * 1.1, r * 1.8, 6); c.stroke();
			c.beginPath(); c.arc(r * 0.3, r * 0.05, r * 0.08, 0, Math.PI * 2); c.fill();
			break;
		case 'doorOpen': // frame + door swung open
			c.moveTo(-r * 0.55, r * 0.9); c.lineTo(-r * 0.55, -r * 0.9); c.lineTo(r * 0.55, -r * 0.9); c.lineTo(r * 0.55, r * 0.9); c.stroke();
			c.beginPath(); c.moveTo(-r * 0.55, -r * 0.9); c.lineTo(-r * 0.05, -r * 0.7); c.lineTo(-r * 0.05, r * 1.0); c.lineTo(-r * 0.55, r * 0.9); c.closePath(); c.stroke();
			break;
		case 'lock':
			c.roundRect(-r * 0.62, -r * 0.1, r * 1.24, r * 0.98, 6); c.stroke();
			c.beginPath(); c.moveTo(-r * 0.38, -r * 0.1); c.lineTo(-r * 0.38, -r * 0.42); c.arc(0, -r * 0.42, r * 0.38, Math.PI, 0); c.lineTo(r * 0.38, -r * 0.1); c.stroke();
			c.beginPath(); c.arc(0, r * 0.32, r * 0.1, 0, Math.PI * 2); c.fill();
			break;
		case 'unlock':
			c.roundRect(-r * 0.62, -r * 0.1, r * 1.24, r * 0.98, 6); c.stroke();
			c.beginPath(); c.moveTo(-r * 0.38, -r * 0.1); c.lineTo(-r * 0.38, -r * 0.42); c.arc(0, -r * 0.42, r * 0.38, Math.PI, -0.25); c.stroke();
			break;
		case 'firewall': // brick wall
			c.strokeRect(-r * 0.85, -r * 0.7, r * 1.7, r * 1.4);
			for (const yy of [-r * 0.23, r * 0.23]) { c.moveTo(-r * 0.85, yy); c.lineTo(r * 0.85, yy); }
			for (const [yy, xs] of [[-r * 0.7, [-r * 0.28, r * 0.28]], [-r * 0.23, [-r * 0.57, 0, r * 0.57]], [r * 0.23, [-r * 0.28, r * 0.28]]])
				for (const xx of xs) { c.moveTo(xx, yy); c.lineTo(xx, yy + r * 0.47); }
			c.stroke();
			break;
		case 'router':
			c.roundRect(-r * 0.85, -r * 0.05, r * 1.7, r * 0.6, 8); c.stroke();
			c.beginPath(); c.moveTo(-r * 0.5, -r * 0.05); c.lineTo(-r * 0.62, -r * 0.75); c.moveTo(r * 0.5, -r * 0.05); c.lineTo(r * 0.62, -r * 0.75); c.stroke();
			for (const xx of [-r * 0.45, -r * 0.15, r * 0.15]) { c.beginPath(); c.arc(xx, r * 0.25, r * 0.06, 0, Math.PI * 2); c.fill(); }
			break;
		case 'laptop':
			c.roundRect(-r * 0.7, -r * 0.6, r * 1.4, r * 0.95, 6); c.stroke();
			c.beginPath(); c.moveTo(-r * 0.95, r * 0.55); c.lineTo(r * 0.95, r * 0.55); c.lineTo(r * 0.8, r * 0.35); c.lineTo(-r * 0.8, r * 0.35); c.closePath(); c.stroke();
			break;
		case 'mail':
			c.roundRect(-r * 0.85, -r * 0.55, r * 1.7, r * 1.1, 6); c.stroke();
			c.beginPath(); c.moveTo(-r * 0.85, -r * 0.5); c.lineTo(0, r * 0.12); c.lineTo(r * 0.85, -r * 0.5); c.stroke();
			break;
		case 'folder':
			c.moveTo(-r * 0.85, -r * 0.55); c.lineTo(-r * 0.25, -r * 0.55); c.lineTo(-r * 0.1, -r * 0.38); c.lineTo(r * 0.85, -r * 0.38); c.lineTo(r * 0.85, r * 0.6); c.lineTo(-r * 0.85, r * 0.6); c.closePath(); c.stroke();
			break;
		case 'calendar':
			c.roundRect(-r * 0.8, -r * 0.62, r * 1.6, r * 1.42, 6); c.stroke();
			c.beginPath(); c.moveTo(-r * 0.8, -r * 0.2); c.lineTo(r * 0.8, -r * 0.2); c.moveTo(-r * 0.4, -r * 0.85); c.lineTo(-r * 0.4, -r * 0.45); c.moveTo(r * 0.4, -r * 0.85); c.lineTo(r * 0.4, -r * 0.45); c.stroke();
			break;
		case 'phone':
			c.roundRect(-r * 0.42, -r * 0.85, r * 0.84, r * 1.7, 10); c.stroke();
			c.beginPath(); c.moveTo(-r * 0.12, r * 0.62); c.lineTo(r * 0.12, r * 0.62); c.stroke();
			break;
		case 'camera': // security camera
			c.roundRect(-r * 0.8, -r * 0.45, r * 1.25, r * 0.6, 8); c.stroke();
			c.beginPath(); c.moveTo(r * 0.45, -r * 0.3); c.lineTo(r * 0.85, -r * 0.45); c.lineTo(r * 0.85, 0); c.lineTo(r * 0.45, -r * 0.05); c.stroke();
			c.beginPath(); c.moveTo(-r * 0.2, r * 0.15); c.lineTo(-r * 0.2, r * 0.6); c.lineTo(-r * 0.6, r * 0.6); c.stroke();
			break;
		case 'headset': // remote support
			c.arc(0, 0, r * 0.62, Math.PI, 0); c.stroke();
			c.beginPath(); c.roundRect(-r * 0.78, -r * 0.05, r * 0.3, r * 0.55, 6); c.roundRect(r * 0.48, -r * 0.05, r * 0.3, r * 0.55, 6); c.stroke();
			c.beginPath(); c.moveTo(r * 0.63, r * 0.5); c.quadraticCurveTo(r * 0.6, r * 0.85, r * 0.1, r * 0.85); c.stroke();
			break;
		case 'link': // remote-support tool: two chain links (headset = IT provider only)
			c.rotate(-Math.PI / 4);
			c.roundRect(-r * 0.95, -r * 0.3, r * 1.05, r * 0.6, r * 0.3); c.stroke();
			c.beginPath(); c.roundRect(-r * 0.1, -r * 0.3, r * 1.05, r * 0.6, r * 0.3); c.stroke();
			break;
		case 'bug': // a software flaw
			c.ellipse(0, r * 0.1, r * 0.42, r * 0.58, 0, 0, Math.PI * 2); c.stroke();
			c.beginPath(); c.moveTo(0, -r * 0.48); c.lineTo(0, r * 0.68);
			for (const yy of [-r * 0.15, r * 0.15, r * 0.45]) { c.moveTo(-r * 0.42, yy); c.lineTo(-r * 0.8, yy - r * 0.12); c.moveTo(r * 0.42, yy); c.lineTo(r * 0.8, yy - r * 0.12); }
			c.stroke();
			break;
		case 'refresh': // update
			c.arc(0, 0, r * 0.65, -Math.PI * 0.15, Math.PI * 1.45); c.stroke();
			c.beginPath(); c.moveTo(r * 0.65 * Math.cos(-0.47) + r * 0.05, r * 0.65 * Math.sin(-0.47) - r * 0.35); c.lineTo(r * 0.63, -r * 0.25); c.lineTo(r * 0.25, -r * 0.2); c.stroke();
			break;
		default:
			c.arc(0, 0, r * 0.5, 0, Math.PI * 2); c.stroke();
	}
	c.restore();
}

// Round icon disc: tinted circle with an icon inside.
export function iconDisc(name, cx, cy, d, st = BLUE, alpha = 1) {
	const c = ctx();
	c.save(); c.globalAlpha *= alpha;
	c.beginPath(); c.arc(cx, cy, d / 2, 0, Math.PI * 2); c.fillStyle = st.bg; c.fill(); c.lineWidth = 2; c.strokeStyle = st.bd; c.stroke();
	icon(name, cx, cy, d * 0.56, st.solid);
	c.restore();
}

// one row of the unit chart: one square per KEV entry; red = CISA marks known ransomware use
export function units(t, x, y, n, red, tIn, tRed, u = 58, g = 8) {
	const c = ctx();
	for (let i = 0; i < n; i++) {
		const a = appear(t, tIn + i * 0.04, 0.3);
		if (a < 0.02) continue;
		const isRed = i < red && t >= tRed + i * 0.05;
		c.save(); c.globalAlpha = a;
		c.beginPath(); c.roundRect(x + i * (u + g), y, u, u, 8);
		c.fillStyle = isRed ? ST.stop.solid : C.lineStrong; c.fill(); c.restore();
	}
}
