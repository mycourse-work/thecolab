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
	// photo fills the stage until step 1, then dissolves (0.6 s) to its small place on the right as the heading and step 1
	// arrive on "Ransomware" (gate r6: no empty left; a 1170 px move trips the cut check even at 1.2 s, a dissolve does not)
	const t1 = at('Ransomware'), m = B.ease.inOut(B.seg(t, t1 - 0.45, t1 + 0.15)), ps = { scale: 1 + 0.03 * B.seg(t, 0, D), focusY: 0.03 }; // eyes near the upper third, not cut (defects r1)
	if (m < 0.999) B.photoCard(img, 120, 232, 1680, 456, { ...ps, alpha: 1 - m });
	if (m > 0.001) B.photoCard(img, 1290, 232, 510, 456, { ...ps, alpha: m });
	const p0 = B.appear(t, t1 + 0.1, 0.5);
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
