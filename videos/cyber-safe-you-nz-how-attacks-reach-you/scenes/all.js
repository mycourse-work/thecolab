// All scenes of "How attacks actually reach you" (cyber-safe-you-nz-how-attacks-reach-you).
// Each scenes/sNN.html calls run('sNN'). Every card/label enters on its spoken word (cue() reads the eleven_v4 alignment).
import { S, E, C, RED, GREEN, AMBER, setup, cue, dur, ap, header, source, footer, logo, SRC_Y, box, bubble, stamp, pill, glyph, door, photo, loadImage } from '../lib/cy.js';

let IMG = {};
const ctx = () => S.getCtx();
const lerp = S.lerp;
const CHK = 'checked 10 Dec 2026';

// fade the content (below the header) to the cream background over the last d seconds (SPEC 7 soft boundary)
function dipOut(t, sid, d = 0.4, top = 120) {
	const a = S.ease.inOut(S.seg(t, dur(sid) - d, dur(sid)));
	if (a <= 0) return;
	const c = ctx(); c.save(); c.globalAlpha = a; c.fillStyle = C.bg; c.fillRect(0, top, 1920, 1080 - top); c.restore();
}
// content fades up from the cream background over the first d seconds (pair of dipOut on the scene before)
function dipIn(t, d = 0.35, top = 120) {
	const a = 1 - S.ease.inOut(S.seg(t, 0, d));
	if (a <= 0) return;
	const c = ctx(); c.save(); c.globalAlpha = a; c.fillStyle = C.bg; c.fillRect(0, top, 1920, 1080 - top); c.restore();
}

// every scene boundary gets a short dip (STEER S6): content out to cream at the end, in from cream at the start.
// top = 120 keeps the header when the next/previous scene shows the same eyebrow; top = 0 dips the whole frame.
const DIP = { s01: [120, 120], s02: [120, 0], s03: [0, 0], s04: [0, 0], s05: [0, 0], s06: [0, 0], s07: [0, 0], s08: [0, 0], s09: [0, 120], s10: [120, 0], s11: [0, 120], s12: [120, 0], s13: [0, 0] };
function edges(t, sid) {
	const [inTop, outTop] = DIP[sid];
	if (sid !== 's01') dipIn(t, 0.3, inTop);
	if (sid !== 's13') dipOut(t, sid, sid === 's01' ? 0.4 : 0.3, outTop);
}

// ---------- s01: hook, two phones ----------
function s01(t) {
	const T = (p, n) => cue('s01', p, n);
	header('Protect yourself online · Lesson 1', null, t, 1);
	// phone B (the call) enters on "A call"; until then photo + phone A sit centred, then slide left
	const aB = ap(t, T('A call') - 0.15, 0.6);
	const sh = 285 * (1 - S.ease.inOut(S.seg(t, T('A call') - 0.45, T('A call') + 0.35)));
	photo(IMG.kitchen, 120 + sh, 140, 600, 560, { scale: 1 + 0.04 * S.seg(t, 0, dur('s01')) });
	// phone A: text message
	const aA = ap(t, 0.2, 0.6);
	S.phone(790 + sh, 130 + (1 - aA) * 20, 440, 570, (c, x, y, w, h) => {
		S.text('Unknown number', x + w / 2, y + 80, { size: 30, color: C.ink2, align: 'center', bg: C.surface2 });
		// the message arrives with the phone (S2: no empty phone screen)
		bubble('Hi Mum, I dropped my phone. This is my new number.', x + 24, y + 110, w - 50, { size: 34, alpha: aA });
		pill('Example', x + w / 2, y + h - 66, { size: 30, align: 'center', fill: '#EDEAE3', color: C.ink2, alpha: aA });
	}, { alpha: aA });
	// phone B: incoming call
	if (aB > 0.01) S.phone(1300, 130 + (1 - aB) * 20, 440, 570, (c, x, y, w, h) => {
		c.fillStyle = C.dark; c.fillRect(x, y, w, h);
		S.text('Incoming call', x + w / 2, y + 70, { size: 30, color: '#D7DEE6', align: 'center', bg: C.dark });
		S.text('Police National', x + w / 2, y + 132, { size: 40, color: '#FFFFFF', align: 'center', bg: C.dark });
		S.text('Headquarters', x + w / 2, y + 180, { size: 40, color: '#FFFFFF', align: 'center', bg: C.dark });
		S.text('04 474 9499', x + w / 2, y + 240, { size: 44, color: '#FFFFFF', align: 'center', bg: C.dark });
		S.text('Real Police number,', x + w / 2, y + 296, { size: 34, color: '#F6C97A', align: 'center', bg: C.dark, alpha: ap(t, T('real Police') - 0.1, 0.5) });
		// the reveal lands with "Both are scams", not before
		S.text('faked by scammers', x + w / 2, y + 336, { size: 34, color: '#F6C97A', align: 'center', bg: C.dark, alpha: ap(t, T('Both') - 0.1, 0.4) });
		// accept / decline buttons
		const btn = 1 - ap(t, T('Both') + 0.1, 0.3);
		c.save(); c.globalAlpha *= aB * btn;
		c.beginPath(); c.arc(x + w * 0.27, y + h - 100, 44, 0, 7); c.fillStyle = '#C0392B'; c.fill();
		c.beginPath(); c.arc(x + w * 0.73, y + h - 100, 44, 0, 7); c.fillStyle = '#2F8F4E'; c.fill();
		c.restore();
		glyph('call', x + w * 0.27, y + h - 100, 46, '#FFFFFF', { alpha: btn });
		glyph('call', x + w * 0.73, y + h - 100, 46, '#FFFFFF', { alpha: btn });
	}, { alpha: aB });
	// stamps on "Both are scams"; who warned (STEER S7): the 8 Aug 2023 text alert was CERT NZ's (now part of the NCSC), on "CERT NZ";
	// the 17 Jul 2026 Police alert is the NCSC's, on "and by the NCSC"
	const sA = ap(t, T('Both') - 0.1, 0.35), sB = ap(t, T('Both') + 0.25, 0.35);
	if (sA > 0.01) {
		stamp('Scam text', 1010, 443, { alpha: sA, scale: 1.25 - 0.25 * sA, size: 44 });
		const la = ap(t, T('CERT') - 0.1, 0.4);
		if (la > 0.01) {
			// a label card laid on the phone, inside its screen (x 810-1210) and clear of the stamp
			box(826, 512, 368, 90, { fill: RED.bg, stroke: RED.bd, alpha: la, r: 18, blur: 14 });
			S.text('CERT NZ alert · Aug 2023', 1010, 548, { kind: 'body', size: 27, color: RED.fg, align: 'center', alpha: la, bg: RED.bg });
			S.text('(now part of the NCSC)', 1010, 584, { kind: 'bodyReg', size: 27, color: RED.fg, align: 'center', alpha: la, bg: RED.bg });
		}
	}
	if (sB > 0.01) {
		stamp('Scam call', 1520, 548, { alpha: sB, scale: 1.25 - 0.25 * sB, size: 44, rot: 0.1 });
		// on the dark phone: opaque white pill that pops in fully opaque (no fade), so it never reads as dark red on charcoal
		pill('NCSC alert · Jul 2026', 1520, 600, { size: 30, align: 'center', fill: '#FFFFFF', color: RED.fg, stroke: RED.bd, alpha: t >= T('and by') - 0.05 ? 1 : 0 });
	}
	source('CERT NZ, Mum I dropped my phone, 8 Aug 2023 · NCSC, Police scam, 17 Jul 2026', t, T('Both'));
	edges(t, 's01'); // photo hook -> cream title card: soft dip, no hard cut
}

