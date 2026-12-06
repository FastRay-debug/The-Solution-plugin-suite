// The Pit Wall's look-inside engines, without a browser: all four build - from their real 3D parts (packaging/models3d/pw_*.glb,
// loaded here exactly as the plug-in loads them) and the code-built stand-ins - every part is named once and sits inside the unit,
// and EXPLODE moves every part out (and back). The V8 works with its intake plenum missing and with it there. The shipped
// parts are light (1024 px WebP textures, meshopt). No real makes or brands on any part.   node tests/pitengine_test.mjs
globalThis.self = globalThis; globalThis.createImageBitmap = async () => ({ width: 1, height: 1, close() {} });   // GLTFLoader in Node: textures aren't needed
import fs from 'fs';
import { buildEngine, explodeAt, assembleReal, realIds, REAL, ENGINES } from '../UI/stage3d/pitengine.js';
import * as THREE from '../UI/stage3d/node_modules/three/build/three.module.js';
import { GLTFLoader } from '../UI/stage3d/node_modules/three/examples/jsm/loaders/GLTFLoader.js';
import { MeshoptDecoder } from '../UI/stage3d/node_modules/three/examples/jsm/libs/meshopt_decoder.module.js';
let checks = 0, failed = 0;
const expect = (ok, msg) => { checks++; if (!ok) { failed++; console.log('FAIL:', msg); } };
const BRANDS = /mazda|wankel|tesla|garrett|borg|holley|chevy|chevrolet|hemi|mopar|ford|weiand|blower ?shop|bmw|porsche|ferrari|toyota|nissan|honda|edelbrock|precision|ls[0-9]|coyote/i;
expect(ENGINES.length === 4 && ENGINES.map(e => e[0]).join() === 'v8,rotary,electric,drag', 'four engines: twin-turbo V8, rotary, electric, supercharged drag');
const box = new THREE.Box3(), c = new THREE.Vector3();
function checkEngine(eng, name, minParts) {
  const parts = eng.userData.parts, labels = parts.map(p => p.userData.label).filter(Boolean);
  eng.updateMatrixWorld(true);
  expect(parts.length >= minParts && labels.length >= minParts, `${name}: at least ${minParts} parts, named (${parts.length} parts, ${labels.length} labels)`);
  expect(new Set(labels).size === labels.length, `${name}: every label once`);
  expect(labels.includes('FACEPLATE'), `${name}: the faceplate comes off first`);
  expect(!labels.some(l => BRANDS.test(l)), `${name}: no real makes or brands`);
  let tris = 0; eng.traverse(o => { if (o.isMesh) { const g = o.geometry; tris += (g.index ? g.index.count : g.attributes.position.count) / 3; } });
  expect(tris > 2000 && tris < 800000, `${name}: a real model (${Math.round(tris)} triangles)`);
  // assembled: everything inside the unit's box (1.06 x 0.6 x 1.0 around the chassis)
  explodeAt(parts, 0); eng.updateMatrixWorld(true);
  const homes = parts.map(p => box.setFromObject(p).getCenter(new THREE.Vector3()));
  const outside = parts.filter(p => { box.setFromObject(p); return box.min.x < -0.56 || box.max.x > 0.56 || box.min.y < -0.1 || box.max.y > 0.56 || box.min.z < -0.5 || box.max.z > 0.52; }).map(p => p.userData.label || '(module)');
  expect(outside.length === 0, `${name}: assembled, it all fits in the unit (${outside.join(', ')})`);
  // exploded: every part moves at least 4 cm; parts fly apart (centres spread further than assembled)
  explodeAt(parts, 1); eng.updateMatrixWorld(true);
  const moved = parts.map((p, i) => box.setFromObject(p).getCenter(c).distanceTo(homes[i]));
  expect(Math.min(...moved) >= 0.04, `${name}: every part moves when exploded (least ${Math.min(...moved).toFixed(3)} m)`);
  const spread = (pts) => { const m = pts.reduce((a, p) => a.add(p), new THREE.Vector3()).divideScalar(pts.length); return pts.reduce((a, p) => a + p.distanceTo(m), 0) / pts.length; };
  const ex = parts.map(p => box.setFromObject(p).getCenter(new THREE.Vector3()));
  expect(spread(ex) > spread(homes) * 1.3, `${name}: the parts fly apart (spread ${spread(homes).toFixed(3)} -> ${spread(ex).toFixed(3)} m)`);
  explodeAt(parts, 0); eng.updateMatrixWorld(true);
  expect(parts.every((p, i) => box.setFromObject(p).getCenter(c).distanceTo(homes[i]) < 1e-6), `${name}: and goes back together`);
  return labels;
}
// the code-built engines (when the 3D models aren't installed)
for (const [kind, name] of ENGINES) {
  const eng = buildEngine(kind);
  expect(eng.userData.kind === kind && !eng.userData.real, `${name} (code-built): builds`);
  checkEngine(eng, name + ' (code-built)', 8);
}
// the real engines, from the shipped parts
const DIR = new URL('../packaging/models3d/', import.meta.url);
const loader = new GLTFLoader(); loader.setMeshoptDecoder(MeshoptDecoder);
const load = (id) => { const f = new URL(id + '.glb', DIR); if (!fs.existsSync(f)) return Promise.resolve(null);
  const b = fs.readFileSync(f); return new Promise((res) => loader.parse(b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength), '', (g) => res(g.scene), () => res(null))); };
