const { D, at } = await B.scene('s07');
// the attack path with its three step icons is the scene's diagram from the start; each step's label card arrives on its words
const steps = [['Ransomware', 'Break in', 'warn', 'key'], ['delete', 'Delete backups', 'stop', 'trash'], ['then', 'Lock your files', 'warn', 'lock']];
window.renderAt = (t) => {
	B.begin();
	B.header('Attackers go after backups', t, 'Own Your Online · Protect against ransomware · checked 10 Dec 2026');
	const ctx = B.getCtx();
	const y = 420;
	const p0 = B.appear(t, 0.25, 0.5);
	if (p0 > 0.02) {
		B.text('How a ransomware attack ends', 960, 290, { size: 44, color: B.C.ink2, align: 'center', alpha: p0 });
		ctx.save(); ctx.globalAlpha = p0; ctx.strokeStyle = B.C.lineStrong; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(380, y); ctx.lineTo(1540, y); ctx.stroke(); ctx.restore();
	}
	steps.forEach(([w, label, st, ic], i) => {
		const a = B.appear(t, at(w), 0.5), cx = 380 + i * 580, S = B.ST[st];
		if (p0 > 0.02) B.iconDisc(ic, cx, y, 120, a > 0.5 ? S : { bg: '#FFFFFF', bd: B.C.lineStrong, solid: B.C.ink2 }, p0);
		if (a < 0.02) return;
		B.card(cx - 260, y + 96 + (1 - a) * 14, 520, 150, { alpha: a, fill: S.bg, stroke: S.bd });
		B.text(label, cx, y + 188 + (1 - a) * 14, { size: 50, color: S.fg, align: 'center', alpha: a, bg: S.bg });
	});
	B.finish(t, D);
};
