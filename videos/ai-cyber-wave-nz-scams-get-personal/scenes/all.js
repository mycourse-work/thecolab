// Lesson 2 "Scams get personal": 15 scenes (r5 steer: s06b = the incident chart, split from s06 for its own source). Words on screen come from vo/clips.py and FACTS.md only.
// r3 (11 Dec 2026): dated source lines under the headline, logo only on the end card, no blank first frames,
// cards on their words, no unspoken cards (matches lesson 1).
// r5 (SPEC-r5): title card first (s01), then text message (s02), voice message (s03); see qa fixlog-r5.
// r5 steer (SPEC-r5 8): no meaningful text under 40 px (the 30 px course kicker and the phone's 9:41 status bar are
// decorative), cards sized to content, one source per scene.
// r4 (SPEC-v2 template, lesson 1 = canonical): kicker "THE AI WAVE · LESSON 2" on every content scene, 42 px
// one-line sources "Publisher · Short page · date" in the reserved band (W.SOURCE_Y), containers arrive with
// their content, title/end cards drawn by W.titleCard / W.endCard (same layout as lesson 1).
import * as W from '../lib/wave.js';
const { S, E, C, ease, seg, appear, clamp, lerp, RED, GREEN, AMBER } = W;
const LESSON = 2, KICK = W.kicker(LESSON); // chapter dots (3) stay; the kicker is the same on every content scene
const img = (f) => E.loadImage(`../assets/img/${f}`);
const SC = {};
// r5 steer (SPEC-r5 8.5): one source line per scene, "published <date>" for dated publications
const CTR = 'NCSC NZ · Cyber Threat Report 2026 · published Sep 2026';
const FBI = 'FBI · Public service announcement · published 3 Dec 2024';
const DFI = 'NCSC NZ · Deepfakes insight · published Q1 2025';

// phone frame with screen callback
function phone(x, y, w, h, a, fn) {
	const ctx = S.getCtx();
	ctx.save(); ctx.globalAlpha *= a;
	ctx.shadowColor = 'rgba(38,51,65,0.16)'; ctx.shadowBlur = 36; ctx.shadowOffsetY = 12;
	S.rrect(x, y, w, h, 50); ctx.fillStyle = '#3A4654'; ctx.fill(); ctx.shadowColor = 'transparent';
	S.rrect(x + 9, y + 9, w - 18, h - 18, 42); ctx.fillStyle = '#FFFFFF'; ctx.fill();
	// status bar: time left, signal and battery right, camera notch centre
	S.rrect(x + w / 2 - 54, y + 20, 108, 26, 13); ctx.fillStyle = '#3A4654'; ctx.fill();
	ctx.fillStyle = C.ink2;
	for (let i = 0; i < 4; i++) ctx.fillRect(x + w - 118 + i * 10, y + 42 - (i + 1) * 5, 6, (i + 1) * 5);
	ctx.lineWidth = 2; ctx.strokeStyle = C.ink2; S.rrect(x + w - 72, y + 24, 36, 18, 5); ctx.stroke();
	ctx.fillRect(x + w - 69, y + 27, 24, 12);
	ctx.restore();
	// r6: the "9:41" placeholder clock is gone (review: placeholder look)
	fn(x + 9, y + 52, w - 18, h - 61);
}
function bubble(x, y, w, lines, a, o = {}) {
	const ctx = S.getCtx(); const size = o.size || 38, lh = size * 1.28, h = lines.length * lh + 44;
	ctx.save(); ctx.globalAlpha *= a; S.rrect(x, y, w, h, 28); ctx.fillStyle = o.fill || '#E9EDF1'; ctx.fill(); ctx.restore();
	lines.forEach((ln, i) => S.text(ln, x + 28, y + 22 + size * 0.85 + i * lh, { size, color: o.color || C.ink, alpha: a, bg: o.fill || '#E9EDF1' }));
	return h;
}
function wave(x, y, w, h, t, a, col) {
	const ctx = S.getCtx(); ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = col;
	const n = 20, bw = (w / n) * 0.55;
	for (let i = 0; i < n; i++) {
		const amp = (0.25 + 0.75 * Math.abs(Math.sin(i * 1.7 + t * 5))) * h;
		S.rrect(x + i * (w / n), y + (h - amp) / 2, bw, amp, bw / 2); ctx.fill();
	}
	ctx.restore();
}

// r5 (SPEC-r5 1): the title card is scene 1 (cold open on "This lesson: ..."), fully drawn at alpha 1 on frame 0
// (the poster/thumbnail). Kicker, two-line title, ONE subtitle line, photo right; no pill, no source line.
SC.s01 = {
	async setup() { return { im: await img('listening.jpg') }; },
	render(t, k, st) {
		W.photo(st.im, ...W.TITLE.photo, t, k.D, { fx: 0.55 });
		W.titleCard(LESSON, 'Scams get', 'personal', t, { sub: 'The habits that stop AI-made scams.', subA: 1 });
	},
};