function webpSize(buf) {      // width x height of a WebP image (VP8 / VP8L / VP8X)
  const t = buf.toString('ascii', 12, 16);
  if (t === 'VP8X') return [1 + buf.readUIntLE(24, 3), 1 + buf.readUIntLE(27, 3)];
  if (t === 'VP8 ') return [buf.readUInt16LE(26) & 0x3fff, buf.readUInt16LE(28) & 0x3fff];
  if (t === 'VP8L') { const b = buf.readUInt32LE(21); return [1 + (b & 0x3fff), 1 + ((b >> 14) & 0x3fff)]; }
  return [0, 0];
}
let total = 0;
const shipped = fs.readdirSync(DIR).filter(f => /^pw_.*\.glb$/.test(f));
const wanted = [...new Set(Object.values(REAL).flat().filter(s => !s.optional).map(s => s.id))];
expect(wanted.length === 19 && wanted.every(id => shipped.includes(id + '.glb')), `all 19 engine parts are in packaging/models3d (${shipped.length} pw_*.glb there)`);
for (const f of shipped) {
  const b = fs.readFileSync(new URL(f, DIR)); total += b.length;
  const jl = b.readUInt32LE(12), j = JSON.parse(b.toString('utf8', 20, 20 + jl)), bin = b.subarray(20 + jl + 8);
  const used = j.extensionsUsed || [], imgs = (j.images || []).map(im => { const v = j.bufferViews[im.bufferView]; return { mime: im.mimeType, size: webpSize(bin.subarray(v.byteOffset || 0, (v.byteOffset || 0) + v.byteLength)) }; });
  expect(used.includes('EXT_meshopt_compression') && used.includes('EXT_texture_webp'), `${f}: meshopt + WebP`);
  expect(imgs.length > 0 && imgs.every(im => im.mime === 'image/webp' && Math.max(...im.size) <= 1024 && Math.min(...im.size) > 0), `${f}: textures 1024 px WebP (${imgs.map(im => im.size.join('x')).join(', ')})`);
  expect(b.length < 2.5e6, `${f}: light enough to ship (${(b.length / 1e6).toFixed(2)} MB)`);
}
expect(total < 30e6, `engine parts: ${(total / 1e6).toFixed(1)} MB in all`);
console.log(`(engine parts: ${shipped.length} files, ${(total / 1e6).toFixed(1)} MB)`);
const cache = {};
for (const [kind, name] of ENGINES) {
  const ids = realIds(kind), scenes = {};
  for (const id of ids) scenes[id] = cache[id] || (cache[id] = await load(id));
  const eng = assembleReal(kind, scenes);
  expect(!!eng && eng.userData.real, `${name}: built from its real parts`);
  if (!eng) continue;
  expect(REAL[kind].filter(s => !s.optional).every(s => eng.userData.ids.includes(s.id)), `${name}: every real part is in it (${eng.userData.ids.join(', ')})`);
  const labels = checkEngine(eng, name + ' (real)', 5);
  { let t = 0; eng.traverse(o => { if (o.isMesh) t += o.geometry.index.count / 3; }); console.log(`${name}: real parts ${eng.userData.ids.join(" ")} (${Math.round(t / 1000)}k triangles)`); }
  REAL[kind].filter(s => scenes[s.id]).forEach(s => expect(labels.includes(s.label), `${name}: ${s.label} is named`));
  // without one of its parts it can't be the real engine: the code-built one stands in
  const short = Object.assign({}, scenes, { [REAL[kind][0].id]: null });
  expect(assembleReal(kind, short) === null, `${name}: a missing part means the code-built engine stands in`);
}
// the V8's intake plenum: works without it (4 real parts) and drops in when it turns up (a stand-in model here)
{
  const ids = realIds('v8'), scenes = {}; for (const id of ids) scenes[id] = cache[id] || null;
  const plenumShipped = !!scenes.pw_v8_plenum;
  const without = assembleReal('v8', Object.assign({}, scenes, { pw_v8_plenum: null }));
  expect(!!without && without.userData.missing.includes('pw_v8_plenum') && !without.userData.parts.some(p => p.userData.label === 'INTAKE PLENUM')
    && new Set(without.userData.ids).size === 4, 'TWIN-TURBO V8: fine without the intake plenum (4 real parts)');
  if (without) checkEngine(without, 'TWIN-TURBO V8 (no plenum)', 5);
  const stand = scenes.pw_v8_plenum || cache.pw_v8_intercooler.clone(true);
  const withP = assembleReal('v8', Object.assign({}, scenes, { pw_v8_plenum: stand }));
  expect(!!withP && withP.userData.ids.includes('pw_v8_plenum') && withP.userData.parts.some(p => p.userData.label === 'INTAKE PLENUM'), `TWIN-TURBO V8: the intake plenum drops in${plenumShipped ? '' : ' (stand-in model)'}`);
  if (withP) {
    checkEngine(withP, 'TWIN-TURBO V8 (with plenum)', 6);
    explodeAt(withP.userData.parts, 0); withP.updateMatrixWorld(true);
    const pl = withP.userData.parts.find(p => p.userData.label === 'INTAKE PLENUM'), bl = withP.userData.parts.find(p => p.userData.label === 'ENGINE BLOCK');
    const bp = new THREE.Box3().setFromObject(pl), bb = new THREE.Box3().setFromObject(bl);
    expect(bp.min.y > bb.min.y + 0.15 && Math.abs((bp.min.x + bp.max.x) / 2) < 0.02, 'TWIN-TURBO V8: the plenum sits on top of the block, in the middle');
  }
}
console.log(`Pit Wall engines: ${checks} checks, ${failed} failed`);
process.exit(failed ? 1 : 0);
