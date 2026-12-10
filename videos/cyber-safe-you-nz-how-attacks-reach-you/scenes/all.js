// All scenes of "How attacks actually reach you" (cyber-safe-you-nz-how-attacks-reach-you).
// Each scenes/sNN.html calls run('sNN'). Every card/label enters on its spoken word (cue() reads the eleven_v4 alignment).
import { S, E, C, RED, GREEN, AMBER, setup, cue, dur, ap, header, source, footer, box, bubble, stamp, pill, glyph, door, photo, loadImage } from '../lib/cy.js';

let IMG = {};
const ctx = () => S.getCtx();
const lerp = S.lerp;

// ---------- s01: hook, two phones ----------
function s01(t) {
	const T = (p, n) => cue('s01', p, n);
	header('Protect yourself online · Lesson 1', null, t, 1);
	photo(IMG.kitchen, 120, 150, 600, 600, { scale: 1 + 0.04 * S.seg(t, 0, dur('s01')) });
	// phone A: text message
	const aA = ap(t, 0.2, 0.6);
	S.phone(790, 140 + (1 - aA) * 20, 440, 640, (c, x, y, w, h) => {
		S.text('Unknown number', x + w / 2, y + 90, { size: 30, color: C.ink2, align: 'center', bg: C.surface2 });
		const b = ap(t, T('text') - 0.1, 0.5);
		bubble('Hi Mum, I dropped my phone. This is my new number.', x + 24, y + 130 + (1 - b) * 14, w - 50, { size: 34, alpha: b });
		pill('Example', x + w / 2, y + h - 70, { size: 30, align: 'center', fill: '#EDEAE3', color: C.ink2, alpha: b });
	}, { alpha: aA });
	// phone B: incoming call
	const aB = ap(t, T('A call') - 0.15, 0.6);
	if (aB > 0.01) S.phone(1300, 140 + (1 - aB) * 20, 440, 640, (c, x, y, w, h) => {
		c.fillStyle = C.dark; c.fillRect(x, y, w, h);
		S.text('Incoming call', x + w / 2, y + 100, { size: 30, color: '#D7DEE6', align: 'center', bg: C.dark });
		S.text('Police National', x + w / 2, y + 170, { size: 40, color: '#FFFFFF', align: 'center', bg: C.dark });
		S.text('Headquarters', x + w / 2, y + 220, { size: 40, color: '#FFFFFF', align: 'center', bg: C.dark });
		S.text('04 474 9499', x + w / 2, y + 290, { size: 44, color: '#FFFFFF', align: 'center', bg: C.dark });
		const tg = ap(t, T('real Police') - 0.1, 0.5);
		S.text('Real Police number,', x + w / 2, y + 360, { size: 34, color: '#F6C97A', align: 'center', bg: C.dark, alpha: tg });
		S.text('faked by scammers', x + w / 2, y + 404, { size: 34, color: '#F6C97A', align: 'center', bg: C.dark, alpha: tg });
		// accept / decline buttons
		const btn = 1 - ap(t, T('Both') + 0.1, 0.3);
		c.save(); c.globalAlpha *= aB * btn;
		c.beginPath(); c.arc(x + w * 0.27, y + h - 110, 44, 0, 7); c.fillStyle = '#C0392B'; c.fill();
		c.beginPath(); c.arc(x + w * 0.73, y + h - 110, 44, 0, 7); c.fillStyle = '#2F8F4E'; c.fill();
		c.restore();
		glyph('call', x + w * 0.27, y + h - 110, 46, '#FFFFFF', { alpha: btn });
		glyph('call', x + w * 0.73, y + h - 110, 46, '#FFFFFF', { alpha: btn });
	}, { alpha: aB });
	// stamps + alert dates when "Both are scams"
	const sA = ap(t, T('Both') - 0.1, 0.35), sB = ap(t, T('Both') + 0.25, 0.35);
	if (sA > 0.01) {
		stamp('Scam text', 1010, 560, { alpha: sA, scale: 1.25 - 0.25 * sA, size: 44 });
		pill('NCSC alert · Aug 2023', 1010, 615, { size: 30, align: 'center', fill: RED.bg, color: RED.fg, alpha: ap(t, T('NCSC') - 0.1) });
	}
	if (sB > 0.01) {
		stamp('Scam call', 1520, 625, { alpha: sB, scale: 1.25 - 0.25 * sB, size: 44, rot: 0.1 });
		pill('NCSC alert · Jul 2026', 1520, 690, { size: 30, align: 'center', fill: RED.bg, color: RED.fg, alpha: ap(t, T('NCSC') + 0.1) });
	}
	source('Sources: NCSC alerts, 8 Aug 2023 and 17 Jul 2026', t, T('Both'));
	footer();
}

