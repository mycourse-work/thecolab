const { D, at } = await B.scene('s14');
// r4 closing card (DECISIONS-R4 T4, lesson 1 s11 drawing code): title "Do this week"; three white rows, each with the
// serif numeral badge on the left, the action in Inter bold 44 px and an EMPTY checkbox on the right. Each row
// arrives complete on its words (row 1 on "print": r4 QA, "This week:" now plays over the end of s13 and the cut sits
// in the pause after "week:" via storyboard leads.s14, so the title is alone ~0.5 s). Row 2 carries the NCSC route in the A3 wording,
// web address and number at the same size. Disclaimer 32 px below row 3 (row 3 ends at y 736, as lesson 1).
const ACTS = [
	['print', ['Print a one-page plan with roles and phone numbers']],
	['Save', ['Save the NCSC number in your phone', 'Report online at ncsc.govt.nz/report or call 0800 114 115']],
	['Book', ['Book a 30-minute practice run']],
];
const X = 120, W = 1680, HS = [140, 196, 140], GAP = 20, Y0 = 736 - (140 + 196 + 140 + 2 * 20);
window.renderAt = (t) => {
	B.begin();
	B.header('Do this week', t, 4);
	let y = Y0;
	ACTS.forEach(([w, [s, sub]], i) => {
		const H = HS[i], f = B.appear(t, at(w), 0.5), dy = (1 - f) * 14, yy = y;
		y += H + GAP;
		if (f <= 0.02) return;
		B.card(X, yy + dy, W, H, { alpha: f });
		B.num(i + 1, X + 76, yy + H / 2 + dy, 42, null, f);
		B.checkbox(X + W - 76, yy + H / 2 + dy, 56, f);
		if (!sub) B.text(s, X + 150, yy + H / 2 + 1 + dy, { size: 44, baseline: 'middle', color: B.C.ink, alpha: f, bg: '#FFFFFF', maxW: W - 320 });
		else {
			B.text(s, X + 150, yy + 82 + dy, { size: 44, color: B.C.ink, alpha: f, bg: '#FFFFFF', maxW: W - 320 });
			B.text(sub, X + 150, yy + 148 + dy, { kind: 'bodyReg', size: 40, color: B.C.ink, alpha: f, bg: '#FFFFFF', maxW: W - 320 });
		}
	});
	// disclaimer: cap top 32 px below row 3 (736 + 32 = 768), Inter regular 36 px, C.ink2; on screen from frame 0
	B.text('General information, not professional security or legal advice.', X, 794, { kind: 'bodyReg', size: 36, color: B.C.ink2, tag: 'disclaimer' });
	B.logo();
};
