// Shared helpers for the cyber-safe-business-nz lesson videos (lane B; r4: lesson 1 template, DECISIONS-R4).
// Every reveal is keyed to a spoken word: at('word') returns the scene-local start time of that word,
// read from scenes/timing.js (generated from the measured narration by tools/vo.py timeline).
import * as S from './style.js';
import * as E from './extra.js';
import { T } from '../scenes/timing.js';

export const C = S.C;
export const ST = E.STATUS;
export const CONTENT_BOTTOM = 790;
export const LESSON = 4;
export const EYEBROW = `PROTECT YOUR BUSINESS · LESSON ${LESSON}`;
const FIRST = 's01', LAST = 's14';
// r4 (DECISIONS-R4 T5): lesson 1's transition model. Fade through the cream background split across each cut
// (out: last 0.18 s of the outgoing scene, in: first 0.22 s of the incoming one); the eyebrow and the colab logo
// are drawn on top of the fade, so they hold steady and no frame is ever blank. s01 has no fade in (frame 0 is the
// thumbnail) and a 0.3 s fade out (photo card); s14 has no fade out (end of video).
export const FADE = { out: 0.18, in: 0.22 };
const PHOTO = ['s01', 's03', 's05', 's06', 's13'];
let usedLogo = false;
// r4 source lines (DECISIONS-R4 S): one line, Inter Regular 44 px, #34424F, x 120, baseline 786 (band y 736-806).
export const SRC = { size: 44, color: '#34424F', x: 120, y: 786, maxW: 1640 };
export const CHECKED = 'checked 10 Dec 2026';
export const BAND_TOP = 720; // content in scenes with a source line ends here (nothing in y 724-810)