// ---------- s02: they ask you to open the door; title ----------
function s02(t) {
	const T = (p, n) => cue('s02', p, n);
	header('Protect yourself online · Lesson 1', null, t, 1);
	const tTitle = T('This is');
	const open = S.ease.inOut(S.seg(t, T('open') - 0.1, T('open') + 0.9));
	// slow breathing after it opens (door sways a little, light pulses) so the title card is not static
	const sway = open * 0.05 * Math.sin((t - T('open')) * 1.1);
	const pulse = 0.45 + 0.08 * Math.sin((t - T('open')) * 1.6);
	const c = ctx();
	// door group drawn 50 px higher than round 2 (STEER S1: floor, step and glow end at y <= 710, out of the source band)
	c.save(); c.translate(0, -50);
	c.save(); c.globalAlpha = pulse * open;
	const g = c.createRadialGradient(470, 470, 40, 470, 470, 420); g.addColorStop(0, '#FFE9B0'); g.addColorStop(1, 'rgba(244,241,234,0)');
	c.fillStyle = g; c.fillRect(100, 150, 760, 610); c.restore();
	// depth: floor shadow, door frame (jamb + lintel), threshold step, light spill on the floor
	c.save();
	c.beginPath(); c.ellipse(470, 730, 230, 22, 0, 0, 7); c.fillStyle = 'rgba(38,51,65,0.10)'; c.fill();
	c.globalAlpha = 0.55 * open; c.beginPath(); c.moveTo(320, 716); c.lineTo(620, 716); c.lineTo(700 + 40 * open, 760); c.lineTo(260 - 40 * open, 760); c.closePath();
	const fg = c.createLinearGradient(0, 716, 0, 760); fg.addColorStop(0, '#FFE9B0'); fg.addColorStop(1, 'rgba(255,233,176,0)'); c.fillStyle = fg; c.fill();
	c.restore();
	S.rrect(298, 180, 344, 552, 16); c.fillStyle = '#D9D2C3'; c.fill(); // frame
	S.rrect(298, 180, 344, 552, 16); c.lineWidth = 4; c.strokeStyle = '#B9B0A0'; c.stroke();
	door(470, 455, 300, 520, open * 0.75 + sway);
	box(290, 712, 360, 22, { fill: '#C9C1B1', stroke: null, shadow: false, r: 6 }); // step
	c.restore();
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
		logo(1800, 700, 170, tb);
	}
	edges(t, 's02'); // fades up from the cream dip at the end of s01, dips out before s03
}

