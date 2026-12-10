// All scenes of "Lock your accounts" (cyber-safe-you-nz-lock-your-accounts). Motif: keys and locks.
// Each scenes/sNN.html calls run('sNN'). Cards enter on their spoken words (cue() reads the eleven_v4 alignment).
import { S, E, C, RED, GREEN, AMBER, setup, cue, dur, ap, header, source, footer, box, bubble, stamp, pill, glyph, door, photo, loadImage } from '../lib/cy.js';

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

// ---------- s01: email resets everything ----------
function s01(t) {
	const T = (p, n) => cue('s01', p, n);
	header('Protect yourself online · Lesson 2', null, t, 1);
	const tt = T('This lesson');
	const fade = 1 - S.ease.out(S.seg(t, tt - 0.3, tt + 0.3));
	const tiles = [['Social media', 120, 260], ['Shopping', 120, 520], ['Streaming', 1360, 260], ['Other accounts', 1360, 520]];
	const locked = S.ease.out(S.seg(t, T('lock') - 0.1, T('lock') + 0.5));
	if (fade > 0.01) {
		const c = ctx();
		// lines from email to tiles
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
			tile(lk ? 'Locked out' : lab, x, y, 440, 150, { alpha: a, fill: lk ? RED.bg : C.surface, stroke: lk ? RED.bd : C.line, color: lk ? RED.fg : C.ink, gcol: lk ? RED.solid : C.heading });
		});
		// reset emails fly from email to tiles
		const fp = S.seg(t, T('“forgot') - 0.2, T('“forgot') + 1.6);
		if (fp > 0 && fp < 1) tiles.forEach(([, x, y], i) => {
			const p = S.ease.inOut(S.clamp(fp * 1.3 - i * 0.1, 0, 1));
			const ex = lerp(960, x < 900 ? x + 380 : x + 60, p), ey = lerp(470, y + 75, p);
			c.save(); c.globalAlpha = fade * (1 - Math.abs(p - 0.5) * 1.6); glyph('mail', ex, ey, 50, C.accent, { alpha: 1 }); c.restore();
		});
		pill('“Forgot password?”', 960, 250, { size: 36, align: 'center', fill: AMBER.bg, color: AMBER.fg, stroke: AMBER.bd, alpha: ap(t, T('“forgot') - 0.1) * fade });
		source('Source: Own Your Online, Create good passwords', t, 0.8);
	}
	const ta = ap(t, tt, 0.7);
	if (ta > 0.01) {
		S.text('LESSON 2 OF 4', 960, 300, { size: 34, color: C.accent, align: 'center', alpha: ta });
		S.text('Lock your accounts', 960, 430 + (1 - ta) * 16, { kind: 'display', size: 110, color: C.ink, align: 'center', alpha: ta, tag: 'headline' });
		const steps = ['1  Unique', '2  Manager', '3  Two-factor', '4  Passkeys'];
		const c = ctx(); c.save(); c.font = S.font('body', 40); const ws = steps.map((s) => c.measureText(s).width + 52); c.restore();
		let x = 960 - (ws.reduce((a, b) => a + b, 0) + 3 * 24) / 2;
		steps.forEach((s, i) => { pill(s, x, 520, { size: 40, fill: C.accent, color: '#FFFFFF', alpha: ap(t, T('in four') - 0.3 + i * 0.08, 0.4) }); x += ws[i] + 24; });
	}
	footer();
}

