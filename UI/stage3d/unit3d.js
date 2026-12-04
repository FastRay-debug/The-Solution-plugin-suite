// The Solution - each unit's real 3D model (made from its photoreal picture: ComfyUI Pixal3D / TRELLIS.2, cleaned in Blender).
// window.unit3d.open(host, url, opts) puts the model in `host` with its own canvas: drag to turn it all the way round,
// wheel / pinch to zoom, double-click to reset; it turns slowly by itself until you grab it. Renders only while something moves.
// Live controls: each model was built facing the camera of its photo, so the faceplate's knob and switch sockets were matched
// onto it (unit3d_anchors.json). opts.controls gives the knobs (drag / wheel / double-click) and switches (click) that sit there,
// in the faceplate's own order; they follow the model as it turns and hide when they face away or something is in front.
// opts.controls.meters (optional) are read-only dials on the model (The Pit Wall's VU): a needle that follows get() 0..1.
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';
import ANCHORS from './unit3d_anchors.json';   // where each faceplate knob / switch sits on the model (packaging/3d/fit_anchors.js)

const START = { az: 0, el: 0 };              // the photo's own angle: each model was built facing its photo's camera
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
               drag: null, pinch: null, lastUser: 0, model: null, disposed: false, camMoved: 0, occl: null };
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
    if (st.occl && now - st.camMoved > 150) { st.occl(); st.occl = null; }
    if (!st.dirty || document.hidden) return;
    st.dirty = false; place(); renderer.render(scene, cam); if (cur && cur.placeCtl) { cur.placeCtl(); st.camMoved = now; st.occl = cur.occlude; }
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
      const nCtl = buildControls(cur, opts, m);
      st.dirty = true; resolve({ ok: true, triangles: Math.round(tris), controls: nCtl });
    }, undefined, (err) => resolve({ ok: false, err: String(err && err.message || err) }));
  });
}

