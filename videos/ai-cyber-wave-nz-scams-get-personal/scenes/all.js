// Lesson 2 "Scams get personal": all 14 scenes. Words on screen come from vo/clips.py and FACTS.md only.
// r3 (11 Dec 2026): dated source lines under the headline, logo only on the end card, no blank first frames,
// cards on their words, no unspoken cards (matches lesson 1).
// r4 (SPEC-v2 template, lesson 1 = canonical): kicker "THE AI WAVE · LESSON 2" on every content scene, 42 px
// one-line sources "Publisher · Short page · date" in the reserved band (W.SOURCE_Y), containers arrive with
// their content, title/end cards drawn by W.titleCard / W.endCard (same layout as lesson 1).
import * as W from '../lib/wave.js';
const { S, E, C, ease, seg, appear, clamp, lerp, RED, GREEN, AMBER } = W;
const LESSON = 2, KICK = W.kicker(LESSON); // chapter dots (3) stay; the kicker is the same on every content scene
const img = (f) => E.loadImage(`../assets/img/${f}`);
const SC = {};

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
	S.text('9:41', x + 44, y + 42, { kind: 'body', size: 22, color: C.ink2, alpha: a, bg: '#FFFFFF' });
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

// s01 the "Hi Mum" text
SC.s01 = {
	render(t, k) {
		W.header(KICK, 'A text you may have seen', t, 1);
		W.source('CERT NZ (now part of NCSC) · “Mum I dropped my phone” alert · 8 Aug 2023', t); // alert pre-dates the 2024 merger
		const a = 1; // phone on screen, fully opaque, from frame 0
		phone(220, 300, 560, 450, a, (x, y, w) => { // r4: y 300 keeps the phone shadow out of the source band
			S.text('+64 2X XXX XXXX', x + w / 2, y + 30, { size: 32, color: C.ink2, align: 'center', alpha: a, bg: '#FFFFFF' });
			S.text('Text message · Today 9:41', x + w / 2, y + 68, { kind: 'bodyReg', size: 26, color: C.muted, align: 'center', alpha: a, bg: '#FFFFFF' });
			const b1 = 1; // r4: the first bubble is on the phone from frame 0 ("Hi" is the first word), so the screen is never empty
			bubble(x + 30, y + 96, 450, ['Hi Mum, I dropped', 'my phone.'], b1, { size: 36 });
			const b2 = appear(t, k.at('This') - 0.2, 0.35);
			bubble(x + 30, y + 246, 450, ['This is my new', 'number.'], b2, { size: 36 });
		});
		S.text('Illustrative message', 500, 790, { size: 32, color: C.ink2, align: 'center', alpha: a });
		// the whole statement (with its year) enters together on "New Zealanders": no pre-allocated hole
		const c = appear(t, k.at('New Zealanders') - 0.1, 0.4);
		S.text('Sent to New Zealanders', 900, 440, { size: 44, color: C.ink2, alpha: c });
		S.text('since at least', 900, 500, { size: 44, color: C.ink2, alpha: c });
		S.text('2023', 900, 680, { kind: 'display', size: 180, color: C.accent, alpha: c });
		W.end();
	},
};

// s02 voice message + FBI warning
SC.s02 = {
	async setup() { return { im: await img('voice-message-worry.jpg') }; },
	render(t, k, st) {
		W.header(KICK, 'Now imagine a voice message', t, 1);
		W.source('FBI · Public service announcement · 3 Dec 2024', t);
		W.photo(st.im, 120, 290, 820, 500, t, k.D, { fy: 0.3 });
		const v = appear(t, k.at('voice') - 0.2, 0.5);
		const ctx = S.getCtx();
		// labelled voice-message pill: play button, waveform, "Voice message"
		ctx.save(); ctx.globalAlpha *= v; S.rrect(140, 676, 580, 92, 46); ctx.fillStyle = 'rgba(31,43,56,0.9)'; ctx.fill();
		ctx.beginPath(); ctx.arc(190, 722, 28, 0, Math.PI * 2); ctx.fillStyle = '#FFFFFF'; ctx.fill();
		ctx.beginPath(); ctx.moveTo(181, 707); ctx.lineTo(205, 722); ctx.lineTo(181, 737); ctx.closePath(); ctx.fillStyle = C.dark; ctx.fill();
		ctx.restore();
		wave(238, 700, 204, 44, t, v, '#9CD2F2');
		S.text('Voice message', 462, 734, { size: 32, color: '#FFFFFF', alpha: v, bg: '#1F2B38' });
		const f = appear(t, k.at('FBI') - 0.2, 0.4);
		S.card(1000, 290, 800, 380, { alpha: f });
		S.text('FBI WARNING', 1050, 362, { size: 34, color: RED.solid, alpha: f });
		W.para('Criminals use AI to fake a loved one’s voice, asking for money.', 1050, 440, 700, { size: 44, color: C.ink, alpha: f, lh: 58 });
		W.end();
	},
};

