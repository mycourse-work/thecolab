// All scenes of "Lock your accounts" (cyber-safe-you-nz-lock-your-accounts). Motif: keys and locks.
// Each scenes/sNN.html calls run('sNN'). Cards enter on their spoken words (cue() reads the eleven_v4 alignment).
import { S, E, C, RED, GREEN, AMBER, setup, cue, dur, ap, header, source, footer, logo, SRC_Y, box, bubble, stamp, pill, glyph, door, photo, loadImage } from '../lib/cy.js';

let IMG = {};
const ctx = () => S.getCtx();
const lerp = S.lerp;
const KEYCOL = ['#036DA0', '#2F6F44', '#B45309', '#7A4E9C'];

function tile(label, x, y, w, h, o = {}) {
	const a = o.alpha ?? 1;
	box(x, y, w, h, { alpha: a, fill: o.fill || C.surface, stroke: o.stroke || C.line });
	glyph(o.glyph || 'lock', x + 64, y + h / 2, 64, o.gcol || C.heading, { alpha: a, bg: o.fill || C.surface });
	S.text(label, x + 116, y + h / 2 + 14, { size: o.size || 40, color: o.color || C.ink, alpha: a, bg: o.fill || C.surface });
}

// STEER S6: every scene boundary is a short dip to the cream background (content out, next content in), no hard cut.
// top = 0 dips the whole frame (eyebrow/dots change at that boundary); top = 120 keeps the unchanged eyebrow + dots.
function dipOut(t, sid, d = 0.3, top = 0) {
	const a = S.ease.inOut(S.seg(t, dur(sid) - d, dur(sid)));
	if (a <= 0) return;
	const c = ctx(); c.save(); c.globalAlpha = a; c.fillStyle = C.bg; c.fillRect(0, top, 1920, 1080 - top); c.restore();
}
// content fades up from the cream background over the first d seconds (pair of dipOut on the scene before)
function dipIn(t, d = 0.3, top = 0) {
	const a = 1 - S.ease.inOut(S.seg(t, 0, d));
	if (a <= 0) return;
	const c = ctx(); c.save(); c.globalAlpha = a; c.fillStyle = C.bg; c.fillRect(0, top, 1920, 1080 - top); c.restore();
}

// ---------- s00: title card (plays first; D1 layout shared by all four lessons, geometry copied from lesson 1 s02) ----------
// lesson 2's illustration: a closed door with a padlock, in lesson 1's door frame (frame 298-642 x 180-732, drawn 50 px up)
function lockedDoorArt(pulse) {
	const c = ctx();
	c.save(); c.globalAlpha *= pulse;
	const g = c.createRadialGradient(470, 470, 40, 470, 470, 420); g.addColorStop(0, '#FFE9B0'); g.addColorStop(1, 'rgba(244,241,234,0)');
	c.fillStyle = g; c.fillRect(100, 180, 760, 568); c.restore();
	c.save(); c.beginPath(); c.ellipse(470, 730, 230, 18, 0, 0, 7); c.fillStyle = 'rgba(38,51,65,0.10)'; c.fill(); c.restore();
	S.rrect(298, 180, 344, 552, 16); c.fillStyle = '#D9D2C3'; c.fill(); // frame
	S.rrect(298, 180, 344, 552, 16); c.lineWidth = 4; c.strokeStyle = '#B9B0A0'; c.stroke();
	door(470, 455, 300, 520, 0); // shut
	box(290, 712, 360, 22, { fill: '#C9C1B1', stroke: null, shadow: false, r: 6 }); // step
	c.save(); c.beginPath(); c.arc(470, 455, 74, 0, 7); c.fillStyle = '#FFFFFF'; c.fill(); c.restore();
	glyph('lock', 470, 455, 104, C.accent, { alpha: 1 });
}
function s00(t) {
	// no eyebrow, no progress dots, no pills: illustration left (centred on x 470, y 130-700), kicker, title, subtitle, logo
	const c = ctx();
	const pulse = 0.47 + 0.08 * Math.sin(t * 1.6);
	c.save(); c.translate(0, -50); lockedDoorArt(pulse); c.restore();
	S.text('PROTECT YOURSELF ONLINE · LESSON 2 OF 4', 760, 318, { kind: 'body', size: 34, color: C.accent });
	S.text('Lock your', 760, 446, { kind: 'display', size: 96, color: C.ink, tag: 'headline' });
	S.text('accounts', 760, 556, { kind: 'display', size: 96, color: C.ink, tag: 'headline' });
	S.text(SUBTITLE, 760, 640, { kind: 'bodyReg', size: 40, color: '#3D4651' });
	logo(1800, 700, 170, 1);
	dipOut(t, 's00', 0.3, 0); // complete from frame 0; dips to cream over its last 0.3 s into the hook
}
// D1: the long subtitle runs to x 1760 at 40 px (past 1600), so the short one is used (measured in the stills run)
const SUBTITLE = 'Four steps that keep others out';

