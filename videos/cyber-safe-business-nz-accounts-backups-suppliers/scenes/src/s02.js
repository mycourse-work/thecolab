const { D, at } = await B.scene('s02');
window.renderAt = (t) => {
	B.begin();
	B.header('Start with logins', t, 1, 'Source: NCSC Critical Controls, checked 10 Dec 2026');
	// a sign-in box shows from the first word ("Start with logins"); MFA is added to it as it is named
	const a0 = B.appear(t, at('Start'), 0.5);
	if (a0 > 0.02) {
		B.card(120, 230, 1680, 130, { fill: B.ST.info.bg, stroke: B.ST.info.bd, alpha: a0 });
		B.card(160, 255, 470, 80, { fill: '#FFFFFF', stroke: B.C.lineStrong, alpha: a0, r: 14, shadow: false });
		B.text('Password', 190, 307, { kind: 'bodyReg', size: 36, color: B.C.ink2, alpha: a0, bg: '#FFFFFF' });
		B.text('••••••', 380, 310, { size: 40, color: B.C.ink, alpha: a0, bg: '#FFFFFF' });
		const a1 = B.appear(t, at('multi-factor'), 0.5);
		if (a1 > 0.02) {
			B.text('+', 680, 312, { size: 64, color: B.ST.info.fg, align: 'center', alpha: a1, bg: B.ST.info.bg });
			B.text('Multi-factor authentication (MFA)', 740, 290, { size: 44, color: B.ST.info.fg, alpha: a1, bg: B.ST.info.bg });
			const a1b = B.appear(t, at('second'), 0.5);
			B.text('a second check after the password', 740, 338, { kind: 'bodyReg', size: 36, color: B.C.ink, alpha: a1b, bg: B.ST.info.bg });
		}
	}
	const a2 = B.appear(t, at('is', 1), 0.6);
	if (a2 > 0.02) {
		const y = 400 + (1 - a2) * 16;
		B.card(120, y, 1680, 380, { alpha: a2 });
		B.text('NCSC CRITICAL CONTROL', 180, y + 70, { size: 30, color: B.C.accent, alpha: a2, bg: '#FFFFFF' });
		const L = ['“Enforcing MFA is the most critical control', 'for preventing unauthorised access.”'];
		L.forEach((ln, i) => B.text(ln, 180, y + 170 + i * 92, { kind: 'display', size: 66, color: B.C.ink, alpha: a2, bg: '#FFFFFF' }));
		// underline "most critical control" as it is spoken
		const ctx = B.getCtx();
		ctx.save(); ctx.font = '500 66px "Playfair Display", Georgia, serif';
		const x0 = 180 + ctx.measureText('“Enforcing MFA is the ').width;
		const w = ctx.measureText('most critical control').width;
		const p = B.ease.out(B.seg(t, at('most'), at('most') + 0.9));
		ctx.fillStyle = B.C.accent; ctx.globalAlpha = a2;
		ctx.fillRect(x0, y + 186, w * p, 8);
		ctx.restore();
	}
	B.logo();
	B.fadeIO(t, D, 0.2, false);
};
