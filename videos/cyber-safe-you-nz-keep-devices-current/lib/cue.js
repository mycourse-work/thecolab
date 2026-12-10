// Word-timed cues for scenes. cue(id, phrase, n) = scene-local start time (s) of the n-th occurrence of phrase
// in scene id's narration (case and punctuation ignored). cueEnd(...) = end time of its last word.
import { TIMING } from '../scenes/timing.js';
const norm = (w) => w.toLowerCase().replace(/[’]/g, "'").replace(/^[^\w$]+|[^\w$%]+$/g, '');
function find(id, phrase, n = 0) {
	const ws = TIMING[id].words, p = phrase.split(/\s+/).map(norm);
	let hit = -1;
	for (let i = 0; i + p.length <= ws.length; i++) {
		if (p.every((x, k) => norm(ws[i + k][0]) === x)) { if (n-- === 0) { hit = i; break; } }
	}
	if (hit < 0) throw new Error(`cue not found in ${id}: "${phrase}"`);
	return [ws[hit][1], ws[hit + p.length - 1][2]];
}
export const cue = (id, phrase, n = 0) => find(id, phrase, n)[0];
export const cueEnd = (id, phrase, n = 0) => find(id, phrase, n)[1];
export const dur = (id) => TIMING[id].dur;