const norm = (w) => w.toLowerCase().replace(/[^a-z0-9']/g, '');

export async function scene(id) {
	await E.setup();
	const sc = T[id];
	if (!sc) throw new Error('no timing for ' + id);
	window.SCENE = { duration: sc.dur };
	let user = null;
	const wrapped = (t) => {
		usedLogo = false;
		user(t);
		// photo scenes change far more pixels per fade frame: their fades are longer (0.3 s, s01 out 0.4 s) and linear,
		// so no frame-to-frame luma step exceeds the cut-check limit (DECISIONS-R4 Q1)
		const ph = PHOTO.includes(id), D = sc.dur, outD = id === FIRST ? 0.4 : ph ? 0.3 : FADE.out, inD = ph ? 0.3 : FADE.in;
		const fe = ph ? (x) => x : S.ease.inOut;
		const aIn = id === FIRST ? 0 : 1 - fe(S.seg(t, 0, inD));
		const aOut = id === LAST ? 0 : fe(S.seg(t, D - outD, D));
		const ctx = S.getCtx();
		for (const a of [aIn, aOut]) {
			if (a <= 0.002) continue;
			ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a; ctx.fillStyle = C.bg; ctx.fillRect(0, 0, S.W, S.H); ctx.restore();
		}
		if (aIn > 0.002 || aOut > 0.002) { eyebrow(); window.__boxes.pop(); } // same box as the header's eyebrow
		S.logoCorner(0.9); // logo always on top, steady through the fade
	};
	Object.defineProperty(window, 'renderAt', { configurable: true, get: () => (user ? wrapped : undefined), set: (fn) => { user = fn; } });
	const at = (word, n = 1, lead = 0.15) => {
		let k = 0;
		for (const [w, s] of sc.words) if (norm(w) === norm(word) && ++k === n) return Math.max(0, s - lead);
		throw new Error(`${id}: word "${word}" #${n} not in narration`);
	};
	return { D: sc.dur, at, chapter: sc.chapter, words: sc.words };
}

const eyebrow = () => S.text(EYEBROW, 120, 92, { size: 30, color: C.accent, tag: 'eyebrow' });

// header (lesson 1 layout, DECISIONS-R4 T1): eyebrow (steady) at y 92, title Playfair 66 px at y 172.
// source: 'Publisher · page · date' or [[line, fromTime], ...] (the line changes with the fact, 0.3 s cross-fade).
export function header(title, t, _chapter, source) {
	const p = 0.9 + 0.1 * S.ease.out(S.seg(t, 0, 0.35));
	eyebrow();
	S.text(curly(title), 120, 172, { kind: 'display', size: 66, color: C.ink, alpha: p, tag: 'headline' });
	if (source) sourceLine(t, source);
}

export function sourceLine(t, source) {
	const L = Array.isArray(source) ? source : [[source, 0]];
	L.forEach(([ln, t0], i) => {
		const next = L[i + 1];
		const a = (t0 > 0 ? S.seg(t, t0, t0 + 0.15) : 1) * (next ? 1 - S.seg(t, next[1] - 0.15, next[1]) : 1); // 0.3 s change: old out, then new in (never two lines overlapping)
		if (a > 0.002) S.text(curly(ln), SRC.x, SRC.y, { kind: 'bodyReg', size: SRC.size, color: SRC.color, alpha: a, tag: 'source', maxW: SRC.maxW });
	});
}

export const appear = S.appear;
export const ease = S.ease;
export const seg = S.seg;
export const curly = (s) => String(s).replace(/'/g, '\u2019');
export const text = (str, x, y, o) => S.text(curly(str), x, y, o);
export const card = S.card;

// numbered badge (DECISIONS-R4 T2): white Playfair numeral centred in a solid accent-blue circle, as lesson 1
export function num(n, cx, cy, r, _fill, alpha = 1) {
	const ctx = S.getCtx();
	ctx.save(); ctx.globalAlpha *= alpha;
	ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fillStyle = C.accent; ctx.fill();
	ctx.restore();
	S.text(String(n), cx, cy + 2, { kind: 'display', size: Math.round(r * 1.1), color: '#FFFFFF', align: 'center', baseline: 'middle', alpha, bg: C.accent, tag: 'num' });
}

// icon disc: tinted circle with a kit icon (lesson 1 iconDisc); st = a STATUS entry
export function iconDisc(name, cx, cy, d, st = ST.info, alpha = 1) {
	const ctx = S.getCtx();
	ctx.save(); ctx.globalAlpha *= alpha;
	ctx.beginPath(); ctx.arc(cx, cy, d / 2, 0, Math.PI * 2); ctx.fillStyle = st.bg; ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = st.bd; ctx.stroke();
	if (name === 'phone') {
		// classic handset (reads as "phone" at small sizes)
		const r = d * 0.3; ctx.fillStyle = st.solid; ctx.save(); ctx.translate(cx, cy); ctx.rotate(-Math.PI / 4);
		ctx.beginPath(); ctx.roundRect(-r * 0.26, -r * 0.62, r * 0.52, r * 1.24, r * 0.12); ctx.fill();
		ctx.beginPath(); ctx.ellipse(-r * 0.36, -r * 0.82, r * 0.42, r * 0.22, 0, 0, Math.PI * 2); ctx.fill();
		ctx.beginPath(); ctx.ellipse(-r * 0.36, r * 0.82, r * 0.42, r * 0.22, 0, 0, Math.PI * 2); ctx.fill();
		ctx.restore();
	} else E.safetyIcon(name, cx, cy, d * 0.56, st.solid);
	ctx.restore();
}

export async function photo(name) { return E.loadImage(new URL(`../assets/${name}`, import.meta.url).href); }
export const photoCard = E.photoCard;
export { E }; // B.E.badge: the series' fixed "Example" chip (defects r1)
export const font = S.font;
export const wrap = S.wrap;
export const logo = () => { usedLogo = true; }; // the scene wrapper draws the logo on top of the transition fade
export const begin = S.begin;
export const getCtx = S.getCtx;

// paragraph of wrapped lines; returns bottom y
export function para(str, x, y, maxW, o = {}) {
	const size = o.size || 40, lh = o.lh || size * 1.3;
	const lines = S.wrap(str, o.kind || 'bodyReg', size, maxW);
	lines.forEach((ln, i) => S.text(ln, x, y + i * lh, { kind: o.kind || 'bodyReg', size, color: o.color || C.ink, alpha: o.alpha ?? 1, bg: o.bg, align: o.align }));
	return y + lines.length * lh;
}

// empty checkbox (lesson 1 s11 drawing code: white fill, 4 px accent outline; to-do marker, never ticked)
export function checkbox(cx, cy, s, alpha = 1, col = C.accent) {
	const ctx = S.getCtx();
	ctx.save(); ctx.globalAlpha *= alpha;
	S.rrect(cx - s / 2, cy - s / 2, s, s, Math.min(10, s * 0.18)); ctx.fillStyle = '#FFFFFF'; ctx.fill();
	ctx.lineWidth = Math.max(3, Math.min(4, s * 0.08)); ctx.strokeStyle = col; ctx.stroke(); ctx.restore();
}

// right-pointing arrow marker ("do this")
export function arrow(cx, cy, s, col, alpha = 1) {
	const ctx = S.getCtx();
	ctx.save(); ctx.globalAlpha *= alpha; ctx.strokeStyle = col; ctx.lineWidth = s * 0.16; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
	ctx.beginPath(); ctx.moveTo(cx - s * 0.45, cy); ctx.lineTo(cx + s * 0.4, cy);
	ctx.moveTo(cx + s * 0.05, cy - s * 0.35); ctx.lineTo(cx + s * 0.45, cy); ctx.lineTo(cx + s * 0.05, cy + s * 0.35); ctx.stroke(); ctx.restore();
}
