const { D, at } = await B.scene('s01');
const img = await B.photo('phone-approval.jpg');
const keys = [
	{ w: 'staff', title: 'Staff logins', body: 'Email, banking, cloud apps' },
	{ w: 'backups,', title: 'Backups', body: 'Your way back after an attack' },
	{ w: "provider's", title: "Your IT provider's access", body: 'Remote tools and admin accounts' },
];
window.renderAt = (t) => {
	B.begin();
	B.header('Three things hold the keys', t, 1, '', 'Accounts, backups and suppliers');
	const z = 1 + 0.04 * B.seg(t, 0, D);
	B.photoCard(img, 1010, 215, 790, 575, { scale: z });
	keys.forEach((k, i) => {
		const a = B.appear(t, at(k.w), 0.5), y = 225 + i * 150 + (1 - a) * 18;
		if (a < 0.02) return;
		B.card(120, y, 840, 130, { alpha: a });
		B.num(i + 1, 190, y + 65, 34, B.C.accent, a);
		B.text(k.title, 250, y + 58, { size: 44, color: B.C.ink, alpha: a, bg: '#FFFFFF' });
		B.text(k.body, 250, y + 104, { kind: 'bodyReg', size: 36, color: B.C.ink2, alpha: a, bg: '#FFFFFF' });
	});
	const a4 = B.appear(t, at('Attackers'), 0.5);
	if (a4 > 0.02) {
		B.card(120, 690, 840, 96, { fill: B.ST.stop.bg, stroke: B.ST.stop.bd, alpha: a4 });
		B.text('Attackers want all three', 160, 752, { size: 44, color: B.ST.stop.fg, alpha: a4, bg: B.ST.stop.bg });
	}
	B.logo();
	B.fadeIO(t, D, 0.2, true);
};
