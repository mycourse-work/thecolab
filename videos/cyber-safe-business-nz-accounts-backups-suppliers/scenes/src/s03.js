const { D, at } = await B.scene('s03');
const items = [['first', 'Email'], ['finance', 'Finance systems'], ['remote', 'Remote access'], ['cloud', 'Cloud services'], ['social', 'Social media'], ['media', 'Admin accounts']];
window.renderAt = (t) => {
	B.begin();
	B.header('Turn MFA on first for', t, 1, 'Source: NCSC MFA and verification guidance, checked 10 Dec 2026');
	items.forEach(([w, label], i) => {
		const col = i % 2, row = Math.floor(i / 2);
		const x = 120 + col * 860, y = 240 + row * 185;
		const a = B.appear(t, at(w), 0.45);
		if (a < 0.02) return;
		B.card(x, y + (1 - a) * 14, 820, 160, { alpha: a });
		const ctx = B.getCtx(); ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = B.C.accent; ctx.beginPath(); ctx.arc(x + 70, y + 80 + (1 - a) * 14, 12, 0, Math.PI * 2); ctx.fill(); ctx.restore();
		B.text(label, x + 115, y + 98 + (1 - a) * 14, { size: 52, color: B.C.ink, alpha: a, bg: '#FFFFFF' });
	});
	B.logo();
	B.fadeIO(t, D, 0.2, false);
};
