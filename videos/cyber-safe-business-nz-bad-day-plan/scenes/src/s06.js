const { D, at } = await B.scene('s06');
const img = await B.photo('monday-morning.jpg');
// r4 (B3): the Monday-morning photo (the day itself) is the main visual from frame 0; heading card on "On",
// then the three ransomware steps arrive complete on their words. Numerals = serif in accent circles (T2).
// gate r6: step 3 cued on "don't" (was "offline,", 1.7 s early)
const steps = [['call', 'Call your IT provider', 'info'], ['get', 'Get the network offline', 'info'], ['don\'t', 'Don’t pay the ransom', 'stop']];
window.renderAt = (t) => {
	B.begin();
	B.header('When it happens', t, 2, 'Own Your Online · Ransomware guide · checked 10 Dec 2026');
	// final pass (R4): full stage from the start: a wide photo plus a tall heading card; on "For" they settle into the
	// list layout (photo left, heading strip right). Heading = the lesson text ("Call in help and contain it"), so
	// step 1 "Call your IT provider" agrees with it (narration order: call IT, network offline, don't pay).
	const lp = B.seg(t, at('call') - 0.6, at('call') + 0.2) /* defects r1: layout change on "call", step 1 on its word */, p1 = B.ease.inOut(Math.min(1, lp * 2)), p2 = B.ease.inOut(Math.min(1, Math.max(0, (lp - 0.4) / 0.5))); // gate r5: fades overlap (no empty right half)
	B.photoCard(img, 120, 230, 940 - 320 * p1, 470, { scale: 1 + 0.04 * B.seg(t, 0, D) });
	const X = 790, W = 1010;
	const ac = B.appear(t, at('On') - 0.2, 0.5);
	if (ac > 0.02) {
		// cross-dissolve between two complete cards (each always drawn with its words, R3)
		const ab = ac * (1 - p1), as = ac * p2; // big card out while the photo narrows, then the strip in
		if (ab > 0.01) {
			B.card(1100, 230, 700, 470, { alpha: ab, fill: B.ST.info.bg, stroke: B.ST.info.bd });
			B.text('ON THE DAY', 1150, 330, { size: 40, color: B.C.accent, alpha: ab, bg: B.ST.info.bg });
			['Call in help', 'and contain it'].forEach((ln, k) => B.text(ln, 1150, 430 + k * 84, { kind: 'display', size: 68, color: B.C.ink, alpha: ab, bg: B.ST.info.bg }));
			const aF = B.appear(t, at('For'), 0.5) * ab; // "For ransomware": composed into the heading card while it is the only element
			if (aF > 0.01) B.text('If it’s ransomware:', 1150, 630, { size: 44, color: B.C.accent, alpha: aF, bg: B.ST.info.bg });
		}
		if (as > 0.01) {
			B.card(X, 230, W, 100, { alpha: as, fill: B.ST.info.bg, stroke: B.ST.info.bd });
			B.text('Call in help and contain it', X + 45, 298, { kind: 'display', size: 54, color: B.C.ink, alpha: as, bg: B.ST.info.bg });
		}
	}
	const a0 = p2; // the list label arrives with the strip (it was on screen in the big card from "For")
	if (a0 > 0.02) B.text('If it’s ransomware:', X, 388, { size: 40, color: B.C.accent, alpha: a0 });
	steps.forEach(([w, s, st], i) => {
		const a = B.appear(t, at(w) + (i ? 0 : 0.2), 0.5), y = 410 + i * 100 + (1 - a) * 14; // r4 QA N1: photo and steps end by y 700 (shadows clear of y 724)
		if (a < 0.02) return;
		const S = B.ST[st];
		B.card(X, y, W, 90, { alpha: a, fill: S.bg, stroke: S.bd });
		B.num(i + 1, X + 58, y + 45, 30, null, a);
		B.text(s, X + 112, y + 61, { size: 46, color: S.fg, alpha: a, bg: S.bg });
	});
	B.logo();
};
