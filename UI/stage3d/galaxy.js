// The Crate - Beat Galaxy: every beat in your crate is a star. Similar beats cluster; colour = key, size = fit.
// Own renderer + canvas; renders only while mounted and visible. Falls back to 2D when WebGL isn't available.
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';

const G = window.crateGalaxy = { mounted: false, mode: 'off', stars: 0 };
let canvas = null, overlay = null, renderer = null, composer = null, bloom = null, scene, camera, raf = 0;
let beats = [], byPath = new Map(), selected = '', nowPath = '', nowLevel = 0, hoverIdx = -1;
let pickCb = () => {}, hoverCb = () => {}, playCb = () => {}, lastPick = { i: -1, t: 0 };
let points = null, lines = null, ring = null, orbiters = null, nebula = null, flat2d = false;
const cam = { yaw: 0.6, pitch: 0.35, dist: 3.4, target: new THREE.Vector3(), goal: new THREE.Vector3(), tour: false, tourT: 0, tourI: 0 };
const proj = new THREE.Vector3();

function hash(s) { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return ((h >>> 0) % 10000) / 10000; }
const relMaj = (k) => k < 0 ? -1 : (k >= 12 ? (k % 12 + 3) % 12 : k % 12);
const camNum = (k) => ((relMaj(k) * 7) % 12 + 7) % 12 + 1;
function keyColor(k) { const c = new THREE.Color(); if (k == null || k < 0) return c.setHSL(0, 0, 0.55); return c.setHSL(((camNum(k) - 1) * 30) / 360, 0.75, k >= 12 ? 0.58 : 0.68); }
function similar(a, b) {
  if (!a || !b || !a.tb || !b.tb) return 0;
  let d = 0; for (let i = 0; i < 8; i++) d += (a.tb[i] - b.tb[i]) ** 2;
  let ca = 0, cb = 0, cab = 0; for (let i = 0; i < 12; i++) { ca += (a.ch?.[i] || 0) ** 2; cb += (b.ch?.[i] || 0) ** 2; cab += (a.ch?.[i] || 0) * (b.ch?.[i] || 0); }
  const chroma = ca > 0 && cb > 0 ? cab / Math.sqrt(ca * cb) : 0.5;
  let tr = a.bpm > 0 && b.bpm > 0 ? Math.abs(Math.log2(a.bpm / b.bpm)) : 0.5; tr = Math.min(tr, Math.abs(tr - 1));
  return 0.45 * Math.exp(-d * 4) + 0.35 * chroma + 0.2 * Math.exp(-tr * 8);
}

// Where a beat sits: x = energy, y = brightness, z = mood (normalised across the crate so it always fills the space)
function layout(list) {
  const raw = list.map(e => {
    const tb = e.tb || [0.3, 0.4, 0.2, 0.3, 0.4, 0.2, 0.5, 1];
    const energy = (e.lufs ?? -14) / 10 + tb[6] * 1.2;
    const bright = tb[0] * 0.7 + tb[1] * 0.3;
    const mood = (e.k >= 12 ? -0.6 : 0.6) + (tb[5] - tb[3]) * 1.5;
    return [energy, bright, mood];
  });
  const lo = [1e9, 1e9, 1e9], hi = [-1e9, -1e9, -1e9];
  raw.forEach(r => r.forEach((v, i) => { lo[i] = Math.min(lo[i], v); hi[i] = Math.max(hi[i], v); }));
  return raw.map((r, n) => {
    const p = r.map((v, i) => hi[i] - lo[i] > 1e-6 ? ((v - lo[i]) / (hi[i] - lo[i]) - 0.5) * 2 : 0);
    const j = hash(list[n].p || String(n)), j2 = hash((list[n].p || '') + '#');
    return new THREE.Vector3(p[0] + (j - 0.5) * 0.12, p[1] + (j2 - 0.5) * 0.12, p[2] + (j - j2) * 0.12);
  });
}

