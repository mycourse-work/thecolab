const { D, at } = await B.scene('s05');
const rows = [['provider,', 'IT provider'], ['bank,', 'Bank'], ['website', 'Website host'], ['lawyer,', 'Lawyer'], ['insurer', 'Insurer (if you have one)']];
window.renderAt = (t) => {
	B.begin();
	B.header('Add a printed contact list', t, 1, 'Sources: Own Your Online plan guide; OPC breach guidance, checked 10 Dec 2026');
	B.card(120, 225, 1680, 570, {});
	B.text('WHO TO CALL', 180, 290, { size: 30, color: B.C.accent, bg: '#FFFFFF' });
	B.text('Phone', 1240, 290, { size: 30, color: B.C.muted, bg: '#FFFFFF' });
	const ctx = B.getCtx();
	rows.forEach(([w, s], i) => {
		const a = B.appear(t, at(w), 0.45), y = 330 + i * 92;
		ctx.save(); ctx.globalAlpha = 0.6; ctx.fillStyle = B.C.line; ctx.fillRect(180, y + 80, 1560, 2); ctx.restore();
		if (a < 0.02) return;
		B.text(s, 180 + (1 - a) * 20, y + 60, { size: 46, color: B.C.ink, alpha: a, bg: '#FFFFFF' });
		ctx.save(); ctx.globalAlpha = a; ctx.setLineDash([10, 10]); ctx.strokeStyle = B.C.lineStrong; ctx.lineWidth = 3;
		ctx.beginPath(); ctx.moveTo(1240, y + 62); ctx.lineTo(1700, y + 62); ctx.stroke(); ctx.restore();
	});
	B.logo();
};
