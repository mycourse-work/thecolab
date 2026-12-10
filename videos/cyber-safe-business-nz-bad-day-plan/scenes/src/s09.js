const { D, at } = await B.scene('s09');
const steps = [['privacy', 'A privacy breach', 'Personal information lost, exposed or locked by ransomware'], ['serious', 'Serious harm', ['Has caused it, or is', 'likely to cause it']], ['tell', 'Notify', 'The Privacy Commissioner, and usually those affected']];
window.renderAt = (t) => {
	B.begin();
	B.header('Privacy Act 2020: when to notify', t, 2, 'Source: Office of the Privacy Commissioner, privacy.org.nz');
	const ctx = B.getCtx();
	steps.forEach(([w, title, body], i) => {
		const a = B.appear(t, at(w), 0.5), x = 120 + i * 575, y = 240 + (1 - a) * 14;
		if (a < 0.02) return;
		const S = i === 2 ? B.ST.info : null, fill = S ? S.bg : '#FFFFFF';
		B.card(x, y, 525, 420, { alpha: a, fill, stroke: S ? S.bd : B.C.line });
		B.num(i + 1, x + 70, y + 75, 34, B.C.accent, a);
		B.text(title, x + 45, y + 185, { size: 50, color: B.C.ink, alpha: a, bg: fill });
		const L = Array.isArray(body) ? body : B.wrap(body, 'bodyReg', 38, 450);
		L.forEach((ln, k) => B.text(ln, x + 45, y + 250 + k * 48, { kind: 'bodyReg', size: 38, color: B.C.ink, alpha: a, bg: fill }));
		if (i > 0) { const xa = x - 575; ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = B.C.accent; ctx.beginPath(); ctx.moveTo(xa + 535, y + 180); ctx.lineTo(xa + 565, y + 200); ctx.lineTo(xa + 535, y + 220); ctx.fill(); ctx.restore(); }
	});
	const as = B.appear(t, at('affected,'), 0.5);
	if (as > 0.02) {
		B.card(120, 680 + (1 - as) * 12, 1680, 105, { alpha: as, fill: B.ST.warn.bg, stroke: B.ST.warn.bd });
		B.text('As soon as practicable', 170, 750 + (1 - as) * 12, { size: 50, color: B.ST.warn.fg, alpha: as, bg: B.ST.warn.bg });
	}
	B.logo();
};
