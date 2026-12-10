const { D, at } = await B.scene('s03');
const items = [['email,', 'Email'], ['finance', 'Finance systems'], ['remote', 'Remote access'], ['cloud', 'Cloud services'], ['social', 'Social media'], ['admin', 'Admin accounts']];
window.renderAt = (t) => {
	B.begin();
	B.header('Turn MFA on first for', t, 1, 'Source: NCSC MFA and verification guidance, checked 10 Dec 2026');
	items.forEach(([w, label], i) => {
		const col = i % 2, row = Math.floor(i / 2);
		const x = 120 + col * 860, y = 240 + row * 185;
		const a = B.appear(t, at(w), 0.45);
		if (a < 0.02) return;
		B.card(x, y + (1 - a) * 14, 820, 160, { alpha: a, fill: i === 5 ? B.ST.info.bg : '#FFFFFF', stroke: i === 5 ? B.ST.info.bd : B.C.line });
		B.num(i + 1, x + 80, y + 80 + (1 - a) * 14, 36, B.C.accent, a);
		B.text(label, x + 150, y + 96 + (1 - a) * 14, { size: 52, color: B.C.ink, alpha: a, bg: i === 5 ? B.ST.info.bg : '#FFFFFF' });
	});
	B.logo();
};
