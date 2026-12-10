const { D, at } = await B.scene('s11');
const img = await B.photo('phone-approval.jpg');
// suppliers diagram from the start (your IT provider -> remote-support tool -> your systems); no backup content carried over
const nodes = [['headset', 'Your IT provider', 'suppliers.'], ['link', 'Remote-support tool', 'Remote-support'], ['laptop', 'Your systems', 'systems']];
const L = (a, b, m) => a + (b - a) * m;
const products = 'ScreenConnect, SimpleHelp, BeyondTrust, N-central, Kaseya VSA, TeamViewer';
window.renderAt = (t) => {
	B.begin();
	B.header('Last, suppliers', t, 'CISA · Known Exploited Vulnerabilities catalog · as at 9 Dec 2026');
	const a0 = B.appear(t, at('Last,'), 0.5), ctx = B.getCtx(), y = 290;
	// business photo (your systems) on the right from the start, so the stage is never thin before "suppliers"
	// thin-stage rule (defects r1): until "Remote-support" node 1 is centred-left at hero size and the photo is tall;
	// both move (0.4 s) to the diagram layout as node 2 arrives on its word
	const tR = at('Remote-support'), m = B.ease.inOut(B.seg(t, tR - 0.1, tR + 0.3));
	B.photoCard(img, L(1100, 1290, m), 232, L(700, 510, m), L(456, 228, m), { scale: 1 + 0.03 * B.seg(t, 0, D), focusY: 0 });
	// each node arrives with its label (no unlabelled icons, designer r2 -09/-15 rule): the IT provider on "suppliers", the tool and your systems on their words; the dashed link to a node draws in with that node
	nodes.forEach(([ic, label, w], i) => {
		const cx = 300 + i * 400, al = i === 0 ? a0 : B.appear(t, at(w) + 0.3, 0.5); // node 1 on "Last," (gate r5), the others on their words
		if (al < 0.02) return;
		if (i > 0) {
			ctx.save(); ctx.globalAlpha = al; ctx.strokeStyle = B.C.lineStrong; ctx.lineWidth = 6; ctx.setLineDash([14, 12]);
			ctx.beginPath(); ctx.moveTo(cx - 400 + 64, y); ctx.lineTo(cx - 64, y); ctx.stroke(); ctx.restore();
		}
		const k = i === 0 ? L(1.6, 1, m) : 1, nx = i === 0 ? L(600, cx, m) : cx, ny = i === 0 ? L(400, y, m) : y;
		B.iconDisc(ic, nx, ny, 116 * k, B.BLUE, al);
		B.text(label, nx, ny + 106 * k, { size: 40 * k, color: B.C.ink, align: 'center', alpha: al });
	});
	// one square per entry for the six products; 9 turn red as "9 linked to ransomware" is spoken
	const tIn = at('21'), tRed = at('9', 1, 0.3);
	const aL = B.appear(t, at('The'), 0.5);
	if (aL > 0.02) {
		B.text('Six widely used remote-support products', 120, 494, { size: 40, color: B.C.ink, alpha: aL });
		B.text(products, 120, 544, { kind: 'bodyReg', size: 40, color: B.C.ink2, alpha: aL, maxW: 1680 });
	}
	B.units(t, 120, 580, 21, 9, tIn, tRed, 56, 10);
	const aN = B.appear(t, tIn + 0.2, 0.4), aR = B.appear(t, tRed, 0.4);
	const w1 = B.text('21 flaws on the list', 120, 684, { size: 44, color: B.C.ink, alpha: aN }).w;
	if (aR > 0.02) B.text('· 9 used in ransomware attacks', 120 + w1 + 20, 684, { size: 44, color: B.ST.stop.fg, alpha: aR });
	B.finish(t, D, { inD: 0.3 }); // photo from the start: longer fade in
};