// ---------- s03: the numbers ----------
function s03(t) {
	const T = (p, n) => cue('s03', p, n);
	header('What New Zealand’s reports show', 'July to September 2026', t, 1);
	// counter block: centred on frame 1, counts up on its words, slides left when the categories come in
	const slide = S.ease.inOut(S.seg(t, T('Phishing') - 0.9, T('Phishing') - 0.1));
	const X0 = lerp(690, 120, slide);
	const cp = S.ease.out(S.seg(t, 0.3, T('1,694') + 0.9)); // counts from frame 1 (no static "0")
	const n = Math.round(1694 * cp);
	const ca = ap(t, 0.15, 0.5);
	S.text(n.toLocaleString('en-NZ'), X0, 450, { kind: 'display', size: 190, color: C.accent, alpha: ca, tag: 'big' });
	S.text('incident reports', X0 + 6, 540, { size: 44, color: C.ink, alpha: ca });
	S.text('to the NCSC', X0 + 6, 592, { size: 44, color: C.ink, alpha: ca });
	pill('Busiest quarter in two years', X0, 625, { size: 34, alpha: ap(t, T('its busiest') - 0.1) });
	// ranked list: the top two categories (only the first has a published count)
	const X = 960, BW = 840;
	const rows = [['1', 'Phishing', '511 incidents', 'Phishing'], ['2', 'Scams and fraud', null, 'then scams']];
	rows.forEach(([rk, lab, num, w], i) => {
		const a = ap(t, T(w) - 0.15, 0.5);
		if (a < 0.01) return;
		const y = 270 + i * 115 + (1 - a) * 12;
		box(X, y, BW, 100, { alpha: a, fill: i ? '#FAF8F3' : C.surface });
		const cc = ctx(); cc.save(); cc.globalAlpha *= a; cc.beginPath(); cc.arc(X + 56, y + 50, 30, 0, 7); cc.fillStyle = i ? '#4F5B69' : C.accent; cc.fill(); cc.restore();
		S.text(rk, X + 56, y + 52, { kind: 'body', size: 36, color: '#FFFFFF', align: 'center', baseline: 'middle', alpha: a, bg: i ? '#4F5B69' : C.accent });
		S.text(lab, X + 110, y + 66, { size: 46, color: C.ink, alpha: a, bg: i ? '#FAF8F3' : C.surface });
		if (num) S.text(num, X + BW - 36, y + 66, { size: 44, color: C.accent, align: 'right', alpha: a, bg: C.surface });
	});
	S.text('Most reported types', X, 252, { size: 30, color: C.ink2, alpha: ap(t, T('Phishing') - 0.15, 0.5) });
	// losses card: label on "Direct losses", the figure on its own words
	const la = ap(t, T('Direct') - 0.2);
	if (la > 0.01) {
		// STEER S2: the card arrives label-only at label height (no empty value slot), then grows as the figure lands
		const gr = S.ease.inOut(S.seg(t, T('$5.9') - 1.1, T('$5.9') - 0.65));
		box(X, 515, BW, lerp(88, 190, gr), { alpha: la });
		S.text('Direct losses reported, all incident types', X + 36, 569, { kind: 'bodyReg', size: 34, color: C.ink2, alpha: la, bg: C.surface });
		const fa = ap(t, T('$5.9') - 0.8, 0.4); // lands in the pause right before "five point nine" so it still holds 2 s
		if (fa > 0.01) S.text('$5.9 million', X + 36, 665 + (1 - fa) * 10, { kind: 'display', size: 80, color: C.ink, alpha: fa, bg: C.surface });
	}
	source('NCSC · Quarterly Cyber Security Insights · Jul-Sep 2026', t, 0.8);
	edges(t, 's03');
}

// ---------- s04: five doors ----------
// [label, glyph, cue word]; labels use the narration's words
const DOORS = [['Texts', 'sms', 'texts,'], ['Emails', 'mail', 'emails,'], ['Phone calls', 'call', 'phone calls,'], ['Messaging apps', 'group', 'messaging'], ['Web pages', 'web', 'web pages.']];
function s04(t) {
	const T = (p, n) => cue('s04', p, n);
	header('Chapter 2', 'Five everyday doors', t, 2);
	DOORS.forEach(([label, g, word], i) => {
		const x = 120 + i * 345, w = 300;
		// last door lights just before its words so it is fully up 2 s before the cut (no tail time under the gap cap)
		const t0 = i === 4 ? T('apps') - 0.05 : T(word) - 0.15;
		const on = S.ease.out(S.seg(t, t0, t0 + 0.6));
		const enter = ap(t, 0.1 + i * 0.08, 0.5);
		const dy = (1 - enter) * 14;
		box(x, 250 + dy, w, 450, { alpha: enter, stroke: on > 0.5 ? C.accentLine : C.line, lw: on > 0.5 ? 3 : 2 });
		door(x + w / 2, 405 + dy, 150, 230, on * 0.7, { fill: on > 0.02 ? C.accent : '#9AA6B2', alpha: enter });
		glyph(g, x + w / 2, 580 + dy, 64, on > 0.02 ? C.accent : '#7A8794');
		// label arrives with its tile (STEER S2: no tile that fills in later); the door opening + colour is the on-word cue
		S.text(label, x + w / 2, 665 + dy, { size: label.length > 12 ? 34 : 40, color: C.ink, align: 'center', alpha: enter });
	});
	source('Own Your Online, Scams and fraud · NCSC alerts · checked 10 Dec 2026', t, 1.0);
	edges(t, 's04');
}

// phone with a fake login page (h 500 layout)
function loginPage(x, y, w, h, a, o = {}) {
	box(x, y, w, h, { alpha: a });
	const c = ctx();
	c.save(); c.globalAlpha *= a; S.rrect(x, y, w, 76, 22); c.fillStyle = '#ECE8E0'; c.fill(); c.fillRect(x, y + 50, w, 26); c.restore();
	for (let i = 0; i < 3; i++) { c.save(); c.globalAlpha *= a; c.beginPath(); c.arc(x + 34 + i * 26, y + 38, 8, 0, 7); c.fillStyle = '#C9C3B6'; c.fill(); c.restore(); }
	box(x + 120, y + 14, w - 150, 50, { fill: '#FFFFFF', stroke: '#DDD7CA', shadow: false, r: 25, alpha: a });
	if (o.url) S.text(o.url, x + 146, y + 50, { kind: 'bodyReg', size: 30, color: C.ink2, alpha: a, bg: '#FFFFFF' });
	S.text(o.title || 'Log in to continue', x + 50, y + 150, { kind: 'display', size: 50, color: C.ink, alpha: a, bg: C.surface });
	['Email', 'Password'].forEach((lab, i) => {
		S.text(lab, x + 50, y + 202 + i * 100, { size: 30, color: C.ink2, alpha: a, bg: C.surface });
		box(x + 50, y + 216 + i * 100, w - 100, 56, { fill: '#FAF8F3', stroke: '#CFC8BA', shadow: false, r: 10, alpha: a });
	});
	box(x + 50, y + 392, 220, 60, { fill: C.accent, stroke: null, shadow: false, r: 12, alpha: a });
	S.text('Log in', x + 160, y + 432, { size: 32, color: '#FFFFFF', align: 'center', alpha: a, bg: C.accent });
}

