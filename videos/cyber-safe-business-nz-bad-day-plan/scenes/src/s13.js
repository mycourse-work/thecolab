const { D, at } = await B.scene('s13');
const img = await B.photo('practice-run.jpg');
// r4: photo from frame 0; content ends above the source band. Debrief + update the plan are on the Own Your Online
// incident page (carried on from s12); "every six months" is on the plan page, so the line changes on "practise".
const steps = [['Afterwards,', 'Debrief', 'What went well, what to fix'], ['Update', 'Update the plan', 'Add the lessons learned'], ['practise', 'Practise it', 'A scenario every six months']];
window.renderAt = (t) => {
	B.begin();
	B.header('Learn from it, then practise', t, 3, [
		['Own Your Online · If you’ve had a security incident · checked 10 Dec 2026', 0],
		['Own Your Online · Create an incident response plan · checked 10 Dec 2026', at('and', 2, 0.15)], // r4 QA N4: on "and practise" (0.2 s earlier than "practise")
	]);
	B.photoCard(img, 1080, 230, 720, 470, { scale: 1 + 0.04 * B.seg(t, 0, D) });
	steps.forEach(([w, title, body], i) => {
		const a = B.appear(t, at(w), 0.5), y = 230 + i * 160 + (1 - a) * 14; // r4 QA N1: photo and steps end by y 700 (shadows clear of y 724)
		if (a < 0.02) return;
		B.card(120, y, 920, 146, { alpha: a });
		B.num(i + 1, 195, y + 73, 36, null, a);
		B.text(title, 270, y + 64, { size: 48, color: B.C.ink, alpha: a, bg: '#FFFFFF' });
		B.text(body, 270, y + 116, { kind: 'bodyReg', size: 38, color: B.C.ink2, alpha: a, bg: '#FFFFFF' });
	});
	B.logo();
};
