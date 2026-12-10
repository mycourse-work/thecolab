const { D, at } = await B.scene('s13');
const acts = [['turn', 'Turn on MFA for email and banking'], ['Agree', 'Agree a call-back rule for changed bank details'], ['Ask', 'Ask your IT provider when they last tested a restore']];
window.renderAt = (t) => {
	B.begin();
	B.header('Three things to do', t, 4);
	acts.forEach(([w, s], i) => {
		// three numbered action frames from the start; each action fills in as it is spoken
		const f = B.appear(t, 0.3 + i * 0.15, 0.5), y = 235 + i * 158;
		if (f < 0.02) return;
		const a = B.appear(t, at(w), 0.5);
		B.card(120, y, 1680, 138, { alpha: f, fill: a > 0.02 ? B.ST.safe.bg : '#FFFFFF', stroke: B.ST.safe.bd });
		B.num(i + 1, 200, y + 69, 38, B.ST.safe.solid, f);
		if (a < 0.02) return;
		B.text(s, 280, y + 86, { size: 50, color: B.ST.safe.fg, alpha: a, bg: B.ST.safe.bg });
	});
	const a4 = B.appear(t, at('restore.'), 0.5); // shown, not spoken
	B.text('General information, not professional security advice.', 120, 744, { kind: 'bodyReg', size: 36, color: B.SOURCE_INK, alpha: a4 });
	B.logo();
	B.fadeIO(t, D, 0.2, false);
};