// ---------- s02: leaked, reused ----------
function s02(t) {
	const T = (p, n) => cue('s02', p, n);
	header('How attackers get passwords', 'Leaked once, tried everywhere', t, 1);
	const la = ap(t, T('email addresses') - 0.2);
	box(120, 260, 780, 400, { alpha: la, fill: '#FAF8F3' });
	glyph('folder', 190, 320, 70, C.heading);
	S.text('Leaked in a data breach', 250, 335, { size: 44, color: C.ink, alpha: la, bg: '#FAF8F3' });
	['j•••@mail.com', 'm•••@mail.com', 'a•••@mail.com', 's•••@mail.com'].forEach((e, i) => {
		const a = ap(t, T('leaked') - 0.2 + i * 0.12, 0.4);
		S.text(e, 170, 410 + i * 56, { kind: 'bodyReg', size: 36, color: C.ink2, alpha: a, bg: '#FAF8F3' });
		S.text('••••••••', 560, 410 + i * 56, { kind: 'bodyReg', size: 36, color: C.ink2, alpha: a, bg: '#FAF8F3' });
	});
	pill('Illustrative', 880, 596, { size: 30, align: 'right', fill: '#EDEAE3', color: C.ink2, alpha: la });
	pill('Or bought in lists online', 120, 686, { size: 36, fill: AMBER.bg, color: AMBER.fg, stroke: AMBER.bd, alpha: ap(t, T('bought') - 0.15) });
	// one reused key opens every door
	const ka = ap(t, T('reused') - 0.15, 0.5);
	if (ka > 0.01) {
		box(980, 260, 820, 140, { alpha: ka, fill: RED.bg, stroke: RED.bd });
		glyph('key', 1060, 330, 90, RED.solid);
		S.text('One reused password', 1130, 345, { size: 44, color: RED.fg, alpha: ka, bg: RED.bg });
		['Email', 'Bank', 'Social', 'Shopping'].forEach((lab, i) => {
			const x = 1060 + i * 200;
			const op = S.ease.out(S.seg(t, T('open') - 0.1 + i * 0.35, T('open') + 0.5 + i * 0.35));
			door(x, 540, 120, 180, op * 0.7, { fill: op > 0.05 ? RED.solid : '#9AA6B2', alpha: ka });
			S.text(lab, x, 680, { size: 32, color: C.ink, align: 'center', alpha: ka });
		});
	}
	source('Source: Own Your Online, Create good passwords', t, 1.0);
	footer();
}

// ---------- s03: unique ----------
function s03(t) {
	const T = (p, n) => cue('s03', p, n);
	header('Step 1', 'Every account, its own password', t, 1);
	['Email', 'Bank', 'Social media', 'Shopping'].forEach((lab, i) => {
		const a = ap(t, T('every') - 0.2 + i * 0.15, 0.45);
		const x = 120 + i * 425;
		box(x, 260 + (1 - a) * 12, 395, 200, { alpha: a });
		glyph('key', x + 80, 330 + (1 - a) * 12, 80, KEYCOL[i]);
		S.text(lab, x + 40, 420 + (1 - a) * 12, { size: 40, color: C.ink, alpha: a });
	});
	const na = ap(t, T('Not') - 0.15, 0.5);
	if (na > 0.01) {
		box(120, 510, 1680, 220, { alpha: na, fill: RED.bg, stroke: RED.bd });
		S.text('Summer2025', 200, 640, { kind: 'display', size: 64, color: C.ink, alpha: na, bg: RED.bg });
		glyph('arrow', 640, 618, 80, RED.solid);
		S.text('Summer2026', 740, 640, { kind: 'display', size: 64, color: C.ink, alpha: na, bg: RED.bg });
		const st = S.ease.out(S.seg(t, T('end.') - 0.3, T('end.') + 0.3));
		const c = ctx(); c.save(); c.strokeStyle = RED.solid; c.lineWidth = 7; c.beginPath(); c.moveTo(730, 620); c.lineTo(730 + 400 * st, 620); c.stroke(); c.restore();
		pill('Not this', 1780, 580, { size: 40, align: 'right', fill: '#FFFFFF', color: RED.fg, stroke: RED.bd, alpha: ap(t, T('Not') + 0.3) });
	}
	source('Source: Own Your Online, Top tips for online security', t, 1.0);
	footer();
}

