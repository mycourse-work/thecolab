const { D, at } = await B.scene('s01');
const img = await B.photo('monday-morning.jpg');
// r4 (B6, DECISIONS-R4 T3): lesson 1/2 opening layout on cream. Eyebrow + H1 + a 3-line Playfair statement (first
// narration sentence) on the left and the monday-morning photo in a rounded card on the right, all from frame 0
// (usable thumbnail); no text over the photo. Then the scene builds on its words below the statement.
window.renderAt = (t) => {
	B.begin();
	B.header('The plan for a bad day', Math.max(t, 1), 1); // title at full strength from frame 0
	B.photoCard(img, 860, 230, 940, 560, { scale: 1 + 0.05 * B.ease.inOut(B.seg(t, 0, D)) });
	const p0 = 1; // final follow-up: full strength from frame 0 (thumbnail), no fade-up
	['It’s Monday morning.', 'Nobody can open', 'the files.'].forEach((ln, i) =>
		B.text(ln, 120, 300 + i * 76, { kind: 'display', size: 64, color: B.C.ink, alpha: p0, tag: 'hook' }));
	// "and a message is demanding payment" (same sentence): the warning chip arrives complete on "message"
	const am = B.appear(t, at('message'), 0.45);
	if (am > 0.02) {
		const y = 520 + (1 - am) * 14, S = B.ST.stop;
		B.card(120, y, 690, 108, { alpha: am, fill: S.bg, stroke: S.bd, r: 54 });
		B.iconDisc('price', 178, y + 54, 76, S, am);
		B.text('A demand for payment', 236, y + 68, { size: 40, color: S.fg, alpha: am, bg: S.bg });
	}
	// "What happens next depends on what you decided before today."
	const aw = B.appear(t, at('What'), 0.5);
	if (aw > 0.02) {
		const y = 650 + (1 - aw) * 14, S = B.ST.info;
		B.card(120, y, 690, 140, { alpha: aw, fill: S.bg, stroke: S.bd });
		B.text('What happens next depends on', 160, y + 60, { size: 40, color: S.fg, alpha: aw, bg: S.bg });
		B.text('what you decided before today', 160, y + 112, { kind: 'bodyReg', size: 40, color: B.C.ink, alpha: aw, bg: S.bg });
	}
	B.logo();
};
