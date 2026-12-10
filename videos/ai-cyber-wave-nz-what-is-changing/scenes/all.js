// Lesson 1 "What is changing": all 14 scenes. Each scene: setup (images) + render(t).
// Words on screen come from vo/clips.py and FACTS.md only. Cards enter on their words (WORDS timings).
// r3 (11 Dec 2026): source lines under the headline (32 px dark ink, dated), logo only on the end card,
// no empty openings, unspoken parentheticals dropped, cards earlier so each is readable >= 2 s before the cut.
import * as W from '../lib/wave.js';
const { S, E, C, ease, seg, appear, clamp, lerp, RED, GREEN, AMBER } = W;
const CH = ['Faster', 'What the reports say', 'What to do'];
const img = (f) => E.loadImage(`../assets/img/${f}`);
const fmt = (n) => n.toLocaleString('en-NZ');

const SC = {};

// s01 hook: Mandiant time-to-exploit bars, 63 -> 5 days
SC.s01 = {
	render(t, k) {
		W.header(CH[0], 'Flaws are being exploited faster', t, 1);
		W.source('Source: Mandiant (Google Cloud), 16 Oct 2024. Averages leave out outliers (2023 with them: 47 days)', t);
		// chart unit from the start, so the first bar is never unexplained
		S.text('Average time to exploit a flaw, in days', 120, 340, { size: 36, color: C.ink2, alpha: appear(t, 0.15, 0.4) });
		const t18 = k.at('2018');
		const rows = [
			['2018 to 2019', 63, t18, 0.25, 2.2],
			['2020 to early 2021', 44, k.at('tracking') - 0.3],
			['2021 to 2022', 32, k.at('tracking') + 0.2],
			['2023', 5, k.at('five')],
		];
		const x0 = 520, maxW = 960, y0 = 380, gap = 96;
		rows.forEach(([lab, v, t0, tIn, fillD], i) => {
			const a = appear(t, (tIn ?? t0) - 0.2, 0.4);
			if (i === 0 && a > 0.01) { const c0 = S.getCtx(); c0.save(); c0.globalAlpha *= a; S.rrect(x0, y0 + 6, maxW, 64, 12); c0.fillStyle = C.surface2; c0.fill(); c0.restore(); }
			if (a < 0.01) return;
			const y = y0 + i * gap;
			const hot = i === 3, first = i === 0;
			const p = ease.out(seg(t, t0 - 0.1, t0 + (fillD ?? 0.9)));
			S.text(lab, x0 - 36, y + 44, { size: 38, color: hot || first ? C.ink : C.ink2, align: 'right', alpha: a });
			const ctx = S.getCtx();
			ctx.save(); ctx.globalAlpha *= a;
			const w = Math.max(14, (v / 63) * maxW * p);
			if (p > 0.01) { S.rrect(x0, y + 6, w, 64, 12); ctx.fillStyle = hot ? C.accent : first ? C.heading : C.lineStrong; ctx.fill(); }
			ctx.restore();
			const big = hot || first;
			S.text(`${Math.round(v * p)} days`, x0 + w + 24, y + 54, { kind: big ? 'display' : 'body', size: big ? 60 : 40, color: hot ? C.accent : C.ink, alpha: a * clamp(p * 4) });
		});
		W.end();
	},
};

// s02 lesson title with photo
SC.s02 = {
	async setup() { return { im: await img('reading-the-reports.jpg') }; },
	render(t, k, st) {
		W.photo(st.im, 1000, 90, 800, 700, t, k.D, { fx: 0.45 });
		const a1 = 0.85 + 0.15 * appear(t, 0, 0.4); // title on screen from frame 0 (no cream flash at the join)
		S.text('THE AI WAVE · LESSON 1', 120, 250, { size: 30, color: C.accent, alpha: a1 });
		S.text('What is', 120, 380, { kind: 'display', size: 120, color: C.ink, alpha: a1 });
		S.text('changing', 120, 510, { kind: 'display', size: 120, color: C.ink, alpha: a1 });
		const tAI = k.at('AI') - 0.1;
		const a2 = appear(t, tAI, 0.4);
		W.pill('AI is starting to speed attacks up', 120, 580, { alpha: a2, size: 36 });
		W.source('Source: NCSC NZ threat report, Sep 2026', t, { t0: tAI, y: 776, maxW: 840 });
		const a3 = appear(t, k.at('This lesson') - 0.1, 0.4);
		W.para('What the public evidence says.', 120, 712, 840, { size: 38, color: C.ink2, alpha: a3 });
		W.end();
	},
};

