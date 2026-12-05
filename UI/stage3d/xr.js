// The Solution - headset view (Headset over Wi-Fi). Served by the plug-in on the local network at /x/<token>/.
// The session's Solution tracks around you at their real positions (azimuth / elevation / distance in metres), live
// levels, grab one with a controller or a pinch to move it (sent back to that track as its position controls), and the
// focused track's main controls on a floating panel. Without VR (a computer, a phone, or a headset browser that hides VR
// on a non-secure page) the same scene is a normal 3D view: drag with the mouse or a finger.
// No audio goes over this page. Play / stop only when HEADSET PLAY / STOP is switched on in the plug-in: the button shows the
// play head the plug-in reads back (never a guess); in VR, A / X = play / stop, B / Y = back to the start. three.js (MIT licence).
import * as THREE from 'three';

const BASE = location.pathname.endsWith('/') ? location.pathname : location.pathname + '/';
const EYE = 1.6;                                    // the listener's ears above the floor, metres
const MIN_D = 0.5, MAX_D = 40;
const $ = (id) => document.getElementById(id);
const page = window.xrPage = { tracks: new Map(), focus: -1, mode: 'fallback', xr: { secure: window.isSecureContext, vr: false, ar: false, reason: '' },
                               polls: 0, errors: 0, sent: [], linkOff: false, webgl: false, transport: null };

// ---------- talking to the plug-in
async function post(what, body) {
  try {
    const r = await fetch(BASE + what, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
    page.sent.push([what, body, r.status]); if (page.sent.length > 300) page.sent.shift();
    if (what === 'transport' && !r.ok) { let m = ''; try { m = (await r.json()).error || ''; } catch (e) {} transportNote(m || ('The plug-in said ' + r.status)); }
    return r.ok;
  } catch (e) { return false; }
}
const sendMove = (slot, p, end) => post('move', { slot, x: +p.x.toFixed(4), y: +p.y.toFixed(4), z: +p.z.toFixed(4), end: !!end });
const sendParam = (slot, id, value) => post('param', { slot, id, value });

// ---------- polar <-> metres (same as the plug-in's XrLink: x right, y up, -z ahead)
function toXyz(az, el, d) {
  const a = az * Math.PI / 180, e = el * Math.PI / 180;
  return new THREE.Vector3(d * Math.cos(e) * Math.sin(a), d * Math.sin(e), -d * Math.cos(e) * Math.cos(a));
}
function toPolar(v) {
  const h = Math.hypot(v.x, v.z), d = Math.hypot(h, v.y);
  return { az: h > 1e-5 ? Math.atan2(v.x, -v.z) * 180 / Math.PI : 0, el: d > 1e-5 ? Math.atan2(v.y, h) * 180 / Math.PI : 0, dist: Math.min(MAX_D, Math.max(MIN_D, d)) };
}
function clampDist(v) { const d = v.length(); if (d < 1e-6) return v.set(0, 0, -MIN_D); if (d < MIN_D) v.multiplyScalar(MIN_D / d); if (d > MAX_D) v.multiplyScalar(MAX_D / d); return v; }
page.toXyz = (az, el, d) => toXyz(az, el, d).toArray();
page.toPolar = (x, y, z) => toPolar(new THREE.Vector3(x, y, z));

// ---------- scene
const canvas = $('c');
let renderer = null;
try { renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true }); if (!renderer.getContext()) renderer = null; } catch (e) { renderer = null; }
page.webgl = !!renderer;
if (renderer) { renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1)); renderer.xr.enabled = true; renderer.xr.setReferenceSpaceType('local-floor'); }
const scene = new THREE.Scene();
const BG = new THREE.Color(0x07090c);
scene.background = BG;
const camera = new THREE.PerspectiveCamera(65, 1, 0.05, 250);
scene.add(new THREE.HemisphereLight(0xcfe3ff, 0x101418, 1.3));
const sun = new THREE.DirectionalLight(0xffffff, 1.1); sun.position.set(3, 6, 2); scene.add(sun);
const floor = new THREE.Group(); scene.add(floor);
floor.add(new THREE.GridHelper(40, 40, 0x2a313b, 0x141920));
for (const r of [1, 2, 4, 8, 16]) {
  const pts = []; for (let i = 0; i <= 96; i++) { const a = i / 96 * Math.PI * 2; pts.push(new THREE.Vector3(Math.sin(a) * r, 0.002, Math.cos(a) * r)); }
  floor.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), new THREE.LineBasicMaterial({ color: r === 2 ? 0x7c5a17 : 0x263040 })));
}
const room = new THREE.Group(); room.position.set(0, EYE, 0); scene.add(room);   // track positions are listener-relative
const head = new THREE.Group(); room.add(head);
head.add(new THREE.Mesh(new THREE.SphereGeometry(0.11, 24, 16), new THREE.MeshStandardMaterial({ color: 0xd1d5db, roughness: 0.6 })));
{ const nose = new THREE.Mesh(new THREE.ConeGeometry(0.04, 0.1, 12), new THREE.MeshStandardMaterial({ color: 0xf59e0b })); nose.rotation.x = -Math.PI / 2; nose.position.z = -0.14; head.add(nose); }

const HUES = { 'The Bunker': 0.02, 'The Stage': 0.58, 'The Land': 0.30, 'The Loft': 0.52, 'The Orbit': 0.75, 'The Bridge': 0.10, 'The Void': 0.68, 'The Anchor': 0.95,
               'The Aether': 0.48, 'The Mosaic': 0.83, 'Innerspace': 0.62, 'The Matrix': 0.40, 'The Scope': 0.15, 'The Crown': 0.12, 'Chimera': 0.88, 'The Crate': 0.07, 'The Pit Wall': 0.04 };