// ---------- s01: hook. Email resets everything; then four doors lock, one per step ----------
const STEPS = ['Own password', 'Password manager', 'Two-factor', 'Passkeys'];
function s01(t) {
	const T = (p, n) => cue('s01', p, n);
	header('Why your email matters', null, t, 1);
	// "Locked out" holds ~2.2 s, then the diagram gives way to four doors on "lesson"
	const tt = T('lesson');
	const fade = 1 - S.ease.inOut(S.seg(t, tt - 0.1, tt + 0.35));
	const tiles = [['Social media', 120, 260], ['Shopping', 120, 520], ['Streaming', 1360, 260], ['Other accounts', 1360, 520]];
	const locked = S.ease.out(S.seg(t, T('lock') - 0.1, T('lock') + 0.5));
	if (fade > 0.01) {
		const c = ctx();
		c.save(); c.globalAlpha = fade * ap(t, 0.3); c.strokeStyle = C.accentLine; c.lineWidth = 4; c.setLineDash([10, 10]);
		tiles.forEach(([, x, y]) => { c.beginPath(); c.moveTo(960, 470); c.lineTo(x < 900 ? x + 440 : x, y + 75); c.stroke(); });
		c.restore();
		const ea = ap(t, 0.1) * fade;
		box(740, 330, 440, 290, { alpha: ea, fill: C.accentSoft, stroke: C.accentLine });
		glyph('mail', 960, 440, 150, C.accent);
		S.text('Your email', 960, 580, { size: 44, color: C.ink, align: 'center', alpha: ea, bg: C.accentSoft });
		tiles.forEach(([lab, x, y], i) => {
			const a = ap(t, 0.2 + i * 0.1) * fade;
			const lk = locked > 0.5;
			tile(lk ? 'Locked out' : lab, x, y, 440, 150, { alpha: a, fill: lk ? RED.bg : C.surface, stroke: lk ? RED.bd : C.line, color: lk ? RED.fg : C.ink, gcol: lk ? RED.solid : C.heading, glyph: lk ? 'blocked' : 'lock' });
		});
		const fp = S.seg(t, T('“forgot') - 0.2, T('“forgot') + 1.6);
		if (fp > 0 && fp < 1) tiles.forEach(([, x, y], i) => {
			const p = S.ease.inOut(S.clamp(fp * 1.3 - i * 0.1, 0, 1));
			const ex = lerp(960, x < 900 ? x + 380 : x + 60, p), ey = lerp(470, y + 75, p);
			c.save(); c.globalAlpha = fade * (1 - Math.abs(p - 0.5) * 1.6); glyph('mail', ex, ey, 50, C.accent, { alpha: 1 }); c.restore();
		});
		pill('“Forgot password?”', 960, 246, { size: 40, align: 'center', fill: AMBER.bg, color: AMBER.fg, stroke: AMBER.bd, alpha: ap(t, T('“forgot') - 0.1) * fade });
	}
	// "This lesson locks those doors, in four steps.": four open doors arrive on "lesson", swing shut on "locks",
	// padlocks on "doors,", and each door's step label (numbered badge + 40 px label) in the pause before "in four"
	const da = ap(t, tt - 0.05, 0.4);
	if (da > 0.01) {
		const c = ctx();
		STEPS.forEach((lab, i) => {
			const cx = 330 + i * 420;
			const shut = S.ease.inOut(S.seg(t, T('locks') - 0.1 + i * 0.12, T('locks') + 0.5 + i * 0.12));
			box(cx - 118, 228, 236, 330, { fill: '#D9D2C3', stroke: '#B9B0A0', shadow: false, r: 12, alpha: da });
			door(cx, 395, 196, 300, 0.7 * (1 - shut), { alpha: da });
			const la = ap(t, T('doors,') - 0.25 + i * 0.1, 0.35);
			if (la > 0.01) {
				c.save(); c.globalAlpha = la; c.beginPath(); c.arc(cx, 395, 46, 0, 7); c.fillStyle = '#FFFFFF'; c.fill(); c.restore();
				glyph('lock', cx, 395, 66, C.accent, { alpha: la });
			}
			const sa = ap(t, T('in four') - 0.8 + i * 0.08, 0.35);
			if (sa > 0.01) {
				c.save(); c.globalAlpha = sa; c.beginPath(); c.arc(cx, 228, 32, 0, 7); c.fillStyle = C.accent; c.fill(); c.restore();
				S.text(String(i + 1), cx, 230, { kind: 'display', size: 44, color: '#FFFFFF', align: 'center', baseline: 'middle', alpha: sa, bg: C.accent });
				S.text(lab, cx, 622, { size: 40, color: C.ink, align: 'center', alpha: sa });
			}
		});
	}
	source('Own Your Online · How to create good passwords · checked 10 Dec 2026', t, 0.8);
	dipIn(t, 0.3, 0);
	dipOut(t, 's01', 0.3, 0); // -> s02 (new eyebrow): whole-frame dip
}

