#!/usr/bin/env python3
"""Text overlap check for every plugin face (run before every report; part of the UI test routine).

Opens each of the 15 modules in a headless browser at three window sizes (Pro and Simple view) and fails if any label or readout on the face
(faceplate sockets, The Matrix's hardware, the wings) overlaps a knob, jack, switch, screen, meter, another label, or sits
outside the printed panel section it belongs to.
The Pit Wall is checked on its photo plates from all three sides (Simple and Expert): its controls sit on the faceplate in perspective, so
those are compared by their real on-screen corners (pwQuadOf), and every plate must load and every socket land on the unit.

    pip install playwright && python -m playwright install chromium
    python tests/ui_text_overlap.py            # from the repo root; exits 1 on any overlap, writes screenshots to tests/out/
"""
import asyncio, os, subprocess, sys, time, json
from playwright.async_api import async_playwright

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
UI = os.path.join(ROOT, 'UI'); OUT = os.path.join(ROOT, 'tests', 'out')
MODULES = ["The Bunker", "The Stage", "The Land", "The Loft", "The Orbit", "The Bridge", "The Void", "The Anchor", "The Aether",
           "The Mosaic", "Innerspace", "The Matrix", "The Scope", "The Crate", "The Pit Wall"]
SIZES = [(1242, 736), (1080, 640), (900, 540)]
if len(sys.argv) > 1: MODULES = [m for m in MODULES if m in sys.argv[1:]]   # e.g. python tests/ui_text_overlap.py "The Bunker"
MOCK = """window.__ls={};window.__JUCE__={backend:{addEventListener(n,f){(window.__ls[n]=window.__ls[n]||[]).push(f)},emitEvent(){},removeEventListener(){}},initialisationData:{}};
window.__push=(n,d)=>(window.__ls[n]||[]).forEach(f=>{try{f(d)}catch(e){}});"""
PROBE = r"""() => {
  const vis = (e) => { const r = e.getBoundingClientRect(); const cs = getComputedStyle(e); return r.width > 0 && r.height > 0 && cs.visibility !== 'hidden' && cs.display !== 'none' && +cs.opacity !== 0 && e.offsetParent !== null; };
  const root = document.querySelector('.main');
  const labels = [...root.querySelectorAll('.knob-lbl, .knob-val, .ptog:not(.notext) b, .ph-lbl, .ph-val, #pitFace .pwt, #pitFace button, #scopeGainCore span')].filter(e => vis(e) && e.textContent.trim());
  const obs = [...root.querySelectorAll('.knob-wrap, .ph-knob, .ph-jack, .ph-tog, .ph-hole, canvas.ph-scope, canvas.ph-vu, #plate .ptog, #plate [data-win], #plate [data-strip], #plate .pvu, #plate .pbadge, #plate .pfader, #plate .preel, #pitFace canvas, #pitFace select')].filter(vis);
  const R0 = (e) => e.getBoundingClientRect(), hit0 = (a, b) => a.left < b.right - 0.5 && b.left < a.right - 0.5 && a.top < b.bottom - 0.5 && b.top < a.bottom - 0.5;
  // The Pit Wall's photo face: its controls are drawn in perspective on the faceplate - use their real corners, not the box around them
  const Q = (e) => (window.pwQuadOf && window.pwQuadOf(e)) || null, rq = (r) => [[r.left, r.top], [r.right, r.top], [r.right, r.bottom], [r.left, r.bottom]];
  const sat = (A, B) => { for (const P of [A, B]) for (let i = 0; i < 4; i++) { const [x1, y1] = P[i], [x2, y2] = P[(i + 1) % 4], nx = y2 - y1, ny = x1 - x2, len = Math.hypot(nx, ny) || 1;
      let a0 = 1e9, a1 = -1e9, b0 = 1e9, b1 = -1e9; A.forEach(([x, y]) => { const d = (nx * x + ny * y) / len; a0 = Math.min(a0, d); a1 = Math.max(a1, d); });
      B.forEach(([x, y]) => { const d = (nx * x + ny * y) / len; b0 = Math.min(b0, d); b1 = Math.max(b1, d); }); if (a1 <= b0 + 0.5 || b1 <= a0 + 0.5) return false; } return true; };
  const R = (e) => { const r = R0(e); if (Q(e)) r.q = Q(e); return r; };
  const hit = (a, b) => (a.q || b.q) ? sat(a.q || rq(a), b.q || rq(b)) : hit0(a, b);
  const shape = (el) => { const r = R(el), cx = (r.left + r.right) / 2, cy = (r.top + r.bottom) / 2;   // round parts are circles, at their real size
    if (!Q(el) && el.matches('.knob-wrap, .ph-knob, .ph-jack, .ph-hole, canvas.ph-vu, #plate [data-win].float')) return { cx, cy, rad: Math.min(el.offsetWidth || r.width, el.offsetHeight || r.height) / 2 }; return r; };
  const hitS = (a, o) => o.rad !== undefined ? Math.hypot(Math.max(a.left, Math.min(o.cx, a.right)) - o.cx, Math.max(a.top, Math.min(o.cy, a.bottom)) - o.cy) < o.rad - 0.5 : hit(a, o);
  const name = (e) => (e.textContent || e.className || e.tagName).toString().trim().slice(0, 24);
  const bad = [];
  labels.forEach((l, i) => {
    const r = R(l);
    obs.forEach(o => { if (o.contains(l) || l.contains(o) || o.closest('.knob-cell') === l.closest('.knob-cell') && o.closest('.knob-cell')) return; if (hitS(r, shape(o))) bad.push(`"${name(l)}" overlaps ${o.className || o.tagName}`); });
    labels.slice(i + 1).forEach(m => { if (hit(r, R(m))) bad.push(`"${name(l)}" overlaps "${name(m)}"`); });
    if (l.dataset.crowded) bad.push(`"${name(l)}" has no clear spot`);
  });
  return bad;
}"""

