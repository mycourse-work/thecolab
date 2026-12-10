// Lesson 2 "Scams get personal": all 14 scenes. Words on screen come from vo/clips.py and FACTS.md only.
import * as W from '../lib/wave.js';
const { S, E, C, ease, seg, appear, clamp, lerp, RED, GREEN, AMBER } = W;
const CH = ['What changed', 'Habits that work', 'If it happens'];
const img = (f) => E.loadImage(`../assets/img/${f}`);
const SC = {};

// phone frame with screen callback
function phone(x, y, w, h, a, fn) {
	const ctx = S.getCtx();
	ctx.save(); ctx.globalAlpha *= a;
	ctx.shadowColor = 'rgba(38,51,65,0.18)'; ctx.shadowBlur = 30; ctx.shadowOffsetY = 10;
	S.rrect(x, y, w, h, 54); ctx.fillStyle = C.dark; ctx.fill(); ctx.shadowColor = 'transparent';
	S.rrect(x + 16, y + 16, w - 32, h - 32, 40); ctx.fillStyle = '#FFFFFF'; ctx.fill();
	ctx.restore();
	fn(x + 16, y + 16, w - 32, h - 32);
}
function bubble(x, y, w, lines, a, o = {}) {
	const ctx = S.getCtx(); const size = o.size || 38, lh = size * 1.28, h = lines.length * lh + 44;
	ctx.save(); ctx.globalAlpha *= a; S.rrect(x, y, w, h, 28); ctx.fillStyle = o.fill || '#E9EDF1'; ctx.fill(); ctx.restore();
	lines.forEach((ln, i) => S.text(ln, x + 28, y + 22 + size * 0.85 + i * lh, { size, color: o.color || C.ink, alpha: a, bg: o.fill || '#E9EDF1' }));
	return h;
}
function wave(x, y, w, h, t, a, col) {
	const ctx = S.getCtx(); ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = col;
	for (let i = 0; i < 34; i++) {
		const amp = (0.25 + 0.75 * Math.abs(Math.sin(i * 1.7 + t * 5))) * h;
		S.rrect(x + i * (w / 34), y + (h - amp) / 2, w / 34 - 6, amp, 3); ctx.fill();
	}
	ctx.restore();
}

// s01 the "Hi Mum" text
SC.s01 = {
	render(t, k) {
		W.header(CH[0], 'A text you may have seen', t, 1);
		W.source('NCSC NZ alert, 8 Aug 2023', t);
		const a = appear(t, 0.1, 0.5);
		phone(220, 290, 560, 500, a, (x, y, w) => {
			S.text('+64 2X XXX XXXX', x + w / 2, y + 60, { size: 34, color: C.muted, align: 'center', alpha: a, bg: '#FFFFFF' });
			S.text('Unknown number', x + w / 2, y + 102, { size: 32, color: C.muted, align: 'center', alpha: a, bg: '#FFFFFF' });
			const b1 = appear(t, k.at('Hi') - 0.2, 0.4);
			bubble(x + 30, y + 140, 440, ['Hi Mum, I dropped', 'my phone.'], b1);
			const b2 = appear(t, k.at('This') - 0.2, 0.4);
			bubble(x + 30, y + 300, 440, ['This is my new', 'number.'], b2);
		});
		const c = appear(t, k.at('New Zealanders') - 0.1, 0.5);
		S.text('Sent to New Zealanders', 900, 420, { size: 40, color: C.ink2, alpha: c });
		S.text('since at least', 900, 490, { size: 40, color: C.ink2, alpha: c });
		const y = appear(t, k.at('2023') - 0.1, 0.5);
		S.text('2023', 900, 660, { kind: 'display', size: 180, color: C.accent, alpha: y });
		S.text('Illustrative message', 900, 760, { size: 34, color: C.muted, alpha: c });
		W.end();
	},
};

// s02 voice message + FBI warning
SC.s02 = {
	async setup() { return { im: await img('voice-message-worry.jpg') }; },
	render(t, k, st) {
		W.header(CH[0], 'Now imagine it is his voice', t, 1);
		W.source('FBI public service announcement, 3 Dec 2024', t);
		W.photo(st.im, 120, 290, 820, 500, t, k.D, { fy: 0.3 });
		const v = appear(t, k.at('voice') - 0.2, 0.5);
		const ctx = S.getCtx();
		ctx.save(); ctx.globalAlpha *= v; S.rrect(140, 690, 300, 80, 40); ctx.fillStyle = 'rgba(31,43,56,0.86)'; ctx.fill(); ctx.restore();
		wave(170, 702, 240, 56, t, v, '#9CD2F2');
		const f = appear(t, k.at('FBI') - 0.2, 0.5);
		S.card(1000, 290, 800, 500, { alpha: f });
		S.text('FBI WARNING', 1050, 362, { size: 34, color: RED.solid, alpha: f });
		W.para('Criminals use AI to fake a loved one’s voice in a crisis, asking for money.', 1050, 440, 700, { size: 44, color: C.ink, alpha: f, lh: 58 });
		const q = appear(t, k.at('crisis') - 0.1, 0.5);
		W.pill('“immediate financial assistance”', 1050, 670, { alpha: q, size: 36, fill: RED.bg, color: RED.fg, stroke: RED.bd });
		W.end();
	},
};