// ---------- s02: they ask you to open the door; title ----------
function s02(t) {
	const T = (p, n) => cue('s02', p, n);
	header('Protect yourself online · Lesson 1', null, t, 1);
	const tTitle = T('This is');
	const open = S.ease.inOut(S.seg(t, T('open') - 0.1, T('open') + 0.9));
	// door on the left, light spills out when it opens
	const c = ctx();
	c.save(); c.globalAlpha = 0.5 * open;
	const g = c.createRadialGradient(470, 470, 40, 470, 470, 420); g.addColorStop(0, '#FFE9B0'); g.addColorStop(1, 'rgba(244,241,234,0)');
	c.fillStyle = g; c.fillRect(100, 150, 760, 640); c.restore();
	door(470, 455, 300, 520, open * 0.75);
	// headline lines (left-aligned, right column), then the title block replaces them
	const out = 1 - S.ease.out(S.seg(t, tTitle - 0.2, tTitle + 0.3));
	const h1 = ap(t, T('Scams') - 0.1, 0.6), h2 = ap(t, T('They ask') - 0.1, 0.6);
	S.text('They don’t break in.', 760, 380 + (1 - h1) * 16, { kind: 'display', size: 84, color: C.ink, alpha: h1 * out, tag: 'headline' });
	S.text('They ask you to', 760, 500 + (1 - h2) * 16, { kind: 'display', size: 84, color: C.accent, alpha: h2 * out, tag: 'headline' });
	S.text('open the door.', 760, 600 + (1 - h2) * 16, { kind: 'display', size: 84, color: C.accent, alpha: h2 * out, tag: 'headline' });
	const tb = ap(t, tTitle, 0.7);
	if (tb > 0.01) {
		S.text('PROTECT YOURSELF ONLINE', 760, 330 + (1 - tb) * 16, { size: 34, color: C.accent, alpha: tb });
		S.text('How attacks', 760, 450 + (1 - tb) * 16, { kind: 'display', size: 96, color: C.ink, alpha: tb, tag: 'headline' });
		S.text('actually reach you', 760, 560 + (1 - tb) * 16, { kind: 'display', size: 96, color: C.ink, alpha: tb, tag: 'headline' });
		pill('Lesson 1 of 4', 760, 620, { size: 32, alpha: ap(t, tTitle + 0.4) });
	}
	footer();
}

// ---------- s03: the numbers ----------
function s03(t) {
	const T = (p, n) => cue('s03', p, n);
	header('What New Zealand’s reports show', 'July to September 2026', t, 1);
	// counter
	const cp = S.ease.out(S.seg(t, T('the NCSC') - 0.2, T('1,694') + 0.9));
	const n = Math.round(1694 * cp);
	const ca = ap(t, T('the NCSC') - 0.4);
	S.text(n.toLocaleString('en-NZ'), 120, 470, { kind: 'display', size: 190, color: C.accent, alpha: ca, tag: 'big' });
	S.text('incident reports', 126, 565, { size: 44, color: C.ink, alpha: ca });
	S.text('to the NCSC', 126, 618, { size: 44, color: C.ink, alpha: ca });
	pill('Busiest quarter in two years', 120, 660, { size: 34, alpha: ap(t, T('its busiest') - 0.1) });
	// bar: 511 of 1,694
	const X = 960, BW = 840;
	const ba = ap(t, T('Phishing') - 0.6, 0.5);
	box(X, 250, BW, 84, { fill: '#E9E5DC', stroke: null, shadow: false, r: 14, alpha: ba });
	const grow = S.ease.out(S.seg(t, T('Phishing') - 0.1, T('Phishing') + 1.0));
	box(X, 250, BW * (511 / 1694) * grow, 84, { fill: C.accent, stroke: null, shadow: false, r: 14, alpha: ba });
	S.text('All 1,694 reports', X + BW - 20, 304, { size: 30, color: C.ink2, align: 'right', bg: '#E9E5DC', alpha: ba });
	const pa = ap(t, T('Phishing') - 0.1);
	S.text('Phishing: 511', X, 400, { size: 48, color: C.ink, alpha: pa });
	S.text('most reported category', X, 450, { kind: 'bodyReg', size: 38, color: C.ink2, alpha: pa });
	pill('Second: scams and fraud', X, 480, { size: 34, fill: '#EDEAE3', color: C.ink, alpha: ap(t, T('then scams') - 0.1) });
	// losses card
	const la = ap(t, T('Direct') - 0.2);
	box(X, 570, BW, 190, { alpha: la });
	S.text('$5.9 million', X + 36, 655, { kind: 'display', size: 80, color: C.ink, alpha: la, bg: C.surface });
	S.text('direct losses reported, all incident types', X + 36, 730, { kind: 'bodyReg', size: 36, color: C.ink2, alpha: la * ap(t, T('losses reported,') - 0.1), bg: C.surface });
	source('Source: NCSC, Cyber Security Insights Q3 2026 (released 25 Nov 2026)', t, 0.8);
	footer();
}

