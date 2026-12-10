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
// Polish round (D1): the title card (s02) plays FIRST, then the hook (s01), then s03... Frame 0 of the title card is complete (no dip in).
const DIP = { s02: [0, 0], s01: [0, 0], s03: [0, 0], s04: [0, 0], s05: [0, 0], s06: [0, 0], s07: [0, 0], s08: [0, 0], s09: [0, 120], s10: [120, 0], s11: [0, 120], s12: [120, 0], s13: [0, 0] };
function edges(t, sid) {
	const [inTop, outTop] = DIP[sid];
	if (sid !== 's02') dipIn(t, 0.3, inTop);
	if (sid !== 's13') dipOut(t, sid, 0.3, outTop);
}

// the lesson's door illustration (title card + hook): glow, floor shadow, light spill, frame, door, step.
// Local coordinates: frame 298-642 x 180-732; drawn by the caller's transform. open 0..1 (0.75 = title-card pose).
function doorArt(open, sway, pulse) {
	const c = ctx();
	c.save(); c.globalAlpha *= pulse * Math.min(1, open / 0.75);
	const g = c.createRadialGradient(470, 470, 40, 470, 470, 420); g.addColorStop(0, '#FFE9B0'); g.addColorStop(1, 'rgba(244,241,234,0)');
	c.fillStyle = g; c.fillRect(100, 180, 760, 568); c.restore();
	c.save();
	c.beginPath(); c.ellipse(470, 730, 230, 18, 0, 0, 7); c.fillStyle = 'rgba(38,51,65,0.10)'; c.fill();
	c.globalAlpha *= 0.55 * Math.min(1, open / 0.75); c.beginPath(); c.moveTo(320, 716); c.lineTo(620, 716); c.lineTo(690, 748); c.lineTo(250, 748); c.closePath();
	const fg = c.createLinearGradient(0, 716, 0, 748); fg.addColorStop(0, '#FFE9B0'); fg.addColorStop(1, 'rgba(255,233,176,0)'); c.fillStyle = fg; c.fill();
	c.restore();
	S.rrect(298, 180, 344, 552, 16); c.fillStyle = '#D9D2C3'; c.fill(); // frame
	S.rrect(298, 180, 344, 552, 16); c.lineWidth = 4; c.strokeStyle = '#B9B0A0'; c.stroke();
	door(470, 455, 300, 520, open + sway);
	box(290, 712, 360, 22, { fill: '#C9C1B1', stroke: null, shadow: false, r: 6 }); // step
}

// ---------- s02: title card (plays first, D1 layout shared by all four lessons) ----------
function s02(t) {
	// no eyebrow, no progress dots, no pills: illustration left (centred on x 470, y 130-700), kicker, title, subtitle, logo
	const c = ctx();
	const sway = 0.04 * Math.sin(t * 1.1), pulse = 0.47 + 0.08 * Math.sin(t * 1.6);
	c.save(); c.translate(0, -50); doorArt(0.75, sway, pulse); c.restore();
	S.text('PROTECT YOURSELF ONLINE · LESSON 1 OF 4', 760, 318, { kind: 'body', size: 34, color: C.accent });
	S.text('How attacks', 760, 446, { kind: 'display', size: 96, color: C.ink, tag: 'headline' });
	S.text('actually reach you', 760, 556, { kind: 'display', size: 96, color: C.ink, tag: 'headline' });
	S.text('The everyday doors scams come through', 760, 640, { kind: 'bodyReg', size: 40, color: '#3D4651' });
	logo(1800, 700, 170, 1);
	edges(t, 's02'); // complete from frame 0; dips to cream over its last 0.3 s into the hook
}

