const { D, at } = await B.scene('s04');
// r3: card 4 keyed to "customers," (same sentence) so it holds > 3 s; the lead card is on screen from "who"
const roles = [['investigate,', 'Investigate'], ['update', 'Update staff'], ['talk', 'Talk to customers'], ['customers,', 'Keep business running']];
window.renderAt = (t) => {
	B.begin();
	B.header('Name who does what', t, 1, 'Source: Own Your Online, Create an incident response plan');
	const ctx = B.getCtx();
	// lead card (labelled) on "who"; its text lands on "One"
	const ab = B.appear(t, at('who'), 0.5);
	if (ab > 0.02) {
		const y = 235 + (1 - ab) * 14;
		B.card(120, y, 1680, 225, { alpha: ab, fill: B.ST.info.bg, stroke: B.ST.info.bd });
		B.text('LEAD', 170, y + 70, { size: 30, color: B.C.accent, alpha: ab, bg: B.ST.info.bg });
		const a = B.appear(t, at('One'), 0.5);
		B.text('Leads and makes the decisions', 170, y + 145, { kind: 'display', size: 64, color: B.C.ink, alpha: a, bg: B.ST.info.bg });
		const a2 = B.appear(t, at('ideally'), 0.5);
		B.text('Ideally not the hands-on technical person', 170, y + 195, { kind: 'bodyReg', size: 40, color: B.C.ink, alpha: a2, bg: B.ST.info.bg });
	}
	// four role slots: dashed outline until the role is named, then the filled card replaces it
	roles.forEach(([w, s], i) => {
		const ar = B.appear(t, at(w), 0.45), x = 120 + i * 425, y = 490 + (1 - ar) * 14;
		const ad = B.appear(t, at('Others'), 0.5) * (1 - ar);
		if (ad > 0.02) { ctx.save(); ctx.globalAlpha = ad; ctx.setLineDash([12, 10]); ctx.lineWidth = 3; ctx.strokeStyle = B.C.lineStrong;
			ctx.beginPath(); ctx.roundRect(x, 490, 400, 290, 20); ctx.stroke(); ctx.restore(); }
		if (ar < 0.02) return;
		B.card(x, y, 400, 290, { alpha: ar });
		B.num(i + 1, x + 70, y + 70, 32, B.C.accent, ar);
		const L = B.wrap(s, 'body', 44, 320);
		L.forEach((ln, k) => B.text(ln, x + 40, y + 160 + k * 54, { size: 44, color: B.C.ink, alpha: ar, bg: '#FFFFFF' }));
	});
	B.logo();
};