// message bubble with a visibly fake link line (underlined, .example domain); returns height
function linkBubble(msg, link, x, y, maxW, a) {
	const size = 30, lh = 40, pad = 18;
	const lines = S.wrap(msg, 'bodyReg', size, maxW - pad * 2);
	const h = (lines.length + 1) * lh + pad * 1.4;
	const fill = '#E3EEF6';
	const c = ctx();
	c.save(); c.globalAlpha *= a; S.rrect(x, y, maxW, h, 24); c.fillStyle = fill; c.fill(); c.restore();
	lines.forEach((ln, i) => S.text(ln, x + pad, y + pad * 0.7 + size * 0.85 + i * lh, { kind: 'bodyReg', size, color: C.ink, alpha: a, bg: fill, tag: 'bubble' }));
	const ly = y + pad * 0.7 + size * 0.85 + lines.length * lh;
	S.text(link, x + pad, ly, { kind: 'bodyReg', size, color: C.accent, alpha: a, bg: fill, tag: 'bubble' });
	c.save(); c.font = S.font('bodyReg', size); const lw = c.measureText(link).width; c.globalAlpha *= a;
	c.strokeStyle = C.accent; c.lineWidth = 2; c.beginPath(); c.moveTo(x + pad, ly + 5); c.lineTo(x + pad + lw, ly + 5); c.stroke(); c.restore();
	return h;
}

// ---------- s05: texts and emails ----------
function s05(t) {
	const T = (p, n) => cue('s05', p, n);
	header('Doors 1 and 2 · Texts and emails', 'The message wants a click', t, 2);
	// phone starts centred, slides left when the link's page comes in
	const sl = S.ease.inOut(S.seg(t, T('link') - 0.6, T('link') + 0.2));
	const PX = lerp(700, 140, sl), PW = 520;
	// phone and its first message arrive together on "A message" (STEER S2: no empty phone screen)
	const pa = ap(t, Math.max(0, T('message') - 0.45), 0.4);
	S.phone(PX, 230, PW, 470, (c, x, y, w, h) => {
		const msgs = [['Your parcel is waiting', 'parcel-redelivery.example', 'parcel'], ['Unpaid toll: pay today', 'toll-payment.example', 'toll'], ['Your account needs action', 'account-check.example', 'action.']];
		let yy = y + 44;
		msgs.forEach(([m, link, word], i) => {
			const a = i ? ap(t, T(word) - 0.2, 0.45) : pa;
			const hh = linkBubble(m, link, x + 18, yy + (1 - a) * 12, w - 36, a);
			yy += hh + 12;
		});
	}, { alpha: pa });
	pill('Examples', PX + PW + 24, 240, { size: 30, fill: '#EDEAE3', color: C.ink2, alpha: pa });
	// arrow + fake login page (address bar shows the same fake domain)
	const la = ap(t, T('link') - 0.15, 0.6);
	if (la > 0.01) {
		glyph('arrow', 765, 500, 100, C.accent, { alpha: la });
		loginPage(880 + (1 - la) * 30, 230, 920, 480, la, { url: 'account-check.example/login' });
		pill('Fake login page', 1770, 330, { size: 32, align: 'right', fill: RED.bg, color: RED.fg, stroke: RED.bd, alpha: ap(t, T('page') - 0.1) });
	}
	source('Own Your Online · Phishing emails, Text message scams · checked 10 Dec 2026', t, 1.0);
	edges(t, 's05');
}

// ---------- s06: calls ----------
function s06(t) {
	const T = (p, n) => cue('s06', p, n);
	header('Door 3 · Phone calls', 'The caller borrows a name you trust', t, 2);
	const names = [['Tech company', 'tech'], ['Phone provider', 'phone provider,'], ['Police', 'Police,'], ['NCSC', 'NCSC.']];
	let cur = 'Unknown caller';
	names.forEach(([n, w]) => { if (t >= T(w) - 0.1) cur = n; });
	S.phone(200, 230, 420, 470, (c, x, y, w, h) => {
		c.fillStyle = C.dark; c.fillRect(x, y, w, h);
		S.text('Incoming call', x + w / 2, y + 100, { size: 30, color: '#D7DEE6', align: 'center', bg: C.dark });
		S.text(cur, x + w / 2, y + 200, { size: 44, color: '#FFFFFF', align: 'center', bg: C.dark });
		c.save(); c.beginPath(); c.arc(x + w * 0.27, y + h - 100, 42, 0, 7); c.fillStyle = '#C0392B'; c.fill();
		c.beginPath(); c.arc(x + w * 0.73, y + h - 100, 42, 0, 7); c.fillStyle = '#2F8F4E'; c.fill(); c.restore();
		glyph('call', x + w * 0.27, y + h - 100, 44, '#FFFFFF'); glyph('call', x + w * 0.73, y + h - 100, 44, '#FFFFFF');
	}, { alpha: ap(t, 0, 0.3) });
	S.text('Claims to be:', 760, 290, { size: 36, color: C.ink2, alpha: ap(t, 0.2) });
	names.forEach(([n, w], i) => {
		const a = ap(t, T(w) - 0.15, 0.45);
		pill(n, 760 + (i % 2) * 420, 315 + Math.floor(i / 2) * 90, { size: 38, fill: C.surface, stroke: C.line, color: C.ink, alpha: a });
	});
	// remote access card on "Some ask" so it holds > 3 s
	const ra = ap(t, T('Some') - 0.1, 0.55);
	if (ra > 0.01) {
		box(760, 505 + (1 - ra) * 14, 1040, 190, { alpha: ra, fill: RED.bg, stroke: RED.bd });
		glyph('remote', 860, 600 + (1 - ra) * 14, 100, RED.solid);
		S.text('“Let me connect to your computer”', 950, 587 + (1 - ra) * 14, { size: 40, color: C.ink, alpha: ra, bg: RED.bg });
		S.text('Remote access request', 950, 650 + (1 - ra) * 14, { size: 36, color: RED.fg, alpha: ra, bg: RED.bg });
	}
	source('Own Your Online, Scam calls · NCSC alerts, Jul 2026 · checked 10 Dec 2026', t, 1.0);
	edges(t, 's06');
}