const colourFor = (m) => new THREE.Color().setHSL(HUES[m] !== undefined ? HUES[m] : 0.55, 0.75, 0.55);
const orbGeo = new THREE.SphereGeometry(1, 28, 18), haloGeo = new THREE.TorusGeometry(1.5, 0.07, 8, 56);
const orbs = [];

function labelSprite() {
  const cv = document.createElement('canvas'); cv.width = 512; cv.height = 128;
  const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace;
  const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false }));
  sp.userData = { cv, tex, text: '' }; sp.visible = false; return sp;
}
function drawSprite(sp, name, sub, lvl) {
  const key = name + '|' + sub + '|' + Math.round(lvl * 20);
  if (sp.userData.text === key) return;
  sp.userData.text = key;
  const { cv, tex } = sp.userData, x = cv.getContext('2d');
  x.clearRect(0, 0, cv.width, cv.height);
  x.fillStyle = 'rgba(7,9,12,0.82)'; x.strokeStyle = '#2a313b'; x.lineWidth = 3;
  x.beginPath(); x.roundRect(4, 4, cv.width - 8, cv.height - 8, 18); x.fill(); x.stroke();
  x.fillStyle = '#e5e7eb'; x.font = '600 44px system-ui,sans-serif'; x.textBaseline = 'top';
  let n = name; while (x.measureText(n).width > cv.width - 40 && n.length > 3) n = n.slice(0, -2) + '…';
  x.fillText(n, 20, 14);
  x.fillStyle = '#9ca3af'; x.font = '30px system-ui,sans-serif'; x.fillText(sub, 20, 66);
  x.fillStyle = '#10B981'; x.fillRect(20, 108, (cv.width - 40) * lvl, 8);
  tex.needsUpdate = true;
}

function makeTrack(t) {
  const col = colourFor(t.module);
  const g = new THREE.Group();
  const orb = new THREE.Mesh(orbGeo, new THREE.MeshStandardMaterial({ color: col, emissive: col, emissiveIntensity: 0.35, roughness: 0.35, metalness: 0.1 }));
  const halo = new THREE.Mesh(haloGeo, new THREE.MeshBasicMaterial({ color: 0x10b981, transparent: true, opacity: 0.85 }));
  g.add(orb, halo); room.add(g);
  const line = new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(), new THREE.Vector3()]), new THREE.LineBasicMaterial({ color: col, transparent: true, opacity: 0.35 }));
  room.add(line);
  const sprite = labelSprite(); room.add(sprite);
  const el = document.createElement('div'); el.className = 'lbl'; el.innerHTML = '<span></span> <em></em><i></i>'; $('labels').appendChild(el);
  const o = { slot: t.slot, data: t, g, orb, halo, line, sprite, el, target: new THREE.Vector3(t.x, t.y, t.z), held: false, holdUntil: 0, lvl: 0, radius: 0.1 };
  orb.userData.track = o;
  g.position.copy(o.target);
  orbs.push(orb);
  return o;
}
function dropTrack(o) {
  room.remove(o.g, o.line, o.sprite); o.el.remove();
  const i = orbs.indexOf(o.orb); if (i >= 0) orbs.splice(i, 1);
}
const levelOf = (t) => Math.max(0, Math.min(1, ((t.lufs ?? -70) + 60) / 60));

// ---------- state from the plug-in
function setStatus(text, bad) { const s = $('status'); s.textContent = text; s.style.color = bad ? 'var(--bad)' : ''; }
function applyState(st) {
  const seen = new Set();
  (st.tracks || []).forEach(t => {
    seen.add(t.slot);
    let o = page.tracks.get(t.slot);
    if (!o) { o = makeTrack(t); page.tracks.set(t.slot, o); }
    o.data = t;
    const server = new THREE.Vector3(t.x, t.y, t.z);
    if (o.held || performance.now() < o.holdUntil) { if (!o.held && server.distanceTo(o.g.position) < 0.05) o.holdUntil = 0; }
    else o.target.copy(server);
  });
  for (const [slot, o] of page.tracks) if (!seen.has(slot)) { dropTrack(o); page.tracks.delete(slot); }
  if (!page.tracks.has(page.focus)) {
    const self = (st.tracks || []).find(t => t.self) || (st.tracks || [])[0];
    setFocus(self ? self.slot : -1);
  } else updatePanel();
  const n = page.tracks.size;
  setStatus(n ? `${n} Solution track${n > 1 ? 's' : ''} in the session · live` : 'No Solution tracks in the session yet');
  refreshTrackList();
  renderTransport(st.transport || null);
}