// ---------- s04: passphrase ----------
function s04(t) {
	const T = (p, n) => cue('s04', p, n);
	header('Step 1', 'Make it long', t, 1);
	const fa = ap(t, 0.2);
	box(120, 250, 1680, 150, { alpha: fa });
	S.text('Passphrase', 160, 300, { size: 30, color: C.ink2, alpha: fa, bg: C.surface });
	const words = ['harbour', 'tulip', 'gravel', 'kettle'];
	const c = ctx(); c.save(); c.font = S.font('body', 48); const ws = words.map((w) => c.measureText(w).width + 56); c.restore();
	let x = 160;
	words.forEach((w, i) => {
		const t0 = T('passphrase') - 0.1 + i * 0.3;
		const a = S.ease.out(S.seg(t, t0, t0 + 0.45));
		if (a > 0.01) pill(w, x, 315 - (1 - a) * 40, { size: 48, fill: C.accentSoft, color: C.accent, stroke: C.accentLine, alpha: a });
		x += ws[i] + 18;
	});
	pill('4 or more random words', 120, 420, { size: 38, fill: GREEN.bg, color: GREEN.fg, stroke: GREEN.bd, alpha: ap(t, T('four') - 0.15) });
	pill('Example only. Don’t use it.', 1780, 312, { size: 36, align: 'right', fill: AMBER.bg, color: AMBER.fg, stroke: AMBER.bd, alpha: ap(t, T('words.') + 0.1) });
	// compare
	const ea = ap(t, T('easier') - 0.15), ma = ap(t, T('mix') - 0.15);
	if (ea > 0.01) {
		box(1000, 500, 800, 160, { alpha: ea, fill: GREEN.bg, stroke: GREEN.bd });
		S.text('Passphrase', 1040, 565, { size: 44, color: GREEN.fg, alpha: ea, bg: GREEN.bg });
		S.text('easier to remember, and stronger', 1040, 625, { kind: 'bodyReg', size: 38, color: GREEN.fg, alpha: ea, bg: GREEN.bg });
	}
	if (ma > 0.01) {
		box(120, 500, 800, 160, { alpha: ma, fill: '#FAF8F3' });
		S.text('Ux7#q!2p', 160, 575, { kind: 'display', size: 56, color: C.ink2, alpha: ma, bg: '#FAF8F3' });
		S.text('mix of numbers, letters, symbols', 160, 630, { kind: 'bodyReg', size: 38, color: C.ink2, alpha: ma, bg: '#FAF8F3' });
	}
	const lo = ap(t, T('Leave') - 0.15);
	if (lo > 0.01) {
		S.text('Leave out:', 120, 724, { size: 40, color: C.ink, alpha: lo });
		let px = 360;
		[['names', 'names,'], ['birthdays', 'birthdays'], ['addresses', 'addresses.']].forEach(([s, w], i) => {
			const a = ap(t, T(w) - 0.15, 0.4);
			px += pill(s, px, 682, { size: 40, fill: RED.bg, color: RED.fg, stroke: RED.bd, alpha: a }) + 24;
		});
	}
	source('Source: Own Your Online, Create good passwords', t, 1.0);
	footer();
}

