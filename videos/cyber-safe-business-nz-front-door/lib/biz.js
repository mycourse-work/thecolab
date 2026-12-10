// Shared look for the cyber-safe-business-nz videos (TheColab theme from the kit).
// Layout contract (1920x1080): header y<=200, content y=230..720 in scenes with a source line (source band
// y 736-806, DECISIONS-R4 S), else up to ~790 (nothing below ~800: player controls and captions sit there), side margins 120. Body text >=36 px, card titles >=44 px.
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

// Header (DECISIONS-R4 T1, the template for all four lessons): eyebrow (accent caps, Inter 30 px, x 120, y 92,
// steady across scenes) and title (Playfair 66 px at y 172). Sources do not sit here: they go in the source band
// (source()). Frame 0 already shows the header so the first frame is a usable thumbnail.
export const SRC = '#34424F';
let _eyebrow = '';
export function header(t, eyebrow, title, o = {}) {
	const p = 0.9 + 0.1 * ease.out(seg(t, 0, 0.35));
	S.text(eyebrow.toUpperCase(), 120, 92, { size: 30, color: C.accent, tag: 'eyebrow' }); // steady across scenes
	S.text(title, 120, 172, { kind: 'display', size: o.titleSize || 66, color: C.ink, alpha: p, tag: 'headline', maxW: o.maxW || 1680 });
	_eyebrow = eyebrow;
}

// Source band (DECISIONS-R4 S; same code as lesson 2): one line per fact, Inter Regular 44 px, #34424F, x 120,
// alphabetic baseline y 786 (band y 736-806; nothing else may be drawn in y 724-810 in a scene that shows a source
// line, so content ends at y 720 and card shadows above 724). Form "<Publisher> · <page name> · <date>".
// versions = a string, or [[t0, line], [t1, line], ...]: the line changes with the fact (0.15 s out + 0.15 s in =
// 0.3 s cross-fade centred on t1). A first version with t0 > 0 fades in at t0 (the fact arrives mid-scene); a null
// line = no source line from that time (the fact has left). Throws if a line is wider than 1640 px.
export const SOURCE = { x: 120, y: 786, size: 44, maxW: 1640, band: [724, 810] };
export function source(t, versions) {
	const vs = typeof versions === 'string' ? [[0, versions]] : versions;
	const c = ctx(); c.save(); c.font = S.font('bodyReg', SOURCE.size);
	for (const [, ln] of vs) { if (!ln) continue; const w = c.measureText(ln).width; if (w > SOURCE.maxW) throw new Error(`source line too wide (${w | 0} px): ${ln}`); }
	c.restore();
	window.__sourceBand = true;
	window.__srcBoxes = []; // every drawn source line, also mid cross-fade (S.text records boxes only at alpha > 0.5)
	vs.forEach(([t0, ln], i) => {
		if (!ln) return;
		const next = vs[i + 1];
		const aIn = i === 0 && t0 <= 0 ? 1 : ease.inOut(seg(t, t0, t0 + 0.15));
		const aOut = next ? 1 - ease.inOut(seg(t, next[0] - 0.15, next[0])) : 1;
		const a = Math.min(aIn, aOut);
		if (a > 0.01) {
			const r = S.text(ln, SOURCE.x, SOURCE.y, { kind: 'bodyReg', size: SOURCE.size, color: SRC, alpha: a, tag: 'source', maxW: SOURCE.maxW });
			window.__srcBoxes.push({ x: SOURCE.x, y: SOURCE.y - SOURCE.size * 0.8, w: r.w, h: SOURCE.size * 1.05 });
		}
	});
}

// Scene-to-scene transitions (DECISIONS-R4 T5, the template model): a fade through the cream background, split
// across the boundary (out: last 0.18 s of the outgoing scene, in: first 0.22 s of the incoming one, 0.4 s in total).
// mode 'full' fades everything except the eyebrow and logo (identical in every scene, held steady, so no frame is
// ever blank); 'header' fades only the title (for scenes whose content and source line carry straight on into the
// next); 'headerBand' fades the title and the source band (content carries on, the source line changes); null = no fade.
export const FADE = { out: 0.18, in: 0.22 };
export function transition(t, D, fin, fout, inD = FADE.in, outD = FADE.out) {
	const aIn = fin ? 1 - ease.inOut(seg(t, 0, inD)) : 0;
	const aOut = fout ? ease.inOut(seg(t, D - outD, D)) : 0;
	const parts = [[fin, aIn], [fout, aOut]].filter(([m, a]) => m && a > 0.002);
	if (!parts.length) return;
	const c = ctx();
	for (const [m, a] of parts) {
		c.save(); c.globalAlpha = a; c.fillStyle = C.bg;
		if (m === 'full') c.fillRect(0, 0, S.W, S.H);
		else { c.fillRect(0, 0, S.W, 205); if (m === 'headerBand') c.fillRect(0, SOURCE.band[0], S.W, SOURCE.band[1] - SOURCE.band[0]); }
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
		case 'link': // remote-support tool: two chain links (headset = IT provider only; copied from lesson 3 lib)
			c.rotate(-Math.PI / 4);
			c.roundRect(-r * 0.95, -r * 0.3, r * 1.05, r * 0.6, r * 0.3); c.stroke();
			c.beginPath(); c.roundRect(-r * 0.1, -r * 0.3, r * 1.05, r * 0.6, r * 0.3); c.stroke();
			break;
		case 'camera': // security camera
			c.roundRect(-r * 0.8, -r * 0.45, r * 1.25, r * 0.6, 8); c.stroke();
			c.beginPath(); c.moveTo(r * 0.45, -r * 0.3); c.lineTo(r * 0.85, -r * 0.45); c.lineTo(r * 0.85, 0); c.lineTo(r * 0.45, -r * 0.05); c.stroke();
			c.beginPath(); c.moveTo(-r * 0.2, r * 0.15); c.lineTo(-r * 0.2, r * 0.6); c.lineTo(-r * 0.6, r * 0.6); c.stroke();
			break;
		case 'headset': // IT provider only (remote tools use 'link')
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
// o: { D, in: 'full'|'header'|'headerBand'|null, out: 'full'|'header'|'headerBand'|null, inD, outD (seconds, optional) } -> scene transition fades (see transition()).
export function finish(t, o = {}) { if (o.D) transition(t, o.D, o.in, o.out, o.inD, o.outD); S.logoCorner(0.9); }
