const { D, at } = await B.scene('s04');
const roles = [['investigate,', 'Investigate'], ['update', 'Update staff'], ['talk', 'Talk to customers'], ['keep', 'Keep business running']];
window.renderAt = (t) => {
	B.begin();
	B.header('Name who does what', t, 1, 'Source: Own Your Online, Create an incident response plan, checked 10 Dec 2026');
	const a = B.appear(t, at('leads'), 0.5);
	if (a > 0.02) {
		const y = 235 + (1 - a) * 14;
		B.card(120, y, 1680, 225, { alpha: a, fill: B.ST.info.bg, stroke: B.ST.info.bd });
		B.text('LEAD', 170, y + 70, { size: 30, color: B.C.accent, alpha: a, bg: B.ST.info.bg });
		B.text('Leads and makes the decisions', 170, y + 145, { kind: 'display', size: 64, color: B.C.ink, alpha: a, bg: B.ST.info.bg });
		const a2 = B.appear(t, at('ideally'), 0.5);
		B.text('Ideally not the hands-on technical person', 170, y + 195, { kind: 'bodyReg', size: 40, color: B.C.ink, alpha: a2, bg: B.ST.info.bg });
	}
	roles.forEach(([w, s], i) => {
		const ar = B.appear(t, at(w), 0.45), x = 120 + i * 425, y = 490 + (1 - ar) * 14;
		if (ar < 0.02) return;
		B.card(x, y, 400, 290, { alpha: ar });
		B.num(i + 1, x + 70, y + 70, 32, B.C.accent, ar);
		const L = B.wrap(s, 'body', 44, 320);
		L.forEach((ln, k) => B.text(ln, x + 40, y + 160 + k * 54, { size: 44, color: B.C.ink, alpha: ar, bg: '#FFFFFF' }));
	});
	B.logo();
};