// ---------- play / stop (only when switched on in the plug-in). The button shows what the plug-in reads back.
let tpNoteUntil = 0;
function transportNote(text) { $('tpLast').textContent = text; tpNoteUntil = performance.now() + 4000; xrPanelDirty = true; }
function transportCmd(cmd) {
  const t = page.transport;
  if (!t || !t.on) { transportNote('Play / stop is off - switch on HEADSET PLAY / STOP in the plug-in (Ctrl+Alt+Shift+P)'); return false; }
  if (t.route === 'none') { transportNote(t.why || 'Nothing can start the DAW from here yet'); return false; }
  if (cmd === 'toggle') cmd = t.playing ? 'stop' : 'play';
  if (cmd !== 'play' && cmd !== 'stop' && !t.locate) { transportNote(t.route === 'space' ? 'Space can only play / stop - going back needs ARA or The Crate\'s own clock' : 'This one can only play / stop'); return false; }
  const now = performance.now();
  if (now - (page.tpLastSend || 0) < 220) return false;          // the plug-in allows one press at a time
  page.tpLastSend = now; post('transport', { cmd, focus: page.focus });
  return true;
}
page.transportCmd = transportCmd;
function renderTransport(t) {
  page.transport = t;
  const on = !!(t && t.on), can = on && t.route !== 'none', play = $('tpPlay');
  play.disabled = !can; $('tpStart').disabled = $('tpBack').disabled = $('tpFwd').disabled = !(can && t.locate);
  const playing = !!(t && t.known && t.playing);
  play.textContent = playing ? '■ STOP' : '▶ PLAY'; play.classList.toggle('playing', playing);
  const info = $('tpInfo');
  let html;
  if (!t) html = 'Play / stop: waiting for the plug-in…';
  else if (!on) html = '<b>Play / stop is off</b> - switch on HEADSET PLAY / STOP in the plug-in\'s Headset panel (Ctrl+Alt+Shift+P).';
  else if (t.route === 'none') html = '<b>Can\'t start the DAW from here:</b> ' + esc(t.why);
  else {
    const where = t.known ? (playing ? 'PLAYING' : 'STOPPED') + (t.bar ? ` · bar ${t.bar}.${t.beat}` : '') + (t.bpm ? ` · ${t.bpm} BPM` : '') : 'NOT RUNNING (no audio through the plug-in right now)';
    html = `<b>${where}</b><br>Plays through ${esc(t.via)}${t.source === 'crate' ? '' : ' · the button follows the DAW\'s play head'}`;
  }
  if (info.dataset.h !== html) { info.dataset.h = html; info.innerHTML = html; }
  info.classList.toggle('bad', on && t.route === 'none');
  if (t && t.last && performance.now() > tpNoteUntil) $('tpLast').textContent = t.last;
  else if (performance.now() > tpNoteUntil) $('tpLast').textContent = '';
  const key = JSON.stringify([on, t && t.route, playing, t && t.bar, t && t.beat, $('tpLast').textContent]);
  if (key !== page.tpKey) { page.tpKey = key; xrPanelDirty = true; }
}
for (const [id, cmd] of [['tpPlay', 'toggle'], ['tpStart', 'start'], ['tpBack', 'barBack'], ['tpFwd', 'barForward']])
  $(id).onclick = (e) => { e.currentTarget.blur(); transportCmd(cmd); };
async function poll() {
  try {
    const r = await fetch(BASE + 'state', { cache: 'no-store' });
    if (r.status === 404) { page.linkOff = true; setStatus('The headset link is off in the plug-in (or a new code was made) - open the new address.', true); }
    else if (r.ok) { page.linkOff = false; applyState(await r.json()); page.polls++; }
  } catch (e) { page.errors++; setStatus('Can\'t reach the computer - same Wi-Fi as the studio?', true); }
  setTimeout(poll, 100);
}

// ---------- the panel (DOM, outside VR) - the focused track's main controls
let panelIds = '', activeInput = null;
const lastParamSend = {};
function setFocus(slot) {
  page.focus = slot;
  page.tracks.forEach(o => o.el.classList.toggle('focus', o.slot === slot));
  panelIds = ''; updatePanel(); xrPanelDirty = true;
  const sel = $('psel'); if (sel && sel.value !== String(slot)) sel.value = String(slot);
}
function refreshTrackList() {
  let sel = $('psel');
  if (!sel) {
    sel = document.createElement('select'); sel.id = 'psel'; sel.setAttribute('aria-label', 'Track');
    sel.style.cssText = 'width:100%;background:#0b0d10;color:#e5e7eb;border:1px solid #374151;border-radius:6px;padding:6px;';
    sel.onchange = () => setFocus(+sel.value);
    $('panel').insertBefore(sel, $('pmod'));
  }
  const want = [...page.tracks.values()].map(o => o.slot + ':' + o.data.name).join('|');
  if (sel.dataset.k !== want) {
    sel.dataset.k = want;
    sel.innerHTML = [...page.tracks.values()].map(o => `<option value="${o.slot}">${esc(o.data.name)} - ${esc(o.data.module)}</option>`).join('');
  }
  if (sel.value !== String(page.focus)) sel.value = String(page.focus);
}
const esc = (s) => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const posText = (t) => `az ${(+t.az).toFixed(1)}° · el ${(+t.el).toFixed(1)}° · ${(+t.dist).toFixed(2)} m`;
function updatePanel() {
  const o = page.tracks.get(page.focus);
  if (!o) { $('pname').textContent = 'No track yet'; $('pmod').textContent = ''; $('ppos').textContent = ''; $('pctl').innerHTML = ''; panelIds = ''; return; }
  const t = o.data, ctls = t.controls || [];
  $('pname').textContent = t.name; $('pmod').textContent = t.module + (t.self ? ' · serving this page' : '');
  const shown = o.held ? toPolar(o.g.position) : t;
  $('ppos').textContent = posText(shown);
  const ids = page.focus + ':' + ctls.map(c => c.id).join(',');
  if (ids !== panelIds) {
    panelIds = ids;
    $('pctl').innerHTML = ctls.map(c => {
      const input = c.choices ? `<select data-id="${c.id}">${c.choices.map((n, i) => `<option value="${i}">${esc(n)}</option>`).join('')}</select>`
        : c.bool ? `<select data-id="${c.id}"><option value="0">Off</option><option value="1">On</option></select>`
        : `<input type="range" data-id="${c.id}" min="${c.min}" max="${c.max}" step="${c.step > 0 ? c.step : (c.max - c.min) / 1000}">`;
      return `<div class="ctl"><div class="row"><span>${esc(c.name)}</span><span data-v="${c.id}"></span></div>${input}</div>`;
    }).join('');
    $('pctl').querySelectorAll('[data-id]').forEach(inp => {
      const id = inp.dataset.id;
      const send = (final) => {
        const now = performance.now();
        if (!final && now - (lastParamSend[id] || 0) < 80) return;
        lastParamSend[id] = now; sendParam(page.focus, id, +inp.value);
      };
      inp.addEventListener('input', () => { activeInput = inp; send(false); });
      inp.addEventListener('change', () => { send(true); setTimeout(() => { if (activeInput === inp) activeInput = null; }, 400); });
      inp.addEventListener('pointerup', () => setTimeout(() => { if (activeInput === inp) activeInput = null; }, 400));
    });
  }
  ctls.forEach(c => {
    const inp = $('pctl').querySelector(`[data-id="${c.id}"]`), v = $('pctl').querySelector(`[data-v="${c.id}"]`);
    if (inp && inp !== activeInput) inp.value = String(c.value);
    if (v) v.textContent = c.text || String(c.value);
  });
}

