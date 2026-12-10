const { D, at } = await B.scene('s02');
const img = await B.photo('phone-approval.jpg');
window.renderAt = (t) => {
	B.begin();
	B.header('Start with logins', t, 'NCSC · Critical Controls · checked 10 Dec 2026');
	// a sign-in (password) field shows alone on the page from the first word ("Start with logins"); the light-blue band
	// comes in only with "+ Multi-factor authentication (MFA)" on "multi-factor" (QA r4 M1: no band drawn while most of
	// it is empty)
	const a0 = B.appear(t, at('Start'), 0.5);
	if (a0 > 0.02) {
		const a1 = B.appear(t, at('multi-factor'), 0.5);
		if (a1 > 0.02) B.card(120, 230, 1680, 130, { fill: B.ST.info.bg, stroke: B.ST.info.bd, alpha: a1 });
		B.card(160, 255, 470, 80, { fill: '#FFFFFF', stroke: B.C.lineStrong, alpha: a0, r: 14, shadow: a1 < 0.5 });
		B.text('Password', 190, 309, { kind: 'bodyReg', size: 40, color: B.C.ink2, alpha: a0, bg: '#FFFFFF' });
		B.text('••••••', 400, 310, { size: 40, color: B.C.ink, alpha: a0, bg: '#FFFFFF' });
		if (a1 > 0.02) {
			B.text('+', 680, 312, { size: 64, color: B.ST.info.fg, align: 'center', alpha: a1, bg: B.ST.info.bg });
			B.text('Multi-factor authentication (MFA)', 740, 290, { size: 44, color: B.ST.info.fg, alpha: a1, bg: B.ST.info.bg });
			const a1b = a1; // subtitle drawn with the band (gate r5)
			B.text('a second check after the password', 740, 340, { kind: 'bodyReg', size: 40, color: B.C.ink, alpha: a1b, bg: B.ST.info.bg });
		}
	}
	const a2 = B.appear(t, at('is', 1), 0.6);
	// opening visual: the sign-in photo fills the quote card's slot until the quote arrives (gate r5: no lone field)
	if (a2 < 0.98) B.photoCard(img, 120, 390, 1680, 305, { alpha: 1 - a2, focusY: 0.12 }); // eyes at about the upper third (defects r1)
	if (a2 > 0.02) {
		const y = 390 + (1 - a2) * 16;
		B.card(120, y, 1680, 305, { alpha: a2 });
		B.text('NCSC CRITICAL CONTROL', 180, y + 62, { size: 40, color: B.C.accent, alpha: a2, bg: '#FFFFFF' });
		const L = ['“Enforcing MFA is the most critical control', 'for preventing unauthorised access.”'];
		L.forEach((ln, i) => B.text(ln, 180, y + 152 + i * 92, { kind: 'display', size: 66, color: B.C.ink, alpha: a2, bg: '#FFFFFF' }));
		// underline "most critical control" as it is spoken
		const ctx = B.getCtx();
		ctx.save(); ctx.font = '500 66px "Playfair Display", Georgia, serif';
		const x0 = 180 + ctx.measureText('“Enforcing MFA is the ').width;
		const w = ctx.measureText('most critical control').width;
		const p = B.ease.out(B.seg(t, at('most'), at('most') + 0.9));
		ctx.fillStyle = B.C.accent; ctx.globalAlpha = a2;
		ctx.fillRect(x0, y + 168, w * p, 8);
		ctx.restore();
	}
	B.finish(t, D, { inD: 0.8 }); // large photo at the start: longer fade in (cutcheck)
};
