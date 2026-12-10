const { D, at } = await B.scene('s04');
// r4 (B2): no empty containers. Final pass: the four role cards (icon + label) arrive complete on "who" (main visual
// within 1 s); the lead card arrives on "One".
// The lead card grows to take its second line on "ideally" (never a card with an empty body).
const L = (a, b, m) => a + (b - a) * m;
const roles = [['investigate,', 'Investigate'], ['update', 'Update staff'], ['talk', 'Talk to customers'], ['and', 'Keep business running', 2]];
window.renderAt = (t) => {
	B.begin();
	B.header('Name who does what', t, 1, 'Own Your Online · Incident response plan · checked 10 Dec 2026');
	// lead card: on "One"; grows from 150 to 214 px tall on "ideally"
	const al = B.appear(t, at('One') + 0.3, 0.5), a2 = B.appear(t, at('ideally'), 0.5);
	if (al > 0.02) {
		const y = 230 + (1 - al) * 14, h = 150 + 64 * B.ease.inOut(B.seg(t, at('ideally'), at('ideally') + 0.4));
		B.card(120, y, 1680, h, { alpha: al, fill: B.ST.info.bg, stroke: B.ST.info.bd });
		B.text('LEAD', 270, y + 54, { size: 40, color: B.C.accent, alpha: al, bg: B.ST.info.bg });
		B.text('Leads and makes the decisions', 270, y + 118, { kind: 'display', size: 58, color: B.C.ink, alpha: al, bg: B.ST.info.bg });
		if (a2 > 0.02) B.text('Ideally not the hands-on technical person', 270, y + 184, { kind: 'bodyReg', size: 40, color: B.C.ink, alpha: a2, bg: B.ST.info.bg });
	}
	const RY = L(346, 462, B.ease.inOut(B.seg(t, at('One') - 0.1, at('One') + 0.3))); // defects r1: centred on the stage while alone (no empty slot above), down to 462 as the lead card arrives on "One"; // r4 QA N1: role cards end at y 700 so their shadows are clear of the source band (y 724)
	// final pass (R4/R3): the four role cards arrive complete (icon + label) together on "who", not as bare person icons;
	// the label sits 12 px further below the icon than before
	const ar = B.appear(t, at('who') - 0.3, 0.5);
	if (ar > 0.02) roles.forEach(([, s], i) => {
		const x = 120 + i * 425, y = RY + (1 - ar) * 14;
		B.card(x, y, 400, 238, { alpha: ar });
		B.iconDisc('person', x + 76, y + 70, 84, B.ST.info, ar);
		const L = B.wrap(s, 'body', 44, 330);
		L.forEach((ln, k) => B.text(ln, x + 36, y + 162 + k * 54, { size: 44, color: B.C.ink, alpha: ar, bg: '#FFFFFF' }));
	});
	// the lead's person icon arrives with the lead card on "One"
	if (al > 0.02) B.iconDisc('person', 195, 230 + (1 - al) * 14 + 75, 84, B.ST.info, al);
	B.logo();
};