// ---------- outside VR: orbit the view, drag tracks (mouse / touch)
const view = { yaw: 0, pitch: 0.55, radius: 7.5, target: new THREE.Vector3(0, EYE, -0.5) };
function placeCamera() {
  const cp = Math.cos(view.pitch);
  camera.position.set(view.target.x + view.radius * Math.sin(view.yaw) * cp, view.target.y + view.radius * Math.sin(view.pitch), view.target.z + view.radius * Math.cos(view.yaw) * cp);
  camera.lookAt(view.target);
}
const ray = new THREE.Raycaster(), ndc = new THREE.Vector2();
const pointers = new Map();
let drag = null;
function rayAt(e) { const r = canvas.getBoundingClientRect(); ndc.set((e.clientX - r.left) / r.width * 2 - 1, -(e.clientY - r.top) / r.height * 2 + 1); ray.setFromCamera(ndc, camera); }
function pickTrack(e) { rayAt(e); const h = ray.intersectObjects(orbs, false)[0]; return h ? h.object.userData.track : null; }
function dragPlane(o, vertical) {
  const wp = o.g.getWorldPosition(new THREE.Vector3());
  if (!vertical) return new THREE.Plane().setFromNormalAndCoplanarPoint(new THREE.Vector3(0, 1, 0), wp);
  const n = camera.getWorldDirection(new THREE.Vector3()); n.y = 0; if (n.lengthSq() < 1e-6) n.set(0, 0, -1); n.normalize();
  return new THREE.Plane().setFromNormalAndCoplanarPoint(n, wp);
}
function moveTrackTo(o, local, end) {
  clampDist(local); o.g.position.copy(local); o.target.copy(local);
  const now = performance.now();
  if (end || now - (o.lastSend || 0) > 100) { o.lastSend = now; sendMove(o.slot, local, end); }
  if (o.slot === page.focus) $('ppos').textContent = posText(toPolar(local));
  xrPanelDirty = true;
}
canvas.addEventListener('pointerdown', (e) => {
  if (page.mode === 'xr') return;
  canvas.setPointerCapture(e.pointerId);
  pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
  if (pointers.size === 2) {
    if (drag && drag.kind === 'track') { drag.vertical = true; drag.plane = dragPlane(drag.o, true); return; }
    const [a, b] = [...pointers.values()]; drag = { kind: 'pinch', d0: Math.hypot(a.x - b.x, a.y - b.y), r0: view.radius }; return;
  }
  const o = pickTrack(e);
  if (o) { drag = { kind: 'track', o, x: e.clientX, y: e.clientY, moved: false, vertical: e.shiftKey, plane: dragPlane(o, e.shiftKey) }; o.held = true; }
  else drag = { kind: 'orbit', x: e.clientX, y: e.clientY, yaw: view.yaw, pitch: view.pitch, moved: false };
});
canvas.addEventListener('pointermove', (e) => {
  if (!pointers.has(e.pointerId)) return;
  pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
  if (!drag) return;
  if (drag.kind === 'pinch' && pointers.size === 2) { const [a, b] = [...pointers.values()]; view.radius = Math.min(60, Math.max(1.5, drag.r0 * drag.d0 / Math.max(10, Math.hypot(a.x - b.x, a.y - b.y)))); return; }
  if (Math.hypot(e.clientX - drag.x, e.clientY - drag.y) > 4) drag.moved = true;
  if (drag.kind === 'orbit') { view.yaw = drag.yaw - (e.clientX - drag.x) * 0.006; view.pitch = Math.min(1.45, Math.max(-0.2, drag.pitch + (e.clientY - drag.y) * 0.005)); return; }
  if (drag.kind === 'track' && drag.moved) {
    if (e.shiftKey !== drag.vertical && pointers.size === 1) { drag.vertical = e.shiftKey; drag.plane = dragPlane(drag.o, drag.vertical); }
    rayAt(e);
    const hit = ray.ray.intersectPlane(drag.plane, new THREE.Vector3());
    if (hit) moveTrackTo(drag.o, hit.sub(room.position), false);
  }
});
function endPointer(e) {
  if (!pointers.has(e.pointerId)) return;
  pointers.delete(e.pointerId);
  if (!drag) return;
  if (drag.kind === 'pinch') { if (pointers.size === 0) drag = null; return; }
  if (drag.kind === 'track') {
    const o = drag.o;
    if (drag.moved) { moveTrackTo(o, o.g.position.clone(), true); o.holdUntil = performance.now() + 2500; }
    else setFocus(o.slot);
    o.held = false;
  }
  drag = null;
}
canvas.addEventListener('pointerup', endPointer);
canvas.addEventListener('pointercancel', endPointer);
canvas.addEventListener('wheel', (e) => { e.preventDefault(); view.radius = Math.min(60, Math.max(1.5, view.radius * Math.exp(e.deltaY * 0.001))); }, { passive: false });
window.addEventListener('keydown', (e) => {
  const typing = document.activeElement && /INPUT|SELECT|TEXTAREA/.test(document.activeElement.tagName);
  if (!typing && e.code === 'Space' && !e.repeat) { e.preventDefault(); transportCmd('toggle'); return; }
  if (!typing && e.code === 'Home') { e.preventDefault(); transportCmd('start'); return; }
  if (e.key === 'Tab' && !typing) {
    e.preventDefault();
    const slots = [...page.tracks.keys()].sort((a, b) => a - b); if (!slots.length) return;
    const i = slots.indexOf(page.focus); setFocus(slots[(i + (e.shiftKey ? slots.length - 1 : 1)) % slots.length]);
  }
});