// ---- the live controls on the model
function buildControls(c, opts, model) {
  const a = ANCHORS[opts.unit], ctl = opts.controls;
  if (!a || !ctl) return 0;
  const layer = document.createElement('div'); layer.className = 'u3d-ctl'; layer.style.cssText = 'position:absolute;inset:0;pointer-events:none;overflow:hidden;';
  c.host.appendChild(layer); c.layer = layer;
  const items = [], meshes = []; model.traverse((o) => { if (o.isMesh) meshes.push(o); });
  const mk = (anchor, kind, i) => {
    if (!anchor) return;
    const el = document.createElement('div'); el.className = 'u3d-' + kind; el.dataset.i = i; el.style.cssText = 'position:absolute;pointer-events:auto;';
    layer.appendChild(el);
    items.push({ el, kind, i, p: new THREE.Vector3(anchor[0], anchor[1], anchor[2]), n: new THREE.Vector3(anchor[3], anchor[4], anchor[5]), r: anchor[6], hidden: false, blocked: false });
  };
  (a.k || []).forEach((an, i) => { if (ctl.knobs[i]) mk(an, 'k', i); });
  (a.t || []).forEach((an, i) => { if (ctl.toggles[i]) mk(an, 't', i); });
  (a.d || []).forEach((an, i) => { if (ctl.meters && ctl.meters[i]) mk(an, 'd', i); });
  const svg = (n) => `<svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="27" fill="none" stroke="rgba(0,0,0,.55)" stroke-width="7" stroke-dasharray="127 170" transform="rotate(135 32 32)"/>`
    + `<circle cx="32" cy="32" r="27" fill="none" stroke="var(--accent)" stroke-width="5" stroke-linecap="round" stroke-dasharray="${(n * 127).toFixed(1)} 170" transform="rotate(135 32 32)"/></svg>`;
  const dial = (n) => { const ang = (-50 + 100 * n) * Math.PI / 180, x = 32 + 24 * Math.sin(ang), y = 44 - 24 * Math.cos(ang);
    return `<svg viewBox="0 0 64 64"><path d="M13.6 28.6 A24 24 0 0 1 50.4 28.6" fill="none" stroke="rgba(0,0,0,.5)" stroke-width="4"/>`
      + `<path d="M39.7 21.3 A24 24 0 0 1 50.4 28.6" fill="none" stroke="#e0402a" stroke-width="4"/>`
      + `<line x1="32" y1="44" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" stroke="var(--accent)" stroke-width="2.5" stroke-linecap="round"/><circle cx="32" cy="44" r="3" fill="var(--accent)"/></svg>`; };
  const show = (it) => {
    if (it.kind === 'd') { const m = ctl.meters[it.i], n = Math.round(Math.min(1, Math.max(0, m.get())) * 200) / 200; if (it.lastN !== n) { it.lastN = n; it.el.innerHTML = dial(n); } it.el.setAttribute('data-tip', m.label + ': ' + m.text()); return; }
    if (it.kind === 'k') { const k = ctl.knobs[it.i], n = k.get(); if (it.lastN !== n) { it.lastN = n; it.el.innerHTML = svg(n); } it.el.setAttribute('data-tip', k.label + ': ' + k.text() + ' · drag up / down (Shift = fine), wheel, double-click = default'); }
    else { const t = ctl.toggles[it.i], on = !!t.on(); it.el.classList.toggle('on', on); it.el.setAttribute('data-tip', t.label + (on ? ': ON' : ': off') + ' · click'); }
  };
  items.forEach((it) => {
    show(it);
    if (it.kind === 'd') { it.el.addEventListener('pointerdown', (e) => e.stopPropagation()); return; }   // a meter: look only
    if (it.kind === 'k') {
      const k = ctl.knobs[it.i];
      it.el.addEventListener('pointerdown', (e) => { e.stopPropagation(); e.preventDefault(); it.el.setPointerCapture(e.pointerId); it.drag = { y: e.clientY, n: k.get() }; it.el.classList.add('turning'); });
      it.el.addEventListener('pointermove', (e) => { if (!it.drag) return; e.stopPropagation(); k.setNorm(Math.min(1, Math.max(0, it.drag.n - (e.clientY - it.drag.y) / 160 * (e.shiftKey ? 0.2 : 1)))); show(it); });
      const end = () => { it.drag = null; it.el.classList.remove('turning'); };
      it.el.addEventListener('pointerup', end); it.el.addEventListener('pointercancel', end);
      it.el.addEventListener('wheel', (e) => { e.preventDefault(); e.stopPropagation(); k.setNorm(Math.min(1, Math.max(0, k.get() + (e.deltaY < 0 ? 1 : -1) * (e.shiftKey ? 0.005 : 0.02)))); show(it); }, { passive: false });
      it.el.addEventListener('dblclick', (e) => { e.stopPropagation(); k.reset(); show(it); });
    } else {
      const t = ctl.toggles[it.i];
      it.el.addEventListener('pointerdown', (e) => e.stopPropagation());
      it.el.addEventListener('click', (e) => { e.stopPropagation(); t.click(); setTimeout(() => show(it), 60); });
      it.el.addEventListener('dblclick', (e) => e.stopPropagation());
    }
  });
  c.ctlTimer = setInterval(() => items.forEach((it) => { if (it.kind !== 'd') show(it); }), 250);   // the DAW, MIDI or the faceplate moved something
  if (items.some((it) => it.kind === 'd')) c.meterTimer = setInterval(() => items.forEach((it) => { if (it.kind === 'd' && !it.hidden && !it.blocked) show(it); }), 50);   // meters move with the music
  const v = new THREE.Vector3(), toCam = new THREE.Vector3(), side = new THREE.Vector3();
  c.placeCtl = () => {
    const w = c.host.clientWidth, h = c.host.clientHeight, on = c.ctlOn !== false;
    for (const it of items) {
      toCam.copy(c.cam.position).sub(it.p).normalize();
      const facing = it.n.dot(toCam);
      v.copy(it.p).project(c.cam);
      side.copy(toCam).cross(c.cam.up).normalize().multiplyScalar(it.r).add(it.p).project(c.cam);
      const rad = Math.max(it.kind === 't' ? 6 : 9, Math.hypot((side.x - v.x) * w / 2, (side.y - v.y) * h / 2) * (it.kind === 't' ? 0.9 : it.kind === 'd' ? 1.0 : 1.25));
      it.hidden = !on || facing < 0.12 || v.z > 1;
      it.el.style.display = it.hidden || it.blocked ? 'none' : '';
      it.el.style.left = ((v.x + 1) / 2 * w - rad) + 'px'; it.el.style.top = ((1 - v.y) / 2 * h - rad) + 'px';
      it.el.style.width = it.el.style.height = 2 * rad + 'px';
      it.el.style.opacity = Math.min(1, (facing - 0.12) * 4).toFixed(2);
    }
  };
  const rc = new THREE.Raycaster();
  c.occlude = () => {                                                       // after the model stops turning: hide what's behind something
    for (const it of items) {
      if (it.hidden) { it.blocked = false; continue; }
      const dist = c.cam.position.distanceTo(it.p); rc.set(c.cam.position, v.copy(it.p).sub(c.cam.position).normalize()); rc.far = dist;
      const hit = rc.intersectObjects(meshes, false)[0];
      it.blocked = !!hit && hit.distance < dist - Math.max(it.r * 1.5, 0.004);
      it.el.style.display = it.hidden || it.blocked ? 'none' : '';
    }
  };
  c.ctlItems = items;
  return items.length;
}
function showControls(on) { if (cur) { cur.ctlOn = !!on; cur.st.dirty = true; } }

function reset() { if (!cur) return; const st = cur.st; st.az = START.az; st.el = START.el; st.zoom = 1; st.lastUser = performance.now(); st.dirty = true; }
function setSpin(on) { if (cur) { cur.st.spin = !!on; cur.st.lastUser = 0; cur.st.dirty = true; } }
function turn(deg) { if (cur) { cur.st.az += deg; cur.st.lastUser = performance.now(); cur.st.dirty = true; } }
function state() {
  if (!cur) return { open: false };
  const items = cur.ctlItems || [];
  return { open: true, az: cur.st.az, el: cur.st.el, zoom: cur.st.zoom, loaded: !!cur.st.model, spin: cur.st.spin, controls: items.length, controlsOn: cur.ctlOn !== false,
           shown: items.filter((it) => it.el.style.display !== 'none').length };
}

function close() {
  if (!cur) return;
  const c = cur; cur = null; c.st.disposed = true; cancelAnimationFrame(c.st.raf); c.ro.disconnect(); clearInterval(c.ctlTimer); clearInterval(c.meterTimer); if (c.layer) c.layer.remove();
  c.scene.traverse((o) => { if (o.geometry) o.geometry.dispose(); if (o.material) [].concat(o.material).forEach((mt) => { for (const k in mt) if (mt[k] && mt[k].isTexture) mt[k].dispose(); mt.dispose(); }); });
  c.pmrem.dispose(); c.renderer.dispose(); c.renderer.forceContextLoss(); c.cv.remove();
}

window.unit3d = { open, close, reset, setSpin, turn, state, showControls, hasControls: (u) => !!ANCHORS[u] };
