const { D, at } = await B.scene('s13');
const img = await B.photo('practice-run.jpg');
const steps = [['debrief:', 'Debrief', 'What went well, what to fix'], ['Update', 'Update the plan', 'Add the lessons learned'], ['practise', 'Practise it', 'A scenario every six months']];
window.renderAt = (t) => {
	B.begin();
	B.header('Learn from it, then practise', t, 3, 'Source: Own Your Online, Create an incident response plan, checked 10 Dec 2026');
	B.photoCard(img, 1080, 230, 720, 560, { scale: 1 + 0.04 * B.seg(t, 0, D) });
	steps.forEach(([w, title, body], i) => {
		const a = B.appear(t, at(w), 0.5), y = 230 + i * 190 + (1 - a) * 14;
		if (a < 0.02) return;
		B.card(120, y, 920, 170, { alpha: a });
		B.num(i + 1, 195, y + 85, 36, B.C.accent, a);
		B.text(title, 270, y + 75, { size: 50, color: B.C.ink, alpha: a, bg: '#FFFFFF' });
		B.text(body, 270, y + 130, { kind: 'bodyReg', size: 38, color: B.C.ink2, alpha: a, bg: '#FFFFFF' });
	});
	B.logo();
};