// s03 the CISA exploited list: real recent rows
// real entries from catalog v2026.12.09 (dateAdded, vendorProject, product)
const KEVROWS = [
	['2026-12-09', 'Meta Platforms', 'WhatsApp'], ['2026-12-09', 'Linux', 'Kernel'],
	['2026-12-09', 'Microsoft', '.NET Framework'], ['2026-12-09', 'Cisco', 'Secure Email Gateway'],
	['2026-12-07', 'Microsoft', 'Exchange Server'],
];
SC.s03 = {
	render(t, k) {
		W.header(CH[0], 'A list of flaws used in attacks', t, 1);
		W.source('Source: CISA Known Exploited Vulnerabilities catalog, version 2026.12.09 (as at 9 Dec 2026)', t);
		const ctx = S.getCtx();
		const cA = appear(t, 0.15, 0.4);
		S.card(120, 300, 1080, 480, { alpha: cA });
		S.text('Known Exploited Vulnerabilities', 170, 372, { size: 40, color: C.ink, alpha: cA });
		S.text('Date added', 170, 432, { size: 36, color: C.ink2, alpha: cA });
		S.text('Vendor and product', 450, 432, { size: 36, color: C.ink2, alpha: cA });
		// rows fill in on entry (no blank table), newest first
		KEVROWS.forEach(([d, v, pr], i) => {
			const a = appear(t, 0.45 + i * 0.15, 0.35) * cA;
			const y = 492 + i * 58;
			ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = C.line; ctx.fillRect(170, y - 40, 980, 2); ctx.restore();
			S.text(d, 170, y, { size: 36, color: C.ink2, alpha: a });
			S.text(`${v} ${pr}`, 450, y, { size: 36, color: C.ink, alpha: a });
		});
		// right: total + exploited badge
		const nA = appear(t, k.at('list') - 0.1, 0.4);
		S.text('1,821', 1260, 440, { kind: 'display', size: 120, color: C.accent, alpha: nA });
		S.text('flaws listed', 1266, 500, { size: 38, color: C.ink, alpha: nA });
		S.text('as at 9 Dec 2026', 1266, 552, { size: 38, color: C.ink2, alpha: nA });
		const bA = appear(t, k.at('used in real') - 0.2, 0.4);
		W.pill('Used in real attacks', 1260, 640, { alpha: bA, size: 36, fill: RED.bg, color: RED.fg, stroke: RED.bd });
		W.end();
	},
};

