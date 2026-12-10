// Lesson 1 "What is changing": all 14 scenes. Each scene: setup (images) + render(t).
// Words on screen come from vo/clips.py and FACTS.md only. Cards enter on their words (WORDS timings).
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
		W.source("Mandiant (Google Cloud), 16 Oct 2024. Averages exclude outliers (2023 incl. outliers: 47 days)", t);
		const rows = [
			['2018 to 2019', 63, k.at('63'), k.at('2018')],
			['2020 to early 2021', 44, k.at('tracking') - 0.3],
			['2021 to 2022', 32, k.at('tracking') + 0.2],
			['2023', 5, k.at('five')],
		];
		const x0 = 520, maxW = 960, y0 = 300, gap = 100;
		rows.forEach(([lab, v, t0, tIn], i) => {
			const a = appear(t, (tIn ?? t0) - 0.2, 0.5);
			if (i === 0 && a > 0.01) { const c0 = S.getCtx(); c0.save(); c0.globalAlpha *= a; S.rrect(x0, y0 + 6, maxW, 64, 12); c0.fillStyle = C.surface2; c0.fill(); c0.restore(); }
			if (a < 0.01) return;
			const y = y0 + i * gap;
			const hot = i === 3, first = i === 0;
			const p = ease.out(seg(t, t0 - 0.1, t0 + 0.9));
			S.text(lab, x0 - 36, y + 44, { size: 38, color: hot || first ? C.ink : C.ink2, align: 'right', alpha: a });
			const ctx = S.getCtx();
			ctx.save(); ctx.globalAlpha *= a;
			const w = Math.max(14, (v / 63) * maxW * p);
			if (p > 0.01) { S.rrect(x0, y + 6, w, 64, 12); ctx.fillStyle = hot ? C.accent : first ? C.heading : C.lineStrong; ctx.fill(); }
			ctx.restore();
			const big = hot || first;
			S.text(`${Math.round(v * p)} days`, x0 + w + 24, y + 54, { kind: big ? 'display' : 'body', size: big ? 60 : 40, color: hot ? C.accent : C.ink, alpha: a * clamp(p * 4) });
		});
		// callout on the five days
		const cA = appear(t, k.at('leaving') - 0.1, 0.5);
		if (cA > 0.01) W.pill('Average time to exploit, in days', 520, 700 - (1 - cA) * 10, { alpha: cA, size: 36, fill: C.surface, stroke: C.line, color: C.ink2 });
		W.end();
	},
};

// s02 lesson title with photo
SC.s02 = {
	async setup() { return { im: await img('reading-the-reports.jpg') }; },
	render(t, k, st) {
		W.photo(st.im, 1000, 90, 800, 700, t, k.D, { fx: 0.45 });
		const a1 = appear(t, 0.1, 0.6);
		S.text('THE COMING WAVE · LESSON 1', 120, 250, { size: 30, color: C.accent, alpha: a1 });
		S.text('What is', 120, 380, { kind: 'display', size: 120, color: C.ink, alpha: a1 });
		S.text('changing', 120, 510, { kind: 'display', size: 120, color: C.ink, alpha: a1 });
		const a2 = appear(t, k.at('AI') - 0.1, 0.5);
		W.pill('AI is starting to speed attacks up', 120, 580, { alpha: a2, size: 36 });
		const a3 = appear(t, k.at('This lesson') - 0.1, 0.5);
		W.para('What the public evidence says, and what it means for you.', 120, 720, 820, { size: 38, color: C.ink2, alpha: a3 });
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
		W.source('CISA KEV catalog, version 2026.12.09', t);
		const ctx = S.getCtx();
		const cA = appear(t, 0.2, 0.6);
		S.card(120, 300, 1080, 480, { alpha: cA });
		S.text('Known Exploited Vulnerabilities', 170, 372, { size: 40, color: C.ink, alpha: cA });
		S.text('Date added', 170, 432, { size: 36, color: C.muted, alpha: cA });
		S.text('Vendor and product', 450, 432, { size: 36, color: C.muted, alpha: cA });
		KEVROWS.forEach(([d, v, pr], i) => {
			const a = appear(t, k.at('list') + i * 0.22, 0.4) * cA;
			const y = 492 + i * 58;
			ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = C.line; ctx.fillRect(170, y - 40, 980, 2); ctx.restore();
			S.text(d, 170, y, { size: 36, color: C.ink2, alpha: a });
			S.text(`${v} ${pr}`, 450, y, { size: 36, color: C.ink, alpha: a });
		});
		// right: total + exploited badge
		const nA = appear(t, k.at('known') - 0.1, 0.5);
		S.text('1,821', 1260, 440, { kind: 'display', size: 120, color: C.accent, alpha: nA });
		S.text('flaws listed', 1266, 500, { size: 38, color: C.ink, alpha: nA });
		S.text('as at 9 Dec 2026', 1266, 552, { size: 38, color: C.ink2, alpha: nA });
		const bA = appear(t, k.at('real attacks') - 0.2, 0.5);
		W.pill('Used in real attacks', 1260, 640, { alpha: bA, size: 36, fill: RED.bg, color: RED.fg, stroke: RED.bd });
		W.end();
	},
};

