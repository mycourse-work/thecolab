const { D, at } = await B.scene('s06');
window.renderAt = (t) => {
	B.begin();
	B.header('Keep admin rights separate', t, 'NCSC · Principle of least privilege · checked 10 Dec 2026');
	const cards = [
		{ w: 'anyone', icon: 'person', title: 'Everyday account', body: 'Email, documents, browsing', st: null, wb: 'anyone' },
		{ w: 'separate', icon: 'key', title: 'Admin account', body: 'Admin tasks only', st: B.ST.info, wb: 'used' },
	];
	cards.forEach((c, i) => {
		// each account card arrives complete (icon + title + line, QA r4 m2): the everyday card on "anyone", the admin card
		// on "used only for admin tasks" (holds about 2.7 s)
		// thin-stage rule (gate r6): alone, the everyday card sits centred; it moves left (0.4 s) as the admin card arrives
		const tA = at('used', 1, 0.15), mv = B.ease.inOut(B.seg(t, tA - 0.3, tA + 0.1));
		const a = B.appear(t, at(c.wb, 1, i ? 0.15 : 0.3), 0.5), x = i ? 980 : 550 - 430 * mv, y = 262 + (1 - a) * 14;
		if (a < 0.02) return;
		const fill = c.st ? c.st.bg : '#FFFFFF';
		B.card(x, y, 820, 420, { alpha: a, fill, stroke: c.st ? c.st.bd : B.C.line });
		B.iconDisc(c.icon, x + 110, y + 110, 120, B.BLUE, a);
		B.text(c.title, x + 60, y + 262, { kind: 'display', size: 72, color: B.C.ink, alpha: a, bg: fill });
		B.text(c.body, x + 60, y + 352, { kind: 'bodyReg', size: 44, color: B.C.ink2, alpha: a, bg: fill });
	});
	B.finish(t, D);
};
