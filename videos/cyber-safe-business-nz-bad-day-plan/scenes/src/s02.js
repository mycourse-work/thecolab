const { D, at } = await B.scene('s02');
window.renderAt = (t) => {
	B.begin();
	B.header('Not if, but when', t, 1, 'Source: privacy.org.nz, Sorting out privacy breaches, checked 10 Dec 2026');
	const a = B.appear(t, at('Privacy'), 0.6), y = 240 + (1 - a) * 16;
	if (a > 0.02) {
		B.card(120, y, 1680, 380, { alpha: a });
		const L = ['“Some say it’s not a matter of ‘if’ an agency', 'will have a privacy breach but ‘when’.”'];
		L.forEach((ln, i) => B.text(ln, 180, y + 130 + i * 90, { kind: 'display', size: 64, color: B.C.ink, alpha: a, bg: '#FFFFFF' }));
		B.text('Office of the Privacy Commissioner', 180, y + 320, { size: 38, color: B.C.accent, alpha: a, bg: '#FFFFFF' });
	}
	const a2 = B.appear(t, at('write'), 0.5);
	if (a2 > 0.02) {
		B.card(120, 660 + (1 - a2) * 12, 1680, 120, { alpha: a2, fill: B.ST.safe.bg, stroke: B.ST.safe.bd });
		B.text('So write a plan now', 170, 738 + (1 - a2) * 12, { size: 52, color: B.ST.safe.fg, alpha: a2, bg: B.ST.safe.bg });
	}
	B.logo();
};