// s02 the "Hi Mum" text (was s01 before r5)
SC.s02 = {
	render(t, k) {
		W.header(KICK, 'A text you may have seen', t, 1);
		W.source('CERT NZ (now part of NCSC) · “Mum I dropped my phone” · published 8 Aug 2023', t); // alert pre-dates the 2024 merger; r5 steer: "alert" cut so "published" fits one line
		const a = 1; // phone on screen, fully opaque, from frame 0
		// r6b (QA thin stage): while the phone is the only element it sits centred in the stage, then slides to the left
		// column (0.4 s) just before the "2023" block fades in on its word (nothing shown early)
		const nz = k.at('New Zealanders'), mv2 = ease.inOut(seg(t, nz - 0.55, nz - 0.15));
		const px2 = lerp((1920 - 560) / 2, 220, mv2);
		phone(px2, 300, 560, 440, a, (x, y, w) => { // r4: y 300 keeps the phone shadow out of the source band
			// r5: "Unknown number" (was a "+64 2X ..." placeholder); all screen text 40 px (steer), the "Text message" line cut
			S.text('Unknown number', x + w / 2, y + 44, { size: 40, color: C.ink, align: 'center', alpha: a, bg: '#FFFFFF' });
			// r5c QA (steer 2): both bubbles from frame 0: they are one message, read in one breath, so the phone
			// never shows an empty lower screen waiting for bubble 2
			bubble(x + 30, y + 62, 482, ['Hi Mum, I dropped', 'my phone.'], 1, { size: 40 });
			bubble(x + 30, y + 222, 482, ['This is my new', 'number.'], 1, { size: 40 });
		});
		S.text('Illustrative message', px2 + 280, 790, { size: 40, color: C.ink2, align: 'center', alpha: a });
		// the whole statement (with its year) enters together on "New Zealanders": no pre-allocated hole
		const c = appear(t, nz - 0.1, 0.4);
		S.text('Sent to New Zealanders', 900, 440, { size: 44, color: C.ink2, alpha: c });
		S.text('since at least', 900, 500, { size: 44, color: C.ink2, alpha: c });
		S.text('2023', 900, 680, { kind: 'display', size: 180, color: C.accent, alpha: c });
		W.end();
	},
};

// s03 voice message + FBI warning (was s02 before r5)
SC.s03 = {
	async setup() { return { im: await img('voice-message-worry.jpg') }; },
	render(t, k, st) {
		W.header(KICK, 'Now imagine a voice message', t, 1);
		W.source(FBI, t);
		W.photo(st.im, 120, 290, 820, 500, t, k.D, { fy: 0.3 });
		const v = appear(t, k.at('voice') - 0.2, 0.5);
		const ctx = S.getCtx();
		// labelled voice-message pill: play button, waveform, "Voice message"
		ctx.save(); ctx.globalAlpha *= v; S.rrect(140, 676, 640, 92, 46); ctx.fillStyle = 'rgba(31,43,56,0.9)'; ctx.fill();
		ctx.beginPath(); ctx.arc(190, 722, 28, 0, Math.PI * 2); ctx.fillStyle = '#FFFFFF'; ctx.fill();
		ctx.beginPath(); ctx.moveTo(181, 707); ctx.lineTo(205, 722); ctx.lineTo(181, 737); ctx.closePath(); ctx.fillStyle = C.dark; ctx.fill();
		ctx.restore();
		wave(238, 700, 204, 44, t, v, '#9CD2F2');
		S.text('Voice message', 462, 736, { size: 40, color: '#FFFFFF', alpha: v, bg: '#1F2B38' });
		const f = appear(t, k.at('FBI') - 0.2, 0.4);
		S.card(1000, 290, 800, 272, { alpha: f }); // r5: sized to its content (label + two lines), was 380 px tall
		S.text('FBI WARNING', 1050, 362, { size: 40, color: RED.solid, alpha: f });
		W.para('Criminals use AI to fake a loved one’s voice, asking for money.', 1050, 440, 700, { size: 44, color: C.ink, alpha: f, lh: 58 });
		W.end();
	},
};

