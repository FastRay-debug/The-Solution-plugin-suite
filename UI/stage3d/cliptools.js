// The Solution - video tools for The Crate's promo clips (4 Dec 2026). The timing (cuts on the beat grid, drops, hit points,
// level per frame, each stem's level) comes from the plug-in with the clip's sound (Source/ClipTools.h); this file turns it into
// the picture: which piece of which footage plays when, the punch on a hit, the flash on a drop, where a 9:16 crop sits in wide
// footage (following the action), the battle clip's running order and the type beat factory's title / description / tags.
// Pure functions except analyseMotion (reads frames of a <video>). Tested by tests/cliptools_test.mjs.

// ---- auto-edit: the footage cut on the cut list. Each cut takes the next source in turn and carries on from where that source
// left off, so no shot repeats until a source runs out (then it starts over). Returns [{ t0, t1, src, from }].
export function editPlan(cuts, sec, durations) {
  const n = durations.length, plan = [];
  if (!n) return plan;
  const pos = durations.map(() => 0), list = (cuts && cuts.length ? cuts : [0]).filter((c) => c >= 0 && c < sec);
  if (list[0] !== 0) list.unshift(0);
  for (let i = 0; i < list.length; i++) {
    const t0 = list[i], t1 = i + 1 < list.length ? list[i + 1] : sec, len = t1 - t0, src = i % n, d = durations[src] || 0;
    if (pos[src] + len > d) pos[src] = 0;                       // ran out: from the top of that footage again
    plan.push({ t0, t1, src, from: Math.min(pos[src], Math.max(0, d - len)) });
    pos[src] += len;
  }
  return plan;
}
export function shotAt(plan, t) {
  let lo = 0, hi = plan.length - 1;
  while (lo < hi) { const m = (lo + hi + 1) >> 1; if (plan[m].t0 <= t) lo = m; else hi = m - 1; }
  const s = plan[lo]; return s ? { src: s.src, time: s.from + (t - s.t0), index: lo } : null;
}

// ---- a hit's punch / a drop's flash: 1 at the moment, falling to 0 over `len` seconds (0 before it)
export function pulse(times, t, len = 0.15) {
  let best = 0;
  for (const h of times || []) { const d = t - h; if (d >= 0 && d < len) best = Math.max(best, 1 - d / len); if (h > t) break; }
  return best;
}

// level per frame -> 0..1 (relative to the loudest frame) at time t
export function levelAt(env, fps, t) {
  if (!env || !env.length) return 0;
  const top = env._top ?? (env._top = Math.max(1e-6, ...env));
  const i = Math.min(env.length - 1, Math.max(0, Math.floor(t * fps)));
  return env[i] / top;
}

