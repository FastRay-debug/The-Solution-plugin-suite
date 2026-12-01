#!/usr/bin/env python3
"""The Crate's vocal library and stems really work in the UI (part of the UI test routine).

- B / the 🎤 VOCALS switch shows the vocal library: folders, takes, search, stars; Enter / double-click loads a take
- S turns stems on and shows the four levels + the split progress; I = instrumental (vocal stem off); mute / solo
- nothing in the Crate's top area overlaps

    python tests/ui_crate_live.py [--shots]     # from the repo root; exits 1 on any failure
"""
import asyncio, json, os, subprocess, sys, time
from playwright.async_api import async_playwright

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
UI = os.path.join(ROOT, 'UI')
SHOTS = os.path.join(ROOT, "tests", "out") if "--shots" in sys.argv else None
MOCK = """window.__ls={};window.__sent=[];window.__JUCE__={backend:{addEventListener(n,f){(window.__ls[n]=window.__ls[n]||[]).push(f)},emitEvent(n,d){window.__sent.push([n,d])},removeEventListener(){}},initialisationData:{}};
window.__push=(n,d)=>(window.__ls[n]||[]).forEach(f=>{try{f(d)}catch(e){}});"""
VOX = {"folders": ["E:/Vocals"], "items": [
    {"p": "E:/Vocals/Song A/Verse take 1.wav", "n": "Verse take 1", "f": "Song A", "ok": True, "bpm": 92.0, "k": 9, "len": 61.0, "st": 0, "m": 1764000000000},
    {"p": "E:/Vocals/Song A/Hook take 2.wav", "n": "Hook take 2", "f": "Song A", "ok": True, "bpm": 92.0, "k": 9, "len": 33.0, "st": 5, "m": 1764100000000},
    {"p": "E:/Vocals/Song B/Full vocal.wav", "n": "Full vocal", "f": "Song B", "ok": True, "bpm": 140.0, "k": 21, "len": 190.0, "st": 0, "m": 1764200000000}]}

def sent(cmds, cmd):
    return [d for n, d in cmds if n == 'crate' and isinstance(d, dict) and d.get('cmd') == cmd]