// ---------- s05: password manager ----------
function vault(x, y, w, h, a, glow = 0) {
	const c = ctx();
	box(x, y, w, h, { alpha: a, fill: C.dark, stroke: '#0F1720', r: 28 });
	c.save(); c.globalAlpha *= a;
	c.restore();
	glyph('lock', x + w / 2, y + h / 2 - 30, 200, glow > 0 ? '#7CC8F0' : '#C9D2DB', { alpha: a, bg: C.dark });
	S.text('Encrypted vault', x + w / 2, y + h - 50, { size: 36, color: '#FFFFFF', align: 'center', alpha: a, bg: C.dark });
}
function s05(t) {
	const T = (p, n) => cue('s05', p, n);
	header('Step 2', 'A password manager remembers them', t, 2);
	const tin = T('stores');
	vault(120, 250, 520, 490, ap(t, 0.1), t > tin + 1.2 ? 1 : 0);
	['Email', 'Bank', 'Social', 'Shopping'].forEach((lab, i) => {
		const x = 720 + i * 275;
		const a = ap(t, 0.3 + i * 0.1);
		box(x, 260, 250, 150, { alpha: a });
		S.text(lab, x + 125, 385, { size: 36, color: C.ink, align: 'center', alpha: a });
		const sv = ap(t, tin + 1.0 + i * 0.18, 0.4);
		if (sv > 0.01) { glyph('check', x + 70, 320, 44, GREEN.solid, { alpha: sv }); S.text('Saved', x + 100, 333, { size: 32, color: GREEN.fg, alpha: sv }); }
		// key flies from tile into the vault
		const p = S.ease.inOut(S.seg(t, tin - 0.2 + i * 0.18, tin + 0.9 + i * 0.18));
		const kx = lerp(x + 125, 380, p), ky = lerp(320, 470, p) - Math.sin(p * Math.PI) * 120;
		const c = ctx(); c.save(); c.globalAlpha = a * (p < 0.98 ? 1 : 0); glyph('key', kx, ky, 64, KEYCOL[i], { alpha: 1 }); c.restore();
	});
	const ma = ap(t, T('master') - 0.2, 0.5);
	if (ma > 0.01) {
		box(720, 450, 1080, 140, { alpha: ma, fill: C.accentSoft, stroke: C.accentLine });
		glyph('key', 800, 520, 80, C.accent);
		S.text('You remember one master passphrase', 870, 535, { size: 40, color: C.ink, alpha: ma, bg: C.accentSoft });
	}
	pill('Free and paid options', 720, 640, { size: 36, fill: '#EDEAE3', color: C.ink, alpha: ap(t, T('free') - 0.15) });
	pill('Pick one you’ll use', 1180, 640, { size: 36, fill: GREEN.bg, color: GREEN.fg, stroke: GREEN.bd, alpha: ap(t, T('Pick') - 0.15) });
	source('Sources: Own Your Online, password manager guides', t, 1.0);
	footer();
}

// ---------- s06: two-factor gates ----------
function s06(t) {
	const T = (p, n) => cue('s06', p, n);
	header('Step 3', 'Two-factor authentication', t, 3);
	const g1 = ap(t, T('turn') - 0.2), g2 = ap(t, T('authentication.') - 0.1);
	box(520, 250, 440, 300, { alpha: g1, fill: '#FAF8F3' });
	glyph('key', 740, 340, 100, C.heading);
	S.text('1. Password', 740, 480, { size: 40, color: C.ink, align: 'center', alpha: g1, bg: '#FAF8F3' });
	box(1180, 250, 560, 300, { alpha: g2, fill: C.accentSoft, stroke: C.accentLine });
	glyph('lock', 1460, 330, 90, C.accent, { bg: C.accentSoft });
	S.text('2. Your phone', 1460, 450, { size: 40, color: C.ink, align: 'center', alpha: g2, bg: C.accentSoft });
	S.text('or fingerprint', 1460, 500, { size: 40, color: C.ink, align: 'center', alpha: g2, bg: C.accentSoft });
	// an attacker with a stolen password walks through gate 1 and stops at gate 2
	const mv = S.ease.inOut(S.seg(t, T('stolen') - 0.2, T('alone') + 0.4));
	const st = S.ease.out(S.seg(t, T('less') - 0.4, T('less') + 0.2));
	const px = lerp(200, 1060, mv) + Math.sin(st * 9) * 6 * (1 - st);
	const pa = ap(t, T('stolen') - 0.4);
	if (pa > 0.01) {
		glyph('person', px, 650, 110, RED.solid, { alpha: pa }); glyph('key', px + 60, 690, 46, RED.solid, { alpha: pa });
		S.text('Stolen password', px + 100, 662, { size: 34, color: RED.fg, alpha: pa * (1 - st) });
		if (st > 0.05) glyph('cross', 1180, 600, 60, RED.solid, { alpha: st });
	}
	const ba = ap(t, T('less') - 0.1);
	pill('Much harder to get in', 1460, 620, { size: 38, align: 'center', fill: GREEN.bg, color: GREEN.fg, stroke: GREEN.bd, alpha: ba });
	source('Source: Own Your Online, two-factor authentication guide', t, 1.0);
	footer();
}

