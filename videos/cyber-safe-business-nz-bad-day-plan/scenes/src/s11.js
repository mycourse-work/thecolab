const { D, at } = await B.scene('s11');
window.renderAt = (t) => {
	B.begin();
	B.header('If money has gone', t, 2, 'Source: NCSC, Report a cyber security issue, checked 10 Dec 2026');
	const aq = B.appear(t, at('money'), 0.5);
	if (aq > 0.02) {
		B.card(120, 240 + (1 - aq) * 14, 1680, 160, { alpha: aq, fill: B.ST.warn.bg, stroke: B.ST.warn.bd });
		B.text('Money went to the wrong account?', 180, 340 + (1 - aq) * 14, { size: 56, color: B.ST.warn.fg, alpha: aq, bg: B.ST.warn.bg });
	}
	const a = B.appear(t, at('call'), 0.5);
	if (a > 0.02) {
		const y = 440 + (1 - a) * 16;
		B.card(120, y, 1680, 330, { alpha: a, fill: B.ST.safe.bg, stroke: B.ST.safe.bd });
		B.tick(240, y + 150, 90, B.seg(t, at('call') + 0.1, at('call') + 0.6));
		B.text('Call your bank', 340, y + 170, { kind: 'display', size: 100, color: B.ST.safe.fg, alpha: a, bg: B.ST.safe.bg });
		B.text('straight away', 340, y + 260, { size: 56, color: B.ST.safe.fg, alpha: B.appear(t, at('straight'), 0.4), bg: B.ST.safe.bg });
	}
	B.logo();
};
