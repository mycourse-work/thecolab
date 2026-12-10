const { D, at } = await B.scene('s10');
// r4 (B10): the "Ideally within 72 hours" card arrives complete (title + the OPC wording from FACTS F62) on
// "ideally" (same sentence); no card with an empty body. The ring + "72 hours" are the main visual from
// "Commissioner"; the ring sweeps round as "ideally within 72 hours" is spoken.
// r4 QA N1 (applied to every source-line scene): content ends at y 700 so card shadows are clear of y 724
window.renderAt = (t) => {
	B.begin();
	B.header('Notify the Commissioner quickly', t, 2, 'Privacy Commissioner · NotifyUs · checked 10 Dec 2026');
	const ctx = B.getCtx();
	const mv = B.ease.inOut(B.seg(t, at('ideally') - 0.1, at('ideally') + 0.3)), cx = 960 + (420 - 960) * mv, cy = 470, R = 210; // defects r1: ring centred while alone, moves left as the card arrives on "ideally"
	const ar = B.appear(t, at('The'), 0.5); // on "The Commissioner" (title never alone)
	const p = B.ease.inOut(B.seg(t, at('ideally'), at('72') + 0.6));
	if (ar > 0.02) {
		ctx.save(); ctx.globalAlpha = ar; ctx.lineWidth = 34; ctx.lineCap = 'round';
		ctx.strokeStyle = B.C.accentLine; ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.stroke();
		if (p > 0) { ctx.strokeStyle = B.C.accent; ctx.beginPath(); ctx.arc(cx, cy, R, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * p); ctx.stroke(); }
		ctx.restore();
		B.text('72', cx, cy + 30, { kind: 'display', size: 170, color: B.C.ink, align: 'center', alpha: ar });
		B.text('hours', cx, cy + 105, { size: 44, color: B.C.ink2, align: 'center', alpha: ar });
	}
	const a1 = B.appear(t, at('ideally') + 0.3, 0.5);
	if (a1 > 0.02) {
		const y = 230 + (1 - a1) * 14;
		B.card(800, y, 1000, 250, { alpha: a1 });
		B.text('Ideally within 72 hours', 850, y + 84, { size: 50, color: B.C.ink, alpha: a1, bg: '#FFFFFF' });
		B.text('of knowing the breach is notifiable,', 850, y + 150, { kind: 'bodyReg', size: 40, color: B.C.ink, alpha: a1, bg: '#FFFFFF' });
		B.text('even if you’re still investigating', 850, y + 200, { kind: 'bodyReg', size: 40, color: B.C.ink, alpha: a1, bg: '#FFFFFF' });
	}
	const a3 = B.appear(t, at('Its'), 0.5);
	if (a3 > 0.02) {
		const y = 500 + (1 - a3) * 14;
		B.card(800, y, 1000, 200, { alpha: a3, fill: B.ST.info.bg, stroke: B.ST.info.bd });
		B.text('NotifyUs self-assessment', 850, y + 84, { size: 50, color: B.ST.info.fg, alpha: a3, bg: B.ST.info.bg });
		B.text('privacy.org.nz', 850, y + 150, { kind: 'bodyReg', size: 40, color: B.C.ink, alpha: a3, bg: B.ST.info.bg });
	}
	B.logo();
};
