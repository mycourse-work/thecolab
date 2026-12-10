const { D, at } = await B.scene('s03');
const img = await B.photo('printed-plan.jpg');
const rows = [['keep', 'Short'], ['clear', 'Clear'], ['printed,', 'Printed'], ['so', 'Works when computers don’t']];
window.renderAt = (t) => {
	B.begin();
	B.header('Keep the plan short and on paper', t, 1, 'Source: Own Your Online, Create an incident response plan');
	B.photoCard(img, 120, 230, 760, 560, { scale: 1 + 0.04 * B.seg(t, 0, D) });
	// r3: who says it, on screen with the first words (the right half was empty for ~6 s)
	const al = B.appear(t, at('Own'), 0.5);
	if (al > 0.02) {
		const y = 230 + (1 - al) * 12;
		B.card(940, y, 860, 124, { alpha: al, fill: B.ST.info.bg, stroke: B.ST.info.bd });
		B.text('Own Your Online', 985, y + 56, { size: 44, color: B.ST.info.fg, alpha: al, bg: B.ST.info.bg });
		B.text('the NCSC’s public advice site', 985, y + 104, { kind: 'bodyReg', size: 36, color: B.C.ink, alpha: B.appear(t, at('the'), 0.5), bg: B.ST.info.bg });
	}
	rows.forEach(([w, s], i) => {
		const a = B.appear(t, at(w), 0.45), y = 376 + i * 104 + (1 - a) * 12;
		if (a < 0.02) return;
		B.card(940, y, 860, 90, { alpha: a });
		B.checkbox(1005, y + 45, 44, a);
		B.text(s, 1065, y + 60, { size: 44, color: B.C.ink, alpha: a, bg: '#FFFFFF' });
	});
	B.logo();
};
