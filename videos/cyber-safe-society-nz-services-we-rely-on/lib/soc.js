// Scene helpers for the cyber-safe-society-nz videos (on top of style.js + extra.js).
// Layout rules: content stays inside y 60..790 (captions and player controls sit below), body >= 36 px,
// titles >= 44 px, source + date line 26 px at y ~776, one focal point per scene.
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
	S.text(`${chapter}. ${o.chapters ? o.chapters[chapter - 1] : CH[chapter - 1]}`.toUpperCase(), 120, 92, { size: 30, color: S.C.accent, alpha: p, bg: S.C.bg });
	if (title) S.text(title, 120, 172, { kind: 'display', size: o.size || 64, color: S.C.ink, alpha: p, bg: S.C.bg, maxW: 1500 });
	const ctx = S.getCtx();
	for (let i = 0; i < 5; i++) {
		ctx.beginPath(); ctx.roundRect(1630 + i * 36, 74, i === chapter - 1 ? 30 : 14, 10, 5);
		ctx.fillStyle = i === chapter - 1 ? S.C.accent : S.C.lineStrong; ctx.fill();
	}
}
// Source + date line, readable (26 px), bottom of the content area
export function source(str, t, t0 = 0.6) {
	S.text(str, 120, 772, { kind: 'bodyReg', size: 26, color: S.C.ink2, alpha: S.ease.out(S.seg(t, t0, t0 + 0.5)), bg: S.C.bg, tag: 'source' });
}
export const pop = (t, t0, d = 0.55) => S.ease.out(S.seg(t, t0, t0 + d));
// count-up number with thousands separators
export function count(t, t0, t1, to) { return Math.round(to * S.ease.out(S.seg(t, t0, t1))).toLocaleString('en-NZ'); }
