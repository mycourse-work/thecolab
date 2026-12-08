// Shared 1920x1080 motion-design engine for AI for Farmers Module 3 videos.
// Matches Module 2 style: Colab palette + semantic accents, Playfair Display + Inter,
// heading sky accent rules, bottom progress bar, crossfades, >=54px body text, and safe-zone QA.

export const W = 1920, H = 1080, FPS = 30;
export const SAFE_BOTTOM = 905; // Strict 16.2% bottom clearance (player controls + captions)

export const C = {
  bg: '#F4F1EA',
  surf: '#FFFFFF',
  surf2: '#FAF8F3',
  paperWarm: '#ECE6DA',
  ink: '#263341',
  ink2: '#465565',
  head: '#3B4E62',
  muted: '#5A6776',
  line: '#E3DED3',
  line2: '#CEC8BA',
  acc: '#036DA0',
  soft: '#E4F4FD',
  accLine: '#B5DFF6',
  sky: '#05A5F1',
  dark: '#1F2B38',
  dark2: '#2B3A4B',
  // Semantic accents — strictly meaningful
  good: '#1F7A4C',
  goodSoft: '#E8F6EE',
  goodLine: '#A6DBBE',
  warn: '#A65C0B',
  warnSoft: '#FEF4E6',
  warnLine: '#F2C98A',
  bad: '#B83227',
  badSoft: '#FDF0EE',
  badLine: '#F0B6B0',
  format: '#5B4B8A',
  formatSoft: '#F1EFF8',
  formatLine: '#C9C1E3',
  // Subtle farm tones
  grass: '#B9C79E',
  grassDark: '#8FA276',
  soil: '#D9CBB0',
  water: '#9FD3EE',
};

// ---------- Math & Easing ----------
export const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
export const lerp = (a, b, k) => a + (b - a) * k;
export const seg = (t, a, b) => clamp((t - a) / Math.max(0.0001, b - a));
export const ease = {
  out: (x) => { const p = clamp(x); return 1 - Math.pow(1 - p, 4); },
  in: (x) => { const p = clamp(x); return p * p * p; },
  inOut: (x) => { const p = clamp(x); return p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2; },
  back: (x) => { const p = clamp(x); const c = 1.15; return 1 + (c + 1) * Math.pow(p - 1, 3) + c * Math.pow(p - 1, 2); },
};
export const rv = (lt, at, dur = 0.45) => ease.out(seg(lt, at, at + dur));
export const pop = (lt, at, dur = 0.42) => ease.back(seg(lt, at, at + dur));

// ---------- Context & Grain ----------
let ctx = null;
let mainCtx = null;
let grainPattern = null;
let recordBoxes = true;
export const IMG = {};

function makeGrain(targetCtx) {
  const c = document.createElement('canvas');
  c.width = 256; c.height = 256;
  const g = c.getContext('2d');
  const img = g.createImageData(256, 256);
  let seed = 1337;
  const rnd = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
  for (let i = 0; i < img.data.length; i += 4) {
    const v = rnd() > 0.5 ? 255 : 0;
    img.data[i] = v; img.data[i + 1] = v; img.data[i + 2] = v;
    img.data[i + 3] = Math.floor(rnd() * 14);
  }
  g.putImageData(img, 0, 0);
  return targetCtx.createPattern(c, 'repeat');
}

export async function initEngine(canvas, imgNames = []) {
  canvas.width = W; canvas.height = H;
  mainCtx = canvas.getContext('2d');
  ctx = mainCtx;
  const faces = [
    new FontFace('Inter', 'url(./assets/fonts/inter-latin.woff2)', { weight: '400 800' }),
    new FontFace('Playfair', 'url(./assets/fonts/playfair-display-latin.woff2)', { weight: '400 900' }),
  ];
  for (const f of faces) document.fonts.add(await f.load());
  await document.fonts.ready;
  grainPattern = makeGrain(mainCtx);
  await Promise.all(imgNames.map((n) => new Promise((res, rej) => {
    const im = new Image();
    im.onload = () => { IMG[n] = im; res(); };
    im.onerror = () => rej(new Error(`Failed to load plate: ${n}`));
    im.src = `./assets/plates/${n}.png`;
  })));
  return mainCtx;
}