// s03 title
SC.s03 = {
	async setup() { return { im: await img('listening.jpg') }; },
	render(t, k, st) {
		W.photo(st.im, 1000, 90, 800, 700, t, k.D, { fx: 0.55 });
		const a = appear(t, 0.1, 0.6);
		S.text('THE COMING WAVE · LESSON 2', 120, 250, { size: 30, color: C.accent, alpha: a });
		S.text('Scams get', 120, 380, { kind: 'display', size: 120, color: C.ink, alpha: a });
		S.text('personal', 120, 510, { kind: 'display', size: 120, color: C.ink, alpha: a });
		W.para('How AI makes scams personal, and the habits that stop them.', 120, 640, 820, { size: 40, color: C.ink2, alpha: appear(t, k.at('how') - 0.3, 0.5) });
		W.end();
	},
};

// s04 old tells disappear
SC.s04 = {
	render(t, k) {
		W.header(CH[0], 'The old warning signs are fading', t, 1);
		W.source('FBI, 3 Dec 2024; NCSC NZ, Cyber Threat Report 2026', t);
		const ctx = S.getCtx();
		const a = appear(t, 0.2, 0.5);
		S.card(120, 300, 640, 220, { alpha: a, fill: RED.bg, stroke: RED.bd });
		S.text('OLD WARNING SIGN', 170, 370, { size: 32, color: RED.fg, alpha: a, bg: RED.bg });
		S.text('Clumsy spelling', 170, 450, { kind: 'display', size: 64, color: C.ink, alpha: a, bg: RED.bg });
		const x = ease.out(seg(t, k.at('fixes') - 0.1, k.at('fixes') + 0.6));
		if (x > 0) { ctx.save(); ctx.strokeStyle = RED.solid; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(165, 430); ctx.lineTo(165 + 470 * x, 430); ctx.stroke(); ctx.restore(); }
		const items = [['AI fixes the mistakes', k.at('fixes')], ['Copies how people write', k.at('copies')], ['Translates into other languages', k.at('translates')]];
		items.forEach(([lab, t0], i) => W.stepCard(i + 1, lab, 840, 300 + i * 160, 960, 130, appear(t, t0 - 0.2, 0.5), { size: 42 }));
		const n = appear(t, k.at('copies') - 0.2, 0.5);
		W.para('Judge a message by what it asks you to do.', 120, 640, 640, { size: 38, color: C.ink2, alpha: n });
		W.end();
	},
};

// s05 deepfake video call
SC.s05 = {
	render(t, k) {
		W.header(CH[0], 'Even video calls can be faked', t, 1);
		W.source('NCSC NZ Insights, Quarter One 2025 (case from 2024)', t);
		const ctx = S.getCtx();
		const a = appear(t, 0.3, 0.5);
		S.card(120, 290, 940, 510, { alpha: a, fill: C.dark, stroke: C.dark });
		const tiles = [['Chief financial officer', 'DEEPFAKE'], ['Colleague', 'AI-GENERATED'], ['Colleague', 'AI-GENERATED'], ['Finance worker', 'REAL']];
		tiles.forEach(([n, tag], i) => {
			const tx = 150 + (i % 2) * 450, ty = 320 + Math.floor(i / 2) * 230, ta = appear(t, 0.4 + i * 0.15, 0.4);
			ctx.save(); ctx.globalAlpha *= ta; S.rrect(tx, ty, 430, 210, 16); ctx.fillStyle = '#2E3D4D'; ctx.fill();
			ctx.beginPath(); ctx.arc(tx + 215, ty + 86, 44, 0, Math.PI * 2); ctx.fillStyle = '#4A5C6E'; ctx.fill();
			ctx.beginPath(); ctx.ellipse(tx + 215, ty + 190, 80, 50, 0, Math.PI, 0); ctx.fill(); ctx.restore();
			ctx.save(); ctx.globalAlpha *= ta; ctx.fillStyle = 'rgba(15,22,30,0.85)'; ctx.fillRect(tx, ty + 160, 430, 50); ctx.restore();
			S.text(n === 'Chief financial officer' ? 'Finance chief' : n, tx + 18, ty + 197, { size: 32, color: '#FFFFFF', alpha: ta, bg: '#0F161E' });
			const tg = appear(t, k.at('deepfaked') - 0.2, 0.4) * ta;
			if (i < 3) W.pill(tag, tx + 420, ty + 112, { alpha: tg, size: 32, align: 'right', fill: RED.bg, color: RED.fg });
		});
		const m = appear(t, k.at('25') - 0.2, 0.5);
		S.text('US$25 million', 1120, 470, { kind: 'display', size: 96, color: RED.solid, alpha: m });
		W.para('A finance worker in Hong Kong was tricked into sending it after a call with a deepfaked chief financial officer.', 1120, 560, 680, { size: 38, color: C.ink, alpha: appear(t, k.at('Hong') - 0.2, 0.5) });
		S.text('Illustration, not the real call', 1120, 770, { size: 32, color: C.muted, alpha: a });
		W.end();
	},
};

