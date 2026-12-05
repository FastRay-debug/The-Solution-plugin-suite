#!/usr/bin/env python3
"""Headset over Wi-Fi panel in the plug-in page: shortcuts, hub entry, address / code / QR / one-time step, no overlaps.

    python tests/ui_xr_panel.py [--shots]     # from the repo root; exits 1 on any failure
"""
import asyncio, json, os, subprocess, sys, time
from playwright.async_api import async_playwright

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
UI = os.path.join(ROOT, 'UI')
SHOTS = os.path.join(ROOT, "tests", "out") if "--shots" in sys.argv else None
MOCK = """window.__ls={};window.__sent=[];window.__JUCE__={backend:{addEventListener(n,f){(window.__ls[n]=window.__ls[n]||[]).push(f)},emitEvent(n,d){window.__sent.push([n,d])},removeEventListener(){}},initialisationData:{}};
window.__push=(n,d)=>(window.__ls[n]||[]).forEach(f=>{try{f(d)}catch(e){}});"""
QR = ["1" * 7 + "0" * 11 + "1" * 7] + ["1000001" + ("01" * 5) + "0" + "1000001"] * 23 + ["1" * 25]
ON = {"on": True, "url": "http://192.168.1.20:47790/x/0123456789abcdef0123456789abcdef/", "shortUrl": "http://192.168.1.20:47790/vr", "code": "K7QM-3PXA",
      "origin": "http://192.168.1.20:47790", "port": 47790, "clients": 1, "lan": True, "qr": QR, "tracks": 4, "msg": "OK:Headset link on - open the address in the headset's browser and type the code"}
OFF = {"on": False, "url": "", "shortUrl": "", "code": "", "origin": "", "port": 0, "clients": 0, "lan": False, "qr": None, "tracks": 4, "msg": "OK:Headset link off - the old link and code don't work any more"}

async def overlaps(pg, sel):
    return await pg.evaluate("""(sel) => { const els = [...document.querySelectorAll(sel + ' *')].filter(e => e.offsetParent && e.childNodes.length && [...e.childNodes].some(n => n.nodeType === 3 && n.textContent.trim()));
      const r = els.map(e => [e, e.getBoundingClientRect()]), bad = [];
      for (let i = 0; i < r.length; i++) for (let j = i + 1; j < r.length; j++) { const [a, A] = r[i], [b, B] = r[j]; if (a.contains(b) || b.contains(a)) continue;
        const ox = Math.min(A.right, B.right) - Math.max(A.left, B.left), oy = Math.min(A.bottom, B.bottom) - Math.max(A.top, B.top);
        if (ox > 2 && oy > 2) bad.push(a.textContent.trim().slice(0, 20) + ' / ' + b.textContent.trim().slice(0, 20)); }
      for (const [e, R] of r) if (e.scrollWidth > e.clientWidth + 2 && getComputedStyle(e).overflow === 'visible' && !['SELECT', 'OPTION', 'BUTTON'].includes(e.tagName)) bad.push('spills: ' + e.textContent.trim().slice(0, 30));
      const qr = document.getElementById('xrQr').getBoundingClientRect();
      if (document.getElementById('xrInfo').style.display !== 'none') for (const [e, R] of r) { const ox = Math.min(R.right, qr.right) - Math.max(R.left, qr.left), oy = Math.min(R.bottom, qr.bottom) - Math.max(R.top, qr.top); if (ox > 1 && oy > 1) bad.push('on the QR: ' + e.textContent.trim().slice(0, 20)); }
      return bad; }""", sel)