// s04 + s05 shared chart: additions per year 2023-2026
function yearChart(t, k, o) {
	const data = [['2023', 187, '3.6 a week'], ['2024', 186, '3.6 a week'], ['2025', 245, '4.7 a week'], ['2026*', 337, '6.9 a week']];
	const base = 700, x0 = o.x0 ?? 200, bw = o.bw ?? 200, gap = o.gap ?? 120, hMax = 340;
	const ctx = S.getCtx();
	ctx.save(); ctx.fillStyle = C.lineStrong; ctx.fillRect(x0 - 40, base, 4 * bw + 3 * gap + 80, 3); ctx.restore();
	data.forEach(([y, v, wk], i) => {
		const t0 = o.times[i];
		const a = o.static ? 1 : appear(t, t0 - 0.2, 0.5);
		if (a < 0.01) return;
		const p = o.static ? 1 : ease.out(seg(t, t0 - 0.1, t0 + 0.9));
		const h = (v / 337) * hMax * p, x = x0 + i * (bw + gap);
		ctx.save(); ctx.globalAlpha *= a * (o.dim ?? 1);
		S.rrect(x, base - h, bw, h, 10);
		ctx.fillStyle = i === 3 ? C.accent : i === 2 ? C.heading : C.lineStrong; ctx.fill();
		ctx.restore();
		S.text(fmt(Math.round(v * p)), x + bw / 2, base - h - 22, { kind: 'display', size: 54, color: i === 3 ? C.accent : C.ink, align: 'center', alpha: a * (o.dim ?? 1) * clamp(p * 4) });
		S.text(y, x + bw / 2, base + 50, { size: 38, color: C.ink, align: 'center', alpha: a * (o.dim ?? 1) });
	});
}
SC.s04 = {
	render(t, k) {
		W.header(CH[0], 'More flaws added each week', t, 1);
		W.source('CISA KEV catalog v2026.12.09, counted by The Colab. *2026 = 1 Jan to 9 Dec', t);
		yearChart(t, k, { times: [k.at('2023'), k.at('2024'), k.at('2026') - 1.2, k.at('2026')] });
		const a1 = appear(t, k.at('fewer') - 0.1, 0.5);
		const a2 = appear(t, k.at('seven') - 0.1, 0.5);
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
		W.source('CISA KEV catalog v2026.12.09, counted by The Colab. *2026 = 1 Jan to 9 Dec', t);
		const dim = 1 - 0.55 * appear(t, k.at('That counts') - 0.1, 0.5);
		yearChart(t, k, { times: [0, 0, 0, 0], static: true, dim, x0: 160, bw: 180, gap: 80 });
		const ctx = S.getCtx();
		// caveat card
		const a = appear(t, k.at('counts') - 0.1, 0.5);
		S.card(1180, 300, 620, 300, { alpha: a, fill: AMBER.bg, stroke: AMBER.bd });
		S.text('What it counts', 1220, 370, { size: 36, color: AMBER.fg, alpha: a, bg: AMBER.bg });
		W.para('Flaws CISA confirmed and listed. Not a count of attacks.', 1220, 440, 540, { size: 40, color: C.ink, alpha: a, bg: AMBER.bg });
		// trend arrow on the chart
		const p = ease.inOut(seg(t, k.at('trend') - 0.1, k.at('trend') + 1.0));
		if (p > 0.01) {
			ctx.save(); ctx.strokeStyle = C.accent; ctx.lineWidth = 10; ctx.lineCap = 'round';
			const ax = 160 + 260 + 90, ay = 700 - (186 / 337) * 340 - 100, bx = 160 + 3 * 260 + 20, by = 700 - 340 - 110;
			ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(lerp(ax, bx, p), lerp(ay, by, p)); ctx.stroke();
			if (p > 0.95) { ctx.beginPath(); ctx.moveTo(bx, by); ctx.lineTo(bx - 40, by - 12); ctx.moveTo(bx, by); ctx.lineTo(bx - 30, by + 30); ctx.stroke(); }
			ctx.restore();
		}
		const tA = appear(t, k.at('up') - 0.1, 0.5);
		W.pill('Rising since 2024', 1180, 650, { alpha: tA, size: 36 });
		W.end();
	},
};