// ---------- s07: messaging apps ----------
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
	const BOT = '#9AA6B2';
	S.phone(140, 230, 520, 480, (c, x, y, w, h) => {
		c.fillStyle = '#E7EEF3'; c.fillRect(x, y, w, 120);
		S.text('Investment tips', x + 30, y + 72, { size: 36, color: C.ink, bg: '#E7EEF3' });
		S.text('Group chat', x + 30, y + 108, { size: 28, color: C.ink2, bg: '#E7EEF3' });
		// member dots: grey = bot accounts, blue = real people (legend on the right)
		// members are there with the group (STEER S2: the chat screen arrives with its content)
		for (let i = 0; i < 18; i++) {
			const px = x + 44 + (i % 9) * 48, py = y + 138 + Math.floor(i / 9) * 32;
			c.save();
			c.beginPath(); c.arc(px, py, 13, 0, 7); c.fillStyle = i % 5 === 0 ? C.accent : BOT; c.fill(); c.restore();
		}
		const b1 = ap(t, T('push') - 0.15, 0.45), b2 = ap(t, T('ask you') - 0.15, 0.45);
		const h1 = bubble('Install our trading app', x + 22, y + 194 + (1 - b1) * 10, w - 50, { size: 34, alpha: b1, fill: '#FFFFFF' });
		bubble('Turn on ‘Install unknown apps’ first', x + 22, y + 194 + h1 + 12 + (1 - b2) * 10, w - 50, { size: 34, alpha: b2, fill: '#FFFFFF' });
	}, { alpha: ap(t, 0, 0.3) });
	pill('Examples', 684, 240, { size: 30, fill: '#EDEAE3', color: C.ink2, alpha: ap(t, 0, 0.3) });
	// right column, top: who is in the group (with the dot legend)
	const ba = ap(t, T('investment') - 0.1, 0.5);
	if (ba > 0.01) {
		box(960, 240, 840, 132, { alpha: ba });
		pill('Mostly bots', 1000, 258, { size: 32, fill: AMBER.bg, color: AMBER.fg, stroke: AMBER.bd, alpha: ba });
		const c = ctx();
		[[BOT, 'Bot accounts', 1000], [C.accent, 'Real people', 1340]].forEach(([col, lab, lx]) => {
			c.save(); c.globalAlpha *= ba; c.beginPath(); c.arc(lx + 14, 340, 14, 0, 7); c.fillStyle = col; c.fill(); c.restore();
			S.text(lab, lx + 40, 351, { size: 30, color: C.ink, alpha: ba, bg: C.surface });
		});
	}
	// settings card
	const sa = ap(t, T('change a setting') - 0.4, 0.5);
	if (sa > 0.01) {
		box(960, 388, 840, 140, { alpha: sa });
		S.text('Settings', 1000, 432, { size: 30, color: C.ink2, alpha: sa, bg: C.surface });
		S.text('Install unknown apps', 1000, 494, { size: 44, color: C.ink, alpha: sa, bg: C.surface });
		// a nudge that never flips it
		const nudge = Math.sin(S.clamp((t - T('change a setting')) / 1.2, 0, 1) * Math.PI) * 0.18;
		toggle(1640, 426, nudge, sa);
		S.text('Off', 1610, 471, { size: 36, color: C.ink2, align: 'right', alpha: sa, bg: C.surface });
	}
	// the one action, now spoken: "That setting is off by default. Leave it off." (FACTS F12)
	const ga = ap(t, T('That setting') - 0.15, 0.5);
	if (ga > 0.01) {
		box(960, 544, 840, 156, { fill: GREEN.bg, stroke: GREEN.bd, alpha: ga });
		glyph('check', 1030, 622, 70, GREEN.solid);
		S.text('Off by default.', 1090, 608, { size: 44, color: GREEN.fg, alpha: ga, bg: GREEN.bg });
		S.text('Leave it off.', 1090, 666, { size: 44, color: GREEN.fg, alpha: ga * ap(t, T('default.') - 0.1, 0.45), bg: GREEN.bg });
	}
	source('NCSC alert · Investment scam linked to remote access · 18 Aug 2025', t, 1.0);
	edges(t, 's07');
}

