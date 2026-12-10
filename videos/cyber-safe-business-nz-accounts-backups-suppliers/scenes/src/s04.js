const { D, at } = await B.scene('s04');
window.renderAt = (t) => {
	B.begin();
	B.header('Pick the strongest method you can', t, 1, 'Source: NCSC MFA and verification guidance, checked 10 Dec 2026');
	const rows = [['Security', 'Security key', 'A small physical key you plug in or tap'], ['app', 'App approval', 'Approve or deny the sign-in on your phone']];
	rows.forEach(([w, title, body], i) => {
		const a = B.appear(t, at(w), 0.5), y = 240 + i * 270 + (1 - a) * 16;
		if (a < 0.02) return;
		B.card(120, y, 1000, 240, { alpha: a, fill: B.ST.safe.bg, stroke: B.ST.safe.bd });
		B.num(i + 1, 210, y + 120, 48, B.ST.safe.solid, a);
		B.text(title, 300, y + 108, { size: 56, color: B.ST.safe.fg, alpha: a, bg: B.ST.safe.bg });
		B.text(body, 300, y + 168, { kind: 'bodyReg', size: 36, color: B.C.ink, alpha: a, bg: B.ST.safe.bg });
	});
	const a3 = B.appear(t, at('Text'), 0.5);
	if (a3 > 0.02) {
		const y = 240 + (1 - a3) * 16;
		B.card(1180, y, 620, 510, { alpha: a3, fill: B.ST.warn.bg, stroke: B.ST.warn.bd });
		B.text('Code by text', 1230, y + 90, { size: 52, color: B.ST.warn.fg, alpha: a3, bg: B.ST.warn.bg });
		B.text('message', 1230, y + 150, { size: 52, color: B.ST.warn.fg, alpha: a3, bg: B.ST.warn.bg });
		B.text('Easier to get around:', 1230, y + 250, { kind: 'bodyReg', size: 36, color: B.C.ink, alpha: a3, bg: B.ST.warn.bg });
		B.text('avoid if you have a choice', 1230, y + 300, { kind: 'bodyReg', size: 36, color: B.C.ink, alpha: a3, bg: B.ST.warn.bg });
		const a4 = B.appear(t, at('beat'), 0.5);
		if (a4 > 0.02) {
			B.card(1220, y + 360, 540, 110, { alpha: a4, fill: '#FFFFFF', stroke: B.ST.warn.bd });
			B.text('Better than no MFA', 1260, y + 430, { size: 44, color: B.ST.warn.fg, alpha: a4, bg: '#FFFFFF' });
		}
	}
	B.logo();
	B.fadeIO(t, D, 0.2, false);
};
