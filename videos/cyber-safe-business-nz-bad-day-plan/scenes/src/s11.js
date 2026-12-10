const { D, at } = await B.scene('s11');
window.renderAt = (t) => {
	B.begin();
	B.header('If money has gone', t, 2, 'Source: NCSC, Report a cyber security issue');
	const aq = B.appear(t, at('If'), 0.5);
	if (aq > 0.02) {
		B.card(120, 240 + (1 - aq) * 14, 1680, 160, { alpha: aq, fill: B.ST.warn.bg, stroke: B.ST.warn.bd });
		B.text('Money went to the wrong account?', 180, 340 + (1 - aq) * 14, { size: 56, color: B.ST.warn.fg, alpha: aq, bg: B.ST.warn.bg });
	}
	// r3: whole action card on "account," (same sentence) so it holds ~4 s; arrow marker, not a tick
	const a = B.appear(t, at('account,'), 0.5);
	if (a > 0.02) {
		const y = 440 + (1 - a) * 16;
		B.card(120, y, 1680, 330, { alpha: a, fill: B.ST.safe.bg, stroke: B.ST.safe.bd });
		B.arrow(240, y + 140, 96, B.ST.safe.solid, a);
		B.text('Call your bank', 340, y + 170, { kind: 'display', size: 100, color: B.ST.safe.fg, alpha: a, bg: B.ST.safe.bg });
		B.text('straight away', 340, y + 260, { size: 56, color: B.ST.safe.fg, alpha: a, bg: B.ST.safe.bg });
	}
	B.logo();
};
