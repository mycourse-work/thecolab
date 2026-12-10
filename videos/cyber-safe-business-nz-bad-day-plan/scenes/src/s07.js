const { D, at } = await B.scene('s07');
const rows = [['times,', '8:15', 'Screens show a payment demand', 'Call IT provider'], ['actions', '8:25', 'Network cables unplugged', 'Lead: office manager'], ['decisions.', '8:40', 'IT provider confirms ransomware', 'Report to the NCSC']];
window.renderAt = (t) => {
	B.begin();
	B.header('Keep an incident record', t, 2, 'Source: Own Your Online, Create an incident response plan, checked 10 Dec 2026');
	const x = 120, y = 230;
	B.card(x, y, 1680, 420, {});
	const cols = [x + 50, x + 250, x + 1060];
	['TIME', 'WHAT HAPPENED', 'DECISION'].forEach((h, i) => B.text(h, cols[i], y + 66, { size: 30, color: B.C.accent, bg: '#FFFFFF' }));
	B.card(x + 1400, y + 26, 230, 60, { fill: B.ST.warn.bg, stroke: B.ST.warn.bd, r: 30 });
	B.text('Example', x + 1515, y + 68, { size: 36, color: B.ST.warn.fg, align: 'center', bg: B.ST.warn.bg });
	const ctx = B.getCtx();
	rows.forEach(([w, tm, what, dec], i) => {
		const a = B.appear(t, at(w), 0.45), ry = y + 150 + i * 100;
		ctx.save(); ctx.fillStyle = B.C.line; ctx.fillRect(x + 40, ry - 62, 1600, 2); ctx.restore();
		if (a < 0.02) return;
		B.text(tm, cols[0], ry, { size: 40, color: B.C.ink, alpha: a, bg: '#FFFFFF' });
		B.text(what, cols[1], ry, { kind: 'bodyReg', size: 38, color: B.C.ink, alpha: a, bg: '#FFFFFF' });
		B.text(dec, cols[2], ry, { kind: 'bodyReg', size: 38, color: B.C.ink, alpha: a, bg: '#FFFFFF' });
	});
	[['insurance', 'Insurance claims'], ['investigations.', 'Investigations']].forEach(([w, s], i) => {
		const a = B.appear(t, at(w), 0.45);
		if (a < 0.02) return;
		B.card(120 + i * 560, 690, 520, 100, { alpha: a, fill: B.ST.info.bg, stroke: B.ST.info.bd });
		B.text(s, 160 + i * 560, 754, { size: 44, color: B.ST.info.fg, alpha: a, bg: B.ST.info.bg });
	});
	B.logo();
};
