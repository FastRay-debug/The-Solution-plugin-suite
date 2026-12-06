// The Pit Wall - look inside (Fast Ray's idea): under the racing-orange faceplate sits a racing engine. Pick one of four -
// twin-turbo V8, rotary, electric, supercharged drag - and blow it apart: every part flies out along its own line, labelled.
// The engines are built from real, photoreal 3D parts (made one object at a time on Ryzen9Tower, shipped in the optional
// "3D models" install: <shared>/The Solution/Models3D/pw_<engine>_<part>.glb, served at /models3d/). Each part is scaled and
// set into its spot in the unit's engine bay (REAL below). If the parts aren't installed, the code-built engines further down
// stand in (racing orange, gunmetal, chrome). No real makes, brands or logos on any part.
//   window.pitEngine.open(host, { engine, accent, lowQuality })  -> Promise<{ ok, err }>   (its own canvas + labels in `host`)
//   .setEngine('v8' | 'rotary' | 'electric' | 'drag') -> Promise   .explode(on?)  .state()  .close()
//   buildEngine(kind) (code-built), assembleReal(kind, scenes) and explodeAt(parts, e) need no browser (tests/pitengine_test.mjs).
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';

export const ENGINES = [['v8', 'TWIN-TURBO V8'], ['rotary', 'ROTARY'], ['electric', 'ELECTRIC'], ['drag', 'SUPERCHARGED DRAG']];
const ORANGE = 0xff7a1a;

function mats() {
  const M = (color, metalness, roughness, extra) => new THREE.MeshStandardMaterial(Object.assign({ color, metalness, roughness }, extra || {}));
  return {
    orange: M(ORANGE, 0.55, 0.3), gun: M(0x3a3f46, 0.85, 0.36), dark: M(0x202327, 0.75, 0.48), chrome: M(0xeef1f4, 1.0, 0.1),
    copper: M(0xc8743a, 0.95, 0.28), rubber: M(0x131313, 0.0, 0.85), carbon: M(0x1b1d20, 0.35, 0.42), blued: M(0x5b5f88, 0.95, 0.3),
    hv: M(0xff6a00, 0.1, 0.45), amber: M(0xffb347, 0.2, 0.4, { emissive: 0xff8a1a, emissiveIntensity: 0.9 }), alu: M(0xb9bec6, 0.9, 0.3),
  };
}
// ---- small builders
const box = (w, h, d, m) => new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m);
const cyl = (r1, r2, h, m, seg = 28) => new THREE.Mesh(new THREE.CylinderGeometry(r1, r2, h, seg), m);
const torus = (r, t, m, seg = 40) => new THREE.Mesh(new THREE.TorusGeometry(r, t, 14, seg), m);
const tube = (pts, r, m) => new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(p => new THREE.Vector3(...p))), 40, r, 10, false), m);
const at = (o, x, y, z, rx = 0, ry = 0, rz = 0) => { o.position.set(x, y, z); o.rotation.set(rx, ry, rz); return o; };
const grp = (...kids) => { const g = new THREE.Group(); kids.forEach(k => g.add(k)); return g; };
function ribs(w, h, d, n, m, axis = 'z') {           // cooling fins / valve-cover ribs
  const g = new THREE.Group();
  for (let i = 0; i < n; i++) { const t = (i + 0.5) / n - 0.5; g.add(at(box(axis === 'z' ? w : w / (n * 2.2), h, axis === 'z' ? d / (n * 2.2) : d, m), axis === 'x' ? t * w : 0, 0, axis === 'z' ? t * d : 0)); }
  return g;
}
function turbo(M, side) {                              // a turbocharger: cold side (alloy snail), centre section, hot side (heat-blued snail)
  const cold = grp(torus(0.042, 0.022, M.alu), at(cyl(0.03, 0.034, 0.03, M.alu), 0, 0, 0, Math.PI / 2), at(cyl(0.022, 0.022, 0.06, M.chrome), 0, 0, 0.045, Math.PI / 2));
  const hot = at(grp(torus(0.038, 0.02, M.blued), at(cyl(0.024, 0.024, 0.05, M.blued), 0, -0.04, 0)), 0, 0, -0.06);
  const core = at(cyl(0.018, 0.018, 0.05, M.dark), 0, 0, -0.03, Math.PI / 2);
  const g = grp(cold, core, hot); g.rotation.y = side * Math.PI / 2; return g;
}
function shapeEpitrochoid(R, e, n = 120) {             // the rotary engine's housing bore
  const s = new THREE.Shape();
  for (let i = 0; i <= n; i++) { const t = i / n * Math.PI * 2, x = e * Math.cos(3 * t) + R * Math.cos(t), y = e * Math.sin(3 * t) + R * Math.sin(t); i ? s.lineTo(x, y) : s.moveTo(x, y); }
  return s;
}
function shapeReuleaux(r) {                            // the rotor: a curved triangle
  const s = new THREE.Shape(), P = [0, 1, 2].map(k => [r * Math.cos(Math.PI / 2 + k * 2 * Math.PI / 3), r * Math.sin(Math.PI / 2 + k * 2 * Math.PI / 3)]);
  const side = r * Math.sqrt(3);
  s.moveTo(...P[0]);
  for (let k = 0; k < 3; k++) { const a = P[k], b = P[(k + 1) % 3], c = P[(k + 2) % 3];
    const a0 = Math.atan2(a[1] - c[1], a[0] - c[0]), a1 = Math.atan2(b[1] - c[1], b[0] - c[0]);
    s.absarc(c[0], c[1], side * 0.92, a0, a1 + (a1 < a0 ? 2 * Math.PI : 0), false); }
  return s;
}
function plateWithHole(w, h, d, hole, m) {
  const s = new THREE.Shape(); const r = 0.02;
  s.moveTo(-w / 2 + r, -h / 2); s.lineTo(w / 2 - r, -h / 2); s.quadraticCurveTo(w / 2, -h / 2, w / 2, -h / 2 + r); s.lineTo(w / 2, h / 2 - r); s.quadraticCurveTo(w / 2, h / 2, w / 2 - r, h / 2);
  s.lineTo(-w / 2 + r, h / 2); s.quadraticCurveTo(-w / 2, h / 2, -w / 2, h / 2 - r); s.lineTo(-w / 2, -h / 2 + r); s.quadraticCurveTo(-w / 2, -h / 2, -w / 2 + r, -h / 2);
  if (hole) s.holes.push(hole);
  const g = new THREE.ExtrudeGeometry(s, { depth: d, bevelEnabled: true, bevelThickness: 0.003, bevelSize: 0.003, bevelSegments: 2, curveSegments: 48 }); g.translate(0, 0, -d / 2);
  return new THREE.Mesh(g, m);
}
function lobedRotor(len, r, m) {                       // a roots blower rotor: three lobes along its length (with a twist)
  const g = new THREE.Group();
  for (let k = 0; k < 3; k++) { const l = at(box(r * 0.55, r * 2, len, m), 0, 0, 0, 0, 0, k * Math.PI / 3); g.add(l); }
  g.add(at(cyl(0.01, 0.01, len + 0.05, m), 0, 0, 0, Math.PI / 2));
  return g;
}

