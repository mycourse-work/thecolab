const { D, at } = await B.scene('s14');
// r4 closing card (DECISIONS-R4 T4, lesson 1 s11 drawing code): title "Do this week"; three white rows, each with the
// serif numeral badge on the left, the action in Inter bold 44 px and an EMPTY checkbox on the right. Each row
// arrives complete on its words (row 1 on "print": r4 QA, "This week:" now plays over the end of s13 and the cut sits
// in the pause after "week:" via storyboard leads.s14, so the title is alone ~0.5 s). Row 2 carries the NCSC route in the A3 wording,
// web address and number at the same size. Final pass R7: rows Y0 250, H 140, GAP 20 (row 3 ends y 710), disclaimer baseline 796.
const ACTS = [
	['print', ['Print a one-page plan with roles and phone numbers']],
	['Save', ['Save the NCSC number in your phone', 'Report online at ncsc.govt.nz/report or call 0800 114 115']],
	['Book', ['Book a 30-minute practice run']],
];
const X = 120, W = 1680, HS = [140, 140, 140], GAP = 20, Y0 = 250; // R7: rows 250-390, 410-550, 570-710 (same as all four lessons)
window.renderAt = (t) => {
	B.begin();
	B.header('Do this week', t, 4);
	let y = Y0;
	ACTS.forEach(([w, [s, sub]], i) => {
		const H = HS[i], f = B.appear(t, at(w) + (i === 1 ? 0.3 : 0), 0.5), dy = (1 - f) * 14;
		// defects r1 thin stage: row 1 alone sits centred on the stage (y 410), then moves (0.4 s) up to its R7 place as row 2 arrives on "Save"
		const yy = i ? y : y + 160 * (1 - B.ease.inOut(B.seg(t, at('Save') - 0.1, at('Save') + 0.3)));
		y += H + GAP;
		if (f <= 0.02) return;
		B.card(X, yy + dy, W, H, { alpha: f });
		B.num(i + 1, X + 76, yy + H / 2 + dy, 42, null, f);
		B.checkbox(X + W - 76, yy + H / 2 + dy, 56, f);
		if (!sub) B.text(s, X + 150, yy + H / 2 + 1 + dy, { size: 44, baseline: 'middle', color: B.C.ink, alpha: f, bg: '#FFFFFF', maxW: W - 320 });
		else {
			B.text(s, X + 150, yy + 60 + dy, { size: 44, color: B.C.ink, alpha: f, bg: '#FFFFFF', maxW: W - 320 });
			B.text(sub, X + 150, yy + 112 + dy, { kind: 'bodyReg', size: 40, color: B.C.ink, alpha: f, bg: '#FFFFFF', maxW: W - 320 });
		}
	});
	// R7 disclaimer: cap top 60 px below row 3 (710 + 60 = 770), baseline 796, Inter regular 36 px, C.ink2; on screen from frame 0
	B.text('General information, not professional security or legal advice.', X, 796, { kind: 'bodyReg', size: 36, color: B.C.ink2, tag: 'disclaimer' });
	B.logo();
};
