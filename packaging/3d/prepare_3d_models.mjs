// Billet Audio Works - get the clean 3D units ready for the plugins (Node, free tools: @gltf-transform, MIT).
//   1. drops loose pieces that don't touch the unit (stray bits the image-to-3D step sometimes leaves floating nearby)
//   2. shrinks it for the plugin window: meshopt geometry + 2048 px WebP textures (about 3 MB instead of 20)
// Usage: node prepare_3d_models.mjs <folder of clean .glb> <output folder> [log file]
// Needs: npm i @gltf-transform/core @gltf-transform/extensions @gltf-transform/functions meshoptimizer sharp
import fs from 'fs'; import path from 'path';
import { NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
import { prune, dedup, weld, reorder, quantize, meshopt, textureCompress } from '@gltf-transform/functions';
import { MeshoptEncoder, MeshoptDecoder } from 'meshoptimizer';
import sharp from 'sharp';

const [src, dst, logPath] = process.argv.slice(2);
const logFile = logPath || path.join(dst, 'prepare log.txt');
fs.mkdirSync(dst, { recursive: true });
const log = (...a) => { const s = new Date().toISOString().replace('T', ' ').slice(0, 19) + '  ' + a.join(' '); console.log(s); fs.appendFileSync(logFile, s + '\n'); };

// Faces of each piece (pieces joined by shared positions, so UV seams don't split them). Big pieces (2%+ of the faces,
// e.g. each deck of The Crate) always stay; a small piece stays if it sits on or near a big one (knobs, handles, feet)
// and is dropped if it floats away from everything (stray bits the image-to-3D step sometimes leaves nearby).
function dropLoose(prim, name) {
  const pos = prim.getAttribute('POSITION'), idx = prim.getIndices(); if (!pos || !idx) return 0;
  const P = pos.getArray(), I = idx.getArray(), nv = pos.getCount(), nf = I.length / 3;
  const parent = new Int32Array(nv).map((_, i) => i);
  const find = (x) => { while (parent[x] !== x) { parent[x] = parent[parent[x]]; x = parent[x]; } return x; };
  const join = (a, b) => { a = find(a); b = find(b); if (a !== b) parent[a] = b; };
  const key = new Map(); const q = 1e5;
  for (let v = 0; v < nv; v++) { const k = Math.round(P[3*v]*q) + ',' + Math.round(P[3*v+1]*q) + ',' + Math.round(P[3*v+2]*q); const o = key.get(k); if (o === undefined) key.set(k, v); else join(v, o); }
  for (let f = 0; f < nf; f++) { join(I[3*f], I[3*f+1]); join(I[3*f], I[3*f+2]); }
  const faces = new Map();
  for (let f = 0; f < nf; f++) { const r = find(I[3*f]); faces.set(r, (faces.get(r) || 0) + 1); }
  const big = new Set([...faces.entries()].filter(([, n]) => n >= nf * 0.02).map(([r]) => r));
  if (!big.size) return 0;
  let lo = [1e9,1e9,1e9], hi = [-1e9,-1e9,-1e9];
  for (let v = 0; v < nv; v++) for (let a = 0; a < 3; a++) { lo[a] = Math.min(lo[a], P[3*v+a]); hi[a] = Math.max(hi[a], P[3*v+a]); }
  const near = Math.hypot(hi[0]-lo[0], hi[1]-lo[1], hi[2]-lo[2]) * 0.015;      // "touching": within 1.5% of the unit's size
  const cell = (v) => Math.floor(P[3*v]/near) + ',' + Math.floor(P[3*v+1]/near) + ',' + Math.floor(P[3*v+2]/near);
  const grid = new Set(); for (let v = 0; v < nv; v++) if (big.has(find(v))) grid.add(cell(v));
  const nearBig = (v) => { const x = Math.floor(P[3*v]/near), y = Math.floor(P[3*v+1]/near), z = Math.floor(P[3*v+2]/near);
    for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) for (let k = -1; k <= 1; k++) if (grid.has((x+i)+','+(y+j)+','+(z+k))) return true; return false; };
  const attached = new Set(big);
  for (let v = 0; v < nv; v++) { const r = find(v); if (!attached.has(r) && nearBig(v)) attached.add(r); }
  const drop = new Set([...faces.keys()].filter(r => !attached.has(r)));
  if (!drop.size) return 0;
  const keep = []; let dropped = 0;
  for (let f = 0; f < nf; f++) { if (drop.has(find(I[3*f]))) { dropped++; continue; } keep.push(I[3*f], I[3*f+1], I[3*f+2]); }
  idx.setArray(nv > 65535 ? new Uint32Array(keep) : new Uint16Array(keep));
  log(`${name}: dropped ${drop.size} loose piece(s), ${dropped} faces`);
  return dropped;
}

await MeshoptEncoder.ready; await MeshoptDecoder.ready;
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ 'meshopt.encoder': MeshoptEncoder, 'meshopt.decoder': MeshoptDecoder });
const files = fs.readdirSync(src).filter(f => /\.glb$/i.test(f) && !/^b3d_/i.test(f));
log(`===== prepare ${files.length} model(s): ${src} -> ${dst}`);
let ok = 0;
for (const f of files) {
  const name = path.basename(f, '.glb');
  try {
    const doc = await io.read(path.join(src, f));
    for (const m of doc.getRoot().listMeshes()) for (const p of m.listPrimitives()) dropLoose(p, name);
    await doc.transform(prune(), dedup(), weld(), reorder({ encoder: MeshoptEncoder }), quantize(),
                        textureCompress({ encoder: sharp, targetFormat: 'webp', resize: [2048, 2048] }), meshopt({ encoder: MeshoptEncoder }));
    const out = path.join(dst, name + '.glb'); await io.write(out, doc);
    log(`${name}: ${(fs.statSync(path.join(src, f)).size / 1e6).toFixed(1)} MB -> ${(fs.statSync(out).size / 1e6).toFixed(1)} MB`); ok++;
  } catch (e) { log(`${name}: FAILED ${e && e.stack || e}`); }
}
log(`SUMMARY: ${ok} of ${files.length} ready in ${dst}`);
