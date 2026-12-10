// s01 opening title card (lesson 1 template): statement + photo from frame 0, then the three keys as spoken.
const { D, at } = await B.scene('s01');
const img = await B.photo('phone-approval.jpg');
const keys = [['staff', 'Staff logins'], ['backups,', 'Backups'], ["provider's", "Your IT provider's access"]];
window.renderAt = (t) => {
	B.begin();
	B.header('Accounts, backups and suppliers', 99); // title settled from frame 0 (no fade-up on the first scene)
	B.photoCard(img, 860, 230, 940, 560, { scale: 1 + 0.05 * B.ease.inOut(B.seg(t, 0, D)) });
	const p0 = 1; // statement at full strength from frame 0 (defects r1, item 8)
	['Three things hold', 'the keys to', 'your business.'].forEach((ln, i) =>
		B.text(ln, 120, 300 + i * 76, { kind: 'display', size: 64, color: B.C.ink, alpha: p0, tag: 'hook' }));
	keys.forEach(([w, label], i) => {
		const a = B.appear(t, at(w), 0.5), y = 512 + i * 96 + (1 - a) * 14;
		if (a < 0.02) return;
		B.card(120, y, 690, 80, { alpha: a, r: 40 });
		B.num(i + 1, 160, y + 40, 37, null, a); // digit 40 px (gate r5)
		B.text(label, 214, y + 54, { size: 40, color: B.C.ink, alpha: a, bg: '#FFFFFF' });
	});
	// "Attackers want all three": a red label on the lower edge of the photo (desk area, clear of the face)
	const a4 = B.appear(t, at('Attackers', 1, 0.35), 0.5); // 2 s readable before the 0.5 s fade-out
	if (a4 > 0.02) {
		const y = 694 + (1 - a4) * 12;
		B.card(900, y, 560, 70, { fill: B.ST.stop.bg, stroke: B.ST.stop.bd, alpha: a4, r: 35 });
		B.text('Attackers want all three', 940, y + 48, { size: 40, color: B.ST.stop.fg, alpha: a4, bg: B.ST.stop.bg });
	}
	B.finish(t, D, { first: true, outD: 0.5 }); // long photo dissolve keeps every frame-to-frame change under the cut-check limit
};
