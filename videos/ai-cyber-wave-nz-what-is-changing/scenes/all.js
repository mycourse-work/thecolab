// Lesson 1 "What is changing": all 14 scenes. Each scene: setup (images) + render(t).
// Words on screen come from vo/clips.py and FACTS.md only. Cards enter on their words (WORDS timings).
// r3 (11 Dec 2026): source lines under the headline (dated), logo only on the end card, no empty openings,
// unspoken parentheticals dropped, cards earlier so each is readable >= 2 s before the cut.
// r4 (SPEC-v2 template): kicker "THE AI WAVE · LESSON 1" on every content scene, 42 px one-line sources
// "Publisher · Short page · date" in the reserved band (W.SOURCE_Y), containers arrive with their content,
// title/end cards drawn by W.titleCard / W.endCard (shared layout constants in lib/wave.js).
import * as W from '../lib/wave.js';
const { S, E, C, ease, seg, appear, clamp, lerp, RED, GREEN, AMBER } = W;
const LESSON = 1, KICK = W.kicker(LESSON); // chapter dots (3) stay; the kicker is the same on every content scene
const img = (f) => E.loadImage(`../assets/img/${f}`);
const fmt = (n) => n.toLocaleString('en-NZ');
// r5c: text width at a given font (used to size cards and pills to their content)
const tw = (str, kind, size) => { const c = S.getCtx(); c.save(); c.font = S.font(kind, size); const w = c.measureText(str).width; c.restore(); return w; };

const SC = {};

// s01 lesson title with photo (r5, SPEC-r5 1): the cold open. Complete at full opacity on frame 0 (poster/thumbnail):
// kicker, two-line title, ONE subtitle line, photo right. No pill, no source line.
SC.s01 = {
	async setup() { return { im: await img('reading-the-reports.jpg') }; },
	render(t, k, st) {
		W.photo(st.im, ...W.TITLE.photo, t, k.D, { fx: 0.45 });
		W.titleCard(LESSON, 'What is', 'changing', t, { sub: 'The public evidence on AI and attacks.', subA: 1 }); // r5 s8: 40 px, words cut to fit 840 px (747 px)
		W.end();
	},
};