XPROBE = r"""() => {   // explode labels: not on another label, not under another part's picture
  const ls = [...document.querySelectorAll('#mtxXp .xp span, html.hwxp-on #hwXp .xp span')], imgs = [...document.querySelectorAll('#mtxXp .xp img, html.hwxp-on #hwXp .xp img')];
  const R = (e) => e.getBoundingClientRect(), hit = (a, b) => a.left < b.right - 0.5 && b.left < a.right - 0.5 && a.top < b.bottom - 0.5 && b.top < a.bottom - 0.5;
  const bad = [], face = document.getElementById('mtxPh') || document.getElementById('plate');
  ls.forEach((l, i) => { const r = R(l);
    if (face && +getComputedStyle(face).opacity > 0.05 && hit(r, R(face))) bad.push(`"${l.textContent}" is on the lifted faceplate`);
    ls.forEach((m, j) => { if (j > i && hit(r, R(m))) bad.push(`"${l.textContent}" overlaps "${m.textContent}"`); });
    imgs.forEach(im => { if (im.parentNode !== l.parentNode && +getComputedStyle(im.parentNode).zIndex >= 0 && hit(r, R(im))) {
      // only a problem if the picture is drawn on top of the label
      const later = l.parentNode.compareDocumentPosition(im.parentNode) & Node.DOCUMENT_POSITION_FOLLOWING; if (later) bad.push(`"${l.textContent}" is under the ${im.getAttribute('src').split('/').pop()} picture`); } }); });
  return bad;
}"""

PIT_TELE = """__push('telemetry', {pit:{gain:5.2,in:-23.4,out:-18.1,peak:-9,locked:true,lockedDb:5.2,asleep:true,frozen:false,bar:5,brain:true,writing:true,
  table:[{slot:0,name:'Lead Vocal',in:-23.4,out:-18.1,gain:5.2,on:true,locked:true,ride:false,group:0,me:true},{slot:1,name:'Kick In - a very long track name',in:-12,out:-18,gain:-6,on:true,ride:true,group:1},
         {slot:2,name:'Snare',in:-14,out:-18,gain:-4,on:true,learning:true,group:1}],allListening:false,
  barsIn:Array.from({length:64},(_, i)=>-30+8*Math.sin(i/5)),barsOut:Array.from({length:64},()=>-18),freeze:'4-5,20-24'}}); pwSetExpert(true, true)"""

