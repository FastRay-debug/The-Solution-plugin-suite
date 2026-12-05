// The Pit Wall's look-inside engines, without a browser: all four build, every part is named once and sits inside the unit,
// and EXPLODE moves every part out (and back). No real makes or brands on any part.   node tests/pitengine_test.mjs
import { buildEngine, explodeAt, ENGINES } from '../UI/stage3d/pitengine.js';
import * as THREE from '../UI/stage3d/node_modules/three/build/three.module.js';
let checks = 0, failed = 0;
const expect = (ok, msg) => { checks++; if (!ok) { failed++; console.log('FAIL:', msg); } };
const BRANDS = /mazda|wankel|tesla|garrett|borg|holley|chevy|chevrolet|hemi|mopar|ford|weiand|blower ?shop|bmw|porsche|ferrari|toyota|nissan|honda|edelbrock|precision|ls[0-9]|coyote/i;
expect(ENGINES.length === 4 && ENGINES.map(e => e[0]).join() === 'v8,rotary,electric,drag', 'four engines: twin-turbo V8, rotary, electric, supercharged drag');
const box = new THREE.Box3(), c = new THREE.Vector3();
for (const [kind, name] of ENGINES) {
  const eng = buildEngine(kind), parts = eng.userData.parts, labels = parts.map(p => p.userData.label).filter(Boolean);
  eng.updateMatrixWorld(true);
  expect(eng.userData.kind === kind, `${name}: builds`);
  expect(parts.length >= 8 && labels.length >= 8, `${name}: at least 8 parts, named (${parts.length} parts, ${labels.length} labels)`);
  expect(new Set(labels).size === labels.length, `${name}: every label once`);
  expect(labels.includes('FACEPLATE'), `${name}: the faceplate comes off first`);
  expect(!labels.some(l => BRANDS.test(l)), `${name}: no real makes or brands`);
  let tris = 0; eng.traverse(o => { if (o.isMesh) { const g = o.geometry; tris += (g.index ? g.index.count : g.attributes.position.count) / 3; } });
  expect(tris > 2000 && tris < 400000, `${name}: a real model (${Math.round(tris)} triangles)`);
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
}
console.log(`Pit Wall engines: ${checks} checks, ${failed} failed`);
process.exit(failed ? 1 : 0);
