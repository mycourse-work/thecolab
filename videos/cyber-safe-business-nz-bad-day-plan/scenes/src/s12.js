const { D, at } = await B.scene('s12');
// r3: numbered steps (no ticks), step 1 on "recover:", step 3 on "and" (same sentences)
const steps = [['recover:', 'Restore from tested backups'], ['change', 'Change passwords'], ['and', 'Watch closely in case it comes back']];
window.renderAt = (t) => {
	B.begin();
	B.header('Recover: get back up and running', t, 3, 'Sources: Own Your Online guides; NCSC report page');
	steps.forEach(([w, s], i) => {
		const a = B.appear(t, at(w), 0.5), y = 250 + i * 170 + (1 - a) * 14;
		if (a < 0.02) return;
		B.card(120, y, 1680, 140, { alpha: a, fill: B.ST.info.bg, stroke: B.ST.info.bd });
		B.num(i + 1, 205, y + 70, 36, B.ST.info.solid, a);
		B.text(s, 290, y + 88, { size: 52, color: B.ST.info.fg, alpha: a, bg: B.ST.info.bg });
	});
	B.logo();
};
