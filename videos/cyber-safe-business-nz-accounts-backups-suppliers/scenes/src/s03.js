const { D, at } = await B.scene('s03');
// thin-stage rule (defects r1): while a scene has one element it is drawn centred at hero size, then it moves (0.4 s)
// to its place in the multi-card layout as the next item arrives on its word. hero(m, final rect, hero x, y, w):
// maps the final rect onto the hero rect (m = 0) or leaves it in place (m = 1).
const hero = (m, fx, fy, fw, hx, hy, hw) => {
	const k = hw / fw + (1 - hw / fw) * m, x = hx + (fx - hx) * m, y = hy + (fy - hy) * m, c = B.getCtx();
	c.save(); c.translate(x, y); c.scale(k, k); c.translate(-fx, -fy); return () => c.restore();
};

const items = [['first', 'Email'], ['finance', 'Finance systems'], ['remote', 'Remote access'], ['cloud', 'Cloud services'], ['social', 'Social media'], ['and', 'Admin accounts']];
window.renderAt = (t) => {
	B.begin();
	B.header('Turn on MFA first for these', t, 'NCSC · MFA and verification · checked 10 Dec 2026');
	items.forEach(([w, label], i) => {
		const col = i % 3, row = Math.floor(i / 3); // rows of three: the first three fill a row, no hole (designer r2 -04)
		const x = 120 + col * 570, y = 232 + row * 158;
		const a = B.appear(t, at(w, 1, w === 'first' ? 0.3 : w === 'and' ? 0.2 : 0.15) + (w === 'finance' ? 0.3 : 0), 0.45); // first card on "first" so the title is never alone over ~1 s; "Admin accounts" on "and admin accounts" (QA r4 m5; any later and it holds < 2 s)
		if (a < 0.02) return;
		const dy = (1 - a) * 14;
		const tn = at('finance'), done = i === 0 ? hero(B.ease.inOut(B.seg(t, tn - 0.1, tn + 0.3)), x, y, 540, 470, 330, 980) : null; // Email alone: hero size, centred
		B.card(x, y + dy, 540, 136, { alpha: a });
		const ctx = B.getCtx(); ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = B.C.accent; ctx.beginPath(); ctx.arc(x + 52, y + 68 + dy, 12, 0, Math.PI * 2); ctx.fill(); ctx.restore();
		B.text(label, x + 86, y + 84 + dy, { size: 48, color: B.C.ink, alpha: a, bg: '#FFFFFF' });
		if (done) done();
	});
	B.finish(t, D);
};