// s06 NZ context: not yet common + incident ranking
SC.s06 = {
	render(t, k) {
		W.header(CH[0], 'Here in New Zealand', t, 1);
		W.source('NCSC NZ Insights Q1 2025; NCSC NZ Cyber Threat Report 2026 (year to 30 June 2026)', t);
		const a = appear(t, 0.2, 0.5);
		S.card(120, 300, 720, 400, { alpha: a });
		S.text('NCSC NZ, 2025', 170, 370, { size: 34, color: C.accent, alpha: a });
		W.para('“These kinds of events are not yet common here in New Zealand, but ... we may see them happening more often.”', 170, 450, 620, { kind: 'display', size: 44, color: C.ink, alpha: a, lh: 60 });
		const rows = [['Scams and fraud', 1566], ['Phishing and credential harvesting', 1402], ['Unauthorised access', 815]];
		const b = appear(t, k.at('Scams') - 0.2, 0.5);
		S.text('Largest incident types reported', 900, 340, { size: 36, color: C.ink, alpha: b });
		S.text('to the NCSC, year to June 2026', 900, 388, { size: 36, color: C.ink2, alpha: b });
		const ctx = S.getCtx();
		rows.forEach(([lab, v], i) => {
			const ra = appear(t, k.at('Scams') + i * 0.18, 0.4);
			const p = ease.out(seg(t, k.at('Scams') + i * 0.18, k.at('Scams') + 1.2 + i * 0.18));
			const y = 470 + i * 112;
			S.text(lab, 900, y, { size: 36, color: i === 0 ? C.ink : C.ink2, alpha: ra });
			ctx.save(); ctx.globalAlpha *= ra; S.rrect(900, y + 18, (v / 1566) * 720 * p + 8, 36, 8); ctx.fillStyle = i === 0 ? C.accent : C.lineStrong; ctx.fill(); ctx.restore();
			S.text(v.toLocaleString('en-NZ'), 1800, y + 50, { size: 38, color: i === 0 ? C.accent : C.ink2, align: 'right', alpha: ra });
		});
		W.end();
	},
};

// s07 the scam needs you to hurry
SC.s07 = {
	render(t, k) {
		W.header(CH[1], 'The scam needs you to hurry', t, 2);
		W.source('NCSC NZ, Cyber Threat Report 2026', t);
		const ctx = S.getCtx();
		const a = appear(t, 0.2, 0.5);
		const stop = k.at('slow') - 0.1;
		const spin = t < stop ? t * 5 : stop * 5 + (1 - Math.exp(-(t - stop) * 3)) * 0.6;
		const cx = 480, cy = 540, r = 210;
		ctx.save(); ctx.globalAlpha *= a;
		ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fillStyle = C.surface; ctx.fill(); ctx.lineWidth = 10; ctx.strokeStyle = t < stop ? RED.solid : GREEN.solid; ctx.stroke();
		for (let i = 0; i < 12; i++) { const an = i * Math.PI / 6; ctx.fillStyle = C.lineStrong; ctx.fillRect(cx + Math.cos(an) * (r - 34) - 4, cy + Math.sin(an) * (r - 34) - 4, 8, 8); }
		ctx.strokeStyle = C.ink; ctx.lineWidth = 12; ctx.lineCap = 'round';
		ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.cos(spin - Math.PI / 2) * (r - 60), cy + Math.sin(spin - Math.PI / 2) * (r - 60)); ctx.stroke();
		ctx.restore();
		const p1 = appear(t, k.at('act') - 0.2, 0.5);
		S.card(820, 320, 980, 170, { alpha: p1, fill: RED.bg, stroke: RED.bd });
		S.text('WHAT THE SCAM WANTS', 870, 375, { size: 32, color: RED.fg, alpha: p1, bg: RED.bg });
		S.text('Act fast, before you check', 870, 450, { kind: 'display', size: 56, color: RED.fg, alpha: p1, bg: RED.bg });
		const p2 = appear(t, k.at('build') - 0.2, 0.5);
		S.card(820, 540, 980, 170, { alpha: p2, fill: GREEN.bg, stroke: GREEN.bd });
		S.text('Habits that slow things down', 870, 645, { kind: 'display', size: 56, color: GREEN.fg, alpha: p2, bg: GREEN.bg });
		W.end();
	},
};