// ---- the four engines. Each part: [object, label (or ''), where it goes when exploded (metres, added to its home)]
function v8(M, P) {
  P(at(box(0.34, 0.14, 0.44, M.gun), 0, 0.1, 0), 'ENGINE BLOCK', [0, -0.05, -0.03]);
  [-1, 1].forEach(s => {
    const head = grp(box(0.12, 0.055, 0.42, M.gun), at(box(0.105, 0.03, 0.4, M.orange), 0, 0.04, 0), at(ribs(0.08, 0.012, 0.38, 9, M.orange), 0, 0.06, 0));
    P(at(head, s * 0.13, 0.215, 0, 0, 0, -s * 0.7), s < 0 ? 'CYLINDER HEAD (LEFT)' : 'CYLINDER HEAD (RIGHT)', [s * 0.24, 0.1, 0]);
    const hdr = grp(...[0, 1, 2, 3].map(i => tube([[s * 0.2, 0.17, -0.15 + i * 0.1], [s * 0.27, 0.12, -0.13 + i * 0.09], [s * 0.3, 0.12, 0.02 + i * 0.015]], 0.011, M.chrome)));
    P(hdr, s < 0 ? 'EXHAUST HEADER (LEFT)' : 'EXHAUST HEADER (RIGHT)', [s * 0.16, -0.06, -0.02]);
    P(at(turbo(M, s), s * 0.33, 0.16, 0.1), s < 0 ? 'TURBO (LEFT)' : 'TURBO (RIGHT)', [s * 0.22, 0.1, 0.12]);
  });
  const plenum = grp(box(0.1, 0.05, 0.38, M.chrome), ...[0, 1, 2, 3, 4, 5, 6, 7].map(i => at(cyl(0.012, 0.012, 0.08, M.chrome), (i % 2 ? 1 : -1) * 0.05, -0.03, -0.16 + Math.floor(i / 2) * 0.1, 0, 0, (i % 2 ? -1 : 1) * 0.9)));
  P(at(plenum, 0, 0.285, 0), 'INTAKE PLENUM', [0, 0.26, -0.02]);
  P(at(cyl(0.035, 0.035, 0.05, M.alu), 0, 0.285, 0.23, Math.PI / 2), 'THROTTLE BODY', [0, 0.22, 0.2]);
  P(at(grp(box(0.5, 0.11, 0.028, M.alu), at(ribs(0.48, 0.1, 0.03, 24, M.dark, 'x'), 0, 0, 0.012)), 0, 0.12, 0.37), 'INTERCOOLER', [0, -0.02, 0.24]);
  P(at(cyl(0.05, 0.05, 0.025, M.chrome), 0, 0.09, 0.235, Math.PI / 2), 'CRANK PULLEY', [0, -0.08, 0.34]);
  P(at(box(0.27, 0.05, 0.38, M.dark), 0, 0.012, 0), 'OIL PAN', [0, -0.16, 0]);
}
function rotary(M, P) {
  const bore = () => shapeEpitrochoid(0.1, 0.016);
  const stack = [['FRONT IRON', -0.105, 'plate'], ['ROTOR HOUSING (FRONT)', -0.06, 'housing'], ['INTERMEDIATE PLATE', 0, 'plate'], ['ROTOR HOUSING (REAR)', 0.06, 'housing'], ['REAR IRON', 0.105, 'plate']];
  stack.forEach(([name, x, kind], i) => {
    const holeC = new THREE.Path(); holeC.absarc(0, 0, 0.03, 0, Math.PI * 2, true);
    const m = kind === 'housing' ? plateWithHole(0.32, 0.27, 0.05, bore(), M.gun) : plateWithHole(0.32, 0.27, 0.02, holeC, kind === 'plate' && i === 2 ? M.alu : M.dark);
    if (kind === 'housing') m.add(at(ribs(0.3, 0.012, 0.05, 1, M.orange), 0, 0.135, 0, 0, 0, 0));
    P(at(m, x, 0.15, 0, 0, Math.PI / 2, 0), name, x ? [x * 2.6, 0.02 * (i % 2 ? 1 : -1), 0] : [0, -0.05, -0.06]);
  });
  [-1, 1].forEach((s, i) => {
    const g = new THREE.ExtrudeGeometry(shapeReuleaux(0.083), { depth: 0.04, bevelEnabled: true, bevelThickness: 0.003, bevelSize: 0.003, bevelSegments: 2, curveSegments: 24 }); g.translate(0, 0, -0.02);
    const rotor = new THREE.Mesh(g, M.orange); rotor.add(at(cyl(0.026, 0.026, 0.044, M.chrome), 0, 0, 0, Math.PI / 2));
    P(at(rotor, s * 0.06, 0.15 + (i ? -0.012 : 0.012), 0, 0, Math.PI / 2, i * Math.PI / 3), i ? 'ROTOR (REAR)' : 'ROTOR (FRONT)', [s * 0.21, 0.2, 0.02]);
  });
  const shaft = grp(at(cyl(0.012, 0.012, 0.46, M.chrome), 0, 0, 0, 0, 0, Math.PI / 2), at(cyl(0.028, 0.028, 0.04, M.chrome), -0.06, 0.012, 0, 0, 0, Math.PI / 2), at(cyl(0.028, 0.028, 0.04, M.chrome), 0.06, -0.012, 0, 0, 0, Math.PI / 2),
    at(cyl(0.05, 0.05, 0.02, M.alu), -0.22, 0, 0, 0, 0, Math.PI / 2));
  P(at(shaft, 0, 0.15, 0), 'ECCENTRIC SHAFT', [0, -0.15, 0.2]);
  const intake = grp(...[-1, 1].map(s => tube([[s * 0.06, 0.28, -0.02], [s * 0.05, 0.33, -0.08], [s * 0.02, 0.34, -0.2]], 0.02, M.alu)), at(box(0.12, 0.05, 0.08, M.alu), 0, 0.34, -0.22));
  P(intake, 'INTAKE MANIFOLD', [0, 0.2, -0.1]);
  P(tube([[0, 0.15, 0.14], [0.02, 0.15, 0.24], [0.15, 0.12, 0.33], [0.36, 0.1, 0.34]], 0.022, M.chrome), 'PERIPHERAL EXHAUST', [0.1, -0.02, 0.18]);
  P(at(grp(box(0.26, 0.09, 0.03, M.alu), at(ribs(0.25, 0.08, 0.03, 18, M.dark, 'x'), 0, 0, 0.012)), -0.05, 0.08, 0.37), 'OIL COOLER', [-0.12, -0.06, 0.22]);
  P(at(box(0.3, 0.04, 0.24, M.dark), 0, 0.02, 0), 'SUMP', [0, -0.14, 0]);
}
function electric(M, P) {
  P(at(box(0.62, 0.03, 0.42, M.dark), 0, 0.015, -0.12), 'BATTERY TRAY', [0, -0.12, -0.04]);
  for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) {
    const mod = grp(box(0.13, 0.065, 0.12, M.gun), at(box(0.12, 0.008, 0.11, M.orange), 0, 0.036, 0), at(cyl(0.008, 0.008, 0.012, M.copper), -0.04, 0.044, 0), at(cyl(0.008, 0.008, 0.012, M.copper), 0.04, 0.044, 0));
    P(at(mod, -0.225 + c * 0.15, 0.065, -0.26 + r * 0.135), r === 0 && c === 0 ? 'BATTERY MODULES' : '', [(c - 1.5) * 0.07, 0.07 + r * 0.03, (r - 1) * 0.08 - 0.05]);
  }
  const housing = grp(at(cyl(0.085, 0.085, 0.17, M.gun, 36), 0, 0, 0, 0, 0, Math.PI / 2), ...[0, 1, 2, 3, 4, 5, 6].map(i => at(torus(0.087, 0.006, M.dark), -0.075 + i * 0.025, 0, 0, 0, Math.PI / 2, 0)));
  P(at(housing, -0.05, 0.11, 0.2), 'MOTOR HOUSING', [0, 0.12, 0.08]);
  P(at(grp(at(cyl(0.07, 0.07, 0.15, M.copper, 36), 0, 0, 0, 0, 0, Math.PI / 2), at(cyl(0.045, 0.045, 0.152, M.dark, 24), 0, 0, 0, 0, 0, Math.PI / 2)), -0.05, 0.11, 0.2), 'STATOR WINDINGS', [0, 0.26, 0.16]);
  P(at(grp(at(cyl(0.04, 0.04, 0.16, M.chrome, 24), 0, 0, 0, 0, 0, Math.PI / 2), at(cyl(0.012, 0.012, 0.3, M.chrome), 0, 0, 0, 0, 0, Math.PI / 2)), -0.05, 0.11, 0.2), 'ROTOR + SHAFT', [-0.3, 0.06, 0.2]);
  P(at(cyl(0.09, 0.09, 0.02, M.orange, 36), -0.145, 0.11, 0.2, 0, 0, Math.PI / 2), 'END CAP', [-0.2, -0.02, 0.06]);
  const gears = grp(box(0.1, 0.16, 0.14, M.gun), at(cyl(0.045, 0.045, 0.02, M.chrome, 24), 0.055, 0.03, 0.02, 0, 0, Math.PI / 2), at(cyl(0.028, 0.028, 0.02, M.chrome, 18), 0.055, -0.04, -0.03, 0, 0, Math.PI / 2));
  P(at(gears, 0.1, 0.11, 0.2), 'REDUCTION GEARS', [0.22, 0.04, 0.12]);
  const inv = grp(box(0.22, 0.06, 0.15, M.carbon), at(ribs(0.2, 0.01, 0.13, 10, M.dark), 0, 0.035, 0), ...[-1, 0, 1].map(i => at(cyl(0.012, 0.012, 0.03, M.hv), 0.12, 0, i * 0.04, 0, 0, Math.PI / 2)));
  P(at(inv, 0.18, 0.21, -0.05), 'INVERTER', [0.18, 0.2, -0.02]);
  P(grp(...[-1, 0, 1].map(i => tube([[0.29, 0.21, -0.05 + i * 0.04], [0.31, 0.16, 0.05 + i * 0.02], [0.18, 0.14, 0.2 + i * 0.015]], 0.009, M.hv))), 'HIGH-VOLTAGE CABLES', [0.26, 0.08, 0.04]);
  P(at(box(0.3, 0.012, 0.2, M.alu), 0.12, 0.17, -0.05), 'COOLANT PLATE', [0.04, 0.12, -0.18]);
}
function drag(M, P) {
  P(at(box(0.36, 0.16, 0.46, M.gun), 0, 0.1, 0), 'BIG-BLOCK', [0, -0.05, -0.03]);
  [-1, 1].forEach(s => {
    const head = grp(box(0.13, 0.06, 0.44, M.gun), at(box(0.115, 0.032, 0.42, M.orange), 0, 0.045, 0), at(ribs(0.09, 0.012, 0.4, 10, M.orange), 0, 0.066, 0));
    P(at(head, s * 0.14, 0.225, 0, 0, 0, -s * 0.65), s < 0 ? 'CYLINDER HEAD (LEFT)' : 'CYLINDER HEAD (RIGHT)', [s * 0.26, 0.08, 0]);
    const zoom = grp(...[0, 1, 2, 3].map(i => tube([[s * 0.21, 0.16, -0.16 + i * 0.105], [s * 0.3, 0.17, -0.17 + i * 0.105], [s * 0.36, 0.25, -0.24 + i * 0.105]], 0.013, M.chrome)));
    P(zoom, s < 0 ? 'ZOOMIE HEADERS (LEFT)' : 'ZOOMIE HEADERS (RIGHT)', [s * 0.18, 0.04, -0.02]);
  });
  P(at(box(0.18, 0.025, 0.36, M.alu), 0, 0.27, 0), 'BLOWER MANIFOLD', [0, 0.14, 0]);
  const caseG = grp(box(0.17, 0.12, 0.36, M.orange), ...[-1, 1].map(s => at(cyl(0.06, 0.06, 0.36, M.orange, 32), s * 0.045, 0, 0, Math.PI / 2)), at(ribs(0.16, 0.13, 0.34, 8, M.gun), 0, 0, 0));
  P(at(caseG, 0, 0.345, 0), 'BLOWER CASE', [0, 0.2, 0]);
  P(at(grp(at(lobedRotor(0.34, 0.045, M.alu), -0.045, 0, 0), at(lobedRotor(0.34, 0.045, M.alu), 0.045, 0, 0)), 0, 0.345, 0), 'BLOWER ROTORS', [0, 0.1, 0.3]);
  const hat = grp(box(0.16, 0.08, 0.2, M.chrome), at(box(0.12, 0.05, 0.03, M.dark), 0, 0.01, 0.1), ...[-1, 1].map(s => at(box(0.05, 0.004, 0.05, M.alu), s * 0.035, 0.042, 0, 0, 0, 0.3)));
  P(at(hat, 0, 0.45, -0.02), 'INJECTOR HAT', [0, 0.27, -0.12]);
  const drive = grp(at(cyl(0.05, 0.05, 0.04, M.chrome), 0, 0.345, 0.2, Math.PI / 2), at(cyl(0.045, 0.045, 0.04, M.chrome), 0, 0.1, 0.24, Math.PI / 2),
    tube([[0.05, 0.345, 0.21], [0.05, 0.1, 0.25]], 0.006, M.rubber), tube([[-0.05, 0.345, 0.21], [-0.045, 0.1, 0.25]], 0.006, M.rubber));
  P(drive, 'BLOWER BELT + PULLEYS', [0, 0.04, 0.32]);
  P(grp(...[-1, 1].map(s => tube([[s * 0.06, 0.45, -0.12], [s * 0.12, 0.38, -0.2], [s * 0.16, 0.2, -0.24]], 0.006, M.hv))), 'FUEL LINES', [0, 0.12, -0.24]);
  P(at(box(0.29, 0.06, 0.4, M.dark), 0, 0.012, 0), 'OIL PAN', [0, -0.16, 0]);
}

