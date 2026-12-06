// Billet Audio Works - The Pit Wall's look-inside engine parts, ready to ship (Node, free tools: @gltf-transform, MIT).
// Each part (pw_<engine>_<part>_try<N>_v<M>.glb, made on Ryzen9Tower one object at a time) is:
//   1. turned square: the model comes out of image-to-3D turned to its photo's camera, so the turn (yaw, pitch, roll) whose
//      bounding box is smallest is baked in - the part then sits level, its long axis along x or z (OVERRIDES fixes the odd one)
//   2. cleaned (loose floating bits dropped) and thinned to about 60k triangles (meshopt simplify, keeps the look)
//   3. sat on the floor, centred, size kept (the plug-in scales each part into its spot in the engine bay)
//   4. shrunk for shipping: 1024 px WebP textures + meshopt geometry
// The newest try/version of each part wins; the output is pw_<engine>_<part>.glb (e.g. pw_v8_plenum.glb). A part that turns up
// later (the V8 intake plenum) needs no code change: run this again and the plug-in picks it up (/models3d/pw_v8_plenum.glb).
// Usage: node prepare_engine_parts.mjs <folder of part .glb> <output folder (packaging/models3d)> [log file]
// Needs: npm i @gltf-transform/core @gltf-transform/extensions @gltf-transform/functions meshoptimizer sharp
import fs from 'fs'; import path from 'path';
import { NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
import { prune, dedup, weld, reorder, quantize, meshopt, textureCompress, dequantize, clearNodeTransform, transformMesh, simplify } from '@gltf-transform/functions';
import { MeshoptEncoder, MeshoptDecoder, MeshoptSimplifier } from 'meshoptimizer';
import sharp from 'sharp';

const [src, dst, logPath] = process.argv.slice(2);
if (!src || !dst) { console.log('Usage: node prepare_engine_parts.mjs <parts folder> <output folder> [log]'); process.exit(1); }
fs.mkdirSync(dst, { recursive: true });
const logFile = logPath || path.join(dst, 'prepare_engine_parts log.txt');
const log = (...a) => { const s = new Date().toISOString().replace('T', ' ').slice(0, 19) + '  ' + a.join(' '); console.log(s); fs.appendFileSync(logFile, s + '\n'); };
const TRIS = 60000, TEX = 1024;
// level: parts whose smallest box is not the level one (a tall blower stack on top tips the drag block): search the yaw only
// solo: keep only the part's main pieces (5%+ of its faces)
const OVERRIDES = { pw_drag_block: { level: true }, pw_ev_battery: { solo: true }, pw_drag_blower: { solo: true } };

function dropLoose(prim, solo) {           // loose pieces that float away from the part (same rule as prepare_3d_models.mjs)
  const pos = prim.getAttribute('POSITION'), idx = prim.getIndices(); if (!pos || !idx) return 0;
  const P = pos.getArray(), I = idx.getArray(), nv = pos.getCount(), nf = I.length / 3;
  const parent = new Int32Array(nv).map((_, i) => i);
  const find = (x) => { while (parent[x] !== x) { parent[x] = parent[parent[x]]; x = parent[x]; } return x; };
  const join = (a, b) => { a = find(a); b = find(b); if (a !== b) parent[a] = b; };
  const key = new Map(); const q = 1e5;
  for (let v = 0; v < nv; v++) { const k = Math.round(P[3*v]*q) + ',' + Math.round(P[3*v+1]*q) + ',' + Math.round(P[3*v+2]*q); const o = key.get(k); if (o === undefined) key.set(k, v); else join(v, o); }
  for (let f = 0; f < nf; f++) { join(I[3*f], I[3*f+1]); join(I[3*f], I[3*f+2]); }
  const faces = new Map(); for (let f = 0; f < nf; f++) { const r = find(I[3*f]); faces.set(r, (faces.get(r) || 0) + 1); }
  const big = new Set([...faces.entries()].filter(([, n]) => n >= nf * 0.02).map(([r]) => r)); if (!big.size) return 0;
  let lo = [1e9,1e9,1e9], hi = [-1e9,-1e9,-1e9];
  for (let v = 0; v < nv; v++) for (let a = 0; a < 3; a++) { lo[a] = Math.min(lo[a], P[3*v+a]); hi[a] = Math.max(hi[a], P[3*v+a]); }
  const near = Math.hypot(hi[0]-lo[0], hi[1]-lo[1], hi[2]-lo[2]) * 0.015;
  const cell = (x, y, z) => x + ',' + y + ',' + z, fl = (v, a) => Math.floor(P[3*v+a] / near);
  const grid = new Set(); for (let v = 0; v < nv; v++) if (big.has(find(v))) grid.add(cell(fl(v,0), fl(v,1), fl(v,2)));
  const nearBig = (v) => { const x = fl(v,0), y = fl(v,1), z = fl(v,2);
    for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) for (let k = -1; k <= 1; k++) if (grid.has(cell(x+i, y+j, z+k))) return true; return false; };
  const attached = new Set(big); for (let v = 0; v < nv; v++) { const r = find(v); if (!attached.has(r) && nearBig(v)) attached.add(r); }
  if (solo) for (const [r, n] of faces) if (n < nf * 0.05) attached.delete(r);     // only the main pieces (a stray plug hanging off a corner)
  const drop = new Set([...faces.keys()].filter(r => !attached.has(r))); if (!drop.size) return 0;
  const keep = []; let dropped = 0;
  for (let f = 0; f < nf; f++) { if (drop.has(find(I[3*f]))) { dropped++; continue; } keep.push(I[3*f], I[3*f+1], I[3*f+2]); }
  idx.setArray(nv > 65535 ? new Uint32Array(keep) : new Uint16Array(keep)); return dropped;
}
// R = Ry(yaw) Rx(pitch) Rz(roll), row-major 3x3
function rot(y, p, r) {
  const cy = Math.cos(y), sy = Math.sin(y), cp = Math.cos(p), sp = Math.sin(p), cr = Math.cos(r), sr = Math.sin(r);
  const m = (a, b) => { const o = []; for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) o.push(a[i*3]*b[j] + a[i*3+1]*b[3+j] + a[i*3+2]*b[6+j]); return o; };
  return m([cy,0,sy, 0,1,0, -sy,0,cy], m([1,0,0, 0,cp,-sp, 0,sp,cp], [cr,-sr,0, sr,cr,0, 0,0,1]));
}
function boxOf(P, R) { const lo = [1e9,1e9,1e9], hi = [-1e9,-1e9,-1e9];
  for (let i = 0; i < P.length; i += 3) for (let a = 0; a < 3; a++) { const v = R[a*3]*P[i] + R[a*3+1]*P[i+1] + R[a*3+2]*P[i+2]; if (v < lo[a]) lo[a] = v; if (v > hi[a]) hi[a] = v; }
  return { lo, hi, vol: (hi[0]-lo[0]) * (hi[1]-lo[1]) * (hi[2]-lo[2]) }; }
