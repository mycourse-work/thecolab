const { D, at } = await B.scene('s09');
const products = ['Veeam', 'Veritas', 'NAKIVO', 'Acronis'];
window.renderAt = (t) => {
	B.begin();
	B.header('Backup software is a target too', t, 'CISA · Known Exploited Vulnerabilities catalog · as at 9 Dec 2026');
	// the four backup products are the main visual from the start ("Backup software is a target too")
	const a0 = B.appear(t, at('Backup'), 0.5);
	if (a0 > 0.02) {
		B.text('Four well-known backup products', 120, 262, { size: 40, color: B.C.ink, alpha: a0 });
		products.forEach((p, i) => {
			const x = 120 + i * 420, y = 286 + (1 - a0) * 12;
			B.card(x, y, 396, 86, { alpha: a0, r: 43 });
			B.iconDisc('server', x + 44, y + 43, 64, B.BLUE, a0);
			B.text(p, x + 92, y + 57, { size: 40, color: B.C.ink, alpha: a0, bg: '#FFFFFF' });
		});
	}
	const a = B.appear(t, at('As'), 0.5);
	if (a > 0.02) {
		const y = 400;
		B.card(120, y, 1680, 150, { alpha: a, fill: B.ST.info.bg, stroke: B.ST.info.bd });
		B.text("CISA's list of flaws attackers are known to exploit, as at 9 December 2026", 160, y + 60, { size: 40, color: B.ST.info.fg, alpha: a, bg: B.ST.info.bg, maxW: 1600 });
		B.text('CISA: US Cybersecurity and Infrastructure Security Agency', 160, y + 116, { kind: 'bodyReg', size: 40, color: B.C.ink, alpha: a, bg: B.ST.info.bg });
	}
	// one square per entry for the four products; 7 turn red as "7 linked to ransomware" is spoken
	// squares and their label "10 flaws on the list." arrive together on "10" (QA r4 m3)
	const tIn = at('10'), tRed = at('7', 1, 0.3);
	B.units(t, 120, 574, 10, 7, tIn, tRed, 56, 10);
	const aN = B.appear(t, tIn, 0.4), aR = B.appear(t, tRed, 0.4);
	const w1 = B.text('10 flaws on the list.', 120, 684, { size: 44, color: B.C.ink, alpha: aN }).w;
	if (aR > 0.02) B.text('7 used in ransomware attacks.', 120 + w1 + 16, 684, { size: 44, color: B.ST.stop.fg, alpha: aR });
	B.finish(t, D);
};