// s03 title: lesson 1's title-card layout (W.titleCard); pill on "how", subtitle on "and the habits"
SC.s03 = {
	async setup() { return { im: await img('listening.jpg') }; },
	render(t, k, st) {
		W.photo(st.im, ...W.TITLE.photo, t, k.D, { fx: 0.55 });
		W.titleCard(LESSON, 'Scams get', 'personal', t, {
			pill: 'How AI makes scams personal', pillA: appear(t, k.at('how') - 0.1, 0.4),
			sub: 'And the habits that stop them.', subA: appear(t, k.at('and the habits') - 0.1, 0.4),
		});
	},
};

// s04 old tells disappear
SC.s04 = {
	render(t, k) {
		W.header(KICK, 'The old warning signs are fading', t, 1);
		W.source('NCSC NZ · Cyber Threat Report 2026 · Sep 2026; FBI · 3 Dec 2024', t);
		const ctx = S.getCtx();
		const a = 0.85 + 0.15 * appear(t, 0, 0.3);
		// the old sign sits centre stage while it is spoken, then moves left as the AI list starts on "Now"
		const mv = ease.inOut(seg(t, k.at('Now') - 0.5, k.at('Now') + 0.1));
		const cx = lerp(640, 120, mv);
		S.card(cx, 300, 640, 220, { alpha: a, fill: RED.bg, stroke: RED.bd });
		S.text('OLD WARNING SIGN', cx + 50, 370, { size: 32, color: RED.fg, alpha: a, bg: RED.bg });
		S.text('Clumsy spelling', cx + 50, 450, { kind: 'display', size: 64, color: C.ink, alpha: a, bg: RED.bg });
		const x = ease.out(seg(t, k.at('fixes') - 0.1, k.at('fixes') + 0.6));
		if (x > 0) { ctx.save(); ctx.strokeStyle = RED.solid; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(cx + 45, 430); ctx.lineTo(cx + 45 + 470 * x, 430); ctx.stroke(); ctx.restore(); }
		const items = [['AI fixes the mistakes', k.at('fixes')], ['Copies how people write', k.at('copies')], ['Translates into other languages', k.at('translates')]];
		items.forEach(([lab, t0], i) => W.stepCard(i + 1, lab, 840, 300 + i * 160, 960, 130, appear(t, t0 - 0.2, 0.35), { size: 42 }));
		W.end();
	},
};