// The unit around the engine: the chassis tray stays put (floor, side walls, back panel: gunmetal) and the faceplate comes off.
// Returns P(obj, label, dir, rot): adds a part (parts[i].userData = { label, home, dir, homeRot, rot }).
function shell(M, root, parts) {
  const P = (obj, label, dir, rot) => { Object.assign(obj.userData, { label: label || '', home: obj.position.clone(), dir: new THREE.Vector3(...dir), homeRot: obj.rotation.clone(), rot: rot || null }); root.add(obj); parts.push(obj); return obj; };
  const tray = grp(at(box(1.0, 0.02, 0.92, M.dark), 0, -0.05, 0), at(box(0.02, 0.2, 0.92, M.gun), -0.5, 0.05, 0), at(box(0.02, 0.2, 0.92, M.gun), 0.5, 0.05, 0), at(box(1.0, 0.2, 0.02, M.gun), 0, 0.05, -0.46));
  tray.userData.chassis = true; root.add(tray);
  const face = at(box(1.02, 0.265, 0.025, M.orange), 0, 0.075, 0.475); face.name = 'faceplate';
  P(face, 'FACEPLATE', [0, 0.27, -1.15], [-0.2, 0, 0]);          // it comes off and swings up behind the unit, still facing you, out of the way
  return P;
}
// The code-built engine (when the real parts aren't installed), inside the unit's open chassis, with the faceplate on the front
export function buildEngine(kind) {
  const M = mats(), root = new THREE.Group(), parts = [];
  const P = shell(M, root, parts);
  ({ v8, rotary, electric, drag }[kind] || v8)(M, P);
  root.userData = { kind: ENGINES.some(e => e[0] === kind) ? kind : 'v8', parts, materials: M, real: false };
  return root;
}

