#!/usr/bin/env python3
"""Worlds round the 3D space and the cartoon cast as the track creatures (part of the UI test routine).

- The Bunker, every-panel view (Ctrl+Alt+B): the ◀ FACEPLATE button shows and takes you back to the faceplate
- the tracks are the cartoon cast by default (this track = Umi); Alt+Shift+K = engine parts (one part per kind of track), classic, back
- Ctrl+Alt+Y / the look menu change what the 3D space shows (the bug: it only changed the hidden globe)
- a world: the film plays round the stage (a stand-in film here: the test browser has no H.264), the still picture when the film
  won't play, and a hint about the installer when the world isn't installed
- the cast and the world are saved with the session

    python tests/ui_worlds_cast.py [--shots]        # from the repo root; exits 1 on any failure
"""
import asyncio, io, os, subprocess, sys, time
from PIL import Image
from playwright.async_api import async_playwright

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
UI = os.path.join(ROOT, 'UI')
MODELS = os.path.join(ROOT, 'packaging', 'models3d')
WORLDS = os.path.join(ROOT, 'packaging', 'worlds')
SHOTS = os.path.join(ROOT, "tests", "out") if "--shots" in sys.argv else None
MOCK = """window.__ls={};window.__sent=[];window.__JUCE__={backend:{addEventListener(n,f){(window.__ls[n]=window.__ls[n]||[]).push(f)},emitEvent(n,d){window.__sent.push([n,d])},removeEventListener(){}},initialisationData:{}};
window.__push=(n,d)=>(window.__ls[n]||[]).forEach(f=>{try{f(d)}catch(e){}});"""
RACK = """{selfSlot: 0, instances: [
  {self: true, slot: 0, name: 'Beat', module: 'The Bunker', az: 0, el: 0, dist: 2, tone: 120, lufs: -14},
  {slot: 1, name: 'Lead vocal', module: 'The Stage', az: -35, el: 10, dist: 2.5, tone: 1500, lufs: -16},
  {slot: 2, name: 'Keys', module: 'Innerspace', az: 40, el: 0, dist: 3, tone: 800, lufs: -20},
  {slot: 3, name: 'Hats', module: 'The Aether', az: 70, el: 25, dist: 4, tone: 7000, lufs: -24}]}"""

def stand_in_film(path):
    """A 2 s VP9 film the test browser can play (the real worlds are H.264, which only the real WebView2 / WebKit play)."""
    if not os.path.exists(path):
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "lavfi", "-i", "testsrc2=s=640x352:r=12:d=2", "-c:v", "libvpx-vp9", "-b:v", "300k", path], check=True)
    return open(path, 'rb').read()

def drawn(png, region=None):
    im = Image.open(io.BytesIO(png)).convert('RGB')
    if region: im = im.crop(region)
    return im

