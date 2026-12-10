const { D, at } = await B.scene('s04');
// r4 (B2): no empty containers. On "who" a team of five people (icon discs, no boxes) is the main visual. Each person
// moves into their card as the card arrives complete on its words: the lead on "One", the four roles on their verbs.
// The lead card grows to take its second line on "ideally" (never a card with an empty body).
const roles = [['investigate,', 'Investigate'], ['update', 'Update staff'], ['talk', 'Talk to customers'], ['and', 'Keep business running', 2]];
const lerp = (a, b, p) => a + (b - a) * p;
window.renderAt = (t) => {
	B.begin();
	B.header('Name who does what', t, 1, 'Own Your Online · Create an incident response plan · checked 10 Dec 2026');
	const team = B.appear(t, at('who'), 0.5);
	// lead card: on "One"; grows from 150 to 214 px tall on "ideally"
	const al = B.appear(t, at('One'), 0.5), a2 = B.appear(t, at('ideally'), 0.5);
	if (al > 0.02) {
		const y = 230 + (1 - al) * 14, h = 150 + 64 * B.ease.inOut(B.seg(t, at('ideally'), at('ideally') + 0.4));
		B.card(120, y, 1680, h, { alpha: al, fill: B.ST.info.bg, stroke: B.ST.info.bd });
		B.text('LEAD', 270, y + 56, { size: 30, color: B.C.accent, alpha: al, bg: B.ST.info.bg });
		B.text('Leads and makes the decisions', 270, y + 118, { kind: 'display', size: 58, color: B.C.ink, alpha: al, bg: B.ST.info.bg });
		if (a2 > 0.02) B.text('Ideally not the hands-on technical person', 270, y + 184, { kind: 'bodyReg', size: 40, color: B.C.ink, alpha: a2, bg: B.ST.info.bg });
	}
	const RY = 462; // r4 QA N1: role cards end at y 700 so their shadows are clear of the source band (y 724)
	roles.forEach(([w, s, n], i) => {
		const ar = B.appear(t, at(w, n || 1), 0.45), x = 120 + i * 425, y = RY + (1 - ar) * 14;
		if (ar < 0.02) return;
		B.card(x, y, 400, 238, { alpha: ar });
		const L = B.wrap(s, 'body', 44, 330);
		L.forEach((ln, k) => B.text(ln, x + 36, y + 150 + k * 54, { size: 44, color: B.C.ink, alpha: ar, bg: '#FFFFFF' }));
	});
	// the five people: a row of discs (y 560) that re-centres in the columns still free as each person moves into
	// their card; drawn last so they sit on their cards
	const mv = (w, n) => B.ease.inOut(B.seg(t, at(w, n || 1), at(w, n || 1) + 0.6));
	const p0 = mv('One'), P = roles.map(([w, , n]) => mv(w, n)), F = P.reduce((a, b) => a + b, 0);
	const sy = (1 - team) * 14;
	if (team > 0.02) {
		B.iconDisc('person', lerp(960 - 340, 195, p0), lerp(560, 305, p0) + sy, lerp(140, 84, p0), B.ST.info, team);
		P.forEach((p, j) => {
			const gx = 960 + F * 212.5 + (j - F - (3 - F) / 2) * 170 + 85 * (1 - p0);
			B.iconDisc('person', lerp(gx, 120 + j * 425 + 76, p), lerp(560, RY + 70, p) + sy, lerp(140, 84, p), B.ST.info, team);
		});
	}
	B.logo();
};