// ---------- s04: five doors ----------
const DOORS = [['Texts', 'sms', 'texts,'], ['Emails', 'mail', 'emails,'], ['Calls', 'call', 'phone calls,'], ['Chat apps', 'group', 'messaging'], ['Web pages', 'web', 'web pages.']];
function s04(t) {
	const T = (p, n) => cue('s04', p, n);
	header('Chapter 2', 'Five everyday doors', t, 2);
	DOORS.forEach(([label, g, word], i) => {
		const x = 120 + i * 345, w = 300;
		const on = S.ease.out(S.seg(t, T(word) - 0.15, T(word) + 0.45));
		const enter = ap(t, 0.1 + i * 0.08, 0.5);
		box(x, 260 + (1 - enter) * 14, w, 470, { alpha: enter, stroke: on > 0.5 ? C.accentLine : C.line, lw: on > 0.5 ? 3 : 2 });
		door(x + w / 2, 420 + (1 - enter) * 14, 150, 230, on * 0.7, { fill: on > 0.02 ? C.accent : '#9AA6B2', alpha: enter });
		glyph(g, x + w / 2, 600, 64, on > 0.02 ? C.accent : '#7A8794');
		S.text(label, x + w / 2, 690, { size: 40, color: C.ink, align: 'center', alpha: enter * on });
	});
	source('Sources: Own Your Online; NCSC alerts', t, 1.0);
	footer();
}

// phone with a fake login page
function loginPage(x, y, w, h, a, o = {}) {
	box(x, y, w, h, { alpha: a });
	const c = ctx();
	c.save(); c.globalAlpha *= a; S.rrect(x, y, w, 64, 22); c.fillStyle = '#ECE8E0'; c.fill(); c.fillRect(x, y + 40, w, 24); c.restore();
	for (let i = 0; i < 3; i++) { c.save(); c.globalAlpha *= a; c.beginPath(); c.arc(x + 34 + i * 26, y + 32, 8, 0, 7); c.fillStyle = '#C9C3B6'; c.fill(); c.restore(); }
	box(x + 120, y + 14, w - 160, 36, { fill: '#FFFFFF', stroke: '#DDD7CA', shadow: false, r: 18, alpha: a });
	S.text(o.title || 'Log in to continue', x + 50, y + 150, { kind: 'display', size: 50, color: C.ink, alpha: a, bg: C.surface });
	['Email', 'Password'].forEach((lab, i) => {
		S.text(lab, x + 50, y + 225 + i * 120, { size: 32, color: C.ink2, alpha: a, bg: C.surface });
		box(x + 50, y + 245 + i * 120, w - 100, 58, { fill: '#FAF8F3', stroke: '#CFC8BA', shadow: false, r: 10, alpha: a });
	});
	box(x + 50, y + 480, 220, 64, { fill: C.accent, stroke: null, shadow: false, r: 12, alpha: a });
	S.text('Log in', x + 160, y + 522, { size: 32, color: '#FFFFFF', align: 'center', alpha: a, bg: C.accent });
}