// labels outside VR: real text over the canvas, never on top of each other or of the boxes
const rectsHit = (a, b) => a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom;
function placeLabels() {
  const W = canvas.clientWidth, H = canvas.clientHeight;
  const blocked = [...document.querySelectorAll('#ui .box, #btns button:not([hidden])')].filter(b => b.offsetParent !== null).map(b => b.getBoundingClientRect());
  const list = [...page.tracks.values()].map(o => ({ o, wp: o.g.getWorldPosition(new THREE.Vector3()) }))
    .map(d => Object.assign(d, { cd: d.wp.distanceTo(camera.position) }))
    .sort((a, b) => (b.o.slot === page.focus) - (a.o.slot === page.focus) || a.cd - b.cd);
  for (const { o, wp } of list) {
    const t = o.data, el = o.el;
    el.children[0].textContent = t.name; el.children[1].textContent = (t.lufs > -69 ? Math.round(t.lufs) + ' LUFS' : 'quiet');
    el.children[2].style.width = Math.round(levelOf(t) * 100) + '%';
    const p = wp.clone().project(camera);
    if (page.mode === 'xr' || p.z > 1 || Math.abs(p.x) > 1.1 || Math.abs(p.y) > 1.1) { el.style.display = 'none'; continue; }
    el.style.display = 'block';
    const w = el.offsetWidth, h = el.offsetHeight;
    let x = (p.x + 1) / 2 * W - w / 2, y = (1 - p.y) / 2 * H - h - 14, ok = false;
    for (let k = 0; k < 8 && !ok; k++) {
      const r = { left: x, top: y, right: x + w, bottom: y + h };
      ok = r.left >= 0 && r.right <= W && r.top >= 0 && r.bottom <= H && !blocked.some(b => rectsHit(r, b));
      if (!ok) y += (k % 2 ? -1 : 1) * (h + 3) * (k + 1);
    }
    if (!ok) { el.style.display = 'none'; continue; }
    el.style.transform = `translate(${Math.round(x)}px, ${Math.round(y)}px)`;
    blocked.push({ left: x - 2, top: y - 2, right: x + w + 2, bottom: y + h + 2 });
  }
}

