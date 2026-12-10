const { D, at } = await B.scene('s06');
const steps = [['call', 'Call your IT provider', 'info'], ['network', 'Get the network offline', 'info'], ["don't", 'Don’t pay the ransom', 'stop']];
window.renderAt = (t) => {
	B.begin();
	B.header('On the day: contain it first', t, 2, 'Source: Own Your Online, ransomware guide, checked 10 Dec 2026');
	const a0 = B.appear(t, at('For'), 0.5);
	if (a0 > 0.02) B.text('If it’s ransomware', 120, 290, { size: 48, color: B.C.accent, alpha: a0 });
	steps.forEach(([w, s, st], i) => {
		const a = B.appear(t, at(w), 0.5), y = 340 + i * 150 + (1 - a) * 14;
		if (a < 0.02) return;
		const S = B.ST[st];
		B.card(120, y, 1680, 128, { alpha: a, fill: S.bg, stroke: S.bd });
		B.num(i + 1, 200, y + 64, 38, S.solid, a);
		B.text(s, 280, y + 82, { size: 54, color: S.fg, alpha: a, bg: S.bg });
	});
	B.logo();
};