// ---------- s01: hook, two phones; then "they ask you to open the door" ----------
function s01(t) {
	const T = (p, n) => cue('s01', p, n);
	header('Scams in New Zealand', null, t, 1);
	const PW = 500, AX = 680, BX = 1240;
	// QA r4 fix: the photo and phone A move to their 3-up places FIRST (done 0.25 s before "A call"); only then does
	// phone B fade in, in its own slot (nothing slides over anything)
	const sh = 310 * (1 - S.ease.inOut(S.seg(t, T('A call') - 0.85, T('A call') - 0.25)));
	const aB = ap(t, T('A call') - 0.2, 0.45);
	// on "Scams like these" the photo gives way to the lesson's door, which opens on "They ask you to open the door"
	const dA = S.ease.inOut(S.seg(t, T('Scams like') - 0.3, T('Scams like') + 0.3));
	if (dA < 1) photo(IMG.kitchen, 120 + sh, 140, 500, 560, { scale: 1 + 0.04 * S.seg(t, 0, dur('s01')), alpha: 1 - dA });
	if (dA > 0) {
		box(120, 140, 500, 560, { fill: C.surface2, alpha: dA });
		// QA r4 fix: opens over 0.85 s from just before "They ask", so the open door holds >= 2.0 s before the dip
		const o0 = T('They ask') - 0.35, open = 0.75 * S.ease.inOut(S.seg(t, o0, o0 + 0.85));
		const sway = 0.04 * S.seg(t, o0 + 0.85, o0 + 1.45) * Math.sin((t - o0 - 0.85) * 1.1);
		const c = ctx(); c.save(); c.globalAlpha = dA; c.translate(370, 420); c.scale(0.82, 0.82); c.translate(-470, -455);
		doorArt(open, sway, 0.5); c.restore();
	}
	// phone A: text message (the message arrives with the phone: S2). QA r4 fix: no reserved gap. The title, bubble and
	// "Example" chip form one block centred in the screen; the "Scam text" stamp later lands on the bubble's lower-right corner
	const aA = ap(t, 0.2, 0.6);
	let stA = null;
	S.phone(AX + sh, 130 + (1 - aA) * 20, PW, 570, (c, x, y, w, h) => {
		const bw = w - 44, lines = S.wrap('Hi Mum, I dropped my phone. This is my new number.', 'bodyReg', 40, bw - 48);
		const bh = lines.length * 52 + 24 * 1.6, stackH = 30 + 28 + bh + 20 + 72;
		const top = y + 32 + (h - 32 - stackH) / 2; // cap top of the title (centred in the screen below the notch)
		S.text('Unknown number', x + w / 2, top + 30, { kind: 'bodyReg', size: 40, color: C.ink2, align: 'center', bg: C.surface2 });
		const by = top + 58;
		bubble('Hi Mum, I dropped my phone. This is my new number.', x + 22, by, bw, { size: 40, alpha: aA });
		c.save(); c.font = S.font('bodyReg', 40); const bR = x + 22 + Math.min(bw, Math.max(...lines.map((l) => c.measureText(l).width)) + 48); c.restore();
		pill('Example', x + 22, by + bh + 20, { size: 40, fill: '#EDEAE3', color: C.ink2, alpha: aA });
		stA = { x: bR - 50, y: by + bh + 8 };
	}, { alpha: aA });
	// phone B: incoming call
	if (aB > 0.01) S.phone(BX, 130, PW, 570, (c, x, y, w, h) => {
		c.fillStyle = C.dark; c.fillRect(x, y, w, h);
		S.text('Incoming call', x + w / 2, y + 76, { kind: 'bodyReg', size: 40, color: '#D7DEE6', align: 'center', bg: C.dark });
		S.text('Police National', x + w / 2, y + 140, { size: 44, color: '#FFFFFF', align: 'center', bg: C.dark });
		S.text('Headquarters', x + w / 2, y + 192, { size: 44, color: '#FFFFFF', align: 'center', bg: C.dark });
		S.text('04 474 9499', x + w / 2, y + 256, { size: 48, color: '#FFFFFF', align: 'center', bg: C.dark });
		// polish N5: no trailing comma; both lines come in together on "real Police" (never a lone half-sentence)
		const lab = ap(t, T('real Police') - 0.1, 0.5);
		S.text('Real Police number', x + w / 2, y + 322, { size: 40, color: '#F6C97A', align: 'center', bg: C.dark, alpha: lab });
		S.text('faked by scammers', x + w / 2, y + 372, { size: 40, color: '#F6C97A', align: 'center', bg: C.dark, alpha: lab });
		// accept / decline buttons, replaced by the stamp on "Both"
		const btn = 1 - ap(t, T('Both') + 0.1, 0.3);
		c.save(); c.globalAlpha *= aB * btn;
		c.beginPath(); c.arc(x + w * 0.27, y + h - 90, 44, 0, 7); c.fillStyle = '#C0392B'; c.fill();
		c.beginPath(); c.arc(x + w * 0.73, y + h - 90, 44, 0, 7); c.fillStyle = '#2F8F4E'; c.fill();
		c.restore();
		glyph('call', x + w * 0.27, y + h - 90, 46, '#FFFFFF', { alpha: btn });
		glyph('call', x + w * 0.73, y + h - 90, 46, '#FFFFFF', { alpha: btn });
	}, { alpha: aB });
	// stamps on "Both are scams", clear of the message text; who warned is in the source line (no alert pills on the phones)
	const sA = ap(t, T('Both') - 0.1, 0.35), sB = ap(t, T('Both') + 0.25, 0.35);
	if (sA > 0.01 && stA) stamp('Scam text', stA.x, stA.y, { alpha: sA, scale: 1.25 - 0.25 * sA, size: 40 });
	if (sB > 0.01) stamp('Scam call', BX + PW / 2, 608, { alpha: sB, scale: 1.25 - 0.25 * sB, size: 44, rot: 0.1 });
	// QA r4 fix: on screen from the first phone; both halves dated "published" (D7); alert title dropped to fit one line
	source('CERT NZ alert, published 8 Aug 2023 · NCSC alert, published 17 Jul 2026', t, 0.2);
	edges(t, 's01');
}

// plain document icon (no badge): page with a folded corner and text lines
function docIcon(cx, cy, s, col, a = 1) {
	const c = ctx(), w = s * 0.72, h = s, x = cx - w / 2, y = cy - h / 2, f = s * 0.24;
	c.save(); c.globalAlpha *= a; c.strokeStyle = col; c.lineWidth = Math.max(3, s * 0.06); c.lineJoin = 'round'; c.lineCap = 'round';
	c.beginPath(); c.moveTo(x, y); c.lineTo(x + w - f, y); c.lineTo(x + w, y + f); c.lineTo(x + w, y + h); c.lineTo(x, y + h); c.closePath(); c.stroke();
	c.beginPath(); c.moveTo(x + w - f, y); c.lineTo(x + w - f, y + f); c.lineTo(x + w, y + f); c.stroke();
	for (let i = 0; i < 3; i++) { c.beginPath(); c.moveTo(x + w * 0.2, y + h * (0.45 + i * 0.16)); c.lineTo(x + w * (i === 2 ? 0.6 : 0.8), y + h * (0.45 + i * 0.16)); c.stroke(); }
	c.restore();
}