// ---------------- glow sprite texture ----------------
function glowTexture() {
  const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d');
  const r = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(0.18, 'rgba(255,255,255,0.85)'); r.addColorStop(0.45, 'rgba(255,255,255,0.22)'); r.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = r; g.fillRect(0, 0, 64, 64); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

const starVS = `attribute float size; attribute vec3 color; attribute float alpha; varying vec3 vC; varying float vA;
  uniform float uScale; uniform float uTime; attribute float phase;
  void main() { vC = color; vA = alpha * (0.82 + 0.18 * sin(uTime * 1.7 + phase * 6.283)); vec4 mv = modelViewMatrix * vec4(position, 1.0);
    gl_PointSize = size * uScale / -mv.z; gl_Position = projectionMatrix * mv; }`;
const starFS = `uniform sampler2D uTex; varying vec3 vC; varying float vA;
  void main() { vec4 t = texture2D(uTex, gl_PointCoord); gl_FragColor = vec4(vC * t.rgb, t.a * vA); }`;

function build() {
  scene = new THREE.Scene();
  camera = new THREE.PerspectiveCamera(50, 1, 0.01, 100);
  // nebula: faint drifting dust
  const N = 1400, pos = new Float32Array(N * 3), col = new Float32Array(N * 3), size = new Float32Array(N), alpha = new Float32Array(N), ph = new Float32Array(N);
  for (let i = 0; i < N; i++) {
    const r = 2.2 + Math.random() * 4, a = Math.random() * Math.PI * 2, b = (Math.random() - 0.5) * Math.PI;
    pos.set([r * Math.cos(a) * Math.cos(b), r * Math.sin(b) * 0.6, r * Math.sin(a) * Math.cos(b)], i * 3);
    const c = new THREE.Color().setHSL(0.55 + Math.random() * 0.35, 0.6, 0.5); col.set([c.r, c.g, c.b], i * 3);
    size[i] = 0.015 + Math.random() * 0.035; alpha[i] = 0.08 + Math.random() * 0.22; ph[i] = Math.random();
  }
  nebula = new THREE.Points(geomOf(pos, col, size, alpha, ph), starMaterial());
  scene.add(nebula);
  // now-playing ring + orbiting sparks
  ring = new THREE.Mesh(new THREE.RingGeometry(0.09, 0.1, 64), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.85, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, depthWrite: false }));
  ring.visible = false; scene.add(ring);
  const O = 40, op = new Float32Array(O * 3), oc = new Float32Array(O * 3).fill(1), os = new Float32Array(O).fill(0.014), oa = new Float32Array(O).fill(0.9), oph = new Float32Array(O);
  for (let i = 0; i < O; i++) oph[i] = i / O;
  orbiters = new THREE.Points(geomOf(op, oc, os, oa, oph), starMaterial()); orbiters.visible = false; scene.add(orbiters);
  lines = new THREE.LineSegments(new THREE.BufferGeometry(), new THREE.LineBasicMaterial({ color: 0x9ecbff, transparent: true, opacity: 0.35, blending: THREE.AdditiveBlending, depthWrite: false }));
  scene.add(lines);
}
let tex = null;
function starMaterial() {
  tex = tex || glowTexture();
  return new THREE.ShaderMaterial({ uniforms: { uTex: { value: tex }, uScale: { value: 300 }, uTime: { value: 0 } }, vertexShader: starVS, fragmentShader: starFS,
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending });
}
function geomOf(pos, col, size, alpha, ph) {
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.BufferAttribute(col, 3));
  g.setAttribute('size', new THREE.BufferAttribute(size, 1)); g.setAttribute('alpha', new THREE.BufferAttribute(alpha, 1)); g.setAttribute('phase', new THREE.BufferAttribute(ph, 1));
  return g;
}

