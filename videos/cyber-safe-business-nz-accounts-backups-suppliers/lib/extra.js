// Extra drawing helpers for Module 1 (using-ai-safely-nz-what-not-to-paste).
// Round 2: lining numerals on Playfair Display, >=36px body / >=44px titles,
// all content ends by y<=800, source notes top-right under progress dots,
// semantic icons (cloud, server, stopSquare, trash, eyeOff, steps).
import * as S from './style.js';

export const STATUS = {
	stop: { bg: '#FDECEC', fg: '#8E1B1B', bd: '#DC8585', solid: '#B91C1C' },
	warn: { bg: '#FEF4E2', fg: '#7C3E06', bd: '#E2AC55', solid: '#B45309' },
	safe: { bg: '#E7F3EB', fg: '#1F5130', bd: '#7FBC94', solid: '#2F6F44' },
	info: { bg: '#E4F4FD', fg: '#036DA0', bd: '#9CD2F2', solid: '#036DA0' },
};

// Calls S.setup() and upgrades Playfair Display to OpenType lining numerals ("lnum" 1)
// so digits like 1, 11, 12, 72, $10,000 render full-height on Canvas 2D.
export async function setup() {
	const ctx = await S.setup();
	const base = new URL('..', import.meta.url).href;
	for (const f of [...document.fonts]) {
		if (f.family.includes('Playfair')) document.fonts.delete(f);
	}
	const pf = new FontFace(
		'Playfair Display',
		`url(${base}assets/fonts/playfair-display-latin.woff2)`,
		{ weight: '500', featureSettings: '"lnum" 1' }
	);
	document.fonts.add(await pf.load());
	const canvas = document.getElementById('c');
	if (canvas) {
		canvas.style.fontVariantNumeric = 'lining-nums';
		canvas.style.fontFeatureSettings = '"lnum" 1';
	}
	return ctx;
}

export function loadImage(src) {
	return new Promise((res, rej) => {
		const img = new Image();
		img.onload = () => res(img);
		img.onerror = rej;
		img.src = src;
	});
}

// Draw cover-cropped image inside rounded card with optional subtle camera zoom (1.00 -> 1.04)
export function photoCard(img, x, y, w, h, o = {}) {
	const ctx = S.getCtx();
	const r = o.r ?? 22;
	const scale = o.scale ?? 1;
	const alpha = o.alpha ?? 1;
	ctx.save();
	ctx.globalAlpha *= alpha;
	ctx.shadowColor = 'rgba(38,51,65,0.14)';
	ctx.shadowBlur = 28;
	ctx.shadowOffsetY = 10;
	S.rrect(x, y, w, h, r);
	ctx.fillStyle = '#FFFFFF';
	ctx.fill();
	ctx.shadowColor = 'transparent';
	S.rrect(x, y, w, h, r);
	ctx.clip();
	const ir = img.width / img.height;
	const br = w / h;
	let dw = w, dh = h;
	if (ir > br) { dh = h; dw = h * ir; }
	else { dw = w; dh = w / ir; }
	dw *= scale; dh *= scale;
	// focusX/focusY (0..1, default 0.5 = centre): which part of the image the crop keeps (object-position)
	const dx = x + (w - dw) * (o.focusX ?? 0.5);
	const dy = y + (h - dh) * (o.focusY ?? 0.5);
	ctx.drawImage(img, dx, dy, dw, dh);
	ctx.restore();
	ctx.save();
	ctx.globalAlpha *= alpha;
	S.rrect(x, y, w, h, r);
	ctx.lineWidth = 2;
	ctx.strokeStyle = S.C.lineStrong;
	ctx.stroke();
	ctx.restore();
}