// ---------- s02: leaked, reused ----------
function s02(t) {
	const T = (p, n) => cue('s02', p, n);
	header('How attackers get passwords', 'Leaked once, tried everywhere', t, 1);
	// the leaked list arrives complete (title, rows, label) at 0.15 s, centred while it is alone;
	// it slides left as the doors arrive (complete, with their labels) on "try"
	const la = ap(t, 0.15);
	const sl = S.ease.inOut(S.seg(t, T('try') - 0.9, T('try') - 0.1));
	const lx = lerp(570, 120, sl);
	box(lx, 240, 780, 380, { alpha: la, fill: '#FAF8F3' });
	glyph('folder', lx + 70, 302, 70, C.heading);
	S.text('Leaked in a data breach', lx + 130, 317, { size: 44, color: C.ink, alpha: la, bg: '#FAF8F3' });
	['j•••@mail.com', 'm•••@mail.com', 'a•••@mail.com'].forEach((e, i) => {
		S.text(e, lx + 50, 392 + i * 50, { kind: 'bodyReg', size: 40, color: C.ink2, alpha: la, bg: '#FAF8F3' });
		S.text('••••••••', lx + 420, 392 + i * 50, { kind: 'bodyReg', size: 40, color: C.ink2, alpha: la, bg: '#FAF8F3' });
	});
	pill('Illustrative', lx + 760, 536, { size: 40, align: 'right', fill: '#EDEAE3', color: C.ink2, alpha: la });
	pill('Or bought in lists online', 120, 636, { size: 40, fill: AMBER.bg, color: AMBER.fg, stroke: AMBER.bd, alpha: ap(t, T('bought') - 0.15) });
	const da = ap(t, T('try') - 0.15, 0.5);
	const ka = ap(t, T('reused') - 0.15, 0.5);
	if (ka > 0.01) {
		box(980, 240, 820, 140, { alpha: ka, fill: RED.bg, stroke: RED.bd });
		glyph('key', 1060, 310, 90, RED.solid);
		S.text('One reused password', 1130, 325, { size: 44, color: RED.fg, alpha: ka, bg: RED.bg });
	}
	if (da > 0.01) ['Email', 'Bank', 'Social', 'Shopping'].forEach((lab, i) => {
		const x = 1090 + i * 200;
		const op = S.ease.out(S.seg(t, T('open') - 0.15 + i * 0.18, T('open') + 0.35 + i * 0.18));
		door(x, 520, 120, 180, op * 0.7, { fill: op > 0.05 ? RED.solid : '#9AA6B2', alpha: da });
		S.text(lab, x, 672, { size: 40, color: C.ink, align: 'center', alpha: da });
	});
	source('Own Your Online · How to create good passwords · checked 10 Dec 2026', t, 1.0);
	dipIn(t, 0.3, 0);
	dipOut(t, 's02', 0.3, 0);
}

// ---------- s03: unique ----------
function s03(t) {
	const T = (p, n) => cue('s03', p, n);
	header('Your passwords', 'Step 1: Give every account its own password', t, 1);
	// QA r4 #5: the key row starts centred in the stage (y 355-550) and moves up to y 245 in the pause before "Not",
	// finishing before the Summer2025 card starts to fade in (no overlap during the move)
	const oy = 110 * (1 - S.ease.inOut(S.seg(t, T('Not') - 0.75, T('Not') - 0.2)));
	['Email', 'Bank', 'Social media', 'Shopping'].forEach((lab, i) => {
		const a = ap(t, 0.15 + i * 0.12, 0.45);
		const x = 120 + i * 425;
		box(x, 245 + oy + (1 - a) * 12, 395, 195, { alpha: a });
		// one grey key everywhere at first; on "its own password" each tile gets its own coloured key
		const kk = ap(t, T('own') - 0.3 + i * 0.15, 0.4);
		if (kk < 0.99) glyph('key', x + 80, 312 + oy + (1 - a) * 12, 80, '#9AA6B2', { alpha: a * (1 - kk) });
		glyph('key', x + 80, 312 + oy + (1 - a) * 12, 80, KEYCOL[i], { alpha: a * kk });
		S.text(lab, x + 40, 402 + oy + (1 - a) * 12, { size: 40, color: C.ink, alpha: a });
	});
	const na = ap(t, T('Not') - 0.15, 0.5);
	if (na > 0.01) {
		box(120, 475, 1680, 210, { alpha: na, fill: RED.bg, stroke: RED.bd });
		S.text('Summer2025', 200, 602, { kind: 'display', size: 64, color: C.ink, alpha: na, bg: RED.bg });
		glyph('arrow', 640, 580, 80, RED.solid);
		S.text('Summer2026', 740, 602, { kind: 'display', size: 64, color: C.ink, alpha: na, bg: RED.bg });
		const st = S.ease.out(S.seg(t, T('end.') - 0.3, T('end.') + 0.3));
		const c = ctx(); c.save(); c.strokeStyle = RED.solid; c.lineWidth = 7; c.beginPath(); c.moveTo(730, 582); c.lineTo(730 + 400 * st, 582); c.stroke(); c.restore();
		pill('Not this', 1780, 544, { size: 40, align: 'right', fill: '#FFFFFF', color: RED.fg, stroke: RED.bd, alpha: ap(t, T('Not') + 0.3) });
	}
	source('Own Your Online · Top tips for online security · checked 10 Dec 2026', t, 1.0);
	dipIn(t, 0.3, 0);
	dipOut(t, 's03', 0.3, 120); // -> s04 (same "Your passwords" eyebrow)
}