async def main():
    if SHOTS: os.makedirs(SHOTS, exist_ok=True)
    film = stand_in_film(os.path.join("/tmp", "worlds_stand_in.webm"))
    srv = subprocess.Popen([sys.executable, "-m", "http.server", "8771"], cwd=UI, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL); time.sleep(1)
    fails = []
    try:
        async with async_playwright() as p:
            b = await p.chromium.launch(args=["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--autoplay-policy=no-user-gesture-required"])
            pg = await b.new_page(viewport={'width': 1242, 'height': 736}); await pg.add_init_script(MOCK)
            pg.on('pageerror', lambda e: fails.append(f'page error: {e}'))
            mode = {'film': 'stand-in'}          # stand-in | none (film fails -> still) | missing (nothing installed)
            async def models(route, request):
                f = os.path.join(MODELS, request.url.rsplit('/', 1)[-1])
                if os.path.exists(f): return await route.fulfill(status=200, body=open(f, 'rb').read(), content_type="model/gltf-binary")
                await route.fulfill(status=404, body="")
            async def worlds(route, request):
                name = request.url.rsplit('/', 1)[-1]
                if mode['film'] == 'missing': return await route.fulfill(status=404, body="")
                if name.endswith('.mp4'):
                    if mode['film'] == 'none': return await route.fulfill(status=404, body="")
                    return await route.fulfill(status=200, body=film, content_type="video/webm")
                f = os.path.join(WORLDS, name)
                if os.path.exists(f): return await route.fulfill(status=200, body=open(f, 'rb').read(), content_type="image/webp")
                await route.fulfill(status=404, body="")
            await pg.route("**/models3d/*.glb", models); await pg.route("**/worlds/*", worlds)
            await pg.goto("http://localhost:8771/index.html?module=The%20Bunker&skins=1"); await pg.wait_for_timeout(1200)
            await pg.evaluate("__push('paramState', {ui:{}, values:{}})"); await pg.wait_for_timeout(800)
            await pg.evaluate("__push('rack', " + RACK + ")"); await pg.wait_for_timeout(300)
            await pg.evaluate("document.querySelectorAll('.modal.open').forEach(m => m.classList.remove('open')); document.body.focus()")
            if not await pg.evaluate("document.documentElement.classList.contains('plate-on')"): fails.append("The Bunker didn't open on its faceplate")

            # every-panel view: ◀ FACEPLATE shows
            await pg.keyboard.press("Control+Alt+b"); await pg.wait_for_timeout(600)
            if await pg.evaluate("document.documentElement.classList.contains('plate-on')"): fails.append("Ctrl+Alt+B didn't open the every-panel view")
            if not await pg.evaluate("getComputedStyle(document.getElementById('backToPlate')).display !== 'none'"): fails.append("no ◀ FACEPLATE button in the every-panel view")

            # the cast (default on)
            for _ in range(80):
                cs = await pg.evaluate("gl3d.castState()")
                if len(cs['shown']) >= 4: break
                await pg.wait_for_timeout(250)
            if not cs['on']: fails.append("the cartoon cast isn't on by default")
            if sorted(cs['shown']) != sorted(['umi', 'ume', 'baby_capybara', 'mimith']): fails.append(f"the tracks aren't the cast in order (this track = Umi): {cs}")
            await pg.wait_for_timeout(400)
            look0 = await pg.locator('#glCanvas').screenshot()
            if SHOTS: await pg.screenshot(path=os.path.join(SHOTS, "worlds_cast_deep_ocean.png"))

            # Ctrl+Alt+Y changes what the 3D space shows (it used to only change the hidden globe)
            await pg.keyboard.press("Control+Alt+y"); await pg.wait_for_timeout(500)
            if await pg.evaluate("gl3d.globeStyle") != 'wire': fails.append("Ctrl+Alt+Y didn't go to the next look")
            look1 = await pg.locator('#glCanvas').screenshot()
            a, c = drawn(look0).resize((160, 100)), drawn(look1).resize((160, 100))
            diff = sum(abs(x - y) for x, y in zip(a.tobytes(), c.tobytes())) / (160 * 100 * 3)
            if diff < 2.0: fails.append(f"Ctrl+Alt+Y: the 3D space looks the same ({diff:.2f})")

            # a world with its film
            await pg.evaluate("(() => { const s = document.getElementById('sceneSel'); s.value = 'forest'; s.dispatchEvent(new Event('change')); })()"); await pg.wait_for_timeout(300)
            for _ in range(60):
                ws = await pg.evaluate("gl3d.worldState()")
                if ws['loaded']: break
                await pg.wait_for_timeout(250)
            if not (ws['shown'] and ws['loaded'] and ws['video']): fails.append(f"Forest canopy: the film isn't round the stage ({ws})")
            await pg.wait_for_timeout(700)
            if not (await pg.evaluate("gl3d.worldState()"))['playing']: fails.append("Forest canopy: the film isn't playing")
            shot = drawn(await pg.locator('#glCanvas').screenshot())
            top = shot.crop((0, 0, shot.width, shot.height // 4)).resize((1, 1), Image.BOX).getpixel((0, 0))
            if sum(top) < 60: fails.append(f"Forest canopy: the sky behind the stage is still black {top}")
            if SHOTS: await pg.screenshot(path=os.path.join(SHOTS, "worlds_forest_film.png"))
            if not await pg.evaluate("__sent.some(x => x[0] === 'setUiProp' && x[1].key === 'globeStyle' && x[1].value === 'forest')"): fails.append("the world isn't saved with the session")

            # the still picture when the film won't play
            mode['film'] = 'none'
            await pg.evaluate("(() => { const s = document.getElementById('sceneSel'); s.value = 'sunset'; s.dispatchEvent(new Event('change')); })()"); await pg.wait_for_timeout(300)
            for _ in range(60):
                ws = await pg.evaluate("gl3d.worldState()")
                if ws['loaded']: break
                await pg.wait_for_timeout(250)
            if not (ws['loaded'] and not ws['video']): fails.append(f"Sunset meadow: no still picture when the film won't play ({ws})")
            await pg.wait_for_timeout(400)
            if SHOTS: await pg.screenshot(path=os.path.join(SHOTS, "worlds_sunset_still.png"))

            # not installed: a hint about the installer
            mode['film'] = 'missing'
            await pg.evaluate("(() => { const s = document.getElementById('sceneSel'); s.value = 'campfire'; s.dispatchEvent(new Event('change')); })()"); await pg.wait_for_timeout(100)
            hint = ''
            for _ in range(40):
                hint = await pg.evaluate("document.getElementById('vizBadge').textContent")
                if 'Worlds' in hint: break
                await pg.wait_for_timeout(100)
            if 'Worlds' not in hint: fails.append(f"world not installed: no hint about the installer ({hint!r})")

            # classic creatures and back (Alt+Shift+K), saved
            mode['film'] = 'stand-in'
            await pg.evaluate("(() => { const s = document.getElementById('sceneSel'); s.value = 'river'; s.dispatchEvent(new Event('change')); })()"); await pg.wait_for_timeout(1500)
            await pg.keyboard.press("Alt+Shift+k"); await pg.wait_for_timeout(300)
            for _ in range(80):
                es = await pg.evaluate("gl3d.castState()")
                if len(es['engine']) >= 4: break
                await pg.wait_for_timeout(250)
            want = sorted(['pw_v8_block', 'pw_v8_turbo', 'pw_v8_plenum', 'pw_drag_blower'])     # Beat = block, Lead vocal = turbo, Keys = plenum, Hats = blower
            if es['theme'] != 'engine' or sorted(es['engine']) != want: fails.append(f"Alt+Shift+K: engine parts theme, one part per kind of track ({es})")
            if not await pg.evaluate("__sent.some(x => x[0] === 'setUiProp' && x[1].key === 'creatureTheme' && x[1].value === 'engine')"): fails.append("the creature theme isn't saved with the session")
            await pg.wait_for_timeout(600)
            if SHOTS: await pg.screenshot(path=os.path.join(SHOTS, "worlds_river_engine.png"))
            await pg.keyboard.press("Alt+Shift+k"); await pg.wait_for_timeout(500)
            es = await pg.evaluate("gl3d.castState()")
            if es['shown'] or es['engine'] or es['theme'] != 'classic': fails.append(f"Alt+Shift+K didn't go on to the classic creatures ({es})")
            if SHOTS: await pg.screenshot(path=os.path.join(SHOTS, "worlds_river_classic.png"))
            await pg.keyboard.press("Alt+Shift+k"); await pg.wait_for_timeout(800)
            if len((await pg.evaluate("gl3d.castState()"))['shown']) < 4: fails.append("Alt+Shift+K didn't bring the cast back")
            if SHOTS: await pg.screenshot(path=os.path.join(SHOTS, "worlds_river_cast.png"))

            # ◀ FACEPLATE
            await pg.click('#backToPlate'); await pg.wait_for_timeout(600)
            if not await pg.evaluate("document.documentElement.classList.contains('plate-on')"): fails.append("◀ FACEPLATE didn't go back to the faceplate")
            if await pg.evaluate("getComputedStyle(document.getElementById('backToPlate')).display !== 'none'"): fails.append("◀ FACEPLATE still shows on the faceplate")

            # restored from a saved session: classic + world
            pg2 = await b.new_page(viewport={'width': 1242, 'height': 736}); await pg2.add_init_script(MOCK)
            await pg2.route("**/models3d/*.glb", models); await pg2.route("**/worlds/*", worlds)
            await pg2.goto("http://localhost:8771/index.html?module=The%20Bunker&skins=1"); await pg2.wait_for_timeout(1200)
            await pg2.evaluate("__push('paramState', {ui:{creatureTheme: 'engine', globeStyle: 'berries'}, values:{}})"); await pg2.wait_for_timeout(800)
            st = await pg2.evaluate("[gl3d.creatureTheme, gl3d.globeStyle, document.getElementById('castSel').value]")
            if st != ['engine', 'berries', 'engine']: fails.append(f"saved session not restored (engine parts, Wildberry glade): {st}")
            await b.close()
    finally:
        srv.kill()
    for f in fails: print("FAIL:", f)
    print(f"worlds + cast: {len(fails)} failed")
    sys.exit(1 if fails else 0)

asyncio.run(main())