// ---------- s03: the numbers ----------
function s03(t) {
	const T = (p, n) => cue('s03', p, n);
	header('What New Zealand’s reports show', 'July to September 2026', t, 1);
	// left block (report card, figure, label, pill): centred on frame 1, slides left when the categories come in
	const slide = S.ease.inOut(S.seg(t, T('Phishing') - 0.9, T('Phishing') - 0.1));
	const X0 = lerp(620, 120, slide);
	// the report the figures come from: on screen from frame 1 (no empty stage, no counter).
	// QA r4 fix: the card sits in its final place (top of the left block) from frame 1; nothing moves when 1,694 lands under it
	const ra = ap(t, 0.1, 0.5);
	const fa = ap(t, T('received') - 0.2, 0.5); // with "received", 0.6 s before the number is spoken
	box(X0, 236, 680, 128, { alpha: ra, fill: C.surface2 });
	docIcon(X0 + 62, 300, 72, C.heading, ra);
	S.text('NCSC quarterly report', X0 + 118, 290, { size: 40, color: C.ink, alpha: ra, bg: C.surface2 });
	S.text('1 July to 30 September 2026', X0 + 118, 340, { kind: 'bodyReg', size: 40, color: C.ink2, alpha: ra, bg: C.surface2 });
	// D2: no count-up. 1,694 appears only at its true value, on its words (fade + slight scale)
	if (fa > 0.01) {
		const c = ctx(); c.save(); c.translate(X0, 524); const k = 0.94 + 0.06 * fa; c.scale(k, k);
		S.text('1,694', 0, 0, { kind: 'display', size: 170, color: C.accent, alpha: fa, tag: 'big' }); c.restore();
		S.text('incident reports to the NCSC', X0 + 6, 592, { size: 44, color: C.ink, alpha: fa });
	}
	pill('Busiest quarter in two years', X0, 620, { size: 40, alpha: ap(t, T('its busiest') - 0.1) });
	// ranked list: the headline states the one published count; rows carry no numbers (FACTS F2, F3)
	const X = 960, BW = 840;
	const la = ap(t, T('Phishing') - 0.15, 0.5);
	// QA r4 fix: the headline keeps 511 without repeating row 1's "Phishing"
	S.text('Most reported type: 511 incidents', X, 270, { size: 40, color: C.ink, alpha: la });
	const rows = [['1', 'Phishing', 'Phishing'], ['2', 'Scams and fraud', 'then scams']];
	rows.forEach(([rk, lab, w], i) => {
		const a = ap(t, T(w) - 0.15, 0.5);
		if (a < 0.01) return;
		const y = 290 + i * 112 + (1 - a) * 12;
		box(X, y, BW, 96, { alpha: a, fill: i ? '#FAF8F3' : C.surface });
		const cc = ctx(); cc.save(); cc.globalAlpha *= a; cc.beginPath(); cc.arc(X + 56, y + 48, 30, 0, 7); cc.fillStyle = i ? '#4F5B69' : C.accent; cc.fill(); cc.restore();
		S.text(rk, X + 56, y + 50, { kind: 'body', size: 40, color: '#FFFFFF', align: 'center', baseline: 'middle', alpha: a, bg: i ? '#4F5B69' : C.accent });
		S.text(lab, X + 110, y + 64, { size: 46, color: C.ink, alpha: a, bg: i ? '#FAF8F3' : C.surface });
	});
	// losses card: label on "Direct losses", the figure on its own words
	const da = ap(t, T('Direct') - 0.2);
	if (da > 0.01) {
		// STEER S2: the card arrives label-only at label height (no empty value slot), then grows as the figure lands
		const gr = S.ease.inOut(S.seg(t, T('$5.9') - 1.1, T('$5.9') - 0.65));
		box(X, 520, BW, lerp(88, 188, gr), { alpha: da });
		S.text('Direct losses reported, all incident types', X + 36, 578, { kind: 'bodyReg', size: 40, color: C.ink2, alpha: da, bg: C.surface });
		const va = ap(t, T('$5.9') - 0.8, 0.4); // lands in the pause right before "five point nine" so it still holds 2 s
		if (va > 0.01) S.text('$5.9 million', X + 36, 672 + (1 - va) * 10, { kind: 'display', size: 80, color: C.ink, alpha: va, bg: C.surface });
	}
	// D2: the dated source is on screen whenever a figure is (from frame 1)
	source('NCSC · Cyber Security Insights, Q3 2026 · published 25 Nov 2026', t, 0.1);
	edges(t, 's03');
}

// ---------- s04: five doors ----------
// [label, glyph, cue word]; labels use the narration's words
const DOORS = [['Texts', 'sms', 'texts,'], ['Emails', 'mail', 'emails,'], ['Phone calls', 'call', 'phone calls,'], ['Messaging apps', 'group', 'messaging'], ['Web pages', 'web', 'web pages.']];
function s04(t) {
	const T = (p, n) => cue('s04', p, n);
	header('How scams reach you', 'Five everyday doors', t, 2);
	DOORS.forEach(([label, g, word], i) => {
		const x = 120 + i * 340, w = 320;
		// last door lights just before its words so it is fully up 2 s before the cut (no tail time under the gap cap)
		const t0 = i === 4 ? T('apps') - 0.3 : T(word) - 0.15;
		const on = S.ease.out(S.seg(t, t0, t0 + 0.6));
		const enter = ap(t, 0.1 + i * 0.08, 0.5);
		const dy = (1 - enter) * 14;
		box(x, 250 + dy, w, 450, { alpha: enter, stroke: on > 0.5 ? C.accentLine : C.line, lw: on > 0.5 ? 3 : 2 });
		// closed doors are drawn in colour (not grey placeholders); each opens on its word
		door(x + w / 2, 392 + dy, 150, 230, on * 0.7, { fill: C.accent, alpha: enter });
		glyph(g, x + w / 2, 560 + dy, 64, C.accent);
		// label arrives with its tile (STEER S2); every label 40 px semibold; "Messaging apps" takes two lines to fit the tile
		const lines = label === 'Messaging apps' ? ['Messaging', 'apps'] : [label];
		lines.forEach((ln, k) => S.text(ln, x + w / 2, (lines.length > 1 ? 634 : 656) + k * 46 + dy, { size: 40, color: C.ink, align: 'center', alpha: enter }));
	});
	source('Own Your Online, Scams and fraud · NCSC alerts · checked 10 Dec 2026', t, 0.1);
	edges(t, 's04');
}

// fake login page (h 480 layout); every label >= 40 px (D5)
function loginPage(x, y, w, h, a, o = {}) {
	box(x, y, w, h, { alpha: a });
	const c = ctx();
	c.save(); c.globalAlpha *= a; S.rrect(x, y, w, 80, 22); c.fillStyle = '#ECE8E0'; c.fill(); c.fillRect(x, y + 50, w, 30); c.restore();
	for (let i = 0; i < 3; i++) { c.save(); c.globalAlpha *= a; c.beginPath(); c.arc(x + 34 + i * 26, y + 40, 8, 0, 7); c.fillStyle = '#C9C3B6'; c.fill(); c.restore(); }
	box(x + 110, y + 12, w - 136, 56, { fill: '#FFFFFF', stroke: '#DDD7CA', shadow: false, r: 28, alpha: a });
	if (o.url) S.text(o.url, x + 136, y + 54, { kind: 'bodyReg', size: 40, color: C.ink2, alpha: a, bg: '#FFFFFF' });
	// QA r4 fix: rows tightened so the "Log in" button (and the chip beside it) end >= 24 px above the card's bottom edge
	S.text(o.title || 'Log in to continue', x + 50, y + 140, { kind: 'display', size: 50, color: C.ink, alpha: a, bg: C.surface });
	['Email', 'Password'].forEach((lab, i) => {
		S.text(lab, x + 50, y + 198 + i * 104, { kind: 'bodyReg', size: 40, color: C.ink2, alpha: a, bg: C.surface });
		box(x + 50, y + 212 + i * 104, w - 100, 52, { fill: '#FAF8F3', stroke: '#CFC8BA', shadow: false, r: 10, alpha: a });
	});
	box(x + 50, y + 388, 220, 62, { fill: C.accent, stroke: null, shadow: false, r: 12, alpha: a });
	S.text('Log in', x + 160, y + 433, { size: 40, color: '#FFFFFF', align: 'center', alpha: a, bg: C.accent });
}

