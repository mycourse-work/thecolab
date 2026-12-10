const { D, at } = await B.scene('s06');
window.renderAt = (t) => {
	B.begin();
	B.header('Keep admin rights separate', t, 1, 'Source: NCSC Principle of least privilege, checked 10 Dec 2026');
	const cards = [
		{ w: 'separate', title: 'Everyday account', body: ['Email, documents, browsing'], st: null },
		{ w: 'used', title: 'Admin account', body: ['Admin tasks only'], st: B.ST.info },
	];
	cards.forEach((c, i) => {
		const a = B.appear(t, at(c.w), 0.5), x = 120 + i * 860, y = 300 + (1 - a) * 16;
		if (a < 0.02) return;
		const fill = c.st ? c.st.bg : '#FFFFFF';
		B.card(x, y, 820, 400, { alpha: a, fill, stroke: c.st ? c.st.bd : B.C.line });
		B.text(i ? 'ACCOUNT 2' : 'ACCOUNT 1', x + 60, y + 90, { size: 30, color: B.C.accent, alpha: a, bg: fill });
		B.text(c.title, x + 60, y + 190, { kind: 'display', size: 72, color: B.C.ink, alpha: a, bg: fill });
		B.text(c.body[0], x + 60, y + 290, { kind: 'bodyReg', size: 44, color: B.C.ink2, alpha: a, bg: fill });
	});
	B.logo();
};