// ---------- VR / passthrough
const ctrls = [];
const panel = { cv: document.createElement('canvas'), rows: [], buttons: [], mesh: null, w: 0.64, h: 0.74 };
let xrPanelDirty = true, xrPanelDrawn = 0;
panel.cv.width = 640; panel.cv.height = 740;
{
  const tex = new THREE.CanvasTexture(panel.cv); tex.colorSpace = THREE.SRGBColorSpace;
  panel.mesh = new THREE.Mesh(new THREE.PlaneGeometry(panel.w, panel.h), new THREE.MeshBasicMaterial({ map: tex, transparent: true, side: THREE.DoubleSide }));
  panel.mesh.visible = false; panel.tex = tex; scene.add(panel.mesh);
}
function drawXrPanel() {
  const x = panel.cv.getContext('2d'), W = panel.cv.width, H = panel.cv.height, o = page.tracks.get(page.focus);
  x.clearRect(0, 0, W, H);
  x.fillStyle = 'rgba(17,22,29,0.94)'; x.strokeStyle = '#f59e0b'; x.lineWidth = 3; x.beginPath(); x.roundRect(3, 3, W - 6, H - 6, 22); x.fill(); x.stroke();
  x.textBaseline = 'top'; panel.rows = [];
  const fit = (s, w) => { let n = s; while (x.measureText(n).width > w && n.length > 3) n = n.slice(0, -2) + '…'; return n; };
  drawXrTransport(x, W, H, fit);
  if (!o) { x.fillStyle = '#9ca3af'; x.font = '28px system-ui'; x.fillText('Point at a track and pull the trigger', 28, 30); panel.tex.needsUpdate = true; return; }
  const t = o.data;
  x.fillStyle = '#f59e0b'; x.font = '600 22px system-ui'; x.fillText(fit(t.module.toUpperCase(), W - 56), 28, 22);
  x.fillStyle = '#e5e7eb'; x.font = '600 34px system-ui'; x.fillText(fit(t.name, W - 56), 28, 52);
  x.fillStyle = '#38bdf8'; x.font = '22px ui-monospace,monospace'; x.fillText(fit(posText(o.held ? toPolar(o.g.position) : t), W - 56), 28, 96);
  let y = 140;
  (t.controls || []).forEach(c => {
    x.fillStyle = '#e5e7eb'; x.font = '24px system-ui'; const val = c.text || String(c.value);
    const vw = Math.min(220, x.measureText(val).width);
    x.fillText(fit(c.name, W - 76 - vw - 16), 28, y);
    x.fillStyle = '#38bdf8'; x.fillText(fit(val, 220), W - 28 - vw, y);
    const bar = { id: c.id, c, x0: 28, x1: W - 28, y0: y + 32, y1: y + 56 };
    x.fillStyle = '#1f2937'; x.fillRect(bar.x0, bar.y0, bar.x1 - bar.x0, 24);
    const f = c.max > c.min ? (c.value - c.min) / (c.max - c.min) : 0;
    x.fillStyle = '#f59e0b'; x.fillRect(bar.x0, bar.y0, (bar.x1 - bar.x0) * Math.max(0, Math.min(1, f)), 24);
    panel.rows.push(bar); y += 78;
  });
  panel.tex.needsUpdate = true; xrPanelDrawn = performance.now();
}
// play / stop on the floating panel: big buttons for a trigger or a pinch, the state the plug-in reads back, and the footer
function drawXrTransport(x, W, H, fit) {
  const t = page.transport, on = !!(t && t.on), can = on && t.route !== 'none', playing = !!(t && t.known && t.playing);
  const y0 = H - 236, bh = 84, gap = 12;
  const defs = [['start', '⏮', 76], ['barBack', '◀ BAR', 120], ['toggle', playing ? '■ STOP' : '▶ PLAY', 0], ['barForward', 'BAR ▶', 120]];
  const fixed = defs.reduce((a, d) => a + d[2], 0) + gap * (defs.length - 1), big = W - 56 - fixed;
  let bx = 28; panel.buttons = [];
  x.fillStyle = '#2a313b'; x.fillRect(28, y0 - 14, W - 56, 2);
  defs.forEach(([cmd, text, w]) => {
    const bw = w || big, enabled = cmd === 'toggle' ? can : can && t.locate;
    x.globalAlpha = enabled ? 1 : 0.38;
    x.fillStyle = cmd === 'toggle' ? (playing ? '#10b981' : '#f59e0b') : '#1f2937'; x.strokeStyle = '#374151'; x.lineWidth = 2;
    x.beginPath(); x.roundRect(bx, y0, bw, bh, 14); x.fill(); if (cmd !== 'toggle') x.stroke();
    x.fillStyle = cmd === 'toggle' ? '#111' : '#e5e7eb'; x.font = `700 ${cmd === 'toggle' ? 32 : 24}px system-ui`;
    const tw = x.measureText(text).width; x.fillText(text, bx + (bw - tw) / 2, y0 + (bh - (cmd === 'toggle' ? 32 : 24)) / 2);
    x.globalAlpha = 1;
    panel.buttons.push({ cmd, x0: bx, x1: bx + bw, y0, y1: y0 + bh });
    bx += bw + gap;
  });
  x.font = '19px system-ui'; x.fillStyle = can ? '#38bdf8' : '#9ca3af';
  const line = !t ? 'Play / stop: waiting for the plug-in' : !on ? 'Play / stop is off - switch on HEADSET PLAY / STOP in the plug-in (Ctrl+Alt+Shift+P)'
    : t.route === 'none' ? (t.why || 'Nothing can start the DAW from here')
    : (t.known ? (playing ? 'PLAYING' : 'STOPPED') + (t.bar ? ` · bar ${t.bar}.${t.beat}` : '') : 'NOT RUNNING') + ' · ' + ($('tpLast').textContent || 'through ' + t.via);
  const words = line.split(' '), lines = ['']; // two lines at most, word-wrapped
  for (const w of words) { const tryL = lines[lines.length - 1] ? lines[lines.length - 1] + ' ' + w : w; if (x.measureText(tryL).width > W - 56 && lines[lines.length - 1] && lines.length < 2) lines.push(w); else lines[lines.length - 1] = tryL; }
  lines.forEach((l, i) => x.fillText(fit(l, W - 56), 28, y0 + bh + 10 + i * 24));
  x.fillStyle = '#9ca3af'; x.font = '19px system-ui';
  x.fillText(fit('No sound here · A / X: play / stop · B / Y: to the start', W - 56), 28, H - 70);
  x.fillText(fit('Trigger / pinch: grab · stick: push / pull · grip: grab too', W - 56), 28, H - 42);
}
function panelButtonAt(hit) {
  const px = hit.uv.x * panel.cv.width, py = (1 - hit.uv.y) * panel.cv.height;
  return panel.buttons.find(b => px >= b.x0 && px <= b.x1 && py >= b.y0 && py <= b.y1);
}
function panelValueAt(hit, row) {
  const px = hit.uv.x * panel.cv.width, f = Math.max(0, Math.min(1, (px - row.x0) / (row.x1 - row.x0))), c = row.c;
  if (c.choices) return Math.round(f * (c.choices.length - 1));
  if (c.bool) return f > 0.5 ? 1 : 0;
  const v = c.min + f * (c.max - c.min); return c.step > 0 ? Math.round(v / c.step) * c.step : v;
}
function panelRowAt(hit) {
  const px = hit.uv.x * panel.cv.width, py = (1 - hit.uv.y) * panel.cv.height;
  return panel.rows.find(r => py >= r.y0 - 12 && py <= r.y1 + 12 && px >= r.x0 - 10 && px <= r.x1 + 10);
}
function setControlLocal(id, v) { const o = page.tracks.get(page.focus); const c = o && (o.data.controls || []).find(k => k.id === id); if (c) { c.value = v; c.text = ''; } xrPanelDirty = true; }