function squareUp(P, level) {          // the turn with the smallest bounding box (coarse grid, then fine)
  const D = Math.PI / 180, tilt = level ? [0] : [-24, -20, -16, -12, -8, -4, 0, 4, 8, 12, 16, 20, 24];
  let best = { vol: 1e9 };
  for (let y = 0; y < 90; y += 2) for (const p of tilt) for (const r of tilt) { const b = boxOf(P, rot(y*D, p*D, r*D)); if (b.vol < best.vol) best = { vol: b.vol, y, p, r }; }
  let { y, p, r, vol } = best; const fine = level ? [0] : [-4, -3, -2, -1, 0, 1, 2, 3, 4];
  for (let dy = -2; dy <= 2; dy += 0.5) for (const dp of fine) for (const dr of fine) { const b = boxOf(P, rot((best.y+dy)*D, (best.p+dp)*D, (best.r+dr)*D)); if (b.vol < vol) { vol = b.vol; y = best.y + dy; p = best.p + dp; r = best.r + dr; } }
  return { yaw: y, pitch: p, roll: r, R: rot(y*D, p*D, r*D) };
}

await MeshoptEncoder.ready; await MeshoptDecoder.ready; await MeshoptSimplifier.ready;
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ 'meshopt.encoder': MeshoptEncoder, 'meshopt.decoder': MeshoptDecoder });
// newest try / version of each part
const pick = new Map();
for (const f of fs.readdirSync(src).filter(f => /^pw_[a-z0-9]+_[a-z0-9]+.*\.glb$/i.test(f))) {
  const m = f.match(/^(pw_[a-z0-9]+_[a-z0-9]+?)(?:_try(\d+))?(?:_v(\d+))?\.glb$/i); if (!m) continue;
  const rank = (+(m[2] || 0)) * 1000 + (+(m[3] || 0)), id = m[1].toLowerCase();
  if (!pick.has(id) || rank >= pick.get(id).rank) pick.set(id, { f, rank });
}
log(`===== prepare ${pick.size} engine part(s): ${src} -> ${dst}`);
let ok = 0, total = 0;
for (const [id, { f }] of [...pick].sort()) {
  try {
    const doc = await io.read(path.join(src, f));
    await doc.transform(dequantize());
    for (const n of doc.getRoot().listNodes()) clearNodeTransform(n);
    // UVs a hair outside 0..1 (texture-bake rounding) stop them being packed into 16 bits: clamp them in
    for (const m of doc.getRoot().listMeshes()) for (const p of m.listPrimitives()) { const t = p.getAttribute('TEXCOORD_0'); if (!t) continue;
      const a = t.getArray().slice(); for (let i = 0; i < a.length; i++) a[i] = Math.min(1, Math.max(0, a[i])); t.setArray(a); }
    const pts = []; for (const m of doc.getRoot().listMeshes()) for (const p of m.listPrimitives()) { const a = p.getAttribute('POSITION').getArray(); for (let i = 0; i < a.length; i += 3 * 61) pts.push(a[i], a[i+1], a[i+2]); }
    const P = new Float32Array(pts), sq = squareUp(P, (OVERRIDES[id] || {}).level), R = sq.R, b = boxOf(P, R);
    const cx = (b.lo[0] + b.hi[0]) / 2, cz = (b.lo[2] + b.hi[2]) / 2;      // centred, on the floor
    const M = [R[0], R[3], R[6], 0, R[1], R[4], R[7], 0, R[2], R[5], R[8], 0, -cx, -b.lo[1], -cz, 1];   // column-major
    for (const m of doc.getRoot().listMeshes()) transformMesh(m, M);
    let dropped = 0; for (const m of doc.getRoot().listMeshes()) for (const p of m.listPrimitives()) dropped += dropLoose(p, (OVERRIDES[id] || {}).solo);
    let tris = 0; for (const m of doc.getRoot().listMeshes()) for (const p of m.listPrimitives()) tris += p.getIndices().getCount() / 3;
    await doc.transform(prune(), dedup(), weld(), simplify({ simplifier: MeshoptSimplifier, ratio: Math.min(1, TRIS / tris), error: 0.004 }),
                        reorder({ encoder: MeshoptEncoder }), quantize(),
                        textureCompress({ encoder: sharp, targetFormat: 'webp', resize: [TEX, TEX] }), meshopt({ encoder: MeshoptEncoder }));
    let after = 0; for (const m of doc.getRoot().listMeshes()) for (const p of m.listPrimitives()) after += p.getIndices().getCount() / 3;
    doc.getRoot().listNodes()[0] && doc.getRoot().listNodes()[0].setName(id);
    const out = path.join(dst, id + '.glb'); await io.write(out, doc); const sz = fs.statSync(out).size; total += sz;
    log(`${id}: ${f} ${(fs.statSync(path.join(src, f)).size / 1e6).toFixed(1)} MB -> ${(sz / 1e6).toFixed(2)} MB; turned yaw ${sq.yaw} pitch ${sq.pitch} roll ${sq.roll};`
      + ` ${(b.hi[0]-b.lo[0]).toFixed(3)} x ${(b.hi[1]-b.lo[1]).toFixed(3)} x ${(b.hi[2]-b.lo[2]).toFixed(3)} m; ${tris} -> ${after} triangles${dropped ? `; ${dropped} loose faces dropped` : ''}`); ok++;
  } catch (e) { log(`${id}: FAILED ${e && e.stack || e}`); }
}
log(`SUMMARY: ${ok} of ${pick.size} ready in ${dst}, ${(total / 1e6).toFixed(1)} MB in all`);