// ---------- s08: fake verify page ----------
function s08(t) {
	const T = (p, n) => cue('s08', p, n);
	header('Door 5 · Web pages', 'A fake “verify you are human” check', t, 2);
	const wa = ap(t, 0, 0.3);
	box(120, 240, 1180, 460, { alpha: wa });
	const c = ctx();
	c.save(); c.globalAlpha *= wa; S.rrect(120, 240, 1180, 76, 22); c.fillStyle = '#ECE8E0'; c.fill(); c.fillRect(120, 286, 1180, 30); c.restore();
	for (let i = 0; i < 3; i++) { c.save(); c.globalAlpha *= wa; c.beginPath(); c.arc(156 + i * 28, 278, 9, 0, 7); c.fillStyle = '#C9C3B6'; c.fill(); c.restore(); }
	box(260, 253, 900, 50, { fill: '#FFFFFF', stroke: '#DDD7CA', shadow: false, r: 25, alpha: wa });
	S.text('garden-club.example', 290, 289, { kind: 'bodyReg', size: 30, color: C.ink2, alpha: wa, bg: '#FFFFFF' });
	// an ordinary (example) site behind the fake check, so the window is never blank
	const ca = ap(t, T('“verify') - 0.3, 0.5);
	const dim = Math.max(ca, S.ease.inOut(S.seg(t, T('copy') - 0.4, T('copy') + 0.2)));
	const pa = wa * (1 - 0.88 * dim);
	S.text('Garden club news', 170, 385, { kind: 'display', size: 56, color: C.ink, alpha: pa, bg: C.surface });
	box(170, 420, 420, 240, { fill: '#DCE8D5', stroke: null, shadow: false, r: 16, alpha: pa });
	glyph('leaf', 380, 540, 110, '#5E8A4E', { alpha: pa });
	// real (invented, example) page text, not grey placeholder bars (STEER S2)
	['Spring working bee', 'Saturday at the community hall.', 'Bring gloves and a trowel.', 'Seedling swap after lunch.'].forEach((ln, i) =>
		S.text(ln, 630, 455 + i * 52, { kind: i ? 'bodyReg' : 'body', size: i ? 32 : 36, color: i ? C.ink2 : C.ink, alpha: pa, bg: C.surface }));
	// stage 1: checkbox card; stage 2: instruction panel
	const sw = S.ease.inOut(S.seg(t, T('copy') - 0.4, T('copy') + 0.2));
	const cb = ca * (1 - sw);
	if (cb > 0.01) {
		box(330, 400, 760, 170, { alpha: cb, fill: '#FAF8F3', stroke: '#CFC8BA' });
		box(380, 450, 70, 70, { alpha: cb, fill: '#FFFFFF', stroke: '#8C95A0', shadow: false, r: 8, lw: 3 });
		S.text('Verify you are human', 490, 500, { size: 44, color: C.ink, alpha: cb, bg: '#FAF8F3' });
	}
	if (sw > 0.01) {
		// the fake page's instruction, complete: no command shown (no how-to detail), just its copy button
		box(330, 380, 760, 240, { alpha: sw, fill: '#FAF8F3', stroke: '#CFC8BA' });
		S.text('To prove you are human:', 370, 440, { kind: 'bodyReg', size: 32, color: C.ink2, alpha: sw, bg: '#FAF8F3' });
		S.text('Copy this command and run it', 370, 495, { size: 40, color: C.ink, alpha: sw, bg: '#FAF8F3' });
		box(370, 525, 300, 64, { fill: C.accent, stroke: null, shadow: false, r: 12, alpha: sw });
		S.text('Copy command', 520, 568, { size: 32, color: '#FFFFFF', align: 'center', alpha: sw, bg: C.accent });
	}
	const fa = ap(t, T('check that') - 0.1, 0.35);
	if (fa > 0.01) stamp('Fake check', 1040, 360, { alpha: fa, scale: 1.2 - 0.2 * fa, size: 44, rot: 0.08 });
	const ma = ap(t, T('warns') - 0.2, 0.5);
	if (ma > 0.01) {
		glyph('arrow', 1355, 480, 80, RED.solid, { alpha: ma });
		box(1420, 380, 380, 200, { fill: RED.bg, stroke: RED.bd, alpha: ma });
		S.text('Leads to', 1460, 468, { size: 44, color: RED.fg, alpha: ma, bg: RED.bg });
		S.text('malware', 1460, 526, { size: 44, color: RED.fg, alpha: ma, bg: RED.bg });
	}
	source('NCSC alert · Compromised websites serving ClickFix pages · 2 Sep 2026', t, 1.0);
	edges(t, 's08');
}

// ---------- s09: same tells ----------
function s09(t) {
	const T = (p, n) => cue('s09', p, n);
	header('Chapter 3', 'Different doors, same tells', t, 3);
	// five doors: big row on frame 1, then shrink into a compact strip that stays above the message
	const m = S.ease.inOut(S.seg(t, T('same') - 0.2, T('same') + 0.8));
	DOORS.forEach(([label, g], i) => {
		const big = { x: 420 + i * 270, y: 380, s: 160 }, small = { x: 700 + i * 130, y: 292, s: 90 };
		const x = lerp(big.x, small.x, m), y = lerp(big.y, small.y, m), s = lerp(big.s, small.s, m);
		const a = ap(t, 0.05 + i * 0.06, 0.4);
		box(x - s / 2, y - s / 2, s, s, { alpha: a, r: lerp(22, 16, m) });
		glyph(g, x, y, s / 2, C.accent);
		// a short line from each door into the message card
		if (m > 0.6) { const c = ctx(); c.save(); c.globalAlpha = a * S.clamp((m - 0.6) / 0.4, 0, 1); c.strokeStyle = C.accentLine; c.lineWidth = 3; c.beginPath(); c.moveTo(x, y + s / 2 + 4); c.lineTo(lerp(x, 960, 0.35), 362); c.stroke(); c.restore(); }
	});
	const ma = S.ease.out(S.seg(t, T('same') + 0.4, T('same') + 1.1));
	if (ma > 0.01) {
		box(460, 365, 1000, 140, { alpha: ma });
		pill('Example', 500, 382, { size: 30, fill: '#EDEAE3', color: C.ink2, alpha: ma });
		S.text('Action required: confirm your details', 500, 478, { size: 44, color: C.ink, alpha: ma, bg: C.surface });
	}
	const chips = [['Click', 'click,'], ['Log in', 'log in,'], ['Pay', 'pay,'], ['Install', 'install'], ['Change a setting', 'change']];
	const c = ctx(); c.save(); c.font = S.font('body', 40);
	const ws = chips.map(([s]) => c.measureText(s).width + 52); c.restore();
	const total = ws.reduce((a, b) => a + b, 0) + 24 * (chips.length - 1);
	let x = 960 - total / 2;
	chips.forEach(([s, w], i) => {
		const a = ap(t, T(w) - 0.15, 0.4);
		pill(s, x, 528 + (1 - a) * 12, { size: 40, fill: C.accent, color: '#FFFFFF', alpha: a });
		x += ws[i] + 24;
	});
	const ua = ap(t, T('often,') - 0.15, 0.45);
	if (ua > 0.01) {
		box(680, 622, 560, 84, { fill: AMBER.bg, stroke: AMBER.bd, alpha: ua, r: 42 });
		glyph('clock', 744, 664, 52, AMBER.solid);
		S.text('Often: do it now', 800, 679, { size: 44, color: AMBER.fg, alpha: ua, bg: AMBER.bg });
	}
	source('Own Your Online · Phishing email scams · checked 10 Dec 2026', t, 1.0);
	edges(t, 's09');
}

