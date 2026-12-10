const { D, at } = await B.scene('s03');
const img = await B.photo('printed-plan.jpg');
const rows = [['short,', 'Short'], ['clear', 'Clear'], ['printed,', 'Printed'], ['works', 'Works when computers don’t']];
window.renderAt = (t) => {
	B.begin();
	B.header('Keep the plan short and on paper', t, 1, 'Source: Own Your Online, Create an incident response plan, checked 10 Dec 2026');
	B.photoCard(img, 120, 230, 760, 560, { scale: 1 + 0.04 * B.seg(t, 0, D) });
	rows.forEach(([w, s], i) => {
		const a = B.appear(t, at(w), 0.45), y = 235 + i * 140 + (1 - a) * 12;
		if (a < 0.02) return;
		B.card(940, y, 860, 118, { alpha: a });
		B.tick(1010, y + 59, 54, B.seg(t, at(w) + 0.1, at(w) + 0.5));
		B.text(s, 1080, y + 76, { size: 48, color: B.C.ink, alpha: a, bg: '#FFFFFF' });
	});
	B.logo();
};