PW_PLATES_PROBE = r"""async () => {   // The Pit Wall: each plate loads, each socket sits on the unit and on the picture, and agrees with the 3D model's own anchors
  const out = [], cen = (q) => [q.reduce((a, p) => a + p[0], 0) / 4, q.reduce((a, p) => a + p[1], 0) / 4];
  const inQ = (q, [x, y], tol) => { let neg = false, pos = false; for (let i = 0; i < 4; i++) { const [x1, y1] = q[i], [x2, y2] = q[(i + 1) % 4], c = (x2 - x1) * (y - y1) - (y2 - y1) * (x - x1); if (c < 0) neg = true; else if (c > 0) pos = true; }
    if (!(neg && pos)) return true; return q.some(([qx, qy], i) => { const [bx, by] = q[(i + 1) % 4], L = Math.hypot(bx - qx, by - qy) || 1, t = Math.max(0, Math.min(1, ((x - qx) * (bx - qx) + (y - qy) * (by - qy)) / (L * L))); return Math.hypot(x - qx - t * (bx - qx), y - qy - t * (by - qy)) <= tol; }); };
  for (const v of ['left', 'front', 'right']) {
    await pwSetView(v, true); await new Promise(r => setTimeout(r, 60));
    const img = document.getElementById('pwPlate');
    await new Promise(r => { if (img.complete && img.naturalWidth) return r(); img.addEventListener('load', r, { once: true }); img.addEventListener('error', r, { once: true }); setTimeout(r, 4000); });
    if (img.naturalWidth !== 1376 || img.naturalHeight !== 768 || !img.getAttribute('src').endsWith('hw_pitwall_' + v + '.webp')) out.push(v + ': the plate did not load');
    const P = PW_PLATES[v], [x0, y0, x1, y1] = P.bbox, ir = img.getBoundingClientRect();
    if (!(x0 >= 0 && y0 >= 0 && x1 <= 1376 && y1 <= 768)) out.push(v + ': the unit is not on the plate');
    // the picture itself: the unit really fills bbox (its opaque pixels), and every control's middle is on the unit, not on the clear background
    if (img.naturalWidth) { const cv = document.createElement('canvas'); cv.width = 1376; cv.height = 768; const g = cv.getContext('2d'); g.drawImage(img, 0, 0);
      const A = g.getImageData(0, 0, 1376, 768).data, al = (x, y) => A[(Math.round(y) * 1376 + Math.round(x)) * 4 + 3];
      let bx0 = 1376, by0 = 768, bx1 = 0, by1 = 0; for (let y = 0; y < 768; y += 1) for (let x = 0; x < 1376; x += 1) if (A[(y * 1376 + x) * 4 + 3] > 24) { if (x < bx0) bx0 = x; if (x > bx1) bx1 = x; if (y < by0) by0 = y; if (y > by1) by1 = y; }
      if (Math.abs(bx0 - x0) > 3 || Math.abs(by0 - y0) > 3 || Math.abs(bx1 + 1 - x1) > 3 || Math.abs(by1 + 1 - y1) > 3) out.push(`${v}: the unit on the picture (${bx0}, ${by0}, ${bx1 + 1}, ${by1 + 1}) is not where bbox says`);
      for (const k of Object.keys(PW_LOCAL)) { const [cx, cy] = cen(P[k]); if (al(cx, cy) < 200) out.push(`${v}: the ${k} socket's middle is not on the unit`); } }
    for (const k of Object.keys(PW_LOCAL)) {
      P[k].forEach(([x, y]) => { if (x < x0 || x > x1 || y < y0 || y > y1) out.push(`${v}: ${k} socket is off the unit`); });
      const q = pwQuadOf(PW_SOCK[k]); if (!q) { out.push(`${v}: ${k} is not on the plate`); continue; }
      q.forEach(([x, y]) => { if (x < ir.left - 1 || x > ir.right + 1 || y < ir.top - 1 || y > ir.bottom + 1) out.push(`${v}: ${k} is off the picture`); });
      const [cx, cy] = cen(q), [px, py] = cen(P[k].map(([x, y]) => [ir.left + x * ir.width / 1376, ir.top + y * ir.height / 768]));
      if (Math.hypot(cx - px, cy - py) > 2) out.push(`${v}: ${k} is not where its socket is (${Math.round(cx - px)}, ${Math.round(cy - py)} px)`);
    }
    [['target', 'display'], ['level', 'level'], ['vu', 'vu'], ['fader', 'fader'], ['toggle', 'toggle']].forEach(([a, k]) => { if (!inQ(P[k], P.a[a], 25)) out.push(`${v}: the 3D model's ${a} is not on the ${k} socket`); });
  }
  await pwSetView('front', true); return out;
}"""

