const { D, at } = await B.scene('s07');
const img = await B.photo('offline-backup-cabinet.jpg');
// the backup photo is the main visual from the start (no thin stage, no empty track); each step's icon, label card and
// the track segment leading to it arrive together on its words
const steps = [['Ransomware', 'Break in', 'warn', 'doorOpen'], ['delete', 'Delete backups', 'stop', 'trash'], ['then', 'Lock your files', 'warn', 'lock']];
window.renderAt = (t) => {
	B.begin();
	B.header('Attackers go after backups', t, 'Own Your Online · Ransomware protection · checked 10 Dec 2026');
	const ctx = B.getCtx();
	const y = 420;
	// photo fills the stage until step 1, then moves right as the caption and step 1 arrive (gate r5)
	const t1 = at('Ransomware'), m = B.ease.inOut(B.seg(t, t1 - 2.0, t1 + 0.2));
	B.photoCard(img, 120 + 1170 * m, 232, 1680 - 1170 * m, 456, { scale: 1 + 0.03 * B.seg(t, 0, D) });
	const p0 = B.appear(t, t1, 0.5);
	if (p0 > 0.02) B.text('How a ransomware attack unfolds', 680, 290, { size: 44, color: B.C.ink2, align: 'center', alpha: p0 });
	steps.forEach(([w, label, st, ic], i) => {
		const a = B.appear(t, at(w), 0.5), cx = 300 + i * 380, S = B.ST[st];
		if (a < 0.02) return;
		if (i > 0) { ctx.save(); ctx.globalAlpha = a; ctx.strokeStyle = B.C.lineStrong; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(cx - 380 + 60, y); ctx.lineTo(cx - 60, y); ctx.stroke(); ctx.restore(); }
		B.iconDisc(ic, cx, y, 120, S, a);
		B.card(cx - 175, y + 96 + (1 - a) * 14, 350, 150, { alpha: a, fill: S.bg, stroke: S.bd });
		B.text(label, cx, y + 186 + (1 - a) * 14, { size: 42, color: S.fg, align: 'center', alpha: a, bg: S.bg });
	});
	B.finish(t, D, { inD: 0.8, outD: 0.3 }); // large photo at the start: longer fade in (cutcheck)
};