export const getCtx = () => ctx;
export function setCtx(targetCtx, track = true) {
  ctx = targetCtx || mainCtx;
  recordBoxes = track;
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.globalAlpha = 1;
  ctx.letterSpacing = '0px';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
}

export function beginFrame() {
  window.__boxes = [];
  window.__allText = [];
  setCtx(mainCtx, true);
}

// ---------- Typography & Layout Instrumentation ----------
export function setFont(px, weight = 500, fam = 'Inter') {
  ctx.font = `${weight} ${px}px ${fam === 'P' ? 'Playfair, Georgia, serif' : 'Inter, system-ui, sans-serif'}`;
}

export function wrapLines(str, maxW, px, weight = 500, fam = 'Inter') {
  ctx.save();
  setFont(px, weight, fam);
  const words = String(str).split(/\s+/).filter(Boolean);
  const lines = [];
  let cur = '';
  for (const w of words) {
    const test = cur ? cur + ' ' + w : w;
    if (ctx.measureText(test).width > maxW && cur) {
      lines.push(cur);
      cur = w;
    } else {
      cur = test;
    }
  }
  if (cur) lines.push(cur);
  ctx.restore();
  return lines;
}

export function fitTextSize(str, maxW, startPx, minPx, maxLines = 2, weight = 500, fam = 'Inter') {
  for (let px = startPx; px >= minPx; px -= 2) {
    const lines = wrapLines(str, maxW, px, weight, fam);
    ctx.save(); setFont(px, weight, fam);
    const widest = Math.max(...lines.map((l) => ctx.measureText(l).width));
    ctx.restore();
    if (lines.length <= maxLines && widest <= maxW) return { px, lines };
  }
  return { px: minPx, lines: wrapLines(str, maxW, minPx, weight, fam) };
}

function drawRunText(str, x, y, px, weight, fam, align) {
  if (fam !== 'P' || !/[0-9]/.test(str)) {
    ctx.fillText(str, x, y);
    return ctx.measureText(str).width;
  }
  const pf = `${weight} ${px}px Playfair, Georgia, serif`;
  const nf = `600 ${(px * 0.88).toFixed(1)}px Inter, system-ui, sans-serif`;
  const runs = str.split(/([0-9][0-9,.]*)/).filter(Boolean).map((r) => ({ r, f: /^[0-9]/.test(r) ? nf : pf }));
  let totalW = 0;
  for (const u of runs) { ctx.font = u.f; u.w = ctx.measureText(u.r).width; totalW += u.w; }
  let cx = align === 'center' ? x - totalW / 2 : align === 'right' ? x - totalW : x;
  const oldAlign = ctx.textAlign;
  ctx.textAlign = 'left';
  for (const u of runs) { ctx.font = u.f; ctx.fillText(u.r, cx, y); cx += u.w; }
  ctx.textAlign = oldAlign;
  ctx.font = pf;
  return totalW;
}

export function T(str, x, y, o = {}) {
  const px = o.px || 54;
  const w = o.w ?? 500;
  const fam = o.fam || 'Inter';
  const color = o.color || C.ink;
  const align = o.align || 'left';
  const baseline = o.baseline || 'alphabetic';
  const alpha = o.alpha ?? 1;
  if (alpha <= 0.01) return { w: 0, h: px };

  ctx.save();
  setFont(px, w, fam);
  if (o.ls) ctx.letterSpacing = o.ls;
  ctx.fillStyle = color;
  ctx.textAlign = align;
  ctx.textBaseline = baseline;
  ctx.globalAlpha *= alpha;
  const measuredW = drawRunText(str, x, y, px, w, fam, align);
  const m = ctx.getTransform();
  ctx.restore();

  if (recordBoxes) {
    const left = align === 'center' ? x - measuredW / 2 : align === 'right' ? x - measuredW : x;
    const top = baseline === 'middle' ? y - px * 0.52 : baseline === 'top' ? y : y - px * 0.82;
    if (alpha > 0.15) {
      window.__allText.push({ str, tag: o.tag || 'text', px: Math.round(px * m.d) });
    }
    if (alpha > 0.35 && !o.noCheck) {
      window.__boxes.push({
        str,
        tag: o.tag || 'text',
        px,
        x: left * m.a + m.e,
        y: top * m.d + m.f,
        w: measuredW * m.a,
        h: px * 1.05 * m.d,
        color,
        bg: o.bg || C.bg,
        container: o.container || null,
      });
    }
  }
  return { w: measuredW, h: px };
}