// s02 (r5: was s01; the title card now opens the video) Mandiant time-to-exploit bars, 63 -> 5 days
SC.s02 = {
	render(t, k) {
		W.header(KICK, 'Flaws are being exploited faster', t, 1);
		W.source('Mandiant · Time-to-exploit trends · published 16 Oct 2024', t);
		// chart unit from the start, so the first bar is never unexplained
		S.text('Average time to exploit a flaw, in days', 120, 340, { size: 40, color: C.ink2, alpha: W.atCut(t) });
		const rows = [
			['2018 to 2019', 63, 0], // r5: row 1 is complete from frame 0 (the scene fades in from the title card; no half-drawn chart at the join)
			['2020 to early 2021', 44, k.at('tracking') - 0.3],
			['2021 to 2022', 32, k.at('tracking') + 0.2],
			['2023', 5, k.at('five')],
		];
		const x0 = 520, maxW = 960, y0 = 380, gap = 96;
		rows.forEach(([lab, v, t0, tIn, fillD], i) => {
			const a = i === 0 ? W.atCut(t) : appear(t, t0 - 0.2, 0.4);
			// r4: no pale track behind row 1 (an empty track at the cut); the bar itself is drawn from frame 0
			if (a < 0.01) return;
			const y = y0 + i * gap;
			const hot = i === 3, first = i === 0;
			const p = first ? 1 : ease.out(seg(t, t0 - 0.1, t0 + (fillD ?? 0.9)));
			S.text(lab, x0 - 36, y + 46, { size: 40, color: hot || first ? C.ink : C.ink2, align: 'right', alpha: a });
			const ctx = S.getCtx();
			ctx.save(); ctx.globalAlpha *= a;
			const w = Math.max(14, (v / 63) * maxW * p);
			if (p > 0.01 || i === 0) { S.rrect(x0, y + 6, w, 64, 12); ctx.fillStyle = hot ? C.accent : first ? C.heading : C.lineStrong; ctx.fill(); }
			ctx.restore();
			const big = hot || first;
			S.text(`${v} days`, x0 + w + 24, y + 54, // r5 s8: the true figure only (no count-up), fading in with its bar
				 { kind: big ? 'display' : 'body', size: big ? 60 : 40, color: hot ? C.accent : C.ink, alpha: a * clamp(p * 4) });
		});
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
		W.header(KICK, 'A list of flaws used in attacks', t, 1);
		W.source('CISA · Known Exploited Vulnerabilities catalog · as at 9 Dec 2026', t);
		const ctx = S.getCtx();
		const cA = W.atCut(t);
		// r5 s8: 40 px rows; the card is sized to its table (no blank title-row space for a later pill). It sits centred
		// until "used in real", then moves left as the callout card arrives beside it (its own container, on its words).
		const tU = k.at('used in real');
		const mv = ease.inOut(seg(t, tU - 0.8, tU - 0.3));
		const cw = 980, cx = lerp((1920 - cw) / 2, 120, mv);
		S.card(cx, 300, cw, 480, { alpha: cA });
		S.text('Known Exploited Vulnerabilities', cx + 50, 372, { size: 40, color: C.ink, alpha: cA });
		S.text('Date added', cx + 50, 436, { size: 40, color: C.ink2, alpha: cA });
		S.text('Vendor and product', cx + 330, 436, { size: 40, color: C.ink2, alpha: cA });
		// the rows arrive with the card (one fade, never an empty table), newest first
		KEVROWS.forEach(([d, v, pr], i) => {
			const y = 500 + i * 60;
			ctx.save(); ctx.globalAlpha *= cA; ctx.fillStyle = C.line; ctx.fillRect(cx + 50, y - 42, cw - 100, 2); ctx.restore();
			S.text(d, cx + 50, y, { size: 40, color: C.ink2, alpha: cA });
			S.text(`${v} ${pr}`, cx + 330, y, { size: 40, color: C.ink, alpha: cA });
		});
		const bA = appear(t, tU - 0.2, 0.4);
		S.card(1140, 300, 520, 120, { alpha: bA, fill: RED.bg, stroke: RED.bd });
		S.text('Used in real attacks', 1180, 376, { size: 44, color: RED.fg, alpha: bA, bg: RED.bg });
		W.end();
	},
};

