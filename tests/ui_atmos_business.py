#!/usr/bin/env python3
"""Send to Atmos card, speaker sets, and the switched-off business tools (licence / updates / crash reports) in the page.

    python tests/ui_atmos_business.py [--shots]     # from the repo root; exits 1 on any failure
"""
import asyncio, json, os, subprocess, sys, time
from playwright.async_api import async_playwright

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
UI = os.path.join(ROOT, 'UI')
SHOTS = os.path.join(ROOT, "tests", "out") if "--shots" in sys.argv else None
MOCK = """window.__ls={};window.__sent=[];window.__JUCE__={backend:{addEventListener(n,f){(window.__ls[n]=window.__ls[n]||[]).push(f)},emitEvent(n,d){window.__sent.push([n,d])},removeEventListener(){}},initialisationData:{}};
window.__push=(n,d)=>(window.__ls[n]||[]).forEach(f=>{try{f(d)}catch(e){}});"""
SETS = [{"id": "h91", "name": "Height 9.1 (5.1 + 4 high)", "ch": 10}, {"id": "h101", "name": "Height 10.1 (9.1 + top)", "ch": 11},
        {"id": "h111", "name": "Height 11.1 (5.1 + 5 high + top)", "ch": 12}, {"id": "h131", "name": "Height 13.1 (7.1 + 5 high + top)", "ch": 14},
        {"id": "c714", "name": "Cinema 7.1.4 (bed order)", "ch": 12}, {"id": "c916", "name": "Cinema 9.1.6 (wides + top middles)", "ch": 16},
        {"id": "n222", "name": "22.2 three-layer (24 ch)", "ch": 24}]

BASE = {"phase": 1.0, "lufs": -60.0, "lufsShort": -60.0, "lufsInt": -60.0, "truePeak": -60.0, "peak": 0.0, "limiterGr": 0.0, "rmsL": 0.0, "rmsR": 0.0}
def tele(**kw): d = dict(BASE); d.update(kw); return json.dumps(d)

def atmos(phase="idle", **kw):
    a = {"phase": phase, "member": False, "capture": "off", "seconds": 0, "tracks": 0, "objects": 0, "length": 0, "progress": 0, "msg": "", "bed": "c714", "files": [], "folder": "", "sets": SETS}
    a.update(kw); return a

async def overlaps(pg, sel):
    return await pg.evaluate("""(sel) => { const els = [...document.querySelectorAll(sel + ' *')].filter(e => e.offsetParent && e.childNodes.length && [...e.childNodes].some(n => n.nodeType === 3 && n.textContent.trim()));
      const r = els.map(e => [e, e.getBoundingClientRect()]), bad = [];
      for (let i = 0; i < r.length; i++) for (let j = i + 1; j < r.length; j++) { const [a, A] = r[i], [b, B] = r[j]; if (a.contains(b) || b.contains(a)) continue;
        const ox = Math.min(A.right, B.right) - Math.max(A.left, B.left), oy = Math.min(A.bottom, B.bottom) - Math.max(A.top, B.top);
        if (ox > 2 && oy > 2) bad.push(a.textContent.trim().slice(0, 20) + ' / ' + b.textContent.trim().slice(0, 20)); }
      for (const [e, R] of r) if (e.scrollWidth > e.clientWidth + 2 && getComputedStyle(e).overflow === 'visible' && !['SELECT', 'OPTION', 'BUTTON'].includes(e.tagName)) bad.push('spills: ' + e.textContent.trim().slice(0, 30));
      return bad; }""", sel)

