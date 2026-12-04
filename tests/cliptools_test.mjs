// node tests/cliptools_test.mjs - the video tools' picture logic (UI/stage3d/cliptools.js)
import * as T from '../UI/stage3d/cliptools.js';
let checks = 0, failed = 0;
const expect = (c, m) => { checks++; if (!c) { failed++; console.log('  FAIL: ' + m); } };
// auto-edit: three sources, cuts every 2 s over 12 s -> sources in turn, each carrying on where it left off; a short one restarts
const plan = T.editPlan([0, 2, 4, 6, 8, 10], 12, [20, 20, 3]);
expect(plan.length === 6 && plan.map(p => p.src).join('') === '012012', 'cuts take the sources in turn');
expect(plan[3].from === 2 && plan[4].from === 2, 'each source carries on where it left off');
expect(plan[5].from === 0 || plan[5].from === 1, 'a source too short for the next shot starts over');
expect(T.shotAt(plan, 7.5).src === 0 && Math.abs(T.shotAt(plan, 7.5).time - 3.5) < 1e-9, 'shotAt finds the shot and the time inside the footage');
expect(T.editPlan([0.5, 3], 5, [10])[0].t0 === 0, 'the first shot starts at 0 even if the first cut is later');
// hits and drops
expect(T.pulse([1, 2], 1.0) === 1 && T.pulse([1, 2], 1.075) > 0.45 && T.pulse([1, 2], 1.2) === 0 && T.pulse([1, 2], 0.99) === 0, 'a hit punches for 0.15 s from its moment, never before');
// level per frame
const env = [0, 0.5, 1, 0.25];
expect(T.levelAt(env, 2, 1.0) === 1 && T.levelAt(env, 2, 0.6) === 0.5 && T.levelAt(env, 2, 99) === 0.25, 'level at a time, relative to the loudest frame');
// auto vertical: motion on the right of the frame pulls the crop right, gently
const W = 64, H = 36, a = new Float32Array(W * H), b = new Float32Array(W * H);
for (let y = 0; y < H; y++) for (let x = 48; x < 56; x++) b[y * W + x] = 255;
const c = T.centreOf(b, a, W, H); expect(c > 0.75 && c < 0.88, 'motion centre on the right (' + c.toFixed(2) + ')');
const still = T.centreOf(b, b, W, H); expect(still > 0.75 && still < 0.88, 'a still shot: the brightest part (' + still.toFixed(2) + ')');
const path = T.smoothPath([0.5, 0.9, 0.9, 0.9, 0.9, 0.9, 0.9, 0.9], 0.25);
expect(path.x.every((x, i) => i === 0 || Math.abs(x - path.x[i - 1]) <= 0.35 * 0.25 + 1e-9) && path.x[7] > 0.8, 'the crop glides (never faster than 0.35 of the width a second) and gets there');
const r = T.cropRect(1920, 1080, 1080, 1920, 1.0);
expect(Math.abs(r.w - 607.5) < 1e-6 && r.h === 1080 && Math.abs(r.x + r.w - 1920) < 1e-6, '9:16 crop of 16:9 footage stays inside the picture at the edge');
expect(Math.abs(T.cropRect(1920, 1080, 1080, 1920, 0.5).x - 656.25) < 1e-6, 'centred crop by default');
// battle
const bo = T.battleOrder(10, 2); expect(bo.length === 4 && bo[1].label === 'BEAT B' && bo[3].t1 === 40, 'battle: A, B, A, B, 10 s each');
// type beat factory: only what you typed / what The Crate knows; tag list fits the 500-character limit
const tb = T.typeBeatText({ name: 'Night Drive', bpm: 140.2, key: 'F# minor', tags: 'dark, bouncy, 808', style: '', producer: 'Dat Boy Fast' });
expect(tb.title === 'Dark Bouncy Type Beat - "Night Drive" | 140 BPM', 'title from mood + name + tempo: ' + tb.title);
expect(tb.description.includes('prod. by Dat Boy Fast') && tb.description.includes('Key: F# minor'), 'description has the producer and key');
expect(tb.tags.includes('dark type beat') && tb.tags.includes('140 bpm') && new Set(tb.tags).size === tb.tags.length, 'tags: mood type beat, tempo, no repeats');
const tb2 = T.typeBeatText({ name: 'X', bpm: 90, tags: Array.from({ length: 80 }, (_, i) => 'word' + i).join(','), style: 'Some Artist' });
expect(tb2.title.startsWith('Some Artist Type Beat') && tb2.tags.join(',').length <= 500, 'the style you typed leads the title; tags stay under 500 characters');
console.log(`\n${checks} checks, ${failed} failed`); process.exit(failed ? 1 : 0);