// s04 old tells disappear. r5: both sources in SPEC-r5 5 form do not fit one line at 42 px (source() throws), so the band
// shows the CTR 2026 (writing styles, translation: two of the three AI cards, on screen longest); the FBI PSA is on the lesson page
const S4SRC = CTR;
SC.s04 = {
	render(t, k) {
		W.header(KICK, 'The old warning signs are fading', t, 1);
		W.source(S4SRC, t); // r5: SPEC-r5 5 strings
		const ctx = S.getCtx();
		const a = 0.85 + 0.15 * appear(t, 0, 0.3);
		// the old sign sits centre stage while it is spoken, then moves left as the AI list starts on "Now"
		const mv = ease.inOut(seg(t, k.at('Now') - 0.5, k.at('Now') + 0.1));
		const cx = lerp(640, 120, mv);
		S.card(cx, 300, 640, 220, { alpha: a, fill: RED.bg, stroke: RED.bd });
		S.text('OLD WARNING SIGN', cx + 50, 374, { size: 40, color: RED.fg, alpha: a, bg: RED.bg });
		S.text('Clumsy spelling', cx + 50, 450, { kind: 'display', size: 64, color: C.ink, alpha: a, bg: RED.bg });
		const x = ease.out(seg(t, k.at('fixes') - 0.1, k.at('fixes') + 0.6));
		if (x > 0) { ctx.save(); ctx.strokeStyle = RED.solid; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(cx + 45, 430); ctx.lineTo(cx + 45 + 470 * x, 430); ctx.stroke(); ctx.restore(); }
		const items = [['AI fixes the mistakes', k.at('fixes')], ['Copies how people write', k.at('copies')], ['Translates into other languages', k.at('translates')]];
		items.forEach(([lab, t0], i) => W.stepCard(i + 1, lab, 840, 300 + i * 160, 960, 130, appear(t, t0 - 0.2, 0.35), { size: 42 }));
		W.end();
	},
};

// flat illustrated person for the call tiles (r5): head, hair, neck, bust; the bust ends at `by` (the top of the
// name bar), so the bar sits BELOW the person, never over the body. No facial detail.
function person(cx0, by0, o, a, k = 1) {
	const ctx = S.getCtx();
	ctx.save(); ctx.globalAlpha *= a;
	ctx.translate(cx0, by0); ctx.scale(k, k); const cx = 0, by = 0; // drawn at scale k about the bust's bottom centre
	const hy = by - 94, hr = 30; // head centre / radius
	if (o.hair === 'long') { ctx.fillStyle = o.hairC; S.rrect(cx - 38, hy - 34, 76, 96, 30); ctx.fill(); } // hair behind the shoulders
	// bust
	ctx.fillStyle = o.top; ctx.beginPath();
	ctx.moveTo(cx - 74, by); ctx.lineTo(cx - 74, by - 30); ctx.quadraticCurveTo(cx - 74, by - 58, cx - 40, by - 58);
	ctx.lineTo(cx + 40, by - 58); ctx.quadraticCurveTo(cx + 74, by - 58, cx + 74, by - 30); ctx.lineTo(cx + 74, by); ctx.closePath(); ctx.fill();
	if (o.collar) { ctx.fillStyle = o.collar; ctx.beginPath(); ctx.moveTo(cx - 18, by - 58); ctx.lineTo(cx + 18, by - 58); ctx.lineTo(cx, by - 26); ctx.closePath(); ctx.fill(); }
	// neck, then hair as a disc around the head, then the face on top (hair frames the face, no facial detail)
	ctx.fillStyle = o.skin; ctx.fillRect(cx - 11, hy + 20, 22, 24);
	ctx.fillStyle = o.hairC;
	if (o.hair === 'bun') { ctx.beginPath(); ctx.arc(cx, hy - hr - 6, 14, 0, Math.PI * 2); ctx.fill(); }
	if (o.hair === 'curly') { for (let i = 0; i < 9; i++) { const an = Math.PI * 0.9 + (i / 8) * Math.PI * 1.2; ctx.beginPath(); ctx.arc(cx + Math.cos(an) * (hr - 1), hy - 2 + Math.sin(an) * (hr - 1), 13, 0, Math.PI * 2); ctx.fill(); } }
	ctx.beginPath(); ctx.arc(cx, hy, hr + 2, 0, Math.PI * 2); ctx.fill();
	const short = o.hair === 'short';
	ctx.fillStyle = o.skin; ctx.beginPath(); ctx.ellipse(cx, hy + (short ? 7 : 9), hr * (short ? 0.92 : 0.8), hr * 0.86, 0, 0, Math.PI * 2); ctx.fill();
	ctx.restore();
}