// ---------- s05: texts and emails ----------
function s05(t) {
	const T = (p, n) => cue('s05', p, n);
	header('Doors 1 and 2 · Texts and emails', 'The message wants a click', t, 2);
	S.phone(170, 245, 430, 505, (c, x, y, w, h) => {
		const msgs = [['Your parcel is waiting', 'parcel'], ['Unpaid toll: pay today', 'toll'], ['Action required on your account', 'action.']];
		let yy = y + 50;
		msgs.forEach(([m, word]) => {
			const a = ap(t, T(word) - 0.2, 0.45);
			const hh = bubble(m, x + 22, yy + (1 - a) * 12, w - 60, { size: 34, alpha: a, fill: '#E3EEF6', pad: 20 });
			yy += hh + 12;
		});
	}, { alpha: ap(t, 0.1) });
	pill('Examples', 385, 200, { size: 30, align: 'center', fill: '#EDEAE3', color: C.ink2, alpha: ap(t, T('parcel') - 0.2) });
	// arrow + fake login page
	const la = ap(t, T('link') - 0.15, 0.6);
	if (la > 0.01) {
		glyph('arrow', 700, 500, 110, C.accent, { alpha: la });
		loginPage(800 + (1 - la) * 30, 230, 1000, 560, la);
		pill('Fake login page', 1780, 250, { size: 32, align: 'right', fill: RED.bg, color: RED.fg, stroke: RED.bd, alpha: ap(t, T('asks') - 0.1) });
	}
	source('Sources: Own Your Online scam guides', t, 1.0);
	footer();
}

// ---------- s06: calls ----------
function s06(t) {
	const T = (p, n) => cue('s06', p, n);
	header('Door 3 · Phone calls', 'The caller borrows a name you trust', t, 2);
	const names = [['Tech company', 'tech'], ['Phone provider', 'phone provider,'], ['Police', 'Police,'], ['NCSC', 'NCSC.']];
	let cur = 'Unknown caller';
	names.forEach(([n, w]) => { if (t >= T(w) - 0.1) cur = n; });
	S.phone(200, 240, 420, 505, (c, x, y, w, h) => {
		c.fillStyle = C.dark; c.fillRect(x, y, w, h);
		S.text('Incoming call', x + w / 2, y + 100, { size: 30, color: '#D7DEE6', align: 'center', bg: C.dark });
		S.text(cur, x + w / 2, y + 200, { size: 44, color: '#FFFFFF', align: 'center', bg: C.dark });
		c.save(); c.beginPath(); c.arc(x + w * 0.27, y + h - 100, 42, 0, 7); c.fillStyle = '#C0392B'; c.fill();
		c.beginPath(); c.arc(x + w * 0.73, y + h - 100, 42, 0, 7); c.fillStyle = '#2F8F4E'; c.fill(); c.restore();
		glyph('call', x + w * 0.27, y + h - 100, 44, '#FFFFFF'); glyph('call', x + w * 0.73, y + h - 100, 44, '#FFFFFF');
	}, { alpha: ap(t, 0.1) });
	S.text('Claims to be:', 760, 300, { size: 36, color: C.ink2, alpha: ap(t, T('claims') - 0.1) });
	names.forEach(([n, w], i) => {
		const a = ap(t, T(w) - 0.15, 0.45);
		pill(n, 760 + (i % 2) * 420, 330 + Math.floor(i / 2) * 90, { size: 38, fill: C.surface, stroke: C.line, color: C.ink, alpha: a });
	});
	const ra = ap(t, T('remote') - 0.3, 0.55);
	if (ra > 0.01) {
		box(760, 540 + (1 - ra) * 14, 1040, 200, { alpha: ra, fill: RED.bg, stroke: RED.bd });
		glyph('remote', 860, 640 + (1 - ra) * 14, 100, RED.solid);
		S.text('“Let me connect to your computer”', 950, 625 + (1 - ra) * 14, { size: 40, color: C.ink, alpha: ra, bg: RED.bg });
		S.text('Remote access request', 950, 690 + (1 - ra) * 14, { size: 36, color: RED.fg, alpha: ra, bg: RED.bg });
	}
	source('Sources: Own Your Online; NCSC alerts, Jul 2026', t, 1.0);
	footer();
}