function rebuildStars() {
  if (!scene) return;
  if (points) { scene.remove(points); points.geometry.dispose(); points.material.dispose(); points = null; }
  const n = beats.length; G.stars = n; if (!n) return;
  const pos = new Float32Array(n * 3), col = new Float32Array(n * 3), size = new Float32Array(n), alpha = new Float32Array(n), ph = new Float32Array(n);
  beats.forEach((b, i) => {
    pos.set([b.pos.x, b.pos.y, b.pos.z], i * 3);
    const c = keyColor(b.k); col.set([c.r, c.g, c.b], i * 3);
    size[i] = 0.07 + (b.fit ?? 50) / 100 * 0.15 + (b.st ? 0.04 : 0);
    alpha[i] = b.dim ? 0.15 : 0.75 + (b.st ? 0.25 : 0); ph[i] = hash(b.p || String(i));
  });
  points = new THREE.Points(geomOf(pos, col, size, alpha, ph), starMaterial()); scene.add(points);
  updateLinks();
}
function updateLinks() {
  if (!lines) return;
  const centre = byPath.get(selected) || byPath.get(nowPath); const v = [];
  if (centre) {
    beats.filter(b => b !== centre).map(b => [b, similar(centre, b)]).sort((a, b) => b[1] - a[1]).slice(0, 5)
      .forEach(([b]) => v.push(centre.pos.x, centre.pos.y, centre.pos.z, b.pos.x, b.pos.y, b.pos.z));
  }
  lines.geometry.dispose(); lines.geometry = new THREE.BufferGeometry(); lines.geometry.setAttribute('position', new THREE.Float32BufferAttribute(v, 3));
}

// ---------------- camera ----------------
function camPos() {
  const cp = Math.cos(cam.pitch);
  return new THREE.Vector3(Math.sin(cam.yaw) * cp, Math.sin(cam.pitch), Math.cos(cam.yaw) * cp).multiplyScalar(cam.dist).add(cam.target);
}
function project(v, W, H) { proj.copy(v).project(camera); return { x: (proj.x * 0.5 + 0.5) * W, y: (-proj.y * 0.5 + 0.5) * H, z: proj.z }; }
// 2D fallback camera: same yaw/pitch maths without WebGL
function project2d(v, W, H) {
  const p = v.clone().sub(cam.target); const cy = Math.cos(cam.yaw), sy = Math.sin(cam.yaw), cp = Math.cos(cam.pitch), sp = Math.sin(cam.pitch);
  const x = p.x * cy - p.z * sy, z0 = p.x * sy + p.z * cy, y = p.y * cp - z0 * sp, z = p.y * sp + z0 * cp;
  const d = cam.dist - z, f = (H * 0.9) / Math.max(0.2, d);
  return { x: W / 2 + x * f, y: H / 2 - y * f, z: d > 0.05 ? 0.5 : 2, s: f };
}