// s05 deepfake video call: the call is on screen from frame 0, "AI-generated" tags on "deepfaked" / "fake colleagues",
// the right column reads in spoken order (Hong Kong, 2024 -> after a video call ... -> a finance worker sent fraudsters -> US$25 million)
SC.s05 = {
	render(t, k) {
		W.header(KICK, 'Even video calls can be faked', t, 1);
		W.source(DFI, t);
		const ctx = S.getCtx();
		const a = 0.85 + 0.15 * appear(t, 0, 0.3);
		// r6: taller tiles (frame 290-794) so each bust is centred in its tile with the tag top-right, clear of the head
		S.card(120, 290, 940, 504, { alpha: a, fill: C.dark, stroke: C.dark });
		const tiles = [
			['Finance chief', true, '#DCE6EE', k.at('deepfaked'), { skin: '#E6C2A0', hair: 'short', hairC: '#8C8F94', top: '#2F4A6B', collar: '#FFFFFF' }],
			['Colleague', true, '#E3EDE2', k.at('fake colleagues'), { skin: '#C58F68', hair: 'long', hairC: '#5A3A24', top: '#2F7F7A' }],
			['Colleague', true, '#EFE6DA', k.at('fake colleagues') + 0.15, { skin: '#8A5A3C', hair: 'curly', hairC: '#1F1A17', top: '#C08A2B' }],
			['Finance worker', false, '#E8E3EF', 0, { skin: '#F0D0B4', hair: 'bun', hairC: '#3B2A20', top: '#8A3B4A' }]];
		tiles.forEach(([n, tag, bgc, t0, look], i) => {
			const tx = 145 + (i % 2) * 450, ty = 308 + Math.floor(i / 2) * 238, tw = 440, th = 228, barH = 52;
			ctx.save(); ctx.globalAlpha *= a; S.rrect(tx, ty, tw, th, 14); ctx.clip();
			ctx.fillStyle = bgc; ctx.fillRect(tx, ty, tw, th);
			ctx.restore();
			// r6b: the bust sits 12 px lower so every tag clears the hair by >= 16 px; it is clipped at the top of the name bar
			// (cropped like a video frame), so nothing shows through the translucent bar
			ctx.save(); ctx.beginPath(); ctx.rect(tx, ty, tw, th - barH); ctx.clip();
			person(tx + tw / 2, ty + th - barH + 12, look, a, 0.78);
			ctx.restore();
			ctx.save(); ctx.beginPath(); S.rrect(tx, ty, tw, th, 14); ctx.clip();
			ctx.globalAlpha *= a; ctx.fillStyle = 'rgba(15,22,30,0.86)'; ctx.fillRect(tx, ty + th - barH, tw, barH);
			ctx.restore();
			S.text(n, tx + 18, ty + th - 12, { size: 40, color: '#FFFFFF', alpha: a, bg: '#0F161E' });
			if (i === 3) { ctx.save(); ctx.globalAlpha *= a; ctx.beginPath(); ctx.arc(tx + tw - 26, ty + th - 26, 8, 0, Math.PI * 2); ctx.fillStyle = '#22A355'; ctx.fill(); ctx.restore(); }
			if (tag) { // tag top-right: 40 px text in a 54 px pill (bottom ty + 62; r6b: the hair top is at ty + 80 or lower)
				const ta = appear(t, t0 - 0.15, 0.3), sz = 40;
				ctx.save(); ctx.font = S.font('body', sz); const pw = ctx.measureText('AI-generated').width + 36; ctx.restore();
				ctx.save(); ctx.globalAlpha *= ta; S.rrect(tx + tw - 8 - pw, ty + 8, pw, 54, 27); ctx.fillStyle = RED.solid; ctx.fill(); ctx.restore();
				S.text('AI-generated', tx + tw - 8 - pw + 18, ty + 8 + 28, { size: sz, color: '#FFFFFF', baseline: 'middle', alpha: ta, bg: RED.solid });
			}
		});
		const d = appear(t, k.at('2024') - 0.1, 0.35);
		S.text('HONG KONG, 2024', 1120, 350, { size: 40, color: C.accent, alpha: d });
		// r6 (blocker): the whole sentence arrives together on "after" (never the "..., colleagues," fragment alone)
		const v = appear(t, k.at('after') - 0.1, 0.35);
		W.para('After a video call with a deepfaked boss and fake colleagues,', 1120, 420, 680, { size: 40, color: C.ink2, alpha: v });
		W.para('a finance worker sent fraudsters', 1120, 556, 680, { size: 40, color: C.ink, alpha: v });
		S.text('US$25 million', 1120, 666, { kind: 'display', size: 96, color: RED.solid, alpha: v });
		S.text('Illustration, not the real call', 1120, 774, { size: 40, color: C.ink2, alpha: a });
		W.end();
	},
};