export function drawWrapped(str, x, y, maxW, o = {}) {
  const px = o.px || 54;
  const w = o.w ?? 500;
  const fam = o.fam || 'Inter';
  const lh = o.lh || Math.round(px * 1.26);
  const lines = wrapLines(str, maxW, px, w, fam);
  lines.forEach((ln, i) => T(ln, x, y + i * lh, { ...o, px, w, fam }));
  return y + lines.length * lh;
}

// Module 2 style scene heading with sky-blue accent rule underneath
export function drawSceneHeading(text, lt, o = {}) {
  const dark = !!o.dark;
  const x = o.x ?? 100;
  const y = o.y ?? 186;
  const px = o.px ?? 74;
  const maxW = o.maxW ?? (W - x - 100);
  const lines = wrapLines(text, maxW, px, 500, 'P');
  const lh = Math.round(px * 1.15);
  const kh = 0.75 + 0.25 * rv(lt, 0, 0.35);
  lines.forEach((ln, i) => {
    T(ln, x, y + i * lh + (1 - kh) * 10, {
      px, w: 500, fam: 'P', color: dark ? '#FFFFFF' : C.head, alpha: kh, bg: dark ? C.dark : C.bg, tag: 'heading',
    });
  });
  const ruleY = y + (lines.length - 1) * lh + 26;
  const kr = rv(lt, 0.12, 0.48);
  ctx.save();
  ctx.fillStyle = C.sky;
  ctx.fillRect(x, ruleY, 165 * kr, 8);
  ctx.restore();
  return ruleY + 34;
}

// ---------- Shapes & Surfaces ----------
export function rrect(x, y, w, h, r = 20) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
}

