const { D, at } = await B.scene('s13');
const acts = [['turn', 'Turn on MFA for email and banking'], ['Agree', 'Agree a call-back rule for changed bank details'], ['Ask', 'Ask your IT provider when they last tested a restore']];
window.renderAt = (t) => {
	B.begin();
	B.header('Three things to do', t, 4);
	acts.forEach(([w, s], i) => {
		const a = B.appear(t, at(w), 0.5), y = 235 + i * 158 + (1 - a) * 14;
		if (a < 0.02) return;
		B.card(120, y, 1680, 138, { alpha: a, fill: B.ST.safe.bg, stroke: B.ST.safe.bd });
		B.num(i + 1, 200, y + 69, 38, B.ST.safe.solid, a);
		B.text(s, 280, y + 86, { size: 50, color: B.ST.safe.fg, alpha: a, bg: B.ST.safe.bg });
	});
	const a4 = B.appear(t, at('General'), 0.5);
	B.text('General information, not professional security advice.', 120, 744, { kind: 'bodyReg', size: 36, color: B.C.ink2, alpha: a4 });
	B.logo();
};
