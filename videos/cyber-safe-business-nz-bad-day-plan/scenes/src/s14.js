const { D, at } = await B.scene('s14');
// r3: card 1 on "This" (same sentence, no title-only opening); numbered markers (no ticks);
// disclaimer is on screen only (no longer spoken, DECISIONS item 7)
const acts = [['This', ['Print a one-page plan with roles and phone numbers']], ['Save', ['Save the NCSC number: 0800 114 115', 'or report online any time: ncsc.govt.nz/report']], ['Book', ['Book a 30-minute practice run']]];
window.renderAt = (t) => {
	B.begin();
	B.header('Three things to do', t, 4, 'Source: NCSC (report page, CERT NZ notice)');
	let y0 = 235;
	acts.forEach(([w, [s, sub]], i) => {
		const a = B.appear(t, at(w), 0.5), h = sub ? 180 : 138, y = y0 + (1 - a) * 14;
		y0 += h + 16;
		if (a < 0.02) return;
		B.card(120, y, 1680, h, { alpha: a, fill: B.ST.safe.bg, stroke: B.ST.safe.bd });
		B.num(i + 1, 200, y + 69, 38, B.ST.safe.solid, a);
		B.text(s, 280, y + 86, { size: 50, color: B.ST.safe.fg, alpha: a, bg: B.ST.safe.bg });
		if (sub) B.text(sub, 280, y + 146, { kind: 'bodyReg', size: 38, color: B.C.ink, alpha: a, bg: B.ST.safe.bg });
	});
	const a4 = B.appear(t, at('Save'), 0.5);
	B.text('General information, not professional security or legal advice.', 120, 782, { kind: 'bodyReg', size: 36, color: B.C.ink2, alpha: a4 });
	B.logo();
};