async def main():
    if SHOTS: os.makedirs(SHOTS, exist_ok=True)
    srv = subprocess.Popen([sys.executable, "-m", "http.server", "8768"], cwd=UI, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL); time.sleep(1)
    fails = []
    try:
        async with async_playwright() as p:
            b = await p.chromium.launch()
            pg = await b.new_page(viewport={'width': 1400, 'height': 860}); await pg.add_init_script(MOCK)
            await pg.goto("http://localhost:8768/index.html?module=The%20Crate"); await pg.wait_for_timeout(1200)
            await pg.evaluate("__push('paramState', {ui:{}, values:{}})"); await pg.wait_for_timeout(800)
            await pg.evaluate("document.querySelectorAll('.modal.open').forEach(m => m.classList.remove('open')); openCrate()"); await pg.wait_for_timeout(400)
            await pg.evaluate("__push('telemetry', {crate: {path: 'E:/Beats/b1.wav', running: true, bpmHost: 92}})")

            # ---- vocal library
            await pg.evaluate("window.__sent.length = 0; document.getElementById('crList').focus()")
            await pg.keyboard.press("b"); await pg.wait_for_timeout(200)
            if not sent(await pg.evaluate("__sent"), 'vList'): fails.append("B did not ask for the vocal list")
            await pg.evaluate(f"__push('crateVocalList', {json.dumps(VOX)})"); await pg.wait_for_timeout(200)
            rows = await pg.evaluate("document.querySelectorAll('#crList .cr-row[data-vi]').length")
            if rows != 3: fails.append(f"vocal library shows {rows} takes (want 3)")
            chips = await pg.evaluate("document.querySelectorAll('#crFolders [data-vfold]').length")
            if chips != 1: fails.append("vocal library folder chip missing")
            await pg.fill("#crSearch", "hook"); await pg.wait_for_timeout(150)
            rows = await pg.evaluate("document.querySelectorAll('#crList .cr-row[data-vi]').length")
            if rows != 1: fails.append(f"search 'hook' shows {rows} takes (want 1)")
            await pg.fill("#crSearch", ""); await pg.evaluate("document.getElementById('crList').focus()"); await pg.wait_for_timeout(150)
            await pg.evaluate("window.__sent.length = 0")
            await pg.keyboard.press("ArrowDown"); await pg.keyboard.press("Enter"); await pg.wait_for_timeout(150)
            ld = sent(await pg.evaluate("__sent"), 'vLoad')
            if not ld: fails.append("Enter did not load a take")
            await pg.evaluate("window.__sent.length = 0")
            await pg.dblclick("#crList .cr-row[data-vi='0'] .nm"); await pg.wait_for_timeout(150)
            if not sent(await pg.evaluate("__sent"), 'vLoad'): fails.append("double-click did not load a take")
            await pg.evaluate("window.__sent.length = 0")
            await pg.click("#crList .cr-row[data-vi='0'] [data-vstar]"); await pg.wait_for_timeout(100)
            if not sent(await pg.evaluate("__sent"), 'vStars'): fails.append("star did not save")
            await pg.evaluate("window.__sent.length = 0")
            await pg.click("text=＋ FOLDER"); await pg.wait_for_timeout(100)
            if not sent(await pg.evaluate("__sent"), 'vAddFolder'): fails.append("+ FOLDER in VOCALS did not add a vocal folder")
            await pg.evaluate("__push('telemetry', {crate: {path: 'E:/Beats/b1.wav', running: true, bpmHost: 92, takePath: 'E:/Vocals/Song B/Full vocal.wav', takeName: 'Full vocal'}})"); await pg.wait_for_timeout(200)
            now = await pg.evaluate("[...document.querySelectorAll('#crList .cr-row.now')].map(r => r.textContent).join('|')")
            if 'Full vocal' not in now: fails.append("the loaded take is not marked")
            if SHOTS: await pg.screenshot(path=os.path.join(SHOTS, "crate_vocals.png"))
            await pg.keyboard.press("b"); await pg.wait_for_timeout(150)
            if await pg.evaluate("crBrowse") != 'beats': fails.append("B did not switch back to beats")

            # ---- stems
            await pg.evaluate("window.__sent.length = 0; document.getElementById('crList').focus()")
            await pg.keyboard.press("s"); await pg.wait_for_timeout(150)
            on = await pg.evaluate("state.crate_stems")
            if on != 1: fails.append("S did not turn stems on")
            if not await pg.evaluate("getComputedStyle(document.getElementById('crStemCtl')).display !== 'none'"): fails.append("stem levels not shown")
            await pg.evaluate("__push('telemetry', {crate: {path: 'E:/Beats/b1.wav', running: true, stemsBusy: true, stemsProgress: 42}})"); await pg.wait_for_timeout(150)
            info = await pg.evaluate("document.getElementById('crStemInfo').textContent")
            if '42' not in info: fails.append(f"split progress not shown ({info!r})")
            await pg.evaluate("__push('telemetry', {crate: {path: 'E:/Beats/b1.wav', running: true, stemsReady: true}})"); await pg.wait_for_timeout(150)
            await pg.keyboard.press("i"); await pg.wait_for_timeout(100)
            if await pg.evaluate("state.crate_stem_vocal") > -59.9: fails.append("I did not turn the vocal stem off")
            await pg.keyboard.press("i"); await pg.wait_for_timeout(100)
            if await pg.evaluate("state.crate_stem_vocal") <= -59.9: fails.append("I did not bring the vocal stem back")
            await pg.click("[data-stm='crate_stem_drums']", modifiers=["Alt"]); await pg.wait_for_timeout(100)
            solo = await pg.evaluate("[state.crate_stem_drums ?? 0, state.crate_stem_bass ?? 0, state.crate_stem_vocal ?? 0, state.crate_stem_music ?? 0]")
            if not (solo[0] > -59.9 and all(v <= -59.9 for v in solo[1:])): fails.append(f"Alt+click did not solo drums {solo}")
            if SHOTS: await pg.screenshot(path=os.path.join(SHOTS, "crate_stems.png"))
            await pg.evaluate("crStemsReset()")
            if any(v != 0 for v in await pg.evaluate("[state.crate_stem_drums, state.crate_stem_bass, state.crate_stem_vocal, state.crate_stem_music]")): fails.append("⟲ did not reset the stems")
            if not await pg.evaluate("__sent.some(x => JSON.stringify(x).includes('crate_stem_vocal'))"): fails.append("stem levels were not sent to the plugin")

            # ---- nothing overlaps in the now-playing deck
            ov = await pg.evaluate("""(() => { const els = [...document.querySelectorAll('#crDecks .cr-btns > *, #crStemCtl > *')].filter(e => e.offsetParent && e.getBoundingClientRect().width > 0);
              const r = els.map(e => [e, e.getBoundingClientRect()]); const out = [];
              for (let i = 0; i < r.length; i++) for (let j = i + 1; j < r.length; j++) { const [a, A] = r[i], [c, C] = r[j]; if (a.contains(c) || c.contains(a)) continue;
                const w = Math.min(A.right, C.right) - Math.max(A.left, C.left), h = Math.min(A.bottom, C.bottom) - Math.max(A.top, C.top); if (w > 2 && h > 2) out.push((a.textContent || a.id).trim().slice(0, 20) + ' / ' + (c.textContent || c.id).trim().slice(0, 20)); }
              return out.slice(0, 5); })()""")
            if ov: fails.append("overlap in the Crate deck: " + "; ".join(ov))
            await b.close()
    finally:
        srv.terminate()
    if fails:
        print("FAIL\n  " + "\n  ".join(fails)); sys.exit(1)
    print("OK: vocal library and stems work in the Crate UI")

asyncio.run(main())
