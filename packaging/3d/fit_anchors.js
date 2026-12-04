import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';
const W = 344, H = 192, FW = 1376, FH = 768;
const r = new THREE.WebGLRenderer({ antialias: false, preserveDrawingBuffer: true }); r.setSize(W, H); document.body.appendChild(r.domElement);
const gl = r.getContext(), buf = new Uint8Array(W * H * 4);
const cam = new THREE.PerspectiveCamera(30, FW / FH, 0.001, 100);
function setCam(p, center, size) {           // p = [az, el, roll, dist, fov, sx, sy]
  const [az, el, roll, dist, fov, sx, sy] = p, a = az * Math.PI / 180, e = el * Math.PI / 180, d = dist * size;
  cam.fov = fov; cam.position.set(center.x + d * Math.sin(a) * Math.cos(e), center.y + d * Math.sin(e), center.z + d * Math.cos(a) * Math.cos(e));
  cam.up.set(0, 1, 0); cam.lookAt(center); cam.rotateZ(roll * Math.PI / 180); cam.updateMatrixWorld();
  cam.updateProjectionMatrix(); cam.projectionMatrix.elements[8] = sx; cam.projectionMatrix.elements[9] = sy;
  cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert();
}
async function maskOf(url) {
  const img = new Image(); img.src = url; await img.decode();
  const c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d'); g.drawImage(img, 0, 0, W, H);
  const d = g.getImageData(0, 0, W, H).data, m = new Uint8Array(W * H);
  for (let i = 0; i < W * H; i++) m[i] = Math.min(d[4*i], d[4*i+1], d[4*i+2]) < 232 ? 1 : 0;
  return m;
}
window.fitUnit = async (unit, knobs, toggles, model, pic, grid) => {   // grid (optional): { az: [from, to, step], el: [...], dist: [...], fov: [...], azMax }
  const g = await new GLTFLoader().setMeshoptDecoder(MeshoptDecoder).loadAsync('w/' + (model || unit) + '.glb');
  const scene = new THREE.Scene(), sil = new THREE.Scene(); scene.add(g.scene);
  const white = new THREE.MeshBasicMaterial({ color: 0xffffff, side: THREE.DoubleSide });
  g.scene.updateMatrixWorld(true);
  g.scene.traverse(o => { if (o.isMesh) { const m = new THREE.Mesh(o.geometry, white); m.matrixAutoUpdate = false; m.matrix.copy(o.matrixWorld); sil.add(m); } });
  const box = new THREE.Box3().setFromObject(g.scene), center = box.getCenter(new THREE.Vector3()), size = box.getSize(new THREE.Vector3()).length();
  const photo = await maskOf('pics/' + (pic || 'billet_' + unit + '_left.png'));
  r.setClearColor(0x000000, 1);
  let evals = 0;
  const score = (p) => {
    setCam(p, center, size); r.render(sil, cam); gl.readPixels(0, 0, W, H, gl.RGBA, gl.UNSIGNED_BYTE, buf); evals++;
    let inter = 0, uni = 0;
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const s = buf[4 * ((H - 1 - y) * W + x)] > 127 ? 1 : 0, q = photo[y * W + x]; inter += s & q; uni += s | q; }
    return uni ? inter / uni : 0;
  };
  // coarse search, then Nelder-Mead on all seven
  let best = null;
  const G = Object.assign({ az: [-20, 20, 5], el: [-15, 15, 5], dist: [0.9, 1.1, 1.3, 1.6, 2.0], fov: [20, 30, 40], azMax: 30 }, grid || {});
  for (let az = G.az[0]; az <= G.az[1]; az += G.az[2]) for (let el = G.el[0]; el <= G.el[1]; el += G.el[2]) for (const dist of G.dist) for (const fov of G.fov) {
    const p = [az, el, 0, dist, fov, 0, 0], s = score(p); if (!best || s > best.s) best = { p, s };
  }
  const steps = [3, 3, 2, 0.1, 4, 0.05, 0.05];
  let simplex = [best.p]; for (let i = 0; i < 7; i++) { const q = best.p.slice(); q[i] += steps[i]; simplex.push(q); }
  let vals = simplex.map(score);
  for (let it = 0; it < 500; it++) {
    const order = vals.map((v, i) => i).sort((a, b) => vals[b] - vals[a]); simplex = order.map(i => simplex[i]); vals = order.map(i => vals[i]);
    const n = 7, cen = new Array(n).fill(0); for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) cen[j] += simplex[i][j] / n;
    const pt = (t) => cen.map((c, j) => c + t * (simplex[n][j] - c)), clampFov = (p) => { p[0] = Math.min(G.azMax, Math.max(-G.azMax, p[0])); p[1] = Math.min(25, Math.max(-25, p[1])); p[2] = Math.min(12, Math.max(-12, p[2])); p[4] = Math.min(70, Math.max(8, p[4])); p[3] = Math.max(0.3, p[3]); return p; };
    const xr = clampFov(pt(-1)), fr = score(xr);
    if (fr > vals[0]) { const xe = clampFov(pt(-2)), fe = score(xe); if (fe > fr) { simplex[n] = xe; vals[n] = fe; } else { simplex[n] = xr; vals[n] = fr; } }
    else if (fr > vals[n - 1]) { simplex[n] = xr; vals[n] = fr; }
    else { const xc = clampFov(pt(0.5)), fc = score(xc); if (fc > vals[n]) { simplex[n] = xc; vals[n] = fc; }
           else for (let i = 1; i <= n; i++) { simplex[i] = simplex[i].map((v, j) => simplex[0][j] + 0.5 * (v - simplex[0][j])); vals[i] = score(simplex[i]); } }
    if (Math.abs(vals[0] - vals[n]) < 1e-5 && it > 60) break;
  }
  const p = simplex[0], iou = score(p); setCam(p, center, size);
  // raycast every socket from the matched camera onto the model
  const rc = new THREE.Raycaster(), meshes = []; sil.traverse(o => { if (o.isMesh) meshes.push(o); });
  const hit = (x, y, rpx) => {
    rc.setFromCamera(new THREE.Vector2(x / FW * 2 - 1, -(y / FH * 2 - 1)), cam);
    const h = rc.intersectObjects(meshes, false)[0]; if (!h) return null;
    const n = h.face.normal.clone().transformDirection(h.object.matrixWorld); if (n.dot(rc.ray.direction) > 0) n.negate();
    const wr = rpx / (FH / 2) * h.distance * Math.tan(cam.fov * Math.PI / 360);
    return [h.point.x, h.point.y, h.point.z, n.x, n.y, n.z, wr].map(v => +v.toFixed(5));
  };
  const out = { iou: +iou.toFixed(4), evals, cam: p.map(v => +v.toFixed(4)), knobs: knobs.map(([x, y, rr]) => hit(x, y, rr)), toggles: toggles.map(([x, y, rr]) => hit(x, y, rr)) };
  // proof picture: the textured model from the matched camera over the photo, with the sockets
  const pr = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true, alpha: true }); pr.setSize(FW / 2, FH / 2); pr.setClearColor(0, 0);
  const amb = new THREE.HemisphereLight(0xffffff, 0x444444, 2.5); scene.add(amb);
  pr.render(scene, cam); out.proof = pr.domElement.toDataURL('image/png'); pr.dispose();
  return out;
};
