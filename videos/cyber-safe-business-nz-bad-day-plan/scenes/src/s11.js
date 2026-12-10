const { D, at } = await B.scene('s11');
// r4: content ends above the source band; arrow marker (no tick)
// r4 QA N1 (applied to every source-line scene): content ends at y 700 so card shadows are clear of y 724
window.renderAt = (t) => {
	B.begin();
	B.header('If money has gone', t, 2, 'NCSC · Report a cyber security issue · checked 10 Dec 2026');
	const aq = B.appear(t, at('If'), 0.5);
	if (aq > 0.02) {
		// final follow-up R4: the question is the full-size main visual (fills the stage) until the bank card is due,
		// then it shrinks to its strip at the top
		const m = B.ease.inOut(B.seg(t, at('account,') - 0.6, at('account,') - 0.1) /* gate r5: shrink done before the bank card starts */), L = (u, v) => u + (v - u) * m;
		const dy = (1 - aq) * 14;
		B.card(120, 230 + dy, 1680, L(470, 140), { alpha: aq, fill: B.ST.warn.bg, stroke: B.ST.warn.bd });
		B.text('Money went to the wrong account?', 180, L(492, 320) + dy, { size: Math.round(L(80, 56)), color: B.ST.warn.fg, alpha: aq, bg: B.ST.warn.bg });
	}
	const a = B.appear(t, at('account,'), 0.5);
	if (a > 0.02) {
		const y = 390 + (1 - a) * 16;
		B.card(120, y, 1680, 310, { alpha: a, fill: B.ST.safe.bg, stroke: B.ST.safe.bd });
		B.arrow(240, y + 130, 96, B.ST.safe.solid, a);
		B.text('Call your bank', 340, y + 160, { kind: 'display', size: 100, color: B.ST.safe.fg, alpha: a, bg: B.ST.safe.bg });
		B.text('straight away', 340, y + 248, { size: 56, color: B.ST.safe.fg, alpha: a, bg: B.ST.safe.bg });
	}
	B.logo();
};
