const { D, at } = await B.scene('s01');
const img = await B.photo('monday-morning.jpg');
const DARK = '#1F2B38';
window.renderAt = (t) => {
	B.begin();
	const ctx = B.getCtx();
	const z = 1.0 + 0.05 * B.seg(t, 0, D);
	ctx.save(); ctx.translate(960, 540); ctx.scale(z, z); ctx.translate(-960, -540);
	const r = Math.max(1920 / img.width, 1080 / img.height);
	ctx.drawImage(img, (1920 - img.width * r) / 2, (1080 - img.height * r) / 2, img.width * r, img.height * r);
	ctx.restore();
	// r3: darker scrim behind the text column (the text crossed the man's grey hair and collar)
	const g = ctx.createLinearGradient(0, 0, 1240, 0);
	g.addColorStop(0, 'rgba(31,43,56,0.95)'); g.addColorStop(0.62, 'rgba(31,43,56,0.90)'); g.addColorStop(0.8, 'rgba(31,43,56,0.62)'); g.addColorStop(1, 'rgba(31,43,56,0)');
	ctx.fillStyle = g; ctx.fillRect(0, 0, 1240, 1080);
	B.text('LESSON 4 · THE PLAN FOR A BAD DAY', 120, 130, { size: 30, color: '#9CD2F2', bg: DARK, tag: 'eyebrow' });
	const a1 = B.appear(t, at('Monday'), 0.5);
	B.text('Monday morning', 120, 260, { kind: 'display', size: 84, color: '#FFFFFF', alpha: a1, bg: DARK });
	const items = [['Nobody', 'Files won’t open'], ['message', 'A message demands payment']];
	items.forEach(([w, s], i) => {
		const a = B.appear(t, at(w), 0.5);
		B.text(s, 120, 380 + i * 72 + (1 - a) * 12, { kind: 'bodyReg', size: 48, color: '#FFFFFF', alpha: a, bg: DARK });
	});
	const a3 = B.appear(t, at('What'), 0.6);
	B.text('What happens next?', 120, 610, { kind: 'display', size: 72, color: '#FFFFFF', alpha: a3, bg: DARK });
	// r3: keyed to "depends" (was "decided") so the 7-word line holds > 3 s before the fade
	const a4 = B.appear(t, at('depends'), 0.5);
	B.text('depends on what you decided', 120, 690, { size: 46, color: '#9CD2F2', alpha: a4, bg: DARK });
	B.text('before today', 120, 750, { size: 46, color: '#9CD2F2', alpha: a4, bg: DARK });
};