// s06 NZ context: the NCSC quote, centred, from frame 0 (its own source: the Deepfakes insight).
// r5 steer (SPEC-r5 8.5, one source per scene): the incident chart is now its own scene, s06b.
SC.s06 = {
	render(t, k) {
		W.header(KICK, 'Here in New Zealand', t, 1);
		W.source(DFI, t);
		const a = 0.85 + 0.15 * appear(t, 0, 0.3);
		const Q = '“These kinds of events are not yet common here in New Zealand, but ... we may see them happening more often.”';
		const lines = S.wrap(Q, 'display', 52, 1100);
		const h = 92 + (lines.length - 1) * 70 + 56; // sized to the quote (top 92 to the first baseline, 56 under the last) (the band carries the source, so no label in the card)
		S.card(360, 320, 1200, h, { alpha: a });
		W.para(Q, 410, 320 + 92, 1100, { kind: 'display', size: 52, color: C.ink, alpha: a, lh: 70 });
		W.end();
	},
};

// s06b the incident chart (CTR 2026), complete from frame 0: "Scams and fraud" is the first spoken word.
// Bars are drawn at their true length (no growth, no count-up: SPEC-r5 8.2/8.3).
SC.s06b = {
	render(t, k) {
		W.header(KICK, 'Here in New Zealand', t, 1);
		W.source(CTR, t);
		const a = 0.85 + 0.15 * appear(t, 0, 0.3);
		const ctx = S.getCtx();
		S.text('Most reported incident types, year to June 2026', 120, 350, { size: 44, color: C.ink, alpha: a });
		const rows = [['Scams and fraud', 1566], ['Phishing and credential harvesting', 1402], ['Unauthorised access', 815]];
		rows.forEach(([lab, v], i) => {
			const y = 440 + i * 116;
			S.text(lab, 120, y, { size: 40, color: i === 0 ? C.ink : C.ink2, alpha: a });
			ctx.save(); ctx.globalAlpha *= a; S.rrect(120, y + 20, (v / 1566) * 1480, 40, 10); ctx.fillStyle = i === 0 ? C.accent : C.lineStrong; ctx.fill(); ctx.restore();
			S.text(v.toLocaleString('en-NZ'), 1800, y, { size: 40, color: i === 0 ? C.accent : C.ink2, align: 'right', alpha: a });
		});
		W.end();
	},
};

// s07 the scam needs you to hurry: a two-hand clock races (red), centre stage until "act", then moves left and the
// illustrative "hurry" message arrives under it on "act fast"; it settles (green) on "slow"
SC.s07 = {
	render(t, k) {
		W.header(KICK, 'The scam needs you to hurry', t, 2);
		W.source(CTR, t);
		const ctx = S.getCtx();
		const a = 0.85 + 0.15 * appear(t, 0, 0.3);
		const stop = k.at('slow') - 0.1;
		const spin = t < stop ? t * 5 : stop * 5 + (1 - Math.exp(-(t - stop) * 3)) * 0.6;
		const mv = ease.inOut(seg(t, k.at('act') - 0.9, k.at('act') - 0.3));
		const cx = lerp(960, 440, mv), cy = 455, r = 160;
		const rim = t < stop ? RED.solid : GREEN.solid;
		ctx.save(); ctx.globalAlpha *= a;
		ctx.shadowColor = 'rgba(38,51,65,0.14)'; ctx.shadowBlur = 24; ctx.shadowOffsetY = 8;
		ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fillStyle = C.surface; ctx.fill(); ctx.shadowColor = 'transparent';
		ctx.lineWidth = 11; ctx.strokeStyle = rim; ctx.stroke();
		ctx.lineCap = 'round';
		for (let i = 0; i < 60; i++) {
			const an = i * Math.PI / 30, big = i % 5 === 0, r0 = r - (big ? 38 : 26), r1 = r - 16;
			ctx.strokeStyle = big ? C.ink : C.lineStrong; ctx.lineWidth = big ? 6 : 3;
			ctx.beginPath(); ctx.moveTo(cx + Math.cos(an) * r0, cy + Math.sin(an) * r0); ctx.lineTo(cx + Math.cos(an) * r1, cy + Math.sin(an) * r1); ctx.stroke();
		}
		const hand = (ang, len, wd, col) => { ctx.strokeStyle = col; ctx.lineWidth = wd; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.cos(ang - Math.PI / 2) * len, cy + Math.sin(ang - Math.PI / 2) * len); ctx.stroke(); };
		hand(1.2 + spin / 12, r - 92, 12, C.ink);   // hour hand
		hand(spin, r - 52, 8, C.ink);               // minute hand (races)
		ctx.beginPath(); ctx.arc(cx, cy, 12, 0, Math.PI * 2); ctx.fillStyle = rim; ctx.fill();
		ctx.restore();
		// r5: the hurry message beside the clock (illustrative), on "act fast"
		const h = appear(t, k.at('act') - 0.25, 0.35);
		bubble(160, 634, 560, ['Send it today, it’s urgent'], h, { size: 40, fill: '#E9EDF1' }); // r5 steer: 40 px, words cut to fit
		S.text('Illustrative message', 440, 778, { size: 40, color: C.ink2, align: 'center', alpha: h });
		const p1 = appear(t, k.at('before') - 0.2, 0.35);
		S.card(820, 310, 980, 180, { alpha: p1, fill: RED.bg, stroke: RED.bd });
		S.text('WHAT THE SCAM WANTS', 870, 372, { size: 40, color: RED.fg, alpha: p1, bg: RED.bg });
		S.text('Act fast, before you check', 870, 450, { kind: 'display', size: 56, color: RED.fg, alpha: p1, bg: RED.bg });
		const p2 = appear(t, k.at('build') - 0.2, 0.35);
		S.card(820, 520, 980, 180, { alpha: p2, fill: GREEN.bg, stroke: GREEN.bd });
		S.text('WHAT STOPS IT', 870, 582, { size: 40, color: GREEN.fg, alpha: p2, bg: GREEN.bg });
		S.text('Habits that slow things down', 870, 660, { kind: 'display', size: 56, color: GREEN.fg, alpha: p2, bg: GREEN.bg });
		W.end();
	},
};