// ---------- s07: chat groups ----------
function toggle(x, y, on, a) {
	const c = ctx();
	c.save(); c.globalAlpha *= a;
	S.rrect(x, y, 120, 64, 32); c.fillStyle = on > 0.5 ? C.accent : '#B9B3A6'; c.fill();
	c.beginPath(); c.arc(x + 32 + on * 56, y + 32, 26, 0, 7); c.fillStyle = '#FFFFFF'; c.fill();
	c.restore();
}
function s07(t) {
	const T = (p, n) => cue('s07', p, n);
	header('Door 4 · Messaging apps', 'Busy groups, fake investors', t, 2);
	S.phone(140, 230, 500, 520, (c, x, y, w, h) => {
		c.fillStyle = '#E7EEF3'; c.fillRect(x, y, w, 120);
		S.text('Investment tips', x + 30, y + 72, { size: 36, color: C.ink, bg: '#E7EEF3' });
		S.text('Group chat', x + 30, y + 108, { size: 28, color: C.ink2, bg: '#E7EEF3' });
		// member dots
		const ma = ap(t, T('busy-looking') - 0.1, 0.8);
		for (let i = 0; i < 18; i++) {
			const px = x + 40 + (i % 9) * 46, py = y + 160 + Math.floor(i / 9) * 46;
			c.save(); c.globalAlpha *= ma * S.clamp((t - T('busy-looking') + 0.2) * 6 - i * 0.12 * 6 / 6, 0, 1);
			c.beginPath(); c.arc(px, py, 17, 0, 7); c.fillStyle = i % 5 === 0 ? C.accent : '#9AA6B2'; c.fill(); c.restore();
		}
		const b1 = ap(t, T('push') - 0.15, 0.45), b2 = ap(t, T('ask you') - 0.15, 0.45);
		bubble('Install our trading app', x + 22, y + 240 + (1 - b1) * 10, w - 50, { size: 34, alpha: b1, fill: '#FFFFFF' });
		bubble('Turn on ‘Install unknown apps’ first', x + 22, y + 330 + (1 - b2) * 10, w - 50, { size: 34, alpha: b2, fill: '#FFFFFF' });
	}, { alpha: ap(t, 0.1) });
	pill('Mostly bots', 670, 400, { size: 32, fill: AMBER.bg, color: AMBER.fg, stroke: AMBER.bd, alpha: ap(t, T('investment') - 0.1) });
	pill('Examples', 670, 310, { size: 30, fill: '#EDEAE3', color: C.ink2, alpha: ap(t, T('push') - 0.15) });
	// settings card
	const sa = ap(t, T('change a setting') - 0.4, 0.5);
	if (sa > 0.01) {
		box(960, 300, 840, 200, { alpha: sa });
		S.text('Settings', 1000, 360, { size: 30, color: C.ink2, alpha: sa, bg: C.surface });
		S.text('Install unknown apps', 1000, 445, { size: 44, color: C.ink, alpha: sa, bg: C.surface });
		// a nudge that never flips it
		const nudge = Math.sin(S.clamp((t - T('change a setting')) / 1.2, 0, 1) * Math.PI) * 0.18;
		toggle(1640, 395, nudge, sa);
		S.text('Off', 1610, 440, { size: 36, color: C.ink2, align: 'right', alpha: sa, bg: C.surface });
	}
	const ga = ap(t, T('install.') - 0.1, 0.5);
	if (ga > 0.01) {
		box(960, 540, 840, 170, { fill: GREEN.bg, stroke: GREEN.bd, alpha: ga });
		glyph('check', 1030, 625, 70, GREEN.solid);
		S.text('Off by default.', 1090, 610, { size: 44, color: GREEN.fg, alpha: ga, bg: GREEN.bg });
		S.text('Leave it off.', 1090, 668, { size: 44, color: GREEN.fg, alpha: ga, bg: GREEN.bg });
	}
	source('Source: NCSC alert, 18 Aug 2025', t, 1.0);
	footer();
}

