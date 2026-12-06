// Billet Audio Works - the Umi & Kyo cartoon cast as track creatures for the 3D space (Node, free tools: @gltf-transform, MIT).
// Each character (<name>.glb from Ryzen9Tower: ComfyUI image-to-3D, about 40 MB) is:
//   1. cleaned: loose floating bits dropped (pieces under 2% of the faces that don't touch the body)
//   2. thinned to about 25k triangles (meshopt simplify, keeps the look) - a session can have dozens of tracks
//   3. stood on the floor, centred, 1 unit tall (the plug-in sizes it like the creature it replaces)
//   4. shrunk for shipping: 512 px WebP textures + meshopt geometry
// Output: cast_<name>.glb (e.g. cast_umi.glb), served to the plug-in as /models3d/cast_umi.glb (installer part "3D models").
// Usage: node prepare_cast.mjs <folder of character .glb> <output folder (packaging/models3d)> [log file]
// Needs: npm i @gltf-transform/core @gltf-transform/extensions @gltf-transform/functions meshoptimizer sharp
import fs from 'fs'; import path from 'path';
import { NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
import { prune, dedup, weld, reorder, quantize, meshopt, textureCompress, simplify, transformMesh } from '@gltf-transform/functions';
import { MeshoptEncoder, MeshoptDecoder, MeshoptSimplifier } from 'meshoptimizer';
import sharp from 'sharp';

const [src, dst, logPath] = process.argv.slice(2);
if (!src || !dst) { console.log('Usage: node prepare_cast.mjs <characters folder> <output folder> [log]'); process.exit(1); }
fs.mkdirSync(dst, { recursive: true });
const logFile = logPath || path.join(dst, 'prepare_cast log.txt');
const log = (...a) => { const s = new Date().toISOString().replace('T', ' ').slice(0, 19) + '  ' + a.join(' '); console.log(s); fs.appendFileSync(logFile, s + '\n'); };
const TRIS = 25000, TEX = 512;

function dropLoose(prim) {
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
  const drop = new Set([...faces.keys()].filter(r => !attached.has(r))); if (!drop.size) return 0;
  const keep = []; let dropped = 0;
  for (let f = 0; f < nf; f++) { if (drop.has(find(I[3*f]))) { dropped++; continue; } keep.push(I[3*f], I[3*f+1], I[3*f+2]); }
  idx.setArray(nv > 65535 ? new Uint32Array(keep) : new Uint16Array(keep)); return dropped;
}

await MeshoptEncoder.ready; await MeshoptDecoder.ready; await MeshoptSimplifier.ready;
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ 'meshopt.decoder': MeshoptDecoder, 'meshopt.encoder': MeshoptEncoder });
const files = fs.readdirSync(src).filter(f => f.toLowerCase().endsWith('.glb') && !/_\d{5}\.glb$/i.test(f)).sort();
log(`=== ${files.length} characters from ${src}`);
let ok = 0;
for (const f of files) {
  const name = path.basename(f, '.glb').toLowerCase().replace(/[^a-z0-9_]/g, '_');
  try {
    const doc = await io.read(path.join(src, f));
    let faces0 = 0, dropped = 0;
    for (const mesh of doc.getRoot().listMeshes()) for (const prim of mesh.listPrimitives()) { faces0 += (prim.getIndices()?.getCount() || 0) / 3; dropped += dropLoose(prim); }
    await doc.transform(prune(), dedup(), weld());
    const ratio = Math.min(1, TRIS / Math.max(1, faces0 - dropped));
    await doc.transform(simplify({ simplifier: MeshoptSimplifier, ratio, error: 0.004 }));
    // bake every node's transform, then stand it on the floor, centred, 1 unit tall
    let lo = [1e9,1e9,1e9], hi = [-1e9,-1e9,-1e9];
    const scene = doc.getRoot().listScenes()[0];
    const nodes = []; scene.traverse(n => { if (n.getMesh()) nodes.push(n); });
    for (const n of nodes) transformMesh(n.getMesh(), n.getWorldMatrix());
    for (const n of doc.getRoot().listNodes()) { n.setTranslation([0,0,0]); n.setRotation([0,0,0,1]); n.setScale([1,1,1]); }
    for (const mesh of doc.getRoot().listMeshes()) for (const prim of mesh.listPrimitives()) { const P = prim.getAttribute('POSITION').getArray();
      for (let i = 0; i < P.length; i += 3) for (let a = 0; a < 3; a++) { lo[a] = Math.min(lo[a], P[i+a]); hi[a] = Math.max(hi[a], P[i+a]); } }
    const k = 1 / Math.max(1e-6, hi[1] - lo[1]), cx = (lo[0] + hi[0]) / 2, cz = (lo[2] + hi[2]) / 2;
    for (const mesh of doc.getRoot().listMeshes()) transformMesh(mesh, [k,0,0,0, 0,k,0,0, 0,0,k,0, -cx*k, -lo[1]*k, -cz*k, 1]);
    let faces1 = 0; for (const mesh of doc.getRoot().listMeshes()) for (const prim of mesh.listPrimitives()) faces1 += (prim.getIndices()?.getCount() || 0) / 3;
    await doc.transform(textureCompress({ encoder: sharp, targetFormat: 'webp', resize: [TEX, TEX], quality: 82 }), reorder({ encoder: MeshoptEncoder }), quantize(), meshopt({ encoder: MeshoptEncoder, level: 'medium' }), prune());
    const out = path.join(dst, 'cast_' + name + '.glb');
    await io.write(out, doc);
    log(`${name}: ${Math.round(faces0)} -> ${Math.round(faces1)} faces (${dropped} loose dropped), ${((hi[0]-lo[0])*k).toFixed(2)} x 1 x ${((hi[2]-lo[2])*k).toFixed(2)}, ${(fs.statSync(out).size / 1048576).toFixed(2)} MB`);
    ok++;
  } catch (e) { log(`${name}: FAILED - ${e.message}`); }
}
log(`=== done: ${ok} of ${files.length}`);
