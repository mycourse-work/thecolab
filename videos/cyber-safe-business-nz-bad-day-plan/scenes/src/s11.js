const { D, at } = await B.scene('s11');
window.renderAt = (t) => {
	B.begin();
	B.header('Money gone to the wrong account?', t, 2, 'Source: NCSC, Report a cyber security issue');
	const a = B.appear(t, at('call'), 0.5);
	if (a > 0.02) {
		const y = 300 + (1 - a) * 16;
		B.card(120, y, 1680, 360, { alpha: a, fill: B.ST.stop.bg, stroke: B.ST.stop.bd });
		B.text('Call your bank', 200, y + 170, { kind: 'display', size: 110, color: B.ST.stop.fg, alpha: a, bg: B.ST.stop.bg });
		B.text('straight away', 200, y + 270, { size: 60, color: B.ST.stop.fg, alpha: B.appear(t, at('straight'), 0.4), bg: B.ST.stop.bg });
	}
	B.logo();
};