// ---------- s04: passphrase ----------
function s04(t) {
	const T = (p, n) => cue('s04', p, n);
	header('Your passwords', 'Make it long', t, 1);
	// the field arrives complete with its four example words on "Make it long" (no empty input, no typing into a shell)
	// QA r4 #1: the "Example only" warning is part of the card and arrives with the words; the card is sized to its content
	const fa = ap(t, 0.4, 0.45);
	const words = ['harbour', 'tulip', 'gravel', 'kettle'], warn = 'Example only. Don’t use it.';
	const c = ctx(); c.save(); c.font = S.font('body', 44); const ws = words.map((w) => c.measureText(w).width + 44 * 1.3);
	c.font = S.font('body', 40); const ww = c.measureText(warn).width + 40 * 1.3; c.restore();
	const wx = 160 + ws.reduce((s, v) => s + v + 18, 0) + 22; // warning starts 40 px after the last chip
	box(120, 226, wx + ww + 40 - 120, 160, { alpha: fa });
	S.text('Passphrase', 160, 268, { size: 40, color: C.ink2, alpha: fa, bg: C.surface });
	let x = 160;
	words.forEach((w, i) => {
		pill(w, x, 290, { size: 44, fill: C.accentSoft, color: C.accent, stroke: C.accentLine, alpha: fa });
		x += ws[i] + 18;
	});
	pill(warn, wx, 294, { size: 40, fill: AMBER.bg, color: AMBER.fg, stroke: AMBER.bd, alpha: fa });
	pill('4 or more random words', 120, 404, { size: 40, fill: GREEN.bg, color: GREEN.fg, stroke: GREEN.bd, alpha: ap(t, T('four') - 0.15) });
	// compare
	// QA r4 #3: both compare cards arrive together on "easier" (no lopsided row); on "mix" the Ux7 card's outline darkens
	const ea = ap(t, T('easier') - 0.15), ma = ea, me = ap(t, T('mix') - 0.15, 0.4);
	if (ea > 0.01) {
		box(1000, 494, 800, 122, { alpha: ea, fill: GREEN.bg, stroke: GREEN.bd });
		S.text('Passphrase', 1040, 544, { size: 44, color: GREEN.fg, alpha: ea, bg: GREEN.bg });
		S.text('easier to remember, and stronger', 1040, 594, { kind: 'bodyReg', size: 40, color: GREEN.fg, alpha: ea, bg: GREEN.bg });
	}
	if (ma > 0.01) {
		box(120, 494, 800, 122, { alpha: ma, fill: '#FAF8F3' });
		if (me > 0.01) box(120, 494, 800, 122, { alpha: ma * me, fill: '#FAF8F3', stroke: C.ink2, lw: 4, shadow: false });
		S.text('Ux7#q!2p', 160, 548, { kind: 'display', size: 56, color: C.ink2, alpha: ma, bg: '#FAF8F3' });
		S.text('mix of numbers, letters, symbols', 160, 596, { kind: 'bodyReg', size: 40, color: C.ink2, alpha: ma, bg: '#FAF8F3' });
	}
	const lo = ap(t, T('Leave') - 0.15);
	if (lo > 0.01) {
		S.text('Leave out:', 120, 684, { size: 40, color: C.ink, alpha: lo });
		let px = 350;
		// "addresses" comes in after "birthdays" so it holds 2 s before the closing dip (no tail time: gap rule)
		[['names', T('names,') - 0.15], ['birthdays', T('birthdays') - 0.15], ['addresses', T('birthdays') + 0.15]].forEach(([s, t0]) => {
			px += pill(s, px, 636, { size: 40, fill: RED.bg, color: RED.fg, stroke: RED.bd, alpha: ap(t, t0, 0.4) }) + 22;
		});
	}
	source('Own Your Online · How to create good passwords · checked 10 Dec 2026', t, 1.0);
	dipIn(t, 0.3, 120);
	dipOut(t, 's04', 0.25, 0); // -> s05 (new eyebrow); 0.25 s keeps the "addresses" hold >= 2 s
}

// ---------- s05: password manager ----------
function vault(x, y, w, h, a, glow = 0) {
	box(x, y, w, h, { alpha: a, fill: C.dark, stroke: '#0F1720', r: 28 });
	glyph('lock', x + w / 2, y + h / 2 - 30, 200, glow > 0 ? '#7CC8F0' : '#C9D2DB', { alpha: a, bg: C.dark });
	S.text('Encrypted vault', x + w / 2, y + h - 50, { size: 40, color: '#FFFFFF', align: 'center', alpha: a, bg: C.dark });
}
function s05(t) {
	const T = (p, n) => cue('s05', p, n);
	header('Password managers', 'Step 2: Let a password manager remember them', t, 2);
	const tin = T('stores');
	vault(120, 240, 520, 470, ap(t, 0.1), t > tin + 1.2 ? 1 : 0);
	['Email', 'Bank', 'Social', 'Shopping'].forEach((lab, i) => {
		const x = 720 + i * 275;
		const a = ap(t, 0.3 + i * 0.1);
		box(x, 245, 250, 150, { alpha: a });
		S.text(lab, x + 125, 372, { size: 40, color: C.ink, align: 'center', alpha: a });
		const sv = ap(t, tin + 1.0 + i * 0.18, 0.4);
		if (sv > 0.01) { glyph('check', x + 70, 305, 44, GREEN.solid, { alpha: sv }); S.text('Saved', x + 96, 320, { size: 40, color: GREEN.fg, alpha: sv }); }
		const p = S.ease.inOut(S.seg(t, tin - 0.2 + i * 0.18, tin + 0.9 + i * 0.18));
		const kx = lerp(x + 125, 380, p), ky = lerp(305, 450, p) - Math.sin(p * Math.PI) * 120;
		const c = ctx(); c.save(); c.globalAlpha = a * (p < 0.98 ? 1 : 0); glyph('key', kx, ky, 64, KEYCOL[i], { alpha: 1 }); c.restore();
	});
	const ma = ap(t, T('master') - 0.2, 0.5);
	if (ma > 0.01) {
		box(720, 425, 1080, 140, { alpha: ma, fill: C.accentSoft, stroke: C.accentLine });
		glyph('key', 800, 495, 80, C.accent);
		S.text('You remember one master passphrase', 870, 510, { size: 40, color: C.ink, alpha: ma, bg: C.accentSoft });
	}
	const fw = pill('Free and paid options', 720, 598, { size: 40, fill: '#EDEAE3', color: C.ink, alpha: ap(t, T('free') - 0.15) });
	pill('Pick one you’ll use', 720 + fw + 24, 598, { size: 40, fill: GREEN.bg, color: GREEN.fg, stroke: GREEN.bd, alpha: ap(t, T('Pick') - 0.15) });
	source('Own Your Online · Password manager guides · checked 10 Dec 2026', t, 1.0);
	dipIn(t, 0.25, 0);
	dipOut(t, 's05', 0.4, 0); // dark vault -> cream Step 3: soft dip, no hard cut
}

