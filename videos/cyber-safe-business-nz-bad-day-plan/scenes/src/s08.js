const { D, at } = await B.scene('s08');
window.renderAt = (t) => {
	B.begin();
	B.header('Report it to the NCSC', t, 2, 'Sources: NCSC (report page, CERT NZ notice); Own Your Online');
	const a = B.appear(t, at('Report'), 0.5), y = 230 + (1 - a) * 14;
	if (a > 0.02) {
		// r3: phone first, then "or report online any time" (DECISIONS item 9 wording; no opening hours)
		B.card(120, y, 1100, 330, { alpha: a });
		B.text('Phone', 180, y + 70, { size: 36, color: B.C.ink2, alpha: a, bg: '#FFFFFF' });
		const ap = B.appear(t, at('0800'), 0.45);
		B.text('0800 114 115', 180, y + 150, { kind: 'display', size: 76, color: B.C.ink, alpha: ap, bg: '#FFFFFF' });
		const ao = B.appear(t, at('or'), 0.45);
		B.text('or report online any time', 180, y + 222, { size: 36, color: B.C.ink2, alpha: ao, bg: '#FFFFFF' });
		B.text('ncsc.govt.nz/report', 180, y + 288, { size: 52, color: B.C.accent, alpha: ao, bg: '#FFFFFF' });
	}
	[['time,', 'Even if it’s under control'], ['warn', 'Helps warn other businesses']].forEach(([w, s], i) => {
		const ai = B.appear(t, at(w), 0.45);
		if (ai < 0.02) return;
		B.card(1260, 230 + i * 175, 540, 155, { alpha: ai, fill: B.ST.info.bg, stroke: B.ST.info.bd });
		const L = B.wrap(s, 'body', 42, 470);
		L.forEach((ln, k) => B.text(ln, 1300, 295 + i * 175 + k * 50, { size: 42, color: B.ST.info.fg, alpha: ai, bg: B.ST.info.bg }));
	});
	// r3: "Call 111" lands on "danger," (same sentence) so it is readable for ~4 s
	const ad = B.appear(t, at('someone'), 0.5);
	if (ad > 0.02) {
		B.card(120, 600 + (1 - ad) * 12, 1680, 160, { alpha: ad, fill: B.ST.stop.bg, stroke: B.ST.stop.bd });
		B.text('Someone in immediate danger?', 180, 696 + (1 - ad) * 12, { size: 50, color: B.ST.stop.fg, alpha: ad, bg: B.ST.stop.bg });
		const a111 = B.appear(t, at('danger,'), 0.4);
		B.text('Call 111', 1740, 704 + (1 - ad) * 12, { kind: 'display', size: 80, color: B.ST.stop.fg, align: 'right', alpha: a111, bg: B.ST.stop.bg });
	}
	B.logo();
};