// ---------- s07: where first, which method ----------
function s07(t) {
	const T = (p, n) => cue('s07', p, n);
	header('Step 3', 'Start with email', t, 3);
	S.text('Most important first', 120, 300, { size: 36, color: C.ink2, alpha: ap(t, 0.3) });
	[['Email', 'email,', 'mail'], ['Banking', 'banking', 'bank'], ['Social media', 'social', 'group']].forEach(([s, w, g], i) => {
		const a = ap(t, T(w) - 0.15, 0.45), hi = i === 0;
		box(120, 330 + i * 130, 620, 110, { alpha: a, fill: hi ? C.accentSoft : C.surface, stroke: hi ? C.accentLine : C.line });
		glyph(g, 190, 385 + i * 130, 56, C.accent);
		S.text(s, 250, 400 + i * 130, { size: 44, color: C.ink, alpha: a, bg: hi ? C.accentSoft : C.surface });
	});
	const rows = [['Security key', 'security', GREEN, 'Recommended'], ['Authenticator app', 'authenticator', GREEN, 'Recommended'], ['Text or email code', 'text codes.', AMBER, 'Better than none'], ['No 2FA', 'Any', RED, 'Weakest']];
	S.text('Choose the strongest option', 820, 300, { size: 36, color: C.ink2, alpha: ap(t, T('choose') - 0.2) });
	rows.forEach(([s, w, col, lab], i) => {
		const a = ap(t, T(w) - 0.15, 0.45);
		const y = 330 + i * 100;
		box(820, y, 980, 86, { alpha: a, fill: col.bg, stroke: col.bd, r: 16 });
		S.text(s, 850, y + 56, { size: 40, color: C.ink, alpha: a, bg: col.bg });
		S.text(lab, 1770, y + 58, { size: 40, color: col.fg, align: 'right', alpha: a, bg: col.bg });
	});
	source('Source: Own Your Online, Set up 2FA (NCSC advice)', t, 1.0);
	footer();
}

// ---------- s08: unexpected code ----------
function s08(t) {
	const T = (p, n) => cue('s08', p, n);
	header('Step 3', 'A code you didn’t ask for', t, 3);
	const a = ap(t, 0.1, 0.5);
	box(120, 260, 900, 200, { alpha: a });
	glyph('sms', 200, 360, 80, C.accent);
	S.text('Your login code:', 280, 345, { size: 40, color: C.ink2, alpha: a, bg: C.surface });
	S.text('318 204', 280, 420, { kind: 'display', size: 64, color: C.ink, alpha: a, bg: C.surface });
	pill('Example', 1000, 280, { size: 30, align: 'right', fill: '#EDEAE3', color: C.ink2, alpha: a });
	pill('Didn’t ask for it?', 1080, 330, { size: 40, fill: AMBER.bg, color: AMBER.fg, stroke: AMBER.bd, alpha: ap(t, T('didn’t') - 0.15) });
	const g = ap(t, T('change') - 0.15, 0.5);
	if (g > 0.01) {
		box(120, 520, 1680, 170, { fill: GREEN.bg, stroke: GREEN.bd, alpha: g });
		glyph('key', 210, 605, 80, GREEN.solid);
		S.text('Change that password', 290, 625, { kind: 'display', size: 64, color: GREEN.fg, alpha: g, bg: GREEN.bg });
	}
	source('Source: Own Your Online, two-factor authentication guide', t, 0.5);
	footer();
}