// s04 + s05 shared chart: additions per year 2023-2026 (annual totals; weekly rates are in the cards)
function yearChart(t, k, o) {
	const data = [['2023', 187], ['2024', 186], ['2025', 245], ['2026', 337, 'to 9 Dec']];
	const base = 680, x0 = o.x0 ?? 200, bw = o.bw ?? 200, gap = o.gap ?? 120, hMax = 330;
	const ctx = S.getCtx();
	// r5: the axis line was commented out by a misplaced comment (never drawn, save() never restored); now drawn with the first bar from frame 0
	// r5 s8: the axis reaches only as far as the bars on screen (it grows with each new bar, never runs on empty)
	let axEnd = x0 + bw + 40;
	if (o.static) axEnd = x0 + 4 * bw + 3 * gap + 40;
	else for (let i = 1; i < 4; i++) axEnd = lerp(axEnd, x0 + i * (bw + gap) + bw + 40, appear(t, o.times[i] - 0.2, 0.4));
	ctx.save(); ctx.globalAlpha *= o.static ? (o.dim ?? 1) : W.atCut(t); ctx.fillStyle = C.lineStrong; ctx.fillRect(x0 - 40, base, axEnd - (x0 - 40), 3); ctx.restore();
	data.forEach(([y, v, note], i) => {
		const t0 = o.times[i];
		const a = o.static ? 1 : i === 0 ? W.atCut(t) : appear(t, t0 - 0.2, 0.4);
		if (a < 0.01) return;
		const p = o.static || (o.firstFull && i === 0) ? 1 : ease.out(seg(t, t0 - 0.1, t0 + 0.9));
		const h = (v / 337) * hMax * p, x = x0 + i * (bw + gap);
		ctx.save(); ctx.globalAlpha *= a * (o.dim ?? 1);
		S.rrect(x, base - h, bw, h, 10);
		ctx.fillStyle = i === 3 ? C.accent : i === 2 ? C.heading : C.lineStrong; ctx.fill();
		ctx.restore();
		S.text(fmt(v), x + bw / 2, base - h - 22, // r5 s8: true figure only, fades in with the bar
			 { kind: 'display', size: 54, color: i === 3 ? C.accent : C.ink, align: 'center', alpha: a * (o.dim ?? 1) * clamp(p * 4) });
		S.text(y, x + bw / 2, base + 50, { size: 40, color: C.ink, align: 'center', alpha: a * (o.dim ?? 1) });
		if (note) S.text(note, x + bw / 2, base + 96, { size: 40, color: C.ink2, align: 'center', alpha: a * (o.dim ?? 1) });
	});
}
SC.s04 = {
	render(t, k) {
		W.header(KICK, 'The list is growing faster', t, 1);
		W.source('CISA · KEV catalog, counted by TheColab · as at 9 Dec 2026', t); // r5: brand one word (SPEC-r5 5, 6)
		S.text('Flaws added per year', 160, 340, { size: 40, color: C.ink2, alpha: W.atCut(t) });
		yearChart(t, k, { times: [0.1, k.at('2024'), k.at('2026') - 1.2, k.at('2026')], firstFull: true }); // r4: the 2023 bar is complete from frame 0 ("2023" is word 2, at 0.33 s)
		const a1 = appear(t, k.at('fewer') - 0.1, 0.4);
		const a2 = appear(t, k.at('seven') - 0.1, 0.4);
		S.card(1450, 330, 350, 190, { alpha: a1 });
		S.text('2023 and 2024', 1480, 392, { size: 40, color: C.ink2, alpha: a1 });
		S.text('< 4 a week', 1480, 470, { kind: 'display', size: 60, color: C.ink, alpha: a1 });
		S.card(1450, 550, 350, 190, { alpha: a2, fill: C.accentSoft, stroke: C.accentLine });
		S.text('2026', 1480, 612, { size: 40, color: C.accent, alpha: a2, bg: C.accentSoft });
		S.text('~7 a week', 1480, 690, { kind: 'display', size: 60, color: C.accent, alpha: a2, bg: C.accentSoft });
		W.end();
	},
};
SC.s05 = {
	render(t, k) {
		W.header(KICK, 'Read the number carefully', t, 1);
		W.source('CISA · KEV catalog, counted by TheColab · as at 9 Dec 2026', t); // r5: brand one word (SPEC-r5 5, 6)
		const dim = 1 - 0.55 * appear(t, k.at('That counts') - 0.1, 0.5);
		S.text('Flaws added per year', 120, 340, { size: 40, color: C.ink2, alpha: dim });
		yearChart(t, k, { times: [0, 0, 0, 0], static: true, dim, x0: 160, bw: 180, gap: 80 });
		const ctx = S.getCtx();
		// caveat card
		const a = appear(t, k.at('counts') - 0.1, 0.4);
		S.card(1180, 300, 620, 300, { alpha: a, fill: AMBER.bg, stroke: AMBER.bd });
		S.text('What it counts', 1220, 370, { size: 40, color: AMBER.fg, alpha: a, bg: AMBER.bg });
		W.para('Flaws CISA confirmed and listed. Not a count of attacks.', 1220, 440, 540, { size: 40, color: C.ink, alpha: a, bg: AMBER.bg });
		// trend arrow + pill come in on "But the trend is up" (from "But"), so both hold > 2 s before the cut
		const tT = k.at('But') - 0.1;
		const p = ease.inOut(seg(t, tT, tT + 0.8));
		if (p > 0.01) {
			ctx.save(); ctx.strokeStyle = C.accent; ctx.lineWidth = 10; ctx.lineCap = 'round';
			const ax = 510, ay = 680 - (186 / 337) * 330 - 100, bx = 870, by = 306; // r4 QA: tail clear above the 186 label
			ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(lerp(ax, bx, p), lerp(ay, by, p)); ctx.stroke();
			if (p > 0.95) { const ang = Math.atan2(by - ay, bx - ax); ctx.beginPath(); ctx.moveTo(bx, by); ctx.lineTo(bx - 40 * Math.cos(ang - 0.5), by - 40 * Math.sin(ang - 0.5)); ctx.moveTo(bx, by); ctx.lineTo(bx - 40 * Math.cos(ang + 0.5), by - 40 * Math.sin(ang + 0.5)); ctx.stroke(); }
			ctx.restore();
		}
		const tA = appear(t, tT + 0.2, 0.4);
		W.pill('Rising since 2024', 1180, 650, { alpha: tA, size: 40 });
		W.end();
	},
};

