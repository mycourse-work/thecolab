const { D, at } = await B.scene('s02');
// r4: source line in the band (DECISIONS-R4 S); content ends above y 720
// r4 QA N1 (applied to every source-line scene): content ends at y 700 so card shadows are clear of y 724
window.renderAt = (t) => {
	B.begin();
	B.header('Not if, but when', t, 1, 'Privacy Commissioner · Sorting out privacy breaches · checked 10 Dec 2026');
	const a = B.appear(t, at('The'), 0.5), y = 230 + (1 - a) * 16;
	if (a > 0.02) {
		B.card(120, y, 1680, 330, { alpha: a });
		const L = ['“Some say it’s not a matter of ‘if’ an agency', 'will have a privacy breach but ‘when’.”'];
		L.forEach((ln, i) => B.text(ln, 180, y + 120 + i * 84, { kind: 'display', size: 60, color: B.C.ink, alpha: a, bg: '#FFFFFF' }));
		B.text('Office of the Privacy Commissioner', 180, y + 280, { size: 38, color: B.C.accent, alpha: a, bg: '#FFFFFF' });
	}
	const a2 = B.appear(t, at('So'), 0.5);
	if (a2 > 0.02) {
		B.card(120, 580 + (1 - a2) * 12, 1680, 120, { alpha: a2, fill: B.ST.info.bg, stroke: B.ST.info.bd });
		B.text('So write a plan now', 180, 658 + (1 - a2) * 12, { kind: 'display', size: 56, color: B.ST.info.fg, alpha: a2, bg: B.ST.info.bg });
	}
	B.logo();
};
