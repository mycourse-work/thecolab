// s13 closing card (lesson 1 template): "Do this week", three white rows with serif numeral badges and EMPTY checkboxes,
// each row complete on its words; disclaimer cap top 60 px under row 3 for the whole scene.
const { D, at } = await B.scene('s13');
// each row arrives on its own words (QA r4 m1): row 1 on "turn". "This week:" is heard over the end of s12 (the s13 cut
// sits in the pause after "week:", storyboard "leads"/"holds"), so the title is alone for well under 1 s.
const acts = [['turn', 'Turn on MFA for email and banking'], ['Agree', 'Agree a call-back rule for changed bank details'], ['Ask', 'Ask your IT provider when they last tested a restore']];
const X = 120, W = 1680, H = 140, Y0 = 250, GAP = 20; // R7: row 3 ends y 710
window.renderAt = (t) => {
	B.begin();
	B.header('Do this week', t);
	acts.forEach(([w, label], i) => {
		const y = Y0 + i * (H + GAP), a = B.appear(t, at(w), 0.5);
		if (a < 0.02) return;
		const dy = (1 - a) * 14;
		B.card(X, y + dy, W, H, { alpha: a, r: 22 });
		B.num(i + 1, X + 76, y + H / 2 + dy, 42, null, a);
		B.checkbox(X + W - 76, y + H / 2 + dy, 56, a);
		B.text(label, X + 150, y + H / 2 + 1 + dy, { size: 44, baseline: 'middle', color: B.C.ink, alpha: a, bg: '#FFFFFF', maxW: W - 320 });
	});
	// disclaimer: Inter regular 36 px, C.ink2, x 120, baseline 796 (cap top y 770, 60 px below row 3) per R7
	B.text('General information, not professional security or legal advice.', X, 796, { kind: 'bodyReg', size: 36, color: B.C.ink2, tag: 'disclaimer' });
	B.finish(t, D, { last: true });
};