// ---- the real engines: where each photoreal part goes in the engine bay (metres; the bay floor is at y = -0.04, the faceplate
// at z = +0.475, the side walls at x = +-0.5, the back at z = -0.46). Every part file was squared up by prepare_engine_parts.mjs
// (level, centred, on the floor); here it is turned (rot, degrees, XYZ), scaled to fit inside `fit` (w x h x d, one scale for
// all three, so nothing is stretched), its floor put at at[1] and its middle at at[0], at[2]. dir = where it flies when exploded.
// copy = a second one of the same part (the other turbo, the other header bank), mirror = mirrored left / right.
// optional = the engine is fine without it (the V8's intake plenum is still being remade: when pw_v8_plenum.glb turns up in
// Models3D it sits on the block with no code change).
export const REAL = {
  v8: [
    { id: 'pw_v8_block', label: 'ENGINE BLOCK', at: [0, -0.04, -0.03], fit: [0.4, 0.34, 0.46], dir: [0, -0.07, -0.16] },
    { id: 'pw_v8_plenum', label: 'INTAKE PLENUM', optional: true, at: [0, 0.2, -0.03], fit: [0.22, 0.14, 0.38], dir: [0, 0.34, 0.02] },
    { id: 'pw_v8_headers', label: 'EXHAUST HEADERS (LEFT)', rot: [0, 0, -90], at: [-0.27, -0.03, -0.05], fit: [0.1, 0.3, 0.4], dir: [-0.3, 0.08, -0.04] },
    { id: 'pw_v8_headers', label: 'EXHAUST HEADERS (RIGHT)', copy: true, mirror: true, rot: [0, 0, -90], at: [0.27, -0.03, -0.05], fit: [0.1, 0.3, 0.4], dir: [0.3, 0.08, -0.04] },
    { id: 'pw_v8_turbo', label: 'TURBO (LEFT)', at: [-0.37, 0.0, 0.25], fit: [0.2, 0.2, 0.2], dir: [-0.16, 0.22, 0.16] },
    { id: 'pw_v8_turbo', label: 'TURBO (RIGHT)', copy: true, mirror: true, at: [0.37, 0.0, 0.25], fit: [0.2, 0.2, 0.2], dir: [0.16, 0.22, 0.16] },
    { id: 'pw_v8_intercooler', label: 'INTERCOOLER', rot: [0, 90, 0], at: [0, -0.03, 0.39], fit: [0.5, 0.22, 0.08], dir: [0, 0.06, 0.3] },
  ],
  rotary: [
    { id: 'pw_rot_housing', label: 'ROTOR HOUSINGS', at: [-0.06, -0.04, -0.1], fit: [0.36, 0.34, 0.36], dir: [-0.06, -0.06, -0.18] },
    { id: 'pw_rot_rotor', label: 'ROTOR + ECCENTRIC SHAFT', at: [-0.06, -0.03, 0.2], fit: [0.3, 0.24, 0.2], dir: [0.0, 0.16, 0.26] },
    { id: 'pw_rot_intake', label: 'INTAKE MANIFOLD', at: [0.3, -0.04, -0.12], fit: [0.3, 0.26, 0.42], dir: [0.26, 0.12, -0.06] },
    { id: 'pw_rot_turbo', label: 'TURBO', at: [-0.37, -0.03, 0.14], fit: [0.2, 0.22, 0.22], dir: [-0.2, 0.22, 0.1] },
    { id: 'pw_rot_oilcooler', label: 'OIL COOLER', rot: [0, 90, 0], at: [0.24, -0.03, 0.39], fit: [0.4, 0.18, 0.08], dir: [0.1, 0.06, 0.3] },
  ],
  electric: [
    { id: 'pw_ev_battery', label: 'BATTERY PACK', rot: [0, 90, 0], at: [0, -0.04, -0.25], fit: [0.62, 0.2, 0.36], dir: [0, -0.08, -0.2] },
    { id: 'pw_ev_inverter', label: 'INVERTER', rot: [0, 90, 0], at: [0, 0.15, -0.25], fit: [0.36, 0.1, 0.3], dir: [-0.22, 0.2, 0.14] },
    { id: 'pw_ev_motor', label: 'DRIVE MOTOR', rot: [0, 90, 0], at: [-0.17, -0.04, 0.1], fit: [0.42, 0.24, 0.24], dir: [-0.28, 0.12, 0.06] },
    { id: 'pw_ev_gearbox', label: 'REDUCTION GEARBOX', rot: [0, 90, 0], at: [0.22, -0.04, 0.1], fit: [0.3, 0.22, 0.2], dir: [0.26, 0.12, 0.06] },
    { id: 'pw_ev_radiator', label: 'RADIATOR + FAN', rot: [0, 90, 0], at: [0, -0.03, 0.34], fit: [0.5, 0.24, 0.2], dir: [0, 0.08, 0.32] },
  ],
  drag: [
    { id: 'pw_drag_block', label: 'BIG-BLOCK', at: [0, -0.04, -0.05], fit: [0.4, 0.36, 0.5], dir: [0, -0.08, -0.16] },
    { id: 'pw_drag_blower', label: 'BLOWER + INJECTOR HAT', at: [0, 0.22, -0.06], fit: [0.24, 0.3, 0.3], dir: [0.12, 0.22, 0.2] },
    { id: 'pw_drag_headers', label: 'ZOOMIE HEADERS', at: [-0.33, -0.02, -0.06], fit: [0.2, 0.16, 0.46], dir: [-0.24, 0.06, -0.04] },
    { id: 'pw_drag_fuelpump', label: 'FUEL PUMP', at: [0.35, -0.04, 0.0], fit: [0.18, 0.22, 0.22], dir: [0.24, 0.12, 0.04] },
    { id: 'pw_drag_pulley', label: 'BLOWER BELT DRIVE', at: [0, -0.02, 0.3], fit: [0.36, 0.24, 0.12], dir: [0, 0.1, 0.3] },
  ],
};
export const realIds = (kind) => [...new Set((REAL[kind] || []).map(s => s.id))];
// a loaded part scene -> its spot in the bay (a group holding it, turned, scaled, placed); the group is the part that moves
export function placePart(scene, spec) {
  const inner = new THREE.Group(); inner.add(scene);
  if (spec.rot) inner.rotation.set(...spec.rot.map(a => a * Math.PI / 180));
  if (spec.mirror) inner.scale.x = -1;
  inner.updateMatrixWorld(true);
  const b = new THREE.Box3().setFromObject(inner), size = b.getSize(new THREE.Vector3());
  const k = Math.min(spec.fit[0] / Math.max(size.x, 1e-6), spec.fit[1] / Math.max(size.y, 1e-6), spec.fit[2] / Math.max(size.z, 1e-6));
  const c = b.getCenter(new THREE.Vector3());
  const part = new THREE.Group(); part.name = spec.id + (spec.copy ? '_2' : ''); part.scale.setScalar(k); part.add(inner);
  inner.position.set(-c.x, -b.min.y, -c.z);          // its middle over its own origin, its floor on y = 0
  part.position.set(spec.at[0], spec.at[1], spec.at[2]);
  return part;
}
// the real engine from its loaded parts: scenes = { id: THREE.Object3D or null }. Returns the engine (like buildEngine) or
// null when a part it can't do without is missing; parts that are optional and missing are left out (state().missing).
export function assembleReal(kind, scenes) {
  if (!REAL[kind]) return null;
  if (REAL[kind].some(s => !s.optional && !scenes[s.id])) return null;
  const M = mats(), root = new THREE.Group(), parts = [], used = new Set(), missing = [];
  const P = shell(M, root, parts);
  for (const s of REAL[kind]) {
    const src = scenes[s.id]; if (!src) { missing.push(s.id); continue; }
    const obj = s.copy || used.has(s.id) ? src.clone(true) : src; used.add(s.id);
    P(placePart(obj, s), s.label, s.dir);
  }
  root.userData = { kind, parts, materials: M, real: true, ids: [...used], missing };
  return root;
}
export function explodeAt(parts, e) {
  parts.forEach(p => { const u = p.userData; p.position.copy(u.home).addScaledVector(u.dir, e); if (u.rot) p.rotation.set(u.homeRot.x + u.rot[0] * e, u.homeRot.y + u.rot[1] * e, u.homeRot.z + u.rot[2] * e); });
}