// Pill badge with strong contrast (recorded by S.text)
export function badge(label, x, y, kind = 'info', o = {}) {
	const st = STATUS[kind] || STATUS.info;
	const size = Math.max(30, o.size || 30);
	const ctx = S.getCtx();
	ctx.save();
	ctx.font = S.font('body', size);
	const tw = ctx.measureText(label).width;
	ctx.restore();
	const padX = o.padX ?? 20;
	const h = o.h ?? Math.round(size * 1.8);
	const w = tw + padX * 2;
	const a = o.alpha ?? 1;
	const fill = o.solid ? st.solid : st.bg;
	const fg = o.solid ? '#FFFFFF' : st.fg;
	const bd = o.solid ? st.solid : st.bd;
	ctx.save();
	ctx.globalAlpha *= a;
	S.rrect(x, y, w, h, h / 2);
	ctx.fillStyle = fill;
	ctx.fill();
	ctx.lineWidth = 2;
	ctx.strokeStyle = bd;
	ctx.stroke();
	ctx.restore();
	S.text(label, x + w / 2, y + h / 2 + 1, {
		size, color: fg, align: 'center', baseline: 'middle', alpha: a, bg: fill, tag: 'badge'
	});
	return { w, h };
}

// Multi-line wrapped paragraph helper (every line checked by S.text)
export function para(str, x, y, maxW, o = {}) {
	const size = o.size || 36;
	const kind = o.kind || 'bodyReg';
	const lh = o.lineHeight || Math.round(size * 1.34);
	const lines = S.wrap(str, kind, size, maxW);
	lines.forEach((ln, i) => {
		S.text(ln, x, y + i * lh, {
			kind, size, color: o.color || S.C.ink2, align: o.align || 'left',
			alpha: o.alpha ?? 1, bg: o.bg || S.C.surface, maxW, tag: o.tag || 'body'
		});
	});
	return lines.length * lh;
}

