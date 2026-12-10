const { D, at } = await B.scene('s12');
// r4 (B3): step 1 on "Then" (same sentence) so the scene never sits on its title; each step arrives complete.
// Three facts from three pages: the source line changes with each (step 3's page carries on into s13).
const L = (a, b, m) => a + (b - a) * m;
const steps = [['Then', 'Restore from tested backups', 'server'], ['change', 'Change passwords', 'key'], ['and', 'Watch closely in case it comes back', 'bell']];
window.renderAt = (t) => {
	B.begin();
	B.header('Recover: get back up and running', t, 3, 'NCSC · Ransomware and incident guides · checked 10 Dec 2026');
	steps.forEach(([w, s, ic], i) => {
		const a = B.appear(t, at(w) + (i === 1 ? 0.3 : 0), 0.5);
		if (a < 0.02) return;
		// defects r1 thin stage: step 1 alone is centred on the stage at hero size (x 1.25), then moves (0.4 s) to the top
		// as step 2 arrives on "change"
		const m = i ? 1 : B.ease.inOut(B.seg(t, at('change') - 0.1, at('change') + 0.3)), k = L(1.25, 1, m);
		const cy = L(465, 240 + i * 160 + 68, m) + (1 - a) * 14, h = 136 * k;
		B.card(120, cy - h / 2, 1680, h, { alpha: a, fill: B.ST.info.bg, stroke: B.ST.info.bd });
		B.num(i + 1, 120 + 80 * k, cy, 36 * k, null, a);
		B.text(s, 120 + 170 * k, cy + 18 * k, { size: 52 * k, color: B.ST.info.fg, alpha: a, bg: B.ST.info.bg });
		B.iconDisc(ic, 1800 - 80 * k, cy, 88 * k, { bg: '#FFFFFF', bd: B.ST.info.bd, solid: B.ST.info.solid }, a);
	});
	B.logo();
};
