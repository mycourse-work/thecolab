const { D, at } = await B.scene('s12');
const steps = [['restore', 'Restore from tested backups'], ['change', 'Change passwords'], ['watch', 'Watch closely in case it comes back']];
window.renderAt = (t) => {
	B.begin();
	B.header('Afterwards: get back up', t, 3, 'Sources: Own Your Online guides; NCSC Report page, checked 10 Dec 2026');
	const a0 = B.appear(t, at('recover:'), 0.5);
	if (a0 > 0.02) B.text('Recover', 120, 290, { size: 48, color: B.C.accent, alpha: a0 });
	steps.forEach(([w, s], i) => {
		const a = B.appear(t, at(w), 0.5), y = 330 + i * 150 + (1 - a) * 14;
		if (a < 0.02) return;
		B.card(120, y, 1680, 130, { alpha: a, fill: B.ST.safe.bg, stroke: B.ST.safe.bd });
		B.tick(215, y + 65, 60, B.seg(t, at(w) + 0.1, at(w) + 0.5));
		B.text(s, 300, y + 84, { size: 52, color: B.ST.safe.fg, alpha: a, bg: B.ST.safe.bg });
	});
	B.logo();
};