// ---- auto vertical: where the action is across a wide picture (0..1 of its width), one point every `step` seconds, from how
// much each column changes between frames (motion), else where it's brightest. Reads the video at 64x36.
export async function analyseMotion(video, step = 0.25, cancelled = () => false) {
  const W = 64, H = 36, c = (typeof OffscreenCanvas !== 'undefined') ? new OffscreenCanvas(W, H) : Object.assign(document.createElement('canvas'), { width: W, height: H });
  const g = c.getContext('2d', { willReadFrequently: true }), dur = video.duration || 0, pts = [];
  const seek = (t) => new Promise((res) => { const d = () => { video.removeEventListener('seeked', d); clearTimeout(to); res(); }, to = setTimeout(d, 800); video.addEventListener('seeked', d); video.currentTime = t; });
  let prev = null;
  for (let t = 0; t < dur && !cancelled(); t += step) {
    await seek(t); g.drawImage(video, 0, 0, W, H);
    const px = g.getImageData(0, 0, W, H).data, lum = new Float32Array(W * H);
    for (let i = 0; i < W * H; i++) lum[i] = 0.299 * px[i * 4] + 0.587 * px[i * 4 + 1] + 0.114 * px[i * 4 + 2];
    pts.push(centreOf(lum, prev, W, H)); prev = lum;
  }
  return smoothPath(pts, step);
}
export function centreOf(lum, prev, W, H) {
  const col = new Float32Array(W);
  if (prev) for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) col[x] += Math.abs(lum[y * W + x] - prev[y * W + x]);
  let s = 0, sx = 0; for (let x = 0; x < W; x++) { s += col[x]; sx += col[x] * (x + 0.5); }
  if (s > W * H * 2) return sx / s / W;                                   // enough movement: follow it
  s = 0; sx = 0; for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const v = lum[y * W + x] ** 2; s += v; sx += v * (x + 0.5); }
  return s > 0 ? sx / s / W : 0.5;                                        // a still shot: the brightest part
}
// a camera that glides: at most `maxPerSec` of the width a second, eased, so the crop never jumps
export function smoothPath(pts, step, maxPerSec = 0.35) {
  if (!pts.length) return { step, x: [] };
  const out = [pts[0]], lim = maxPerSec * step;
  for (let i = 1; i < pts.length; i++) { const want = out[i - 1] + (pts[i] - out[i - 1]) * 0.5; out.push(out[i - 1] + Math.max(-lim, Math.min(lim, want - out[i - 1]))); }
  return { step, x: out };
}
export function pathAt(path, t) {
  if (!path || !path.x.length) return 0.5;
  const f = t / path.step, i = Math.max(0, Math.min(path.x.length - 1, Math.floor(f))), j = Math.min(path.x.length - 1, i + 1), a = Math.max(0, Math.min(1, f - i));
  return path.x[i] * (1 - a) + path.x[j] * a;
}
// the source rectangle of a cover crop that keeps `centre` (0..1 across the source) in frame
export function cropRect(srcW, srcH, dstW, dstH, centre = 0.5) {
  const s = Math.max(dstW / srcW, dstH / srcH), w = dstW / s, h = dstH / s;
  const x = Math.max(0, Math.min(srcW - w, centre * srcW - w / 2)), y = (srcH - h) / 2;
  return { x, y, w, h };
}

// ---- beat battle clip: A, then B, then A / B again for the vote - [{ t0, t1, beat: 0 | 1, label }]
export function battleOrder(secEach, rounds = 1) {
  const out = []; let t = 0;
  for (let r = 0; r < rounds; r++) for (const b of [0, 1]) { out.push({ t0: t, t1: t + secEach, beat: b, label: 'BEAT ' + 'AB'[b] }); t += secEach; }
  return out;
}

// ---- type beat factory: a title, a description and tags from what The Crate knows about the beat. The "type beat for" name is
// whatever you type (nothing is filled in for you); your producer name and tag go in from your settings.
export function typeBeatText(o) {
  const clean = (s) => String(s || '').replace(/\s+/g, ' ').trim();
  const style = clean(o.style), name = clean(o.name) || 'Untitled', prod = clean(o.producer);
  const tags = clean(o.tags).split(/\s*,\s*/).filter(Boolean);
  const mood = tags.slice(0, 2).join(' ');
  const bpm = o.bpm > 0 ? Math.round(o.bpm) + ' BPM' : '', key = clean(o.key);
  const title = [style ? style + ' Type Beat' : (mood ? mood.replace(/\b\w/g, (c) => c.toUpperCase()) + ' Type Beat' : 'Type Beat'), '"' + name + '"'].join(' - ')
    + (bpm ? ' | ' + bpm : '');
  const lines = [
    '"' + name + '"' + (prod ? ' - prod. by ' + prod : ''),
    [bpm, key ? 'Key: ' + key : ''].filter(Boolean).join(' | '),
    tags.length ? 'Mood: ' + tags.join(', ') : '',
    '',
    o.lease ? 'Licence: ' + clean(o.lease) : 'Licence / purchase: (add your terms and link)',
  ].filter((l, i, a) => l || (i > 0 && a[i - 1]));
  const tagList = [style && style + ' type beat', style && style + ' instrumental', ...tags.map((t) => t + ' type beat'), ...tags,
                   bpm && bpm.toLowerCase(), key && key.toLowerCase() + ' beat', 'type beat', 'instrumental', prod && prod.toLowerCase()].filter(Boolean);
  const uniq = [...new Set(tagList.map((t) => t.toLowerCase()))];
  let total = 0; const kept = uniq.filter((t) => (total += t.length + 1) <= 480);   // the common 500-character tag limit
  return { title: title.slice(0, 100), description: lines.join('\n'), tags: kept };
}

if (typeof window !== 'undefined') window.clipTools = { editPlan, shotAt, pulse, levelAt, analyseMotion, centreOf, smoothPath, pathAt, cropRect, battleOrder, typeBeatText };
