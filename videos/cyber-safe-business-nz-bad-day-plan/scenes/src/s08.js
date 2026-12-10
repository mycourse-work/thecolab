const { D, at } = await B.scene('s08');
// r4 (A3): the reporting route reads exactly "Report online at ncsc.govt.nz/report or call 0800 114 115"; the web
// address and the number are the same size. The card arrives with the online route on "Report" (same clause) and
// grows to take "or call 0800 114 115" on "call" (never an empty body). The source line changes with the fact.
window.renderAt = (t) => {
	B.begin();
	B.header('Report it to the NCSC', t, 2, [
		['NCSC · Report a cyber security issue · checked 10 Dec 2026', 0],
		['NCSC · NCSC and CERT NZ integration now complete · 23 Jul 2025', at('call')],
		['Own Your Online · Create an incident response plan · checked 10 Dec 2026', at('even')],
		['NCSC · Report a cyber security issue · checked 10 Dec 2026', at('warn')],
		['Own Your Online · Get help now · checked 10 Dec 2026', at('danger,')],
	]);
	const a = B.appear(t, at('Report'), 0.5), y = 230 + (1 - a) * 14;
	if (a > 0.02) {
		const g = B.ease.inOut(B.seg(t, at('call'), at('call') + 0.4)), ac = B.appear(t, at('call') + 0.1, 0.45);
		B.card(120, y, 1100, 178 + 152 * g, { alpha: a });
		B.text('Report online at', 180, y + 66, { size: 38, color: B.C.ink2, alpha: a, bg: '#FFFFFF' });
		B.text('ncsc.govt.nz/report', 180, y + 146, { kind: 'display', size: 66, color: B.C.accent, alpha: a, bg: '#FFFFFF' });
		if (ac > 0.02) {
			B.text('or call', 180, y + 218, { size: 38, color: B.C.ink2, alpha: ac, bg: '#FFFFFF' });
			B.text('0800 114 115', 180, y + 298, { kind: 'display', size: 66, color: B.C.ink, alpha: ac, bg: '#FFFFFF' });
		}
	}
	[['even', 'Even if it’s under control'], ['warn', 'Helps warn other businesses']].forEach(([w, s], i) => {
		const ai = B.appear(t, at(w), 0.45);
		if (ai < 0.02) return;
		const yy = 230 + i * 180 + (1 - ai) * 12;
		B.card(1260, yy, 540, 150, { alpha: ai, fill: B.ST.info.bg, stroke: B.ST.info.bd });
		const L = B.wrap(s, 'body', 42, 470);
		L.forEach((ln, k) => B.text(ln, 1300, yy + 64 + k * 50, { size: 42, color: B.ST.info.fg, alpha: ai, bg: B.ST.info.bg }));
	});
	// (r4 QA N1: row ends y 700, its shadow clear of the source band)
	// r4 QA N2: the danger row arrives sized to its question on "someone" (no empty right half), then grows to take
	// "Call 111" on "call 111" (the text rides in with the row's right edge; full 0.35 s after the cue, holds 2.1 s)
	const ad = B.appear(t, at('someone'), 0.5);
	if (ad > 0.02) {
		const yy = 580 + (1 - ad) * 12, Q = 'Someone in immediate danger?';
		const cx = B.getCtx(); cx.save(); cx.font = '600 50px Inter, system-ui, sans-serif'; const qw = cx.measureText(Q).width; cx.restore();
		const t111 = at('call', 2, 0.25), g = B.ease.inOut(B.seg(t, t111, t111 + 0.35)), a111 = B.ease.inOut(B.seg(t, t111 + 0.15, t111 + 0.35));
		const w0 = qw + 120, w = w0 + (1680 - w0) * g;
		B.card(120, yy, w, 120, { alpha: ad, fill: B.ST.stop.bg, stroke: B.ST.stop.bd });
		B.text(Q, 180, yy + 77, { size: 50, color: B.ST.stop.fg, alpha: ad, bg: B.ST.stop.bg });
		if (a111 > 0.002) B.text('Call 111', 120 + w - 60, yy + 85, { kind: 'display', size: 76, color: B.ST.stop.fg, align: 'right', alpha: a111, bg: B.ST.stop.bg });
	}
	B.logo();
};
