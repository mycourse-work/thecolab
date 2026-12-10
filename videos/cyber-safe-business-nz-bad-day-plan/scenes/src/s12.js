const { D, at } = await B.scene('s12');
const steps = [['restore', 'Restore from tested backups'], ['change', 'Change passwords'], ['watch', 'Watch closely in case it comes back']];
window.renderAt = (t) => {
	B.begin();
	B.header('Afterwards: get back up', t, 3, 'Source: Own Your Online, ransomware and incident guides, checked 10 Dec 2026');
	const a0 = B.appear(t, 0, 0.5) * (1 - B.ease.out(B.seg(t, at('restore') - 0.4, at('restore'))));
	if (a0 > 0.02) B.text('Chapter 3: Recover', 960, 480, { kind: 'display', size: 96, color: B.C.ink, align: 'center', alpha: a0 });
	steps.forEach(([w, s], i) => {
		const a = B.appear(t, at(w), 0.5), y = 250 + i * 175 + (1 - a) * 14;
		if (a < 0.02) return;
		B.card(120, y, 1680, 150, { alpha: a, fill: B.ST.safe.bg, stroke: B.ST.safe.bd });
		B.tick(215, y + 75, 64, B.seg(t, at(w) + 0.1, at(w) + 0.5));
		B.text(s, 300, y + 92, { size: 54, color: B.ST.safe.fg, alpha: a, bg: B.ST.safe.bg });
	});
	B.logo();
};