// ---------- s08: fake verify page ----------
function s08(t) {
	const T = (p, n) => cue('s08', p, n);
	header('Door 5 · Web pages', 'A fake “verify you are human” check', t, 2);
	const wa = ap(t, 0.1, 0.5);
	box(120, 250, 1180, 500, { alpha: wa });
	const c = ctx();
	c.save(); c.globalAlpha *= wa; S.rrect(120, 250, 1180, 70, 22); c.fillStyle = '#ECE8E0'; c.fill(); c.fillRect(120, 290, 1180, 30); c.restore();
	for (let i = 0; i < 3; i++) { c.save(); c.globalAlpha *= wa; c.beginPath(); c.arc(156 + i * 28, 285, 9, 0, 7); c.fillStyle = '#C9C3B6'; c.fill(); c.restore(); }
	box(260, 266, 900, 38, { fill: '#FFFFFF', stroke: '#DDD7CA', shadow: false, r: 19, alpha: wa });
	// stage 1: checkbox card; stage 2: instruction panel
	const sw = S.ease.inOut(S.seg(t, T('copy') - 0.4, T('copy') + 0.2));
	const ca = ap(t, T('“verify') - 0.3, 0.5) * (1 - sw);
	if (ca > 0.01) {
		box(330, 420, 760, 170, { alpha: ca, fill: '#FAF8F3', stroke: '#CFC8BA' });
		box(380, 470, 70, 70, { alpha: ca, fill: '#FFFFFF', stroke: '#8C95A0', shadow: false, r: 8, lw: 3 });
		S.text('Verify you are human', 490, 520, { size: 44, color: C.ink, alpha: ca, bg: '#FAF8F3' });
	}
	if (sw > 0.01) {
		box(330, 380, 760, 300, { alpha: sw, fill: '#FAF8F3', stroke: '#CFC8BA' });
		S.text('Copy this command and run it', 370, 450, { size: 40, color: C.ink, alpha: sw, bg: '#FAF8F3' });
		for (let i = 0; i < 2; i++) box(370, 490 + i * 60, i ? 420 : 640, 34, { fill: '#D9D4CA', stroke: null, shadow: false, r: 8, alpha: sw });
		S.text('Command hidden for this lesson', 370, 650, { kind: 'bodyReg', size: 34, color: C.ink2, alpha: sw, bg: '#FAF8F3' });
	}
	const fa = ap(t, T('check that') - 0.1, 0.35);
	if (fa > 0.01) stamp('Fake check', 1040, 360, { alpha: fa, scale: 1.2 - 0.2 * fa, size: 44, rot: 0.08 });
	const ma = ap(t, T('warns') - 0.2, 0.5);
	if (ma > 0.01) {
		glyph('arrow', 1350, 500, 90, RED.solid, { alpha: ma });
		box(1420, 400, 380, 200, { fill: RED.bg, stroke: RED.bd, alpha: ma });
		S.text('Leads to', 1450, 470, { size: 44, color: RED.fg, alpha: ma, bg: RED.bg });
		S.text('malware', 1450, 530, { size: 44, color: RED.fg, alpha: ma, bg: RED.bg });
	}
	source('Source: NCSC alert, 2 Sep 2026', t, 1.0);
	footer();
}

// ---------- s09: same tells ----------
function s09(t) {
	const T = (p, n) => cue('s09', p, n);
	header('Chapter 3', 'Different doors, same tells', t, 3);
	// five small doors merge into one message card
	const m = S.ease.inOut(S.seg(t, T('same') - 0.2, T('same') + 0.9));
	DOORS.forEach(([label, g], i) => {
		const x0 = 420 + i * 270, x1 = 960;
		const x = lerp(x0, x1, m), a = ap(t, 0.1 + i * 0.06) * (1 - m);
		if (a > 0.01) { box(x - 80, 290, 160, 160, { alpha: a }); glyph(g, x, 370, 80, C.accent); }
	});
	const ma = S.ease.out(S.seg(t, T('same') + 0.4, T('same') + 1.1));
	if (ma > 0.01) {
		box(460, 260, 1000, 220, { alpha: ma });
		pill('Example', 500, 290, { size: 30, fill: '#EDEAE3', color: C.ink2, alpha: ma });
		S.text('Action required: confirm your details', 500, 410, { size: 44, color: C.ink, alpha: ma, bg: C.surface });
	}
	const chips = [['Click', 'click,'], ['Log in', 'log in,'], ['Pay', 'pay,'], ['Install', 'install'], ['Change a setting', 'change']];
	const c = ctx(); c.save(); c.font = S.font('body', 40);
	const ws = chips.map(([s]) => c.measureText(s).width + 52); c.restore();
	const total = ws.reduce((a, b) => a + b, 0) + 24 * (chips.length - 1);
	let x = 960 - total / 2;
	chips.forEach(([s, w], i) => {
		const a = ap(t, T(w) - 0.15, 0.4);
		pill(s, x, 530 + (1 - a) * 12, { size: 40, fill: C.accent, color: '#FFFFFF', alpha: a });
		x += ws[i] + 24;
	});
	const ua = ap(t, T('often,') - 0.15, 0.45);
	if (ua > 0.01) {
		box(660, 650, 600, 100, { fill: AMBER.bg, stroke: AMBER.bd, alpha: ua, r: 50 });
		glyph('clock', 730, 700, 56, AMBER.solid);
		S.text('Often: do it now', 790, 715, { size: 44, color: AMBER.fg, alpha: ua, bg: AMBER.bg });
	}
	source('Source: Own Your Online', t, 1.0);
	footer();
}

