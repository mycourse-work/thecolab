import { unitRow } from './unitbars.js';
const { D, at } = await B.scene('s11');
window.renderAt = (t) => {
	B.begin();
	B.header('Last, suppliers', t, 3, 'Source: CISA KEV catalog v2026.12.09, as at 9 Dec 2026');
	const a = B.appear(t, at('Remote-support'), 0.5);
	if (a > 0.02) {
		B.card(120, 230, 1680, 130, { alpha: a, fill: B.ST.info.bg, stroke: B.ST.info.bd });
		B.text('Remote-support tools', 170, 290, { size: 44, color: B.ST.info.fg, alpha: a, bg: B.ST.info.bg });
		B.text('let your IT provider work on your systems from afar', 170, 336, { kind: 'bodyReg', size: 36, color: B.C.ink, alpha: a, bg: B.ST.info.bg });
	}
	// the backup row from the last scene stays visible (dimmed) from the start, for comparison
	unitRow(B, t, 120, 420, 10, 7, 0.2, 0.2, 'Four backup products: 7 of 10 linked to ransomware', '', { u: 40, g: 6, top: 24, labelSize: 36, numSize: 44, noRedLabel: true, dim: 0.75 });
	if (t > at('21') - 0.1) unitRow(B, t, 120, 560, 21, 9, at('21'), at('9', 1, 0.3), 'Six widely used remote-support products', 'ScreenConnect, SimpleHelp, BeyondTrust, N-central, Kaseya VSA, TeamViewer', { u: 58, g: 8, subSize: 36 });
	B.logo();
	B.fadeIO(t, D, 0.2, false);
};