// s06 NCSC NZ: AI already in attackers' hands, four uses
SC.s06 = {
	render(t, k) {
		W.header(KICK, 'AI is already in attackers’ hands', t, 2);
		W.source('NCSC NZ · Cyber Threat Report 2026 · published Sep 2026', t);
		const a = W.atCut(t); // r4: main visual on from frame 0
		// post-QA: the quote card has its final width (3 lines) from frame 0. It sits centred while spoken,
		// then slides left before the list ("They use it for ..."), so it never re-wraps mid-scene
		const mv = ease.inOut(seg(t, k.at('They use') - 0.9, k.at('They use') - 0.3));
		// r5: card sized to its content (label + 3 quote lines; was 470 tall with ~150 px empty), list cards match its height
		const qx = lerp(640, 120, mv);
		S.card(qx, 300, 640, 360, { alpha: a, fill: C.dark, stroke: C.dark });
		S.text('NEW ZEALAND’S NCSC', qx + 50, 378, { size: 40, color: '#9CD2F2', alpha: a, bg: C.dark });
		W.para('“AI capabilities are already in the hands of malicious actors”', qx + 50, 466, 540, { kind: 'display', size: 50, color: '#FFFFFF', alpha: a, bg: C.dark, lh: 64 });
		const uses = [
			['Speed and scale', k.at('speed')],
			['Fake voices and video', k.at('fake')],
			['Targeted phishing', k.at('targeted')],
			['Scouting targets', k.at('and scouting')],
		];
		uses.forEach(([lab, t0], i) => {
			const b = appear(t, t0 - 0.15, 0.35);
			W.stepCard(i + 1, lab, 800, 300 + i * 92, 760, 84, b, { size: 40 }); // r5: 760 x 84 (was 1000 x 100, mostly empty)
		});
		W.end();
	},
};

// s07 phishing: misspelt email becomes flawless
SC.s07 = {
	render(t, k) {
		W.header(KICK, 'The spelling giveaway is going', t, 2);
		W.source('NCSC NZ · Cyber Threat Report 2025 · published Dec 2025', t); // main source only (UK NCSC is on the lesson page)
		const ctx = S.getCtx();
		// swap to the AI-written example as the narrator turns to the 2025 report
		const swapT = k.at('The NCSC’s') - 0.2;
		const sw = ease.inOut(seg(t, swapT, swapT + 0.6));
		const a = W.atCut(t); // r4: main visual on from frame 0
		ctx.save(); ctx.translate(0, 60); // r6: content block centred vertically in the stage (between source band and y 800)
		S.card(120, 300, 860, lerp(340, 290, sw), { alpha: a }); // r5c: 860 wide = longest line + padding // r5: height follows the text (3 lines old style, 2 lines AI-written)
		S.text(sw < 0.5 ? 'Phishing email, old style (illustrative)' : 'Phishing email, AI-written (illustrative)', 170, 368, { size: 40, color: sw < 0.5 ? C.ink2 : RED.fg, alpha: a });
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
		W.pill('Old sign: bad spelling', 1030, 330, { alpha: r1, size: 40, fill: RED.bg, color: RED.fg, stroke: RED.bd });
		const r2 = appear(t, k.at('says AI') - 0.2, 0.4);
		if (r2 > 0.01) {
			S.card(1030, 300, 640, 290, { alpha: r2, fill: C.accentSoft, stroke: C.accentLine }); // r5: 290 tall (was 340 with a gap above the credit)
			// r6: no in-card credit (the source band carries NCSC NZ 2025); the three lines sit centred in the card
			W.para('AI can write phishing in flawless English or te reo Māori', 1070, 402, 560, { size: 40, color: C.ink, alpha: r2, bg: C.accentSoft });
		}
		ctx.restore();
		W.end();
	},
};

