const { D, at } = await B.scene('s05');
const img = await B.photo('printed-plan.jpg');
// r4 (B2): no empty table. The printed plan photo (a printed sheet beside the phone) is the main visual from frame 0;
// each contact arrives as a complete row on its word. The source line changes to the Privacy Commissioner's breach
// management page when the insurer is named (the other four come from the Own Your Online plan page).
const rows = [['your', 'IT provider'], ['bank,', 'Bank'], ['website', 'Website host'], ['lawyer,', 'Lawyer'], ['and', 'Insurer (if you have one)']];
window.renderAt = (t) => {
	B.begin();
	B.header('Add a printed contact list', t, 1, [
		['Own Your Online · Create an incident response plan · checked 10 Dec 2026', 0],
		['Privacy Commissioner · Breach management · checked 10 Dec 2026', at('and', 1, 0.35)], // r4 QA N4: 0.2 s earlier so it holds 2.5 s (8 words: 2.4)
	]);
	B.photoCard(img, 120, 230, 640, 470, { scale: 1.08 + 0.04 * B.seg(t, 0, D) });
	rows.forEach(([w, s], i) => {
		const a = B.appear(t, at(w), 0.45), y = 230 + i * 96 + (1 - a) * 12; // r4 QA N1: rows and photo end by y 700 (shadows clear of y 724)
		if (a < 0.02) return;
		B.card(820, y, 980, 84, { alpha: a });
		B.iconDisc('phone', 872, y + 42, 60, B.ST.info, a);
		B.text(s, 920, y + 57, { size: 44, color: B.C.ink, alpha: a, bg: '#FFFFFF' });
	});
	B.logo();
};
