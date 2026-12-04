#!/usr/bin/env python3
"""ARA clips panel (The Pit Wall / The Crate) and the video tools in The Crate's clip maker, in the page.

    python tests/ui_ara_video.py [--shots]     # from the repo root; exits 1 on any failure
"""
import asyncio, json, os, subprocess, sys, time
from playwright.async_api import async_playwright

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
UI = os.path.join(ROOT, 'UI')
SHOTS = os.path.join(ROOT, "tests", "out") if "--shots" in sys.argv else None
MOCK = """window.__ls={};window.__sent=[];window.__JUCE__={backend:{addEventListener(n,f){(window.__ls[n]=window.__ls[n]||[]).push(f)},emitEvent(n,d){window.__sent.push([n,d])},removeEventListener(){}},initialisationData:{}};
window.__push=(n,d)=>(window.__ls[n]||[]).forEach(f=>{try{f(d)}catch(e){}});"""

OVERLAP = """(sel) => { const els = [...document.querySelectorAll(sel + ' *')].filter(e => e.offsetParent && [...e.childNodes].some(n => n.nodeType === 3 && n.textContent.trim()));
  const r = els.map(e => [e, e.getBoundingClientRect()]), bad = [];
  for (let i = 0; i < r.length; i++) for (let j = i + 1; j < r.length; j++) { const [a, A] = r[i], [b, B] = r[j]; if (a.contains(b) || b.contains(a)) continue;
    const ox = Math.min(A.right, B.right) - Math.max(A.left, B.left), oy = Math.min(A.bottom, B.bottom) - Math.max(A.top, B.top);
    if (ox > 2 && oy > 2) bad.push(a.textContent.trim().slice(0, 20) + ' / ' + b.textContent.trim().slice(0, 20)); }
  return bad; }"""

ARA = {"built": True, "bound": True, "apply": False, "follow": False, "status": "", "unplayable": 0,
       "clips": [{"name": "Verse take 3 - a very long clip name from the session", "start": 1.0, "len": 31.5, "gain": -7.0, "state": 1, "note": ""},
                 {"name": "Hook", "start": 33.0, "len": 12.0, "gain": 0, "state": 0, "note": ""},
                 {"name": "Ad-libs", "start": 50.0, "len": 1300.0, "gain": 0, "state": -1, "note": "over 20 minutes"}]}

async def page(b, mod, w=1242, h=736):
    pg = await b.new_page(viewport={'width': w, 'height': h}); await pg.add_init_script(MOCK)
    await pg.goto("http://localhost:8774/index.html?module=" + mod.replace(' ', '%20')); await pg.wait_for_timeout(1200)
    await pg.evaluate("__push('paramState', {ui:{}, values:{}})"); await pg.wait_for_timeout(600)
    await pg.evaluate("document.querySelectorAll('.modal.open').forEach(m => m.classList.remove('open'))")
    return pg

async def main():
    if SHOTS: os.makedirs(SHOTS, exist_ok=True)
    srv = subprocess.Popen([sys.executable, "-m", "http.server", "8774"], cwd=UI, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL); time.sleep(1)
    fails = []
    try:
        async with async_playwright() as p:
            b = await p.chromium.launch()
            # ---------- ARA: The Pit Wall
            pg = await page(b, "The Pit Wall")
            await pg.evaluate(f"__push('telemetry', {{ara: {json.dumps(ARA)}}})")
            await pg.keyboard.press("Control+Alt+q"); await pg.wait_for_timeout(300)
            if not await pg.evaluate("document.getElementById('araModal').classList.contains('open')"): fails.append("Ctrl+Alt+Q doesn't open the clips panel")
            rows = await pg.evaluate("[...document.querySelectorAll('#araClips tr')].map(r => r.textContent)")
            if len(rows) != 3 or "-7.0 dB" not in rows[0] or "measuring" not in rows[1] or "over 20 minutes" not in rows[2]: fails.append(f"clip rows wrong: {rows}")
            bad = await pg.evaluate(OVERLAP, "#araModal"); fails += [f"Pit Wall ARA panel overlap: {x}" for x in bad]
            if SHOTS: await pg.screenshot(path=os.path.join(SHOTS, "ara_pitwall.png"))
            await pg.click("#araClipGain"); await pg.wait_for_timeout(100)
            sent = await pg.evaluate("__sent.filter(s => s[0] === 'ara').map(s => s[1])")
            if not any(s.get('what') == 'clipgain' and s.get('on') is True for s in sent): fails.append(f"CLIP GAIN tick not sent: {sent}")
            await pg.evaluate("document.getElementById('araModal').classList.remove('open'); document.activeElement.blur(); __sent.length = 0")
            await pg.keyboard.press("Alt+c"); await pg.wait_for_timeout(100)
            sent = await pg.evaluate("__sent.filter(s => s[0] === 'ara').map(s => s[1])")
            if not any(s.get('what') == 'clipgain' for s in sent): fails.append(f"Alt+C doesn't flip CLIP GAIN: {sent}")
            for why in [{"built": False, "bound": False}, {"built": True, "bound": False}]:
                await pg.evaluate(f"araRender({json.dumps(why)})"); t = await pg.evaluate("document.getElementById('araWhy').textContent")
                if ("without ARA" if not why["built"] else "Not in ARA mode") not in t: fails.append(f"panel doesn't explain {why}: {t}")
            await pg.close()
            # ---------- ARA: The Crate
            pg = await page(b, "The Crate")
            await pg.evaluate(f"__push('telemetry', {{ara: {json.dumps(dict(ARA, status='ARA: learned the song from Verse take 3 (read from the session, at 1.00 s) - 16 bars'))}}})")
            await pg.evaluate("openAra()"); await pg.wait_for_timeout(200)
            vis = await pg.evaluate("[getComputedStyle(document.getElementById('araCrate')).display, getComputedStyle(document.getElementById('araPit')).display]")
            if vis != ['block', 'none']: fails.append(f"Crate panel shows the wrong section: {vis}")
            bad = await pg.evaluate(OVERLAP, "#araModal"); fails += [f"Crate ARA panel overlap: {x}" for x in bad]
            if SHOTS: await pg.screenshot(path=os.path.join(SHOTS, "ara_crate.png"))
            await pg.evaluate("document.getElementById('araModal').classList.remove('open'); __sent.length = 0; if (typeof openCrate === 'function') openCrate()"); await pg.wait_for_timeout(500)
            await pg.keyboard.press("Alt+q"); await pg.keyboard.press("Alt+Shift+q"); await pg.wait_for_timeout(100)
            sent = await pg.evaluate("__sent.filter(s => s[0] === 'ara').map(s => s[1].what)")
            if 'learn' not in sent or 'follow' not in sent: fails.append(f"Alt+Q / Alt+Shift+Q in The Crate didn't send learn / follow: {sent}")
            clash = await pg.evaluate("(() => { const m = {}; ACTIONS.forEach(a => { if (a[1]) (m[a[1]] = m[a[1]] || []).push(a[0]); }); return Object.entries(m).filter(([k, v]) => v.length > 1 && v.some(x => /^(araPanel|pwClipGain|crateAra|crateVid)/.test(x))); })()")
            if clash: fails.append(f"shortcut clash: {clash}")
            await pg.close()
            await b.close()
    finally:
        srv.terminate()
    for f in fails: print("FAIL", f)
    print("ARA + video UI:", "OK" if not fails else f"{len(fails)} problems")
    sys.exit(1 if fails else 0)

asyncio.run(main())