// s08 Anthropic: 80-90% of the work done by AI
SC.s08 = {
	render(t, k) {
		W.header(KICK, 'An AI tool did most of the work', t, 2);
		W.source('Anthropic · AI-orchestrated spying campaign · published 13 Nov 2025', t);
		const ctx = S.getCtx();
		const a = W.atCut(t); // main visual on from frame 0
		// r5c: the opening line is the main visual from frame 0 (dark card sized to its text, the narration's own words)
		const lead = 'In 2025, Anthropic reported a spy campaign';
		const lw = tw(lead, 'display', 52) + 120;
		S.card(120, 290, lw, 110, { alpha: a, fill: C.dark, stroke: C.dark });
		S.text(lead, 180, 362, { kind: 'display', size: 52, color: '#FFFFFF', alpha: a, bg: C.dark });
		// r5c: the share bar arrives complete WITH its label and a labelled 0-100% scale on "80 to 90 percent"
		// (dark = 80%, light = up to 90%: the report gives a range), so no part of it is ever unlabelled or empty
		// r5 int (QA re-check N1): SPEC-v2 3, the scene's main diagram is complete from the first frame (no 6 s near-empty stage)
		const pa = a;
		if (pa > 0.01) {
			const x = 120, y = 490, w = 1680, h = 100;
			S.text('Share of the campaign’s work done by AI', 120, 466, { size: 40, color: C.ink2, alpha: pa });
			ctx.save(); ctx.globalAlpha *= pa;
			S.rrect(x, y, w, h, 16); ctx.fillStyle = C.surface; ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = C.lineStrong; ctx.stroke();
			S.rrect(x, y, w * 0.8, h, 16); ctx.fillStyle = C.accent; ctx.fill();
			ctx.fillStyle = 'rgba(3,109,160,0.35)'; ctx.fillRect(x + w * 0.8 - 16, y, w * 0.1 + 16, h);
			ctx.fillStyle = C.lineStrong; [0, 0.8, 0.9, 1].forEach((f) => ctx.fillRect(x + w * f - (f === 1 ? 3 : f === 0 ? 0 : 1.5), y + h, 3, 14));
			ctx.restore();
			S.text('AI: 80 to 90%', x + 40, y + 68, { kind: 'display', size: 54, color: '#FFFFFF', alpha: pa, bg: C.accent });
			S.text('0%', x, y + h + 56, { size: 40, color: C.ink2, alpha: pa });
			S.text('80 to 90%', x + w * 0.85, y + h + 56, { size: 40, color: C.ink2, alpha: pa, align: 'center' }); // under the light (range) part
			S.text('100%', x + w, y + h + 56, { size: 40, color: C.ink2, alpha: pa, align: 'right' });
		}
		// targets: label and all 30 dots arrive together on "tried" (r5c: no one-by-one count)
		const tA = appear(t, k.at('tried') - 0.2, 0.4);
		if (tA > 0.01) {
			ctx.save(); ctx.globalAlpha *= tA; ctx.fillStyle = C.muted;
			for (let i = 0; i < 30; i++) { ctx.beginPath(); ctx.arc(131 + i * 28, 754, 11, 0, Math.PI * 2); ctx.fill(); }
			ctx.restore();
		}
		S.text('About 30 targets tried', 120, 718, { size: 40, color: C.ink, alpha: tA });
		// the source's own words (Anthropic: "succeeded in a small number of cases"), on the spoken words
		const bA = appear(t, k.at('and succeeded') - 0.1, 0.35);
		W.pill('Succeeded in a small number of cases', 1800, 708, { alpha: bA, size: 40, fill: RED.bg, color: RED.fg, stroke: RED.solid, align: 'right' });
		W.end();
	},
};