const tmpM = new THREE.Matrix4(), tmpV = new THREE.Vector3();
function xrPress(k, grip) {
  const c = k.c; c.updateMatrixWorld();
  const at = new THREE.Vector3().setFromMatrixPosition(c.matrixWorld);
  let best = null, bd = 0.3;
  page.tracks.forEach(o => { const d = o.g.getWorldPosition(tmpV).distanceTo(at) - o.radius; if (d < bd) { bd = d; best = o; } });
  ray.setFromXRController(c);
  if (!best && !grip && panel.mesh.visible) {
    const hit = ray.intersectObject(panel.mesh, false)[0];
    if (hit && hit.uv) { const btn = panelButtonAt(hit); if (btn) { k.pressed = btn.cmd; transportCmd(btn.cmd); return; } }
    if (hit && hit.uv) { const row = panelRowAt(hit); if (row) { k.panel = row; const v = panelValueAt(hit, row); setControlLocal(row.id, v); sendParam(page.focus, row.id, v); k.lastPanel = performance.now(); } return; }
  }
  if (!best) { const h = ray.intersectObjects(orbs, false)[0]; if (h) best = h.object.userData.track; }
  if (!best) return;
  setFocus(best.slot);
  tmpM.copy(c.matrixWorld).invert();
  k.grab = { o: best, offset: best.g.getWorldPosition(new THREE.Vector3()).applyMatrix4(tmpM) };
  best.held = true;
}
function xrRelease(k) {
  if (k.grab) { const o = k.grab.o; moveTrackTo(o, o.g.position.clone(), true); o.held = false; o.holdUntil = performance.now() + 2500; k.grab = null; }
  k.panel = null;
}
function stickOf(k) {
  const src = k.c.userData.src; const gp = src && src.gamepad;
  return gp && gp.axes && gp.axes.length >= 4 ? gp.axes[3] : 0;
}
function xrFrame(dt) {
  for (const k of ctrls) {
    // controller buttons (xr-standard mapping): A / X = play / stop, B / Y = back to the start (on the press, not while held)
    const gp = k.c.userData.src && k.c.userData.src.gamepad;
    if (gp && gp.buttons) {
      const a = !!(gp.buttons[4] && gp.buttons[4].pressed), b = !!(gp.buttons[5] && gp.buttons[5].pressed);
      if (a && !k.aDown) transportCmd('toggle');
      if (b && !k.bDown) transportCmd('start');
      k.aDown = a; k.bDown = b;
    }
    if (k.grab) {
      const s = stickOf(k);
      if (Math.abs(s) > 0.15) { const len = Math.max(0.05, -k.grab.offset.z + (-s) * dt * 4); k.grab.offset.z = -len; }   // push the stick forward = farther away
      const world = k.grab.offset.clone().applyMatrix4(k.c.matrixWorld);
      moveTrackTo(k.grab.o, world.sub(room.position), false);
    } else if (k.panel) {
      ray.setFromXRController(k.c);
      const hit = ray.intersectObject(panel.mesh, false)[0];
      if (hit && hit.uv && performance.now() - (k.lastPanel || 0) > 80) { const v = panelValueAt(hit, k.panel); setControlLocal(k.panel.id, v); sendParam(page.focus, k.panel.id, v); k.lastPanel = performance.now(); }
    }
    // the hand's fingertips, so a pinch can be seen
    for (const j of ['index-finger-tip', 'thumb-tip']) {
      const jt = k.hand.joints && k.hand.joints[j];
      if (jt && !jt.userData.dot) { jt.userData.dot = true; jt.add(new THREE.Mesh(new THREE.SphereGeometry(0.008, 10, 8), new THREE.MeshBasicMaterial({ color: 0xf59e0b }))); }
    }
  }
  // labels in VR: a sprite above each track; tracks in nearly the same direction get their labels stacked
  const placed = [];
  [...page.tracks.values()].sort((a, b) => (b.slot === page.focus) - (a.slot === page.focus) || a.g.position.length() - b.g.position.length()).forEach(o => {
    const d = Math.max(0.6, o.g.position.length()), h = 0.07 * d / 1.2, dir = o.g.position.clone().normalize();
    // a label is about the same angle tall at any distance, so lifting by whole label heights per neighbour keeps them apart
    const near = placed.filter(p => p.angleTo(dir) < 0.14).length;
    const lift = o.radius * 1.6 + h * 0.6 + near * h * 1.15;
    placed.push(dir);
    o.sprite.visible = true; o.sprite.scale.set(h * 4, h, 1);
    o.sprite.position.copy(o.g.position).add(new THREE.Vector3(0, lift, 0));
    drawSprite(o.sprite, o.data.name, o.data.module + ' · ' + (o.data.lufs > -69 ? Math.round(o.data.lufs) + ' LUFS' : 'quiet'), levelOf(o.data));
  });
  if (xrPanelDirty && performance.now() - xrPanelDrawn > 150) { xrPanelDirty = false; drawXrPanel(); }
}
if (renderer) for (let i = 0; i < 2; i++) {
  const c = renderer.xr.getController(i), grip = renderer.xr.getControllerGrip(i), hand = renderer.xr.getHand(i);
  const beam = new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(), new THREE.Vector3(0, 0, -1)]), new THREE.LineBasicMaterial({ color: 0xf59e0b }));
  beam.scale.z = 6; c.add(beam);
  grip.add(new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.03, 0.12), new THREE.MeshStandardMaterial({ color: 0x374151 })));
  const k = { c, grip, hand, beam, grab: null, panel: null };
  c.addEventListener('connected', (e) => { c.userData.src = e.data; beam.visible = e.data.targetRayMode !== 'gaze'; grip.visible = !e.data.hand; });
  c.addEventListener('disconnected', () => { xrRelease(k); c.userData.src = null; });
  c.addEventListener('selectstart', () => xrPress(k, false)); c.addEventListener('selectend', () => xrRelease(k));
  c.addEventListener('squeezestart', () => xrPress(k, true)); c.addEventListener('squeezeend', () => xrRelease(k));
  scene.add(c, grip, hand); ctrls.push(k);
}
async function enterXr(mode) {
  if (!renderer || !navigator.xr) return;
  try {
    const session = await navigator.xr.requestSession(mode, { optionalFeatures: ['local-floor', 'hand-tracking'] });
    await renderer.xr.setSession(session);
    page.mode = 'xr'; page.xrMode = mode;
    head.visible = false; scene.background = mode === 'immersive-ar' ? null : BG; floor.visible = mode !== 'immersive-ar';
    panel.mesh.position.set(-0.62, EYE - 0.3, -0.8); panel.mesh.lookAt(0, EYE - 0.3, 0); panel.mesh.visible = true; xrPanelDirty = true;
    session.addEventListener('end', leaveXr);
  } catch (e) { showNote(`Couldn't start ${mode === 'immersive-ar' ? 'passthrough' : 'VR'}: ${esc(e.message || e)}`, true); }
}
function leaveXr() {
  page.mode = 'fallback'; head.visible = true; scene.background = BG; floor.visible = true; panel.mesh.visible = false;
  page.tracks.forEach(o => { o.sprite.visible = false; }); ctrls.forEach(xrRelease);
}
function showNote(html, warn) { const n = $('note'); n.innerHTML = html; n.classList.add('show'); n.classList.toggle('warn', !!warn); }
async function checkXr() {
  const origin = location.origin;
  if (!renderer) { page.xr.reason = 'webgl'; showNote('This browser can\'t draw 3D here (WebGL is off). The track list and controls on the right still work.', true); return; }
  if (!window.isSecureContext) {
    page.xr.reason = 'insecure';
    showNote(`<b>VR is hidden on this page.</b> The headset's browser only allows VR on secure pages, and a page from your own computer on Wi-Fi doesn't count until you tell it once:<ol>
      <li>In the headset's browser open <code>chrome://flags</code></li><li>Search for <b>Insecure origins treated as secure</b></li>
      <li>Type <code>${esc(origin)}</code> in its box and set it to <b>Enabled</b></li><li>Tap <b>Relaunch</b>, then open this page again</li></ol>
      Until then this is the normal 3D view - point and drag.`, true);
    return;
  }
  if (!navigator.xr) { page.xr.reason = 'noxr'; showNote('No VR in this browser - this is the normal 3D view: drag tracks with the mouse or a finger.'); return; }
  try { page.xr.vr = await navigator.xr.isSessionSupported('immersive-vr'); } catch (e) { page.xr.vr = false; }
  try { page.xr.ar = await navigator.xr.isSessionSupported('immersive-ar'); } catch (e) { page.xr.ar = false; }
  $('enterVr').hidden = !page.xr.vr; $('enterAr').hidden = !page.xr.ar;
  if (!page.xr.vr && !page.xr.ar) { page.xr.reason = 'nodevice'; showNote('No headset found by this browser - this is the normal 3D view: drag tracks with the mouse or a finger.'); }
  else { page.xr.reason = ''; $('note').classList.remove('show'); }
}
$('enterVr').onclick = () => enterXr('immersive-vr');
$('enterAr').onclick = () => enterXr('immersive-ar');

