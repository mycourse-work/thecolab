const { D, at } = await B.scene('s06');
const img = await B.photo('monday-morning.jpg');
// r4 (B3): the Monday-morning photo (the day itself) is the main visual from frame 0; banner on "On" (same sentence),
// then the three ransomware steps arrive complete on their words. Numerals = serif in accent circles (T2).
const steps = [['call', 'Call your IT provider', 'info'], ['get', 'Get the network offline', 'info'], ['offline,', 'Don’t pay the ransom', 'stop']];
window.renderAt = (t) => {
	B.begin();
	B.header('When it happens', t, 2, 'Own Your Online · Protect against ransomware · checked 10 Dec 2026');
	B.photoCard(img, 120, 230, 620, 470, { scale: 1 + 0.04 * B.seg(t, 0, D) });
	const X = 790, W = 1010;
	const ac = B.appear(t, at('On'), 0.5);
	if (ac > 0.02) { B.card(X, 230, W, 100, { alpha: ac, fill: B.ST.info.bg, stroke: B.ST.info.bd }); B.text('On the day: contain it first', X + 45, 298, { kind: 'display', size: 54, color: B.C.ink, alpha: ac, bg: B.ST.info.bg }); }
	const a0 = B.appear(t, at('For'), 0.5);
	if (a0 > 0.02) B.text('If it’s ransomware:', X, 388, { size: 40, color: B.C.accent, alpha: a0 });
	steps.forEach(([w, s, st], i) => {
		const a = B.appear(t, at(w), 0.5), y = 410 + i * 100 + (1 - a) * 14; // r4 QA N1: photo and steps end by y 700 (shadows clear of y 724)
		if (a < 0.02) return;
		const S = B.ST[st];
		B.card(X, y, W, 90, { alpha: a, fill: S.bg, stroke: S.bd });
		B.num(i + 1, X + 58, y + 45, 30, null, a);
		B.text(s, X + 112, y + 61, { size: 46, color: S.fg, alpha: a, bg: S.bg });
	});
	B.logo();
};