// s08 habit 1: family word
SC.s08 = {
	async setup() { return { im: await img('family-word.jpg') }; },
	render(t, k, st) {
		W.header(KICK, 'Habit 1: a secret family word', t, 2);
		W.source(FBI, t);
		W.photo(st.im, 120, 290, 780, 500, t, k.D, { fx: 0.5 });
		const a = appear(t, k.at('agree') - 0.2, 0.35);
		W.stepCard(1, 'Agree a secret family word or phrase', 960, 300, 840, 150, a, { size: 40, lines: ['Agree a secret family word', 'or phrase'] } /* r6: uses the card width */);
		const q = appear(t, k.at('asks') - 0.2, 0.5);
		S.text('A call or message asks for money?', 960, 540, { size: 40, color: C.ink2, alpha: q });
		const b = appear(t, k.at('money') - 0.1, 0.5);
		bubble(960, 590, 560, ['What’s our word?'], b, { size: 46, fill: C.accent, color: '#FFFFFF' });
		W.end();
	},
};

// s09 habit 2: hang up and call back
SC.s09 = {
	render(t, k) {
		W.header(KICK, 'Habit 2: hang up and call back', t, 2);
		W.source(FBI, t); // main source only (the CERT NZ alert is on the lesson page)
		const a = 1; // phone on screen from frame 0
		// r6b (QA: two text layers): the call text fades fully out (6 frames) before "You hung up" fades in on "hang"
		const hungOut = appear(t, k.at('hang') - 0.3, 0.2), hung = appear(t, k.at('hang') - 0.1, 0.25);
		// r5c QA (steer 2): the phone is sized to its content: a short call screen (call banner only), which grows to
		// full height just before "call back" and the contacts list arrive (no blank screen area waiting to be filled)
		const cb = k.at('call back');
		const mv9 = ease.inOut(seg(t, cb - 0.85, cb - 0.25)); // r6: grows and moves left together, done before row 1 (cb - 0.2)
		const ph = lerp(232, 470, mv9);
		// r6 (thin stage): while the phone is the only element it sits centred in the stage (x and y), then moves to the left column
		const px = lerp((1920 - 500) / 2, 220, mv9), py = lerp(545 - 232 / 2, 300, mv9);
		// each contacts line fades in as the growing phone's bottom edge passes it (never a blank band in the screen)
		const shown = (yy) => clamp((py + ph - yy) / 28); // 1 once the bottom edge is 28 px below the baseline
		phone(px, py, 500, ph, a, (x, y, w) => { // r4: y 300 keeps the phone shadow out of the source band
			S.text('Incoming call', x + w / 2, y + 70, { size: 40, color: C.ink2, align: 'center', alpha: a * (1 - hungOut), bg: '#FFFFFF' });
			S.text('Unknown number', x + w / 2, y + 130, { size: 40, color: C.ink, align: 'center', alpha: a * (1 - hungOut), bg: '#FFFFFF' });
			S.text('You hung up', x + w / 2, y + 130, { size: 40, color: GREEN.fg, align: 'center', alpha: a * hung, bg: '#FFFFFF' });
			S.text('Your contacts', x + 40, y + 206, { size: 40, color: C.ink2, alpha: shown(y + 206), bg: '#FFFFFF' });
			['Mum', 'Ben', 'My bank'].forEach((n, i) => { // r5 steer: 40 px, the small "saved" tags cut
				S.text(n, x + 40, y + 270 + i * 58, { size: 40, color: C.ink, alpha: shown(y + 270 + i * 58), bg: '#FFFFFF' });
			});
		});
		const s1 = appear(t, k.at('call back') - 0.15, 0.25 /* r6: quick fade on its word */);
		W.stepCard('✓', 'Call back on a number you already have', 800, 320, 1000, 140, s1, { size: 40, badge: GREEN.solid });
		const s2 = appear(t, k.at('Not the number') - 0.15, 0.25 /* r6: quick fade on its word */);
		W.stepCard('✕', 'Not the number that called you', 800, 500, 1000, 120, s2, { size: 40, badge: RED.solid });
		const s3 = appear(t, k.at('not one') - 0.15, 0.25 /* r6: quick fade on its word */);
		W.stepCard('✕', 'Not a number in the message', 800, 650, 1000, 120, s3, { size: 40, badge: RED.solid });
		W.end();
	},
};