// message bubble with a visibly fake link line (underlined, .example domain); returns height
const LB = { size: 40, lh: 44, pad: 16 };
function linkBubbleH(msg, maxW) { return (S.wrap(msg, 'bodyReg', LB.size, maxW - LB.pad * 2).length + 1) * LB.lh + LB.pad * 1.5; }
function linkBubble(msg, link, x, y, maxW, a) {
	const { size, lh, pad } = LB;
	const lines = S.wrap(msg, 'bodyReg', size, maxW - pad * 2);
	const h = linkBubbleH(msg, maxW);
	const fill = '#E3EEF6';
	const c = ctx();
	c.save(); c.globalAlpha *= a; S.rrect(x, y, maxW, h, 24); c.fillStyle = fill; c.fill(); c.restore();
	lines.forEach((ln, i) => S.text(ln, x + pad, y + pad * 0.7 + size * 0.85 + i * lh, { kind: 'bodyReg', size, color: C.ink, alpha: a, bg: fill, tag: 'bubble' }));
	const ly = y + pad * 0.7 + size * 0.85 + lines.length * lh;
	S.text(link, x + pad, ly, { kind: 'bodyReg', size, color: C.accent, alpha: a, bg: fill, tag: 'bubble' });
	c.save(); c.font = S.font('bodyReg', size); const lw = c.measureText(link).width; c.globalAlpha *= a;
	c.strokeStyle = C.accent; c.lineWidth = 2; c.beginPath(); c.moveTo(x + pad, ly + 6); c.lineTo(x + pad + lw, ly + 6); c.stroke(); c.restore();
	return h;
}

// polish N1: a portrait phone (470 x 494, ends y 710) at its final place from the first frame, holding ALL its messages.
// Messages not yet spoken are dimmed (40 %); each brightens and takes an accent outline on its words (old cue times).
const PH = { x: 120, y: 216, w: 470, h: 494, dim: 0.4 };
function hiOutline(x, y, w, h, a, r = 24) {
	if (a <= 0.01) return;
	const c = ctx(); c.save(); c.globalAlpha *= a; S.rrect(x - 2, y - 2, w + 4, h + 4, r + 2); c.lineWidth = 4; c.strokeStyle = C.accent; c.stroke(); c.restore();
}
// emphasis of message i: e = 0 (dim) -> 1 (bright) at cue[i]; the outline holds until the next message's cue
const emph = (t, cues, i) => ap(t, cues[i], 0.35);
const ring = (t, cues, i) => emph(t, cues, i) * (i + 1 < cues.length ? 1 - ap(t, cues[i + 1], 0.35) : 1);

// ---------- s05: texts and emails ----------
function s05(t) {
	const T = (p, n) => cue('s05', p, n);
	header('Texts and emails', 'The message wants a click', t, 2);
	// phone and its messages arrive together on "A message" (STEER S2: no empty phone screen)
	const pa = ap(t, Math.max(0, T('message') - 0.45), 0.4);
	// polish N1: two-line bubbles (message + fake link) so all three fit a portrait screen at 40 px
	const msgs = [['Parcel is waiting', 'parcel-nz.example'], ['Unpaid toll', 'toll-pay.example'], ['Account: act now', 'acct-help.example']];
	const cues = [T('message') - 0.45, T('toll') - 0.4, T('action.') - 0.4];
	S.phone(PH.x, PH.y, PH.w, PH.h, (c, x, y, w, h) => {
		const bw = w - 40, GAP = 16;
		let yy = y + 56; // notch ends at y + 32: 24 px clear; last bubble ends ~28 px above the screen edge
		msgs.forEach(([m, link], i) => {
			const e = emph(t, cues, i);
			const bh = linkBubble(m, link, x + 20, yy, bw, lerp(PH.dim, 1, e));
			hiOutline(x + 20, yy, bw, bh, ring(t, cues, i));
			yy += bh + GAP;
		});
	}, { alpha: pa });
	// polish N4: the chip sits on the phone's top-right shoulder, 16 px from the phone and > 400 px from the login page
	pill('Examples', PH.x + PH.w + 16, PH.y, { size: 40, fill: '#EDEAE3', color: C.ink2, alpha: pa });
	// arrow + fake login page (address bar shows the same fake domain as message 3)
	const la = ap(t, T('link') - 0.15, 0.6);
	if (la > 0.01) {
		glyph('arrow', (PH.x + PH.w + 1040) / 2, 500, 90, C.accent, { alpha: la });
		loginPage(1040 + (1 - la) * 30, 230, 760, 480, la, { url: 'acct-help.example/login' });
		pill('Fake login page', 1770, 614, { size: 40, align: 'right', fill: RED.bg, color: RED.fg, stroke: RED.bd, alpha: ap(t, T('page') - 0.1) });
	}
	source('Own Your Online · Phishing emails, Text message scams · checked 10 Dec 2026', t, 0.1);
	edges(t, 's05');
}

