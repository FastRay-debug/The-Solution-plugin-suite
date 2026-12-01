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
HW = ["The Stage", "The Land", "The Loft", "The Orbit", "The Bridge", "The Void", "The Anchor", "The Aether", "The Mosaic", "Innerspace"]
MOCK = """window.__ls={};window.__sent=[];window.__JUCE__={backend:{addEventListener(n,f){(window.__ls[n]=window.__ls[n]||[]).push(f)},emitEvent(n,d){window.__sent.push([n,d])},removeEventListener(){}},initialisationData:{}};
window.__push=(n,d)=>(window.__ls[n]||[]).forEach(f=>{try{f(d)}catch(e){}});"""

async def main():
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
                await pg.wait_for_timeout(1600)
                r = await pg.evaluate("""(() => { const m = plateFor() || {}, pl = document.getElementById('plate'); if (!m.hw) return 'not on its hardware face';
                  const caps = [...pl.querySelectorAll('.knob-cap')].filter(c => c.style.backgroundImage.includes('hw_')).length; if (caps < 9) return 'photo knobs: ' + caps + ' of 9';
                  const c = pl.querySelector('[data-vu]'); if (!c) return 'no meter'; const d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; let n = 0; for (let i = 3; i < d.length; i += 4) if (d[i] > 40) n++;
                  if (n < 20) return 'meter needle not drawn'; return ''; })()""")
                if r: fails.append(f"{mod}: {r}")
                if mod == "The Bridge":
                    xy = await pg.evaluate("(() => { const r = document.querySelector('#plate [data-fader]').getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; })()")
                    await pg.mouse.move(*xy); await pg.mouse.down(); await pg.mouse.move(xy[0], xy[1] + 60, steps=8); await pg.mouse.up(); await pg.wait_for_timeout(200)
                    sent = await pg.evaluate("__sent.some(x => JSON.stringify(x).includes('global_mix'))")
                    xy2 = await pg.evaluate("(() => { const r = document.querySelector('#plate [data-fader]').getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; })()")
                    if not sent: fails.append("The Bridge: T-bar did not send DRY / WET")
                    if xy2[1] - xy[1] < 30: fails.append("The Bridge: T-bar handle did not move")
                if mod == "The Aether":
                    a = await pg.evaluate("parseFloat((document.querySelector('#plate [data-reel]').style.transform.match(/[-\\d.]+/) || [0])[0])")
                    await pg.wait_for_timeout(500)
                    a2 = await pg.evaluate("parseFloat((document.querySelector('#plate [data-reel]').style.transform.match(/[-\\d.]+/) || [0])[0])")
                    if a == a2: fails.append("The Aether: reel is not turning with signal")
                await pg.close()
            await b.close()
    finally:
        srv.terminate()
    for f in fails: print("FAIL", f)
    print("hardware live parts:", "OK" if not fails else f"{len(fails)} problems")
    sys.exit(1 if fails else 0)

asyncio.run(main())