PW_INSIDE_PROBE = r"""() => {   // The Pit Wall's look inside: the part labels sit clear of each other, the bar and the hint
  const vis = (e) => { const r = e.getBoundingClientRect(); return r.width > 0 && getComputedStyle(e).display !== 'none'; };
  const h = document.getElementById('pwInsideHost'); if (!h) return ['the look-inside view did not open'];
  const st = window.pitEngine && window.pitEngine.state(); if (!st || !st.open) return ['the engine view did not open'];
  const ls = [...h.querySelectorAll('.pe-labels span')].filter(vis), bar = [...h.querySelectorAll('.pe-bar > *, .pe-hint')].filter(vis);
  const R = (e) => e.getBoundingClientRect(), hit = (a, b) => a.left < b.right - 0.5 && b.left < a.right - 0.5 && a.top < b.bottom - 0.5 && b.top < a.bottom - 0.5, hr = R(h);
  const bad = [];
  if (!st.real) bad.push(`${st.engine}: not built from its real 3D parts (packaging/models3d)`);
  if (st.exploded && ls.length < Math.min(6, st.labels.length)) bad.push(`${st.engine}: only ${ls.length} of ${st.labels.length} part names shown`);
  ls.forEach((l, i) => { const r = R(l);
    if (r.left < hr.left || r.right > hr.right || r.top < hr.top || r.bottom > hr.bottom) bad.push(`"${l.textContent}" is outside the view`);
    ls.slice(i + 1).forEach(m => { if (hit(r, R(m))) bad.push(`"${l.textContent}" overlaps "${m.textContent}"`); });
    bar.forEach(b => { if (hit(r, R(b))) bad.push(`"${l.textContent}" overlaps the bar (${b.textContent.trim().slice(0, 20)})`); }); });
  for (let i = 0; i < bar.length; i++) for (let j = i + 1; j < bar.length; j++) if (hit(R(bar[i]), R(bar[j]))) bad.push(`bar: "${bar[i].textContent.trim().slice(0, 20)}" overlaps "${bar[j].textContent.trim().slice(0, 20)}"`);
  return bad;
}"""

SNAP = r"""() => [...document.querySelectorAll('.main .knob-lbl, .main .knob-val, .main .knob-wrap, #plate .ptog, #plate .pslot, #pwStage .pws')]
  .map(e => { const r = e.getBoundingClientRect(); return Math.round(r.left) + ',' + Math.round(r.top) + ',' + Math.round(r.width); }).join(';')"""

MODELS3D = os.path.join(ROOT, 'packaging', 'models3d')
async def serve_models3d(route):
    f = os.path.join(MODELS3D, os.path.basename(route.request.url.split('?')[0]))
    if os.path.isfile(f): await route.fulfill(path=f, content_type='model/gltf-binary')
    else: await route.fulfill(status=404, body='')

async def engine_ready(pg, most=30000):
    t = 0
    while t < most and await pg.evaluate("!window.pitEngine || window.pitEngine.state().loading"): await pg.wait_for_timeout(250); t += 250

