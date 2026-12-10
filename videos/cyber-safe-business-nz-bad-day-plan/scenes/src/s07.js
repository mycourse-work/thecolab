const { D, at } = await B.scene('s07');
// r4 (B2): no empty table. The record arrives with its header AND its first example row on "incident" (same
// sentence); the card grows by one row as each later row arrives. Content ends above the source band.
const rows = [['incident', '8:15', 'Screens show a payment demand', 'Call IT provider'], ['times,', '8:25', 'Network cables unplugged', 'Lead: office manager'], ['actions', '8:40', 'IT provider confirms ransomware', 'Report to the NCSC']];
// r4 QA N1 (applied to every source-line scene): content ends at y 700 so card shadows are clear of y 724
window.renderAt = (t) => {
	B.begin();
	B.header('Keep an incident record', t, 2, 'Own Your Online · Create an incident response plan · checked 10 Dec 2026');
	const x = 120, y0 = 230, RH = 84;
	const A = rows.map(([w]) => B.appear(t, at(w), 0.45));
	if (A[0] > 0.02) {
		const y = y0 + (1 - A[0]) * 14;
		const n = A.slice(1).reduce((s, a) => s + B.ease.inOut(Math.min(1, a * 1.4)), 1);
		B.card(x, y, 1680, 96 + n * RH, { alpha: A[0] });
		const cols = [x + 50, x + 250, x + 1060];
		['TIME', 'WHAT HAPPENED', 'DECISION'].forEach((h, i) => B.text(h, cols[i], y + 62, { size: 30, color: B.C.accent, alpha: A[0], bg: '#FFFFFF' }));
		B.card(x + 1400, y + 22, 230, 60, { alpha: A[0], fill: B.ST.warn.bg, stroke: B.ST.warn.bd, r: 30 });
		B.text('Example', x + 1515, y + 64, { size: 36, color: B.ST.warn.fg, align: 'center', alpha: A[0], bg: B.ST.warn.bg });
		const ctx = B.getCtx();
		rows.forEach(([, tm, what, dec], i) => {
			const a = A[i];
			if (a < 0.02) return;
			const ry = y + 150 + i * RH;
			ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = B.C.line; ctx.fillRect(x + 40, ry - 56, 1600, 2); ctx.restore();
			B.text(tm, cols[0], ry, { size: 40, color: B.C.ink, alpha: a, bg: '#FFFFFF' });
			B.text(what, cols[1], ry, { kind: 'bodyReg', size: 38, color: B.C.ink, alpha: a, bg: '#FFFFFF' });
			B.text(dec, cols[2], ry, { kind: 'bodyReg', size: 38, color: B.C.ink, alpha: a, bg: '#FFFFFF' });
		});
	}
	[['helps', 'Insurance claims'], ['claims', 'Investigations']].forEach(([w, s], i) => {
		const a = B.appear(t, at(w), 0.45);
		if (a < 0.02) return;
		B.card(120 + i * 560, 604 + (1 - a) * 12, 520, 96, { alpha: a, fill: B.ST.info.bg, stroke: B.ST.info.bd });
		B.text(s, 160 + i * 560, 666 + (1 - a) * 12, { size: 44, color: B.ST.info.fg, alpha: a, bg: B.ST.info.bg });
	});
	B.logo();
};