// ---------- s10: breach details ----------
function s10(t) {
	const T = (p, n) => cue('s10', p, n);
	header('Chapter 3', 'It may even use your name', t, 3);
	// message card starts centred, moves right when the breach folder comes in
	const sl = S.ease.inOut(S.seg(t, T('Details') - 0.5, T('Details') + 0.3));
	const MX = lerp(440, 760, sl);
	const ma = ap(t, 0, 0.4);
	box(MX, 240, 1040, 215, { alpha: ma });
	pill('Example', MX + 40, 262, { size: 30, fill: '#EDEAE3', color: C.ink2, alpha: ma });
	const hi = ap(t, T('name.') - 0.1, 0.4);
	const c = ctx();
	c.save(); c.font = S.font('body', 48); const wHi = c.measureText('Hi ').width, wJo = c.measureText('Jo').width; c.restore();
	const jx0 = MX + 40 + wHi - 6;
	box(jx0, 346, wJo + 14, 64, { fill: AMBER.bg, stroke: AMBER.bd, shadow: false, r: 10, alpha: hi });
	S.text('Hi', MX + 40, 393, { size: 48, color: C.ink, alpha: ma, bg: C.surface });
	S.text('Jo', MX + 40 + wHi, 393, { size: 48, color: AMBER.fg, alpha: ma, bg: hi > 0.5 ? AMBER.bg : C.surface });
	S.text(', your account is on hold.', MX + 40 + wHi + wJo, 393, { size: 48, color: C.ink, alpha: ma, bg: C.surface });
	// breach folder
	const fa = ap(t, T('Details') - 0.2, 0.5);
	if (fa > 0.01) {
		box(120, 240, 560, 370, { alpha: fa, fill: '#FAF8F3' });
		glyph('folder', 200, 318, 90, C.heading);
		S.text('Old data breach', 270, 333, { size: 44, color: C.ink, alpha: fa, bg: '#FAF8F3' });
		let nameR = 0;
		['name', 'email', 'phone'].forEach((s, i) => {
			const a = ap(t, T('Details') - 0.2 + i * 0.06, 0.5); // chips arrive with the folder (STEER S2)
			const pw = pill(s, 170, 395 + i * 70, { size: 34, fill: i ? '#EDEAE3' : AMBER.bg, color: i ? C.ink : AMBER.fg, stroke: i ? null : AMBER.bd, alpha: a });
			if (!i) nameR = 170 + pw;
		});
		// dashed arrow from the "name" chip to the "Jo" highlight (its bottom-left corner)
		const ar = S.ease.out(S.seg(t, T('make') - 0.2, T('make') + 0.5));
		if (ar > 0.01) {
			const x0 = nameR + 12, y0 = 425, x1 = jx0 + 10, y1 = 416;
			const ex = lerp(x0, x1, ar), ey = lerp(y0, y1, ar);
			c.save(); c.globalAlpha = ar; c.strokeStyle = C.accent; c.lineWidth = 6; c.setLineDash([14, 12]);
			c.beginPath(); c.moveTo(x0, y0); c.lineTo(ex, ey); c.stroke(); c.setLineDash([]);
			c.beginPath(); c.arc(x0, y0, 7, 0, 7); c.fillStyle = C.accent; c.fill();
			if (ar > 0.9) {
				const ang = Math.atan2(y1 - y0, x1 - x0);
				c.translate(x1, y1); c.rotate(ang);
				c.beginPath(); c.moveTo(4, 0); c.lineTo(-20, -13); c.lineTo(-20, 13); c.closePath(); c.fill();
			}
			c.restore();
		}
	}
	const ra = ap(t, T('make') - 0.1, 0.5); // on "make a scam feel real", holds > 2 s
	S.text('Breach details make scams feel real', 760, 585, { kind: 'display', size: 56, color: C.accent, alpha: ra, maxW: 1060 });
	source('Own Your Online, Phishing · NCSC alert, 17 Jul 2026 · checked 10 Dec 2026', t, T('Details'));
	edges(t, 's10');
}

