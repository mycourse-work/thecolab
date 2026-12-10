const { D, at } = await B.scene('s09');
// r4 (B3): card 1 on "If" (same sentence) so the scene never sits on its title; content ends above the source band
const steps = [['If', 'A privacy breach', 'Personal information lost, exposed or locked by ransomware'], ['serious', 'Serious harm', ['Has caused it, or is', 'likely to cause it']], ['tell', 'Notify', 'The Privacy Commissioner, and usually those affected']];
// r4 QA N1 (applied to every source-line scene): content ends at y 700 so card shadows are clear of y 724
window.renderAt = (t) => {
	B.begin();
	B.header('Privacy Act 2020: when to notify', t, 2, 'Privacy Commissioner · Privacy breaches · checked 10 Dec 2026');
	const ctx = B.getCtx();
	steps.forEach(([w, title, body], i) => {
		const a = B.appear(t, at(w) + (i === 1 ? 0.3 : 0), 0.5), x = 120 + i * 575, y = 230 + (1 - a) * 14;
		if (a < 0.02) return;
		// gate r6 thin stage (as s08/s12): card 1 alone is centred at hero size (x 1.3), then moves (0.4 s) into the flow
		// as card 2 arrives on "serious"
		const m = i ? 1 : B.ease.inOut(B.seg(t, at('serious') - 0.1, at('serious') + 0.3)), k = 1.3 + (1 - 1.3) * m;
		const hx = 960 - 525 * 1.3 / 2, hy = 465 - 330 * 1.3 / 2;
		ctx.save(); ctx.translate(hx + (120 - hx) * m, hy + (230 - hy) * m); ctx.scale(k, k); ctx.translate(-120, -230);
		const S = i === 2 ? B.ST.info : null, fill = S ? S.bg : '#FFFFFF';
		B.card(x, y, 525, 330, { alpha: a, fill, stroke: S ? S.bd : B.C.line });
		B.num(i + 1, x + 70, y + 66, 32, null, a);
		B.text(title, x + 45, y + 160, { size: 48, color: B.C.ink, alpha: a, bg: fill });
		const L = Array.isArray(body) ? body : B.wrap(body, 'bodyReg', 40, 450);
		L.forEach((ln, k) => B.text(ln, x + 45, y + 212 + k * 46, { kind: 'bodyReg', size: 40, color: B.C.ink, alpha: a, bg: fill }));
		ctx.restore();
		if (i > 0) { const xa = x - 575; ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = B.C.accent; ctx.beginPath(); ctx.moveTo(xa + 535, y + 145); ctx.lineTo(xa + 565, y + 165); ctx.lineTo(xa + 535, y + 185); ctx.fill(); ctx.restore(); }
	});
	const as = B.appear(t, at('affected,'), 0.5);
	if (as > 0.02) {
		B.card(120, 590 + (1 - as) * 12, 1680, 110, { alpha: as, fill: B.ST.warn.bg, stroke: B.ST.warn.bd });
		B.text('As soon as practicable', 170, 661 + (1 - as) * 12, { size: 50, color: B.ST.warn.fg, alpha: as, bg: B.ST.warn.bg });
	}
	B.logo();
};
