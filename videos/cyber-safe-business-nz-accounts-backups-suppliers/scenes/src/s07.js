const { D, at } = await B.scene('s07');
const steps = [['Ransomware', 'Break in', 'warn'], ['delete', 'Delete backups', 'stop'], ['then', 'Lock your files', 'warn']];
window.renderAt = (t) => {
	B.begin();
	B.header('Attackers go after backups', t, 2, 'Source: Own Your Online, ransomware guide, checked 10 Dec 2026');
	const ctx = B.getCtx();
	const y = 470;
	const p0 = B.appear(t, 0.3, 0.5); // the empty path and its label from the start
	if (p0 > 0.02) {
		ctx.save(); ctx.globalAlpha = p0; ctx.strokeStyle = B.C.lineStrong; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(380, y); ctx.lineTo(1540, y); ctx.stroke(); ctx.restore();
		B.text('How a ransomware attack ends', 960, 330, { size: 44, color: B.C.ink2, align: 'center', alpha: p0 });
		steps.forEach((_, i) => { ctx.save(); ctx.globalAlpha = p0; ctx.beginPath(); ctx.arc(380 + i * 580, y, 56, 0, Math.PI * 2); ctx.fillStyle = '#FFFFFF'; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = B.C.lineStrong; ctx.stroke(); ctx.restore(); });
	}
	steps.forEach(([w, label, st], i) => {
		const a = B.appear(t, at(w), 0.5), cx = 380 + i * 580;
		if (a < 0.02) return;
		const S = B.ST[st];
		B.num(i + 1, cx, y, 56, S.solid, a);
		B.card(cx - 260, y + 100, 520, 150, { alpha: a, fill: S.bg, stroke: S.bd });
		B.text(label, cx, y + 192, { size: 50, color: S.fg, align: 'center', alpha: a, bg: S.bg });
	});
	B.logo();
	B.fadeIO(t, D, 0.2, false);
};
