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

// ---------- s01: email resets everything; title card ----------
function s01(t) {
	const T = (p, n) => cue('s01', p, n);
	header('Protect yourself online · Lesson 2', null, t, 1);
	// hook holds "Locked out" ~2.5 s, then gives way to the title on "lesson"
	const tt = T('lesson');
	const fade = 1 - S.ease.out(S.seg(t, tt, tt + 0.4));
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
		pill('“Forgot password?”', 960, 250, { size: 36, align: 'center', fill: AMBER.bg, color: AMBER.fg, stroke: AMBER.bd, alpha: ap(t, T('“forgot') - 0.1) * fade });
		source('Own Your Online · How to create good passwords · checked 10 Dec 2026', t, 0.8, 120, { alpha: fade });
	}
	// title card (same pattern as lesson 1): illustration left, kicker + title + "Lesson 2 of 4" right, logo
	const ta = ap(t, tt + 0.2, 0.7);
	if (ta > 0.01) {
		const shut = S.ease.inOut(S.seg(t, T('locks') - 0.05, T('locks') + 0.7));
		const c = ctx();
		c.save(); c.globalAlpha = ta * 0.5 * (1 - shut);
		const g = c.createRadialGradient(470, 455, 40, 470, 455, 380); g.addColorStop(0, '#FFE9B0'); g.addColorStop(1, 'rgba(244,241,234,0)');
		c.fillStyle = g; c.fillRect(100, 195, 740, 515); c.restore();
		door(470, 455, 290, 480, 0.75 * (1 - shut), { alpha: ta }); // 215-695: clear of the source band
		const la = ap(t, T('doors,') - 0.2, 0.4);
		if (la > 0.01) {
			c.save(); c.globalAlpha = la; c.beginPath(); c.arc(470, 455, 74, 0, 7); c.fillStyle = '#FFFFFF'; c.fill(); c.restore();
			glyph('lock', 470, 455, 104, C.accent, { alpha: la });
		}
		S.text('PROTECT YOURSELF ONLINE', 760, 330 + (1 - ta) * 16, { size: 34, color: C.accent, alpha: ta });
		S.text('Lock your accounts', 760, 450 + (1 - ta) * 16, { kind: 'display', size: 96, color: C.ink, alpha: ta, tag: 'headline' });
		pill('Lesson 2 of 4', 760, 490, { size: 32, alpha: ap(t, tt + 0.6) });
		const steps = ['1  Unique', '2  Manager', '3  Two-factor', '4  Passkeys'];
		c.save(); c.font = S.font('body', 30); const ws = steps.map((s) => c.measureText(s).width + 30 * 1.3); c.restore();
		let x = 760;
		// pills cue 0.8 s before "in four" (after "doors,") so they hold ~2.2 s before the dip starts
		// 30 px so the row ends left of the logo (logo now sits above the source band, bottom edge 710)
		steps.forEach((s, i) => { pill(s, x, 580, { size: 30, fill: C.accent, color: '#FFFFFF', alpha: ap(t, T('in four') - 0.8 + i * 0.06, 0.35) }); x += ws[i] + 14; });
		logo(1800, 710, 170, ta);
	}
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
	box(lx, 240, 780, 370, { alpha: la, fill: '#FAF8F3' });
	glyph('folder', lx + 70, 302, 70, C.heading);
	S.text('Leaked in a data breach', lx + 130, 317, { size: 44, color: C.ink, alpha: la, bg: '#FAF8F3' });
	['j•••@mail.com', 'm•••@mail.com', 'a•••@mail.com', 's•••@mail.com'].forEach((e, i) => {
		S.text(e, lx + 50, 390 + i * 48, { kind: 'bodyReg', size: 36, color: C.ink2, alpha: la, bg: '#FAF8F3' });
		S.text('••••••••', lx + 400, 390 + i * 48, { kind: 'bodyReg', size: 36, color: C.ink2, alpha: la, bg: '#FAF8F3' });
	});
	pill('Illustrative', lx + 760, 546, { size: 30, align: 'right', fill: '#EDEAE3', color: C.ink2, alpha: la });
	pill('Or bought in lists online', 120, 640, { size: 36, fill: AMBER.bg, color: AMBER.fg, stroke: AMBER.bd, alpha: ap(t, T('bought') - 0.15) });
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
		S.text(lab, x, 665, { size: 32, color: C.ink, align: 'center', alpha: da });
	});
	source('Own Your Online · How to create good passwords · checked 10 Dec 2026', t, 1.0);
	dipIn(t, 0.3, 0);
	dipOut(t, 's02', 0.3, 0);
}