// ---------- every frame
function resize() {
  const w = window.innerWidth, h = window.innerHeight;
  camera.aspect = w / Math.max(1, h); camera.updateProjectionMatrix();
  if (renderer && !renderer.xr.isPresenting) renderer.setSize(w, h, false);
}
window.addEventListener('resize', resize); resize();
let lastT = performance.now(), labelT = 0;
function frame() {
  const now = performance.now(), dt = Math.min(0.1, (now - lastT) / 1000); lastT = now;
  if (page.mode !== 'xr') placeCamera();
  const camPos = (renderer && renderer.xr.isPresenting ? renderer.xr.getCamera() : camera).getWorldPosition(new THREE.Vector3());
  page.tracks.forEach(o => {
    if (!o.held) o.g.position.lerp(o.target, Math.min(1, dt * 10));
    const d = Math.max(0.5, o.g.position.length()), lvl = levelOf(o.data);
    o.lvl += (lvl - o.lvl) * Math.min(1, dt * 12);
    o.radius = Math.min(1.2, Math.max(0.09, 0.09 * d / 2.2));
    o.g.scale.setScalar(o.radius * (1 + 0.25 * o.lvl));
    o.halo.scale.setScalar(0.55 + 0.75 * o.lvl);
    o.halo.material.color.setHex((o.data.peak ?? -70) > -1 ? 0xef4444 : o.lvl > 0.75 ? 0xf59e0b : 0x10b981);
    o.halo.lookAt(camPos);
    o.orb.material.emissiveIntensity = (o.slot === page.focus ? 0.55 : 0.25) + 0.6 * o.lvl;
    const pos = o.line.geometry.attributes.position; pos.setXYZ(1, o.g.position.x, o.g.position.y, o.g.position.z); pos.needsUpdate = true;
  });
  if (page.mode === 'xr') xrFrame(dt);
  if (renderer) renderer.render(scene, camera);
  if (page.mode !== 'xr' && now - labelT > 60) { labelT = now; camera.updateMatrixWorld(); placeLabels(); }
}
page.screenOf = (slot) => {          // for tests: where a track is on screen (outside VR)
  const o = page.tracks.get(slot); if (!o) return null;
  camera.updateMatrixWorld(); const p = o.g.getWorldPosition(new THREE.Vector3()).project(camera);
  const r = canvas.getBoundingClientRect(); return { x: r.left + (p.x + 1) / 2 * r.width, y: r.top + (1 - p.y) / 2 * r.height };
};
page.local = (slot) => { const o = page.tracks.get(slot); return o ? o.g.position.toArray() : null; };
page.enterXr = enterXr;
page.ctrls = ctrls;
// for tests without a headset: drive the grab / panel code with a plain object standing in for a controller
page._xrTest = { xrPress, xrRelease, xrFrame, drawXrPanel, panel, room, setMode: (m) => { if (m === 'xr') { page.mode = 'xr'; panel.mesh.visible = true; } else leaveXr(); } };
placeCamera();
if (renderer) renderer.setAnimationLoop(frame); else setInterval(frame, 50);
checkXr();
poll();
