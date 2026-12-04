#!/usr/bin/env python3
"""Each unit's real 3D model view works (part of the UI test routine).

- Ctrl+Alt+4 / the ◆ MODEL button / View > 3D model open it; the model loads and is drawn (canvas not empty)
- drag turns it, the wheel zooms, double-click resets, ← → turn it, Esc closes it and the faceplate is back
- no model installed (404): it closes and says how to install them

    python tests/ui_unit3d_live.py [--shots]        # from the repo root; exits 1 on any failure
    UNIT3D_DIR=<folder of the real .glb files> python tests/ui_unit3d_live.py --shots   # with the real models
Without UNIT3D_DIR a small test model (a box with a knob) stands in.
"""
import asyncio, io, json, os, struct, subprocess, sys, time
from PIL import Image
from playwright.async_api import async_playwright

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
UI = os.path.join(ROOT, 'UI')
SHOTS = os.path.join(ROOT, "tests", "out") if "--shots" in sys.argv else None
REAL = os.environ.get("UNIT3D_DIR")
MODS = ["The Stage", "The Crate", "Innerspace", "The Pit Wall"]
MOCK = """window.__ls={};window.__sent=[];window.__JUCE__={backend:{addEventListener(n,f){(window.__ls[n]=window.__ls[n]||[]).push(f)},emitEvent(n,d){window.__sent.push([n,d])},removeEventListener(){}},initialisationData:{}};
window.__push=(n,d)=>(window.__ls[n]||[]).forEach(f=>{try{f(d)}catch(e){}});"""