// ---------- s06: two-factor gates ----------
function s06(t) {
	const T = (p, n) => cue('s06', p, n);
	header('Two-factor', 'Step 3: Turn on two-factor authentication', t, 3);
	// gate 1 on frame 1 (fades up from the cream dip), gate 2 on "two-factor"; both centred
	const g1 = ap(t, 0, 0.35), g2 = ap(t, T('two-factor') - 0.15);
	// gate 1 sits centred while it is alone, then slides left as gate 2 arrives (no empty right half)
	const gx = lerp(710, 390, S.ease.inOut(S.seg(t, T('two-factor') - 0.7, T('two-factor') - 0.05)));
	box(gx, 240, 500, 250, { alpha: g1, fill: '#FAF8F3' });
	glyph('key', gx + 250, 320, 90, C.heading);
	S.text('1. Password', gx + 250, 445, { size: 40, color: C.ink, align: 'center', alpha: g1, bg: '#FAF8F3' });
	box(970, 240, 560, 250, { alpha: g2, fill: C.accentSoft, stroke: C.accentLine });
	glyph('lock', 1250, 310, 80, C.accent, { bg: C.accentSoft });
	S.text('2. Your phone', 1250, 415, { size: 40, color: C.ink, align: 'center', alpha: g2, bg: C.accentSoft });
	S.text('or fingerprint', 1250, 463, { size: 40, color: C.ink, align: 'center', alpha: g2, bg: C.accentSoft });
	// an attacker with a stolen password passes the password gate and is stopped at gate 2
	const mv = S.ease.inOut(S.seg(t, T('stolen') - 0.2, T('alone') + 0.4));
	const st = S.ease.out(S.seg(t, T('less') - 0.4, T('less') + 0.2));
	const px = lerp(250, 840, mv) + Math.sin(st * 9) * 6 * (1 - st);
	const pa = ap(t, T('stolen') - 0.4);
	if (pa > 0.01) {
		glyph('person', px, 580, 100, RED.solid, { alpha: pa }); glyph('key', px + 55, 615, 42, RED.solid, { alpha: pa });
		S.text('Stolen password', px, 690, { size: 40, color: RED.fg, align: 'center', alpha: pa * (1 - st) });
		if (st > 0.05) glyph('cross', 950, 580, 56, RED.solid, { alpha: st });
	}
	const ba = ap(t, T('less') - 0.1);
	pill('Much harder to get in', 1010, 542, { size: 40, fill: GREEN.bg, color: GREEN.fg, stroke: GREEN.bd, alpha: ba });
	source('Own Your Online · Use two-factor authentication · checked 10 Dec 2026', t, 1.0);
	dipIn(t, 0.3, 0);
	dipOut(t, 's06', 0.3, 120); // -> s07 (same "Two-factor" eyebrow)
}

// ---------- s07: where first, which method ----------
function s07(t) {
	const T = (p, n) => cue('s07', p, n);
	header('Two-factor', 'Start with email', t, 3);
	// the list sits centred while it is alone, then slides left when the methods column comes in
	const sh = S.ease.inOut(S.seg(t, T('If') - 0.3, T('If') + 0.5));
	const lx = lerp(650, 120, sh);
	S.text('Most important first', lx, 292, { size: 40, color: C.ink2, alpha: ap(t, 0.15) });
	[['Email', T('Start') - 0.1, 'mail'], ['Banking', T('banking') - 0.15, 'bank'], ['Social media', T('social') - 0.15, 'group']].forEach(([s, t0, g], i) => {
		const a = ap(t, t0, 0.45), hi = i === 0;
		box(lx, 315 + i * 128, 620, 108, { alpha: a, fill: hi ? C.accentSoft : C.surface, stroke: hi ? C.accentLine : C.line });
		glyph(g, lx + 70, 369 + i * 128, 56, C.accent);
		S.text(s, lx + 130, 384 + i * 128, { size: 44, color: C.ink, alpha: a, bg: hi ? C.accentSoft : C.surface });
	});
	// fixed slots in narration order: authenticator app, then security key
	const rows = [['Authenticator app', 'authenticator', GREEN, 'Recommended'], ['Security key', 'security', GREEN, 'Recommended'], ['Text or email code', 'text codes.', AMBER, 'Better than none'], ['No two-factor', 'Any', RED, 'Weakest']];
	S.text('Choose the strongest option', 820, 292, { size: 40, color: C.ink2, alpha: ap(t, T('choose') - 0.2) });
	rows.forEach(([s, w, col, lab], i) => {
		const a = ap(t, T(w) - 0.15, 0.45);
		const y = 315 + i * 96;
		box(820, y, 980, 84, { alpha: a, fill: col.bg, stroke: col.bd, r: 16 });
		S.text(s, 850, y + 55, { size: 40, color: C.ink, alpha: a, bg: col.bg });
		S.text(lab, 1770, y + 57, { size: 40, color: col.fg, align: 'right', alpha: a, bg: col.bg });
	});
	source('Own Your Online · Set up two-factor · checked 10 Dec 2026', t, 1.0);
	dipIn(t, 0.3, 120);
	dipOut(t, 's07', 0.3, 120); // -> s08 (same "Two-factor" eyebrow)
}