// s05 deepfake video call: the call is on screen from frame 0, badges on "deepfaked" / "fake colleagues",
// the right column reads in spoken order (Hong Kong, 2024 -> a finance worker sent fraudsters -> US$25 million)
SC.s05 = {
	render(t, k) {
		W.header(KICK, 'Even video calls can be faked', t, 1);
		W.source('NCSC NZ · Deepfakes insight, Q1 2025 · checked 11 Dec 2026', t);
		const ctx = S.getCtx();
		const a = 0.85 + 0.15 * appear(t, 0, 0.3);
		S.card(120, 290, 940, 480, { alpha: a, fill: C.dark, stroke: C.dark });
		const tiles = [['Finance chief', 'DEEPFAKE', '#34465A', k.at('deepfaked')], ['Colleague', 'AI-GENERATED', '#3B4A3F', k.at('fake colleagues')],
			['Colleague', 'AI-GENERATED', '#4A3F4F', k.at('fake colleagues') + 0.15], ['Finance worker', '', '#3F4A55', 0]];
		tiles.forEach(([n, tag, bgc, t0], i) => {
			const tx = 145 + (i % 2) * 450, ty = 312 + Math.floor(i / 2) * 212, tw = 440, th = 200;
			ctx.save(); ctx.globalAlpha *= a; S.rrect(tx, ty, tw, th, 14); ctx.clip();
			const g = ctx.createLinearGradient(tx, ty, tx, ty + th); g.addColorStop(0, bgc); g.addColorStop(1, '#1B2530');
			ctx.fillStyle = g; ctx.fillRect(tx, ty, tw, th);
			// head and shoulders
			ctx.fillStyle = '#C9B7A3'; ctx.beginPath(); ctx.arc(tx + 140, ty + 78, 36, 0, Math.PI * 2); ctx.fill();
			ctx.fillStyle = i === 3 ? '#5C7A92' : '#6B7C8C'; ctx.beginPath(); ctx.ellipse(tx + 140, ty + 182, 82, 58, 0, Math.PI, 0); ctx.fill();
			ctx.fillStyle = 'rgba(15,22,30,0.78)'; ctx.fillRect(tx, ty + 150, tw, 50);
			ctx.restore();
			S.text(n, tx + 18, ty + 186, { size: 30, color: '#FFFFFF', alpha: a, bg: '#0F161E' });
			if (i === 3) { ctx.save(); ctx.globalAlpha *= a; ctx.beginPath(); ctx.arc(tx + tw - 26, ty + 175, 8, 0, Math.PI * 2); ctx.fillStyle = '#4ADE80'; ctx.fill(); ctx.restore(); }
			if (tag) W.pill(tag, tx + tw - 14, ty + 14, { alpha: appear(t, t0 - 0.15, 0.3), size: 26, align: 'right', fill: RED.solid, color: '#FFFFFF' }); // top-right, clear of the head (post-QA)
		});
		const d = appear(t, k.at('2024') - 0.1, 0.35);
		S.text('HONG KONG, 2024', 1120, 370, { size: 34, color: C.accent, alpha: d });
		const p = appear(t, k.at('Hong') - 0.2, 0.35);
		W.para('A finance worker sent fraudsters', 1120, 450, 680, { size: 38, color: C.ink, alpha: p });
		const m = appear(t, k.at('sent') - 0.1, 0.35);
		S.text('US$25 million', 1120, 580, { kind: 'display', size: 96, color: RED.solid, alpha: m });
		W.para('after a video call with a deepfaked boss and fake colleagues.', 1120, 660, 680, { size: 34, color: C.ink2, alpha: m });
		S.text('Illustration, not the real call', 1120, 770, { size: 30, color: C.ink2, alpha: a });
		W.end();
	},
};

// s06 NZ context: the quote card sits centred while it is spoken, then slides left for the incident chart
SC.s06 = {
	render(t, k) {
		W.header(KICK, 'Here in New Zealand', t, 1);
		W.source('NCSC NZ · Cyber Threat Report 2026 · Sep 2026', t); // the chart's source; the quote card names its own (Insights Q1 2025)
		const a = 0.85 + 0.15 * appear(t, 0, 0.3);
		const Q = '“These kinds of events are not yet common here in New Zealand, but ... we may see them happening more often.”';
		// r4 QA fix: the card has its final (narrow) size and text from frame 0, centred on the stage while the quote
		// is spoken, then slides left (no resize, text never fades) just before "Scams" frees the right column for the chart
		const S0 = k.at('Scams');
		const mv = ease.inOut(seg(t, S0 - 0.8, S0 - 0.3));
		const dx = lerp(480, 0, mv);
		S.card(120 + dx, 300, 720, 400, { alpha: a });
		S.text('NCSC NZ, Insights Q1 2025', 170 + dx, 370, { size: 34, color: C.accent, alpha: a });
		W.para(Q, 170 + dx, 450, 620, { kind: 'display', size: 44, color: C.ink, alpha: a, lh: 60 });
		const rows = [['Scams and fraud', 1566], ['Phishing and credential harvesting', 1402], ['Unauthorised access', 815]];
		const t0 = k.at('Scams') - 0.15;
		const b = appear(t, t0, 0.35);
		S.text('Largest incident types reported', 900, 340, { size: 36, color: C.ink, alpha: b });
		S.text('to the NCSC, year to June 2026', 900, 388, { size: 36, color: C.ink2, alpha: b });
		const ctx = S.getCtx();
		rows.forEach(([lab, v], i) => {
			const ra = appear(t, t0 + i * 0.18, 0.35);
			const p = ease.out(seg(t, t0 + i * 0.18, t0 + 1.2 + i * 0.18));
			const y = 470 + i * 112;
			S.text(lab, 900, y, { size: 36, color: i === 0 ? C.ink : C.ink2, alpha: ra });
			ctx.save(); ctx.globalAlpha *= ra; S.rrect(900, y + 18, (v / 1566) * 720 * p + 8, 36, 8); ctx.fillStyle = i === 0 ? C.accent : C.lineStrong; ctx.fill(); ctx.restore();
			S.text(v.toLocaleString('en-NZ'), 1800, y + 50, { size: 38, color: i === 0 ? C.accent : C.ink2, align: 'right', alpha: ra });
		});
		W.end();
	},
};