// ---------------- frame ----------------
let lastT = performance.now();
function frame() {
  if (!G.mounted) return; raf = requestAnimationFrame(frame);
  if (!canvas.offsetParent) return;                         // hidden: don't burn GPU
  const now = performance.now(), dt = Math.min(0.05, (now - lastT) / 1000); lastT = now;
  const W = canvas.clientWidth, H = canvas.clientHeight; if (!W || !H) return;
  // tour: glide from best fit to best fit
  if (cam.tour && beats.length) {
    cam.tourT += dt; if (cam.tourT > 3.5) { cam.tourT = 0; const top = beats.filter(b => !b.dim).sort((a, b) => (b.fit ?? 0) - (a.fit ?? 0)).slice(0, 8); if (top.length) { cam.tourI = (cam.tourI + 1) % top.length; cam.goal.copy(top[cam.tourI].pos); hoverIdx = beats.indexOf(top[cam.tourI]); } }
    cam.yaw += dt * 0.12;
  } else cam.yaw += dt * 0.02;                                // slow drift
  cam.target.lerp(cam.goal, 1 - Math.pow(0.02, dt));
  if (flat2d) return draw2d(W, H, now / 1000);
  if (renderer.domElement.width !== Math.round(W * renderer.getPixelRatio()) || renderer.domElement.height !== Math.round(H * renderer.getPixelRatio())) {
    renderer.setSize(W, H, false); composer.setSize(W, H); camera.aspect = W / H; camera.updateProjectionMatrix();
  }
  camera.position.copy(camPos()); camera.lookAt(cam.target);
  const t = now / 1000;
  [points, nebula, orbiters].forEach(o => { if (o) { o.material.uniforms.uTime.value = t; o.material.uniforms.uScale.value = H / (2 * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2))); } });
  nebula.rotation.y = t * 0.01;
  const np = byPath.get(nowPath);
  ring.visible = orbiters.visible = !!np;
  if (np) {
    ring.position.copy(np.pos); ring.quaternion.copy(camera.quaternion);
    const s = 1 + nowLevel * 1.6 + 0.15 * Math.sin(t * 4); ring.scale.setScalar(s); ring.material.color.copy(keyColor(np.k));
    const a = orbiters.geometry.attributes.position, ph = orbiters.geometry.attributes.phase;
    for (let i = 0; i < a.count; i++) { const ang = ph.array[i] * Math.PI * 2 + t * (0.8 + nowLevel * 3), r = 0.12 + 0.05 * Math.sin(t * 2 + i) + nowLevel * 0.08;
      a.setXYZ(i, np.pos.x + Math.cos(ang) * r, np.pos.y + Math.sin(ang * 1.3) * r * 0.5, np.pos.z + Math.sin(ang) * r); }
    a.needsUpdate = true;
  }
  composer.render();
  drawOverlay(W, H, (v) => project(v, W, H));
}

function draw2d(W, H, t) {
  const c = canvas.getContext('2d'); const dpr = Math.min(2, window.devicePixelRatio || 1);
  if (canvas.width !== Math.round(W * dpr)) { canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr); }
  c.setTransform(dpr, 0, 0, dpr, 0, 0); c.clearRect(0, 0, W, H); c.fillStyle = '#04060b'; c.fillRect(0, 0, W, H);
  const pts = beats.map(b => ({ b, p: project2d(b.pos, W, H) })).sort((a, b) => b.p.s - a.p.s);
  pts.forEach(({ b, p }) => {
    const r = Math.max(1.5, (3 + (b.fit ?? 50) / 100 * 6) * p.s / (H * 0.3)), col = keyColor(b.k);
    c.globalAlpha = b.dim ? 0.15 : 0.9; c.fillStyle = `rgb(${col.r * 255 | 0},${col.g * 255 | 0},${col.b * 255 | 0})`;
    c.beginPath(); c.arc(p.x, p.y, r, 0, Math.PI * 2); c.fill();
    if (b.p === nowPath) { c.strokeStyle = '#fff'; c.lineWidth = 1.5; c.beginPath(); c.arc(p.x, p.y, r + 4 + nowLevel * 8, 0, Math.PI * 2); c.stroke(); }
  });
  c.globalAlpha = 1; drawOverlay(W, H, (v) => project2d(v, W, H), c);
}