// s04 + s05 shared chart: additions per year 2023-2026 (annual totals; weekly rates are in the cards)
function yearChart(t, k, o) {
	const data = [['2023', 187], ['2024', 186], ['2025', 245], ['2026', 337, 'to 9 Dec']];
	const base = 680, x0 = o.x0 ?? 200, bw = o.bw ?? 200, gap = o.gap ?? 120, hMax = 330;
	const ctx = S.getCtx();
	ctx.save(); ctx.globalAlpha *= o.static ? 1 : appear(t, 0.15, 0.4); ctx.fillStyle = C.lineStrong; ctx.fillRect(x0 - 40, base, 4 * bw + 3 * gap + 80, 3); ctx.restore();
	data.forEach(([y, v, note], i) => {
		const t0 = o.times[i];
		const a = o.static ? 1 : appear(t, t0 - 0.2, 0.4);
		if (a < 0.01) return;
		const p = o.static ? 1 : ease.out(seg(t, t0 - 0.1, t0 + 0.9));
		const h = (v / 337) * hMax * p, x = x0 + i * (bw + gap);
		ctx.save(); ctx.globalAlpha *= a * (o.dim ?? 1);
		S.rrect(x, base - h, bw, h, 10);
		ctx.fillStyle = i === 3 ? C.accent : i === 2 ? C.heading : C.lineStrong; ctx.fill();
		ctx.restore();
		S.text(fmt(Math.round(v * p)), x + bw / 2, base - h - 22, { kind: 'display', size: 54, color: i === 3 ? C.accent : C.ink, align: 'center', alpha: a * (o.dim ?? 1) * clamp(p * 4) });
		S.text(y, x + bw / 2, base + 50, { size: 38, color: C.ink, align: 'center', alpha: a * (o.dim ?? 1) });
		if (note) S.text(note, x + bw / 2, base + 92, { size: 32, color: C.ink2, align: 'center', alpha: a * (o.dim ?? 1) });
	});
}
SC.s04 = {
	render(t, k) {
		W.header(CH[0], 'The list is growing faster', t, 1);
		W.source('Source: CISA KEV catalog, version 2026.12.09, counted by The Colab (as at 9 Dec 2026)', t);
		S.text('Flaws added per year', 160, 340, { size: 36, color: C.ink2, alpha: appear(t, 0.15, 0.4) });
		yearChart(t, k, { times: [k.at('2023'), k.at('2024'), k.at('2026') - 1.2, k.at('2026')] });
		const a1 = appear(t, k.at('fewer') - 0.1, 0.4);
		const a2 = appear(t, k.at('seven') - 0.1, 0.4);
		S.card(1450, 330, 350, 190, { alpha: a1 });
		S.text('2023 and 2024', 1480, 392, { size: 36, color: C.ink2, alpha: a1 });
		S.text('< 4 a week', 1480, 470, { kind: 'display', size: 60, color: C.ink, alpha: a1 });
		S.card(1450, 550, 350, 190, { alpha: a2, fill: C.accentSoft, stroke: C.accentLine });
		S.text('2026', 1480, 612, { size: 36, color: C.accent, alpha: a2, bg: C.accentSoft });
		S.text('~7 a week', 1480, 690, { kind: 'display', size: 60, color: C.accent, alpha: a2, bg: C.accentSoft });
		W.end();
	},
};
SC.s05 = {
	render(t, k) {
		W.header(CH[0], 'Read the number carefully', t, 1);
		W.source('Source: CISA KEV catalog, version 2026.12.09, counted by The Colab (as at 9 Dec 2026)', t);
		const dim = 1 - 0.55 * appear(t, k.at('That counts') - 0.1, 0.5);
		S.text('Flaws added per year', 120, 340, { size: 36, color: C.ink2, alpha: dim });
		yearChart(t, k, { times: [0, 0, 0, 0], static: true, dim, x0: 160, bw: 180, gap: 80 });
		const ctx = S.getCtx();
		// caveat card
		const a = appear(t, k.at('counts') - 0.1, 0.4);
		S.card(1180, 300, 620, 300, { alpha: a, fill: AMBER.bg, stroke: AMBER.bd });
		S.text('What it counts', 1220, 370, { size: 36, color: AMBER.fg, alpha: a, bg: AMBER.bg });
		W.para('Flaws CISA confirmed and listed. Not a count of attacks.', 1220, 440, 540, { size: 40, color: C.ink, alpha: a, bg: AMBER.bg });
		// trend arrow + pill come in on "But the trend is up" (from "But"), so both hold > 2 s before the cut
		const tT = k.at('But') - 0.1;
		const p = ease.inOut(seg(t, tT, tT + 0.8));
		if (p > 0.01) {
			ctx.save(); ctx.strokeStyle = C.accent; ctx.lineWidth = 10; ctx.lineCap = 'round';
			const ax = 510, ay = 680 - (186 / 337) * 330 - 70, bx = 870, by = 300;
			ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(lerp(ax, bx, p), lerp(ay, by, p)); ctx.stroke();
			if (p > 0.95) { const ang = Math.atan2(by - ay, bx - ax); ctx.beginPath(); ctx.moveTo(bx, by); ctx.lineTo(bx - 40 * Math.cos(ang - 0.5), by - 40 * Math.sin(ang - 0.5)); ctx.moveTo(bx, by); ctx.lineTo(bx - 40 * Math.cos(ang + 0.5), by - 40 * Math.sin(ang + 0.5)); ctx.stroke(); }
			ctx.restore();
		}
		const tA = appear(t, tT + 0.2, 0.4);
		W.pill('Rising since 2024', 1180, 650, { alpha: tA, size: 36 });
		W.end();
	},
};