// s07 the scam needs you to hurry: a two-hand clock races (red), centre stage until "act", then moves left;
// it settles (green) on "slow"
SC.s07 = {
	render(t, k) {
		W.header(KICK, 'The scam needs you to hurry', t, 2);
		W.source('NCSC NZ · Cyber Threat Report 2026 · Sep 2026', t);
		const ctx = S.getCtx();
		const a = 0.85 + 0.15 * appear(t, 0, 0.3);
		const stop = k.at('slow') - 0.1;
		const spin = t < stop ? t * 5 : stop * 5 + (1 - Math.exp(-(t - stop) * 3)) * 0.6;
		const mv = ease.inOut(seg(t, k.at('act') - 0.7, k.at('act') - 0.1));
		const cx = lerp(960, 480, mv), cy = 530, r = 210;
		const rim = t < stop ? RED.solid : GREEN.solid;
		ctx.save(); ctx.globalAlpha *= a;
		ctx.shadowColor = 'rgba(38,51,65,0.14)'; ctx.shadowBlur = 30; ctx.shadowOffsetY = 10;
		ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fillStyle = C.surface; ctx.fill(); ctx.shadowColor = 'transparent';
		ctx.lineWidth = 12; ctx.strokeStyle = rim; ctx.stroke();
		ctx.lineCap = 'round';
		for (let i = 0; i < 60; i++) {
			const an = i * Math.PI / 30, big = i % 5 === 0, r0 = r - (big ? 44 : 30), r1 = r - 18;
			ctx.strokeStyle = big ? C.ink : C.lineStrong; ctx.lineWidth = big ? 7 : 3;
			ctx.beginPath(); ctx.moveTo(cx + Math.cos(an) * r0, cy + Math.sin(an) * r0); ctx.lineTo(cx + Math.cos(an) * r1, cy + Math.sin(an) * r1); ctx.stroke();
		}
		const hand = (ang, len, wd, col) => { ctx.strokeStyle = col; ctx.lineWidth = wd; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.cos(ang - Math.PI / 2) * len, cy + Math.sin(ang - Math.PI / 2) * len); ctx.stroke(); };
		hand(1.2 + spin / 12, r - 110, 14, C.ink);   // hour hand
		hand(spin, r - 62, 9, C.ink);               // minute hand (races)
		ctx.beginPath(); ctx.arc(cx, cy, 14, 0, Math.PI * 2); ctx.fillStyle = rim; ctx.fill();
		ctx.restore();
		const p1 = appear(t, k.at('act') - 0.2, 0.35);
		S.card(820, 320, 980, 170, { alpha: p1, fill: RED.bg, stroke: RED.bd });
		S.text('WHAT THE SCAM WANTS', 870, 375, { size: 32, color: RED.fg, alpha: p1, bg: RED.bg });
		S.text('Act fast, before you check', 870, 450, { kind: 'display', size: 56, color: RED.fg, alpha: p1, bg: RED.bg });
		const p2 = appear(t, k.at('build') - 0.2, 0.35);
		S.card(820, 540, 980, 170, { alpha: p2, fill: GREEN.bg, stroke: GREEN.bd });
		S.text('WHAT STOPS IT', 870, 595, { size: 32, color: GREEN.fg, alpha: p2, bg: GREEN.bg });
		S.text('Habits that slow things down', 870, 670, { kind: 'display', size: 56, color: GREEN.fg, alpha: p2, bg: GREEN.bg });
		W.end();
	},
};

// s08 habit 1: family word
SC.s08 = {
	async setup() { return { im: await img('family-word.jpg') }; },
	render(t, k, st) {
		W.header(KICK, 'Habit 1: a secret family word', t, 2);
		W.source('FBI · Public service announcement · 3 Dec 2024', t);
		W.photo(st.im, 120, 290, 780, 500, t, k.D, { fx: 0.5 });
		const a = appear(t, k.at('agree') - 0.2, 0.35);
		W.stepCard(1, 'Agree a secret family word or phrase', 960, 300, 840, 150, a, { size: 40, lines: ['Agree a secret family', 'word or phrase'] });
		const q = appear(t, k.at('asks') - 0.2, 0.5);
		S.text('A call or message asks for money?', 960, 540, { size: 38, color: C.ink2, alpha: q });
		const b = appear(t, k.at('money') - 0.1, 0.5);
		bubble(960, 590, 560, ['What’s our word?'], b, { size: 46, fill: C.accent, color: '#FFFFFF' });
		W.end();
	},
};

