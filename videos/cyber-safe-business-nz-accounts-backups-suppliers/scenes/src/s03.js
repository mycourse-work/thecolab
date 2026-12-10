const { D, at } = await B.scene('s03');
const items = [['first', 'Email'], ['finance', 'Finance systems'], ['remote', 'Remote access'], ['cloud', 'Cloud services'], ['social', 'Social media'], ['and', 'Admin accounts']];
window.renderAt = (t) => {
	B.begin();
	B.header('Turn on MFA first for these:', t, 'NCSC · MFA and verification · checked 10 Dec 2026');
	items.forEach(([w, label], i) => {
		const col = i % 3, row = Math.floor(i / 3); // rows of three: the first three fill a row, no hole (designer r2 -04)
		const x = 120 + col * 570, y = 232 + row * 158;
		const a = B.appear(t, at(w, 1, w === 'first' ? 0.3 : w === 'and' ? 0.2 : 0.15), 0.45); // first card on "first" so the title is never alone over ~1 s; "Admin accounts" on "and admin accounts" (QA r4 m5; any later and it holds < 2 s)
		if (a < 0.02) return;
		const dy = (1 - a) * 14;
		B.card(x, y + dy, 540, 136, { alpha: a });
		const ctx = B.getCtx(); ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = B.C.accent; ctx.beginPath(); ctx.arc(x + 52, y + 68 + dy, 12, 0, Math.PI * 2); ctx.fill(); ctx.restore();
		B.text(label, x + 86, y + 84 + dy, { size: 48, color: B.C.ink, alpha: a, bg: '#FFFFFF' });
	});
	B.finish(t, D);
};