async def settle(pg, most=6000):
    """Wait until nothing on the face moves any more (layout and label placement done), at most `most` ms.
    A real overlap is still there after that, so this only stops measuring a face that is still being laid out."""
    last, t = None, 0
    while t < most:
        now = await pg.evaluate(SNAP)
        if now == last: return
        last = now; await pg.wait_for_timeout(300); t += 300

async def main():
    os.makedirs(OUT, exist_ok=True)
    srv = subprocess.Popen([sys.executable, "-m", "http.server", "8765"], cwd=UI, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL); time.sleep(1)
    fails = 0
    try:
        async with async_playwright() as p:
            b = await p.chromium.launch()
            for mod in MODULES:
                for (w, h) in SIZES:
                    pg = await b.new_page(viewport={'width': w, 'height': h}); await pg.add_init_script(MOCK)
                    await pg.route("**/models3d/*.glb", serve_models3d)      # the optional "3D models" install (The Pit Wall's real engine parts)
                    await pg.goto("http://localhost:8765/index.html?module=" + mod.replace(' ', '%20') + "&skins=1"); await pg.wait_for_timeout(1200)
                    await pg.evaluate("__push('paramState', {ui:{}, values:{}})"); await pg.wait_for_timeout(1500)
                    await pg.evaluate("document.querySelectorAll('.modal.open').forEach(m => m.classList.remove('open')); if (typeof closeCrate === 'function') closeCrate()"); await pg.wait_for_timeout(400)
                    await settle(pg)
                    bad = sorted(set(await pg.evaluate(PROBE)))
                    if bad:
                        fails += 1; await pg.screenshot(path=os.path.join(OUT, f"{mod.replace(' ', '_')}_{w}.png"))
                        print(f"FAIL {mod} {w}x{h}:"); [print("   ", x) for x in bad[:12]]
                    # Simple view (F2): the non-essential controls are dimmed and their labels hidden - check the face that is left
                    await pg.evaluate("setViewLevel('simple', true)"); await pg.wait_for_timeout(700)
                    bad4 = sorted(set(await pg.evaluate(PROBE)))
                    if bad4:
                        fails += 1; await pg.screenshot(path=os.path.join(OUT, f"{mod.replace(' ', '_')}_simple_{w}.png"))
                        print(f"FAIL {mod} simple {w}x{h}:"); [print("   ", x) for x in bad4[:12]]
                    if (w, h) == SIZES[0]: await pg.screenshot(path=os.path.join(OUT, f"simple_{mod.replace(' ', '_')}.png"))
                    await pg.evaluate("setViewLevel('pro', true)"); await pg.wait_for_timeout(500)
                    if mod == "The Pit Wall":     # Expert slides open the rest of the face: check it open too, with a full session table and bars
                        await pg.evaluate(PIT_TELE); await pg.wait_for_timeout(900)
                        bad3 = sorted(set(await pg.evaluate(PROBE)))
                        if bad3:
                            fails += 1; await pg.screenshot(path=os.path.join(OUT, f"{mod.replace(' ', '_')}_expert_{w}.png"))
                            print(f"FAIL {mod} expert {w}x{h}:"); [print("   ", x) for x in bad3[:12]]
                        if (w, h) == SIZES[0]: await pg.screenshot(path=os.path.join(OUT, f"expert_{mod.replace(' ', '_')}.png"))
                        # its photo plates: every side, Simple and Expert (the face above was the straight-on plate)
                        if not await pg.evaluate("document.documentElement.classList.contains('pw-photo')"):
                            fails += 1; print(f"FAIL {mod} {w}x{h}: does not open on its photo plates")
                        for side in ['left', 'right', 'front']:
                            for lvl in ['simple', 'pro']:
                                await pg.evaluate(f"setViewLevel('{lvl}', true); pwSetView('{side}', true)"); await pg.wait_for_timeout(500); await settle(pg)
                                bad6 = sorted(set(await pg.evaluate(PROBE)))
                                if bad6:
                                    fails += 1; await pg.screenshot(path=os.path.join(OUT, f"Pit_Wall_{side}_{lvl}_{w}.png"))
                                    print(f"FAIL {mod} photo {side} {lvl} {w}x{h}:"); [print("   ", x) for x in bad6[:12]]
                                if (w, h) == SIZES[0]: await pg.screenshot(path=os.path.join(OUT, f"photo_{side}_{lvl}_Pit_Wall.png"))
                        bad7 = await pg.evaluate(PW_PLATES_PROBE)
                        if bad7:
                            fails += 1; print(f"FAIL {mod} photo plates {w}x{h}:"); [print("   ", x) for x in bad7[:12]]
                        await pg.evaluate("setViewLevel('pro', true)"); await pg.wait_for_timeout(300)
                        # look inside (E): each of the four engines, from its real parts, blown apart, every part name clear
                        await pg.keyboard.press('e'); await pg.wait_for_timeout(600); await engine_ready(pg); await pg.wait_for_timeout(2600)
                        for eng in ['v8', 'rotary', 'electric', 'drag']:
                            await pg.evaluate(f"pwSetEngine('{eng}', true)"); await pg.wait_for_timeout(300); await engine_ready(pg); await pg.wait_for_timeout(1800)
                            bad8 = sorted(set(await pg.evaluate(PW_INSIDE_PROBE)))
                            if bad8:
                                fails += 1; await pg.screenshot(path=os.path.join(OUT, f"Pit_Wall_inside_{eng}_{w}.png"))
                                print(f"FAIL {mod} look inside {eng} {w}x{h}:"); [print("   ", x) for x in bad8[:12]]
                            if (w, h) == SIZES[0]: await pg.screenshot(path=os.path.join(OUT, f"inside_{eng}_Pit_Wall.png"))
                        await pg.keyboard.press('Escape'); await pg.wait_for_timeout(300)
                        if await pg.evaluate("!!document.getElementById('pwInsideHost')"):
                            fails += 1; print(f"FAIL {mod} {w}x{h}: Esc did not close the look-inside view")
                    hw = await pg.evaluate("!!(typeof plateFor === 'function' && plateFor() && plateFor().hw)")
                    iso = await pg.evaluate("!!(typeof plateFor === 'function' && plateFor() && plateFor().iso && typeof cinematic === 'function')")
                    if iso and (w, h) == SIZES[1]:   # the face laid out while the power-up glide still scales it (slow load / late session state) must still settle clean
                        await pg.evaluate("(() => { const pl = document.getElementById('plate'); cinematic(pl); setTimeout(layoutPlate, 100); })()")
                        await pg.wait_for_timeout(3200); await settle(pg)
                        bad5 = sorted(set(await pg.evaluate(PROBE)))
                        if bad5:
                            fails += 1; await pg.screenshot(path=os.path.join(OUT, f"{mod.replace(' ', '_')}_glide_{w}.png"))
                            print(f"FAIL {mod} laid out mid-glide {w}x{h}:"); [print("   ", x) for x in bad5[:12]]
                    if (w, h) == SIZES[0]: await pg.screenshot(path=os.path.join(OUT, f"face_{mod.replace(' ', '_')}.png"))
                    if mod == "The Matrix" or hw:      # the explode has labels too
                        await pg.keyboard.press('e'); await pg.wait_for_timeout(1200)
                        if (w, h) == SIZES[0]: await pg.screenshot(path=os.path.join(OUT, f"explode_{mod.replace(' ', '_')}.png"))
                        bad2 = sorted(set(await pg.evaluate(XPROBE)))
                        if bad2:
                            fails += 1; await pg.screenshot(path=os.path.join(OUT, f"{mod.replace(' ', '_')}_explode_{w}.png"))
                            print(f"FAIL {mod} exploded {w}x{h}:"); [print("   ", x) for x in bad2[:12]]
                    await pg.close()
            await b.close()
    finally:
        srv.terminate()
    print("Text overlap:", "OK" if not fails else f"{fails} face/size combinations need fixing")
    sys.exit(1 if fails else 0)

asyncio.run(main())