// s08 habit 1: family word
SC.s08 = {
	async setup() { return { im: await img('family-word.jpg') }; },
	render(t, k, st) {
		W.header(CH[1], 'Habit 1: a secret family word', t, 2);
		W.source('FBI public service announcement, 3 Dec 2024', t);
		W.photo(st.im, 120, 290, 780, 500, t, k.D, { fx: 0.5 });
		const a = appear(t, k.at('agree') - 0.2, 0.5);
		W.stepCard(1, 'Agree a secret family word or phrase', 960, 300, 840, 150, a, { size: 40 });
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
		W.header(CH[1], 'Habit 2: hang up and call back', t, 2);
		W.source('NCSC NZ alert, 8 Aug 2023; FBI, 3 Dec 2024', t);
		const a = appear(t, 0.2, 0.5);
		const hung = appear(t, k.at('hang') - 0.1, 0.4);
		phone(220, 290, 500, 500, a, (x, y, w) => {
			S.text('Incoming call', x + w / 2, y + 70, { size: 34, color: C.muted, align: 'center', alpha: a * (1 - hung), bg: '#FFFFFF' });
			S.text('Unknown number', x + w / 2, y + 130, { size: 40, color: C.ink, align: 'center', alpha: a * (1 - hung), bg: '#FFFFFF' });
			S.text('You hung up', x + w / 2, y + 130, { size: 40, color: GREEN.fg, align: 'center', alpha: a * hung, bg: '#FFFFFF' });
			const c = appear(t, k.at('call back') - 0.1, 0.5);
			S.text('Your contacts', x + 40, y + 220, { size: 34, color: C.muted, alpha: c, bg: '#FFFFFF' });
			[['Mum', 'saved'], ['Ben', 'saved'], ['My bank', 'saved']].forEach(([n, d], i) => {
				const ca = appear(t, k.at('call back') + i * 0.15, 0.4);
				S.text(n, x + 40, y + 285 + i * 64, { size: 38, color: C.ink, alpha: ca, bg: '#FFFFFF' });
				S.text(d, x + w - 30, y + 285 + i * 64, { size: 32, color: C.muted, align: 'right', alpha: ca, bg: '#FFFFFF' });
			});
		});
		const s1 = appear(t, k.at('call back') - 0.2, 0.5);
		W.stepCard('✓', 'Call back on a number you already have', 800, 320, 1000, 140, s1, { size: 40, badge: GREEN.solid });
		const s2 = appear(t, k.at('Not the number') - 0.2, 0.5);
		W.stepCard('✕', 'Not the number that called you', 800, 500, 1000, 120, s2, { size: 40, badge: RED.solid });
		const s3 = appear(t, k.at('not one') - 0.2, 0.5);
		W.stepCard('✕', 'Not a number in the message', 800, 650, 1000, 120, s3, { size: 40, badge: RED.solid });
		W.end();
	},
};

// s10 habit 3: at work
SC.s10 = {
	async setup() { return { im: await img('callback-check.jpg') }; },
	render(t, k, st) {
		W.header(CH[1], 'Habit 3: check money changes', t, 2);
		W.source('NCSC NZ Insights, Quarter One 2025', t);
		W.photo(st.im, 120, 290, 780, 500, t, k.D, { fy: 0.35 });
		const a = appear(t, 0.3, 0.5);
		S.card(960, 300, 840, 270, { alpha: a });
		S.text('Payments and bank detail changes', 1010, 380, { size: 40, color: C.ink, alpha: a });
		const b = a;
		W.para('Always checked another way first, on a number already on file.', 1010, 460, 740, { size: 38, color: C.ink2, alpha: b });
		W.end();
	},
};