// s06 NCSC NZ: AI already in attackers' hands, four uses
SC.s06 = {
	render(t, k) {
		W.header(CH[1], 'AI is already in attackers’ hands', t, 2);
		W.source('Source: NCSC NZ, Cyber Threat Report 2026 (Sep 2026)', t);
		const a = appear(t, 0.15, 0.4);
		// post-QA: the quote card has its final width (3 lines) from frame 0. It sits centred while spoken,
		// then slides left before the list ("They use it for ..."), so it never re-wraps mid-scene
		const mv = ease.inOut(seg(t, k.at('They use') - 0.9, k.at('They use') - 0.3));
		const qx = lerp(650, 120, mv);
		S.card(qx, 300, 620, 470, { alpha: a, fill: C.dark, stroke: C.dark });
		S.text('NEW ZEALAND’S NCSC', qx + 50, 380, { size: 32, color: '#9CD2F2', alpha: a, bg: C.dark });
		W.para('“AI capabilities are already in the hands of malicious actors”', qx + 50, 470, 530, { kind: 'display', size: 50, color: '#FFFFFF', alpha: a, bg: C.dark, lh: 64 });
		const uses = [
			['Speed and scale', k.at('speed')],
			['Fake voices and video', k.at('fake')],
			['Targeted phishing', k.at('targeted')],
			['Scouting targets', k.at('and scouting')],
		];
		uses.forEach(([lab, t0], i) => {
			const b = appear(t, t0 - 0.15, 0.35);
			W.stepCard(i + 1, lab, 800, 300 + i * 122, 1000, 100, b, { size: 38 });
		});
		W.end();
	},
};

