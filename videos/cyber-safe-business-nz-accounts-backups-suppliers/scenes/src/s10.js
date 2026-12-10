const { D, at } = await B.scene('s10');
window.renderAt = (t) => {
	B.begin();
	B.header('A backup only counts if it restores', t, 2, 'Source: NCSC Implement and test backups, checked 10 Dec 2026');
	const rows = [['restores.', 'Restore a single file', 'Often', 'single'], ['full', 'Restore a full system', 'Every couple of months', 'full']];
	rows.forEach(([w, title, when, ww], i) => {
		const a = B.appear(t, at(w), 0.5), y = 250 + i * 270 + (1 - a) * 16;
		if (a < 0.02) return;
		B.card(120, y, 1680, 230, { alpha: a });
		B.text('TEST ' + (i + 1), 180, y + 70, { size: 30, color: B.C.accent, alpha: a, bg: '#FFFFFF' });
		B.text(title, 180, y + 150, { kind: 'display', size: 64, color: B.C.ink, alpha: a, bg: '#FFFFFF' });
		const aw = B.appear(t, at(i ? 'every' : 'often,'), 0.45);
		if (aw > 0.02) {
			B.card(1180, y + 60, 580, 110, { alpha: aw, fill: B.ST.info.bg, stroke: B.ST.info.bd, r: 55 });
			B.text(when, 1470, y + 130, { size: 44, color: B.ST.info.fg, align: 'center', alpha: aw, bg: B.ST.info.bg });
		}
	});
	B.logo();
};
