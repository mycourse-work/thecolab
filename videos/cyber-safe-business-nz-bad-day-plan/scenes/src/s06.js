const { D, at } = await B.scene('s06');
// r3: card 2 on "get", card 3 on "offline," (same sentence) so "Don't pay the ransom" holds ~4 s
const steps = [['call', 'Call your IT provider', 'info'], ['get', 'Get the network offline', 'info'], ['offline,', 'Don’t pay the ransom', 'stop']];
window.renderAt = (t) => {
	B.begin();
	B.header('When it happens', t, 2, 'Source: Own Your Online, ransomware guide');
	// r3: banner on "On" (same sentence), so the scene never sits on its title alone
	const ac = B.appear(t, at('On'), 0.5);
	if (ac > 0.02) { B.card(120, 225, 1680, 110, { alpha: ac, fill: B.ST.info.bg, stroke: B.ST.info.bd }); B.text('Contain it first', 170, 297, { kind: 'display', size: 60, color: B.C.ink, alpha: ac, bg: B.ST.info.bg }); }
	const a0 = B.appear(t, at('For'), 0.5);
	if (a0 > 0.02) B.text('If it’s ransomware:', 120, 400, { size: 44, color: B.C.accent, alpha: a0 });
	steps.forEach(([w, s, st], i) => {
		const a = B.appear(t, at(w), 0.5), y = 430 + i * 122 + (1 - a) * 14;
		if (a < 0.02) return;
		const S = B.ST[st];
		B.card(120, y, 1680, 108, { alpha: a, fill: S.bg, stroke: S.bd });
		B.num(i + 1, 200, y + 54, 34, S.solid, a);
		B.text(s, 280, y + 72, { size: 50, color: S.fg, alpha: a, bg: S.bg });
	});
	B.logo();
};
