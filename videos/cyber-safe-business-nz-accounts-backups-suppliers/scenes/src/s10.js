const { D, at } = await B.scene('s10');
window.renderAt = (t) => {
	B.begin();
	B.header('A backup only counts if it restores', t, 2, 'Source: NCSC Implement and test backups, checked 10 Dec 2026');
	const rows = [['single', 'Restore a single file', 'Often', 'Restore'], ['full', 'Restore a full system', 'Every couple of months', 'full']];
	rows.forEach(([w, title, when, wfill], i) => {
		const a = B.appear(t, at(w) - 0.2, 0.5), y = 260 + i * 260 + (1 - a) * 16;
		if (a < 0.02) return;
		B.card(120, y, 1680, 220, { alpha: a });
		B.text(title, 180, y + 90, { size: 52, color: B.C.ink, alpha: a, bg: '#FFFFFF' });
		B.text(when, 180, y + 160, { size: 44, color: B.C.accent, alpha: a, bg: '#FFFFFF' });
		const ctx = B.getCtx();
		const p = B.ease.inOut(B.seg(t, at(w), at(w) + 1.6));
		ctx.save(); ctx.globalAlpha = a;
		ctx.beginPath(); ctx.roundRect(1080, y + 92, 480, 36, 18); ctx.fillStyle = B.C.line; ctx.fill();
		ctx.beginPath(); ctx.roundRect(1080, y + 92, 480 * p, 36, 18); ctx.fillStyle = B.ST.safe.solid; ctx.fill();
		ctx.restore();
		B.tick(1660, y + 110, 70, B.seg(t, at(w) + 1.6, at(w) + 2.1));
	});
	B.logo();
};