// s09 Google: machine speed, same methods.
// r5: the banner opens tall with a "machine speed" lane (streaks stay inside the lane, fading at its ends), so the stage is
// never empty; before "stolen passwords" it folds to a 200 px banner and the two unchanged methods arrive on their words.
SC.s09 = {
	render(t, k) {
		W.header(KICK, 'Faster, but the same methods', t, 2);
		W.source('Google Threat Intelligence Group · AI Threat Tracker · published 17 Nov 2026', t);
		const ctx = S.getCtx();
		const a = W.atCut(t); // main visual on from frame 0
		const tS = k.at('stolen');
		const fold = ease.inOut(seg(t, tS - 1.1, tS - 0.5));
		// r6: no in-card attribution (the source band carries Google Threat Intelligence Group, 17 Nov 2026). The banner opens
		// 330 tall with the speed lane under the statement and folds to 150 (the statement alone); the lane is clipped to the
		// card's own (shrinking) box, so the streaks stay inside it until the bottom edge passes them: no empty band after
		// they leave. Block (banner 150 + 60 gap + cards 120) centred in the stage: Y0 365, cards at 575.
		const Y0 = 365, CY = 575;
		const bh = lerp(330, 150, fold);
		const bw = lerp(1680, tw('Some attacks now run at machine speed', 'display', 60) + 120, fold);
		S.card(120, Y0, bw, bh, { alpha: a, fill: C.dark, stroke: C.dark });
		const lx0 = 180, lx1 = Math.min(1740, 120 + bw - 60), ly0 = Y0 + 150, ly1 = Math.min(Y0 + 300, Y0 + bh - 14);
		if (ly1 > ly0 + 2) {
			ctx.save(); ctx.beginPath(); ctx.rect(lx0, ly0, lx1 - lx0, ly1 - ly0); ctx.clip();
			for (let i = 0; i < 12; i++) {
				const yy = ly0 + 8 + i * 11.5, len = 180 + (i * 53) % 260;
				const xx = lx0 - len + ((t * (900 + (i % 3) * 160) + i * 380) % (1740 - lx0 + len));
				// fade each streak near the lane ends so nothing appears to run off the card
				const mid = xx + len / 2, edge = Math.min(mid - lx0, lx1 - mid);
				ctx.globalAlpha = a * 0.6 * clamp(edge / 160);
				ctx.fillStyle = '#9CD2F2'; ctx.fillRect(xx, yy, len, 6);
			}
			ctx.restore();
		}
		S.text('Some attacks now run at machine speed', 180, Y0 + 92, { kind: 'display', size: 60, color: '#FFFFFF', alpha: a, bg: C.dark });
		// the two unchanged methods, as cards on their words (label arrives with the first card)
		const m = appear(t, tS - 0.5, 0.35);
		S.text('Same methods:', 120, CY + 76, { size: 40, color: C.ink2, alpha: m });
		const c1 = appear(t, tS - 0.4, 0.35), c2 = appear(t, k.at('and unpatched') - 0.1, 0.35);
		W.stepCard('1', 'Stolen passwords', 520, CY, 600, 120, c1, { size: 44 });
		W.stepCard('2', 'Unpatched systems', 1180, CY, 620, 120, c2, { size: 44 });
		W.end();
	},
};

