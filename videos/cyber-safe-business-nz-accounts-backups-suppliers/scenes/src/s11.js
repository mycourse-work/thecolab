const { D, at } = await B.scene('s11');
// suppliers diagram from the start (your IT provider -> remote-support tool -> your systems); no backup content carried over
const nodes = [['person', 'Your IT provider', 'suppliers.'], ['headset', 'Remote-support tool', 'Remote-support'], ['laptop', 'Your systems', 'systems']];
const products = 'ScreenConnect, SimpleHelp, BeyondTrust, N-central, Kaseya VSA, TeamViewer';
window.renderAt = (t) => {
	B.begin();
	B.header('Last, suppliers', t, 'CISA · Known Exploited Vulnerabilities catalog · as at 9 Dec 2026');
	const a0 = B.appear(t, at('Last,'), 0.5), ctx = B.getCtx(), y = 290;
	if (a0 > 0.02) {
		ctx.save(); ctx.globalAlpha = a0; ctx.strokeStyle = B.C.lineStrong; ctx.lineWidth = 6; ctx.setLineDash([14, 12]);
		ctx.beginPath(); ctx.moveTo(400, y); ctx.lineTo(1520, y); ctx.stroke(); ctx.restore();
		nodes.forEach(([ic, label, w], i) => {
			const cx = 400 + i * 560;
			B.iconDisc(ic, cx, y, 116, B.BLUE, a0);
			const al = B.appear(t, at(w), 0.5);
			if (al > 0.02) B.text(label, cx, y + 106, { size: 40, color: B.C.ink, align: 'center', alpha: al });
		});
	}
	// one square per entry for the six products; 9 turn red as "9 linked to ransomware" is spoken
	const tIn = at('21'), tRed = at('9', 1, 0.3);
	const aL = B.appear(t, at('The'), 0.5);
	if (aL > 0.02) {
		B.text('Six widely used remote-support products', 120, 494, { size: 40, color: B.C.ink, alpha: aL });
		B.text(products, 120, 540, { kind: 'bodyReg', size: 36, color: B.C.ink2, alpha: aL });
	}
	B.units(t, 120, 574, 21, 9, tIn, tRed, 56, 10);
	const aN = B.appear(t, tIn + 0.2, 0.4), aR = B.appear(t, tRed, 0.4);
	const w1 = B.text('21 flaws on the list.', 120, 684, { size: 44, color: B.C.ink, alpha: aN }).w;
	if (aR > 0.02) B.text('9 used in ransomware attacks.', 120 + w1 + 16, 684, { size: 44, color: B.ST.stop.fg, alpha: aR });
	B.finish(t, D);
};