// s09 habit 2: hang up and call back
SC.s09 = {
	render(t, k) {
		W.header(KICK, 'Habit 2: hang up and call back', t, 2);
		W.source('FBI · Public service announcement · 3 Dec 2024', t); // main source only (the CERT NZ alert is on the lesson page)
		const a = 1; // phone on screen from frame 0
		const hung = appear(t, k.at('hang') - 0.1, 0.4);
		phone(220, 300, 500, 470, a, (x, y, w) => { // r4: y 300 keeps the phone shadow out of the source band
			S.text('Incoming call', x + w / 2, y + 70, { size: 34, color: C.muted, align: 'center', alpha: a * (1 - hung), bg: '#FFFFFF' });
			S.text('Unknown number', x + w / 2, y + 130, { size: 40, color: C.ink, align: 'center', alpha: a * (1 - hung), bg: '#FFFFFF' });
			S.text('You hung up', x + w / 2, y + 130, { size: 40, color: GREEN.fg, align: 'center', alpha: a * hung, bg: '#FFFFFF' });
			const c = appear(t, k.at('call back') - 0.1, 0.5);
			S.text('Your contacts', x + 40, y + 200, { size: 34, color: C.muted, alpha: c, bg: '#FFFFFF' });
			[['Mum', 'saved'], ['Ben', 'saved'], ['My bank', 'saved']].forEach(([n, d], i) => {
				const ca = appear(t, k.at('call back') + i * 0.15, 0.4);
				S.text(n, x + 40, y + 262 + i * 58, { size: 38, color: C.ink, alpha: ca, bg: '#FFFFFF' });
				S.text(d, x + w - 30, y + 262 + i * 58, { size: 32, color: C.muted, align: 'right', alpha: ca, bg: '#FFFFFF' });
			});
		});
		const s1 = appear(t, k.at('call back') - 0.2, 0.35);
		W.stepCard('✓', 'Call back on a number you already have', 800, 320, 1000, 140, s1, { size: 40, badge: GREEN.solid });
		const s2 = appear(t, k.at('Not the number') - 0.2, 0.35);
		W.stepCard('✕', 'Not the number that called you', 800, 500, 1000, 120, s2, { size: 40, badge: RED.solid });
		const s3 = appear(t, k.at('not one') - 0.2, 0.35);
		W.stepCard('✕', 'Not a number in the message', 800, 650, 1000, 120, s3, { size: 40, badge: RED.solid });
		W.end();
	},
};

// s10 habit 3: at work
SC.s10 = {
	async setup() { return { im: await img('callback-check.jpg') }; },
	render(t, k, st) {
		W.header(KICK, 'Habit 3: check money changes', t, 2);
		W.source('NCSC NZ · Deepfakes insight, Q1 2025 · checked 11 Dec 2026', t);
		W.photo(st.im, 120, 290, 780, 500, t, k.D, { fy: 0.35 });
		// r4: the card arrives complete (label and advice together) on "always"; the photo holds the stage before it
		const a = appear(t, k.at('always') - 0.2, 0.35);
		S.card(960, 300, 840, 230, { alpha: a });
		S.text('Payments and bank detail changes', 1010, 380, { size: 40, color: C.ink, alpha: a });
		W.para('Always check another way first.', 1010, 460, 740, { size: 40, color: C.ink2, alpha: a });
		W.end();
	},
};