// ---------- s03: unique ----------
function s03(t) {
	const T = (p, n) => cue('s03', p, n);
	header('Step 1', 'Every account, its own password', t, 1);
	['Email', 'Bank', 'Social media', 'Shopping'].forEach((lab, i) => {
		const a = ap(t, 0.15 + i * 0.12, 0.45);
		const x = 120 + i * 425;
		box(x, 245 + (1 - a) * 12, 395, 195, { alpha: a });
		// one grey key everywhere at first; on "its own password" each tile gets its own coloured key
		const kk = ap(t, T('own') - 0.3 + i * 0.15, 0.4);
		if (kk < 0.99) glyph('key', x + 80, 312 + (1 - a) * 12, 80, '#9AA6B2', { alpha: a * (1 - kk) });
		glyph('key', x + 80, 312 + (1 - a) * 12, 80, KEYCOL[i], { alpha: a * kk });
		S.text(lab, x + 40, 402 + (1 - a) * 12, { size: 40, color: C.ink, alpha: a });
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
	dipOut(t, 's03', 0.3, 120); // -> s04 (same "Step 1" eyebrow)
}

// ---------- s04: passphrase ----------
function s04(t) {
	const T = (p, n) => cue('s04', p, n);
	header('Step 1', 'Make it long', t, 1);
	// the field arrives complete with its four example words on "Make it long" (no empty input, no typing into a shell)
	const fa = ap(t, 0.4, 0.45);
	box(120, 230, 1680, 150, { alpha: fa });
	S.text('Passphrase', 160, 268, { size: 30, color: C.ink2, alpha: fa, bg: C.surface });
	const words = ['harbour', 'tulip', 'gravel', 'kettle'];
	const c = ctx(); c.save(); c.font = S.font('body', 44); const ws = words.map((w) => c.measureText(w).width + 44 * 1.3); c.restore();
	let x = 160;
	words.forEach((w, i) => {
		pill(w, x, 284, { size: 44, fill: C.accentSoft, color: C.accent, stroke: C.accentLine, alpha: fa });
		x += ws[i] + 18;
	});
	pill('Example only. Don’t use it.', 1770, 288, { size: 36, align: 'right', fill: AMBER.bg, color: AMBER.fg, stroke: AMBER.bd, alpha: ap(t, T('words.') + 0.1) });
	pill('4 or more random words', 120, 400, { size: 38, fill: GREEN.bg, color: GREEN.fg, stroke: GREEN.bd, alpha: ap(t, T('four') - 0.15) });
	// compare
	const ea = ap(t, T('easier') - 0.15), ma = ap(t, T('mix') - 0.15);
	if (ea > 0.01) {
		box(1000, 488, 800, 130, { alpha: ea, fill: GREEN.bg, stroke: GREEN.bd });
		S.text('Passphrase', 1040, 542, { size: 44, color: GREEN.fg, alpha: ea, bg: GREEN.bg });
		S.text('easier to remember, and stronger', 1040, 596, { kind: 'bodyReg', size: 38, color: GREEN.fg, alpha: ea, bg: GREEN.bg });
	}
	if (ma > 0.01) {
		box(120, 488, 800, 130, { alpha: ma, fill: '#FAF8F3' });
		S.text('Ux7#q!2p', 160, 548, { kind: 'display', size: 56, color: C.ink2, alpha: ma, bg: '#FAF8F3' });
		S.text('mix of numbers, letters, symbols', 160, 598, { kind: 'bodyReg', size: 38, color: C.ink2, alpha: ma, bg: '#FAF8F3' });
	}
	const lo = ap(t, T('Leave') - 0.15);
	if (lo > 0.01) {
		S.text('Leave out:', 120, 690, { size: 40, color: C.ink, alpha: lo });
		let px = 350;
		// "addresses" comes in after "birthdays" so it holds 2 s before the closing dip (no tail time: gap rule)
		[['names', T('names,') - 0.15], ['birthdays', T('birthdays') - 0.15], ['addresses', T('birthdays') + 0.15]].forEach(([s, t0]) => {
			px += pill(s, px, 645, { size: 36, fill: RED.bg, color: RED.fg, stroke: RED.bd, alpha: ap(t, t0, 0.4) }) + 22;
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
	S.text('Encrypted vault', x + w / 2, y + h - 50, { size: 36, color: '#FFFFFF', align: 'center', alpha: a, bg: C.dark });
}
function s05(t) {
	const T = (p, n) => cue('s05', p, n);
	header('Step 2', 'A password manager remembers them', t, 2);
	const tin = T('stores');
	vault(120, 240, 520, 470, ap(t, 0.1), t > tin + 1.2 ? 1 : 0);
	['Email', 'Bank', 'Social', 'Shopping'].forEach((lab, i) => {
		const x = 720 + i * 275;
		const a = ap(t, 0.3 + i * 0.1);
		box(x, 245, 250, 150, { alpha: a });
		S.text(lab, x + 125, 370, { size: 36, color: C.ink, align: 'center', alpha: a });
		const sv = ap(t, tin + 1.0 + i * 0.18, 0.4);
		if (sv > 0.01) { glyph('check', x + 70, 305, 44, GREEN.solid, { alpha: sv }); S.text('Saved', x + 100, 318, { size: 32, color: GREEN.fg, alpha: sv }); }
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
	pill('Free and paid options', 720, 600, { size: 36, fill: '#EDEAE3', color: C.ink, alpha: ap(t, T('free') - 0.15) });
	pill('Pick one you’ll use', 1180, 600, { size: 36, fill: GREEN.bg, color: GREEN.fg, stroke: GREEN.bd, alpha: ap(t, T('Pick') - 0.15) });
	source('Own Your Online · Password manager guides · checked 10 Dec 2026', t, 1.0);
	dipIn(t, 0.25, 0);
	dipOut(t, 's05', 0.4, 0); // dark vault -> cream Step 3: soft dip, no hard cut
}

// ---------- s06: two-factor gates ----------
function s06(t) {
	const T = (p, n) => cue('s06', p, n);
	header('Step 3', 'Two-factor authentication', t, 3);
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
		S.text('Stolen password', px, 688, { size: 32, color: RED.fg, align: 'center', alpha: pa * (1 - st) });
		if (st > 0.05) glyph('cross', 950, 580, 56, RED.solid, { alpha: st });
	}
	const ba = ap(t, T('less') - 0.1);
	pill('Much harder to get in', 1010, 546, { size: 38, fill: GREEN.bg, color: GREEN.fg, stroke: GREEN.bd, alpha: ba });
	source('Own Your Online · Use two-factor authentication · checked 10 Dec 2026', t, 1.0);
	dipIn(t, 0.3, 0);
	dipOut(t, 's06', 0.3, 120); // -> s07 (same "Step 3" eyebrow)
}

// ---------- s07: where first, which method ----------
function s07(t) {
	const T = (p, n) => cue('s07', p, n);
	header('Step 3', 'Start with email', t, 3);
	// the list sits centred while it is alone, then slides left when the methods column comes in
	const sh = S.ease.inOut(S.seg(t, T('If') - 0.3, T('If') + 0.5));
	const lx = lerp(650, 120, sh);
	S.text('Most important first', lx, 290, { size: 36, color: C.ink2, alpha: ap(t, 0.15) });
	[['Email', T('Start') - 0.1, 'mail'], ['Banking', T('banking') - 0.15, 'bank'], ['Social media', T('social') - 0.15, 'group']].forEach(([s, t0, g], i) => {
		const a = ap(t, t0, 0.45), hi = i === 0;
		box(lx, 315 + i * 128, 620, 108, { alpha: a, fill: hi ? C.accentSoft : C.surface, stroke: hi ? C.accentLine : C.line });
		glyph(g, lx + 70, 369 + i * 128, 56, C.accent);
		S.text(s, lx + 130, 384 + i * 128, { size: 44, color: C.ink, alpha: a, bg: hi ? C.accentSoft : C.surface });
	});
	// fixed slots in narration order: authenticator app, then security key
	const rows = [['Authenticator app', 'authenticator', GREEN, 'Recommended'], ['Security key', 'security', GREEN, 'Recommended'], ['Text or email code', 'text codes.', AMBER, 'Better than none'], ['No two-factor', 'Any', RED, 'Weakest']];
	S.text('Choose the strongest option', 820, 290, { size: 36, color: C.ink2, alpha: ap(t, T('choose') - 0.2) });
	rows.forEach(([s, w, col, lab], i) => {
		const a = ap(t, T(w) - 0.15, 0.45);
		const y = 315 + i * 96;
		box(820, y, 980, 84, { alpha: a, fill: col.bg, stroke: col.bd, r: 16 });
		S.text(s, 850, y + 55, { size: 40, color: C.ink, alpha: a, bg: col.bg });
		S.text(lab, 1770, y + 57, { size: 40, color: col.fg, align: 'right', alpha: a, bg: col.bg });
	});
	source('Own Your Online · Set up two-factor · checked 10 Dec 2026', t, 1.0);
	dipIn(t, 0.3, 120);
	dipOut(t, 's07', 0.3, 120); // -> s08 (same "Step 3" eyebrow)
}

// ---------- s08: unexpected code ----------
function s08(t) {
	const T = (p, n) => cue('s08', p, n);
	header('Step 3', 'A code you didn’t ask for', t, 3);
	const a = ap(t, 0.1, 0.5);
	box(120, 250, 900, 200, { alpha: a });
	glyph('sms', 200, 350, 80, C.accent);
	S.text('Your login code:', 280, 335, { size: 40, color: C.ink2, alpha: a, bg: C.surface });
	S.text('318 204', 280, 410, { kind: 'display', size: 64, color: C.ink, alpha: a, bg: C.surface });
	pill('Example', 1000, 270, { size: 30, align: 'right', fill: '#EDEAE3', color: C.ink2, alpha: a });
	pill('Didn’t ask for it?', 1080, 320, { size: 40, fill: AMBER.bg, color: AMBER.fg, stroke: AMBER.bd, alpha: ap(t, T('didn’t') - 0.15) });
	// the scene's one action: in the pause after "ask for," so it holds 3 s before the closing dip
	const g = ap(t, T('for,') + 0.05, 0.5);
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
function s09(t) {
	const T = (p, n) => cue('s09', p, n);
	header('Step 4', 'Passkeys', t, 4);
	photo(IMG.unlock, 120, 222, 620, 474, { scale: 1 + 0.03 * S.seg(t, 0, dur('s09')), alpha: ap(t, 0, 0.4) });
	// the phone arrives complete (fingerprint + button) ~0.8 s in, so the photo never sits alone (QA r3 N4); bottoms <= 710 (N3)
	const pa = ap(t, 0.8, 0.5);
	S.phone(820, 222, 360, 474, (c, x, y, w, h) => {
		glyph('fingerprint', x + w / 2, y + 170, 150, C.accent, { alpha: 1, lw: 6 });
		box(x + 24, y + h - 185, w - 48, 120, { fill: C.accent, stroke: null, shadow: false, r: 30, alpha: pa });
		S.text('Sign in with', x + w / 2, y + h - 133, { size: 32, color: '#FFFFFF', align: 'center', alpha: pa, bg: C.accent });
		S.text('a passkey', x + w / 2, y + h - 91, { size: 32, color: '#FFFFFF', align: 'center', alpha: pa, bg: C.accent });
	}, { alpha: pa });
	S.text('Sign in with your', 1240, 270, { size: 36, color: C.ink2, alpha: ap(t, T('sign') - 0.15, 0.4) }); // label on its words, with "face"
	[['Face', 'face,'], ['Fingerprint', 'fingerprint'], ['Screen lock', 'screen']].forEach(([s, w], i) => {
		pill(s, 1240, 292 + i * 86, { size: 40, fill: C.surface, stroke: C.line, color: C.ink, alpha: ap(t, T(w) - 0.15, 0.4) });
	});
	const ia = ap(t, T('Inland') - 0.15);
	if (ia > 0.01) {
		box(1240, 565, 560, 140, { alpha: ia, fill: GREEN.bg, stroke: GREEN.bd });
		S.text('Inland Revenue’s myIR', 1275, 621, { size: 38, color: GREEN.fg, alpha: ia, bg: GREEN.bg });
		S.text('offers passkeys', 1275, 673, { size: 38, color: GREEN.fg, alpha: ia, bg: GREEN.bg });
	}
	// on from ~1 s: the passkey facts on screen (face / fingerprint / screen lock, myIR) are IRD F37; "use where offered" is UK NCSC F38
	source('Inland Revenue, myIR passkeys · UK NCSC, Passkeys · checked 10 Dec 2026', t, 1.0);
	dipIn(t, 0.3, 0);
	dipOut(t, 's09', 0.4, 120); // photo -> cream s10 (same "Step 4" eyebrow): soft dip
}

// ---------- s10: why passkeys resist phishing ----------
function s10(t) {
	const T = (p, n) => cue('s10', p, n);
	header('Step 4', 'Why passkeys resist phishing', t, 4);
	// the fake page is the anchor from frame 1, centred while it is alone; it slides left as "Resists phishing" comes in
	const a = ap(t, 0, 0.35);
	const sl = S.ease.inOut(S.seg(t, T('passkeys') - 0.7, T('passkeys') - 0.05));
	const fx = lerp(610, 120, sl);
	box(fx, 240, 700, 300, { alpha: a });
	S.text('Log in to continue', fx + 40, 320, { kind: 'display', size: 46, color: C.ink, alpha: a, bg: C.surface });
	box(fx + 40, 360, 620, 56, { fill: '#FAF8F3', stroke: '#CFC8BA', shadow: false, r: 10, alpha: a });
	S.text('Password', fx + 62, 399, { kind: 'bodyReg', size: 30, color: C.ink2, alpha: a, bg: '#FAF8F3' });
	box(fx + 40, 440, 220, 60, { fill: C.accent, stroke: null, shadow: false, r: 12, alpha: a });
	S.text('Log in', fx + 150, 480, { size: 32, color: '#FFFFFF', align: 'center', alpha: a, bg: C.accent });
	pill('Fake page', fx + 680, 260, { size: 32, align: 'right', fill: RED.bg, color: RED.fg, stroke: RED.bd, alpha: a });
	const ra = ap(t, T('passkeys') - 0.15);
	pill('Resists phishing', 900, 255, { size: 40, fill: GREEN.bg, color: GREEN.fg, stroke: GREEN.bd, alpha: ra });
	// arrives complete on "because" (no faint placeholder)
	const na = ap(t, T('because') - 0.15);
	if (na > 0.01) {
		glyph('arrow', 860, 445, 70, C.accent, { alpha: na });
		box(920, 352, 880, 188, { alpha: na, fill: C.accentSoft, stroke: C.accentLine });
		glyph('lock', 1000, 446, 80, C.accent, { bg: C.accentSoft });
		S.text('Nothing for a fake', 1070, 436, { size: 44, color: C.ink, alpha: na, bg: C.accentSoft });
		S.text('page to steal', 1070, 491, { size: 44, color: C.ink, alpha: na, bg: C.accentSoft });
	}
	const fb = ap(t, T('No passkey') - 0.15);
	if (fb > 0.01) {
		box(120, 570, 1680, 130, { alpha: fb, fill: '#FAF8F3' });
		S.text('No passkey yet?', 160, 650, { size: 44, color: C.ink, alpha: fb, bg: '#FAF8F3' });
		const g = ap(t, T('A password') - 0.15);
		S.text('Password manager + two-factor', 590, 650, { size: 44, color: GREEN.fg, alpha: g, bg: '#FAF8F3' });
	}
	source('UK NCSC · Passkeys: what you need to know · checked 10 Dec 2026', t, 0.6);
	dipIn(t, 0.35, 120);
	dipOut(t, 's10', 0.3, 0); // -> s11 (new eyebrow)
}

// ---------- s11: recovery answers ----------
function s11(t) {
	const T = (p, n) => cue('s11', p, n);
	header('One more gap', 'Make up your recovery answers', t, 4, { allDone: true });
	const a = ap(t, 0.1);
	box(120, 240, 1680, 180, { alpha: a });
	S.text('Security question', 170, 295, { size: 32, color: C.ink2, alpha: a, bg: C.surface });
	S.text('Name of your first school?', 170, 375, { kind: 'display', size: 56, color: C.ink, alpha: a, bg: C.surface });
	pill('Example', 1760, 260, { size: 30, align: 'right', fill: '#EDEAE3', color: C.ink2, alpha: a });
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

// ---------- s12: do this week ----------
function s12(t) {
	const T = (p, n) => cue('s12', p, n);
	header('Do this week', 'Three things to do this week', t, 4, { allDone: true });
	const items = [['Turn on two-factor for your email', 'This'], ['Give it a fresh passphrase', 'Give'], ['Set up a password manager', 'Then set']];
	items.forEach(([s, w], i) => {
		const a = ap(t, T(w) - 0.15, 0.5);
		const y = 240 + i * 140;
		box(120, y + (1 - a) * 12, 1180, 120, { alpha: a });
		const c = ctx(); c.save(); c.globalAlpha *= a; c.beginPath(); c.arc(195, y + 60 + (1 - a) * 12, 38, 0, 7); c.fillStyle = C.accent; c.fill(); c.restore();
		S.text(String(i + 1), 195, y + 62 + (1 - a) * 12, { kind: 'display', size: 48, color: '#FFFFFF', align: 'center', baseline: 'middle', alpha: a, bg: C.accent });
		S.text(s, 265, y + 77 + (1 - a) * 12, { size: 44, color: C.ink, alpha: a, bg: C.surface });
	});
	const n = ap(t, T('Next:') - 0.15, 0.5);
	if (n > 0.01) {
		box(1360, 240, 440, 370, { fill: C.accentSoft, stroke: C.accentLine, alpha: n });
		S.text('Next lesson', 1400, 308, { size: 34, color: C.accent, alpha: n, bg: C.accentSoft });
		S.text('Keep your', 1400, 390, { kind: 'display', size: 64, color: C.ink, alpha: n, bg: C.accentSoft });
		S.text('devices', 1400, 466, { kind: 'display', size: 64, color: C.ink, alpha: n, bg: C.accentSoft });
		S.text('current', 1400, 542, { kind: 'display', size: 64, color: C.ink, alpha: n, bg: C.accentSoft });
		glyph('device', 1726, 548, 90, C.accent, { alpha: n });
	}
	S.text('General information, not professional security advice.', 120, 698, { kind: 'bodyReg', size: 30, color: '#3D4651', alpha: ap(t, 1.0) });
	source('Own Your Online · Inland Revenue · UK NCSC · checked 10 Dec 2026', t, 1.0);
	logo(1800, 710, 170, ap(t, 0.6));
	dipIn(t, 0.3, 0);
}

const SCN = { s01, s02, s03, s04, s05, s06, s07, s08, s09, s10, s11, s12 };
export async function run(sid) {
	await setup();
	const base = new URL('..', import.meta.url).href;
	IMG.unlock = await loadImage(`${base}assets/img/phone-unlock.jpg`);
	window.SCENE = { duration: dur(sid) };
	window.renderAt = (t) => { S.begin(); SCN[sid](t); };
	window.__ready = true;
}