// ---------- s09: passkeys ----------
function s09(t) {
	const T = (p, n) => cue('s09', p, n);
	header('Step 4', 'Passkeys', t, 4);
	photo(IMG.unlock, 120, 230, 620, 520, { scale: 1 + 0.03 * S.seg(t, 0, dur('s09')) });
	const pa = ap(t, T('passkeys') - 0.2);
	S.phone(820, 230, 360, 520, (c, x, y, w, h) => {
		// face outline
		c.save(); c.strokeStyle = C.accent; c.lineWidth = 6;
		c.beginPath(); c.arc(x + w / 2, y + 170, 64, 0, 7); c.stroke();
		c.beginPath(); c.arc(x + w / 2 - 22, y + 158, 5, 0, 7); c.arc(x + w / 2 + 22, y + 158, 5, 0, 7); c.fillStyle = C.accent; c.fill();
		c.beginPath(); c.arc(x + w / 2, y + 180, 26, 0.2 * Math.PI, 0.8 * Math.PI); c.stroke(); c.restore();
		box(x + 24, y + h - 190, w - 48, 120, { fill: C.accent, stroke: null, shadow: false, r: 30, alpha: pa });
		S.text('Sign in with', x + w / 2, y + h - 138, { size: 32, color: '#FFFFFF', align: 'center', alpha: pa, bg: C.accent });
		S.text('a passkey', x + w / 2, y + h - 96, { size: 32, color: '#FFFFFF', align: 'center', alpha: pa, bg: C.accent });
	}, { alpha: pa });
	[['Face', 'face,'], ['Fingerprint', 'fingerprint'], ['Screen lock', 'screen']].forEach(([s, w], i) => {
		pill(s, 1240, 260 + i * 100, { size: 40, fill: C.surface, stroke: C.line, color: C.ink, alpha: ap(t, T(w) - 0.15, 0.4) });
	});
	const ia = ap(t, T('Inland') - 0.15);
	if (ia > 0.01) {
		box(1240, 580, 560, 170, { alpha: ia, fill: GREEN.bg, stroke: GREEN.bd });
		S.text('Inland Revenue’s myIR', 1275, 650, { size: 38, color: GREEN.fg, alpha: ia, bg: GREEN.bg });
		S.text('offers passkeys', 1275, 705, { size: 38, color: GREEN.fg, alpha: ia, bg: GREEN.bg });
	}
	source('Source: Inland Revenue, myIR help', t, T('Inland'), 1240);
	footer();
}

// ---------- s10: why passkeys resist phishing ----------
function s10(t) {
	const T = (p, n) => cue('s10', p, n);
	header('Step 4', 'Why passkeys resist phishing', t, 4);
	const a = ap(t, 0.1);
	box(120, 250, 700, 300, { alpha: a });
	S.text('Log in to continue', 160, 330, { kind: 'display', size: 46, color: C.ink, alpha: a, bg: C.surface });
	box(160, 370, 620, 56, { fill: '#FAF8F3', stroke: '#CFC8BA', shadow: false, r: 10, alpha: a });
	box(160, 450, 220, 60, { fill: C.accent, stroke: null, shadow: false, r: 12, alpha: a });
	S.text('Log in', 270, 490, { size: 32, color: '#FFFFFF', align: 'center', alpha: a, bg: C.accent });
	pill('Fake page', 800, 270, { size: 32, align: 'right', fill: RED.bg, color: RED.fg, stroke: RED.bd, alpha: a });
	const ra = ap(t, T('resist') - 0.15);
	pill('Resists phishing', 900, 270, { size: 40, fill: GREEN.bg, color: GREEN.fg, stroke: GREEN.bd, alpha: ra });
	const na = ap(t, T('because') - 0.15);
	if (na > 0.01) {
		glyph('arrow', 860, 420, 70, C.accent);
		box(920, 360, 880, 190, { alpha: na, fill: C.accentSoft, stroke: C.accentLine });
		glyph('lock', 1000, 455, 80, C.accent, { bg: C.accentSoft });
		S.text('Nothing for a fake', 1070, 445, { size: 44, color: C.ink, alpha: na, bg: C.accentSoft });
		S.text('page to steal', 1070, 500, { size: 44, color: C.ink, alpha: na, bg: C.accentSoft });
	}
	const fb = ap(t, T('No passkey') - 0.15);
	if (fb > 0.01) {
		box(120, 600, 1680, 140, { alpha: fb, fill: '#FAF8F3' });
		S.text('No passkey yet?', 160, 685, { size: 44, color: C.ink, alpha: fb, bg: '#FAF8F3' });
		const g = ap(t, T('A password') - 0.15);
		S.text('Password manager + two-factor', 590, 685, { size: 44, color: GREEN.fg, alpha: g, bg: '#FAF8F3' });
	}
	source('Source: UK National Cyber Security Centre, Passkeys: what you need to know', t, 0.6);
	footer();
}