// s11 habit 4: private
SC.s11 = {
	render(t, k) {
		W.header(CH[1], 'Habit 4: give them less to copy', t, 2);
		W.source('FBI, 3 Dec 2024; Own Your Online, Five quick steps (checked Dec 2026)', t);
		const ctx = S.getCtx();
		const a = appear(t, 0.2, 0.5);
		const on = ease.inOut(seg(t, k.at('private') - 0.1, k.at('private') + 0.5));
		S.card(120, 320, 900, 260, { alpha: a });
		S.text('Who can see my posts', 170, 410, { size: 40, color: C.ink, alpha: a });
		S.text(on > 0.5 ? 'Friends only' : 'Public', 170, 500, { size: 40, color: on > 0.5 ? GREEN.fg : C.ink2, alpha: a });
		ctx.save(); ctx.globalAlpha *= a;
		S.rrect(800, 410, 160, 84, 42); ctx.fillStyle = on > 0.5 ? GREEN.solid : C.lineStrong; ctx.fill();
		ctx.beginPath(); ctx.arc(842 + 76 * on, 452, 32, 0, Math.PI * 2); ctx.fillStyle = '#FFFFFF'; ctx.fill(); ctx.restore();
		const b = appear(t, k.at('Less') - 0.2, 0.5);
		S.card(1080, 320, 720, 260, { alpha: b, fill: C.accentSoft, stroke: C.accentLine });
		W.para('Less public video and voice means less to copy.', 1130, 420, 620, { size: 42, color: C.ink, alpha: b, bg: C.accentSoft });
		W.end();
	},
};

// s12 if it happens
SC.s12 = {
	render(t, k) {
		W.header(CH[2], 'If you have already paid', t, 3);
		W.source('Own Your Online; NCSC NZ; Department of Internal Affairs (checked 11 Dec 2026)', t);
		const steps = [
			['Call your bank straight away', k.at('call')],
			['Report it to the NCSC: 0800 114 115', k.at('report')],
			['Forward scam texts free to 7726', k.at('forward')],
		];
		steps.forEach(([lab, t0], i) => W.stepCard(i + 1, lab, 120, 300 + i * 160, 1200, 134, Math.max(i === 0 ? 0.35 * appear(t, 0.2, 0.5) : 0, appear(t, t0 - 0.2, 0.5)), { size: 46 }));
		const d = appear(t, k.at('forward') + 0.8, 0.5);
		S.card(1380, 300, 420, 290, { alpha: d, fill: AMBER.bg, stroke: AMBER.bd });
		W.para('Someone in danger, or a crime happening now? Call 111.', 1420, 390, 340, { size: 38, color: AMBER.fg, alpha: d, bg: AMBER.bg });
		W.end();
	},
};

// s13 do this week
SC.s13 = {
	async setup() { return { im: await img('saving-numbers.jpg') }; },
	render(t, k, st) {
		W.header('Your next steps', 'This week, do three things', t, 3);
		W.source('FBI, 3 Dec 2024; NCSC NZ, 2023 and 2025; Own Your Online (checked Dec 2026)', t);
		W.photo(st.im, 120, 290, 620, 500, t, k.D, { fx: 0.42 });
		const items = [
			['Choose your family word or phrase together', k.at('Choose')],
			['Save the real numbers of the people you would help', k.at('Save')],
			['Set your social media accounts to private', k.at('And set')],
		];
		items.forEach(([lab, t0], i) => W.stepCard(i + 1, lab, 800, 290 + i * 172, 1000, 150, appear(t, t0 - 0.2, 0.5), { size: 38 }));
		W.end();
	},
};

// s14 close
SC.s14 = {
	render(t, k) {
		const a = appear(t, 0.2, 0.6);
		S.text('NEXT LESSON', 120, 300, { size: 32, color: C.accent, alpha: a });
		S.text('Defence is speeding up too', 120, 430, { kind: 'display', size: 96, color: C.ink, alpha: appear(t, 0.5, 0.6) });
		const d = appear(t, 1.0, 0.6);
		S.text('General information, not professional security advice.', 120, 700, { size: 36, color: C.ink2, alpha: d });
		S.text('Based on public guidance from NCSC NZ, Own Your Online, DIA and the FBI.', 120, 754, { size: 32, color: C.muted, alpha: d });
		S.logoCorner(a);
	},
};

export async function run(sid) {
	const k = await W.init(sid);
	const sc = SC[sid];
	const st = sc.setup ? await sc.setup() : {};
	window.renderAt = (t) => { S.begin(); sc.render(t, k, st); };
}
