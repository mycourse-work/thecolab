const { D, at } = await B.scene('s05');
const img = await B.photo('call-back-check.jpg');
window.renderAt = (t) => {
	B.begin();
	B.header('Check changed bank details', t, 1, 'Source: NCSC MFA and verification guidance, checked 10 Dec 2026');
	// illustrative invoice
	const x = 120, y = 230;
	B.card(x, y, 820, 560, {});
	B.text('INVOICE (illustrative)', x + 50, y + 70, { size: 32, color: B.C.muted, bg: '#FFFFFF' });
	B.text('From: your regular supplier', x + 50, y + 150, { kind: 'bodyReg', size: 38, color: B.C.ink, bg: '#FFFFFF' });
	B.text('Amount due: $4,860.00', x + 50, y + 215, { kind: 'bodyReg', size: 38, color: B.C.ink, bg: '#FFFFFF' });
	const flip = B.ease.inOut(B.seg(t, at('change'), at('change') + 0.6));
	const fill = flip > 0.5 ? B.ST.warn.bg : B.C.surface2;
	B.card(x + 40, y + 270, 740, 150, { fill, stroke: flip > 0.5 ? B.ST.warn.bd : B.C.line, r: 14 });
	B.text('Pay to account', x + 80, y + 325, { kind: 'bodyReg', size: 36, color: B.C.ink2, bg: fill });
	B.text(flip > 0.5 ? 'ending …8873' : 'ending …4521', x + 80, y + 385, { size: 46, color: flip > 0.5 ? B.ST.warn.fg : B.C.ink, bg: fill, alpha: Math.abs(flip - 0.5) * 2 });
	const a2 = B.appear(t, at('common'), 0.5);
	if (a2 > 0.02) {
		B.card(x + 40, y + 450, 740, 84, { fill: B.ST.stop.bg, stroke: B.ST.stop.bd, alpha: a2, r: 14 });
		B.text('One of the most common incidents', x + 70, y + 506, { size: 38, color: B.ST.stop.fg, alpha: a2, bg: B.ST.stop.bg });
	}
	const a3 = B.appear(t, 0.35, 0.6); // photo from the start so the right half is never empty
	if (a3 > 0.02) {
		B.photoCard(img, 1000, 230 + (1 - a3) * 16, 800, 400, { alpha: a3, scale: 1 + 0.03 * B.seg(t, 0.35, D) });
		const a4 = B.appear(t, at('account,'), 0.5); // from "Before paying a changed account": readable for 5 s
		if (a4 > 0.02) {
			B.card(1000, 660, 800, 130, { fill: B.ST.safe.bg, stroke: B.ST.safe.bd, alpha: a4 });
			B.text('Call a number you already have', 1040, 712, { size: 44, color: B.ST.safe.fg, alpha: a4, bg: B.ST.safe.bg });
			B.text('not the one in the email', 1040, 762, { kind: 'bodyReg', size: 36, color: B.C.ink, alpha: a4, bg: B.ST.safe.bg });
		}
	}
	B.logo();
	B.fadeIO(t, D, 0.2, false);
};