// ---------- s08: unexpected code ----------
function s08(t) {
	const T = (p, n) => cue('s08', p, n);
	header('Two-factor', 'A code you didn’t ask for', t, 3);
	const a = ap(t, 0.1, 0.5);
	box(120, 250, 900, 200, { alpha: a });
	glyph('sms', 200, 350, 80, C.accent);
	S.text('Your login code:', 280, 335, { size: 40, color: C.ink2, alpha: a, bg: C.surface });
	S.text('318 204', 280, 410, { kind: 'display', size: 64, color: C.ink, alpha: a, bg: C.surface });
	pill('Example', 1000, 266, { size: 40, align: 'right', fill: '#EDEAE3', color: C.ink2, alpha: a });
	pill('Didn’t ask for it?', 1080, 320, { size: 40, fill: AMBER.bg, color: AMBER.fg, stroke: AMBER.bd, alpha: ap(t, T('didn’t') - 0.15) });
	// QA r4 #4: the scene's one action is fully visible on "change" (was 1.3 s early); holds 2.1 s to the closing dip
	const g = ap(t, T('change') - 0.35, 0.35);
	if (g > 0.01) {
		box(120, 510, 1680, 170, { fill: GREEN.bg, stroke: GREEN.bd, alpha: g });
		glyph('key', 210, 595, 80, GREEN.solid);
		S.text('Change that password', 290, 615, { kind: 'display', size: 64, color: GREEN.fg, alpha: g, bg: GREEN.bg });
	}
	source('Own Your Online · Use two-factor authentication · checked 10 Dec 2026', t, 0.5);
	dipIn(t, 0.3, 120);
	dipOut(t, 's08', 0.3, 0); // -> s09 (new eyebrow)
}

// ---------- s09: passkeys ----------
// D5 pill with its own icon (face / fingerprint / screen lock each paired with the right glyph)
function iconPill(g, str, x, y, a) {
	if (a <= 0.01) return;
	const c = ctx(); c.save(); c.font = S.font('body', 40); const w = c.measureText(str).width + 130; c.restore();
	box(x, y, w, 72, { alpha: a, r: 36, shadow: false });
	glyph(g, x + 46, y + 36, g === 'fingerprint' ? 54 : 48, C.accent, { alpha: a, lw: g === 'fingerprint' ? 2.6 : 0, bg: C.surface });
	S.text(str, x + 88, y + 50, { size: 40, color: C.ink, alpha: a, bg: C.surface });
}
function s09(t) {
	const T = (p, n) => cue('s09', p, n);
	header('Passkeys', 'Step 4: Use passkeys where they’re offered', t, 4);
	photo(IMG.unlock, 120, 222, 620, 474, { scale: 1 + 0.03 * S.seg(t, 0, dur('s09')), alpha: ap(t, 0, 0.4) });
	// QA r4 #2: the phone arrives complete WITH its "Sign in with a passkey" button on "passkeys" (no half-empty screen);
	// its "Sign in with a passkey" button comes in on "passkeys" (was 2.2 s early); the screen icon then follows the voice:
	// passkey -> face on "face," -> fingerprint on "fingerprint" -> screen lock on "screen"
	const pa = ap(t, T('passkeys') - 0.3, 0.45), ba = pa;
	const icons = [['key', 0], ['face', T('face,') - 0.15], ['fingerprint', T('fingerprint') - 0.15], ['lock', T('screen') - 0.15]];
	S.phone(790, 222, 410, 474, (c, x, y, w, h) => {
		icons.forEach(([g, t0], i) => {
			const on = i === 0 ? 1 : ap(t, t0, 0.3);
			const off = i < icons.length - 1 ? ap(t, icons[i + 1][1], 0.3) : 0;
			const a = on * (1 - off);
			if (a > 0.01) glyph(g, x + w / 2, y + 160, g === 'key' ? 130 : 140, C.accent, { alpha: a, lw: g === 'fingerprint' ? 6 : 0, bg: C.surface2 });
		});
		if (ba > 0.01) {
			box(x + 22, y + h - 186, w - 44, 124, { fill: C.accent, stroke: null, shadow: false, r: 30, alpha: ba });
			S.text('Sign in with', x + w / 2, y + h - 134, { size: 40, color: '#FFFFFF', align: 'center', alpha: ba, bg: C.accent });
			S.text('a passkey', x + w / 2, y + h - 86, { size: 40, color: '#FFFFFF', align: 'center', alpha: ba, bg: C.accent });
		}
	}, { alpha: pa });
	// running text "Sign in with your face, fingerprint or screen lock": lower case, each option with its own icon, on its word
	S.text('Sign in with your', 1240, 270, { size: 40, color: C.ink2, alpha: ap(t, T('face,') - 0.15, 0.4) }); // QA r4 #7: with the face chip
	[['face', 'face', 'face,'], ['fingerprint', 'fingerprint', 'fingerprint'], ['lock', 'screen lock', 'screen']].forEach(([g, s, w], i) => {
		iconPill(g, s, 1240, 300 + i * 86, ap(t, T(w) - 0.15, 0.4));
	});
	const ia = ap(t, T('Inland') - 0.15);
	if (ia > 0.01) {
		box(1240, 570, 560, 136, { alpha: ia, fill: GREEN.bg, stroke: GREEN.bd });
		S.text('Inland Revenue’s myIR', 1275, 626, { size: 40, color: GREEN.fg, alpha: ia, bg: GREEN.bg });
		S.text('offers passkeys', 1275, 678, { size: 40, color: GREEN.fg, alpha: ia, bg: GREEN.bg });
	}
	// on from ~1 s: the passkey facts on screen (face / fingerprint / screen lock, myIR) are IRD F37; "use where offered" is UK NCSC F38
	source('Inland Revenue, myIR passkeys · UK NCSC, Passkeys · checked 10 Dec 2026', t, 1.0);
	dipIn(t, 0.3, 0);
	dipOut(t, 's09', 0.4, 120); // photo -> cream s10 (same "Passkeys" eyebrow): soft dip
}