// s10 still early
SC.s10 = {
	render(t, k) {
		W.header(KICK, 'Some of this is still early', t, 2);
		W.source('Google Threat Intelligence Group · AI Threat Tracker · published 6 Nov 2025', t);
		const a = W.atCut(t); // r4: main visual on from frame 0
		// post-QA: the quote card sits centred until "had not", then slides left for the early-stage card
		const mv = ease.inOut(seg(t, k.at('had not') - 0.8, k.at('had not') - 0.3));
		const dx = lerp(410, 120, mv) - 120;
		const ctx = S.getCtx(); ctx.save(); ctx.translate(0, 90); // r6: content block centred vertically in the stage
		S.card(120 + dx, 300, 1100, 280, { alpha: a }); // r6: sized to heading + quote (no in-card credit)
		S.text('AI-driven malware found in 2025', 170 + dx, 376, { size: 40, color: C.ink, alpha: a });
		const qA = a; // r4: the quote arrives with its card (one fade)
		W.para('“...does not demonstrate an ability to compromise a victim network or device.”', 170 + dx, 460, 1000, { kind: 'display', size: 46, color: C.ink, alpha: qA, lh: 62 });
		// r6: the credit line "Google Threat Intelligence Group, Nov 2025" is gone: the source band already carries it
		const sA = appear(t, k.at('had not') - 0.2, 0.4);
		S.card(1280, 300, 520, 280, { alpha: sA, fill: AMBER.bg, stroke: AMBER.bd }); // r5: sized to its text; r6: 280 = quote card
		S.text('EXPERIMENTAL', 1320, 378, { size: 40, color: AMBER.fg, alpha: sA, bg: AMBER.bg });
		W.para('It had not yet broken into anything.', 1320, 450, 440, { size: 40, color: C.ink, alpha: sA, bg: AMBER.bg });
		ctx.restore();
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
		W.header(KICK, 'The basics still work', t, 3);
		W.source('NCSC NZ · Cyber Threat Report 2026 · published Sep 2026', t);
		const a = W.atCut(t); // r4: main visual on from frame 0
		S.card(120, 300, 1680, 330, { alpha: a, fill: C.surface });
		// words: 0 The 1 best 2 defence 3 against 4 cyber 5 attacks, 6 by 7 humans 8 or 9 AI, 10 continues 11 to 12 be 13 effective 14 cyber 15 security 16 controls.
		const q = '“The best defence against cyber attacks, by humans or AI, continues to be effective cyber security controls.”';
		const h1 = appear(t, k.at('the best') - 0.1, 0.3), h2 = appear(t, k.at('humans') - 0.1, 0.3), h3 = appear(t, k.at('good security') - 0.1, 0.3);
		quoteHi(q, 180, 390, 1560, 52, 70, a, [[0, 2, h1], [6, 9, h2], [13, 16, h3]]);
		S.text('NEW ZEALAND’S NCSC', 180, 590, { size: 40, color: C.accent, alpha: a });
		const u = appear(t, k.at('What has changed') - 0.1, 0.4);
		S.card(120, 660, 1100, 120, { alpha: u, fill: C.accent, stroke: C.accent });
		S.text('What has changed is the urgency.', 170, 736, { kind: 'display', size: 54, color: '#FFFFFF', alpha: u, bg: C.accent });
		W.end();
	},
};