// s06 NCSC NZ: AI already in attackers' hands, four uses
SC.s06 = {
	render(t, k) {
		W.header(CH[1], 'AI is already in attackers’ hands', t, 2);
		W.source('NCSC NZ, Cyber Threat Report 2026 (Sep 2026)', t);
		const a = appear(t, 0.2, 0.5);
		S.card(120, 300, 620, 470, { alpha: a, fill: C.dark, stroke: C.dark });
		S.text('NEW ZEALAND’S NCSC', 170, 380, { size: 32, color: '#9CD2F2', alpha: a, bg: C.dark });
		W.para('“AI capabilities are already in the hands of malicious actors”', 170, 470, 530, { kind: 'display', size: 50, color: '#FFFFFF', alpha: a, bg: C.dark, lh: 64 });
		const uses = [
			['Speed and scale', k.at('speed')],
			['Fake voices and video (deepfakes)', k.at('fake')],
			['Targeted phishing', k.at('targeted')],
			['Scouting targets (reconnaissance)', k.at('scouting')],
		];
		uses.forEach(([lab, t0], i) => {
			const b = appear(t, t0 - 0.15, 0.45);
			W.stepCard(i + 1, lab, 800, 300 + i * 122, 1000, 100, b, { size: 38 });
		});
		W.end();
	},
};

// s07 phishing: misspelt email becomes flawless
SC.s07 = {
	render(t, k) {
		W.header(CH[1], 'The spelling giveaway is going', t, 2);
		W.source('NCSC NZ, Cyber Threat Report 2025 (Dec 2025); UK NCSC, Jan 2024', t);
		const ctx = S.getCtx();
		const swapT = k.at('flawless') - 0.2;
		const sw = ease.inOut(seg(t, swapT, swapT + 0.7));
		const a = appear(t, 0.2, 0.5);
		S.card(120, 300, 1000, 340, { alpha: a });
		S.text(sw < 0.5 ? 'Phishing email, old style (illustrative)' : 'Phishing email, AI-written (illustrative)', 170, 366, { size: 36, color: sw < 0.5 ? C.muted : RED.fg, alpha: a });
		const bad = ['Dear costumer, you acount', 'has been suspend. Verifiy', 'you details imediatly.'];
		const good = ['Hi Sam, we noticed a sign-in', 'from a new device. Please', 'confirm it was you today.'];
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
		const r1 = appear(t, k.at('Bad') - 0.1, 0.5) * (1 - clamp(sw * 2));
		W.pill('Old sign: bad spelling', 1170, 330, { alpha: r1, size: 36, fill: RED.bg, color: RED.fg, stroke: RED.bd });
		const r2 = appear(t, swapT + 0.7, 0.5);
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
		W.source('Anthropic, 13 Nov 2025: spying campaign that misused its own AI tool', t);
		const ctx = S.getCtx();
		const a = appear(t, k.at('2025') - 0.2, 0.5);
		S.text('Share of the campaign’s work', 120, 370, { size: 38, color: C.ink2, alpha: a });
		const p = ease.out(seg(t, k.at('80') - 0.3, k.at('work') + 0.2));
		const x = 120, y = 400, w = 1680, h = 120;
		ctx.save(); ctx.globalAlpha *= a;
		S.rrect(x, y, w, h, 18); ctx.fillStyle = C.surface; ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = C.line; ctx.stroke();
		S.rrect(x, y, w * 0.8 * p, h, 18); ctx.fillStyle = C.accent; ctx.fill();
		// 80-90 range band
		if (p > 0.95) { ctx.fillStyle = 'rgba(3,109,160,0.35)'; ctx.fillRect(x + w * 0.8 - 18, y, w * 0.1 + 18, h); }
		ctx.restore();
		const pa = appear(t, k.at('80') - 0.1, 0.4);
		S.text('AI: 80 to 90%', x + 40, y + 78, { kind: 'display', size: 56, color: '#FFFFFF', alpha: pa, bg: C.accent });
		S.text('People: 4 to 6 key decisions', x + w - 30, y + h + 56, { size: 36, color: C.ink2, align: 'right', alpha: pa });
		// targets
		const tA = appear(t, k.at('tried') - 0.2, 0.5);
		for (let i = 0; i < 30; i++) {
			ctx.save(); ctx.globalAlpha *= appear(t, k.at('tried') + i * 0.03, 0.3);
			ctx.beginPath(); ctx.arc(150 + i * 36, 700, 13, 0, Math.PI * 2); ctx.fillStyle = C.lineStrong; ctx.fill(); ctx.restore();
		}
		S.text('About 30 targets tried', 120, 650, { size: 38, color: C.ink, alpha: tA });
		const bA = appear(t, k.at('breached') - 0.1, 0.5);
		W.pill('A small number breached', 1240, 670, { alpha: bA, size: 36, fill: RED.bg, color: RED.fg, stroke: RED.bd });
		W.end();
	},
};

