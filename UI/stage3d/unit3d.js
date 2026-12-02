// The Solution - each unit's real 3D model (made from its photoreal picture: ComfyUI Pixal3D / TRELLIS.2, cleaned in Blender).
// window.unit3d.open(host, url, opts) puts the model in `host` with its own canvas: drag to turn it all the way round,
// wheel / pinch to zoom, double-click to reset; it turns slowly by itself until you grab it. Renders only while something moves.
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';

const START = { az: -35, el: 16 };          // the photo's angle: front-left three-quarter
let cur = null;

function shadowTexture() {
  const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d');
  const r = g.createRadialGradient(64, 64, 4, 64, 64, 62); r.addColorStop(0, 'rgba(0,0,0,0.55)'); r.addColorStop(1, 'rgba(0,0,0,0)');
  g.fillStyle = r; g.fillRect(0, 0, 128, 128); return new THREE.CanvasTexture(c);
}

function open(host, url, opts = {}) {
  close();
  let renderer;
  try { renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' }); }
  catch (e) { return Promise.resolve({ ok: false, err: 'This computer\'s graphics can\'t show 3D here (no WebGL)' }); }
  if (!renderer.getContext()) return Promise.resolve({ ok: false, err: 'This computer\'s graphics can\'t show 3D here (no WebGL)' });
  renderer.setClearColor(0x000000, 0); renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, opts.lowQuality ? 1 : 2));
  const cv = renderer.domElement; cv.className = 'unit3d-canvas'; cv.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;touch-action:none;cursor:grab;';
  host.appendChild(cv);
  const scene = new THREE.Scene(), pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  const key = new THREE.DirectionalLight(0xffffff, 1.4); key.position.set(-1.2, 2.0, 1.6); scene.add(key);
  const rim = new THREE.DirectionalLight(new THREE.Color(opts.accent || '#88aaff'), 0.6); rim.position.set(1.5, 0.8, -1.8); scene.add(rim);
  const cam = new THREE.PerspectiveCamera(30, 1, 0.001, 100);
  const st = { az: START.az, el: START.el, zoom: 1, spin: opts.spin !== false, dirty: true, raf: 0, size: 1, center: new THREE.Vector3(),
               drag: null, pinch: null, lastUser: 0, model: null, disposed: false };
  cur = { renderer, scene, cam, st, host, cv, pmrem };

  const place = () => {
    const a = st.az * Math.PI / 180, e = st.el * Math.PI / 180, d = st.size * 1.45 / st.zoom, c = st.center;
    cam.position.set(c.x + d * Math.sin(a) * Math.cos(e), c.y + d * Math.sin(e), c.z + d * Math.cos(a) * Math.cos(e)); cam.lookAt(c);
  };
  const resize = () => {
    const w = Math.max(1, host.clientWidth), h = Math.max(1, host.clientHeight);
    renderer.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); st.dirty = true;
  };
  const ro = new ResizeObserver(resize); ro.observe(host); cur.ro = ro; resize();
  let last = performance.now();
  const tick = (now) => {
    if (st.disposed) return;
    st.raf = requestAnimationFrame(tick);
    const dt = Math.min(0.1, (now - last) / 1000); last = now;
    if (st.spin && !st.drag && now - st.lastUser > 6000 && st.model) { st.az += dt * 9; st.dirty = true; }   // a slow turn when left alone
    if (!st.dirty || document.hidden) return;
    st.dirty = false; place(); renderer.render(scene, cam);
  };
  st.raf = requestAnimationFrame(tick);

  // drag = turn (all the way round; tilt is held between looking up a little and looking down from above)
  cv.addEventListener('pointerdown', (e) => {
    cv.setPointerCapture(e.pointerId); st.lastUser = performance.now();
    if (st.drag && e.pointerType === 'touch') { st.pinch = { d: Math.hypot(e.clientX - st.drag.x, e.clientY - st.drag.y), z: st.zoom }; return; }
    st.drag = { x: e.clientX, y: e.clientY, az: st.az, el: st.el, id: e.pointerId }; cv.style.cursor = 'grabbing';
  });
  cv.addEventListener('pointermove', (e) => {
    if (!st.drag) return; st.lastUser = performance.now();
    if (st.pinch && e.pointerId !== st.drag.id) { const d = Math.hypot(e.clientX - st.drag.x, e.clientY - st.drag.y); st.zoom = THREE.MathUtils.clamp(st.pinch.z * d / Math.max(1, st.pinch.d), 0.6, 4); st.dirty = true; return; }
    if (e.pointerId !== st.drag.id) return;
    const k = e.shiftKey ? 0.12 : 0.4;
    st.az = st.drag.az - (e.clientX - st.drag.x) * k; st.el = THREE.MathUtils.clamp(st.drag.el + (e.clientY - st.drag.y) * k, -12, 80); st.dirty = true;
  });
  const up = (e) => { if (st.drag && e.pointerId === st.drag.id) { st.drag = null; st.pinch = null; cv.style.cursor = 'grab'; } else st.pinch = null; };
  cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);
  cv.addEventListener('wheel', (e) => { e.preventDefault(); st.lastUser = performance.now(); st.zoom = THREE.MathUtils.clamp(st.zoom * (e.deltaY < 0 ? 1.1 : 1 / 1.1), 0.6, 4); st.dirty = true; }, { passive: false });
  cv.addEventListener('dblclick', () => reset());

  return new Promise((resolve) => {
    const loader = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
    loader.load(url, (g) => {
      if (st.disposed) return resolve({ ok: false, err: 'closed' });
      const m = g.scene; scene.add(m); st.model = m;
      const box = new THREE.Box3().setFromObject(m); box.getCenter(st.center); st.size = box.getSize(new THREE.Vector3()).length();
      const sh = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: shadowTexture(), transparent: true, depthWrite: false }));
      const sz = box.getSize(new THREE.Vector3()); sh.scale.set(sz.x * 1.5, sz.z * 1.7, 1); sh.rotation.x = -Math.PI / 2; sh.position.set(st.center.x, box.min.y + 0.0005, st.center.z); scene.add(sh);
      let tris = 0; m.traverse((o) => { if (o.isMesh) { tris += (o.geometry.index ? o.geometry.index.count : o.geometry.attributes.position.count) / 3; } });
      st.dirty = true; resolve({ ok: true, triangles: Math.round(tris) });
    }, undefined, (err) => resolve({ ok: false, err: String(err && err.message || err) }));
  });
}

function reset() { if (!cur) return; const st = cur.st; st.az = START.az; st.el = START.el; st.zoom = 1; st.lastUser = performance.now(); st.dirty = true; }
function setSpin(on) { if (cur) { cur.st.spin = !!on; cur.st.lastUser = 0; cur.st.dirty = true; } }
function turn(deg) { if (cur) { cur.st.az += deg; cur.st.lastUser = performance.now(); cur.st.dirty = true; } }
function state() { return cur ? { open: true, az: cur.st.az, el: cur.st.el, zoom: cur.st.zoom, loaded: !!cur.st.model, spin: cur.st.spin } : { open: false }; }

function close() {
  if (!cur) return;
  const c = cur; cur = null; c.st.disposed = true; cancelAnimationFrame(c.st.raf); c.ro.disconnect();
  c.scene.traverse((o) => { if (o.geometry) o.geometry.dispose(); if (o.material) [].concat(o.material).forEach((mt) => { for (const k in mt) if (mt[k] && mt[k].isTexture) mt[k].dispose(); mt.dispose(); }); });
  c.pmrem.dispose(); c.renderer.dispose(); c.renderer.forceContextLoss(); c.cv.remove();
}

window.unit3d = { open, close, reset, setSpin, turn, state };