// s10 habit 3: at work
SC.s10 = {
	async setup() { return { im: await img('callback-check.jpg') }; },
	render(t, k, st) {
		W.header(KICK, 'Habit 3: check money changes', t, 2);
		W.source(DFI, t);
		W.photo(st.im, 120, 290, 780, 500, t, k.D, { fy: 0.35 });
		// r4: the card arrives complete (label and advice together) on "always"; the photo holds the stage before it
		const a = appear(t, k.at('always') - 0.2, 0.35);
		S.card(960, 300, 840, 214, { alpha: a }); // r5: sized to its two lines
		S.text('Payments and bank detail changes', 1010, 380, { size: 40, color: C.ink, alpha: a });
		W.para('Always check another way first.', 1010, 460, 740, { size: 40, color: C.ink2, alpha: a });
		W.end();
	},
};

// s11 habit 4: private. r5: a two-option visibility selector, on "Public" from frame 0, slides to "Friends only"
// on "social media to private" (D11: settings to 'Private' or 'Friends only')
SC.s11 = {
	render(t, k) {
		W.header(KICK, 'Habit 4: give them less to copy', t, 2);
		W.source(FBI, t); // main source only (Own Your Online is on the lesson page)
		const ctx = S.getCtx();
		const a = 0.85 + 0.15 * appear(t, 0, 0.3);
		const on = ease.inOut(seg(t, k.at('private') - 0.3, k.end('private') + 0.2)); // slides while "to private" is spoken
		S.card(120, 320, 900, 250, { alpha: a });
		S.text('Who can see my posts', 170, 400, { size: 40, color: C.ink, alpha: a });
		const X = 170, Y = 444, TW = 800, TH = 86, hw = TW / 2;
		ctx.save(); ctx.globalAlpha *= a;
		S.rrect(X, Y, TW, TH, TH / 2); ctx.fillStyle = '#E4E8EC'; ctx.fill();
		const kx = X + 6 + (hw - 6) * on;
		S.rrect(kx, Y + 6, hw - 6, TH - 12, (TH - 12) / 2); ctx.fillStyle = on < 0.5 ? C.accent : GREEN.solid; ctx.fill();
		ctx.restore();
		// labels: white on the knob, dark ink off it (crossfaded with the slide)
		S.text('Public', X + hw / 2, Y + TH / 2 + 1, { size: 40, color: '#FFFFFF', align: 'center', baseline: 'middle', alpha: a * (1 - on), bg: C.accent });
		S.text('Public', X + hw / 2, Y + TH / 2 + 1, { size: 40, color: C.ink2, align: 'center', baseline: 'middle', alpha: a * on, bg: '#E4E8EC' });
		S.text('Friends only', X + hw * 1.5, Y + TH / 2 + 1, { size: 40, color: C.ink2, align: 'center', baseline: 'middle', alpha: a * (1 - on), bg: '#E4E8EC' });
		S.text('Friends only', X + hw * 1.5, Y + TH / 2 + 1, { size: 40, color: '#FFFFFF', align: 'center', baseline: 'middle', alpha: a * on, bg: GREEN.solid });
		const b = appear(t, k.at('Less') - 0.2, 0.35);
		S.card(1080, 320, 720, 250, { alpha: b, fill: C.accentSoft, stroke: C.accentLine });
		W.para('Less public video and voice means less to copy.', 1130, 422, 620, { size: 42, color: C.ink, alpha: b, bg: C.accentSoft });
		W.end();
	},
};