// s07 phishing: misspelt email becomes flawless
SC.s07 = {
	render(t, k) {
		W.header(CH[1], 'The spelling giveaway is going', t, 2);
		W.source('Sources: NCSC NZ, Cyber Threat Report 2025 (Dec 2025); UK NCSC, 24 Jan 2024', t);
		const ctx = S.getCtx();
		// swap to the AI-written example as the narrator turns to the 2025 report
		const swapT = k.at('The NCSC’s') - 0.2;
		const sw = ease.inOut(seg(t, swapT, swapT + 0.6));
		const a = appear(t, 0.15, 0.4);
		S.card(120, 300, 1000, 340, { alpha: a });
		S.text(sw < 0.5 ? 'Phishing email, old style (illustrative)' : 'Phishing email, AI-written (illustrative)', 170, 366, { size: 36, color: sw < 0.5 ? C.ink2 : RED.fg, alpha: a });
		const bad = ['Dear costumer, you acount', 'has been suspend. Verifiy', 'you details imediatly.'];
		const good = ['Hi Sam, we noticed a new', 'sign-in. Was this you?'];
		const lines = sw < 0.5 ? bad : good, la = a * (sw < 0.5 ? 1 - sw * 2 : (sw - 0.5) * 2);
		lines.forEach((ln, i) => S.text(ln, 170, 450 + i * 70, { size: 46, color: C.ink, alpha: la }));
		if (sw < 0.5) {
			// red underlines on errors, appear on "spelling"
			const u = appear(t, k.at('spelling') - 0.1, 0.4) * la;
			ctx.save(); ctx.globalAlpha *= u; ctx.strokeStyle = RED.solid; ctx.lineWidth = 4; ctx.font = S.font('body', 46);
			const bads = [[0, 'costumer,'], [0, 'acount'], [1, 'suspend.'], [1, 'Verifiy'], [2, 'you'], [2, 'imediatly.']];
			bads.forEach(([li, wd]) => {
				const ln = lines[li], i0 = ln.indexOf(wd);
				const x = 170 + ctx.measureText(ln.slice(0, i0)).width, w = ctx.measureText(wd.replace(/[.,]$/, '')).width, y = 450 + li * 70 + 12;
				ctx.beginPath(); for (let q = 0; q <= w; q += 12) ctx.lineTo(x + q, y + ((q / 12) % 2 ? 6 : 0)); ctx.stroke();
			});
			ctx.restore();
		}
		const r1 = appear(t, k.at('Bad') - 0.1, 0.4) * (1 - clamp(sw * 2));
		W.pill('Old sign: bad spelling', 1170, 330, { alpha: r1, size: 36, fill: RED.bg, color: RED.fg, stroke: RED.bd });
		const r2 = appear(t, k.at('says AI') - 0.2, 0.4);
		if (r2 > 0.01) {
			S.card(1170, 300, 630, 340, { alpha: r2, fill: C.accentSoft, stroke: C.accentLine });
			W.para('AI can write phishing in flawless English or te reo Māori', 1210, 380, 560, { size: 40, color: C.ink, alpha: r2, bg: C.accentSoft });
			S.text('NCSC NZ, 2025', 1210, 600, { size: 36, color: C.accent, alpha: r2, bg: C.accentSoft });
		}
		W.end();
	},
};

// s08 Anthropic: 80-90% of the work done by AI
SC.s08 = {
	render(t, k) {
		W.header(CH[1], 'An AI tool did most of the work', t, 2);
		W.source('Source: Anthropic, 13 Nov 2025: a spying campaign that misused its own AI tool', t);
		const ctx = S.getCtx();
		const a = appear(t, 0.15, 0.4);
		S.text('Share of the campaign’s work', 120, 370, { size: 38, color: C.ink2, alpha: a });
		// the bar fills while the report is introduced (no empty box), and settles at 80% on "80 to 90 percent"
		const p = ease.inOut(seg(t, 0.4, k.at('80') + 0.5));
		const x = 120, y = 400, w = 1680, h = 120;
		ctx.save(); ctx.globalAlpha *= a;
		S.rrect(x, y, w, h, 18); ctx.fillStyle = C.surface; ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = C.line; ctx.stroke();
		if (p > 0.005) { S.rrect(x, y, Math.max(36, w * 0.8 * p), h, 18); ctx.fillStyle = C.accent; ctx.fill(); }
		// 80-90 range band
		const rb = appear(t, k.at('90') - 0.1, 0.4);
		if (rb > 0.01) { ctx.globalAlpha *= rb; ctx.fillStyle = 'rgba(3,109,160,0.35)'; ctx.fillRect(x + w * 0.8 - 18, y, w * 0.1 + 18, h); }
		ctx.restore();
		const pa = appear(t, k.at('80') - 0.1, 0.4);
		S.text('AI: 80 to 90%', x + 40, y + 78, { kind: 'display', size: 56, color: '#FFFFFF', alpha: pa, bg: C.accent });
		// targets
		const tA = appear(t, k.at('tried') - 0.2, 0.4);
		for (let i = 0; i < 30; i++) {
			ctx.save(); ctx.globalAlpha *= appear(t, k.at('tried') + i * 0.03, 0.3);
			ctx.beginPath(); ctx.arc(150 + i * 36, 700, 13, 0, Math.PI * 2); ctx.fillStyle = C.muted; ctx.fill(); ctx.restore();
		}
		S.text('About 30 targets tried', 120, 650, { size: 38, color: C.ink, alpha: tA });
		const bA = appear(t, k.at('and breached') - 0.1, 0.35);
		W.pill('A small number breached', 1240, 670, { alpha: bA, size: 36, fill: RED.bg, color: RED.fg, stroke: RED.solid });
		W.end();
	},
};