// ---------- s10: breach details ----------
function s10(t) {
	const T = (p, n) => cue('s10', p, n);
	header('Chapter 3', 'It may know your name', t, 3);
	const ma = ap(t, 0.1, 0.5);
	box(760, 260, 1040, 220, { alpha: ma });
	pill('Example', 800, 285, { size: 30, fill: '#EDEAE3', color: C.ink2, alpha: ma });
	const hi = ap(t, T('name.') - 0.1, 0.4);
	const c = ctx();
	c.save(); c.font = S.font('body', 48); const wHi = c.measureText('Hi ').width, wJo = c.measureText('Jo').width; c.restore();
	box(800 + wHi - 2, 368, wJo + 10, 64, { fill: AMBER.bg, stroke: AMBER.bd, shadow: false, r: 10, alpha: hi });
	S.text('Hi', 800, 415, { size: 48, color: C.ink, alpha: ma, bg: C.surface });
	S.text('Jo', 800 + wHi, 415, { size: 48, color: AMBER.fg, alpha: ma, bg: hi > 0.5 ? AMBER.bg : C.surface });
	S.text(', your account is on hold.', 800 + wHi + wJo, 415, { size: 48, color: C.ink, alpha: ma, bg: C.surface });
	// breach folder
	const fa = ap(t, T('Details') - 0.2, 0.5);
	if (fa > 0.01) {
		box(120, 260, 560, 380, { alpha: fa, fill: '#FAF8F3' });
		glyph('folder', 200, 340, 90, C.heading);
		S.text('Old data breach', 270, 355, { size: 44, color: C.ink, alpha: fa, bg: '#FAF8F3' });
		['name', 'email', 'phone'].forEach((s, i) => {
			const a = ap(t, T('Details') + 0.2 + i * 0.25, 0.4);
			pill(s, 170, 420 + i * 70, { size: 34, fill: '#EDEAE3', color: C.ink, alpha: a });
		});
		const ar = S.ease.out(S.seg(t, T('make') - 0.2, T('make') + 0.5));
		c.save(); c.globalAlpha = ar; c.strokeStyle = C.accent; c.lineWidth = 6; c.setLineDash([14, 12]);
		const jx = 800 + wHi + wJo / 2; c.beginPath(); c.moveTo(330, 500); c.lineTo(lerp(330, jx, ar), lerp(500, 445, ar)); c.stroke(); c.restore();
		if (ar > 0.95) glyph('arrow', jx - 4, 452, 36, C.accent, { alpha: 1 });
	}
	const ra = ap(t, T('feel') - 0.3, 0.5);
	S.text('Breach details make scams feel real', 760, 600, { kind: 'display', size: 56, color: C.accent, alpha: ra, maxW: 1060 });
	source('Sources: Own Your Online; NCSC alert, 17 Jul 2026', t, T('Details'));
	footer();
}

// ---------- s11: stop, check another way ----------
function s11(t) {
	const T = (p, n) => cue('s11', p, n);
	header('Chapter 4', 'Stop. Check another way.', t, 4);
	photo(IMG.call, 1240, 230, 560, 520, { scale: 1 + 0.03 * S.seg(t, 0, dur('s11')) });
	const ma = ap(t, 0.1, 0.5);
	box(120, 250, 1060, 230, { alpha: ma });
	pill('Example', 160, 275, { size: 30, fill: '#EDEAE3', color: C.ink2, alpha: ma });
	S.text('Tap this link', 160, 390, { size: 40, color: C.accent, alpha: ma, bg: C.surface });
	S.text('Or call us on 0800 ••• •••', 160, 450, { size: 40, color: C.accent, alpha: ma, bg: C.surface });
	const x1 = S.ease.out(S.seg(t, T('Don’t') - 0.1, T('Don’t') + 0.5));
	const x2 = S.ease.out(S.seg(t, T('number in') - 0.1, T('number in') + 0.5));
	const c = ctx();
	c.save(); c.strokeStyle = RED.solid; c.lineWidth = 7; c.lineCap = 'round';
	c.font = S.font('body', 40); const w1 = c.measureText('Tap this link').width + 20, w2 = c.measureText('Or call us on 0800 ••• •••').width + 20;
	if (x1 > 0) { c.beginPath(); c.moveTo(150, 378); c.lineTo(150 + w1 * x1, 378); c.stroke(); }
	if (x2 > 0) { c.beginPath(); c.moveTo(150, 438); c.lineTo(150 + w2 * x2, 438); c.stroke(); }
	c.restore();
	if (x2 > 0.9) pill('Don’t use these', 780, 380, { size: 34, fill: RED.bg, color: RED.fg, stroke: RED.bd, alpha: ap(t, T('number in') + 0.3) });
	[['bank', 'Your bank’s app', 'Open'], ['call', 'Their usual number', 'call family']].forEach(([g, s, w], i) => {
		const a = ap(t, T(w) - 0.15, 0.5);
		const x = 120 + i * 545;
		box(x, 530 + (1 - a) * 12, 515, 200, { fill: GREEN.bg, stroke: GREEN.bd, alpha: a });
		glyph(g, x + 80, 630 + (1 - a) * 12, 80, GREEN.solid);
		S.text(s, x + 135, 645 + (1 - a) * 12, { size: 36, color: GREEN.fg, alpha: a, bg: GREEN.bg });
	});
	source('Sources: Own Your Online; NCSC alerts', t, 1.0);
	footer();
}

