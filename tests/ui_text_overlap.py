#!/usr/bin/env python3
"""Text overlap check for every plugin face (run before every report; part of the UI test routine).

Opens each of the 15 modules in a headless browser at three window sizes (Pro and Simple view) and fails if any label or readout on the face
(faceplate sockets, The Matrix's hardware, the wings) overlaps a knob, jack, switch, screen, meter, another label, or sits
outside the printed panel section it belongs to.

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
  const R = (e) => e.getBoundingClientRect(), hit = (a, b) => a.left < b.right - 0.5 && b.left < a.right - 0.5 && a.top < b.bottom - 0.5 && b.top < a.bottom - 0.5;
  const shape = (el) => { const r = R(el), cx = (r.left + r.right) / 2, cy = (r.top + r.bottom) / 2;   // round parts are circles, at their real size
    if (el.matches('.knob-wrap, .ph-knob, .ph-jack, .ph-hole, canvas.ph-vu, #plate [data-win].float')) return { cx, cy, rad: Math.min(el.offsetWidth || r.width, el.offsetHeight || r.height) / 2 }; return r; };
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

SNAP = r"""() => [...document.querySelectorAll('.main .knob-lbl, .main .knob-val, .main .knob-wrap, #plate .ptog, #plate .pslot')]
  .map(e => { const r = e.getBoundingClientRect(); return Math.round(r.left) + ',' + Math.round(r.top) + ',' + Math.round(r.width); }).join(';')"""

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
