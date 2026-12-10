const { D, at } = await B.scene('s10');
window.renderAt = (t) => {
	B.begin();
	B.header('Notify the Privacy Commissioner quickly', t, 2, 'Source: privacy.org.nz, NotifyUs, checked 10 Dec 2026');
	const ctx = B.getCtx();
	const cx = 420, cy = 510, R = 230;
	const p = B.ease.inOut(B.seg(t, at('ideally'), at('72') + 0.6));
	const ar = B.appear(t, at('expects'), 0.5);
	ctx.save(); ctx.globalAlpha = ar; ctx.lineWidth = 34; ctx.lineCap = 'round';
	ctx.strokeStyle = B.C.line; ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.stroke();
	if (p > 0) { ctx.strokeStyle = B.C.accent; ctx.beginPath(); ctx.arc(cx, cy, R, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * p); ctx.stroke(); }
	ctx.restore();
	const a72 = B.appear(t, at('ideally'), 0.4);
	B.text(String(Math.round(72 * p)), cx, cy + 10, { kind: 'display', size: 170, color: B.C.ink, align: 'center', alpha: a72 });
	B.text('hours', cx, cy + 115, { size: 44, color: B.C.ink2, align: 'center', alpha: a72 });
	const a1 = B.appear(t, at('expects'), 0.5);
	if (a1 > 0.02) {
		B.card(800, 260, 1000, 250, { alpha: a1 });
		B.text('Ideally within 72 hours', 850, 350, { size: 50, color: B.C.ink, alpha: a1, bg: '#FFFFFF' });
		const a2 = B.appear(t, at('knowing'), 0.5);
		B.text('of knowing the breach is notifiable,', 850, 415, { kind: 'bodyReg', size: 38, color: B.C.ink, alpha: a2, bg: '#FFFFFF' });
		B.text('even if you’re still investigating', 850, 465, { kind: 'bodyReg', size: 38, color: B.C.ink, alpha: a2, bg: '#FFFFFF' });
	}
	const a3 = B.appear(t, at('NotifyUs'), 0.5);
	if (a3 > 0.02) {
		B.card(800, 550, 1000, 200, { alpha: a3, fill: B.ST.info.bg, stroke: B.ST.info.bd });
		B.text('NotifyUs self-assessment', 850, 630, { size: 50, color: B.ST.info.fg, alpha: a3, bg: B.ST.info.bg });
		B.text('privacy.org.nz', 850, 695, { kind: 'bodyReg', size: 38, color: B.C.ink, alpha: a3, bg: B.ST.info.bg });
	}
	B.logo();
};
