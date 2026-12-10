const { D, at } = await B.scene('s03');
const img = await B.photo('printed-plan.jpg');
const L = (a, b, m) => a + (b - a) * m;
const rows = [['keep', 'Short'], ['clear', 'Clear'], ['printed,', 'Printed'], ['so', 'Works when computers don’t']];
// r4: photo from frame 0 (main visual); the Own Your Online card arrives complete; content ends above the source band
// (r4 QA N1: photo and rows end by y 700 so their soft shadows have died out before y 724)
window.renderAt = (t) => {
	B.begin();
	B.header('Keep the plan short and on paper', t, 1, 'Own Your Online · Incident response plan · checked 10 Dec 2026');
	// defects r1: the "Own Your Online / the NCSC's public advice site" card repeated the source line and is gone. The
	// photo fills the stage while Own Your Online is introduced, then moves (2 s, ending on "keep") to the left as row 1 arrives on "keep"
	const tk = at('keep'), m = B.ease.inOut(B.seg(t, tk - 1.8, tk + 0.2)); // 2 s move: a large photo changing faster fails the cut check
	B.photoCard(img, 120, 230, L(1680, 760, m), 470, { scale: 1 + 0.04 * B.seg(t, 0, D), focusY: L(0.2, 0.5, m) });
	rows.forEach(([w, s], i) => {
		const a = B.appear(t, at(w) + (i ? 0 : 0.3), 0.45), y = 230 + i * 120 + (1 - a) * 12; // rows fill the column (230-690)
		if (a < 0.02) return;
		B.card(940, y, 860, 100, { alpha: a });
		B.checkbox(1000, y + 50, 40, a);
		B.text(s, 1050, y + 65, { size: 42, color: B.C.ink, alpha: a, bg: '#FFFFFF' });
	});
	B.logo();
};
