const { D, at } = await B.scene('s10');
const L = (a, b, m) => a + (b - a) * m;
window.renderAt = (t) => {
	B.begin();
	B.header('A backup only counts if it restores', t, 'NCSC · Implement and test backups · checked 10 Dec 2026');
	// main visual from the start: backup copy -> restore -> your files back
	const a0 = B.appear(t, at('A'), 0.5);
	if (a0 > 0.02) {
		// thin-stage rule (defects r1): alone, the strip is centred on the stage at hero size; it moves (0.4 s) to the
		// top as check 1 arrives on "Restore"
		const tR = at('Restore'), m = B.ease.inOut(B.seg(t, tR - 0.1, tR + 0.3));
		const ch = L(220, 130, m), cy = L(466, 297, m) + (1 - a0) * 12, ctx = B.getCtx();
		B.card(120, cy - ch / 2, 1680, ch, { alpha: a0, fill: B.ST.info.bg, stroke: B.ST.info.bd });
		const k = L(1.12, 1, m), y = 232; // content drawn at its final coordinates, scaled about its centre (897, y + 65)
		ctx.save(); ctx.translate(L(960, 897, m), cy); ctx.scale(k, k); ctx.translate(-897, -(y + 65));
		B.iconDisc('server', 220, y + 65, 90, B.BLUE, a0);
		B.text('Backup copy', 290, y + 80, { size: 44, color: B.ST.info.fg, alpha: a0, bg: B.ST.info.bg });
		ctx.save(); ctx.globalAlpha = a0; ctx.strokeStyle = B.C.accent; ctx.lineWidth = 6; ctx.lineCap = 'round';
		ctx.beginPath(); ctx.moveTo(700, y + 65); ctx.lineTo(1100, y + 65); ctx.moveTo(1080, y + 50); ctx.lineTo(1100, y + 65); ctx.lineTo(1080, y + 80); ctx.stroke(); ctx.restore();
		B.text('restore', 900, y + 46, { kind: 'bodyReg', size: 40, color: B.C.ink, align: 'center', alpha: a0, bg: B.ST.info.bg });
		B.iconDisc('folder', 1220, y + 65, 90, B.BLUE, a0);
		B.text('Your files back', 1290, y + 80, { size: 44, color: B.ST.info.fg, alpha: a0, bg: B.ST.info.bg });
		ctx.restore();
	}
	const rows = [['Restore', 'often,', 'Check 1: restore a single file', 'Often'], ['and', 'system', 'Check 2: restore a full system', 'Every couple of months']];
	rows.forEach(([w, wp, title, when], i) => {
		// each check arrives complete as it is spoken; its "how often" pill follows on its words
		const a = B.appear(t, at(w) + (i ? 0 : 0.3), 0.5), y = 392 + i * 160 + (1 - a) * 12;
		if (a < 0.02) return;
		B.card(120, y, 1680, 140, { alpha: a });
		B.text(title, 170, y + 90, { kind: 'display', size: 56, color: B.C.ink, alpha: a, bg: '#FFFFFF' });
		const aw = B.appear(t, at(wp), 0.45);
		if (aw > 0.02) {
			B.card(1200, y + 22, 560, 96, { alpha: aw, fill: B.ST.info.bg, stroke: B.ST.info.bd, r: 48, shadow: false });
			B.text(when, 1480, y + 85, { size: 42, color: B.ST.info.fg, align: 'center', alpha: aw, bg: B.ST.info.bg });
		}
	});
	B.finish(t, D);
};
