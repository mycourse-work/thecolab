const { D, at } = await B.scene('s04');
// thin-stage rule (defects r1): while a scene has one element it is drawn centred at hero size, then it moves (0.4 s)
// to its place in the multi-card layout as the next item arrives on its word. hero(m, final rect, hero x, y, w):
// maps the final rect onto the hero rect (m = 0) or leaves it in place (m = 1).
const hero = (m, fx, fy, fw, hx, hy, hw) => {
	const k = hw / fw + (1 - hw / fw) * m, x = hx + (fx - hx) * m, y = hy + (fy - hy) * m, c = B.getCtx();
	c.save(); c.translate(x, y); c.scale(k, k); c.translate(-fx, -fy); return () => c.restore();
};

window.renderAt = (t) => {
	B.begin();
	B.header('Pick the strongest method you can', t, 'NCSC · MFA and verification · checked 10 Dec 2026');
	const rows = [['Security', 'Security key', 'A small physical key you plug in or tap'], ['app', 'App approval', 'Approve or deny on your phone']];
	rows.forEach(([w, title, body], i) => {
		const a = B.appear(t, at(w) + (i ? 0.3 : 0), 0.5), y = 232 + i * 240 + (1 - a) * 16;
		if (a < 0.02) return;
		const ta = at('app'), done = i === 0 ? hero(B.ease.inOut(B.seg(t, ta - 0.1, ta + 0.3)), 120, 232, 1000, 360, 330, 1200) : null; // Security key alone: hero size, centred
		B.card(120, y, 1000, 216, { alpha: a, fill: B.ST.safe.bg, stroke: B.ST.safe.bd });
		B.num(i + 1, 210, y + 108, 46, null, a);
		B.text(title, 300, y + 98, { size: 56, color: B.ST.safe.fg, alpha: a, bg: B.ST.safe.bg });
		B.text(body, 300, y + 158, { kind: 'bodyReg', size: 40, color: B.C.ink, alpha: a, bg: B.ST.safe.bg });
		if (done) done();
	});
	const a3 = B.appear(t, at('Text'), 0.5);
	if (a3 > 0.02) {
		const y = 232 + (1 - a3) * 16;
		B.card(1180, y, 620, 316, { alpha: a3, fill: B.ST.warn.bg, stroke: B.ST.warn.bd }); // sized to content, pill outside (gate r5)
		B.text('Code by text', 1230, y + 84, { size: 52, color: B.ST.warn.fg, alpha: a3, bg: B.ST.warn.bg });
		B.text('message', 1230, y + 144, { size: 52, color: B.ST.warn.fg, alpha: a3, bg: B.ST.warn.bg });
		B.text('Easier to get around:', 1230, y + 230, { kind: 'bodyReg', size: 40, color: B.C.ink, alpha: a3, bg: B.ST.warn.bg });
		B.text('avoid if you have a choice', 1230, y + 280, { kind: 'bodyReg', size: 40, color: B.C.ink, alpha: a3, bg: B.ST.warn.bg });
		const a4 = B.appear(t, at('beat'), 0.5);
		if (a4 > 0.02) {
			B.card(1180, y + 336, 620, 120, /* bottom at 688 = left column (defects r1) */ { alpha: a4, fill: '#FFFFFF', stroke: B.ST.warn.bd });
			B.text('Better than no MFA', 1220, y + 412, { size: 44, color: B.ST.warn.fg, alpha: a4, bg: '#FFFFFF' });
		}
	}
	B.finish(t, D);
};