// labels: axis words, hovered star, the best fits - clamped inside the view and never overlapping
function drawOverlay(W, H, P, ctx2d) {
  let c = ctx2d;
  if (!c) {
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    if (overlay.width !== Math.round(W * dpr) || overlay.height !== Math.round(H * dpr)) { overlay.width = Math.round(W * dpr); overlay.height = Math.round(H * dpr); }
    c = overlay.getContext('2d'); c.setTransform(dpr, 0, 0, dpr, 0, 0); c.clearRect(0, 0, W, H);
  }
  const placed = [];
  const tag = (text, x, y, col, bold) => {
    c.font = (bold ? '600 ' : '') + Math.max(9, Math.min(12, W / 90)) + 'px system-ui, sans-serif';
    const w = c.measureText(text).width + 10, h = 16;
    x = Math.max(4, Math.min(W - w - 4, x)); y = Math.max(4, Math.min(H - h - 4, y));
    for (let k = 0; k < 6 && placed.some(r => x < r.x + r.w && r.x < x + w && y < r.y + r.h && r.y < y + h); k++) y += h + 2;
    if (placed.some(r => x < r.x + r.w && r.x < x + w && y < r.y + r.h && r.y < y + h) || y > H - h - 4) return;
    placed.push({ x, y, w, h });
    c.fillStyle = 'rgba(4,6,11,0.72)'; c.fillRect(x, y, w, h); c.strokeStyle = col; c.globalAlpha = 0.6; c.strokeRect(x + 0.5, y + 0.5, w - 1, h - 1); c.globalAlpha = 1;
    c.fillStyle = '#e5e7eb'; c.fillText(text, x + 5, y + 12);
  };
  const hov = beats[hoverIdx], np = byPath.get(nowPath), sel = byPath.get(selected);
  const show = [];
  if (hov) show.push([hov, true]);
  if (np && np !== hov) show.push([np, true]);
  if (sel && sel !== hov && sel !== np) show.push([sel, true]);
  beats.filter(b => !b.dim && !show.some(s => s[0] === b)).sort((a, b) => (b.fit ?? 0) - (a.fit ?? 0)).slice(0, 6).forEach(b => show.push([b, false]));
  show.forEach(([b, strong]) => {
    const p = P(b.pos); if (p.z > 1 || p.z < -1) return;
    const col = '#' + keyColor(b.k).getHexString();
    tag((b === np ? '▶ ' : '') + b.n + (strong ? `  ·  ${Math.round(b.bpm || 0)} BPM · ${b.keyName || ''} · fit ${b.fit ?? '?'}` : ''), p.x + 10, p.y - 8, col, strong);
  });
  // axis words
  c.font = '600 9px system-ui, sans-serif'; c.fillStyle = 'rgba(156,163,175,0.7)';
  c.fillText('ENERGY ⟶', W - 70, H - 8); c.save(); c.translate(10, 70); c.rotate(-Math.PI / 2); c.fillText('BRIGHTER ⟶', 0, 0); c.restore();
  c.fillText('DARK ◂ MOOD ▸ BRIGHT', 10, H - 8);
  if (!beats.length) { c.font = '13px system-ui, sans-serif'; c.fillStyle = '#9ca3af'; c.textAlign = 'center'; c.fillText('Add a folder of beats to see your galaxy', W / 2, H / 2); c.textAlign = 'left'; }
}

