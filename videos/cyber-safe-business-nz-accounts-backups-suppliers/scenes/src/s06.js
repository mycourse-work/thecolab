const { D, at } = await B.scene('s06');
window.renderAt = (t) => {
	B.begin();
	B.header('Keep admin rights separate', t, 1, 'Source: NCSC Principle of least privilege, checked 10 Dec 2026');
	const cards = [
		{ w: 'anyone', title: 'Everyday account', body: ['Email, documents, browsing'], st: null },
		{ w: 'separate', title: 'Admin account', body: ['Admin tasks only'], st: B.ST.info },
	];
	cards.forEach((c, i) => {
		// both account frames (with their labels) from the start; each fills in as it is spoken
		const f = B.appear(t, 0.3 + i * 0.2, 0.5), x = 120 + i * 860, y = 300;
		if (f < 0.02) return;
		const fill = c.st ? c.st.bg : '#FFFFFF';
		B.card(x, y, 820, 400, { alpha: f, fill, stroke: c.st ? c.st.bd : B.C.line });
		B.text(i ? 'ACCOUNT 2' : 'ACCOUNT 1', x + 60, y + 90, { size: 30, color: B.C.accent, alpha: f, bg: fill });
		const a = B.appear(t, at(c.w), 0.5);
		if (a < 0.02) return;
		B.text(c.title, x + 60, y + 190, { kind: 'display', size: 72, color: B.C.ink, alpha: a, bg: fill });
		const ab = B.appear(t, i ? at('used') : at(c.w), 0.5);
		if (ab > 0.02) B.text(c.body[0], x + 60, y + 290, { kind: 'bodyReg', size: 44, color: B.C.ink2, alpha: ab, bg: fill });
	});
	B.logo();
	B.fadeIO(t, D, 0.2, false);
};
