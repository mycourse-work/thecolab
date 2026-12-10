const { D, at } = await B.scene('s03');
const img = await B.photo('printed-plan.jpg');
const rows = [['keep', 'Short'], ['clear', 'Clear'], ['printed,', 'Printed'], ['so', 'Works when computers don’t']];
// r4: photo from frame 0 (main visual); the Own Your Online card arrives complete; content ends above the source band
// (r4 QA N1: photo and rows end by y 700 so their soft shadows have died out before y 724)
window.renderAt = (t) => {
	B.begin();
	B.header('Keep the plan short and on paper', t, 1, 'Own Your Online · Create an incident response plan · checked 10 Dec 2026');
	B.photoCard(img, 120, 230, 760, 470, { scale: 1 + 0.04 * B.seg(t, 0, D) });
	const al = B.appear(t, at('Own'), 0.5);
	if (al > 0.02) {
		const y = 230 + (1 - al) * 12;
		B.card(940, y, 860, 116, { alpha: al, fill: B.ST.info.bg, stroke: B.ST.info.bd });
		B.text('Own Your Online', 985, y + 52, { size: 42, color: B.ST.info.fg, alpha: al, bg: B.ST.info.bg });
		B.text('the NCSC’s public advice site', 985, y + 98, { kind: 'bodyReg', size: 36, color: B.C.ink, alpha: al, bg: B.ST.info.bg });
	}
	rows.forEach(([w, s], i) => {
		const a = B.appear(t, at(w), 0.45), y = 362 + i * 85 + (1 - a) * 12;
		if (a < 0.02) return;
		B.card(940, y, 860, 76, { alpha: a });
		B.checkbox(1000, y + 38, 40, a);
		B.text(s, 1050, y + 53, { size: 42, color: B.C.ink, alpha: a, bg: '#FFFFFF' });
	});
	B.logo();
};