// ---------- s12: bank never asks; already paid ----------
function s12(t) {
	const T = (p, n) => cue('s12', p, n);
	header('Chapter 4', null, t, 4);
	const a = ap(t, 0.1, 0.6);
	box(120, 180, 1680, 300, { alpha: a });
	glyph('bank', 250, 330, 140, C.accent);
	S.text('Your bank will never ask for', 380, 300, { kind: 'display', size: 64, color: C.ink, alpha: a, bg: C.surface });
	S.text('your password by text or phone.', 380, 390, { kind: 'display', size: 64, color: C.ink, alpha: a, bg: C.surface });
	pill('Anyone can be caught out', 120, 520, { size: 40, alpha: ap(t, T('Anyone') - 0.15) });
	const r = ap(t, T('If you') - 0.15, 0.5);
	if (r > 0.01) {
		box(120, 620 + (1 - r) * 12, 1680, 130, { fill: GREEN.bg, stroke: GREEN.bd, alpha: r });
		glyph('call', 200, 685 + (1 - r) * 12, 64, GREEN.solid);
		S.text('Already paid? Call your bank now.', 260, 702 + (1 - r) * 12, { size: 48, color: GREEN.fg, alpha: r, bg: GREEN.bg });
	}
	source('Sources: Own Your Online; NCSC alert, 8 Aug 2023', t, 1.0);
	footer();
}

// ---------- s13: do this week ----------
function s13(t) {
	const T = (p, n) => cue('s13', p, n);
	header('Do this week', 'Three things to do this week', t, 4);
	const items = [['Agree a check-back rule with family', 'agree'], ['Log in through apps or bookmarks', 'Log in'], ['Forward scam texts, free, to 7726', 'forward']];
	items.forEach(([s, w], i) => {
		const a = ap(t, T(w) - 0.15, 0.5);
		const y = 250 + i * 150;
		box(120, y + (1 - a) * 12, 1180, 125, { alpha: a });
		const c = ctx(); c.save(); c.globalAlpha *= a; c.beginPath(); c.arc(195, y + 62 + (1 - a) * 12, 38, 0, 7); c.fillStyle = C.accent; c.fill(); c.restore();
		S.text(String(i + 1), 195, y + 64 + (1 - a) * 12, { kind: 'display', size: 48, color: '#FFFFFF', align: 'center', baseline: 'middle', alpha: a, bg: C.accent });
		S.text(s, 265, y + 80 + (1 - a) * 12, { size: 44, color: C.ink, alpha: a, bg: C.surface });
	});
	const n = ap(t, T('Next,') - 0.15, 0.5);
	if (n > 0.01) {
		box(1360, 250, 440, 420, { fill: C.accentSoft, stroke: C.accentLine, alpha: n });
		S.text('Next lesson', 1400, 330, { size: 34, color: C.accent, alpha: n, bg: C.accentSoft });
		S.text('Lock your', 1400, 420, { kind: 'display', size: 64, color: C.ink, alpha: n, bg: C.accentSoft });
		S.text('accounts', 1400, 500, { kind: 'display', size: 64, color: C.ink, alpha: n, bg: C.accentSoft });
		glyph('lock', 1580, 590, 90, C.accent, { alpha: n, bg: C.accentSoft });
	}
	S.text('General information, not professional security advice.', 120, 735, { kind: 'bodyReg', size: 30, color: '#4F5B69', alpha: ap(t, 1.0) });
	source('Sources: NCSC; Own Your Online; Department of Internal Affairs', t, 1.0);
	footer();
}

const SCN = { s01, s02, s03, s04, s05, s06, s07, s08, s09, s10, s11, s12, s13 };
export async function run(sid) {
	await setup();
	const base = new URL('..', import.meta.url).href;
	IMG.kitchen = await loadImage(`${base}assets/img/kitchen-table-text.jpg`);
	IMG.call = await loadImage(`${base}assets/img/family-call.jpg`);
	window.SCENE = { duration: dur(sid) };
	window.renderAt = (t) => { S.begin(); SCN[sid](t); };
	window.__ready = true;
}
