const { D, at } = await B.scene('s12');
// [first word, question, source line for the fact behind it]
const qs = [
	['Who', 'Who can log in to our systems? Is MFA on?', 'NCSC · MFA and verification · checked 10 Dec 2026'],
	['How', 'How is your remote tool kept updated?', 'NCSC · CERT NZ alert: ScreenConnect · 21 Feb 2024'],
	['When', 'When did you last test our backups?', 'NCSC · Implement and test backups · checked 10 Dec 2026'],
	['Will', 'Will you tell us quickly if something goes wrong?', 'Privacy Commissioner · Breach management · checked 10 Dec 2026'],
];
window.renderAt = (t) => {
	B.begin();
	B.header('Ask your IT provider', t, 'NCSC and Privacy Commissioner · breaches · checked 10 Dec 2026'); // one source line per scene (R6)
	// main visual from the start ("So ask your provider"): you -> your IT provider
	const a0 = B.appear(t, at('So'), 0.5), ctx = B.getCtx();
	if (a0 > 0.02) {
		const y = 232;
		B.card(120, y, 1680, 104, { alpha: a0, fill: B.ST.info.bg, stroke: B.ST.info.bd });
		B.iconDisc('person', 190, y + 52, 72, B.BLUE, a0);
		B.text('You', 245, y + 66, { size: 40, color: B.ST.info.fg, alpha: a0, bg: B.ST.info.bg });
		ctx.save(); ctx.globalAlpha = a0; ctx.strokeStyle = B.C.accent; ctx.lineWidth = 6; ctx.lineCap = 'round';
		ctx.beginPath(); ctx.moveTo(360, y + 52); ctx.lineTo(900, y + 52); ctx.moveTo(880, y + 37); ctx.lineTo(900, y + 52); ctx.lineTo(880, y + 67); ctx.stroke(); ctx.restore();
		B.text('ask', 630, y + 40, { kind: 'bodyReg', size: 40, color: B.C.ink, align: 'center', alpha: a0, bg: B.ST.info.bg });
		B.iconDisc('headset', 970, y + 52, 72, B.BLUE, a0);
		B.text('Your IT provider', 1025, y + 66, { size: 40, color: B.ST.info.fg, alpha: a0, bg: B.ST.info.bg });
	}
	qs.forEach(([w, q], i) => {
		// each question row arrives complete (number + question) as it is asked
		const a = B.appear(t, at(w), 0.5), y = 352 + i * 88 + (1 - a) * 12;
		if (a < 0.02) return;
		B.card(120, y, 1680, 80, { alpha: a, r: 40 });
		B.num(i + 1, 162, y + 40, 37, null, a); // digit 40 px (gate r5)
		B.text(q, 220, y + 54, { size: 42, color: B.C.ink, alpha: a, bg: '#FFFFFF' });
	});
	B.finish(t, D);
};