// s12 the window shrinks
SC.s12 = {
	render(t, k) {
		W.header(KICK, 'The window to update is shrinking', t, 3);
		W.source('UK NCSC · AI cyber threat to 2027 · published 7 May 2025', t);
		const ctx = S.getCtx();
		const a = W.atCut(t); // r4: main visual on from frame 0
		const shrink1 = ease.inOut(seg(t, k.at('shrunk') - 0.2, k.at('days') + 0.4));
		const shrink2 = ease.inOut(seg(t, k.at('shrink') - 0.2, k.at('further') + 0.6));
		const L = 220, full = 1400;
		const w = full * (1 - 0.72 * shrink1 - 0.14 * shrink2);
		const y = 400;
		ctx.save(); ctx.globalAlpha *= a;
		ctx.fillStyle = C.lineStrong; ctx.fillRect(L, y + 60, full + 140, 4);
		// r5c: the dashed outline of the old window fades out once the first shrink is done (no empty box left on screen)
		ctx.save(); ctx.globalAlpha *= 1 - appear(t, k.at('days') + 0.4, 0.6); ctx.setLineDash([14, 10]); ctx.lineWidth = 2; ctx.strokeStyle = C.lineStrong; S.rrect(L, y, full, 124, 16); ctx.stroke(); ctx.restore();
		S.rrect(L, y, w, 124, 16); ctx.fillStyle = C.accentSoft; ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = C.accentLine; ctx.stroke();
		ctx.fillStyle = C.heading; ctx.fillRect(L - 4, y - 30, 8, 184);
		ctx.fillStyle = RED.solid; ctx.fillRect(L + w - 4, y - 30, 8, 184);
		ctx.restore();
		S.text('Flaw goes public', L - 10, y - 50, { size: 40, color: C.ink, alpha: a });
		// r6: never past the timeline end (axis ends at L + full + 140 = 1760)
		S.text('Attackers use it', Math.min(L + w - 10, L + full + 140 - tw('Attackers use it', 'body', 40)), y + 200, { size: 40, color: RED.fg, alpha: a, align: 'left' });
		const lab = shrink1 > 0.5 ? 'Days' : 'Time to update';
		S.text(lab, L + 30, y + 80, { kind: 'display', size: 48, color: C.accent, alpha: a, bg: C.accentSoft });
		const aiA = appear(t, k.at('It says') - 0.1, 0.4);
		W.pill('AI is almost certain to shrink it further', 120, 667, { alpha: aiA, size: 40 }); // r6: 667 + 66/2 = 700 = card centre
		const uA = appear(t, k.at('So updates') - 0.2, 0.4);
		const uw = tw('Updates can’t wait', 'display', 50) + 80; // r5c: sized to its text, equal padding, right-aligned
		S.card(1800 - uw, 650, uw, 100, { alpha: uA, fill: C.dark, stroke: C.dark });
		S.text('Updates can’t wait', 1840 - uw, 715, { kind: 'display', size: 50, color: '#FFFFFF', alpha: uA, bg: C.dark });
		W.end();
	},
};

// s13 do this week (r5, SPEC-r5 2): no photo, three full-width step cards (x 120, w 1680, y 290 + i*158, h 140),
// title 44 px + one sub line 40 px ink2 on every card (SPEC-r5 8.6).
SC.s13 = {
	render(t, k) {
		W.header(KICK, 'This week, do three things', t, 3);
		W.source('Own Your Online · from Five quick steps · checked 11 Dec 2026', t); // "from": the page has five steps, the headline says three
		const items = [
			['Turn on automatic updates', k.at('Turn on automatic'), 'Phone, computer and apps'],
			['Replace devices that no longer get updates', k.at('Replace'), 'When the maker stops sending updates'], // restates the narration only
			['Turn on two-factor authentication', k.at('two-factor'), 'Email, banking, social media'],
		];
		// r5c: card 1 is the main visual, complete at full strength from the scene's first frame ("This week, do three
		// things" leads straight into it); cards 2 and 3 fade in complete on their own words. No rise: every card sits at
		// its final y (290 / 448 / 606) whenever it is visible.
		items.forEach(([lab, t0, sub], i) => {
			const ca = i === 0 ? W.atCut(t) : appear(t, t0 - 0.2, 0.4);
			W.stepCard(i + 1, lab, 120, 290 + i * 158, 1680, 140, ca, { size: 44, sub, subSize: 40, titleUp: 24, subDown: 28, noRise: true }); // 44 + 40 px
		});
		W.end();
	},
};

// s14 close: the only scene with the logo (fully above y = 800); W.endCard is the shared end-card layout
SC.s14 = {
	render(t, k) {
		W.endCard('NEXT LESSON', 'Scams get personal', 'Fake voices, fake video calls, and the habits that stop them.', // r5: a teaser, not the title restated
			'Based on public guidance from NCSC NZ, UK NCSC, CISA, Mandiant, Google, Anthropic.', t); // r6: the course wording (lessons 2-4), same sources
	},
};

export async function run(sid) {
	const k = await W.init(sid);
	const sc = SC[sid];
	const st = sc.setup ? await sc.setup() : {};
	window.renderAt = (t) => { S.begin(); sc.render(t, k, st); };
}