// s09 Google: machine speed, same methods
SC.s09 = {
	render(t, k) {
		W.header(CH[1], 'Faster, but the same methods', t, 2);
		W.source('Google Threat Intelligence Group, 17 Nov 2026', t);
		const ctx = S.getCtx();
		const a = appear(t, 0.3, 0.5);
		// speed streaks
		S.card(120, 300, 1680, 200, { alpha: a, fill: C.dark, stroke: C.dark });
		ctx.save(); ctx.globalAlpha *= a; ctx.beginPath(); S.rrect(120, 300, 1680, 200, 20); ctx.clip();
		for (let i = 0; i < 14; i++) {
			const yy = i % 2 ? 312 + (i * 7) % 30 : 452 + (i * 11) % 36; const len = 120 + (i * 37) % 200;
			const xx = ((t * 900 + i * 260) % 2000) - 200;
			ctx.fillStyle = 'rgba(156,210,242,0.35)'; ctx.fillRect(xx, yy, len, 5);
		}
		ctx.restore();
		S.text('Some attacks now run at machine speed', 180, 420, { kind: 'display', size: 60, color: '#FFFFFF', alpha: a * appear(t, k.at('some attacks') - 0.2, 0.5), bg: C.dark });
		const m = appear(t, k.at('methods') - 0.2, 0.5);
		S.text('Same methods:', 120, 618, { size: 40, color: C.ink2, alpha: m });
		const c1 = appear(t, k.at('stolen') - 0.15, 0.45), c2 = appear(t, k.at('unpatched') - 0.15, 0.45);
		W.stepCard('1', 'Stolen passwords', 520, 550, 600, 110, c1, { size: 42 });
		W.stepCard('2', 'Unpatched systems', 1180, 550, 620, 110, c2, { size: 42 });
		W.end();
	},
};

// s10 still early
SC.s10 = {
	render(t, k) {
		W.header(CH[1], 'Some of this is still early', t, 2);
		W.source('Google Threat Intelligence Group, 6 Nov 2025', t);
		const a = appear(t, 0.3, 0.5);
		S.card(120, 310, 1100, 360, { alpha: a });
		S.text('AI-driven malware found in 2025', 170, 390, { size: 40, color: C.ink, alpha: a });
		W.para('“does not demonstrate an ability to compromise a victim network or device”', 170, 480, 1000, { kind: 'display', size: 46, color: C.ink2, alpha: appear(t, k.at('One') - 0.2, 0.5), lh: 62 });
		const sA = appear(t, k.at('had not') - 0.2, 0.5);
		S.card(1280, 310, 520, 360, { alpha: sA, fill: AMBER.bg, stroke: AMBER.bd });
		S.text('EARLY STAGE', 1320, 380, { size: 32, color: AMBER.fg, alpha: sA, bg: AMBER.bg });
		W.para('Experimental. It had not yet broken into anything.', 1320, 450, 440, { size: 40, color: C.ink, alpha: sA, bg: AMBER.bg });
		W.end();
	},
};