// ---------- s10: why passkeys resist phishing ----------
// a fake page (obviously fake domain) offers "Sign in with a passkey"; the passkey will not work there (UK NCSC F38: passkeys
// are resistant to phishing, they can't be intercepted, reused or stolen like passwords). No password field, no "nothing to steal" arrow.
function s10(t) {
	const T = (p, n) => cue('s10', p, n);
	header('Passkeys', 'Why passkeys resist phishing', t, 4);
	// the fake page is the anchor from frame 1, centred while it is alone; it slides left as "Resists phishing" comes in
	const a = ap(t, 0, 0.35);
	const sl = S.ease.inOut(S.seg(t, T('resist') - 0.7, T('resist') - 0.05));
	const fx = lerp(580, 120, sl);
	box(fx, 230, 760, 330, { alpha: a });
	// address bar with the fake domain
	box(fx + 28, 250, 704, 70, { fill: '#FAF8F3', stroke: '#CFC8BA', shadow: false, r: 35, alpha: a });
	glyph('web', fx + 72, 285, 40, C.ink2, { alpha: a, bg: '#FAF8F3' });
	S.text('account-check.example', fx + 110, 299, { kind: 'bodyReg', size: 40, color: C.ink, alpha: a, bg: '#FAF8F3' });
	S.text('Sign in', fx + 40, 400, { kind: 'display', size: 56, color: C.ink, alpha: a, bg: C.surface });
	pill('Fake site', fx + 732, 344, { size: 40, align: 'right', fill: RED.bg, color: RED.fg, stroke: RED.bd, alpha: a });
	// the passkey button: pressed just before "because", then refused (no-entry mark) as the result card arrives
	const tb = T('because');
	const press = Math.sin(Math.PI * S.seg(t, tb - 0.55, tb - 0.25));
	const fail = ap(t, tb - 0.15, 0.4);
	const bw = 680, bh = 96, bx = fx + 40, by = 436;
	const c = ctx();
	c.save(); c.translate(bx + bw / 2, by + bh / 2); c.scale(1 - 0.03 * press, 1 - 0.03 * press); c.translate(-(bx + bw / 2), -(by + bh / 2));
	box(bx, by, bw, bh, { fill: C.accent, stroke: null, shadow: false, r: 16, alpha: a });
	S.text('Sign in with a passkey', bx + bw / 2 - (fail > 0.01 ? 30 * fail : 0), by + 62, { size: 40, color: '#FFFFFF', align: 'center', alpha: a, bg: C.accent });
	c.restore();
	if (fail > 0.01) {
		c.save(); c.globalAlpha = fail; c.beginPath(); c.arc(bx + bw - 44, by + bh / 2, 30, 0, 7); c.fillStyle = '#FFFFFF'; c.fill(); c.restore();
		glyph('blocked', bx + bw - 44, by + bh / 2, 52, RED.solid, { alpha: fail });
	}
	const ra = ap(t, T('resist') - 0.15);
	pill('Resists phishing', 940, 236, { size: 40, fill: GREEN.bg, color: GREEN.fg, stroke: GREEN.bd, alpha: ra });
	// arrives complete on "because" with the refusal: the passkey does not work on the fake site
	if (fail > 0.01) {
		glyph('arrow', 908, 484, 44, C.accent, { alpha: fail });
		box(940, 340, 860, 220, { alpha: fail, fill: GREEN.bg, stroke: GREEN.bd });
		glyph('lock', 1020, 450, 80, GREEN.solid, { bg: GREEN.bg });
		S.text('Your passkey will not', 1090, 436, { size: 44, color: GREEN.fg, alpha: fail, bg: GREEN.bg });
		S.text('work on a fake site', 1090, 492, { size: 44, color: GREEN.fg, alpha: fail, bg: GREEN.bg });
	}
	const fb = ap(t, T('No passkey') - 0.15);
	if (fb > 0.01) {
		box(120, 584, 1680, 120, { alpha: fb, fill: '#FAF8F3' });
		S.text('No passkey yet?', 160, 660, { size: 44, color: C.ink, alpha: fb, bg: '#FAF8F3' });
		const g = ap(t, T('A password') - 0.15);
		S.text('Password manager + two-factor', 590, 660, { size: 44, color: GREEN.fg, alpha: g, bg: '#FAF8F3' });
	}
	source('UK NCSC · Passkeys: what you need to know · checked 10 Dec 2026', t, 0.6);
	dipIn(t, 0.35, 120);
	dipOut(t, 's10', 0.3, 0); // -> s11 (new eyebrow)
}

