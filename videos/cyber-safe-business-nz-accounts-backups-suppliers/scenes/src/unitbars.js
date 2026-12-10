// unit chart: one square per KEV entry; red = CISA marks known ransomware use
export function unitRow(B, t, x, y, n, red, tIn, tRed, label, sub, o = {}) {
	const u = o.u || 58, g = o.g || 8, dim = o.dim ?? 1, top = o.top ?? 80, ls = o.labelSize || 44;
	const ctx = B.getCtx();
	const aL = o.labelIn != null ? B.appear(t, o.labelIn, 0.5) * dim : dim;
	if (aL < 0.02) return;
	B.text(label, x, y, { size: ls, color: B.C.ink, alpha: aL });
	if (sub) B.text(sub, x, y + 48, { kind: 'bodyReg', size: o.subSize || 36, color: B.C.ink2, alpha: aL });
	for (let i = 0; i < n; i++) {
		const a = B.appear(t, tIn + i * 0.04, 0.3) * dim;
		if (a < 0.02) continue;
		const isRed = i < red && t >= tRed + i * 0.05;
		ctx.save(); ctx.globalAlpha = a;
		ctx.beginPath(); ctx.roundRect(x + i * (u + g), y + top, u, u, 8);
		ctx.fillStyle = isRed ? B.ST.stop.solid : B.C.lineStrong; ctx.fill(); ctx.restore();
	}
	const end = x + n * (u + g) + 20;
	const aN = B.appear(t, tIn + n * 0.04, 0.4) * dim; // the total lands with the last square
	B.text(String(n), end, y + top + u * 0.8, { kind: 'display', size: o.numSize || 64, color: B.C.ink, alpha: aN });
	const aR = B.appear(t, tRed, 0.4) * dim;
	if (aR > 0.02 && !o.noRedLabel) B.text(`${red} linked to ransomware`, x, y + top + u + 52, { size: 38, color: B.ST.stop.fg, alpha: aR });
}