// ---------- s06: calls ----------
function s06(t) {
	const T = (p, n) => cue('s06', p, n);
	header('Phone calls', 'The caller borrows a name you trust', t, 2);
	const names = [['Tech company', 'tech'], ['Phone provider', 'phone provider,'], ['Police', 'Police,'], ['NCSC', 'NCSC.']];
	let cur = 'Unknown caller';
	names.forEach(([n, w]) => { if (t >= T(w) - 0.1) cur = n; });
	S.phone(200, 230, 420, 470, (c, x, y, w, h) => {
		c.fillStyle = C.dark; c.fillRect(x, y, w, h);
		S.text('Incoming call', x + w / 2, y + 100, { kind: 'bodyReg', size: 40, color: '#D7DEE6', align: 'center', bg: C.dark });
		S.text(cur, x + w / 2, y + 200, { size: 44, color: '#FFFFFF', align: 'center', bg: C.dark });
		c.save(); c.beginPath(); c.arc(x + w * 0.27, y + h - 100, 42, 0, 7); c.fillStyle = '#C0392B'; c.fill();
		c.beginPath(); c.arc(x + w * 0.73, y + h - 100, 42, 0, 7); c.fillStyle = '#2F8F4E'; c.fill(); c.restore();
		glyph('call', x + w * 0.27, y + h - 100, 44, '#FFFFFF'); glyph('call', x + w * 0.73, y + h - 100, 44, '#FFFFFF');
	}, { alpha: ap(t, 0, 0.3) });
	// the label comes in with its first name (D6: no heading before its content)
	S.text('Claims to be:', 760, 290, { size: 40, color: C.ink2, alpha: ap(t, T('tech') - 0.15, 0.45) });
	names.forEach(([n, w], i) => {
		const a = ap(t, T(w) - 0.15, 0.45);
		pill(n, 760 + (i % 2) * 420, 318 + Math.floor(i / 2) * 90, { size: 40, fill: C.surface, stroke: C.line, color: C.ink, alpha: a });
	});
	// remote access card on "Some ask" so it holds > 3 s
	const ra = ap(t, T('Some') - 0.1, 0.55);
	if (ra > 0.01) {
		box(760, 505 + (1 - ra) * 14, 1040, 190, { alpha: ra, fill: RED.bg, stroke: RED.bd });
		glyph('remote', 860, 600 + (1 - ra) * 14, 100, RED.solid);
		S.text('“Let me connect to your computer”', 950, 587 + (1 - ra) * 14, { size: 40, color: C.ink, alpha: ra, bg: RED.bg });
		S.text('Remote access request', 950, 652 + (1 - ra) * 14, { size: 40, color: RED.fg, alpha: ra, bg: RED.bg });
	}
	source('Own Your Online, checked 10 Dec 2026 · NCSC alerts, published 17 and 29 Jul 2026', t, 0.1);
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
// compact chat bubble (40 px, 44 px lines, like linkBubble); width hugs the text; returns { w, h }
function chatBubble(str, x, y, maxW, a, fill = '#FFFFFF') {
	const size = 40, lh = 44, pad = 16;
	const lines = S.wrap(str, 'bodyReg', size, maxW - pad * 2);
	const c = ctx(); c.save(); c.font = S.font('bodyReg', size);
	const w = Math.min(maxW, Math.max(...lines.map((l) => c.measureText(l).width)) + pad * 2); c.restore();
	const h = lines.length * lh + pad * 1.5;
	c.save(); c.globalAlpha *= a; S.rrect(x, y, w, h, 24); c.fillStyle = fill; c.fill(); c.restore();
	lines.forEach((ln, i) => S.text(ln, x + pad, y + pad * 0.7 + size * 0.85 + i * lh, { kind: 'bodyReg', size, color: C.ink, alpha: a, bg: fill, tag: 'bubble' }));
	return { w, h };
}
function s07(t) {
	const T = (p, n) => cue('s07', p, n);
	header('Messaging apps', 'Busy groups, fake investors', t, 2);
	const BOT = '#9AA6B2', BAND = '#E7EEF3';
	// polish N1: portrait phone (same frame as s05) at its final place from the first frame, holding the group header,
	// member dots and BOTH messages; a message not yet spoken is dimmed, and brightens + takes an accent outline on its words
	const B1 = 'Install our app', B2 = 'Turn on ‘Install unknown apps’';
	const cues = [T('push') - 0.4, T('ask you') - 0.4];
	S.phone(PH.x, PH.y, PH.w, PH.h, (c, x, y, w, h) => {
		c.fillStyle = BAND; c.fillRect(x, y, w, 222);
		S.text('Investment tips', x + 28, y + 84, { size: 40, color: C.ink, bg: BAND }); // cap top 24 px below the notch
		S.text('Group chat', x + 28, y + 130, { kind: 'bodyReg', size: 40, color: C.ink2, bg: BAND });
		// member dots: grey = bot accounts, blue = real people (legend on the right); present with the group (STEER S2)
		for (let i = 0; i < 5; i++) {
			c.save(); c.beginPath(); c.arc(x + 42 + i * 36, y + 184, 13, 0, 7); c.fillStyle = i === 1 ? C.accent : BOT; c.fill(); c.restore();
		}
		// polish N4: the "Examples" chip lives in the phone's header, on the member row
		pill('Examples', x + w - 20, y + 184 - 29, { size: 32, align: 'right', fill: '#FFFFFF', color: C.ink2 });
		let yy = y + 236;
		[B1, B2].forEach((str, i) => {
			const e = emph(t, cues, i);
			const { w: bw, h: bh } = chatBubble(str, x + 20, yy, w - 40, lerp(PH.dim, 1, e));
			hiOutline(x + 20, yy, bw, bh, ring(t, cues, i));
			yy += bh + 10;
		});
	}, { alpha: ap(t, 0, 0.3) });
	// right column, top: who is in the group (with the dot legend)
	const ba = ap(t, T('investment') - 0.1, 0.5);
	if (ba > 0.01) {
		box(960, 240, 840, 160, { alpha: ba });
		pill('Mostly bots', 1000, 256, { size: 40, fill: AMBER.bg, color: AMBER.fg, stroke: AMBER.bd, alpha: ba });
		const c = ctx();
		[[BOT, 'Bot accounts', 1000], [C.accent, 'Real people', 1360]].forEach(([col, lab, lx]) => {
			c.save(); c.globalAlpha *= ba; c.beginPath(); c.arc(lx + 15, 365, 15, 0, 7); c.fillStyle = col; c.fill(); c.restore();
			S.text(lab, lx + 42, 379, { kind: 'bodyReg', size: 40, color: C.ink, alpha: ba, bg: C.surface });
		});
	}
	// settings card
	const sa = ap(t, T('change a setting') - 0.4, 0.5);
	if (sa > 0.01) {
		box(960, 414, 840, 134, { alpha: sa });
		S.text('Settings', 1000, 460, { kind: 'bodyReg', size: 40, color: C.ink2, alpha: sa, bg: C.surface });
		S.text('Install unknown apps', 1000, 522, { size: 44, color: C.ink, alpha: sa, bg: C.surface });
		// a nudge that never flips it
		const nudge = Math.sin(S.clamp((t - T('change a setting')) / 1.2, 0, 1) * Math.PI) * 0.18;
		toggle(1650, 449, nudge, sa);
		S.text('Off', 1626, 495, { size: 40, color: C.ink2, align: 'right', alpha: sa, bg: C.surface });
	}
	// the one action, spoken: "That setting is off by default. Leave it off." (FACTS F12)
	// the card holds one centred line; when "Leave it off." comes in, line 1 moves up to make room (no empty half)
	const ga = ap(t, T('That setting') - 0.15, 0.5);
	if (ga > 0.01) {
		box(960, 562, 840, 144, { fill: GREEN.bg, stroke: GREEN.bd, alpha: ga });
		glyph('check', 1030, 634, 70, GREEN.solid);
		const l2 = ap(t, T('Leave') - 0.85, 0.45); // in the pause after "default.", so it holds 2 s before the dip
		S.text('Off by default.', 1090, lerp(649, 620, l2), { size: 44, color: GREEN.fg, alpha: ga, bg: GREEN.bg });
		S.text('Leave it off.', 1090, 678 + (1 - l2) * 8, { size: 44, color: GREEN.fg, alpha: ga * l2, bg: GREEN.bg });
	}
	source('NCSC alert · Investment scam linked to remote access · published 18 Aug 2025', t, 0.1);
	edges(t, 's07');
}

// ---------- s08: fake verify page ----------
function s08(t) {
	const T = (p, n) => cue('s08', p, n);
	header('Web pages', 'A fake “verify you are human” check', t, 2);
	const wa = ap(t, 0, 0.3);
	box(120, 240, 1180, 460, { alpha: wa });
	const c = ctx();
	c.save(); c.globalAlpha *= wa; S.rrect(120, 240, 1180, 76, 22); c.fillStyle = '#ECE8E0'; c.fill(); c.fillRect(120, 286, 1180, 30); c.restore();
	for (let i = 0; i < 3; i++) { c.save(); c.globalAlpha *= wa; c.beginPath(); c.arc(156 + i * 28, 278, 9, 0, 7); c.fillStyle = '#C9C3B6'; c.fill(); c.restore(); }
	box(260, 250, 900, 58, { fill: '#FFFFFF', stroke: '#DDD7CA', shadow: false, r: 29, alpha: wa });
	S.text('garden-club.example', 290, 293, { kind: 'bodyReg', size: 40, color: C.ink2, alpha: wa, bg: '#FFFFFF' });
	// an ordinary (example) site behind the fake check, so the window is never blank
	const ca = ap(t, T('“verify') - 0.3, 0.5);
	const dim = Math.max(ca, S.ease.inOut(S.seg(t, T('copy') - 0.4, T('copy') + 0.2)));
	// QA r4 fix: behind the pop-up the page is blurred and dimmed to ~10 % (no readable fragments around the modal)
	const pa = wa * (1 - 0.9 * dim);
	c.save(); if (dim > 0.01) c.filter = `blur(${(7 * dim).toFixed(2)}px)`;
	S.text('Garden club news', 170, 385, { kind: 'display', size: 56, color: C.ink, alpha: pa, bg: C.surface });
	box(170, 420, 420, 240, { fill: '#DCE8D5', stroke: null, shadow: false, r: 16, alpha: pa });
	glyph('leaf', 380, 540, 110, '#5E8A4E', { alpha: pa });
	// real (invented, example) page text, not grey placeholder bars (STEER S2)
	['Spring working bee', 'Saturday at the community hall.', 'Bring gloves and a trowel.', 'Seedling swap after lunch.'].forEach((ln, i) =>
		S.text(ln, 630, 455 + i * 56, { kind: i ? 'bodyReg' : 'body', size: 40, color: i ? C.ink2 : C.ink, alpha: pa, bg: C.surface }));
	c.restore();
	// stage 1: checkbox card; stage 2: instruction panel. QA r4 fix: one modal frame that resizes, and its contents swap in
	// sequence (old text fully out by "copy" - 0.27 s, new text in from "copy" - 0.25 s): never two text layers at once
	const tc = T('copy');
	const geo = S.ease.inOut(S.seg(t, tc - 0.3, tc - 0.05));
	const oldA = ca * (1 - S.ease.inOut(S.seg(t, tc - 0.45, tc - 0.27)));
	const newA = S.ease.inOut(S.seg(t, tc - 0.25, tc + 0.1));
	if (ca > 0.01) box(330, lerp(400, 380, geo), 760, lerp(170, 240, geo), { alpha: ca, fill: '#FAF8F3', stroke: '#CFC8BA' });
	if (oldA > 0.01) {
		box(380, 450, 70, 70, { alpha: oldA, fill: '#FFFFFF', stroke: '#8C95A0', shadow: false, r: 8, lw: 3 });
		S.text('Verify you are human', 490, 500, { size: 44, color: C.ink, alpha: oldA, bg: '#FAF8F3' });
	}
	if (newA > 0.01) {
		// the fake page's instruction, complete: no command shown (no how-to detail), just its copy button
		S.text('To prove you are human:', 370, 440, { kind: 'bodyReg', size: 40, color: C.ink2, alpha: newA, bg: '#FAF8F3' });
		S.text('Copy this command and run it', 370, 498, { size: 40, color: C.ink, alpha: newA, bg: '#FAF8F3' });
		box(370, 526, 360, 70, { fill: C.accent, stroke: null, shadow: false, r: 12, alpha: newA });
		S.text('Copy command', 550, 575, { size: 40, color: '#FFFFFF', align: 'center', alpha: newA, bg: C.accent });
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
	source('NCSC alert · Compromised websites serving ClickFix pages · published 2 Sep 2026', t, 0.1);
	edges(t, 's08');
}

// ---------- s09: same tells ----------
const MC = { x: 410, w: 1100 }; // s09 message card
function s09(t) {
	const T = (p, n) => cue('s09', p, n);
	header('Spotting the tells', 'Different doors, same tells', t, 3);
	// five doors: big row on frame 1, then shrink into a compact strip that stays above the message
	const m = S.ease.inOut(S.seg(t, T('same') - 0.2, T('same') + 0.8));
	DOORS.forEach(([label, g], i) => {
		const big = { x: 420 + i * 270, y: 380, s: 160 }, small = { x: 700 + i * 130, y: 292, s: 90 };
		const x = lerp(big.x, small.x, m), y = lerp(big.y, small.y, m), s = lerp(big.s, small.s, m);
		const a = ap(t, 0.05 + i * 0.06, 0.4);
		box(x - s / 2, y - s / 2, s, s, { alpha: a, r: lerp(22, 16, m) });
		glyph(g, x, y, s / 2, C.accent);
		// a short line from each door into the message card
		if (m > 0.6) { const c = ctx(); c.save(); c.globalAlpha = a * S.clamp((m - 0.6) / 0.4, 0, 1); c.strokeStyle = C.accentLine; c.lineWidth = 3; c.beginPath(); c.moveTo(x, y + s / 2 + 4); c.lineTo(lerp(x, 960, 0.35), 364); c.stroke(); c.restore(); }
	});
	const ma = S.ease.out(S.seg(t, T('same') + 0.4, T('same') + 1.1));
	if (ma > 0.01) {
		box(MC.x, 366, MC.w, 132, { alpha: ma });
		S.text('Action required: confirm your details', MC.x + 40, 448, { size: 44, color: C.ink, alpha: ma, bg: C.surface });
		pill('Example', MC.x + MC.w - 36, 396, { size: 40, align: 'right', fill: '#EDEAE3', color: C.ink2, alpha: ma });
	}
	const chips = [['Click', 'click,'], ['Log in', 'log in,'], ['Pay', 'pay,'], ['Install', 'install'], ['Change a setting', 'change']];
	const c = ctx(); c.save(); c.font = S.font('body', 40);
	const ws = chips.map(([s]) => c.measureText(s).width + 52); c.restore();
	// chips start at the message card's left edge (aligned, not overhanging it)
	const gap = (MC.w - ws.reduce((a, b) => a + b, 0)) / (chips.length - 1);
	let x = MC.x;
	chips.forEach(([s, w], i) => {
		const a = ap(t, T(w) - 0.15, 0.4);
		pill(s, x, 524 + (1 - a) * 12, { size: 40, fill: C.accent, color: '#FFFFFF', alpha: a });
		x += ws[i] + Math.min(28, gap);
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
	header('Spotting the tells', 'It may even use your name', t, 3);
	// message card starts centred, moves right when the breach folder comes in.
	// QA r4 fix: it finishes moving (in the pause before "Details") before the breach card fades in: no overlap
	const sl = S.ease.inOut(S.seg(t, T('Details') - 1.05, T('Details') - 0.35));
	const c = ctx();
	c.save(); c.font = S.font('body', 48); const wHi = c.measureText('Hi ').width, wJo = c.measureText('Jo').width, wRest = c.measureText(', your account is on hold.').width; c.restore();
	const MW = Math.round(wHi + wJo + wRest + 80); // QA r4 fix: the message card fits its line (no empty right half)
	const MX = lerp((1920 - MW) / 2, 760, sl);
	const ma = ap(t, 0, 0.4);
	box(MX, 240, MW, 215, { alpha: ma });
	pill('Example', MX + 40, 258, { size: 40, fill: '#EDEAE3', color: C.ink2, alpha: ma });
	const hi = ap(t, T('name.') - 0.1, 0.4);
	const jx0 = MX + 40 + wHi - 6;
	box(jx0, 346, wJo + 14, 64, { fill: AMBER.bg, stroke: AMBER.bd, shadow: false, r: 10, alpha: hi });
	S.text('Hi', MX + 40, 393, { size: 48, color: C.ink, alpha: ma, bg: C.surface });
	S.text('Jo', MX + 40 + wHi, 393, { size: 48, color: AMBER.fg, alpha: ma, bg: hi > 0.5 ? AMBER.bg : C.surface });
	S.text(', your account is on hold.', MX + 40 + wHi + wJo, 393, { size: 48, color: C.ink, alpha: ma, bg: C.surface });
	// breach folder. QA r4 fix: the card fits its content (title row + one row of chips, same height as the message card);
	// "name" is the last chip so the arrow runs straight from it to "Jo"
	const fa = ap(t, T('Details') - 0.2, 0.45);
	if (fa > 0.01) {
		c.save(); c.font = S.font('body', 40); const cw = ['email', 'phone', 'name'].map((s) => c.measureText(s).width + 52); c.restore();
		const BWd = 40 + cw.reduce((p, q) => p + q, 0) + 2 * 14 + 40;
		box(120, 240, BWd, 215, { alpha: fa, fill: '#FAF8F3' });
		glyph('folder', 184, 292, 64, C.heading);
		S.text('Old data breach', 236, 308, { size: 44, color: C.ink, alpha: fa, bg: '#FAF8F3' });
		let nameR = 0, cx0 = 160;
		['email', 'phone', 'name'].forEach((s, i) => {
			const a = ap(t, T('Details') - 0.2 + i * 0.06, 0.45); // chips arrive with the folder (STEER S2)
			const nm = s === 'name';
			const pw = pill(s, cx0, 354, { size: 40, fill: nm ? AMBER.bg : '#EDEAE3', color: nm ? AMBER.fg : C.ink, stroke: nm ? AMBER.bd : null, alpha: a });
			cx0 += pw + 14;
			if (nm) nameR = cx0 - 14;
		});
		// dashed arrow from the "name" chip to the "Jo" highlight (its bottom-left corner)
		const ar = S.ease.out(S.seg(t, T('make') - 0.2, T('make') + 0.5));
		if (ar > 0.01) {
			const x0 = nameR + 10, y0 = 390, x1 = jx0 + 6, y1 = 414;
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
	S.text('Breach details make scams feel real', 120, 585, { kind: 'display', size: 56, color: C.accent, alpha: ra, maxW: 1680 });
	source('Own Your Online, Phishing, checked 10 Dec 2026 · NCSC, published 17 Jul 2026', t, 0.1); // QA r4: from the first card
	edges(t, 's10');
}

// ---------- s11: stop, check another way ----------
function s11(t) {
	const T = (p, n) => cue('s11', p, n);
	header('What to do', 'Stop. Check another way.', t, 4);
	photo(IMG.call, 1240, 230, 560, 470, { scale: 1 + 0.03 * S.seg(t, 0, dur('s11')), alpha: ap(t, 0, 0.35) });
	const ma = ap(t, 0, 0.4);
	// QA r4 fix: the example card hugs its text; "Don't use these" lands outside it, to its right
	const EW = (() => { const c = ctx(); c.save(); c.font = S.font('body', 40); const w = c.measureText('Or call us on 0800 ••• •••').width; c.restore(); return Math.round(w) + 90; })();
	box(120, 240, EW, 228, { alpha: ma });
	pill('Example', 160, 258, { size: 40, fill: '#EDEAE3', color: C.ink2, alpha: ma });
	S.text('Tap this link', 160, 386, { size: 40, color: C.accent, alpha: ma, bg: C.surface });
	S.text('Or call us on 0800 ••• •••', 160, 444, { size: 40, color: C.accent, alpha: ma, bg: C.surface });
	const x1 = S.ease.out(S.seg(t, T('Don’t') - 0.1, T('Don’t') + 0.5));
	const x2 = S.ease.out(S.seg(t, T('number in') - 0.1, T('number in') + 0.5));
	const c = ctx();
	c.save(); c.strokeStyle = RED.solid; c.lineWidth = 7; c.lineCap = 'round';
	c.font = S.font('body', 40); const w1 = c.measureText('Tap this link').width + 20, w2 = c.measureText('Or call us on 0800 ••• •••').width + 20;
	if (x1 > 0) { c.beginPath(); c.moveTo(150, 373); c.lineTo(150 + w1 * x1, 373); c.stroke(); }
	if (x2 > 0) { c.beginPath(); c.moveTo(150, 431); c.lineTo(150 + w2 * x2, 431); c.stroke(); }
	c.restore();
	if (x2 > 0.9) pill('Don’t use these', 120 + EW + 36, 372, { size: 40, fill: RED.bg, color: RED.fg, stroke: RED.bd, alpha: ap(t, T('number in') + 0.3) });
	[['bank', 'Your bank’s app', 'Open', 0.15], ['call', 'Their usual number', 'or call', 0.6]].forEach(([g, s, w, lead], i) => {
		const a = ap(t, T(w) - lead, 0.45);
		const x = 120 + i * 540;
		box(x, 496 + (1 - a) * 12, 520, 190, { fill: GREEN.bg, stroke: GREEN.bd, alpha: a });
		glyph(g, x + 60, 591 + (1 - a) * 12, 72, GREEN.solid);
		S.text(s, x + 110, 605 + (1 - a) * 12, { size: 40, color: GREEN.fg, alpha: a, bg: GREEN.bg });
	});
	source('Own Your Online, Quick steps, checked 10 Dec 2026 · NCSC, published 17 Jul 2026', t, 0.1);
	edges(t, 's11'); // photo -> cream: soft dip
}

// ---------- s12: bank never asks; already paid ----------
function s12(t) {
	const T = (p, n) => cue('s12', p, n);
	// QA r4 fix: s12 gets a serif heading like every other content scene; the content moves down to make room (ends y 708)
	header('What to do', 'When it’s about your bank', t, 4);
	const a = ap(t, 0, 0.4);
	box(120, 230, 1680, 240, { alpha: a });
	glyph('bank', 250, 350, 140, C.accent);
	S.text('Your bank will never ask for', 380, 326, { kind: 'display', size: 64, color: C.ink, alpha: a, bg: C.surface });
	S.text('your password by text or phone.', 380, 412, { kind: 'display', size: 64, color: C.ink, alpha: a, bg: C.surface });
	pill('Anyone can be caught out', 120, 494, { size: 40, alpha: ap(t, T('Anyone') - 0.15) });
	const r = ap(t, T('If you') - 0.15, 0.5);
	if (r > 0.01) {
		box(120, 592 + (1 - r) * 12, 1680, 116, { fill: GREEN.bg, stroke: GREEN.bd, alpha: r });
		glyph('call', 200, 650 + (1 - r) * 12, 64, GREEN.solid);
		S.text('Already paid? Call your bank now.', 260, 667 + (1 - r) * 12, { size: 48, color: GREEN.fg, alpha: r, bg: GREEN.bg });
	}
	source('Own Your Online, checked 10 Dec 2026 · CERT NZ alert, published 8 Aug 2023', t, 0.1);
	edges(t, 's12');
}

// ---------- s13: do this week (D4 closing layout, shared by lessons 1-3) ----------
function s13(t) {
	const T = (p, n) => cue('s13', p, n);
	header('This week', 'Three things to do this week', t, 4, { allDone: true });
	// item 1 comes in on "This week, agree..." with the heading; 2 and 3 on their words; each card arrives complete
	const items = [['Agree a check-back rule with family', 'This week:'], ['Log in through apps or bookmarks', 'Log in'], ['Forward scam texts, free, to 7726', 'forward']];
	items.forEach(([s, w], i) => {
		const a = i ? ap(t, T(w) - 0.15, 0.5) : ap(t, 0.15, 0.5);
		const y = 230 + i * 128, dy = (1 - a) * 12;
		box(120, y + dy, 1160, 112, { alpha: a });
		const c = ctx(); c.save(); c.globalAlpha *= a; c.beginPath(); c.arc(190, y + 56 + dy, 36, 0, 7); c.fillStyle = C.accent; c.fill(); c.restore();
		S.text(String(i + 1), 190, y + 58 + dy, { kind: 'display', size: 46, color: '#FFFFFF', align: 'center', baseline: 'middle', alpha: a, bg: C.accent });
		S.text(s, 256, y + 72 + dy, { size: 44, color: C.ink, alpha: a, bg: C.surface });
	});
	// next lesson card: x 1360 w 440 y 230-598, title + padlock, on "Next," and held to the end
	const n = ap(t, T('Next,') - 0.15, 0.5);
	if (n > 0.01) {
		box(1360, 230, 440, 368, { fill: C.accentSoft, stroke: C.accentLine, alpha: n });
		S.text('Next lesson', 1400, 300, { size: 40, color: C.accent, alpha: n, bg: C.accentSoft });
		S.text('Lock your', 1400, 374, { kind: 'display', size: 56, color: C.ink, alpha: n, bg: C.accentSoft });
		S.text('accounts', 1400, 436, { kind: 'display', size: 56, color: C.ink, alpha: n, bg: C.accentSoft });
		glyph('lock', 1444, 530, 64, C.accent, { alpha: n, bg: C.accentSoft });
	}
	// D4: disclaimer Inter regular 40 px #2B333D at x 120 baseline 700; logo right 1800 / bottom 700; dated summary source in the band
	S.text('General information, not professional security advice.', 120, 700, { kind: 'bodyReg', size: 40, color: '#2B333D', alpha: ap(t, 0.15) });
	source('CERT NZ and NCSC alerts · Own Your Online · DIA 7726 · checked 10 Dec 2026', t, 0.15);
	logo(1800, 700, 170, ap(t, 0.15));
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
