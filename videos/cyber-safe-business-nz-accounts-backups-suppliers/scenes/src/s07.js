const { D, at } = await B.scene('s07');
const steps = [['Ransomware', 'Get in', null], ['delete', 'Delete backups', 'stop'], ['lock', 'Lock your files', null]];
window.renderAt = (t) => {
	B.begin();
	B.header('Attackers go after backups', t, 2, 'Source: Own Your Online, ransomware guide, checked 10 Dec 2026');
	const ctx = B.getCtx();
	const y = 470;
	const p = B.ease.inOut(B.seg(t, at('Ransomware'), at('lock') + 0.6));
	ctx.save(); ctx.strokeStyle = B.C.lineStrong; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(380, y); ctx.lineTo(380 + 1160 * p, y); ctx.stroke(); ctx.restore();
	steps.forEach(([w, label, st], i) => {
		const a = B.appear(t, at(w), 0.5), cx = 380 + i * 580;
		if (a < 0.02) return;
		const S = st ? B.ST[st] : null;
		B.num(i + 1, cx, y, 56, S ? S.solid : B.C.accent, a);
		const fill = S ? S.bg : '#FFFFFF';
		B.card(cx - 260, y + 100, 520, 150, { alpha: a, fill, stroke: S ? S.bd : B.C.line });
		B.text(label, cx, y + 192, { size: 50, color: S ? S.fg : B.C.ink, align: 'center', alpha: a, bg: fill });
	});
	const a0 = B.appear(t, 0, 0.5) * (1 - B.ease.out(B.seg(t, at('Ransomware') - 0.4, at('Ransomware'))));
	if (a0 > 0.02) B.text('Chapter 2: Backups', 960, 380, { kind: 'display', size: 96, color: B.C.ink, align: 'center', alpha: a0 });
	B.logo();
};