// ---------- s11: stop, check another way ----------
function s11(t) {
	const T = (p, n) => cue('s11', p, n);
	header('Chapter 4', 'Stop. Check another way.', t, 4);
	photo(IMG.call, 1240, 230, 560, 470, { scale: 1 + 0.03 * S.seg(t, 0, dur('s11')), alpha: ap(t, 0, 0.35) });
	const ma = ap(t, 0, 0.4);
	box(120, 240, 1060, 215, { alpha: ma });
	pill('Example', 160, 260, { size: 30, fill: '#EDEAE3', color: C.ink2, alpha: ma });
	S.text('Tap this link', 160, 372, { size: 40, color: C.accent, alpha: ma, bg: C.surface });
	S.text('Or call us on 0800 ••• •••', 160, 430, { size: 40, color: C.accent, alpha: ma, bg: C.surface });
	const x1 = S.ease.out(S.seg(t, T('Don’t') - 0.1, T('Don’t') + 0.5));
	const x2 = S.ease.out(S.seg(t, T('number in') - 0.1, T('number in') + 0.5));
	const c = ctx();
	c.save(); c.strokeStyle = RED.solid; c.lineWidth = 7; c.lineCap = 'round';
	c.font = S.font('body', 40); const w1 = c.measureText('Tap this link').width + 20, w2 = c.measureText('Or call us on 0800 ••• •••').width + 20;
	if (x1 > 0) { c.beginPath(); c.moveTo(150, 360); c.lineTo(150 + w1 * x1, 360); c.stroke(); }
	if (x2 > 0) { c.beginPath(); c.moveTo(150, 418); c.lineTo(150 + w2 * x2, 418); c.stroke(); }
	c.restore();
	if (x2 > 0.9) pill('Don’t use these', 780, 362, { size: 34, fill: RED.bg, color: RED.fg, stroke: RED.bd, alpha: ap(t, T('number in') + 0.3) });
	[['bank', 'Your bank’s app', 'Open', 0.15], ['call', 'Their usual number', 'or call', 0.6]].forEach(([g, s, w, lead], i) => {
		const a = ap(t, T(w) - lead, 0.45);
		const x = 120 + i * 545;
		box(x, 490 + (1 - a) * 12, 515, 190, { fill: GREEN.bg, stroke: GREEN.bd, alpha: a });
		glyph(g, x + 80, 585 + (1 - a) * 12, 80, GREEN.solid);
		S.text(s, x + 135, 600 + (1 - a) * 12, { size: 36, color: GREEN.fg, alpha: a, bg: GREEN.bg });
	});
	source('Own Your Online, Quick steps · NCSC alert, 17 Jul 2026 · checked 10 Dec 2026', t, 1.0);
	edges(t, 's11'); // photo -> cream: soft dip
}

// ---------- s12: bank never asks; already paid ----------
function s12(t) {
	const T = (p, n) => cue('s12', p, n);
	header('Chapter 4', null, t, 4);
	const a = ap(t, 0, 0.4);
	box(120, 190, 1680, 270, { alpha: a });
	glyph('bank', 250, 325, 140, C.accent);
	S.text('Your bank will never ask for', 380, 300, { kind: 'display', size: 64, color: C.ink, alpha: a, bg: C.surface });
	S.text('your password by text or phone.', 380, 390, { kind: 'display', size: 64, color: C.ink, alpha: a, bg: C.surface });
	pill('Anyone can be caught out', 120, 486, { size: 40, alpha: ap(t, T('Anyone') - 0.15) });
	const r = ap(t, T('If you') - 0.15, 0.5);
	if (r > 0.01) {
		box(120, 586 + (1 - r) * 12, 1680, 116, { fill: GREEN.bg, stroke: GREEN.bd, alpha: r });
		glyph('call', 200, 644 + (1 - r) * 12, 64, GREEN.solid);
		S.text('Already paid? Call your bank now.', 260, 661 + (1 - r) * 12, { size: 48, color: GREEN.fg, alpha: r, bg: GREEN.bg });
	}
	source('Own Your Online, Text scams · CERT NZ alert, 8 Aug 2023 · checked 10 Dec 2026', t, 1.0);
	edges(t, 's12');
}

// ---------- s13: do this week ----------
function s13(t) {
	const T = (p, n) => cue('s13', p, n);
	header('Do this week', 'Three things to do this week', t, 4, { allDone: true });
	// item 1 comes in with "This week" (no empty opening); 2 and 3 on their words
	const items = [['Agree a check-back rule with family', 'week:'], ['Log in through apps or bookmarks', 'Log in'], ['Forward scam texts, free, to 7726', 'forward']];
	items.forEach(([s, w], i) => {
		const a = ap(t, T(w) - 0.15, 0.5);
		const y = 240 + i * 140;
		box(120, y + (1 - a) * 12, 1180, 120, { alpha: a });
		const c = ctx(); c.save(); c.globalAlpha *= a; c.beginPath(); c.arc(195, y + 60 + (1 - a) * 12, 38, 0, 7); c.fillStyle = C.accent; c.fill(); c.restore();
		S.text(String(i + 1), 195, y + 62 + (1 - a) * 12, { kind: 'display', size: 48, color: '#FFFFFF', align: 'center', baseline: 'middle', alpha: a, bg: C.accent });
		S.text(s, 265, y + 76 + (1 - a) * 12, { size: 44, color: C.ink, alpha: a, bg: C.surface });
	});
	const n = ap(t, T('Next,') - 0.15, 0.5);
	if (n > 0.01) {
		box(1360, 240, 440, 380, { fill: C.accentSoft, stroke: C.accentLine, alpha: n });
		S.text('Next lesson', 1400, 312, { size: 34, color: C.accent, alpha: n, bg: C.accentSoft });
		S.text('Lock your', 1400, 400, { kind: 'display', size: 64, color: C.ink, alpha: n, bg: C.accentSoft });
		S.text('accounts', 1400, 478, { kind: 'display', size: 64, color: C.ink, alpha: n, bg: C.accentSoft });
		glyph('lock', 1580, 558, 80, C.accent, { alpha: n, bg: C.accentSoft });
	}
	// closing layout (STEER S1/S5 master): disclaimer baseline 690, logo right 1800 / bottom 700, source line alone in the band
	S.text('General information, not professional security advice.', 120, 690, { kind: 'bodyReg', size: 30, color: '#3D4651', alpha: ap(t, 1.0) });
	source('CERT NZ and NCSC alerts · Own Your Online · DIA 7726 · checked 10 Dec 2026', t, 1.0);
	logo(1800, 700, 170, ap(t, 0.6));
	edges(t, 's13');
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
