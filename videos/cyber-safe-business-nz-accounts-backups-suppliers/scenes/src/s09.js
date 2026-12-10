import { unitRow } from './unitbars.js';
const { D, at } = await B.scene('s09');
window.renderAt = (t) => {
	B.begin();
	B.header('Backup software is a target too', t, 2, 'Source: CISA KEV catalog v2026.12.09, as at 9 Dec 2026');
	const a = B.appear(t, at('As'), 0.5);
	if (a > 0.02) {
		B.card(120, 230, 1680, 200, { alpha: a, fill: B.ST.info.bg, stroke: B.ST.info.bd });
		B.text("CISA's list of flaws attackers are known to exploit", 170, 292, { size: 44, color: B.ST.info.fg, alpha: a, bg: B.ST.info.bg });
		B.text('As at 9 December 2026', 170, 348, { size: 36, color: B.C.ink, alpha: a, bg: B.ST.info.bg });
		B.text('CISA: US Cybersecurity and Infrastructure Security Agency', 170, 400, { kind: 'bodyReg', size: 36, color: B.C.ink, alpha: a, bg: B.ST.info.bg });
	}
	// the products label shows from the start ("Backup software is a target too"); squares fill as the count is spoken
	unitRow(B, t, 120, 500, 10, 7, at('held'), at('7', 1, 0.3), 'Four well-known backup products', 'Veeam, Veritas, NAKIVO, Acronis: entries in the list', { u: 74, g: 10, top: 76, labelIn: 0.35 });
	B.logo();
	B.fadeIO(t, D, 0.2, false);
};