// ---------- s11: recovery answers ----------
function s11(t) {
	const T = (p, n) => cue('s11', p, n);
	header('Recovery answers', 'Make up your recovery answers', t, 4, { allDone: true });
	const a = ap(t, 0.1);
	box(120, 240, 1680, 180, { alpha: a });
	S.text('Security question', 170, 298, { size: 40, color: C.ink2, alpha: a, bg: C.surface });
	S.text('Name of your first school?', 170, 375, { kind: 'display', size: 56, color: C.ink, alpha: a, bg: C.surface });
	pill('Example', 1760, 262, { size: 40, align: 'right', fill: '#EDEAE3', color: C.ink2, alpha: a });
	// the made-up answer arrives complete (box + text) on "make up"
	const aa = ap(t, T('make') - 0.15, 0.5);
	if (aa > 0.01) {
		box(120, 445, 1150, 105, { alpha: aa });
		S.text('Purple Giraffe Academy', 170, 513, { size: 44, color: C.ink, alpha: aa, bg: C.surface });
	}
	pill('Memorable, untrue', 1310, 462, { size: 40, fill: GREEN.bg, color: GREEN.fg, stroke: GREEN.bd, alpha: ap(t, T('anything') - 0.1) });
	// spoken ("Store it in your password manager."); comes in during the pause before it, holds 3 s
	const sa = ap(t, T('Store') - 0.8, 0.5);
	if (sa > 0.01) {
		box(120, 585, 1680, 120, { alpha: sa, fill: C.accentSoft, stroke: C.accentLine });
		glyph('key', 210, 645, 70, C.accent);
		S.text('Store it in your password manager.', 280, 660, { size: 44, color: C.ink, alpha: sa, bg: C.accentSoft });
	}
	source('Own Your Online · Top tips; SIM swapping guide · checked 10 Dec 2026', t, 1.0);
	dipIn(t, 0.3, 0);
	dipOut(t, 's11', 0.3, 0); // -> s12 (new eyebrow)
}

// ---------- s12: do this week (D4 closing layout, same as lesson 1 s13) ----------
function s12(t) {
	const T = (p, n) => cue('s12', p, n);
	header('This week', 'Three things to do this week', t, 4, { allDone: true });
	// item 1 comes in on "This week: turn on..." with the heading; 2 and 3 on their words; each card arrives complete
	const items = [['Turn on two-factor for your email', 'This week:'], ['Give it a fresh passphrase', 'Give'], ['Set up a password manager', 'Then set']];
	items.forEach(([s, w], i) => {
		const a = i ? ap(t, T(w) - 0.15, 0.5) : ap(t, T('week:') - 0.02, 0.5); // QA r4 #6: item 1 from ~179.9 s, full before 'turn on'
		const y = 230 + i * 128, dy = (1 - a) * 12;
		box(120, y + dy, 1160, 112, { alpha: a });
		const c = ctx(); c.save(); c.globalAlpha *= a; c.beginPath(); c.arc(190, y + 56 + dy, 36, 0, 7); c.fillStyle = C.accent; c.fill(); c.restore();
		S.text(String(i + 1), 190, y + 58 + dy, { kind: 'display', size: 46, color: '#FFFFFF', align: 'center', baseline: 'middle', alpha: a, bg: C.accent });
		S.text(s, 256, y + 72 + dy, { size: 44, color: C.ink, alpha: a, bg: C.surface });
	});
	// next lesson card: x 1360 w 440 y 230-598, "Next lesson" 40 px, title Playfair 56 px, icon; on "Next:" and held to the end
	const n = ap(t, T('Next:') - 0.15, 0.5);
	if (n > 0.01) {
		box(1360, 230, 440, 368, { fill: C.accentSoft, stroke: C.accentLine, alpha: n });
		S.text('Next lesson', 1400, 300, { size: 40, color: C.accent, alpha: n, bg: C.accentSoft });
		S.text('Keep your', 1400, 374, { kind: 'display', size: 56, color: C.ink, alpha: n, bg: C.accentSoft });
		S.text('devices', 1400, 436, { kind: 'display', size: 56, color: C.ink, alpha: n, bg: C.accentSoft });
		S.text('current', 1400, 498, { kind: 'display', size: 56, color: C.ink, alpha: n, bg: C.accentSoft });
		glyph('device', 1444, 556, 64, C.accent, { alpha: n, bg: C.accentSoft });
	}
	// D4: disclaimer Inter regular 40 px #2B333D at x 120 baseline 700; logo right 1800 / bottom 700; dated summary source in the band
	S.text('General information, not professional security advice.', 120, 700, { kind: 'bodyReg', size: 40, color: '#2B333D', alpha: ap(t, 0.15) });
	source('Own Your Online · Inland Revenue · UK NCSC · checked 10 Dec 2026', t, 0.15);
	logo(1800, 700, 170, ap(t, 0.15));
	dipIn(t, 0.3, 0);
}

const SCN = { s00, s01, s02, s03, s04, s05, s06, s07, s08, s09, s10, s11, s12 };
export async function run(sid) {
	await setup();
	const base = new URL('..', import.meta.url).href;
	IMG.unlock = await loadImage(`${base}assets/img/phone-unlock.jpg`);
	window.SCENE = { duration: dur(sid) };
	window.renderAt = (t) => { S.begin(); SCN[sid](t); };
	window.__ready = true;
}
