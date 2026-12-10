const { D, at } = await B.scene('s08');
const img = await B.photo('offline-backup-cabinet.jpg');
const cols = [['three,', 'copies,', '3', 'copies'], ['two,', 'kinds', '2', 'kinds of media'], ['one,', 'offsite,', '1', 'offsite'], ['one:', 'least', '1', 'offline']];
window.renderAt = (t) => {
	B.begin();
	B.header('The 3-2-1-1 backup model', t, 2, 'Source: NCSC Implement and test backups, checked 10 Dec 2026');
	cols.forEach(([wn, wl, n, label], i) => {
		const x = 120 + i * 285, last = i === 3;
		const a = B.appear(t, at(wn), 0.45);
		if (a < 0.02) return;
		const fill = last ? B.ST.info.bg : '#FFFFFF';
		B.card(x, 240 + (1 - a) * 16, 260, 540, { alpha: a, fill, stroke: last ? B.ST.info.bd : B.C.line });
		B.text(n, x + 130, 470 + (1 - a) * 16, { kind: 'display', size: 200, color: last ? B.C.accent : B.C.ink, align: 'center', alpha: a, bg: fill });
		const al = B.appear(t, at(wl), 0.45);
		const L = label.split(' ');
		const lines = L.length > 2 ? [L.slice(0, 2).join(' '), L.slice(2).join(' ')] : [label];
		lines.forEach((ln, k) => B.text(ln, x + 130, 610 + k * 52, { size: 42, color: last ? B.ST.info.fg : B.C.ink, align: 'center', alpha: al, bg: fill }));
	});
	const ap = B.appear(t, 0.35, 0.6); // photo from the start: the right of the frame is never empty
	if (ap > 0.02) B.photoCard(img, 1290, 240 + (1 - ap) * 16, 510, 540, { alpha: ap, scale: 1 + 0.03 * B.seg(t, 0.35, D) });
	B.logo();
	B.fadeIO(t, D, 0.2, false);
};
