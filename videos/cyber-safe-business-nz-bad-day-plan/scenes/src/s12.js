const { D, at } = await B.scene('s12');
// r4 (B3): step 1 on "Then" (same sentence) so the scene never sits on its title; each step arrives complete.
// Three facts from three pages: the source line changes with each (step 3's page carries on into s13).
const steps = [['Then', 'Restore from tested backups', 'server'], ['change', 'Change passwords', 'key'], ['and', 'Watch closely in case it comes back', 'bell']];
window.renderAt = (t) => {
	B.begin();
	B.header('Recover: get back up and running', t, 3, [
		['Own Your Online · Protect against ransomware · checked 10 Dec 2026', 0],
		['NCSC · Report a cyber security issue · checked 10 Dec 2026', at('change')],
		['Own Your Online · If you’ve had a security incident · checked 10 Dec 2026', at('in')],
	]);
	steps.forEach(([w, s, ic], i) => {
		const a = B.appear(t, at(w), 0.5), y = 240 + i * 160 + (1 - a) * 14;
		if (a < 0.02) return;
		B.card(120, y, 1680, 136, { alpha: a, fill: B.ST.info.bg, stroke: B.ST.info.bd });
		B.num(i + 1, 200, y + 68, 36, null, a);
		B.text(s, 290, y + 86, { size: 52, color: B.ST.info.fg, alpha: a, bg: B.ST.info.bg });
		B.iconDisc(ic, 1720, y + 68, 88, { bg: '#FFFFFF', bd: B.ST.info.bd, solid: B.ST.info.solid }, a);
	});
	B.logo();
};