export function paper(lt, dark = false) {
  ctx.fillStyle = dark ? C.dark : C.bg;
  ctx.fillRect(0, 0, W, H);
  const a = lt * 0.14;
  if (dark) {
    ctx.fillStyle = 'rgba(5, 165, 241, 0.07)';
    ctx.beginPath(); ctx.arc(W * 0.85 + Math.sin(a) * 35, H * 0.22 + Math.cos(a * 0.8) * 24, H * 0.44, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = 'rgba(3, 109, 160, 0.08)';
    ctx.beginPath(); ctx.arc(W * 0.12 + Math.cos(a * 0.7) * 28, H * 0.85 + Math.sin(a) * 20, H * 0.36, 0, Math.PI * 2); ctx.fill();
  } else {
    ctx.fillStyle = C.soft;
    ctx.beginPath(); ctx.arc(W * 0.88 + Math.sin(a) * 32, H * 0.16 + Math.cos(a * 0.8) * 20, H * 0.40, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = C.paperWarm;
    ctx.beginPath(); ctx.arc(W * 0.09 + Math.cos(a * 0.7) * 26, H * 0.92 + Math.sin(a) * 18, H * 0.30, 0, Math.PI * 2); ctx.fill();
  }
  if (grainPattern) {
    ctx.save();
    ctx.globalAlpha = dark ? 0.4 : 0.55;
    ctx.fillStyle = grainPattern;
    ctx.fillRect(0, 0, W, H);
    ctx.restore();
  }
}

export function card(x, y, w, h, o = {}) {
  const a = o.alpha ?? 1;
  if (a <= 0.01) return;
  ctx.save();
  ctx.globalAlpha *= a;
  if (o.shadow !== false) {
    ctx.shadowColor = o.shadowColor || 'rgba(31,43,56,0.11)';
    ctx.shadowBlur = o.shadowBlur ?? 28;
    ctx.shadowOffsetY = o.shadowY ?? 10;
  }
  rrect(x, y, w, h, o.r ?? 24);
  ctx.fillStyle = o.fill || C.surf;
  ctx.fill();
  ctx.shadowColor = 'transparent';
  if (o.stroke !== 'none') {
    ctx.lineWidth = o.lw ?? 2.5;
    ctx.strokeStyle = o.stroke || C.line;
    ctx.stroke();
  }
  if (o.railColor) {
    rrect(x, y, o.railW ?? 12, h, [o.r ?? 24, 0, 0, o.r ?? 24]);
    ctx.fillStyle = o.railColor;
    ctx.fill();
  }
  ctx.restore();
}

export function pill(label, x, y, o = {}) {
  const px = o.px || 46;
  const wWeight = o.w ?? 600;
  const a = o.alpha ?? 1;
  if (a <= 0.01) return { w: 0, h: 0 };
  ctx.save(); setFont(px, wWeight, 'Inter');
  const tw = ctx.measureText(label).width;
  ctx.restore();
  const padX = o.padX ?? Math.round(px * 0.52);
  const iconSpace = o.icon ? Math.round(px * 1.05) : 0;
  const innerW = tw + iconSpace;
  // Never allow fixedW to clip text inside the pill!
  const w = Math.max(o.fixedW || 0, Math.ceil(innerW + padX * 2));
  const h = o.h || Math.round(px * 1.60);
  const fill = o.fill || C.soft;
  const stroke = o.stroke || C.accLine;
  const color = o.color || C.acc;
  const contentStart = (o.center || o.fixedW) ? x + Math.max(padX, (w - innerW) / 2) : x + padX;

  ctx.save();
  ctx.globalAlpha *= a;
  if (o.shadow) {
    ctx.shadowColor = 'rgba(31,43,56,0.18)'; ctx.shadowBlur = 20; ctx.shadowOffsetY = 6;
  }
  rrect(x, y, w, h, h / 2);
  ctx.fillStyle = fill; ctx.fill();
  ctx.shadowColor = 'transparent';
  if (stroke !== 'none') { ctx.lineWidth = 2.5; ctx.strokeStyle = stroke; ctx.stroke(); }
  if (o.icon) {
    drawIcon(o.icon, contentStart + px * 0.34, y + h / 2, px * 0.80, o.iconColor || color);
  }
  ctx.restore();

  const pillBox = { x, y, w, h };
  T(label, contentStart + iconSpace, y + h / 2 + 1, {
    px, w: wWeight, color, baseline: 'middle', alpha: a, bg: fill, tag: 'pill', container: o.container || pillBox,
  });
  return { w, h };
}

export function lessonTag(lessonLabel, onDark = false, onLightImage = false) {
  const txt = `AI FOR FARMERS · ${lessonLabel.toUpperCase()}`;
  const px = 44;
  ctx.save(); setFont(px, 700, 'Inter'); ctx.letterSpacing = '1px';
  const tw = ctx.measureText(txt).width;
  ctx.restore();
  if (onLightImage) {
    ctx.save();
    rrect(52, 26, tw + 36, 64, 32);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.92)';
    ctx.fill();
    ctx.restore();
    T(txt, 70, 58, { px, w: 700, color: C.ink2, baseline: 'middle', ls: '1px', bg: '#FFFFFF', tag: 'eyebrow' });
  } else if (onDark) {
    ctx.save();
    rrect(76, 26, tw + 48, 64, 32);
    ctx.fillStyle = 'rgba(31, 43, 56, 0.88)';
    ctx.fill();
    ctx.lineWidth = 1.5; ctx.strokeStyle = 'rgba(181, 223, 246, 0.35)'; ctx.stroke();
    ctx.restore();
    T(txt, 100, 58, { px, w: 700, color: '#FFFFFF', baseline: 'middle', ls: '1px', bg: C.dark, tag: 'eyebrow' });
  } else {
    T(txt, 100, 58, { px, w: 700, color: C.muted, baseline: 'middle', ls: '1px', bg: C.bg, tag: 'eyebrow' });
  }
}

export function drawEndSignature(lt, D, y = 860) {
  const kf = rv(lt, Math.max(0.4, D - 2.6), 0.7);
  if (kf <= 0.01) return;
  T('AI for Farmers', 100, y, { px: 48, w: 500, fam: 'P', color: C.head, alpha: kf, bg: C.bg, tag: 'brand' });
  ctx.save();
  ctx.fillStyle = C.sky;
  ctx.fillRect(100, y + 18, 150 * kf, 6);
  ctx.restore();
}

// Module 2 signature bottom progress bar (6px at 720p -> 9px at 1080p)
export function drawProgressBar(t, total) {
  const frac = clamp(t / Math.max(0.01, total));
  ctx.save();
  ctx.globalAlpha = 1;
  ctx.fillStyle = 'rgba(206, 200, 186, 0.65)';
  ctx.fillRect(0, H - 9, W, 9);
  ctx.fillStyle = C.sky;
  ctx.fillRect(0, H - 9, W * frac, 9);
  ctx.restore();
}

// ---------- Images & Ken Burns ----------
export function drawPlateCover(im, sx, sy, sw, sh, dx, dy, dw, dh) {
  const iw = im.naturalWidth, ih = im.naturalHeight;
  let w = sw * iw, h = sh * ih;
  const ar = dw / dh;
  if (w / h > ar) { const nw = h * ar; sx = sx + (sw - nw / iw) / 2; w = nw; }
  else { const nh = w / ar; sy = sy + (sh - nh / ih) / 2; h = nh; }
  ctx.drawImage(im, sx * iw, sy * ih, w, h, dx, dy, dw, dh);
}

export function drawPlateKB(im, from, to, k, dx = 0, dy = 0, dw = W, dh = H) {
  const e = ease.inOut(clamp(k));
  const cx = lerp(from[0], to[0], e);
  const cy = lerp(from[1], to[1], e);
  const z = lerp(from[2], to[2], e);
  const iw = im.naturalWidth, ih = im.naturalHeight;
  let sw = z * iw, sh = sw * dh / dw;
  if (sh > ih) { sh = ih; sw = sh * dw / dh; }
  const sx = clamp(cx * iw - sw / 2, 0, iw - sw);
  const sy = clamp(cy * ih - sh / 2, 0, ih - sh);
  ctx.drawImage(im, sx, sy, sw, sh, dx, dy, dw, dh);
}

// Module 2 style mid-video split illustration panel (left 36% of canvas)
export function drawSplitPlate(plateName, crop, lt, D, widthFrac = 0.36) {
  const im = IMG[plateName];
  const iw = Math.round(W * widthFrac);
  const [sx, sy, sw, sh] = crop;
  const z = 1 + 0.06 * ease.inOut(clamp(lt / Math.max(D, 1)));
  const cw = sw / z, ch = sh / z;
  ctx.save();
  ctx.beginPath();
  ctx.rect(0, 0, iw, H);
  ctx.clip();
  drawPlateCover(im, sx + (sw - cw) / 2, sy + (sh - ch) / 2, cw, ch, 0, 0, iw, H);
  ctx.restore();
  ctx.save();
  ctx.fillStyle = C.line2;
  ctx.fillRect(iw, 0, 3, H);
  ctx.restore();
  return iw;
}

// Module 2 style bottom-anchored title hero: keeps label & title cleanly BELOW farmer faces
// (all L1-L4 faces end above y=480) and ABOVE the bottom 15% player control bar (y<=905).
export function drawTitleHero(plateName, lessonLabel, title, subtitle, lt, D, from = [0.50, 0.40, 1.0], to = [0.53, 0.36, 0.92]) {
  const im = IMG[plateName];
  drawPlateKB(im, from, to, lt / Math.max(D, 1));
  // Bottom editorial gradient scrim — leaves upper half (faces!) bright and untouched
  const gr = ctx.createLinearGradient(0, H * 0.42, 0, H);
  gr.addColorStop(0, 'rgba(20, 30, 42, 0)');
  gr.addColorStop(0.24, 'rgba(20, 30, 42, 0.72)');
  gr.addColorStop(0.62, 'rgba(20, 30, 42, 0.90)');
  gr.addColorStop(1, 'rgba(20, 30, 42, 0.95)');
  ctx.fillStyle = gr;
  ctx.fillRect(0, 0, W, H);

  const k1 = 0.75 + 0.25 * rv(lt, 0, 0.45);
  const k2 = 0.70 + 0.30 * rv(lt, 0.05, 0.55);
  const tx = 100;

  T(`AI FOR FARMERS · ${lessonLabel.toUpperCase()}`, tx, 610, {
    px: 44, w: 700, color: C.accLine, ls: '1.5px', alpha: k1, bg: C.dark, tag: 'eyebrow',
  });
  ctx.save();
  ctx.fillStyle = C.sky;
  ctx.fillRect(tx, 632, 165 * k2, 8);
  ctx.restore();

  const lines = wrapLines(title, 1680, 96, 500, 'P');
  const titleBaseY = lines.length > 1 ? 726 : 746;
  lines.forEach((ln, i) => {
    T(ln, tx, titleBaseY + i * 106 + (1 - k2) * 14, {
      px: 96, w: 500, fam: 'P', color: '#FFFFFF', alpha: k2, bg: C.dark, tag: 'title',
    });
  });
  if (subtitle) {
    const sy = titleBaseY + (lines.length - 1) * 106 + 86;
    const ks = rv(lt, 0.30, 0.5);
    drawWrapped(subtitle, tx, sy + (1 - ks) * 10, 1680, {
      px: 54, w: 500, color: '#E4F4FD', lh: 66, alpha: ks, bg: C.dark, tag: 'sub',
    });
  }
}

// ---------- Rich Vector Icons & UI Widgets ----------
export function badgeCircle(cx, cy, r, kind, fill, scale = 1) {
  if (scale <= 0.01) return;
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(scale, scale);
  ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2);
  ctx.fillStyle = fill; ctx.fill();
  drawIcon(kind, 0, 0, r * 1.15, '#FFFFFF');
  ctx.restore();
}