def test_glb():
    """A box with a cylinder-ish knob on top, as a plain glTF binary (positions + indices, one grey material)."""
    P, I = [], []
    def box(x0, y0, z0, x1, y1, z1):
        b = len(P) // 3
        for x in (x0, x1):
            for y in (y0, y1):
                for z in (z0, z1): P.extend((x, y, z))
        for a, c, d, e in ((0, 1, 3, 2), (4, 6, 7, 5), (0, 4, 5, 1), (2, 3, 7, 6), (0, 2, 6, 4), (1, 5, 7, 3)):
            I.extend((b + a, b + c, b + d, b + a, b + d, b + e))
    box(-0.24, 0, -0.15, 0.24, 0.16, 0.15); box(-0.03, 0.16, -0.03, 0.03, 0.2, 0.03)
    pos = struct.pack('<%df' % len(P), *P); idx = struct.pack('<%dH' % len(I), *I)
    xs, ys, zs = P[0::3], P[1::3], P[2::3]
    gl = {"asset": {"version": "2.0"}, "scene": 0, "scenes": [{"nodes": [0]}], "nodes": [{"mesh": 0}],
          "meshes": [{"primitives": [{"attributes": {"POSITION": 0}, "indices": 1, "material": 0}]}],
          "materials": [{"pbrMetallicRoughness": {"baseColorFactor": [0.6, 0.45, 0.3, 1], "metallicFactor": 0.3, "roughnessFactor": 0.5}}],
          "buffers": [{"byteLength": len(pos) + len(idx)}],
          "bufferViews": [{"buffer": 0, "byteOffset": 0, "byteLength": len(pos), "target": 34962}, {"buffer": 0, "byteOffset": len(pos), "byteLength": len(idx), "target": 34963}],
          "accessors": [{"bufferView": 0, "componentType": 5126, "count": len(P) // 3, "type": "VEC3", "min": [min(xs), min(ys), min(zs)], "max": [max(xs), max(ys), max(zs)]},
                        {"bufferView": 1, "componentType": 5123, "count": len(I), "type": "SCALAR"}]}
    j = json.dumps(gl).encode(); j += b' ' * (-len(j) % 4); bin_ = pos + idx; bin_ += b'\0' * (-len(bin_) % 4)
    return struct.pack('<III', 0x46546C67, 2, 12 + 8 + len(j) + 8 + len(bin_)) + struct.pack('<II', len(j), 0x4E4F534A) + j + struct.pack('<II', len(bin_), 0x004E4942) + bin_

async def main():
    if SHOTS: os.makedirs(SHOTS, exist_ok=True)
    glb = test_glb()
    srv = subprocess.Popen([sys.executable, "-m", "http.server", "8769"], cwd=UI, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL); time.sleep(1)
    fails = []
    try:
        async with async_playwright() as p:
            b = await p.chromium.launch(args=["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"])
            for mod in MODS + ["missing"]:
                pg = await b.new_page(viewport={'width': 1242, 'height': 736}); await pg.add_init_script(MOCK)
                async def serve(route, request):
                    name = request.url.rsplit('/', 1)[-1]
                    if mod == "missing": return await route.fulfill(status=404, body="not found")
                    if REAL and os.path.exists(os.path.join(REAL, name)): return await route.fulfill(status=200, body=open(os.path.join(REAL, name), 'rb').read(), content_type="model/gltf-binary")
                    await route.fulfill(status=200, body=glb, content_type="model/gltf-binary")
                await pg.route("**/unit3d/*.glb", serve)
                m = "The Stage" if mod == "missing" else mod
                await pg.goto("http://localhost:8769/index.html?module=" + m.replace(' ', '%20') + "&skins=1"); await pg.wait_for_timeout(1200)
                await pg.evaluate("__push('paramState', {ui:{}, values:{}})"); await pg.wait_for_timeout(1200)
                await pg.evaluate("document.querySelectorAll('.modal.open').forEach(m => m.classList.remove('open')); document.body.focus()")
                await pg.keyboard.press("Control+Alt+4"); await pg.wait_for_timeout(200)
                for _ in range(60):
                    st = await pg.evaluate("window.unit3d ? window.unit3d.state() : {}")
                    if st.get('loaded') or not st.get('open'): break
                    await pg.wait_for_timeout(250)
                if mod == "missing":
                    if await pg.evaluate("!!document.getElementById('unit3dHost')"): fails.append("missing model: the 3D view stayed open")
                    hint = await pg.evaluate("document.getElementById('vizBadge').textContent")
                    if "installer" not in hint: fails.append("missing model: no hint about installing the 3D models")
                    await pg.close(); continue
                if not st.get('loaded'): fails.append(f"{mod}: the 3D model did not load ({st})"); await pg.close(); continue
                await pg.evaluate("window.unit3d.setSpin(false); window.unit3d.reset()"); await pg.wait_for_timeout(300)
                png = await pg.locator('#unit3dHost canvas').screenshot()
                im = Image.open(io.BytesIO(png)).convert('L'); bg = im.getpixel((5, im.height - 5))
                drawn = sum(1 for v in im.resize((200, 120)).tobytes() if abs(v - bg) > 25)
                if drawn < 300: fails.append(f"{mod}: the model isn't drawn ({drawn} pixels)")
                if SHOTS: await pg.screenshot(path=os.path.join(SHOTS, f"unit3d_{mod.replace(' ', '_')}.png"))
                # the live knobs and switches on the model (units with a photo socket map)
                st = await pg.evaluate("window.unit3d.state()")
                if mod in ("The Stage", "Innerspace") and st.get('controls') != 15: fails.append(f"{mod}: {st.get('controls')} controls on the model, want 15 (9 knobs, 6 switches)")
                if mod == "The Crate" and st.get('controls'): fails.append("The Crate: has no socket map, so no controls on its model")
                if mod == "The Pit Wall":   # amber display (TARGET), fader (TRIM), LEVEL IT, SIMPLE / EXPERT lever, VU dial
                    if st.get('controls') != 5: fails.append(f"The Pit Wall: {st.get('controls')} controls on the model, want 5")
                    if await pg.evaluate("document.querySelectorAll('#unit3dHost .u3d-d').length") != 1: fails.append("The Pit Wall: no VU dial on the model")
                    await pg.evaluate("window.__sent.length = 0; document.querySelector('#unit3dHost .u3d-t[data-i=\"0\"]').click()"); await pg.wait_for_timeout(150)
                    if not await pg.evaluate("__sent.some(x => x[0] === 'setParam' && JSON.stringify(x[1]).includes('pw_learn'))"): fails.append("The Pit Wall: LEVEL IT on the model didn't start listening")
                    await pg.evaluate("document.querySelector('#unit3dHost .u3d-t[data-i=\"1\"]').click()"); await pg.wait_for_timeout(150)
                    if not await pg.evaluate("document.documentElement.classList.contains('pw-expert')"): fails.append("The Pit Wall: the SIMPLE / EXPERT lever on the model didn't open Expert")
                    await pg.evaluate("document.querySelector('#unit3dHost .u3d-t[data-i=\"1\"]').click()"); await pg.wait_for_timeout(100)
                    d0 = await pg.evaluate("document.querySelector('#unit3dHost .u3d-d').innerHTML")
                    for _ in range(12): await pg.evaluate("__push('pitWallState', {in: -14, out: -18, gain: -4, locked: false})"); await pg.wait_for_timeout(60)
                    if await pg.evaluate("document.querySelector('#unit3dHost .u3d-d').innerHTML") == d0: fails.append("The Pit Wall: the VU needle on the model didn't move with the level")
                if REAL and mod in ("The Stage", "Innerspace"):
                    if st.get('shown', 0) < 12: fails.append(f"{mod}: only {st.get('shown')} of 15 controls show from the front")
                    k = await pg.evaluate("""(() => { const e = [...document.querySelectorAll('#unit3dHost .u3d-k')].find(x => x.style.display !== 'none'); if (!e) return null;
                        const r = e.getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2, +e.dataset.i]; })()""")
                    if not k: fails.append(f"{mod}: no knob to turn on the model")
                    else:
                        az = (await pg.evaluate("window.unit3d.state()"))['az']
                        await pg.evaluate("window.__sent.length = 0")
                        await pg.mouse.move(k[0], k[1]); await pg.mouse.down(); await pg.mouse.move(k[0], k[1] - 60, steps=6); await pg.mouse.up(); await pg.wait_for_timeout(100)
                        sent = await pg.evaluate("__sent.filter(x => x[0] === 'setParam').length")
                        if not sent: fails.append(f"{mod}: turning a knob on the model didn't change the setting")
                        if abs((await pg.evaluate("window.unit3d.state()"))['az'] - az) > 0.01: fails.append(f"{mod}: turning a knob also turned the model")
                    tg = await pg.evaluate("""(() => { const e = [...document.querySelectorAll('#unit3dHost .u3d-t')].find(x => x.style.display !== 'none'); if (!e) return null;
                        const r = e.getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2, +e.dataset.i, e.classList.contains('on')]; })()""")
                    if tg:
                        await pg.mouse.click(tg[0], tg[1]); await pg.wait_for_timeout(700)
                        now = await pg.evaluate(f"document.querySelector('#unit3dHost .u3d-t[data-i=\"{tg[2]}\"]').classList.contains('on')")
                        if now == tg[3]: fails.append(f"{mod}: clicking a switch on the model didn't flip it")
                        await pg.mouse.click(tg[0], tg[1]); await pg.wait_for_timeout(400)
                    else: fails.append(f"{mod}: no switch to click on the model")
                    await pg.keyboard.press("c"); await pg.wait_for_timeout(150)
                    if (await pg.evaluate("window.unit3d.state()"))['shown'] != 0: fails.append(f"{mod}: C didn't hide the controls")
                    await pg.keyboard.press("c"); await pg.wait_for_timeout(150)
                    if (await pg.evaluate("window.unit3d.state()"))['shown'] < 12: fails.append(f"{mod}: C didn't bring the controls back")
                    if SHOTS: await pg.screenshot(path=os.path.join(SHOTS, f"unit3d_{mod.replace(' ', '_')}_controls.png"))
                    await pg.evaluate("window.unit3d.turn(180)"); await pg.wait_for_timeout(600)
                    if (await pg.evaluate("window.unit3d.state()"))['shown'] > 2: fails.append(f"{mod}: controls still show from behind")
                    await pg.evaluate("window.unit3d.reset()"); await pg.wait_for_timeout(300)
                a0 = (await pg.evaluate("window.unit3d.state()"))['az']
                box = await pg.evaluate("(() => { const r = document.querySelector('#unit3dHost canvas').getBoundingClientRect(); return [r.x + 60, r.y + r.height - 60]; })()")   # an empty corner, not a knob
                await pg.mouse.move(*box); await pg.mouse.down(); await pg.mouse.move(box[0] + 150, box[1] + 40, steps=8); await pg.mouse.up(); await pg.wait_for_timeout(100)
                s1 = await pg.evaluate("window.unit3d.state()")
                if abs(s1['az'] - a0) < 20: fails.append(f"{mod}: dragging didn't turn it ({a0} -> {s1['az']})")
                await pg.mouse.wheel(0, -300); await pg.wait_for_timeout(100)
                if (await pg.evaluate("window.unit3d.state()"))['zoom'] <= 1.0: fails.append(f"{mod}: the wheel didn't zoom")
                await pg.mouse.dblclick(*box); await pg.wait_for_timeout(100)
                s2 = await pg.evaluate("window.unit3d.state()")
                if abs(s2['az'] - a0) > 0.01 or abs(s2['zoom'] - 1) > 1e-6: fails.append(f"{mod}: double-click didn't reset ({s2})")
                b4 = (await pg.evaluate("window.unit3d.state()"))['az']
                await pg.keyboard.press("ArrowLeft"); await pg.wait_for_timeout(50)
                if abs((await pg.evaluate("window.unit3d.state()"))['az'] - b4 - 30) > 0.01: fails.append(f"{mod}: ← didn't turn it")
                await pg.keyboard.press("Escape"); await pg.wait_for_timeout(150)
                if await pg.evaluate("!!document.getElementById('unit3dHost') || window.unit3d.state().open"): fails.append(f"{mod}: Esc didn't close it")
                await pg.evaluate("ACTIONS.find(a => a[0] === 'unit3d')[3]()"); await pg.wait_for_timeout(300)   # what the search (Ctrl+P) runs
                if not await pg.evaluate("!!document.getElementById('unit3dHost')"): fails.append(f"{mod}: the search entry didn't open it")
                if await pg.evaluate("!!document.getElementById('unit3dHost')"): await pg.click("#unit3dHost .u3d-bar button:last-child"); await pg.wait_for_timeout(150)
                if await pg.evaluate("!!document.getElementById('unit3dHost')"): fails.append(f"{mod}: ✕ didn't close it")
                if mod == "The Stage":
                    await pg.evaluate("document.getElementById('viewSel').value = '3d'; document.getElementById('viewSel').dispatchEvent(new Event('change'))"); await pg.wait_for_timeout(300)
                    if not await pg.evaluate("!!document.getElementById('unit3dHost')"): fails.append("View > 3D model didn't open it")
                    await pg.evaluate("document.getElementById('viewSel').value = 'front'; document.getElementById('viewSel').dispatchEvent(new Event('change'))"); await pg.wait_for_timeout(1200)
                    if await pg.evaluate("!!document.getElementById('unit3dHost') || isoView !== 'front'"): fails.append("View > Straight on didn't bring the faceplate back")
                await pg.close()
            await b.close()
    finally:
        srv.kill()
    if fails:
        print("FAIL:\n  " + "\n  ".join(fails)); sys.exit(1)
    print("OK: 3D model view opens, draws, turns, zooms, resets and closes" + (" (real models)" if REAL else ""))

if __name__ == "__main__":
    asyncio.run(main())