// s09 Google: machine speed, same methods
SC.s09 = {
	render(t, k) {
		W.header(CH[1], 'Faster, but the same methods', t, 2);
		W.source('Source: Google Threat Intelligence Group, 17 Nov 2026', t);
		const ctx = S.getCtx();
		const a = appear(t, 0.15, 0.4);
		// speed streaks
		S.card(120, 300, 1680, 200, { alpha: a, fill: C.dark, stroke: C.dark });
		ctx.save(); ctx.globalAlpha *= a; ctx.beginPath(); S.rrect(120, 300, 1680, 200, 20); ctx.clip();
		for (let i = 0; i < 14; i++) {
			const yy = i % 2 ? 312 + (i * 7) % 30 : 470 + (i * 11) % 20; const len = 120 + (i * 37) % 200;
			const xx = ((t * 900 + i * 260) % 2000) - 200;
			ctx.fillStyle = 'rgba(156,210,242,0.35)'; ctx.fillRect(xx, yy, len, 5);
		}
		ctx.restore();
		// "In November 2026, Google's threat team ..." labels the banner from the start
		S.text('GOOGLE’S THREAT TEAM · NOV 2026', 180, 368, { size: 32, color: '#9CD2F2', alpha: a, bg: C.dark });
		S.text('Some attacks now run at machine speed', 180, 450, { kind: 'display', size: 60, color: '#FFFFFF', alpha: a * appear(t, 0.7, 0.4), bg: C.dark });
		const m = appear(t, k.at('stolen') - 0.5, 0.35); // post-QA: arrives with the first card (voice pauses after "the same:")
		S.text('Same methods:', 120, 618, { size: 40, color: C.ink2, alpha: m });
		const c1 = appear(t, k.at('stolen') - 0.4, 0.35), c2 = appear(t, k.at('and unpatched') - 0.1, 0.35);
		W.stepCard('1', 'Stolen passwords', 520, 550, 600, 110, c1, { size: 42 });
		W.stepCard('2', 'Unpatched systems', 1180, 550, 620, 110, c2, { size: 42 });
		W.end();
	},
};

// s10 still early
SC.s10 = {
	render(t, k) {
		W.header(CH[1], 'Some of this is still early', t, 2);
		W.source('Source: Google Threat Intelligence Group, 6 Nov 2025', t);
		const a = appear(t, 0.15, 0.4);
		// post-QA: the quote card sits centred until "had not", then slides left for the early-stage card
		const mv = ease.inOut(seg(t, k.at('had not') - 0.8, k.at('had not') - 0.3));
		const dx = lerp(410, 120, mv) - 120;
		S.card(120 + dx, 300, 1100, 340, { alpha: a });
		S.text('AI-driven malware found in 2025', 170 + dx, 376, { size: 40, color: C.ink, alpha: a });
		const qA = appear(t, 0.5, 0.4); // with the card, so the stage is never an empty box
		const qy = W.para('“...does not demonstrate an ability to compromise a victim network or device.”', 170 + dx, 460, 1000, { kind: 'display', size: 46, color: C.ink, alpha: qA, lh: 62 });
		S.text('Google Threat Intelligence Group, Nov 2025', 170 + dx, qy + 66, { size: 32, color: C.ink2, alpha: qA });
		const sA = appear(t, k.at('had not') - 0.2, 0.4);
		S.card(1280, 300, 520, 340, { alpha: sA, fill: AMBER.bg, stroke: AMBER.bd });
		S.text('EARLY STAGE', 1320, 376, { size: 32, color: AMBER.fg, alpha: sA, bg: AMBER.bg });
		W.para('It had not yet broken into anything.', 1320, 450, 440, { size: 40, color: C.ink, alpha: sA, bg: AMBER.bg });
		W.end();
	},
};

