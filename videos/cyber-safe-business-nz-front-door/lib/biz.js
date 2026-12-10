// Shared look for the cyber-safe-business-nz videos (TheColab theme from the kit).
// Layout contract (1920x1080): header y<=200, content y=230..790 (nothing below ~800: player
// controls and captions sit there), side margins 120. Body text >=36 px, card titles >=44 px.
import * as S from './style.js';
import * as E from './extra.js';
export { S, E };
export const { C, ease, seg, appear, clamp, lerp } = S;
export const STATUS = E.STATUS;
export const RED = { bg: '#FDECEC', fg: '#8E1B1B', bd: '#DC8585', solid: '#B42318' };
export const GREEN = { bg: '#E7F3EB', fg: '#1F5130', bd: '#7FBC94', solid: '#2F6F44' };
export const AMBER = { bg: '#FEF4E2', fg: '#7C3E06', bd: '#E2AC55', solid: '#B45309' };
export const BLUE = { bg: '#E4F4FD', fg: '#03577F', bd: '#9CD2F2', solid: '#036DA0' };
export const CONTENT = { x: 120, y: 230, w: 1680, bottom: 790 };

export async function setup() { await E.setup(); }
export const ctx = () => S.getCtx();

// Header: eyebrow (accent caps), title (Playfair), optional source line top-right (sources only).
// Frame 0 already shows the header so the first frame is a usable thumbnail.
export function header(t, eyebrow, title, source, o = {}) {
	const p = 0.9 + 0.1 * ease.out(seg(t, 0, 0.35));
	S.text(eyebrow.toUpperCase(), 120, 92, { size: 30, color: C.accent, tag: 'eyebrow' }); // steady across scenes
	S.text(title, 120, 172, { kind: 'display', size: o.titleSize || 66, color: C.ink, alpha: p, tag: 'headline', maxW: source ? 1180 : 1680 });
	_eyebrow = eyebrow;
	if (source) {
		const lines = Array.isArray(source) ? source : [source];
		lines.forEach((ln, i) => S.text(ln, 1800, 72 + i * 40, { kind: 'bodyReg', size: SRC.size, color: SRC.color, align: 'right', alpha: p, tag: 'source' }));
	}
}
// Source lines (course decision 1): >= 34 px, dark slate #34424F, source then date on two right-aligned lines.
export const SRC = { size: 34, color: '#34424F' };
let _eyebrow = '';

// Scene-to-scene transitions (course decision 6): a fade through the cream background, split across the
// boundary (out: last 0.18 s of the outgoing scene, in: first 0.22 s of the incoming one, 0.4 s in total).
// mode 'full' fades everything except the eyebrow and logo (identical in every scene); 'header' fades only the
// title + source (for scenes whose content carries straight on into the next); null = no fade.
export const FADE = { out: 0.18, in: 0.22 };
export function transition(t, D, fin, fout, inD = FADE.in, outD = FADE.out) {
	const aIn = fin ? 1 - ease.inOut(seg(t, 0, inD)) : 0;
	const aOut = fout ? ease.inOut(seg(t, D - outD, D)) : 0;
	const parts = [[fin, aIn], [fout, aOut]].filter(([m, a]) => m && a > 0.002);
	if (!parts.length) return;
	const c = ctx();
	for (const [m, a] of parts) {
		c.save(); c.globalAlpha = a; c.fillStyle = C.bg;
		if (m === 'full') c.fillRect(0, 0, S.W, S.H); else c.fillRect(0, 0, S.W, 205);
		c.restore();
	}
	// the eyebrow is the same in every scene: keep it steady through the fade
	S.text(_eyebrow.toUpperCase(), 120, 92, { size: 30, color: C.accent, tag: 'eyebrow2' });
	window.__boxes.pop(); // same box as the header's eyebrow
}

// Rounded card with soft shadow.
export function card(x, y, w, h, o = {}) {
	const c = ctx();
	c.save();
	c.globalAlpha *= o.alpha ?? 1;
	if (o.shadow !== false) { c.shadowColor = 'rgba(38,51,65,0.12)'; c.shadowBlur = 24; c.shadowOffsetY = 8; }
	S.rrect(x, y, w, h, o.r ?? 22);
	c.fillStyle = o.fill || C.surface; c.fill();
	c.shadowColor = 'transparent';
	c.lineWidth = o.lw || 2; c.strokeStyle = o.stroke || C.line; c.stroke();
	c.restore();
}

// Fade + rise entrance (0..1) starting at t0. Use with alpha and a y offset of (1-p)*16.
export const enter = (t, t0, d = 0.5) => appear(t, t0, d);
export const exit = (t, t1, d = 0.35) => 1 - ease.inOut(seg(t, t1, t1 + d));

// Count a number up from 0 to v between t0 and t1 (eased), formatted with commas.
export const count = (t, t0, t1, v) => Math.round(v * ease.out(seg(t, t0, t1))).toLocaleString('en-NZ');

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

// Big numbered step marker (circle with number), e.g. habits 1-3.
export function stepNum(n, cx, cy, d, st = BLUE, alpha = 1) {
	const c = ctx();
	c.save(); c.globalAlpha *= alpha;
	c.beginPath(); c.arc(cx, cy, d / 2, 0, Math.PI * 2); c.fillStyle = st.solid; c.fill(); c.restore();
	S.text(String(n), cx, cy + 2, { kind: 'display', size: Math.round(d * 0.55), color: '#FFFFFF', align: 'center', baseline: 'middle', alpha, bg: st.solid, tag: 'step' });
}

// Light film grain over the frame (deterministic per frame), very low opacity.
export function grain(t, amt = 0.05) {
	const c = ctx();
	c.save(); c.globalAlpha = amt;
	let sd = Math.floor(t * 30) * 9301 + 49297;
	for (let i = 0; i < 900; i++) {
		sd = (sd * 9301 + 49297) % 233280; const x = (sd / 233280) * 1920;
		sd = (sd * 9301 + 49297) % 233280; const y = (sd / 233280) * 1080;
		c.fillStyle = i % 2 ? '#000' : '#fff'; c.fillRect(x, y, 2, 2);
	}
	c.restore();
}

// Standard scene end: logo bottom-right sits under the 800 line, which is fine (decorative, not content).
// o: { D, in: 'full'|'header'|null, out: 'full'|'header'|null, inD, outD (seconds, optional) } -> scene transition fades (see transition()).
export function finish(t, o = {}) { if (o.D) transition(t, o.D, o.in, o.out, o.inD, o.outD); S.logoCorner(0.9); }
