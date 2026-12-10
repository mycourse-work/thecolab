const { D, at } = await B.scene('s10');
window.renderAt = (t) => {
	B.begin();
	B.header('A backup only counts if it restores', t, 2, 'Source: NCSC Implement and test backups, checked 10 Dec 2026');
	const rows = [['restores.', 'Restore a single file', 'Often', 'single'], ['full', 'Restore a full system', 'Every couple of months', 'full']];
	// two test cards (frame + label) from the start; each fills in as it is spoken
	const rowsAt = [at('Restore'), at('full')], pillAt = [at('often,'), at('system')];
	rows.forEach(([w, title, when, ww], i) => {
		const f = B.appear(t, 0.3 + i * 0.25, 0.5), y = 250 + i * 270;
		if (f < 0.02) return;
		B.card(120, y, 1680, 230, { alpha: f });
		B.text('TEST ' + (i + 1), 180, y + 70, { size: 30, color: B.C.accent, alpha: f, bg: '#FFFFFF' });
		const a = B.appear(t, rowsAt[i], 0.5);
		if (a < 0.02) return;
		B.text(title, 180, y + 150 + (1 - a) * 12, { kind: 'display', size: 64, color: B.C.ink, alpha: a, bg: '#FFFFFF' });
		const aw = B.appear(t, pillAt[i], 0.45);
		if (aw > 0.02) {
			B.card(1180, y + 60, 580, 110, { alpha: aw, fill: B.ST.info.bg, stroke: B.ST.info.bd, r: 55 });
			B.text(when, 1470, y + 130, { size: 44, color: B.ST.info.fg, align: 'center', alpha: aw, bg: B.ST.info.bg });
		}
	});
	B.logo();
	B.fadeIO(t, D, 0.2, false);
};