// ---------------- picking + input ----------------
function nearest(mx, my) {
  const W = canvas.clientWidth, H = canvas.clientHeight; let best = -1, bd = 22 * 22;
  beats.forEach((b, i) => { const p = flat2d ? project2d(b.pos, W, H) : project(b.pos, W, H); if (p.z > 1) return; let d = (p.x - mx) ** 2 + (p.y - my) ** 2; if (b.p === selected) d *= 0.35;   // the star you picked wins near it
    if (d < bd) { bd = d; best = i; } });
  return best;
}
function bindInput() {
  let drag = null, moved = 0;
  const xy = (e) => { const r = canvas.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
  canvas.addEventListener('pointerdown', (e) => { drag = { x: e.clientX, y: e.clientY, shift: e.shiftKey }; moved = 0; canvas.setPointerCapture(e.pointerId); cam.tour = false; });
  canvas.addEventListener('pointermove', (e) => {
    if (drag) {
      const dx = e.clientX - drag.x, dy = e.clientY - drag.y; drag.x = e.clientX; drag.y = e.clientY; moved += Math.abs(dx) + Math.abs(dy);
      if (drag.shift) { const r = new THREE.Vector3(Math.cos(cam.yaw), 0, -Math.sin(cam.yaw)); cam.goal.addScaledVector(r, -dx * 0.004 * cam.dist).add(new THREE.Vector3(0, dy * 0.004 * cam.dist, 0)); }
      else { cam.yaw -= dx * 0.006; cam.pitch = Math.max(-1.3, Math.min(1.3, cam.pitch + dy * 0.005)); }
      return;
    }
    const [mx, my] = xy(e), i = nearest(mx, my);
    if (i !== hoverIdx) { hoverIdx = i; canvas.style.cursor = i >= 0 ? 'pointer' : 'grab'; hoverCb(i >= 0 ? beats[i] : null); }
  });
  canvas.addEventListener('pointerup', (e) => {
    const wasDrag = moved > 4; drag = null; if (wasDrag) return;
    if (performance.now() - lastPick.t < 450) return;   // second click of a double-click: keep the first pick
    const [mx, my] = xy(e), i = nearest(mx, my); if (i >= 0) { lastPick = { i, t: performance.now() }; selected = beats[i].p; cam.goal.copy(beats[i].pos); updateLinks(); pickCb(beats[i]); }
  });
  canvas.addEventListener('dblclick', (e) => { const [mx, my] = xy(e), i = performance.now() - lastPick.t < 600 && lastPick.i >= 0 ? lastPick.i : nearest(mx, my); if (i >= 0) playCb(beats[i]); else G.resetView(); });
  canvas.addEventListener('wheel', (e) => { e.preventDefault(); cam.dist = Math.max(0.4, Math.min(9, cam.dist * (e.deltaY > 0 ? 1.1 : 1 / 1.1))); }, { passive: false });
}

// ---------------- API ----------------
G.mount = (cv, ov, opts = {}) => {
  if (G.mounted && canvas === cv) return;
  canvas = cv; overlay = ov; G.mounted = true; flat2d = !!opts.flat;
  if (!flat2d && !renderer) {
    try { renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false, powerPreference: 'high-performance' }); } catch (e) { renderer = null; }
    if (!renderer || !renderer.getContext()) { renderer = null; flat2d = true; }
    else {
      renderer.setPixelRatio(Math.min(1.5, window.devicePixelRatio || 1)); renderer.setClearColor(0x04060b, 1);
      build(); rebuildStars();
      composer = new EffectComposer(renderer); composer.addPass(new RenderPass(scene, camera));
      bloom = new UnrealBloomPass(new THREE.Vector2(256, 256), 0.9, 0.55, 0.15); composer.addPass(bloom); composer.addPass(new OutputPass());
      bindInput();
    }
  } else if (flat2d && !G._bound2d) { G._bound2d = true; bindInput(); }
  G.mode = flat2d ? '2d' : 'webgl'; canvas.dataset.mode = G.mode;
  if (overlay) overlay.style.display = flat2d ? 'none' : '';
  cancelAnimationFrame(raf); lastT = performance.now(); raf = requestAnimationFrame(frame);
};
G.unmount = () => { G.mounted = false; cancelAnimationFrame(raf); };
G.setBeats = (list) => {
  const pos = layout(list);
  beats = list.map((e, i) => Object.assign({}, e, { pos: pos[i] })); byPath = new Map(beats.map(b => [b.p, b])); G.stars = beats.length;
  if (hoverIdx >= beats.length) hoverIdx = -1;
  rebuildStars();
};
G.setNow = (path, level) => { if (path !== nowPath) { nowPath = path || ''; updateLinks(); } nowLevel = Math.max(0, Math.min(1, level || 0)); };
G.setSelected = (path) => { if (path === selected) return; selected = path || ''; const b = byPath.get(selected); if (b) cam.goal.copy(b.pos); updateLinks(); };
G.onPick = (cb) => { pickCb = cb; }; G.onHover = (cb) => { hoverCb = cb; }; G.onPlay = (cb) => { playCb = cb; };
G.tour = (on) => { cam.tour = on === undefined ? !cam.tour : !!on; cam.tourT = 9; return cam.tour; };
G.resetView = () => { cam.yaw = 0.6; cam.pitch = 0.35; cam.dist = 3.4; cam.goal.set(0, 0, 0); cam.tour = false; };
G.starScreen = (path) => { const b = byPath.get(path); if (!b || !canvas) return null; const W = canvas.clientWidth, H = canvas.clientHeight; return flat2d ? project2d(b.pos, W, H) : (camera ? project(b.pos, W, H) : null); };
