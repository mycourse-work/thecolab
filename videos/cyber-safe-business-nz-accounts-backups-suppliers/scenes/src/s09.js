const { D, at } = await B.scene('s09');
const products = ['Veeam', 'Veritas', 'NAKIVO', 'Acronis'];
const L = (a, b, m) => a + (b - a) * m;
window.renderAt = (t) => {
	B.begin();
	B.header('Backup software is a target too', t, 'CISA · Known Exploited Vulnerabilities catalog · as at 9 Dec 2026');
	// the four backup products are the main visual from the start ("Backup software is a target too")
	const a0 = B.appear(t, at('Backup'), 0.5);
	if (a0 > 0.02) {
		B.text('Four well-known backup products', 120, 262, { size: 40, color: B.C.ink, alpha: a0 });
		// thin-stage rule (defects r1): alone, the four products sit 2 x 2 at hero size; they move (0.4 s) into one row
		// as the CISA card arrives on "As". Chips 402 wide so the row ends at x 1800 like the card below.
		const tA = at('As'), m = B.ease.inOut(B.seg(t, tA - 0.1, tA + 0.3));
		products.forEach((p, i) => {
			const x = L(120 + (i % 2) * 860, 120 + i * 426, m), y = L(300 + Math.floor(i / 2) * 170, 286, m) + (1 - a0) * 12;
			const w = L(820, 402, m), h = L(140, 86, m), d = L(100, 64, m);
			B.card(x, y, w, h, { alpha: a0, r: h / 2 });
			B.iconDisc('server', x + h / 2, y + h / 2, d, B.BLUE, a0);
			B.text(p, x + h / 2 + d / 2 + 18, y + h / 2 + L(22, 14, m), { size: L(60, 40, m), color: B.C.ink, alpha: a0, bg: '#FFFFFF' });
		});
	}
	const a = B.appear(t, at('As') + 0.3, 0.5);
	if (a > 0.02) {
		const y = 400;
		B.card(120, y, 1680, 150, { alpha: a, fill: B.ST.info.bg, stroke: B.ST.info.bd });
		B.text("CISA's list of flaws attackers are known to exploit", 160, y + 60, { size: 40, color: B.ST.info.fg, alpha: a, bg: B.ST.info.bg, maxW: 1600 });
		B.text('CISA: US Cybersecurity and Infrastructure Security Agency', 160, y + 116, { kind: 'bodyReg', size: 40, color: B.C.ink, alpha: a, bg: B.ST.info.bg });
	}
	// one square per entry for the four products; 7 turn red as "7 linked to ransomware" is spoken
	// squares and their label "10 flaws on the list." arrive together on "10" (QA r4 m3)
	const tIn = at('10'), tRed = at('7', 1, 0.3);
	B.units(t, 120, 574, 10, 7, tIn, tRed, 56, 10);
	const aN = B.appear(t, tIn, 0.4), aR = B.appear(t, tRed, 0.4);
	const w1 = B.text('10 flaws on the list', 120, 684, { size: 44, color: B.C.ink, alpha: aN }).w;
	if (aR > 0.02) B.text('· 7 used in ransomware attacks', 120 + w1 + 20, 684, { size: 44, color: B.ST.stop.fg, alpha: aR });
	B.finish(t, D);
};