// Crisp semantic icons for privacy / AI safety concepts
export function safetyIcon(name, cx, cy, s, col = S.C.accent) {
	const ctx = S.getCtx();
	ctx.save();
	ctx.translate(cx, cy);
	ctx.strokeStyle = col;
	ctx.fillStyle = col;
	ctx.lineWidth = Math.max(3.5, s * 0.09);
	ctx.lineCap = 'round';
	ctx.lineJoin = 'round';
	const r = s / 2;
	ctx.beginPath();
	switch (name) {
		case 'shield':
			ctx.moveTo(0, -r);
			ctx.lineTo(r * 0.82, -r * 0.62);
			ctx.lineTo(r * 0.72, r * 0.18);
			ctx.quadraticCurveTo(r * 0.48, r * 0.78, 0, r);
			ctx.quadraticCurveTo(-r * 0.48, r * 0.78, -r * 0.72, r * 0.18);
			ctx.lineTo(-r * 0.82, -r * 0.62);
			ctx.closePath();
			ctx.stroke();
			break;
		case 'key':
			ctx.arc(-r * 0.38, 0, r * 0.38, 0, Math.PI * 2);
			ctx.moveTo(0, 0); ctx.lineTo(r * 0.88, 0);
			ctx.moveTo(r * 0.56, 0); ctx.lineTo(r * 0.56, r * 0.34);
			ctx.moveTo(r * 0.84, 0); ctx.lineTo(r * 0.84, r * 0.26);
			ctx.stroke();
			break;
		case 'person':
			ctx.arc(0, -r * 0.42, r * 0.34, 0, Math.PI * 2);
			ctx.moveTo(-r * 0.68, r * 0.82);
			ctx.quadraticCurveTo(-r * 0.68, r * 0.12, 0, r * 0.12);
			ctx.quadraticCurveTo(r * 0.68, r * 0.12, r * 0.68, r * 0.82);
			ctx.stroke();
			break;
		case 'globe':
			ctx.arc(0, 0, r * 0.86, 0, Math.PI * 2);
			ctx.moveTo(-r * 0.86, 0); ctx.lineTo(r * 0.86, 0);
			ctx.stroke();
			ctx.beginPath();
			ctx.ellipse(0, 0, r * 0.42, r * 0.86, 0, 0, Math.PI * 2);
			ctx.stroke();
			break;
		case 'server':
			// Two distinct stacked server blades (stroked separately so paths never clobber)
			ctx.roundRect(-r * 0.82, -r * 0.82, r * 1.64, r * 0.68, 7);
			ctx.stroke();
			ctx.beginPath();
			ctx.roundRect(-r * 0.82, r * 0.14, r * 1.64, r * 0.68, 7);
			ctx.stroke();
			ctx.beginPath();
			ctx.arc(-r * 0.46, -r * 0.48, r * 0.11, 0, Math.PI * 2);
			ctx.arc(-r * 0.46, r * 0.48, r * 0.11, 0, Math.PI * 2);
			ctx.fill();
			ctx.beginPath();
			ctx.moveTo(-r * 0.12, -r * 0.48); ctx.lineTo(r * 0.50, -r * 0.48);
			ctx.moveTo(-r * 0.12, r * 0.48); ctx.lineTo(r * 0.50, r * 0.48);
			ctx.stroke();
			break;
		case 'cloud':
			ctx.moveTo(-r * 0.56, r * 0.54);
			ctx.lineTo(r * 0.58, r * 0.54);
			ctx.bezierCurveTo(r * 0.98, r * 0.54, r * 1.02, -r * 0.04, r * 0.60, -r * 0.08);
			ctx.bezierCurveTo(r * 0.56, -r * 0.68, -r * 0.18, -r * 0.78, -r * 0.36, -r * 0.24);
			ctx.bezierCurveTo(-r * 0.86, -r * 0.22, -r * 0.96, r * 0.54, -r * 0.56, r * 0.54);
			ctx.closePath();
			ctx.stroke();
			break;
		case 'clock':
			ctx.arc(0, 0, r * 0.85, 0, Math.PI * 2);
			ctx.moveTo(0, 0); ctx.lineTo(0, -r * 0.48);
			ctx.moveTo(0, 0); ctx.lineTo(r * 0.38, r * 0.22);
			ctx.stroke();
			break;
		case 'bell':
			ctx.moveTo(-r * 0.68, r * 0.45);
			ctx.lineTo(r * 0.68, r * 0.45);
			ctx.moveTo(-r * 0.52, r * 0.45);
			ctx.quadraticCurveTo(-r * 0.52, -r * 0.68, 0, -r * 0.68);
			ctx.quadraticCurveTo(r * 0.52, -r * 0.68, r * 0.52, r * 0.45);
			ctx.moveTo(-r * 0.16, r * 0.68);
			ctx.quadraticCurveTo(0, r * 0.92, r * 0.16, r * 0.68);
			ctx.stroke();
			break;
		case 'stop':
			// Ban icon (circle + diagonal slash): use ONLY for "do not / never" prohibitions
			ctx.arc(0, 0, r * 0.84, 0, Math.PI * 2);
			ctx.moveTo(-r * 0.58, -r * 0.58); ctx.lineTo(r * 0.58, r * 0.58);
			ctx.stroke();
			break;
		case 'stopSquare':
			// Media-style stop square inside circle (for "Stop using the chat thread")
			ctx.arc(0, 0, r * 0.86, 0, Math.PI * 2);
			ctx.stroke();
			ctx.beginPath();
			ctx.roundRect(-r * 0.36, -r * 0.36, r * 0.72, r * 0.72, 4);
			ctx.fill();
			break;
		case 'trash':
			// Crisp trash bin icon (for "Delete the chat and check saved memory")
			ctx.moveTo(-r * 0.74, -r * 0.52); ctx.lineTo(r * 0.74, -r * 0.52);
			ctx.moveTo(-r * 0.28, -r * 0.52); ctx.lineTo(-r * 0.22, -r * 0.82);
			ctx.lineTo(r * 0.22, -r * 0.82); ctx.lineTo(r * 0.28, -r * 0.52);
			ctx.moveTo(-r * 0.56, -r * 0.52); ctx.lineTo(-r * 0.46, r * 0.78);
			ctx.lineTo(r * 0.46, r * 0.78); ctx.lineTo(r * 0.56, -r * 0.52);
			ctx.moveTo(-r * 0.18, -r * 0.16); ctx.lineTo(-r * 0.14, r * 0.48);
			ctx.moveTo(r * 0.18, -r * 0.16); ctx.lineTo(r * 0.14, r * 0.48);
			ctx.stroke();
			break;
		case 'eyeOff':
			// Eye with slash (for "Strip personal identifiers")
			ctx.moveTo(-r * 0.86, 0);
			ctx.quadraticCurveTo(0, -r * 0.68, r * 0.86, 0);
			ctx.quadraticCurveTo(0, r * 0.68, -r * 0.86, 0);
			ctx.stroke();
			ctx.beginPath();
			ctx.arc(0, 0, r * 0.24, 0, Math.PI * 2);
			ctx.stroke();
			ctx.beginPath();
			ctx.moveTo(-r * 0.72, r * 0.72);
			ctx.lineTo(r * 0.72, -r * 0.72);
			ctx.stroke();
			break;
		case 'steps':
			// Ordered steps / checklist lines (for "Contain, Assess, Notify, Reflect")
			for (const dy of [-0.52, 0, 0.52]) {
				ctx.beginPath();
				ctx.arc(-r * 0.64, dy * r, r * 0.12, 0, Math.PI * 2);
				ctx.fill();
				ctx.beginPath();
				ctx.moveTo(-r * 0.26, dy * r);
				ctx.lineTo(r * 0.74, dy * r);
				ctx.stroke();
			}
			break;
		case 'check':
			ctx.arc(0, 0, r * 0.84, 0, Math.PI * 2);
			ctx.stroke();
			ctx.beginPath();
			ctx.moveTo(-r * 0.38, r * 0.02);
			ctx.lineTo(-r * 0.08, r * 0.34);
			ctx.lineTo(r * 0.42, -r * 0.28);
			ctx.stroke();
			break;
		case 'arrowRight':
			ctx.moveTo(-r * 0.8, 0); ctx.lineTo(r * 0.72, 0);
			ctx.moveTo(r * 0.32, -r * 0.42); ctx.lineTo(r * 0.76, 0); ctx.lineTo(r * 0.32, r * 0.42);
			ctx.stroke();
			break;
		case 'doc':
			ctx.moveTo(-r * 0.65, -r * 0.9); ctx.lineTo(r * 0.28, -r * 0.9);
			ctx.lineTo(r * 0.65, -r * 0.52); ctx.lineTo(r * 0.65, r * 0.9);
			ctx.lineTo(-r * 0.65, r * 0.9); ctx.closePath();
			ctx.moveTo(-r * 0.36, -r * 0.2); ctx.lineTo(r * 0.36, -r * 0.2);
			ctx.moveTo(-r * 0.36, r * 0.2); ctx.lineTo(r * 0.36, r * 0.2);
			ctx.moveTo(-r * 0.36, r * 0.56); ctx.lineTo(r * 0.12, r * 0.56);
			ctx.stroke();
			break;
		case 'price':
			ctx.font = `700 ${Math.round(s * 0.95)}px Inter, system-ui, sans-serif`;
			ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
			ctx.fillText('$', 0, r * 0.06);
			break;
	}
	ctx.restore();
}