// s11 habit 4: private
SC.s11 = {
	render(t, k) {
		W.header(KICK, 'Habit 4: give them less to copy', t, 2);
		W.source('FBI · Public service announcement · 3 Dec 2024', t); // main source only (Own Your Online is on the lesson page)
		const ctx = S.getCtx();
		const a = 0.85 + 0.15 * appear(t, 0, 0.3);
		const on = ease.inOut(seg(t, k.at('private') - 0.1, k.at('private') + 0.5));
		S.card(120, 320, 900, 260, { alpha: a });
		S.text('Who can see my posts', 170, 410, { size: 40, color: C.ink, alpha: a });
		S.text(on > 0.5 ? 'Friends only' : 'Public', 170, 500, { size: 40, color: on > 0.5 ? GREEN.fg : C.ink2, alpha: a });
		ctx.save(); ctx.globalAlpha *= a;
		S.rrect(800, 410, 160, 84, 42); ctx.fillStyle = on > 0.5 ? GREEN.solid : C.lineStrong; ctx.fill();
		ctx.beginPath(); ctx.arc(842 + 76 * on, 452, 32, 0, Math.PI * 2); ctx.fillStyle = '#FFFFFF'; ctx.fill(); ctx.restore();
		const b = appear(t, k.at('Less') - 0.2, 0.35);
		S.card(1080, 320, 720, 260, { alpha: b, fill: C.accentSoft, stroke: C.accentLine });
		W.para('Less public video and voice means less to copy.', 1130, 420, 620, { size: 42, color: C.ink, alpha: b, bg: C.accentSoft });
		W.end();
	},
};

// s12 if it happens: cards enter crisply on their words; the 111 box is spoken ("If someone is in danger ...")
SC.s12 = {
	render(t, k) {
		W.header(KICK, 'If you have already paid', t, 3);
		W.source('Own Your Online · Get help now · checked 11 Dec 2026', t);
		const c1 = W.atCut(t); // r4: on from frame 0 (no title-only stage; the headline "If you have already paid" leads into it)
		W.stepCard(1, 'Call your bank straight away', 120, 300, 1200, 130, c1, { size: 46 });
		const c2 = appear(t, k.at('report') - 0.2, 0.35);
		// SPEC-v2 7: the NCSC contact line is identical in every lesson
		W.stepCard(2, 'Report it to the NCSC', 120, 456, 1200, 150, c2, { size: 46, sub: 'Report online at ncsc.govt.nz/report or call 0800 114 115', subSize: 32 });
		const c3 = appear(t, k.at('Forward') - 0.2, 0.35);
		W.stepCard(3, 'Forward scam texts free to 7726', 120, 632, 1200, 150, c3, { size: 46, sub: 'Run by the Department of Internal Affairs' });
		const d = appear(t, k.at('If someone') - 0.15, 0.35);
		S.card(1380, 300, 420, 330, { alpha: d, fill: AMBER.bg, stroke: AMBER.bd });
		W.para('Someone in danger, or a crime happening now:', 1420, 380, 340, { size: 38, color: AMBER.fg, alpha: d, bg: AMBER.bg });
		S.text('call 111', 1420, 590, { kind: 'display', size: 72, color: AMBER.fg, alpha: d, bg: AMBER.bg });
		W.end();
	},
};

// s13 do this week
SC.s13 = {
	async setup() { return { im: await img('saving-numbers.jpg') }; },
	render(t, k, st) {
		W.header(KICK, 'This week, do three things', t, 3);
		W.source('FBI · Public service announcement · 3 Dec 2024', t); // main source only (CERT NZ, NCSC NZ and Own Your Online are on the lesson page)
		W.photo(st.im, 120, 290, 560, 500, t, k.D, { fx: 0.42 });
		const items = [
			['Choose your family word or phrase together', k.at('Choose') - 0.1], // post-QA: on its words
			['Save the real numbers of the people you would help', k.at('Save')],
			['Set your social media accounts to private', k.at('And set')],
		];
		items.forEach(([lab, t0], i) => W.stepCard(i + 1, lab, 730, 290 + i * 172, 1070, 150, appear(t, t0 - 0.2, 0.35), { size: 36 }));
		W.end();
	},
};

// s14 close: lesson 1's end-card layout (W.endCard), the only scene with the logo (fully above y = 800)
SC.s14 = {
	render(t, k) {
		W.endCard('NEXT LESSON', 'Defence is speeding up too', 'How defence is speeding up too.',
			'Based on public guidance from NCSC NZ, Own Your Online, the Department of Internal Affairs and the FBI.', t,
			{ subT: 0.3, discT: 0.3, fadeD: 0.4 }); // r4 QA: subtitle + disclaimer together, full by 0.7 s (23 words need 6.9 s)
	},
};

export async function run(sid) {
	const k = await W.init(sid);
	const sc = SC[sid];
	const st = sc.setup ? await sc.setup() : {};
	window.renderAt = (t) => { S.begin(); sc.render(t, k, st); };
}