// ---------------------------------------------------------------- the view (browser only)
let cur = null;
function labelsFor(c) {
  const { layer, cam, engine } = c, W = c.host.clientWidth, H = c.host.clientHeight, show = c.e > 0.35;
  layer.style.opacity = show ? String(Math.min(1, (c.e - 0.35) / 0.4)) : '0';
  if (!show) { if (layer.childElementCount) layer.innerHTML = ''; return; }
  const parts = engine.userData.parts.filter(p => p.userData.label), v = new THREE.Vector3(), box3 = new THREE.Box3();
  if (layer.childElementCount !== parts.length) { layer.innerHTML = ''; parts.forEach(p => { const s = document.createElement('span'); s.textContent = p.userData.label; layer.appendChild(s); }); }
  const placed = [], spans = [...layer.children], bar = c.host.querySelector('.pe-bar'), hint = c.host.querySelector('.pe-hint');
  const top = bar ? bar.offsetTop + bar.offsetHeight + 4 : 34, bottom = hint ? H - hint.offsetTop + 3 : 22;   // clear of the bar and the hint
  const items = parts.map((p, i) => { box3.setFromObject(p).getCenter(v); v.project(cam); return { i, x: (v.x * 0.5 + 0.5) * W, y: (-v.y * 0.5 + 0.5) * H, z: v.z }; }).sort((a, b) => a.y - b.y);
  for (const it of items) {
    const s = spans[it.i]; if (s.offsetWidth) { s._w = s.offsetWidth; s._h = s.offsetHeight; } const w = s._w || 90, h = s._h || 16;
    let x = Math.max(4, Math.min(W - w - 4, it.x + 10)), y = Math.max(top, Math.min(H - h - bottom, it.y - h / 2));
    for (let k = 0; k < 40 && placed.some(r => x < r.x + r.w + 3 && r.x < x + w + 3 && y < r.y + r.h + 2 && r.y < y + h + 2); k++) y += h + 3;
    if (y > H - h - bottom) { y = Math.max(top, Math.min(H - h - bottom, it.y - h / 2)); for (let k = 0; k < 40 && placed.some(r => x < r.x + r.w + 3 && r.x < x + w + 3 && y < r.y + r.h + 2 && r.y < y + h + 2); k++) x = Math.min(W - w - 4, x + 24); }
    const clash = y < top || y > H - h - bottom || placed.some(r => x < r.x + r.w + 3 && r.x < x + w + 3 && y < r.y + r.h + 2 && r.y < y + h + 2);
    s.style.display = clash || it.z > 1 ? 'none' : '';
    if (!clash) { placed.push({ x, y, w, h }); s.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`; }
  }
}
function open(host, opts = {}) {
  close();
  let renderer;
  try { renderer = new THREE.WebGLRenderer({ antialias: !opts.lowQuality, alpha: true, powerPreference: 'high-performance' }); } catch (e) { return Promise.resolve({ ok: false, err: 'no WebGL' }); }
  if (!renderer.getContext()) return Promise.resolve({ ok: false, err: 'no WebGL' });
  renderer.setClearColor(0x000000, 0); renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.1;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, opts.lowQuality ? 1 : 2));
  const cv = renderer.domElement; cv.className = 'pe-canvas'; cv.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;touch-action:none;cursor:grab;'; host.appendChild(cv);
  const layer = document.createElement('div'); layer.className = 'pe-labels'; host.appendChild(layer);
  const scene = new THREE.Scene(), pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  const key = new THREE.DirectionalLight(0xffffff, 1.6); key.position.set(-1.5, 2.2, 1.8); scene.add(key);
  const rim = new THREE.DirectionalLight(new THREE.Color(opts.accent || '#ff7a1a'), 0.9); rim.position.set(1.6, 0.9, -1.6); scene.add(rim);
  const shadowTex = (() => { const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d'), r = g.createRadialGradient(64, 64, 6, 64, 64, 62); r.addColorStop(0, 'rgba(0,0,0,0.6)'); r.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = r; g.fillRect(0, 0, 128, 128); return new THREE.CanvasTexture(c); })();
  const shadow = at(new THREE.Mesh(new THREE.PlaneGeometry(1.9, 1.6), new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false })), 0, -0.065, 0, -Math.PI / 2); scene.add(shadow);
  const cam = new THREE.PerspectiveCamera(32, 1, 0.01, 50);
  const c = cur = { host, renderer, cv, layer, scene, cam, pmrem, engine: null, kind: opts.engine || 'v8', e: 0, goal: 0, az: -32, el: 34, zoom: 1, dirty: true, raf: 0, drag: null, disposed: false, faceTex: null, token: 0, loading: false };
  // the real faceplate (the front photo plate's face) on the lid that lifts off
  new THREE.TextureLoader().load('/modules/hw_pitwall_front.webp', (t) => { if (c.disposed) return; t.colorSpace = THREE.SRGBColorSpace;
    t.repeat.set(1200 / 1376, 310 / 768); t.offset.set(88 / 1376, 1 - 610 / 768); c.faceTex = t; applyFace(c); c.dirty = true; }, undefined, () => {});
  const place = () => { const a = c.az * Math.PI / 180, e = c.el * Math.PI / 180, d = 1.8 / c.zoom * (1 + 0.4 * c.e);
    cam.position.set(d * Math.sin(a) * Math.cos(e), 0.12 + d * Math.sin(e), d * Math.cos(a) * Math.cos(e)); cam.lookAt(0, 0.12 + 0.1 * c.e, 0.08 * c.e); };
  const resize = () => { const w = Math.max(1, host.clientWidth), h = Math.max(1, host.clientHeight); renderer.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); c.dirty = true; };
  c.ro = new ResizeObserver(resize); c.ro.observe(host); resize();
  let last = performance.now();
  const tick = (now) => {
    if (c.disposed) return; c.raf = requestAnimationFrame(tick);
    const dt = Math.min(0.1, (now - last) / 1000); last = now;
    if (Math.abs(c.goal - c.e) > 1e-4) { c.e += (c.goal - c.e) * (1 - Math.pow(0.02, dt)); if (Math.abs(c.goal - c.e) < 1e-3) c.e = c.goal; c.dirty = true; }
    if (!c.drag && now - (c.lastUser || 0) > 5000) { c.az += dt * 6; c.dirty = true; }
    if (!c.dirty || document.hidden) return; c.dirty = false;
    if (c.engine) explodeAt(c.engine.userData.parts, easeE(c.e));
    place(); renderer.render(scene, cam); labelsFor(c);
  };
  c.raf = requestAnimationFrame(tick);
  cv.addEventListener('pointerdown', (e) => { cv.setPointerCapture(e.pointerId); c.drag = { x: e.clientX, y: e.clientY, az: c.az, el: c.el }; c.lastUser = performance.now(); cv.style.cursor = 'grabbing'; });
  cv.addEventListener('pointermove', (e) => { if (!c.drag) return; c.az = c.drag.az - (e.clientX - c.drag.x) * 0.4; c.el = THREE.MathUtils.clamp(c.drag.el + (e.clientY - c.drag.y) * 0.3, 4, 80); c.lastUser = performance.now(); c.dirty = true; });
  const up = () => { c.drag = null; cv.style.cursor = 'grab'; }; cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);
  cv.addEventListener('wheel', (e) => { e.preventDefault(); c.zoom = THREE.MathUtils.clamp(c.zoom * (e.deltaY < 0 ? 1.1 : 1 / 1.1), 0.6, 3); c.lastUser = performance.now(); c.dirty = true; }, { passive: false });
  cv.addEventListener('dblclick', () => { c.az = -32; c.el = 34; c.zoom = 1; c.dirty = true; });
  return setEngine(c.kind).then(() => ({ ok: true }));
}
const easeE = (e) => e * e * (3 - 2 * e);
function applyFace(c) { if (!c.engine || !c.faceTex) return; const f = c.engine.getObjectByName('faceplate'); if (!f) return;
  const front = new THREE.MeshStandardMaterial({ map: c.faceTex, metalness: 0.35, roughness: 0.45 }), side = f.material;
  f.material = [side, side, side, side, front, side]; }
// the real parts come from the optional "3D models" install (/models3d/<id>.glb); a part that isn't there comes back as null
let partLoader = null;
function loadPart(id) {
  if (!partLoader) { partLoader = new GLTFLoader(); partLoader.setMeshoptDecoder(MeshoptDecoder); }
  return new Promise((res) => partLoader.load('/models3d/' + id + '.glb', (g) => res(g.scene), undefined, () => res(null)));
}
function disposeTree(o, keep) {
  o.traverse((x) => { if (x.geometry) x.geometry.dispose();
    if (x.material) [].concat(x.material).forEach((m) => { for (const k in m) if (m[k] && m[k].isTexture && m[k] !== keep) m[k].dispose(); m.dispose(); }); });
}
function waitNote(c, text) {
  let n = c.host.querySelector('.pe-wait');
  if (!text) { if (n) n.remove(); return; }
  if (!n) { n = document.createElement('div'); n.className = 'pe-wait'; n.style.cssText = 'position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);color:#ffb347;font:600 12px system-ui,sans-serif;letter-spacing:0.08em;pointer-events:none;'; c.host.appendChild(n); }
  n.textContent = text;
}
// put an engine under the faceplate: its real parts (all of them load first, then it appears), or the code-built one if they're not installed
function setEngine(kind) {
  const c = cur; if (!c) return Promise.resolve(null);
  c.kind = ENGINES.some(e => e[0] === kind) ? kind : 'v8'; const token = ++c.token;
  if (c.engine) { c.scene.remove(c.engine); disposeTree(c.engine, c.faceTex); c.engine = null; }
  c.layer.innerHTML = ''; c.loading = true; c.dirty = true; waitNote(c, 'BRINGING IN THE ' + ENGINES.find(e => e[0] === c.kind)[1] + '…');
  const ids = realIds(c.kind);
  return Promise.all(ids.map(id => loadPart(id))).then((list) => {
    if (c.disposed || token !== c.token) { list.forEach(s => s && disposeTree(s)); return null; }
    const scenes = {}; ids.forEach((id, i) => { scenes[id] = list[i]; });
    let eng = assembleReal(c.kind, scenes);
    if (!eng) { list.forEach(s => s && disposeTree(s)); eng = buildEngine(c.kind); eng.userData.missing = ids.filter((id, i) => !list[i]); }
    c.engine = eng; c.scene.add(eng); applyFace(c); c.loading = false; waitNote(c, '');
    c.layer.innerHTML = ''; explodeAt(eng.userData.parts, easeE(c.e)); c.dirty = true; return c.kind;
  });
}
function explode(on) { const c = cur; if (!c) return false; c.goal = on === undefined ? (c.goal > 0.5 ? 0 : 1) : (on ? 1 : 0); c.dirty = true; return c.goal > 0.5; }
function state() {
  const c = cur; if (!c) return { open: false };
  const parts = c.engine ? c.engine.userData.parts : [];
  const u = c.engine ? c.engine.userData : {};
  return { open: true, engine: c.kind, exploded: c.goal > 0.5, e: c.e, parts: parts.length, labels: parts.filter(p => p.userData.label).map(p => p.userData.label),
           loading: !!c.loading, real: !!u.real, ids: u.ids || [], missing: u.missing || [] };
}
// a fixed angle (for previews and tests): az / el in degrees, zoom; the idle turn waits until the user moves it
function view(v = {}) { const c = cur; if (!c) return; if (v.az !== undefined) c.az = v.az; if (v.el !== undefined) c.el = v.el; if (v.zoom !== undefined) c.zoom = v.zoom; c.lastUser = performance.now() + 1e9; c.dirty = true; }
function close() {
  const c = cur; if (!c) return; cur = null; waitNote(c, ''); c.disposed = true; cancelAnimationFrame(c.raf); c.ro.disconnect();
  c.scene.traverse((o) => { if (o.geometry) o.geometry.dispose(); if (o.material) [].concat(o.material).forEach((m) => { for (const k in m) if (m[k] && m[k].isTexture) m[k].dispose(); m.dispose(); }); });
  c.pmrem.dispose(); c.renderer.dispose(); c.renderer.forceContextLoss(); c.cv.remove(); c.layer.remove();
}
if (typeof window !== 'undefined') window.pitEngine = { ENGINES, REAL, open, close, setEngine, explode, state, view, buildEngine, assembleReal, explodeAt };