async def main():
    if SHOTS: os.makedirs(SHOTS, exist_ok=True)
    srv = subprocess.Popen([sys.executable, "-m", "http.server", "8773"], cwd=UI, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL); time.sleep(1)
    fails = []
    try:
        async with async_playwright() as p:
            b = await p.chromium.launch()
            for w, h in ((1242, 736), (900, 560)):
                pg = await b.new_page(viewport={'width': w, 'height': h}); await pg.add_init_script(MOCK)
                await pg.goto("http://localhost:8773/index.html?module=The%20Stage&skins=1"); await pg.wait_for_timeout(1200)
                await pg.evaluate("__push('paramState', {ui:{}, values:{}})"); await pg.wait_for_timeout(600)
                await pg.evaluate("document.querySelectorAll('.modal.open').forEach(m => m.classList.remove('open')); document.body.focus()")
                # ---- speaker map + set picker (a 14-channel output)
                spk = [[l, a, e, 0.2, l == 'LFE'] for l, a, e in [('L', -30, 0), ('R', 30, 0), ('C', 0, 0), ('LFE', 0, 0), ('Lss', -90, 0), ('Rss', 90, 0), ('Lrs', -135, 0), ('Rrs', 135, 0),
                                                                  ('Lh', -30, 30), ('Rh', 30, 30), ('Ch', 0, 30), ('Lsh', -110, 30), ('Rsh', 110, 30), ('T', 0, 90)]]
                await pg.evaluate(f"__push('telemetry', {tele(atmos=atmos(), outLayout='Height 13.1 (7.1 + 5 high + top)', outCh=14, speakers=spk, spkSet='h131', spkSetWant='h131')})")
                await pg.wait_for_timeout(200)
                n = await pg.evaluate("document.getElementById('spkSetSel').options.length")
                if n != 8: fails.append(f"speaker set picker has {n} entries, want 8 (track layout + 7 sets)")
                if await pg.evaluate("document.getElementById('spkSetSel').value") != 'h131': fails.append("the picker doesn't show the set in use")
                if 'needs 24 ch' not in await pg.evaluate("document.querySelector('#spkSetSel option[value=n222]').textContent"): fails.append("sets that don't fit the output don't say how many channels they need")
                await pg.evaluate("__sent.length = 0"); await pg.keyboard.press("Control+Alt+Shift+W"); await pg.wait_for_timeout(100)
                sent = await pg.evaluate("__sent.filter(x => x[0] === 'speakerSet').map(x => x[1].id)")
                if sent != ['c714']: fails.append(f"Ctrl+Alt+Shift+W didn't pick the next speaker set ({sent})")
                bad = await overlaps(pg, '#spkMap')
                if bad: fails.append(f"speaker map text overlaps at {w}x{h}: {bad[:3]}")
                # ---- Send to Atmos card
                await pg.evaluate("__sent.length = 0"); await pg.keyboard.press("Control+Alt+W"); await pg.wait_for_timeout(300)
                if not await pg.evaluate("document.getElementById('assistModal').classList.contains('open')"): fails.append("Ctrl+Alt+W didn't open the Send to Atmos card")
                if not await pg.evaluate("__sent.some(x => x[0] === 'atmos' && x[1].what === 'start')"): fails.append("Ctrl+Alt+W didn't start Send to Atmos")
                await pg.evaluate(f"__push('telemetry', {tele(atmos=atmos('recording', capture='recording', seconds=12.4, tracks=3, msg='Armed this track + 2 other Solution tracks - play the song (or bounce it); when it stops, the files are written'))})")
                await pg.wait_for_timeout(100)
                st = await pg.evaluate("[document.getElementById('atmosPhase').textContent, document.getElementById('atmosBtn').textContent, document.getElementById('atmosCancelBtn').style.display]")
                if 'RECORDING 12.4 s' not in st[0] or 'STOP' not in st[1] or st[2] == 'none': fails.append(f"recording state not shown: {st}")
                if await pg.evaluate("document.getElementById('atmosBedSel').options.length") != 7: fails.append("bed picker doesn't list the 7 speaker sets")
                await pg.evaluate("__sent.length = 0; document.getElementById('atmosBtn').click()")
                if not await pg.evaluate("__sent.some(x => x[0] === 'atmos' && x[1].what === 'stop')"): fails.append("the button doesn't stop + write while recording")
                await pg.evaluate(f"__push('telemetry', {tele(atmos=atmos('writing', progress=0.42, tracks=3))})"); await pg.wait_for_timeout(250)
                if 'WRITING 42%' not in await pg.evaluate("document.getElementById('atmosPhase').textContent"): fails.append("writing progress not shown")
                files = ['C:/x/Session 2026-12-04 - objects (ADM BWF).wav', 'C:/x/Session 2026-12-04 - bed c714.wav', 'C:/x/Session 2026-12-04 - objects.json', 'C:/x/Session 2026-12-04 - objects.csv', 'C:/x/Session 2026-12-04 - objects.adm.xml', 'C:/x/Read me.txt']
                await pg.evaluate(f"__push('telemetry', {tele(atmos=atmos('done', tracks=3, objects=6, files=files, msg='3 tracks -> 6 objects (ADM BWF) + 12-channel bed, 184.2 s'))})"); await pg.wait_for_timeout(100)
                if 'objects (ADM BWF).wav' not in await pg.evaluate("document.getElementById('atmosFiles').textContent"): fails.append("the written files aren't listed")
                bad = await overlaps(pg, '#atmosCard')
                if bad: fails.append(f"Send to Atmos card text overlaps at {w}x{h}: {bad[:3]}")
                if SHOTS: await pg.screenshot(path=os.path.join(SHOTS, f"atmos_{w}.png"))
                # ---- updates / crash reports / licence: everything off, licence screen only in a licensing build
                await pg.evaluate("document.querySelectorAll('.modal.open').forEach(m => m.classList.remove('open')); document.body.focus(); __sent.length = 0")
                await pg.keyboard.press("Control+Shift+F"); await pg.wait_for_timeout(150)
                if not await pg.evaluate("document.getElementById('bizModal').classList.contains('open')"): fails.append("Ctrl+Shift+F didn't open Updates & crash reports")
                if not await pg.evaluate("__sent.some(x => x[0] === 'biz' && x[1].cmd === 'get')"): fails.append("opening the panel doesn't ask for the settings")
                off = {"version": "0.2.0", "built": False, "updateCheck": False, "updateUrl": "", "lastCheck": 0, "checking": False, "update": {"ok": False, "newer": False},
                       "crashReports": False, "crashUrl": "", "crashes": [], "licence": {"enabled": False, "mode": "off", "daysLeft": 0}}
                await pg.evaluate(f"__push('bizState', {json.dumps(off)})"); await pg.wait_for_timeout(100)
                st = await pg.evaluate("[document.getElementById('bizUpdOn').checked, document.getElementById('bizCrashOn').checked, document.getElementById('bizLicSec').style.display, document.getElementById('bizUpdState').textContent, document.getElementById('bizCrashState').textContent]")
                if st[0] or st[1] or st[2] != 'none' or st[3] != 'off' or st[4] != 'off': fails.append(f"default state isn't all off / licence hidden: {st}")
                await pg.evaluate("__sent.length = 0; document.getElementById('bizUpdOn').click(); document.getElementById('bizCrashOn').click()")
                sets = await pg.evaluate("__sent.filter(x => x[0] === 'biz' && x[1].cmd === 'set').map(x => x[1].key + '=' + x[1].value)")
                if sets != ['updateCheck=true', 'crashReports=true']: fails.append(f"the switches don't save ({sets})")
                on = dict(off); on.update({"built": True, "updateCheck": True, "updateUrl": "https://billet.example/latest.json", "crashReports": True, "crashUrl": "https://billet.example/crash",
                           "update": {"ok": True, "newer": True, "latest": "0.3.0", "notes": "Faster"}, "crashes": [{"file": "Crash report 2026-12-04 10-00-00.json", "kind": "closed unexpectedly", "module": "The Void", "time": "2026-12-04T10:00:00Z", "version": "0.2.0"}],
                           "licence": {"enabled": True, "mode": "trial", "daysLeft": 11}})
                await pg.evaluate(f"__push('bizState', {json.dumps(on)})"); await pg.wait_for_timeout(100)
                st = await pg.evaluate("[document.getElementById('bizLicSec').style.display, document.getElementById('bizLicState').textContent, document.getElementById('bizUpdState').textContent, document.querySelectorAll('#bizCrashList button').length]")
                if st[0] == 'none' or '11 days' not in st[1] or 'NEW: 0.3.0' not in st[2] or st[3] != 3: fails.append(f"on state not shown: {st}")
                await pg.evaluate("__sent.length = 0; [...document.querySelectorAll('#bizCrashList button')].find(b => b.textContent === 'SEND').click()")
                if not await pg.evaluate("__sent.some(x => x[0] === 'biz' && x[1].cmd === 'crashSend' && x[1].file.startsWith('Crash report'))"): fails.append("SEND doesn't send that report")
                bad = await overlaps(pg, '#bizModal')
                if bad: fails.append(f"Updates panel text overlaps at {w}x{h}: {bad[:3]}")
                if SHOTS: await pg.screenshot(path=os.path.join(SHOTS, f"biz_{w}.png"))
                await pg.evaluate("document.querySelectorAll('.modal.open').forEach(m => m.classList.remove('open')); document.body.focus(); __sent.length = 0")
                await pg.keyboard.press("Control+Shift+U"); await pg.wait_for_timeout(100)
                if not await pg.evaluate("__sent.some(x => x[0] === 'biz' && x[1].cmd === 'check')"): fails.append("Ctrl+Shift+U doesn't check for updates")
                await pg.evaluate(f"__push('updateNotice', {json.dumps(on['update'])})"); await pg.wait_for_timeout(100)
                if await pg.evaluate("getComputedStyle(document.getElementById('updToast')).display") == 'none': fails.append("the update notice doesn't show")
                if 'Nothing was downloaded' not in await pg.evaluate("document.getElementById('updToastTxt').textContent"): fails.append("the update notice doesn't say nothing was downloaded")
                bad = await overlaps(pg, '#updToast')
                if bad: fails.append(f"update notice text overlaps at {w}x{h}: {bad[:3]}")
                await pg.evaluate("__sent.length = 0; [...document.querySelectorAll('#updToast button')].find(b => b.textContent === 'LATER').click()")
                if await pg.evaluate("getComputedStyle(document.getElementById('updToast')).display") != 'none' or await pg.evaluate("__sent.length"): fails.append("LATER should just hide the notice")
                # no new shortcut clashes with an existing one
                clash = await pg.evaluate("(() => { const m = {}; ACTIONS.forEach(a => { if (a[1]) (m[a[1]] = m[a[1]] || []).push(a[0]); }); return Object.entries(m).filter(([k, v]) => v.length > 1 && v.some(x => ['atmos', 'spkSet', 'bizPanel', 'updCheck'].includes(x))); })()")
                if clash: fails.append(f"shortcut clash: {clash}")
                await pg.close()
            await b.close()
    finally: srv.kill()
    if fails:
        print("FAIL:\n  " + "\n  ".join(fails)); sys.exit(1)
    print("OK: Send to Atmos card, speaker sets (and the business settings) work in the page")
asyncio.run(main())