// Compact top eyebrow + title header + top-right chapter bar & optional source line
// Keeps entire content stage in y=215..795 so sidecar captions (y~820-940) never cover content.
export function sceneHeader(eyebrow, title, t, chapterNum = 1, o = {}) {
	const p = 0.88 + 0.12 * S.ease.out(S.seg(t, 0, 0.35));
	const titleSize = o.titleSize || 62;
	S.text(eyebrow.toUpperCase(), 120, 80, {
		size: 30, color: S.C.accent, alpha: p, bg: S.C.bg, tag: 'eyebrow'
	});
	const lines = S.wrap(title, 'display', titleSize, 1680);
	lines.forEach((ln, i) => {
		S.text(ln, 120, 156 + i * (titleSize + 10), {
			kind: 'display', size: titleSize, color: S.C.ink, alpha: p, bg: S.C.bg, tag: 'headline'
		});
	});
	// Chapter progress pills top-right
	const ctx = S.getCtx();
	for (let i = 0; i < 4; i++) {
		const bx = 1656 + i * 38;
		ctx.beginPath();
		ctx.roundRect(bx, 58, i === chapterNum - 1 ? 30 : 14, 10, 5);
		ctx.fillStyle = i === chapterNum - 1 ? S.C.accent : S.C.lineStrong;
		ctx.fill();
	}
	// Source line placed top-right under progress dots (never at bottom y~930!)
	if (o.source) {
		S.text(o.source, 1800, 100, {
			kind: 'bodyReg', size: 22, color: S.C.muted, align: 'right', alpha: p, bg: S.C.bg, tag: 'source'
		});
	}
	return 156 + (lines.length - 1) * (titleSize + 10) + 48;
}