// draw a wrapped quote and highlight phrases (word ranges) as the narrator reaches them
function quoteHi(str, x, y, maxW, size, lh, alpha, marks) {
	const ctx = S.getCtx();
	const lines = S.wrap(str, 'display', size, maxW);
	ctx.save(); ctx.font = S.font('display', size);
	let wi = 0; const space = ctx.measureText(' ').width;
	lines.forEach((ln, li) => {
		let xx = x;
		ln.split(' ').forEach((wd) => {
			const ww = ctx.measureText(wd).width;
			for (const [from, to, h] of marks) {
				if (wi >= from && wi <= to && h > 0.01) {
					ctx.save(); ctx.globalAlpha = alpha * h; ctx.fillStyle = '#CDEBFB';
					const ext = wi < to ? space : 0;
					ctx.fillRect(xx - 4, y + li * lh - size * 0.8, ww + ext + 8, size * 1.08);
					ctx.restore();
				}
			}
			xx += ww + space; wi++;
		});
	});
	ctx.restore();
	lines.forEach((ln, i) => S.text(ln, x, y + i * lh, { kind: 'display', size, color: C.ink, alpha }));
}

// s11 NCSC advice quote: key phrases highlight in step with the voice
SC.s11 = {
	render(t, k) {
		W.header(CH[2], 'The basics still work', t, 3);
		W.source('Source: NCSC NZ, Cyber Threat Report 2026 (Sep 2026)', t);
		const a = appear(t, 0.15, 0.4);
		S.card(120, 300, 1680, 330, { alpha: a, fill: C.surface });
		// words: 0 The 1 best 2 defence 3 against 4 cyber 5 attacks, 6 by 7 humans 8 or 9 AI, 10 continues 11 to 12 be 13 effective 14 cyber 15 security 16 controls.
		const q = '“The best defence against cyber attacks, by humans or AI, continues to be effective cyber security controls.”';
		const h1 = appear(t, k.at('the best') - 0.1, 0.3), h2 = appear(t, k.at('humans') - 0.1, 0.3), h3 = appear(t, k.at('good security') - 0.1, 0.3);
		quoteHi(q, 180, 390, 1560, 52, 70, a, [[0, 2, h1], [6, 9, h2], [13, 16, h3]]);
		S.text('NEW ZEALAND’S NCSC', 180, 590, { size: 32, color: C.accent, alpha: a });
		const u = appear(t, k.at('What has changed') - 0.1, 0.4);
		S.card(120, 660, 1100, 120, { alpha: u, fill: C.accent, stroke: C.accent });
		S.text('What has changed is the urgency.', 170, 736, { kind: 'display', size: 54, color: '#FFFFFF', alpha: u, bg: C.accent });
		W.end();
	},
};

