const { D, at } = await B.scene('s08');
const img = await B.photo('offline-backup-cabinet.jpg');
// each numeral lands on its spoken number (on the page, no box yet); its card builds round it, label included, when the label is spoken
const cols = [['three,', 'copies,', '3', ['copies']], ['two,', 'kinds', '2', ['kinds of', 'media']], ['one,', 'offsite,', '1', ['offsite']], ['one:', 'least', '1', ['offline']]];
window.renderAt = (t) => {
	B.begin();
	B.header('The 3-2-1-1 backup model', t, 'NCSC · Implement and test backups · checked 10 Dec 2026');
	cols.forEach(([wn, wl, n, lines], i) => {
		const x = 120 + i * 285, last = i === 3;
		const an = B.appear(t, at(wn), 0.45), al = B.appear(t, at(wl), 0.5);
		const fill = last ? B.ST.info.bg : '#FFFFFF';
		if (al > 0.02) B.card(x, 232, 260, 464, { alpha: al, fill, stroke: last ? B.ST.info.bd : B.C.line });
		if (an > 0.02) B.text(n, x + 130, 442 + (1 - an) * 16, { kind: 'display', size: 200, color: last ? B.C.accent : B.C.ink, align: 'center', alpha: an, bg: al > 0.5 ? fill : B.C.bg });
		if (al > 0.02) lines.forEach((ln, k) => B.text(ln, x + 130, 560 + k * 52, { size: 42, color: last ? B.ST.info.fg : B.C.ink, align: 'center', alpha: al, bg: fill }));
	});
	// photo from the start: the right of the frame is never empty
	B.photoCard(img, 1290, 232, 510, 456, { scale: 1 + 0.03 * B.seg(t, 0, D) });
	B.finish(t, D, { inD: 0.3, outD: 0.3 });
};
