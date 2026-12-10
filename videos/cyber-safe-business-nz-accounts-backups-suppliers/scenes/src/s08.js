const { D, at } = await B.scene('s08');
const img = await B.photo('offline-backup-cabinet.jpg');
// each column (numeral + card + words) arrives complete when its words are spoken ("three copies", ...)
const cols = [['three,', 'copies,', '3', ['copies']], ['two,', 'kinds', '2', ['kinds of', 'media']], ['one,', 'offsite,', '1', ['offsite']], ['one:', 'least', '1', ['offline']]];
window.renderAt = (t) => {
	B.begin();
	B.header('The 3-2-1-1 backup model', t, 'NCSC · Implement and test backups · checked 10 Dec 2026');
	cols.forEach(([wn, wl, n, lines], i) => {
		const x = 120 + i * 285, last = i === 3;
		const al = B.appear(t, at(wl, 1, 0.35), 0.5), an = al; // numeral, card and words arrive together (designer r2 -10)
		const fill = last ? B.ST.info.bg : '#FFFFFF';
		if (al > 0.02) B.card(x, 232, 260, 464, { alpha: al, fill, stroke: last ? B.ST.info.bd : B.C.line });
		if (an > 0.02) B.text(n, x + 130, 442 + (1 - an) * 16, { kind: 'display', size: 200, color: last ? B.C.accent : B.C.ink, align: 'center', alpha: an, bg: al > 0.5 ? fill : B.C.bg });
		if (al > 0.02) lines.forEach((ln, k) => B.text(ln, x + 130, 560 + k * 52, { size: 42, color: last ? B.ST.info.fg : B.C.ink, align: 'center', alpha: al, bg: fill }));
	});
	// photo from the start: the right of the frame is never empty
	// photo fills the stage until "three copies", then moves right as column 1 arrives (gate r5)
	// gate r6: dissolves (0.6 s) to its small place right as column 1 arrives, no empty left; a 1170 px move trips the cut check
	const t1 = at('copies,', 1, 0.35), m = B.ease.inOut(B.seg(t, t1 - 0.45, t1 + 0.15)), ps = { scale: 1 + 0.03 * B.seg(t, 0, D), focusY: 0.03 }; // eyes near the upper third, not cut (defects r1)
	if (m < 0.999) B.photoCard(img, 120, 232, 1680, 456, { ...ps, alpha: 1 - m });
	if (m > 0.001) B.photoCard(img, 1290, 232, 510, 456, { ...ps, alpha: m });
	B.finish(t, D, { inD: 0.8, outD: 0.3 }); // large photo at the start: longer fade in (cutcheck)
};
