#!/usr/bin/env python3
"""Live parts on the Billet hardware faces really work (part of the UI test routine).

- every hardware face loads its own unit (skin hw_<id>) and its photo knobs carry the photo crop
- the meter needle is drawn (canvas not empty) while there is signal
- The Bridge: dragging the T-bar sends DRY / WET (global_mix) to the plugin and the handle moves
- The Aether: the tape reel turns while there is signal

    python tests/ui_hardware_live.py          # from the repo root; exits 1 on any failure
"""
import asyncio, os, subprocess, sys, time
from playwright.async_api import async_playwright

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
UI = os.path.join(ROOT, 'UI')
HW = ["The Stage", "The Land", "The Loft", "The Orbit", "The Bridge", "The Void", "The Anchor", "The Aether", "The Mosaic", "Innerspace", "The Scope"]
VIEWS = ["left", "front", "right"]
SHOTS = os.path.join(ROOT, "tests", "out") if "--shots" in sys.argv else None
MOCK = """window.__ls={};window.__sent=[];window.__JUCE__={backend:{addEventListener(n,f){(window.__ls[n]=window.__ls[n]||[]).push(f)},emitEvent(n,d){window.__sent.push([n,d])},removeEventListener(){}},initialisationData:{}};
window.__push=(n,d)=>(window.__ls[n]||[]).forEach(f=>{try{f(d)}catch(e){}});"""

async def main():
    if SHOTS: os.makedirs(SHOTS, exist_ok=True)
    srv = subprocess.Popen([sys.executable, "-m", "http.server", "8767"], cwd=UI, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL); time.sleep(1)
    fails = []
    try:
        async with async_playwright() as p:
            b = await p.chromium.launch()
            for mod in HW:
                pg = await b.new_page(viewport={'width': 1242, 'height': 736}); await pg.add_init_script(MOCK)
                await pg.goto("http://localhost:8767/index.html?module=" + mod.replace(' ', '%20') + "&skins=1"); await pg.wait_for_timeout(1200)
                await pg.evaluate("__push('paramState', {ui:{}, values:{}})"); await pg.wait_for_timeout(1500)
                await pg.evaluate("document.querySelectorAll('.modal.open').forEach(m => m.classList.remove('open'))")
                await pg.evaluate("setInterval(() => { window._lvl = { l: -8 + Math.random() * 4, r: -8, peak: -4 }; }, 40)")
                for vn in VIEWS:
                    await pg.evaluate(f"setIsoView('{vn}', true)"); await pg.wait_for_timeout(1400)
                    if SHOTS: await pg.screenshot(path=os.path.join(SHOTS, f"{mod.replace(' ', '_')}_{vn}.png"))
                    r = await pg.evaluate("""(() => { const m = plateFor() || {}, pl = document.getElementById('plate'); if (!m.hw) return 'not on its hardware face';
                      const caps = [...pl.querySelectorAll('.knob-cap')].filter(c => c.style.backgroundImage.includes('hw_')).length; if (caps < 9) return 'photo knobs: ' + caps + ' of 9';
                      const cs = [...pl.querySelectorAll('[data-vun]')]; if (!cs.length) return 'no meters';
                      for (const c of cs) { const d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; let n = 0; for (let i = 3; i < d.length; i += 4) if (d[i] > 40) n++; if (n < 20) return 'a meter needle is not drawn'; }
                      return ''; })()""")
                    if r: fails.append(f"{mod} {vn}: {r}")
                    if mod == "The Bridge":
                        await pg.evaluate("window.__sent.length = 0")
                        xy = await pg.evaluate("(() => { const r = document.querySelector('#plate [data-tbar]').getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; })()")
                        await pg.mouse.move(*xy); await pg.mouse.down(); await pg.mouse.move(xy[0], xy[1] + 50, steps=8); await pg.mouse.up(); await pg.wait_for_timeout(200)
                        sent = await pg.evaluate("__sent.some(x => JSON.stringify(x).includes('global_mix'))")
                        xy2 = await pg.evaluate("(() => { const r = document.querySelector('#plate [data-tbar]').getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; })()")
                        static = await pg.evaluate("!!(plateFor().tbar || {}).static")
                        if not sent: fails.append(f"The Bridge {vn}: T-bar did not send DRY / WET")
                        if not static and abs(xy2[1] - xy[1]) < 15: fails.append(f"The Bridge {vn}: T-bar handle did not move")
                        await pg.evaluate("bind('global_mix', 1, '%', 100); knobRegistry.global_mix.set(1)")
                    if mod == "The Aether":
                        a1 = await pg.evaluate("document.querySelector('#plate [data-reel]').style.transform")
                        await pg.wait_for_timeout(500)
                        a2 = await pg.evaluate("document.querySelector('#plate [data-reel]').style.transform")
                        if a1 == a2: fails.append(f"The Aether {vn}: reels are not turning with signal")
                # look inside (E): the parts are there and do real things when clicked
                await pg.evaluate("setIsoView('left', true); document.querySelectorAll('.diag.open, .modal.open').forEach(m => m.classList.remove('open'))"); await pg.wait_for_timeout(500)
                await pg.evaluate("hwExplode(true)"); await pg.wait_for_timeout(1000)
                n = await pg.evaluate("document.querySelectorAll('#hwXp .xp').length")
                if n != 5: fails.append(f"{mod}: look inside shows {n} parts (want 5)")
                await pg.evaluate("window.__sent.length = 0")
                await pg.click("#hwXp [data-part='boards'] img"); await pg.wait_for_timeout(150)
                if not await pg.evaluate("__sent.some(x => JSON.stringify(x).includes('ab_bypass'))"): fails.append(f"{mod}: clicking the boards did not take them out (A/B)")
                if 'OUT' not in await pg.evaluate("document.querySelector('#hwXp [data-part=boards] span').textContent"): fails.append(f"{mod}: the boards don't show they're out")
                await pg.click("#hwXp [data-part='boards'] img"); await pg.click("#hwXp [data-part='faceplate'] img"); await pg.wait_for_timeout(300)
                if await pg.evaluate("window.hwExploded"): fails.append(f"{mod}: clicking the control face did not go back to the controls")
                await pg.close()
            await b.close()
    finally:
        srv.terminate()
    for f in fails: print("FAIL", f)
    print("hardware live parts:", "OK" if not fails else f"{len(fails)} problems")
    sys.exit(1 if fails else 0)

asyncio.run(main())
