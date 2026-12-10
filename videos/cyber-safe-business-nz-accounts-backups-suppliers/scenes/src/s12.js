const { D, at } = await B.scene('s12');
const qs = [['Who', 'Who can log in? Is MFA on?'], ['How', 'How is your remote tool kept updated?'], ['When', 'When did you last test our backups?'], ['Will', 'Will you tell us quickly if something goes wrong?']];
window.renderAt = (t) => {
	B.begin();
	B.header('Ask your IT provider', t, 3, 'Based on NCSC and OPC guidance, checked 10 Dec 2026');
	qs.forEach(([w, q], i) => {
		const col = i % 2, row = Math.floor(i / 2), x = 120 + col * 860, y = 240 + row * 280;
		const a = B.appear(t, at(w), 0.5);
		if (a < 0.02) return;
		B.card(x, y + (1 - a) * 14, 820, 250, { alpha: a });
		B.num(i + 1, x + 70, y + 70 + (1 - a) * 14, 34, B.C.accent, a);
		const lines = B.wrap(q, 'body', 46, 680);
		lines.forEach((ln, k) => B.text(ln, x + 60, y + 150 + k * 58 + (1 - a) * 14, { size: 46, color: B.C.ink, alpha: a, bg: '#FFFFFF' }));
	});
	B.logo();
};
