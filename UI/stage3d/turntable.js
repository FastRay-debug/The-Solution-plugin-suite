// The Crate - "old school" rig: two first-generation 80s direct-drive turntables and a battle mixer,
// covered in spray-paint graffiti (BILLET AUDIO / FAST RAY). Built in code (three.js): rotatable, explodable, and live -
// platters spin at the deck's speed, tonearms track the record, faders follow the mixer, LEDs dance with the level.
// No real brand is copied: generic 80s silver/black plinths, our own graffiti.
//   const rig = window.crateRig.create(canvas, overlayCanvas, 'dj' | 'face' | 'mini');
//   rig.setState({ decks: [{ name, k, playing, speed, progress, level, pitch }], xfade, vol: [a, b], hi/mid/lo... });
//   rig.on('play' | 'scratch' | 'xfade', fn); rig.explode(on); rig.resetView(); rig.dispose();
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';

// ---------------------------------------------------------------- graffiti
const PALETTES = [
  ['#ff2e88', '#ffd400', '#00e5ff'], ['#7cff00', '#ff6a00', '#8a2be2'], ['#00f0ff', '#ff00c8', '#fff200'],
  ['#ff4500', '#00ff9c', '#ffe066'], ['#c400ff', '#00d4ff', '#ff9900'],
];
function rnd(seed) { let s = seed >>> 0; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }
const FONT = '"Impact", "Arial Black", "Haettenschweiler", sans-serif';
function sprayDust(g, x, y, r, col, rand, n = 120) {
  g.fillStyle = col;
  for (let i = 0; i < n; i++) { const a = rand() * Math.PI * 2, d = Math.pow(rand(), 1.8) * r; g.globalAlpha = 0.15 + rand() * 0.35; g.fillRect(x + Math.cos(a) * d, y + Math.sin(a) * d, 1.4, 1.4); }
  g.globalAlpha = 1;
}
// A spray-paint piece: chunky letters, 3D drop, outline, gradient fill, shine, drips, stars.
function drawPiece(g, text, x, y, size, pal, rand, rot = 0) {
  g.save(); g.translate(x, y); g.rotate(rot);
  g.font = `${size}px ${FONT}`; g.textBaseline = 'middle'; g.lineJoin = 'round';
  const letters = text.split(''); let cx = 0; const pos = [];
  letters.forEach((ch, i) => { const w = g.measureText(ch).width; pos.push([cx, (rand() - 0.5) * size * 0.18, (rand() - 0.5) * 0.18, ch]); cx += w * 0.86; });
  const total = cx; g.translate(-total / 2, 0);
  const each = (fn) => pos.forEach(([px, py, r, ch]) => { g.save(); g.translate(px, py); g.rotate(r); fn(ch); g.restore(); });
  // 3D drop shadow (block)
  for (let d = Math.round(size * 0.12); d > 0; d -= 2) each(ch => { g.fillStyle = '#120018'; g.fillText(ch, d, d); });
  // outline
  each(ch => { g.lineWidth = size * 0.22; g.strokeStyle = '#05000a'; g.strokeText(ch, 0, 0); });
  each(ch => { g.lineWidth = size * 0.11; g.strokeStyle = pal[2]; g.strokeText(ch, 0, 0); });
  // fill
  const grad = g.createLinearGradient(0, -size / 2, 0, size / 2); grad.addColorStop(0, pal[1]); grad.addColorStop(0.55, pal[0]); grad.addColorStop(1, pal[0]);
  each(ch => { g.fillStyle = grad; g.fillText(ch, 0, 0); });
  // shine
  g.globalAlpha = 0.55; each(ch => { g.save(); g.beginPath(); g.rect(-size, -size * 0.55, size * 3, size * 0.22); g.clip(); g.fillStyle = '#fff'; g.fillText(ch, 0, 0); g.restore(); }); g.globalAlpha = 1;
  // drips
  for (let i = 0; i < letters.length * 0.7; i++) {
    const dx = rand() * total, len = size * (0.2 + rand() * 0.6), w = size * (0.03 + rand() * 0.04);
    g.fillStyle = pal[0]; g.fillRect(dx, size * 0.32, w, len); g.beginPath(); g.arc(dx + w / 2, size * 0.32 + len, w * 0.9, 0, Math.PI * 2); g.fill();
  }
  // sparkles
  for (let i = 0; i < 3; i++) { const sx = rand() * total, sy = -size * 0.55 + rand() * size * 0.2, s = size * 0.12; g.fillStyle = '#fff'; g.beginPath(); for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4, r = k % 2 ? s * 0.25 : s; g.lineTo(sx + Math.cos(a) * r, sy + Math.sin(a) * r); } g.fill(); }
  g.restore();
}
function drawTag(g, text, x, y, size, col, rand, rot = 0) {     // quick marker tag
  g.save(); g.translate(x, y); g.rotate(rot); g.font = `italic ${size}px "Brush Script MT", "Segoe Script", cursive`; g.lineWidth = size * 0.08; g.strokeStyle = col; g.fillStyle = col;
  g.fillText(text, 0, 0); g.beginPath(); g.moveTo(0, size * 0.25); g.quadraticCurveTo(g.measureText(text).width * 0.5, size * 0.55, g.measureText(text).width * 1.05, size * 0.1); g.stroke();
  g.restore();
}
function drawSticker(g, x, y, w, h, rand, rot) {                 // "HELLO my name is" style sticker (generic)
  g.save(); g.translate(x, y); g.rotate(rot);
  g.fillStyle = '#e8172b'; g.fillRect(-w / 2, -h / 2, w, h); g.fillStyle = '#fff'; g.fillRect(-w / 2 + 4, -h / 2 + h * 0.36, w - 8, h * 0.56);
  g.fillStyle = '#fff'; g.font = `bold ${h * 0.17}px Arial`; g.textAlign = 'center'; g.fillText('HELLO', 0, -h / 2 + h * 0.17); g.font = `${h * 0.09}px Arial`; g.fillText('my name is', 0, -h / 2 + h * 0.29);
  drawTag(g, 'Fast Ray', -w * 0.36, h * 0.18, h * 0.3, '#111', rand, -0.05);
  g.restore();
}
// The surface of a plinth / mixer top: 80s brushed silver or black, scuffs, then the graffiti.
function graffitiTexture(w, h, seed, base = 'silver', pieces = ['BILLET', 'AUDIO'], extraTags = true) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'), rand = rnd(seed);
  if (base === 'silver') { const gr = g.createLinearGradient(0, 0, w, h); gr.addColorStop(0, '#9aa0a6'); gr.addColorStop(0.5, '#c9ced3'); gr.addColorStop(1, '#8b9096'); g.fillStyle = gr; }
  else g.fillStyle = base === 'black' ? '#141416' : base;
  g.fillRect(0, 0, w, h);
  for (let i = 0; i < h; i += 2) { g.globalAlpha = 0.05 + rand() * 0.05; g.fillStyle = rand() > 0.5 ? '#fff' : '#000'; g.fillRect(0, i, w, 1); }   // brushed
  g.globalAlpha = 1;
  for (let i = 0; i < 40; i++) { g.strokeStyle = `rgba(0,0,0,${0.1 + rand() * 0.2})`; g.lineWidth = 0.5 + rand(); g.beginPath(); const x = rand() * w, y = rand() * h; g.moveTo(x, y); g.lineTo(x + (rand() - 0.5) * 60, y + (rand() - 0.5) * 20); g.stroke(); }   // scuffs
  const pal = PALETTES[seed % PALETTES.length];
  // background throw-up clouds
  for (let i = 0; i < 5; i++) sprayDust(g, rand() * w, rand() * h, 30 + rand() * 60, PALETTES[(seed + i) % PALETTES.length][rand() > 0.5 ? 0 : 2], rand, 260);
  pieces.forEach((t, i) => drawPiece(g, t, w * (0.32 + 0.36 * i) + (rand() - 0.5) * w * 0.08, h * (0.42 + 0.22 * i), Math.min(w / (t.length * 0.62), h * 0.32), PALETTES[(seed + i * 2) % PALETTES.length], rand, (rand() - 0.5) * 0.25));
  if (extraTags) {
    drawTag(g, 'Fast Ray', w * 0.06, h * 0.12, h * 0.09, pal[2], rand, -0.08);
    drawTag(g, "B.A. '84", w * 0.66, h * 0.9, h * 0.08, '#ffffff', rand, 0.05);
    drawSticker(g, w * 0.86, h * 0.18, w * 0.13, h * 0.2, rand, 0.12);
  }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}