// s11 NCSC advice quote
SC.s11 = {
	render(t, k) {
		W.header(CH[2], 'The basics still work', t, 3);
		W.source('NCSC NZ, Cyber Threat Report 2026 (Sep 2026)', t);
		const a = appear(t, 0.2, 0.5);
		S.card(120, 300, 1680, 330, { alpha: a, fill: C.surface });
		const q = a;
		W.para('“The best defence against cyber attacks, by humans or AI, continues to be effective cyber security controls.”', 180, 390, 1560, { kind: 'display', size: 52, color: C.ink, alpha: q, lh: 70 });
		S.text('NEW ZEALAND’S NCSC', 180, 590, { size: 32, color: C.accent, alpha: a });
		const u = appear(t, k.at('What has changed') - 0.1, 0.5);
		S.card(120, 660, 1100, 120, { alpha: u, fill: C.accent, stroke: C.accent });
		S.text('What has changed is the urgency.', 170, 736, { kind: 'display', size: 54, color: '#FFFFFF', alpha: u, bg: C.accent });
		W.end();
	},
};

// s12 the window shrinks
SC.s12 = {
	render(t, k) {
		W.header(CH[2], 'The window to update is shrinking', t, 3);
		W.source('UK NCSC, 7 May 2025', t);
		const ctx = S.getCtx();
		const a = appear(t, 0.2, 0.5);
		const shrink1 = ease.inOut(seg(t, k.at('shrunk') - 0.2, k.at('days') + 0.4));
		const shrink2 = ease.inOut(seg(t, k.at('shrink') - 0.2, k.at('further') + 0.6));
		const L = 220, full = 1400;
		const w = full * (1 - 0.72 * shrink1 - 0.14 * shrink2);
		const y = 430;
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
		const aiA = appear(t, k.at('AI') - 0.1, 0.5);
		W.pill('AI will almost certainly shrink it further', 120, 700, { alpha: aiA, size: 36 });
		const uA = appear(t, k.at('updates') - 0.2, 0.5);
		S.card(1260, 690, 540, 100, { alpha: uA, fill: C.dark, stroke: C.dark });
		S.text('Updates can’t wait', 1300, 755, { kind: 'display', size: 50, color: '#FFFFFF', alpha: uA, bg: C.dark });
		W.end();
	},
};

// s13 do this week
SC.s13 = {
	async setup() { return { im: await img('updates-at-home.jpg') }; },
	render(t, k, st) {
		W.header(CH[2], 'This week, do three things', t, 3);
		W.source('Own Your Online, Five quick steps (checked Dec 2026); NCSC NZ, Cyber Threat Report 2026', t);
		W.photo(st.im, 120, 290, 640, 500, t, k.D, { fx: 0.4 });
		const items = [
			['Turn on automatic updates', k.at('Turn on automatic')],
			['Replace devices that no longer get updates', k.at('Replace')],
			['Turn on two-factor authentication', k.at('two-factor')],
		];
		items.forEach(([lab, t0], i) => W.stepCard(i + 1, lab, 820, 290 + i * 172, 980, 150, appear(t, t0 - 0.2, 0.5), { size: 40 }));
		const tA = appear(t, k.at('phone') - 0.1, 0.4);
		S.text('Phone, computer and apps', 932, 424, { size: 36, color: C.ink2, alpha: tA * appear(t, items[0][1], 0.5) });
		const eA = appear(t, k.at('email') - 0.1, 0.4);
		S.text('Email, banking, social media', 932, 768, { size: 36, color: C.ink2, alpha: eA });
		W.end();
	},
};

// s14 close
SC.s14 = {
	render(t, k) {
		const a = appear(t, 0.2, 0.6);
		S.text('NEXT LESSON', 120, 300, { size: 32, color: C.accent, alpha: a });
		S.text('Scams get personal', 120, 430, { kind: 'display', size: 110, color: C.ink, alpha: appear(t, 0.5, 0.6) });
		W.para('How AI is making scams personal, and the habits that beat them.', 120, 540, 1300, { size: 40, color: C.ink2, alpha: appear(t, k.at('scams') - 0.3, 0.6) });
		const d = appear(t, 1.0, 0.6);
		S.text('General information, not professional security advice.', 120, 700, { size: 36, color: C.ink2, alpha: d });
		S.text('Based on public reports from NCSC NZ, UK NCSC, CISA, Mandiant, Google, Anthropic.', 120, 754, { size: 32, color: C.muted, alpha: d });
		S.logoCorner(a);
	},
};

export async function run(sid) {
	const k = await W.init(sid);
	const sc = SC[sid];
	const st = sc.setup ? await sc.setup() : {};
	window.renderAt = (t) => { S.begin(); sc.render(t, k, st); };
}