// s12 if it happens. r5: the NCSC line is the card's own text at 46 px (SPEC-v2 7 wording), on before "report it to
// the NCSC" is spoken; cards sized to their content; the 111 box is spoken ("If someone is in danger ...")
SC.s12 = {
	render(t, k) {
		W.header(KICK, 'If you have already paid', t, 3);
		W.source('Own Your Online · Get help now · checked 11 Dec 2026', t);
		const c1 = W.atCut(t); // r4: on from frame 0 (no title-only stage; the headline "If you have already paid" leads into it)
		W.stepCard(1, 'Call your bank straight away', 120, 290, 1160, 110, c1, { size: 44 });
		const c2 = appear(t, k.at('Then report') - 0.2, 0.35);
		// r6: lesson 4's treatment of the reporting line: 48 px, the address and the number in the accent blue
		W.stepCard(2, 'Report online at ncsc.govt.nz/report or call 0800 114 115', 120, 418, 1160, 170, c2, { size: 48, lines: [] });
		if (c2 > 0.01) {
			const ctx = S.getCtx(), yy = 418 + (1 - c2) * 16;
			const seg2 = (parts, y) => { let cx = 232; for (const [str, col] of parts) { S.text(str, cx, y, { size: 48, color: col, baseline: 'middle', alpha: c2, bg: C.surface }); ctx.save(); ctx.font = S.font('body', 48); cx += ctx.measureText(str).width; ctx.restore(); } if (cx > 120 + 1160 - 30) throw new Error('s12 reporting line too wide'); };
			seg2([['Report online at ', C.ink], ['ncsc.govt.nz/report', C.accent]], yy + 85 - 30);
			seg2([['or call ', C.ink], ['0800 114 115', C.accent]], yy + 85 + 32);
		}
		const c3 = appear(t, k.at('Forward') - 0.2, 0.35);
		W.stepCard(3, 'Forward scam texts free to 7726', 120, 606, 1160, 150, c3, { size: 44, sub: 'Run by the Department of Internal Affairs', subSize: 40 });
		const d = appear(t, k.at('If someone') - 0.15, 0.35);
		const dl = S.wrap('Someone in danger, or a crime happening now:', 'body', 40, 400);
		S.card(1320, 290, 480, 66 + dl.length * 52 + 120, { alpha: d, fill: AMBER.bg, stroke: AMBER.bd }); // sized to its lines
		W.para('Someone in danger, or a crime happening now:', 1360, 356, 400, { size: 40, color: AMBER.fg, alpha: d, bg: AMBER.bg, lh: 52 });
		S.text('call 111', 1360, 356 + (dl.length - 1) * 52 + 104, { kind: 'display', size: 72, color: AMBER.fg, alpha: d, bg: AMBER.bg });
		W.end();
	},
};

// s13 do this week. r5 (SPEC-r5 2): no photo, three full-width step cards (x 120, w 1680, y 290 + i*158, h 140),
// title 44 px + one 40 px sub line (SPEC-r5 8) that only restates this lesson's narration; card 1 right after "This week,"
SC.s13 = {
	render(t, k) {
		W.header(KICK, 'This week, do three things', t, 3);
		W.source(FBI, t); // main source only (CERT NZ, NCSC NZ and Own Your Online are on the lesson page)
		const items = [
			['Choose your family word or phrase together', 'Ask for it if a call or message asks for money', null], // r5c QA: complete from the scene's first frame (as lesson 1: no title-only stage)
			['Save the real numbers of the people you would help', 'Call back on a number you already have', k.at('Save')],
			['Set your social media accounts to private', 'Less to copy', k.at('And set')],
		];
		items.forEach(([lab, sub, t0], i) => W.stepCard(i + 1, lab, 120, 290 + i * 158, 1680, 140, t0 === null ? W.atCut(t) : appear(t, t0 - 0.2, 0.35), { size: 44, sub, subSize: 40 })); // r5 steer: title 44 px, sub 40 px (all four lessons)
		W.end();
	},
};

// s14 close: lesson 1's end-card layout (W.endCard), the only scene with the logo (fully above y = 800).
// r5 (SPEC-r5 4): the subtitle is a real teaser of lesson 3, not the title restated (narration unchanged)
SC.s14 = {
	render(t, k) {
		W.endCard('NEXT LESSON', 'Defence is speeding up too', 'Updates, passkeys, and AI that helps defenders find flaws.',
			'Based on public guidance from NCSC NZ, Internal Affairs and the FBI.', t, // r5 steer: 40 px, so words cut (Own Your Online is NCSC's own site)
			{ subT: 0.3, discT: 0.3, fadeD: 0.4 }); // r4 QA: subtitle + disclaimer together, full by 0.7 s (23 words need 6.9 s)
	},
};

export async function run(sid) {
	const k = await W.init(sid);
	const sc = SC[sid];
	const st = sc.setup ? await sc.setup() : {};
	window.renderAt = (t) => { S.begin(); sc.render(t, k, st); };
}
