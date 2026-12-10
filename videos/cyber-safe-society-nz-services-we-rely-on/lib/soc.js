// Scene helpers for the cyber-safe-society-nz videos (on top of style.js + extra.js).
// Layout rules: content stays inside y 60..790 (captions and player controls sit below), body >= 36 px,
// titles >= 44 px, source + date line 32 px at y ~770, one focal point per scene.
import * as S from './style.js';
import { T } from '../scenes/timing.js';
export const CH = ['Why it matters', 'Shared systems', 'Borrowed devices', 'Reporting helps', 'This week'];
const norm = (w) => w.toLowerCase().replace(/[’']/g, '').replace(/[^\w$%]+/g, '');
// at('s03', 'up from') -> scene-local start time (s) of that phrase in the narration. Throws if absent,
// so a script edit that removes a cue word breaks the build instead of mistiming a card.
export function at(scene, phrase, nth = 0) {
	const want = phrase.split(/\s+/).map(norm);
	const words = T[scene].clips.flatMap((c) => c.words);
	let hit = 0;
	for (let i = 0; i + want.length <= words.length; i++) {
		if (want.every((w, k) => norm(words[i + k][0]) === w)) { if (hit++ === nth) return words[i][1]; }
	}
	throw new Error(`cue "${phrase}" not in ${scene}`);
}
export const dur = (scene) => T[scene].dur;
// Top band: eyebrow (chapter), title, chapter pills top-right
export function header(t, chapter, title, o = {}) {
	const p = S.ease.out(S.seg(t, 0, 0.4));
	S.text(`${o.chapters ? o.chapters[chapter - 1] : CH[chapter - 1]}`.toUpperCase(), 120, 92, { size: 30, color: S.C.accent, alpha: p, bg: S.C.bg });
	if (title) S.text(title, 120, 172, { kind: 'display', size: o.size || 64, color: S.C.ink, alpha: p, bg: S.C.bg, maxW: 1500 });
	const ctx = S.getCtx();
	// (no progress dots: one header pattern across the four lessons)
}
// Source + date line in the reserved band (STANDARDS 1): 32 px, darkest body ink, x 120, baseline 770.
// Band y 728-800 is kept clear of all other content; scene content ends by y 712.
export function source(str, t, t0 = 0.6, alpha = 1) {
	S.text(str, 120, 772, { kind: 'bodyReg', size: 42, color: S.C.ink, maxW: 1680, alpha: alpha * S.ease.out(S.seg(t, t0, t0 + 0.5)), bg: S.C.bg, tag: 'source' });
}
export const pop = (t, t0, d = 0.55) => S.ease.out(S.seg(t, t0, t0 + d));
// count-up number with thousands separators
export function count(t, t0, t1, to) { return Math.round(to * S.ease.out(S.seg(t, t0, t1))).toLocaleString('en-NZ'); }
// round 3 (Kev steer, per-frame boundary check): fade the whole frame to the cream background over the last
// 0.4 s of the scene, so no join is a hard cut (photo/dark panel -> cream, or a full slide -> an empty one).
export function endFade(t, D, d = 0.3) { // round 4: 0.3 s (course-wide)
	const p = S.ease.inOut(S.seg(t, D - d, D));
	if (p <= 0) return;
	const ctx = S.getCtx();
	ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = p; ctx.fillStyle = S.C.bg; ctx.fillRect(0, 0, S.W, S.H); ctx.restore();
}