export function drawIcon(name, cx, cy, s, col = C.acc) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.strokeStyle = col; ctx.fillStyle = col;
  ctx.lineWidth = Math.max(3, s * 0.13);
  ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  const r = s * 0.45;
  ctx.beginPath();
  switch (name) {
    case 'tick':
      ctx.moveTo(-r * 0.65, r * 0.05); ctx.lineTo(-r * 0.15, r * 0.55); ctx.lineTo(r * 0.72, -r * 0.52); ctx.stroke();
      break;
    case 'cross':
      ctx.moveTo(-r * 0.52, -r * 0.52); ctx.lineTo(r * 0.52, r * 0.52);
      ctx.moveTo(r * 0.52, -r * 0.52); ctx.lineTo(-r * 0.52, r * 0.52); ctx.stroke();
      break;
    case 'warn':
      ctx.moveTo(0, -r * 0.65); ctx.lineTo(0, r * 0.18); ctx.stroke();
      ctx.beginPath(); ctx.arc(0, r * 0.56, r * 0.12, 0, Math.PI * 2); ctx.fill();
      break;
    case 'clock':
      ctx.arc(0, 0, r * 0.85, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(0, -r * 0.48); ctx.lineTo(0, 0); ctx.lineTo(r * 0.42, r * 0.2); ctx.stroke();
      break;
    case 'gear':
      ctx.arc(0, 0, r * 0.45, 0, Math.PI * 2); ctx.stroke();
      for (let i = 0; i < 6; i++) {
        const ang = (i * Math.PI) / 3;
        ctx.beginPath();
        ctx.moveTo(Math.cos(ang) * r * 0.55, Math.sin(ang) * r * 0.55);
        ctx.lineTo(Math.cos(ang) * r * 0.92, Math.sin(ang) * r * 0.92);
        ctx.stroke();
      }
      break;
    case 'shield':
      ctx.moveTo(0, -r * 0.88);
      ctx.lineTo(r * 0.78, -r * 0.5);
      ctx.lineTo(r * 0.72, r * 0.18);
      ctx.quadraticCurveTo(0, r * 0.92, 0, r * 0.92);
      ctx.quadraticCurveTo(0, r * 0.92, -r * 0.72, r * 0.18);
      ctx.lineTo(-r * 0.78, -r * 0.5);
      ctx.closePath(); ctx.stroke();
      break;
    case 'lock':
      ctx.roundRect(-r * 0.68, -r * 0.08, r * 1.36, r * 0.96, r * 0.2); ctx.stroke();
      ctx.beginPath(); ctx.arc(0, -r * 0.08, r * 0.42, Math.PI, 0); ctx.stroke();
      break;
    case 'key':
      ctx.arc(-r * 0.35, 0, r * 0.42, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(r * 0.07, 0); ctx.lineTo(r * 0.85, 0);
      ctx.moveTo(r * 0.55, 0); ctx.lineTo(r * 0.55, r * 0.35);
      ctx.moveTo(r * 0.82, 0); ctx.lineTo(r * 0.82, r * 0.35); ctx.stroke();
      break;
    case 'bank':
      ctx.roundRect(-r * 0.88, -r * 0.56, r * 1.76, r * 1.12, r * 0.2); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(-r * 0.88, -r * 0.12); ctx.lineTo(r * 0.88, -r * 0.12); ctx.stroke();
      break;
    case 'person':
      ctx.arc(0, -r * 0.36, r * 0.34, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.arc(0, r * 0.82, r * 0.68, Math.PI * 1.15, Math.PI * 1.85); ctx.stroke();
      break;
    case 'house':
      ctx.moveTo(-r * 0.82, -r * 0.05); ctx.lineTo(0, -r * 0.82); ctx.lineTo(r * 0.82, -r * 0.05);
      ctx.moveTo(-r * 0.58, -r * 0.2); ctx.lineTo(-r * 0.58, r * 0.78); ctx.lineTo(r * 0.58, r * 0.78); ctx.lineTo(r * 0.58, -r * 0.2);
      ctx.stroke();
      break;
    case 'medical':
      ctx.moveTo(0, -r * 0.72); ctx.lineTo(0, r * 0.72);
      ctx.moveTo(-r * 0.72, 0); ctx.lineTo(r * 0.72, 0); ctx.stroke();
      break;
    case 'doc':
      ctx.moveTo(-r * 0.62, -r * 0.85); ctx.lineTo(r * 0.28, -r * 0.85); ctx.lineTo(r * 0.65, -r * 0.48);
      ctx.lineTo(r * 0.65, r * 0.85); ctx.lineTo(-r * 0.62, r * 0.85); ctx.closePath();
      ctx.moveTo(-r * 0.32, -r * 0.15); ctx.lineTo(r * 0.35, -r * 0.15);
      ctx.moveTo(-r * 0.32, r * 0.28); ctx.lineTo(r * 0.22, r * 0.28); ctx.stroke();
      break;
    case 'search':
      ctx.arc(-r * 0.18, -r * 0.18, r * 0.54, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(r * 0.24, r * 0.24); ctx.lineTo(r * 0.78, r * 0.78); ctx.stroke();
      break;
    case 'eye':
      ctx.moveTo(-r * 0.9, 0); ctx.quadraticCurveTo(0, -r * 0.78, r * 0.9, 0);
      ctx.quadraticCurveTo(0, r * 0.78, -r * 0.9, 0); ctx.stroke();
      ctx.beginPath(); ctx.arc(0, 0, r * 0.25, 0, Math.PI * 2); ctx.fill();
      break;
    case 'chat':
      ctx.roundRect(-r * 0.85, -r * 0.65, r * 1.7, r * 1.12, r * 0.3); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(-r * 0.35, r * 0.47); ctx.lineTo(-r * 0.6, r * 0.85); ctx.lineTo(0, r * 0.47); ctx.stroke();
      break;
    case 'link':
      ctx.roundRect(-r * 0.88, -r * 0.32, r * 0.96, r * 0.64, r * 0.32); ctx.stroke();
      ctx.beginPath(); ctx.roundRect(-r * 0.08, -r * 0.32, r * 0.96, r * 0.64, r * 0.32); ctx.stroke();
      break;
    case 'calc':
      ctx.roundRect(-r * 0.72, -r * 0.85, r * 1.44, r * 1.7, r * 0.2); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(-r * 0.4, -r * 0.4); ctx.lineTo(r * 0.4, -r * 0.4);
      ctx.moveTo(-r * 0.35, r * 0.15); ctx.lineTo(-r * 0.05, r * 0.15);
      ctx.moveTo(r * 0.05, r * 0.15); ctx.lineTo(r * 0.35, r * 0.15);
      ctx.moveTo(-r * 0.35, r * 0.5); ctx.lineTo(r * 0.35, r * 0.5); ctx.stroke();
      break;
    case 'globe':
      ctx.arc(0, 0, r * 0.85, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(0, 0, r * 0.42, r * 0.85, 0, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(-r * 0.85, 0); ctx.lineTo(r * 0.85, 0); ctx.stroke();
      break;
    default:
      ctx.arc(0, 0, r * 0.45, 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();
}

export function drawChatBubble(text, side, x, y, maxW, k, typed = 1, o = {}) {
  if (k <= 0.01) return { w: 0, h: 0 };
  const px = o.px || 54;
  const lh = Math.round(px * 1.24);
  const lines = wrapLines(text, maxW - 64, px, 500, 'Inter');
  ctx.save(); setFont(px, 500, 'Inter');
  const contentW = Math.max(...lines.map((l) => ctx.measureText(l).width));
  ctx.restore();
  const bw = Math.min(maxW, Math.max(260, contentW + 68));
  const bh = lines.length * lh + 38;
  const bx = side === 'r' ? x + maxW - bw : x;
  const by = y + (1 - k) * 18;

  if (o.label) {
    T(o.label, side === 'r' ? bx + bw : bx, by - 14, {
      px: 44, w: 700, color: o.labelColor || C.muted, align: side === 'r' ? 'right' : 'left',
      alpha: k, bg: o.pageBg || C.bg, tag: 'chat-label',
    });
  }

  ctx.save();
  ctx.globalAlpha *= k;
  const bg = side === 'r' ? C.acc : (o.aiBg || C.surf);
  ctx.shadowColor = 'rgba(31,43,56,0.10)'; ctx.shadowBlur = 20; ctx.shadowOffsetY = 6;
  rrect(bx, by, bw, bh, side === 'r' ? [26, 26, 8, 26] : [26, 26, 26, 8]);
  ctx.fillStyle = bg; ctx.fill();
  ctx.shadowColor = 'transparent';
  if (side !== 'r') {
    ctx.lineWidth = 2.5; ctx.strokeStyle = o.aiStroke || C.line2; ctx.stroke();
  }
  ctx.restore();

  let charsLeft = Math.floor(text.length * clamp(typed));
  const txtCol = side === 'r' ? '#FFFFFF' : C.ink;
  const box = { x: bx, y: by, w: bw, h: bh };
  lines.forEach((ln, i) => {
    const shown = ln.slice(0, Math.max(0, charsLeft));
    charsLeft -= ln.length + 1;
    if (shown) {
      T(shown, bx + 34, by + 20 + lh * 0.52 + i * lh, {
        px, w: 500, color: txtCol, baseline: 'middle', alpha: k, bg, tag: 'chat-text', container: box,
      });
    }
  });
  return { w: bw, h: bh, x: bx, y: by };
}

// Word-cue finder: returns beat-local time of cue phrase (with -0.12s anticipation)
const normW = (s) => String(s).toLowerCase().normalize('NFD').replace(/[^a-z0-9]/g, '');
export function cueTime(beat, phrase, fallback = 0.5) {
  const ws = beat.localWords || [];
  const cs = String(phrase).split(/\s+/).map(normW).filter(Boolean);
  for (let i = 0; i < ws.length; i++) {
    if (cs.every((c, j) => ws[i + j] && normW(ws[i + j].w).startsWith(c))) {
      return Math.max(0, ws[i].s - 0.12);
    }
  }
  return fallback;
}