function recordLabelTexture(name, keyHex, seed) {
  const c = document.createElement('canvas'); c.width = c.height = 512; const g = c.getContext('2d'), rand = rnd(seed);
  // grooves
  g.fillStyle = '#060606'; g.beginPath(); g.arc(256, 256, 256, 0, Math.PI * 2); g.fill();
  for (let r = 100; r < 254; r += 1.5) { g.strokeStyle = `rgba(255,255,255,${0.015 + rand() * 0.035})`; g.beginPath(); g.arc(256, 256, r, 0, Math.PI * 2); g.stroke(); }
  g.strokeStyle = 'rgba(255,255,255,0.12)'; g.lineWidth = 2; [140, 190, 225].forEach(r => { g.beginPath(); g.arc(256, 256, r, 0, Math.PI * 2); g.stroke(); });   // track gaps
  // label
  g.fillStyle = keyHex; g.beginPath(); g.arc(256, 256, 92, 0, Math.PI * 2); g.fill();
  g.fillStyle = 'rgba(0,0,0,0.75)'; g.textAlign = 'center'; g.font = `bold 20px ${FONT}`; g.fillText('BILLET AUDIO', 256, 200);
  g.font = 'bold 15px Arial'; const nm = (name || '— no record —').slice(0, 22); g.fillText(nm, 256, 306); g.font = '11px Arial'; g.fillText('FAST RAY RECORDS · 33⅓', 256, 326);
  g.fillStyle = '#ddd'; g.beginPath(); g.arc(256, 256, 7, 0, Math.PI * 2); g.fill();
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
function slipmatTexture(seed) {
  const c = document.createElement('canvas'); c.width = c.height = 512; const g = c.getContext('2d'), rand = rnd(seed);
  g.fillStyle = '#111'; g.beginPath(); g.arc(256, 256, 256, 0, Math.PI * 2); g.fill();
  drawPiece(g, 'FAST RAY', 256, 256, 92, PALETTES[(seed + 1) % PALETTES.length], rand, -0.12);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
function strobeTexture() {
  const c = document.createElement('canvas'); c.width = 1024; c.height = 32; const g = c.getContext('2d');
  g.fillStyle = '#b8bcc0'; g.fillRect(0, 0, 1024, 32);
  for (let row = 0; row < 3; row++) for (let i = 0; i < 180; i++) { g.fillStyle = '#2a2d31'; g.fillRect(i * 1024 / 180, 3 + row * 10, 2.4, 6); }
  const t = new THREE.CanvasTexture(c); t.wrapS = THREE.RepeatWrapping; return t;
}
function wallTexture(seed) {
  const c = document.createElement('canvas'); c.width = 2048; c.height = 1024; const g = c.getContext('2d'), rand = rnd(seed);
  g.fillStyle = '#2b2522'; g.fillRect(0, 0, 2048, 1024);
  for (let y = 0; y < 1024; y += 48) for (let x = (y / 48) % 2 ? -60 : 0; x < 2048; x += 120) {     // bricks
    const v = 30 + rand() * 25; g.fillStyle = `rgb(${v + 40},${v + 12},${v})`; g.fillRect(x + 3, y + 3, 114, 42);
  }
  for (let i = 0; i < 10; i++) sprayDust(g, rand() * 2048, rand() * 1024, 80 + rand() * 120, PALETTES[i % PALETTES.length][i % 3], rand, 900);
  drawPiece(g, 'BILLET AUDIO', 1024, 560, 210, PALETTES[0], rand, -0.04);
  drawPiece(g, 'FAST RAY', 1540, 820, 130, PALETTES[2], rand, 0.06);
  drawTag(g, 'the engineer', 230, 830, 66, '#ffe600', rand, -0.06);
  drawTag(g, "est. '84", 1700, 180, 60, '#00e5ff', rand, 0.04);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

// ---------------------------------------------------------------- the rig
class Rig {
  constructor(canvas, overlay, mode) {
    this.canvas = canvas; this.overlay = overlay; this.mode = mode; this.handlers = {}; this.state = { decks: [{}, {}] };
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false, powerPreference: 'high-performance' });
    if (!this.renderer.getContext()) throw new Error('no WebGL');
    this.renderer.setPixelRatio(Math.min(1.5, window.devicePixelRatio || 1)); this.renderer.setClearColor(0x0a0708, 1);
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping; this.renderer.toneMappingExposure = 0.95;
    this.scene = new THREE.Scene(); this.scene.fog = new THREE.Fog(0x0a0708, 3, 9);
    this.camera = new THREE.PerspectiveCamera(38, 1, 0.01, 50);
    this.cam = mode === 'mini' ? { yaw: 0.0, pitch: 1.05, dist: 0.62, target: new THREE.Vector3(0, 0.06, 0) }
      : mode === 'face' ? { yaw: 0.0, pitch: 0.42, dist: 1.38, target: new THREE.Vector3(0, 0.14, -0.08) } : { yaw: 0.0, pitch: 0.72, dist: 0.8, target: new THREE.Vector3(0, 0.04, 0.03) };
    this.home = { ...this.cam, target: this.cam.target.clone() };
    this.expl = 0; this.explGoal = 0; this.parts = []; this.decks = [];
    this.light();
    if (mode === 'mini') this.decks.push(this.turntable(0, new THREE.Vector3(0, 0, 0), 11));
    else {
      this.decks.push(this.turntable(0, new THREE.Vector3(-0.36, 0, 0), 11));
      this.decks.push(this.turntable(1, new THREE.Vector3(0.36, 0, 0), 23));
      this.mixer = this.battleMixer(new THREE.Vector3(0, 0, 0.0));
      this.table();
      if (mode === 'face') this.wall();
    }
    this.composer = new EffectComposer(this.renderer); this.composer.addPass(new RenderPass(this.scene, this.camera));
    this.composer.addPass(new UnrealBloomPass(new THREE.Vector2(256, 256), 0.55, 0.4, 2.2));   // only lamps / LEDs bloom, not the paint this.composer.addPass(new OutputPass());
    this.ray = new THREE.Raycaster(); this.bindInput();
    this.t0 = performance.now(); this.alive = true; this.raf = requestAnimationFrame(() => this.frame());
  }
  on(ev, fn) { this.handlers[ev] = fn; return this; }
  emit(ev, ...a) { if (this.handlers[ev]) this.handlers[ev](...a); }

  light() {
    this.scene.add(new THREE.HemisphereLight(0xffe3c4, 0x241030, 1.1));
    const fill = new THREE.DirectionalLight(0xfff1e0, 1.2); fill.position.set(-0.8, 1.6, 1.2); this.scene.add(fill);
    const key = new THREE.SpotLight(0xffe0b0, 30, 6, 0.8, 0.6, 1.4); key.position.set(0.6, 2.2, 1.4); key.target.position.set(0, 0, 0); this.scene.add(key, key.target);
    const rimA = new THREE.PointLight(0xff2e88, 2.2, 3); rimA.position.set(-1.2, 0.5, -0.6); this.scene.add(rimA);
    const rimB = new THREE.PointLight(0x00e5ff, 2.2, 3); rimB.position.set(1.2, 0.5, -0.6); this.scene.add(rimB);
  }
  part(obj, name, explodeTo, parent) { obj.userData.home = obj.position.clone(); obj.userData.explode = explodeTo; obj.userData.label = name; (parent || this.scene).add(obj); this.parts.push(obj); return obj; }

  turntable(i, at, seed) {
    const g = new THREE.Group(); g.position.copy(at); this.scene.add(g);
    const W = 0.46, D = 0.36, H = 0.075;
    const topTex = graffitiTexture(1024, 800, seed, i === 0 ? 'silver' : 'black', i === 0 ? ['BILLET', 'AUDIO'] : ['FAST', 'RAY']);
    const sideTex = graffitiTexture(1024, 180, seed + 5, i === 0 ? 'silver' : 'black', [i === 0 ? 'B.A.' : 'F.R.'], false);
    const mTop = new THREE.MeshStandardMaterial({ map: topTex, metalness: i === 0 ? 0.55 : 0.25, roughness: 0.45 });
    const mSide = new THREE.MeshStandardMaterial({ map: sideTex, metalness: 0.4, roughness: 0.5 });
    const plinth = new THREE.Mesh(new RoundedBoxGeometry(W, H, D, 4, 0.012), [mSide, mSide, mTop, mSide, mSide, mSide]);
    plinth.position.y = H / 2; this.part(plinth, 'PLINTH (cast, 80s silver-black)', new THREE.Vector3(0, 0, 0), g);
    [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx, sz]) => { const f = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.034, 0.02, 24), new THREE.MeshStandardMaterial({ color: 0x1a1a1a, roughness: 0.9 })); f.position.set(sx * (W / 2 - 0.05), -0.008, sz * (D / 2 - 0.05)); plinth.add(f); f.position.y -= H / 2; });
    const px = -0.05, pz = 0.0;               // platter centre
    const platter = new THREE.Group(); platter.position.set(px, H, pz);
    const strobe = strobeTexture();
    const pl = new THREE.Mesh(new THREE.CylinderGeometry(0.152, 0.152, 0.022, 96, 1, true), new THREE.MeshStandardMaterial({ map: strobe, metalness: 0.85, roughness: 0.25 }));
    pl.position.y = 0.011; platter.add(pl);
    const plTop = new THREE.Mesh(new THREE.CircleGeometry(0.152, 96), new THREE.MeshStandardMaterial({ color: 0x2b2b2e, metalness: 0.6, roughness: 0.4 })); plTop.rotation.x = -Math.PI / 2; plTop.position.y = 0.022; platter.add(plTop);
    this.part(platter, 'PLATTER (direct drive, strobe dots)', new THREE.Vector3(0, 0.12, 0), g);
    const slip = new THREE.Mesh(new THREE.CylinderGeometry(0.149, 0.149, 0.003, 96), [new THREE.MeshStandardMaterial({ color: 0x111111, roughness: 1 }), new THREE.MeshStandardMaterial({ map: slipmatTexture(seed), roughness: 0.95 }), new THREE.MeshStandardMaterial({ color: 0x111111 })]);
    slip.position.set(px, H + 0.0245, pz); this.part(slip, 'SLIPMAT (FAST RAY)', new THREE.Vector3(0, 0.24, 0), g);
    const recMat = new THREE.MeshStandardMaterial({ map: recordLabelTexture('', '#555', seed), roughness: 0.28, metalness: 0.15 });
    const record = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.15, 0.0025, 128), [new THREE.MeshStandardMaterial({ color: 0x050505, roughness: 0.3 }), recMat, new THREE.MeshStandardMaterial({ color: 0x050505 })]);
    record.position.set(px, H + 0.0275, pz); this.part(record, 'VINYL', new THREE.Vector3(0, 0.36, 0), g);
    const spindle = new THREE.Mesh(new THREE.CylinderGeometry(0.0035, 0.0035, 0.02, 12), new THREE.MeshStandardMaterial({ color: 0xdddddd, metalness: 1, roughness: 0.2 })); spindle.position.y = 0.01; record.add(spindle);
    // tonearm (pivot at the back right), counterweight, headshell + cartridge
    const arm = new THREE.Group(); arm.position.set(0.16, H + 0.03, -0.12);
    const chrome = new THREE.MeshStandardMaterial({ color: 0xd8dde2, metalness: 1, roughness: 0.18 });
    const base = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.034, 0.03, 32), new THREE.MeshStandardMaterial({ color: 0x222224, metalness: 0.7, roughness: 0.35 })); base.position.y = -0.015; arm.add(base);
    const pivot = new THREE.Group(); arm.add(pivot);
    const curve = new THREE.CatmullRomCurve3([new THREE.Vector3(0, 0.012, 0.03), new THREE.Vector3(0, 0.012, -0.03), new THREE.Vector3(-0.03, 0.012, 0.09), new THREE.Vector3(-0.08, 0.012, 0.17), new THREE.Vector3(-0.13, 0.012, 0.215)]);
    const tube = new THREE.Mesh(new THREE.TubeGeometry(curve, 40, 0.0045, 10), chrome); pivot.add(tube);
    const cw = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.03, 24), chrome); cw.rotation.x = Math.PI / 2; cw.position.set(0, 0.012, -0.055); pivot.add(cw);
    const head = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.006, 0.04), new THREE.MeshStandardMaterial({ color: 0x111111, metalness: 0.5, roughness: 0.4 })); head.position.set(-0.135, 0.01, 0.225); head.rotation.y = 0.35; pivot.add(head);
    const cart = new THREE.Mesh(new THREE.BoxGeometry(0.014, 0.012, 0.018), new THREE.MeshStandardMaterial({ color: 0xff2e88, emissive: 0x330011, roughness: 0.5 })); cart.position.set(-0.137, 0.0, 0.232); cart.rotation.y = 0.35; pivot.add(cart);
    const rest = new THREE.Mesh(new THREE.CylinderGeometry(0.004, 0.004, 0.035, 8), chrome); rest.position.set(0.02, -0.005, 0.12); arm.add(rest);
    this.part(arm, 'TONEARM (S-shape, counterweight)', new THREE.Vector3(0.12, 0.18, -0.08), g);
    // start/stop, 33/45, pitch fader, strobe lamp
    const btnMat = new THREE.MeshStandardMaterial({ color: 0x2c2c2f, metalness: 0.4, roughness: 0.45, emissive: 0x000000 });
    const start = new THREE.Mesh(new RoundedBoxGeometry(0.055, 0.012, 0.04, 2, 0.004), btnMat); start.position.set(-0.185, H + 0.006, 0.14); g.add(start); start.userData.action = ['play', i];
    const b33 = new THREE.Mesh(new RoundedBoxGeometry(0.026, 0.008, 0.016, 2, 0.003), btnMat.clone()); b33.position.set(-0.13, H + 0.004, 0.15); g.add(b33);
    const b45 = b33.clone(); b45.position.x = -0.098; g.add(b45);
    const slot = new THREE.Mesh(new THREE.BoxGeometry(0.008, 0.002, 0.13), new THREE.MeshStandardMaterial({ color: 0x050505 })); slot.position.set(0.19, H + 0.001, 0.07); g.add(slot);
    const pcap = new THREE.Mesh(new RoundedBoxGeometry(0.024, 0.014, 0.016, 2, 0.003), new THREE.MeshStandardMaterial({ color: 0x1b1b1b, metalness: 0.3, roughness: 0.5 })); pcap.position.set(0.19, H + 0.008, 0.07); g.add(pcap);
    const lamp = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.02, 16), new THREE.MeshStandardMaterial({ color: 0x331100, emissive: 0xff3b00, emissiveIntensity: 0.4 })); lamp.position.set(-0.2, H + 0.01, -0.15); g.add(lamp);
    return { g, platter, slip, record, recMat, arm: pivot, start, startMat: btnMat, pcap, lamp, H, px, pz, spinAng: 0, armAng: -0.2, name: null, key: null };
  }
  battleMixer(at) {
    const g = new THREE.Group(); g.position.copy(at); this.scene.add(g);
    const W = 0.22, D = 0.34, H = 0.085;
    const top = new THREE.MeshStandardMaterial({ map: graffitiTexture(512, 800, 37, 'black', ['B.A.'], false), metalness: 0.35, roughness: 0.5 });
    const side = new THREE.MeshStandardMaterial({ color: 0x18181b, metalness: 0.4, roughness: 0.5 });
    const box = new THREE.Mesh(new RoundedBoxGeometry(W, H, D, 4, 0.01), [side, side, top, side, side, side]); box.position.y = H / 2;
    this.part(box, 'BATTLE MIXER (2 channels)', new THREE.Vector3(0, 0, 0), g);
    const face = new THREE.Group(); face.position.y = H; this.part(face, 'FADERS, EQ & LEDs', new THREE.Vector3(0, 0.2, 0), g);
    const knobMat = new THREE.MeshStandardMaterial({ color: 0x111111, metalness: 0.2, roughness: 0.5 });
    const knobs = [];
    [-0.05, 0.05].forEach((x, ch) => [-0.13, -0.095, -0.06].forEach((z, b) => {
      const k = new THREE.Group(); k.position.set(x, 0, z);
      const m = new THREE.Mesh(new THREE.CylinderGeometry(0.011, 0.013, 0.016, 24), knobMat); m.position.y = 0.008; k.add(m);
      const tick = new THREE.Mesh(new THREE.BoxGeometry(0.002, 0.002, 0.009), new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0x666666 })); tick.position.set(0, 0.017, -0.006); k.add(tick);
      face.add(k); knobs.push(k);
    }));
    const slots = [], caps = [];
    [-0.05, 0.05].forEach(x => {
      const s = new THREE.Mesh(new THREE.BoxGeometry(0.006, 0.002, 0.11), new THREE.MeshStandardMaterial({ color: 0x050505 })); s.position.set(x, 0.001, 0.03); face.add(s);
      const c = new THREE.Mesh(new RoundedBoxGeometry(0.022, 0.016, 0.014, 2, 0.003), new THREE.MeshStandardMaterial({ color: 0xf2f2f2, roughness: 0.35 })); c.position.set(x, 0.008, 0.03); face.add(c); caps.push(c);
    });
    const xs = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.002, 0.006), new THREE.MeshStandardMaterial({ color: 0x050505 })); xs.position.set(0, 0.001, 0.135); face.add(xs);
    const xcap = new THREE.Mesh(new RoundedBoxGeometry(0.018, 0.018, 0.026, 2, 0.004), new THREE.MeshStandardMaterial({ color: 0xff2e88, roughness: 0.4, emissive: 0x220010 })); xcap.position.set(0, 0.009, 0.135); face.add(xcap); xcap.userData.action = ['xfade'];
    // LED meters
    const leds = [[], []];
    [-0.012, 0.012].forEach((x, ch) => { for (let i = 0; i < 10; i++) {
      const col = i > 7 ? 0xff1a1a : i > 5 ? 0xffd400 : 0x29ff6a;
      const l = new THREE.Mesh(new THREE.BoxGeometry(0.01, 0.003, 0.006), new THREE.MeshStandardMaterial({ color: 0x111111, emissive: col, emissiveIntensity: 0.05 }));
      l.position.set(x, 0.002, 0.08 - i * 0.009); face.add(l); leds[ch].push(l);
    } });
    return { g, knobs, caps, xcap, leds };
  }
  table() {
    const top = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.04, 0.6), new THREE.MeshStandardMaterial({ color: 0x1a1412, roughness: 0.85 }));
    top.position.y = -0.04; this.scene.add(top);
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(12, 12), new THREE.MeshStandardMaterial({ color: 0x0d0a0a, roughness: 1 })); floor.rotation.x = -Math.PI / 2; floor.position.y = -0.75; this.scene.add(floor);
  }
  wall() {
    const w = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 1.7), new THREE.MeshStandardMaterial({ map: wallTexture(7), roughness: 0.95 }));
    w.position.set(0, 0.55, -0.75); this.scene.add(w);
  }
  setRecord(k, name, keyHex) {
    const d = this.decks[k]; if (!d || (d.name === name && d.key === keyHex)) return;
    d.name = name; d.key = keyHex; const old = d.recMat.map; d.recMat.map = recordLabelTexture(name, keyHex || '#555', 11 + k * 7); d.recMat.needsUpdate = true; if (old) old.dispose();
    d.record.visible = !!name;
  }
  setState(s) { this.state = Object.assign(this.state, s); (s.decks || []).forEach((dk, k) => { if (this.decks[k]) this.setRecord(k, dk.name || '', dk.keyHex); }); }
  explode(on) { this.explGoal = on === undefined ? (this.explGoal ? 0 : 1) : (on ? 1 : 0); return !!this.explGoal; }
  resetView() { Object.assign(this.cam, { yaw: this.home.yaw, pitch: this.home.pitch, dist: this.home.dist }); this.cam.target.copy(this.home.target); }

  // ---------------- input: orbit, platter scratch, start buttons, crossfader
  bindInput() {
    const c = this.canvas; let drag = null;
    const ndc = (e) => { const r = c.getBoundingClientRect(); return new THREE.Vector2((e.clientX - r.left) / r.width * 2 - 1, -(e.clientY - r.top) / r.height * 2 + 1); };
    const hit = (e) => { this.ray.setFromCamera(ndc(e), this.camera); return this.ray.intersectObjects(this.scene.children, true)[0]; };
    const platterAngle = (e, d) => {   // angle of the pointer around the platter centre, on the platter's plane
      this.ray.setFromCamera(ndc(e), this.camera); const centre = d.record.getWorldPosition(new THREE.Vector3());
      const p = new THREE.Vector3(); if (!this.ray.ray.intersectPlane(new THREE.Plane(new THREE.Vector3(0, 1, 0), -centre.y), p)) return null;
      return Math.atan2(p.z - centre.z, p.x - centre.x); };
    c.addEventListener('pointerdown', (e) => {
      c.setPointerCapture(e.pointerId); const h = hit(e);
      let deck = -1; if (h) this.decks.forEach((d, k) => { let o = h.object; while (o) { if (o === d.record || o === d.slip || o === d.platter) deck = k; o = o.parent; } });
      let act = null; if (h) { let o = h.object; while (o && !act) { act = o.userData.action; o = o.parent; } }
      if (act && act[0] === 'play') { this.emit('play', act[1]); drag = null; return; }
      if (act && act[0] === 'xfade') { drag = { kind: 'xfade' }; return; }
      if (deck >= 0 && !this.explGoal) { const a = platterAngle(e, this.decks[deck]); drag = { kind: 'scratch', deck, a }; this.emit('scratch', deck, true, 0); return; }
      drag = { kind: 'orbit', x: e.clientX, y: e.clientY };
    });
    c.addEventListener('pointermove', (e) => {
      if (!drag) return;
      if (drag.kind === 'orbit') { this.cam.yaw -= (e.clientX - drag.x) * 0.006; this.cam.pitch = Math.max(0.12, Math.min(1.45, this.cam.pitch + (e.clientY - drag.y) * 0.005)); drag.x = e.clientX; drag.y = e.clientY; }
      else if (drag.kind === 'scratch') { const a = platterAngle(e, this.decks[drag.deck]); if (a == null || drag.a == null) { drag.a = a; return; } let da = a - drag.a; if (da > Math.PI) da -= 2 * Math.PI; if (da < -Math.PI) da += 2 * Math.PI; drag.a = a;
        this.decks[drag.deck].spinAng -= da; this.emit('scratch', drag.deck, true, -da / (2 * Math.PI) * 1.8); }   // one turn = 1.8 s (33 rpm)
      else if (drag.kind === 'xfade' && this.mixer) { this.ray.setFromCamera(ndc(e), this.camera); const p = new THREE.Vector3(); const y = this.mixer.xcap.getWorldPosition(new THREE.Vector3()).y;
        if (this.ray.ray.intersectPlane(new THREE.Plane(new THREE.Vector3(0, 1, 0), -y), p)) this.emit('xfade', Math.max(0, Math.min(1, (p.x - this.mixer.g.position.x + 0.065) / 0.13))); }
    });
    const up = () => { if (drag && drag.kind === 'scratch') this.emit('scratch', drag.deck, false, 0); drag = null; };
    c.addEventListener('pointerup', up); c.addEventListener('pointercancel', up);
    c.addEventListener('wheel', (e) => { e.preventDefault(); this.cam.dist = Math.max(0.35, Math.min(4, this.cam.dist * (e.deltaY > 0 ? 1.08 : 1 / 1.08))); }, { passive: false });
    c.addEventListener('dblclick', (e) => { if (!hit(e)) this.resetView(); });
  }

  // ---------------- frame
  frame() {
    if (!this.alive) return; this.raf = requestAnimationFrame(() => this.frame());
    if (!this.canvas.offsetParent || this.paused) return;
    const now = performance.now(), dt = Math.min(0.05, (now - (this.last || now)) / 1000); this.last = now; const t = (now - this.t0) / 1000;
    const W = this.canvas.clientWidth, H = this.canvas.clientHeight; if (!W || !H) return;
    const pr = this.renderer.getPixelRatio();
    if (this.canvas.width !== Math.round(W * pr) || this.canvas.height !== Math.round(H * pr)) { this.renderer.setSize(W, H, false); this.composer.setSize(W, H); this.camera.aspect = W / H; this.camera.updateProjectionMatrix(); }
    if (this.mode === 'face' && !this.dragging) this.cam.yaw = Math.sin(t * 0.12) * 0.35;      // the showcase sways gently
    const fit = this.mode === 'mini' ? 1 : Math.max(1, 2.3 / this.camera.aspect);   // narrow window: step back so both decks fit
    const cp = Math.cos(this.cam.pitch), dist = this.cam.dist * fit * (1 + 0.35 * this.expl);
    this.camera.position.set(Math.sin(this.cam.yaw) * cp, Math.sin(this.cam.pitch), Math.cos(this.cam.yaw) * cp).multiplyScalar(dist).add(this.cam.target).add(new THREE.Vector3(0, 0.12 * this.expl, 0)); this.camera.lookAt(this.cam.target);
    // explode
    this.expl += (this.explGoal - this.expl) * (1 - Math.pow(0.004, dt));
    const e = this.expl * this.expl * (3 - 2 * this.expl);
    this.parts.forEach(p => p.position.copy(p.userData.home).addScaledVector(p.userData.explode, e));
    // decks
    const S = this.state;
    this.decks.forEach((d, k) => {
      const ds = (S.decks || [])[k] || {};
      if (ds.playing && !ds.scratching) d.spinAng -= dt * (33.333 / 60) * 2 * Math.PI * (ds.speed || 1);
      d.record.rotation.y = d.spinAng; d.slip.rotation.y = d.spinAng; d.platter.rotation.y = d.spinAng * (ds.scratching ? 0.2 : 1);
      // tonearm: resting outside the record, then across it with the song
      const goal = ds.name ? (ds.playing || ds.progress > 0 ? 0.2 + 0.28 * Math.max(0, Math.min(1, ds.progress || 0)) : 0.06) : -0.22;
      d.armAng += (goal - d.armAng) * (1 - Math.pow(0.05, dt)); d.arm.rotation.y = d.armAng;
      d.startMat.emissive.setHex(ds.playing ? 0x22ff66 : 0x000000); d.startMat.emissiveIntensity = ds.playing ? 1.8 : 0;
      d.lamp.material.emissiveIntensity = ds.playing ? 5.0 + 0.8 * Math.sin(t * 30) : 0.25;
      d.pcap.position.z = 0.07 - (ds.pitch || 0) / 16 * 0.055;
    });
    if (this.mixer) {
      const m = this.mixer;
      m.xcap.position.x = ((S.xfade ?? 0.5) - 0.5) * 0.13;
      (S.vol || [0.8, 0.8]).forEach((v, k) => { m.caps[k].position.z = 0.03 + 0.05 - v * 0.1; });
      (S.eq || [[0, 0, 0], [0, 0, 0]]).forEach((ch, k) => ch.forEach((db, b) => { m.knobs[k * 3 + b].rotation.y = -(db / 26) * 2.4; }));
      [0, 1].forEach(k => { const lv = Math.min(1, ((S.decks || [])[k] || {}).level * 1.6 || 0); m.leds[k].forEach((l, i) => { l.material.emissiveIntensity = i / 10 < lv ? 6.0 : 0.05; }); });
    }
    this.composer.render();
    this.drawLabels(W, H);
  }
  drawLabels(W, H) {
    const o = this.overlay; if (!o) return; const pr = Math.min(2, window.devicePixelRatio || 1);
    if (o.width !== Math.round(W * pr)) { o.width = Math.round(W * pr); o.height = Math.round(H * pr); }
    const g = o.getContext('2d'); g.setTransform(pr, 0, 0, pr, 0, 0); g.clearRect(0, 0, W, H);
    if (this.expl < 0.3) return;
    g.globalAlpha = Math.min(1, (this.expl - 0.3) / 0.4); g.font = '600 10px system-ui, sans-serif'; const placed = [];
    this.parts.forEach(p => {
      if (!p.userData.label) return; const v = p.getWorldPosition(new THREE.Vector3()).project(this.camera); if (v.z > 1) return;
      let x = (v.x * 0.5 + 0.5) * W + 14, y = (-v.y * 0.5 + 0.5) * H - 8; const tw = g.measureText(p.userData.label).width + 10;
      x = Math.max(4, Math.min(W - tw - 4, x)); y = Math.max(4, Math.min(H - 20, y));
      for (let k = 0; k < 6 && placed.some(r => x < r.x + r.w && r.x < x + tw && y < r.y + 16 && r.y < y + 16); k++) y += 17;
      placed.push({ x, y, w: tw });
      g.fillStyle = 'rgba(8,5,10,0.8)'; g.fillRect(x, y, tw, 16); g.strokeStyle = '#ff2e88'; g.strokeRect(x + 0.5, y + 0.5, tw - 1, 15); g.fillStyle = '#fff'; g.fillText(p.userData.label, x + 5, y + 11.5);
    });
    g.globalAlpha = 1;
  }
  dispose() { this.alive = false; cancelAnimationFrame(this.raf); this.renderer.dispose(); }
}

window.crateRig = {
  create(canvas, overlay, mode) { try { return new Rig(canvas, overlay, mode || 'dj'); } catch (e) { console.warn('rig unavailable', e); return null; } },
  graffitiTexture,
};