// ---------- s11: recovery answers ----------
function s11(t) {
	const T = (p, n) => cue('s11', p, n);
	header('One more gap', 'Make up your recovery answers', t, 4);
	const a = ap(t, 0.1);
	box(120, 260, 1680, 330, { alpha: a });
	S.text('Security question', 170, 320, { size: 32, color: C.ink2, alpha: a, bg: C.surface });
	S.text('Name of your first school?', 170, 395, { kind: 'display', size: 56, color: C.ink, alpha: a, bg: C.surface });
	box(170, 440, 1100, 100, { fill: '#FAF8F3', stroke: '#CFC8BA', shadow: false, r: 12, alpha: a });
	const ans = 'Purple Giraffe Academy';
	const n = Math.floor(ans.length * S.seg(t, T('Your first'), T('remember.')));
	S.text(ans.slice(0, n) + (n < ans.length && n > 0 && Math.floor(t * 3) % 2 ? '|' : ''), 200, 507, { size: 44, color: C.ink, alpha: a, bg: '#FAF8F3' });
	pill('Example', 1760, 280, { size: 30, align: 'right', fill: '#EDEAE3', color: C.ink2, alpha: a });
	pill('Memorable, untrue', 1330, 465, { size: 40, fill: GREEN.bg, color: GREEN.fg, stroke: GREEN.bd, alpha: ap(t, T('anything') - 0.1) });
	S.text('Store it in your password manager.', 120, 680, { kind: 'bodyReg', size: 40, color: C.ink2, alpha: ap(t, T('anything') - 0.1) });
	source('Source: Own Your Online, SIM swapping and top tips guides', t, 1.0);
	footer();
}

// ---------- s12: do this week ----------
function s12(t) {
	const T = (p, n) => cue('s12', p, n);
	header('Do this week', 'Three things to do this week', t, 4);
	const items = [['Turn on 2FA for your email', 'turn'], ['Give it a fresh passphrase', 'Give'], ['Set up a password manager', 'Then set']];
	items.forEach(([s, w], i) => {
		const a = ap(t, T(w) - 0.15, 0.5);
		const y = 250 + i * 150;
		box(120, y + (1 - a) * 12, 1180, 125, { alpha: a });
		const c = ctx(); c.save(); c.globalAlpha *= a; c.beginPath(); c.arc(195, y + 62 + (1 - a) * 12, 38, 0, 7); c.fillStyle = C.accent; c.fill(); c.restore();
		S.text(String(i + 1), 195, y + 64 + (1 - a) * 12, { kind: 'display', size: 48, color: '#FFFFFF', align: 'center', baseline: 'middle', alpha: a, bg: C.accent });
		S.text(s, 265, y + 80 + (1 - a) * 12, { size: 44, color: C.ink, alpha: a, bg: C.surface });
	});
	const n = ap(t, T('Next:') - 0.15, 0.5);
	if (n > 0.01) {
		box(1360, 250, 440, 420, { fill: C.accentSoft, stroke: C.accentLine, alpha: n });
		S.text('Next lesson', 1400, 330, { size: 34, color: C.accent, alpha: n, bg: C.accentSoft });
		S.text('Keep your', 1400, 420, { kind: 'display', size: 64, color: C.ink, alpha: n, bg: C.accentSoft });
		S.text('devices', 1400, 500, { kind: 'display', size: 64, color: C.ink, alpha: n, bg: C.accentSoft });
		S.text('current', 1400, 580, { kind: 'display', size: 64, color: C.ink, alpha: n, bg: C.accentSoft });
	}
	S.text('General information, not professional security advice.', 120, 735, { kind: 'bodyReg', size: 30, color: '#4F5B69', alpha: ap(t, 1.0) });
	source('Sources: NCSC; Own Your Online', t, 1.0);
	footer();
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