async def main():
    if SHOTS: os.makedirs(SHOTS, exist_ok=True)
    srv = subprocess.Popen([sys.executable, "-m", "http.server", "8775"], cwd=UI, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL); time.sleep(1)
    fails = []
    try:
        async with async_playwright() as p:
            b = await p.chromium.launch()
            for w, h in ((1242, 736), (900, 560)):
                for module in ("The Stage", "The Crate"):
                    pg = await b.new_page(viewport={'width': w, 'height': h}); await pg.add_init_script(MOCK)
                    await pg.goto(f"http://localhost:8775/index.html?module={module.replace(' ', '%20')}"); await pg.wait_for_timeout(1200)
                    await pg.evaluate("__push('paramState', {ui:{}, values:{}})"); await pg.wait_for_timeout(500)
                    await pg.evaluate("document.querySelectorAll('.modal.open').forEach(m => m.classList.remove('open')); document.body.focus(); __sent.length = 0")
                    sent = lambda: pg.evaluate("__sent.filter(x => x[0] === 'xr').map(x => x[1].cmd)")
                    # Ctrl+Alt+Shift+V opens the panel (off by default)
                    await pg.keyboard.press("Control+Alt+Shift+V"); await pg.wait_for_timeout(150)
                    if not await pg.evaluate("document.getElementById('xrModal').classList.contains('open')"): fails.append(f"{module}: Ctrl+Alt+Shift+V didn't open the headset panel")
                    if await sent() != ['status']: fails.append(f"{module}: opening asks for the status only ({await sent()})")
                    if await pg.evaluate("document.getElementById('xrInfo').style.display") != 'none': fails.append(f"{module}: off by default: no address shown")
                    # Ctrl+Alt+Shift+L switches it on
                    await pg.evaluate("__sent.length = 0"); await pg.keyboard.press("Control+Alt+Shift+L"); await pg.wait_for_timeout(100)
                    if 'toggle' not in await sent(): fails.append(f"{module}: Ctrl+Alt+Shift+L didn't switch the link ({await sent()})")
                    await pg.evaluate(f"__push('xrState', {json.dumps(ON)})"); await pg.wait_for_timeout(150)
                    st = await pg.evaluate("['xrShort','xrCode','xrUrl','xrOrigin','xrClients','xrBtn'].map(i => document.getElementById(i).textContent)")
                    if st[0] != ON['shortUrl'] or st[1] != 'K7QM-3PXA' or st[2] != ON['url'] or st[3] != ON['origin'] or 'connected' not in st[4] or 'OFF' not in st[5]:
                        fails.append(f"{module}: on state not shown: {st}")
                    dark = await pg.evaluate("(() => { const d = document.getElementById('xrQr').getContext('2d').getImageData(0, 0, 140, 140).data; let n = 0; for (let i = 0; i < d.length; i += 4) if (d[i] < 50) n++; return n; })()")
                    if dark < 500: fails.append(f"{module}: QR not drawn ({dark} dark pixels)")
                    txt = await pg.evaluate("document.getElementById('xrModal').innerText")
                    for need in ("chrome://flags", "Insecure origins treated as secure", "Relaunch", "No sound goes to the headset", "play / stop"):
                        if need not in txt: fails.append(f"{module}: panel must say '{need}'")
                    bad = await overlaps(pg, '#xrModal')
                    if bad: fails.append(f"{module}: headset panel text overlaps at {w}x{h}: {bad[:3]}")
                    if SHOTS and module == "The Stage": await pg.screenshot(path=os.path.join(SHOTS, f"xr_panel_{w}.png"))
                    # headset play / stop: off by default; Ctrl+Alt+Shift+P asks for on; the state shows the route; Space is its own tick box
                    tpb = await pg.evaluate("document.getElementById('xrTpBtn').textContent")
                    if 'OFF' not in tpb or await pg.evaluate("document.getElementById('xrSpace').checked"): fails.append(f"{module}: headset play / stop must show OFF by default ({tpb})")
                    await pg.evaluate("__sent.length = 0"); await pg.keyboard.press("Control+Alt+Shift+P"); await pg.wait_for_timeout(100)
                    got = await pg.evaluate("__sent.filter(x => x[0] === 'xr')")
                    if not any(x[1].get('cmd') == 'transport' and x[1].get('on') is True for x in got): fails.append(f"{module}: Ctrl+Alt+Shift+P didn't ask for headset play / stop on ({got})")
                    TP = dict(ON, transport={"on": True, "space": False, "route": "ara", "via": "the DAW, through ARA (The Crate on Lead Vocal)", "why": "", "known": True, "playing": True, "bar": 12, "beat": 3, "locate": True})
                    await pg.evaluate(f"__push('xrState', {json.dumps(TP)})"); await pg.wait_for_timeout(120)
                    tpb = await pg.evaluate("document.getElementById('xrTpBtn').textContent"); info = await pg.evaluate("document.getElementById('xrTpInfo').textContent")
                    if 'ON' not in tpb or 'through ARA' not in info or 'bar 12' not in info: fails.append(f"{module}: on state: {tpb} / {info}")
                    await pg.evaluate("__sent.length = 0"); await pg.click('#xrSpace'); await pg.wait_for_timeout(100)
                    got = await pg.evaluate("__sent.filter(x => x[0] === 'xr')")
                    if not any(x[1].get('cmd') == 'space' and x[1].get('on') is True for x in got): fails.append(f"{module}: the Space tick box didn't ask for it ({got})")
                    TP["transport"] = dict(TP["transport"], route="none", why="Nothing here can start the DAW: put The Pit Wall or The Crate in the track's ARA slot (LUNA: WARP -> ARA), run The Crate on its own clock, or switch on 'press Space in the DAW' in the Headset panel")
                    await pg.evaluate(f"__push('xrState', {json.dumps(TP)})"); await pg.wait_for_timeout(120)
                    if 'Nothing here can start' not in await pg.evaluate("document.getElementById('xrTpInfo').textContent"): fails.append(f"{module}: no route: the panel must say why")
                    txt = await pg.evaluate("document.getElementById('xrModal').innerText")
                    for need in ("press Space in the DAW", "opened once", "off by default"):
                        if need not in txt: fails.append(f"{module}: panel must say '{need}'")
                    bad = await overlaps(pg, '#xrModal')
                    if bad: fails.append(f"{module}: headset panel text overlaps with play / stop shown at {w}x{h}: {bad[:3]}")
                    if SHOTS and module == "The Stage": await pg.screenshot(path=os.path.join(SHOTS, f"xr_panel_tp_{w}.png"))
                    # new code
                    await pg.evaluate("__sent.length = 0"); await pg.keyboard.press("Control+Alt+Shift+N"); await pg.wait_for_timeout(100)
                    if 'new' not in await sent(): fails.append(f"{module}: Ctrl+Alt+Shift+N didn't ask for a new code ({await sent()})")
                    # off again
                    await pg.evaluate(f"__push('xrState', {json.dumps(OFF)})"); await pg.wait_for_timeout(100)
                    if await pg.evaluate("document.getElementById('xrInfo').style.display") != 'none' or 'ON' not in await pg.evaluate("document.getElementById('xrBtn').textContent"):
                        fails.append(f"{module}: off state not shown")
                    await pg.evaluate("__sent.length = 0"); await pg.keyboard.press("Control+Alt+Shift+N"); await pg.wait_for_timeout(100)
                    if 'new' in await sent(): fails.append(f"{module}: a new code while off should not be asked for")
                    # hub entry + remote panel button
                    await pg.evaluate("document.querySelectorAll('.modal.open').forEach(m => m.classList.remove('open'))")
                    hub = await pg.evaluate("[...document.querySelectorAll('#fastRayHub button')].some(b => b.textContent.includes('Headset over Wi-Fi'))")
                    rem = await pg.evaluate("[...document.querySelectorAll('#remoteModal button')].some(b => b.textContent.includes('HEADSET OVER WI-FI'))")
                    if not hub or not rem: fails.append(f"{module}: hub entry {hub}, remote panel button {rem}")
                    await pg.evaluate("toggleFastRayHub(); "); await pg.wait_for_timeout(150)
                    bad = await overlaps(pg, '#fastRayHub')
                    if bad: fails.append(f"{module}: hub text overlaps at {w}x{h}: {bad[:3]}")
                    # shortcuts: in ACTIONS, on the sheet, no clashes
                    clash = await pg.evaluate("(() => { const m = {}; ACTIONS.forEach(a => { if (a[1]) (m[a[1]] = m[a[1]] || []).push(a[0]); }); return Object.entries(m).filter(([k, v]) => v.length > 1 && v.some(x => x.startsWith('xr'))); })()")
                    if clash: fails.append(f"shortcut clash: {clash}")
                    sheet = await pg.evaluate("document.getElementById('manualModal').innerText")
                    if 'Headset over Wi-Fi' not in sheet or 'headset play / stop' not in sheet: fails.append("shortcut sheet doesn't list the headset keys")
                    if not await pg.evaluate("ACTIONS.some(a => a[0] === 'xrTransport' && a[1] === 'Ctrl+Alt+Shift+P')"): fails.append("Ctrl+Alt+Shift+P missing from ACTIONS")
                    await pg.close()
            await b.close()
    finally: srv.kill()
    if fails:
        print("FAIL:\n  " + "\n  ".join(fails)); sys.exit(1)
    print("OK: headset panel - Ctrl+Alt+Shift+V / L / N / P (headset play / stop, Space tick box), hub entry, address / code / QR / one-time step, no overlaps")
asyncio.run(main())