// s12 the window shrinks
SC.s12 = {
	render(t, k) {
		W.header(CH[2], 'The window to update is shrinking', t, 3);
		W.source('Source: UK NCSC, 7 May 2025', t);
		const ctx = S.getCtx();
		const a = appear(t, 0.15, 0.4);
		const shrink1 = ease.inOut(seg(t, k.at('shrunk') - 0.2, k.at('days') + 0.4));
		const shrink2 = ease.inOut(seg(t, k.at('shrink') - 0.2, k.at('further') + 0.6));
		const L = 220, full = 1400;
		const w = full * (1 - 0.72 * shrink1 - 0.14 * shrink2);
		const y = 400;
		ctx.save(); ctx.globalAlpha *= a;
		ctx.fillStyle = C.lineStrong; ctx.fillRect(L, y + 60, full + 140, 4);
		ctx.save(); ctx.setLineDash([14, 10]); ctx.lineWidth = 2; ctx.strokeStyle = C.lineStrong; S.rrect(L, y, full, 124, 16); ctx.stroke(); ctx.restore();
		S.rrect(L, y, w, 124, 16); ctx.fillStyle = C.accentSoft; ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = C.accentLine; ctx.stroke();
		ctx.fillStyle = C.heading; ctx.fillRect(L - 4, y - 30, 8, 184);
		ctx.fillStyle = RED.solid; ctx.fillRect(L + w - 4, y - 30, 8, 184);
		ctx.restore();
		S.text('Flaw goes public', L - 10, y - 50, { size: 38, color: C.ink, alpha: a });
		S.text('Attackers use it', Math.min(L + w - 10, 1500), y + 200, { size: 38, color: RED.fg, alpha: a, align: 'left' });
		const lab = shrink1 > 0.5 ? 'Days' : 'Time to update';
		S.text(lab, L + 30, y + 80, { kind: 'display', size: 48, color: C.accent, alpha: a, bg: C.accentSoft });
		const aiA = appear(t, k.at('It says') - 0.1, 0.4);
		W.pill('AI is almost certain to shrink it further', 120, 660, { alpha: aiA, size: 36 });
		const uA = appear(t, k.at('So updates') - 0.2, 0.4);
		S.card(1260, 650, 540, 100, { alpha: uA, fill: C.dark, stroke: C.dark });
		S.text('Updates can’t wait', 1300, 715, { kind: 'display', size: 50, color: '#FFFFFF', alpha: uA, bg: C.dark });
		W.end();
	},
};

// s13 do this week
SC.s13 = {
	async setup() { return { im: await img('updates-at-home.jpg') }; },
	render(t, k, st) {
		W.header(CH[2], 'This week, do three things', t, 3);
		W.source('Sources: Own Your Online, Five quick steps (checked 11 Dec 2026); NCSC NZ report, Sep 2026', t);
		W.photo(st.im, 120, 290, 640, 456, t, k.D, { fx: 0.4 });
		const items = [
			['Turn on automatic updates', k.at('Turn on automatic'), 'Phone, computer and apps', k.at('phone')],
			['Replace devices that no longer get updates', k.at('Replace')],
			['Turn on two-factor authentication', k.at('two-factor'), 'Email, banking, social media', k.at('email')],
		];
		items.forEach(([lab, t0, sub, ts], i) => W.stepCard(i + 1, lab, 820, 290 + i * 158, 980, 140, appear(t, t0 - 0.2, 0.4),
			{ size: 40, sub, subA: sub ? appear(t, ts - 0.1, 0.4) : 0 }));
		W.end();
	},
};

// s14 close: the only scene with the logo (fully above y = 800)
SC.s14 = {
	render(t, k) {
		const a = 0.85 + 0.15 * appear(t, 0, 0.4); // end card content from frame 0 (no blank cream frame before the outro)
		S.text('NEXT LESSON', 120, 300, { size: 32, color: C.accent, alpha: a });
		S.text('Scams get personal', 120, 430, { kind: 'display', size: 110, color: C.ink, alpha: a });
		W.para('How AI is making scams personal.', 120, 540, 1300, { size: 40, color: C.ink2, alpha: appear(t, 0.4, 0.5) }); // post-QA: in before the disclaimer (reading order, no blank band)
		const d = appear(t, 0.7, 0.5);
		S.text('General information, not professional security advice.', 120, 690, { size: 36, color: C.ink2, alpha: d });
		S.text('Based on public reports from NCSC NZ, UK NCSC, CISA, Mandiant, Google, Anthropic.', 120, 744, { size: 32, color: C.ink2, alpha: d });
		S.logoCentre(1580, 380, 340, a);
	},
};

export async function run(sid) {
	const k = await W.init(sid);
	const sc = SC[sid];
	const st = sc.setup ? await sc.setup() : {};
	window.renderAt = (t) => { S.begin(); sc.render(t, k, st); };
}
