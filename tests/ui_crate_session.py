#!/usr/bin/env python3
"""The Crate's session tools really work in the UI (4 Dec 2026, part 2).

- Alt+Shift+H hum search (listen, results, click to play) · Alt+Shift+R never miss a take · Alt+Shift+B blind battle
  (start from the shortlist, hidden letters, votes, scoreboard) · Alt+Shift+C artist cue mix (on, phone) ·
  Alt+Shift+L lyrics (pads, learned sections, typing saves) · Alt+Shift+P teleprompter (follows the bar, Esc closes only it) ·
  Alt+Shift+I playlist import · DJ view: Alt+Shift+A automix (sends the queue), Alt+Shift+M controller (layouts, MIDI learn)
- the new shortcuts are in ACTIONS once each and don't clash; nothing overlaps with every card open

    python tests/ui_crate_session.py [--shots]     # from the repo root; exits 1 on any failure
"""
import asyncio, json, os, subprocess, sys, time
from playwright.async_api import async_playwright

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
UI = os.path.join(ROOT, 'UI')
SHOTS = os.path.join(ROOT, "tests", "out") if "--shots" in sys.argv else None
MOCK = """window.__ls={};window.__sent=[];window.__JUCE__={backend:{addEventListener(n,f){(window.__ls[n]=window.__ls[n]||[]).push(f)},emitEvent(n,d){window.__sent.push([n,d])},removeEventListener(){}},initialisationData:{}};
window.__push=(n,d)=>(window.__ls[n]||[]).forEach(f=>{try{f(d)}catch(e){}});"""
ITEMS = {"folders": ["E:/Beats"], "items": [
    {"p": f"E:/Beats/b{i}.wav", "n": f"Beat {i}", "f": "Beats", "ok": True, "bpm": 90.0 + i, "k": i % 24, "len": 180.0, "st": 0, "lufs": -10, "tb": [0] * 8, "ch": [0] * 12, "th": [0.5] * 160, "cu": [-1] * 4}
    for i in range(1, 7)]}

def sent(cmds, cmd):
    return [d for n, d in cmds if n == 'crate' and isinstance(d, dict) and d.get('cmd') == cmd]

def tele(extra):
    base = {"path": "E:/Beats/b1.wav", "name": "Beat 1", "running": True, "bpmHost": 90, "ppq": 0, "beatsPerBar": 4, "songBars": 30, "vocalHook": 12,
            "sess": {"automix": {"on": False}, "hum": {}, "rescue": {"on": False, "minutes": 0}, "battle": {}, "cue": {"on": False}, "midi": {"on": False}}}
    for k, v in extra.items():
        if k == "sess": base["sess"].update(v)
        else: base[k] = v
    return "__push('telemetry', {crate: " + json.dumps(base) + "})"

OVERLAP = """((sel) => { const els = [...document.querySelectorAll(sel)].filter(e => e.offsetParent && e.getBoundingClientRect().width > 0);
  const r = els.map(e => [e, e.getBoundingClientRect()]); const out = [];
  for (let i = 0; i < r.length; i++) for (let j = i + 1; j < r.length; j++) { const [a, A] = r[i], [c, C] = r[j]; if (a.contains(c) || c.contains(a)) continue;
    const w = Math.min(A.right, C.right) - Math.max(A.left, C.left), h = Math.min(A.bottom, C.bottom) - Math.max(A.top, C.top); if (w > 2 && h > 2) out.push((a.textContent || a.id).trim().slice(0, 24) + ' / ' + (c.textContent || c.id).trim().slice(0, 24)); }
  return out.slice(0, 6); })"""

async def main():
    if SHOTS: os.makedirs(SHOTS, exist_ok=True)
    srv = subprocess.Popen([sys.executable, "-m", "http.server", "8769"], cwd=UI, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL); time.sleep(1)
    fails = []
    try:
        async with async_playwright() as p:
            b = await p.chromium.launch()
            pg = await b.new_page(viewport={'width': 1400, 'height': 900}); await pg.add_init_script(MOCK)
            errs = []; pg.on("pageerror", lambda e: errs.append(str(e)))
            await pg.goto("http://localhost:8769/index.html?module=The%20Crate"); await pg.wait_for_timeout(1200)
            await pg.evaluate("__push('paramState', {ui:{}, values:{}})"); await pg.wait_for_timeout(600)
            await pg.evaluate("document.querySelectorAll('.modal.open').forEach(m => m.classList.remove('open')); openCrate()"); await pg.wait_for_timeout(300)
            await pg.evaluate(f"__push('crateList', {json.dumps(ITEMS)})")
            await pg.evaluate(tele({})); await pg.wait_for_timeout(200)
            focus = "document.getElementById('crList').focus()"

            # ---- shortcuts: once each, no clashes
            dup = await pg.evaluate("""(() => { const want = ['Alt+Shift+H','Alt+Shift+R','Alt+Shift+B','Alt+Shift+C','Alt+Shift+L','Alt+Shift+P','Alt+Shift+I','Alt+Shift+A','Alt+Shift+M'];
              return want.filter(k => ACTIONS.filter(a => a[1] === k).length !== 1); })()""")
            if dup: fails.append(f"shortcuts missing or doubled in ACTIONS: {dup}")
            sheet = await pg.evaluate("document.getElementById('manualModal').textContent")
            if 'hum / beatbox search' not in sheet or 'automix' not in sheet: fails.append("session tools missing from the shortcut sheet")

            # ---- hum search
            await pg.evaluate("window.__sent.length = 0; " + focus); await pg.keyboard.press("Alt+Shift+KeyH"); await pg.wait_for_timeout(120)
            hs = sent(await pg.evaluate("__sent"), 'hum')
            if not hs or hs[0]['args'].get('what') != 'record': fails.append(f"Alt+Shift+H did not start listening ({hs})")
            if not await pg.evaluate("getComputedStyle(document.getElementById('crHumCard')).display !== 'none'"): fails.append("hum card not shown")
            await pg.evaluate(tele({"sess": {"hum": {"listening": True, "sec": 6, "heard": 2}}})); await pg.wait_for_timeout(100)
            if '4.0 s' not in await pg.evaluate("document.getElementById('crHumGo').textContent"): fails.append("hum countdown not shown")
            res = [{"p": "E:/Beats/b3.wav", "n": "Beat 3", "score": 88, "rhythm": 80, "melody": 93, "tempo": 99}, {"p": "E:/Beats/b5.wav", "n": "Beat 5", "score": 40, "rhythm": 50, "melody": 30, "tempo": 60}]
            await pg.evaluate(tele({"sess": {"hum": {"results": res, "note": "Matched on melody and rhythm"}}})); await pg.wait_for_timeout(100)
            await pg.evaluate("window.__sent.length = 0"); await pg.click("#crHumRes [data-hp='E:/Beats/b3.wav']"); await pg.wait_for_timeout(80)
            pl = sent(await pg.evaluate("__sent"), 'play')
            if not pl or pl[0].get('path') != 'E:/Beats/b3.wav': fails.append("clicking a hum result didn't play it")

            # ---- never miss a take
            await pg.evaluate("window.__sent.length = 0; " + focus); await pg.keyboard.press("Alt+Shift+KeyR"); await pg.wait_for_timeout(100)
            if sent(await pg.evaluate("__sent"), 'rescue'): fails.append("Alt+Shift+R saved while the buffer is off")
            if not await pg.evaluate("getComputedStyle(document.getElementById('crRescueCard')).display !== 'none'"): fails.append("rescue card not opened when off")
            await pg.select_option("#crRescueMin", "2"); await pg.wait_for_timeout(80)
            rs = sent(await pg.evaluate("__sent"), 'rescue')
            if not rs or rs[-1]['args'] != {'what': 'set', 'minutes': 2}: fails.append(f"KEEP 2 min not sent ({rs})")
            await pg.evaluate(tele({"sess": {"rescue": {"on": True, "minutes": 2, "kept": 75}}})); await pg.wait_for_timeout(80)
            await pg.evaluate("window.__sent.length = 0; " + focus); await pg.keyboard.press("Alt+Shift+KeyR"); await pg.wait_for_timeout(80)
            rs = sent(await pg.evaluate("__sent"), 'rescue')
            if not rs or rs[0]['args'] != {'what': 'save', 'sec': 0}: fails.append(f"Alt+Shift+R did not save the last take ({rs})")
            if '1:15 kept' not in await pg.evaluate("document.getElementById('crRescueState').textContent"): fails.append("kept time not shown")

            # ---- blind battle
            await pg.evaluate("crShortlist = ['E:/Beats/b2.wav', 'E:/Beats/b4.wav', 'E:/Beats/b6.wav']; window.__sent.length = 0; " + focus)
            await pg.keyboard.press("Alt+Shift+KeyB"); await pg.wait_for_timeout(80)
            await pg.click("#crBattleSetup button"); await pg.wait_for_timeout(80)
            bs = sent(await pg.evaluate("__sent"), 'battle')
            if not bs or bs[0]['args'].get('what') != 'start' or len(bs[0]['args'].get('paths', [])) != 3: fails.append(f"battle start didn't send the shortlist ({bs})")
            await pg.evaluate(tele({"name": "Beat A", "path": "battle:A", "sess": {"battle": {"active": True, "n": 3, "letter": 0, "round": 0, "rounds": 3, "bars": 8, "auto": True}}})); await pg.wait_for_timeout(120)
            live = await pg.evaluate("document.getElementById('crBattleLive').textContent")
            if '♥ C' not in live or 'ROUND 1/3' not in live: fails.append(f"battle letters / votes not shown ({live!r})")
            names = await pg.evaluate("document.getElementById('crateModal').textContent")
            if 'Beat 2' in await pg.evaluate("document.getElementById('crBattleCard').textContent"): fails.append("battle card gives a beat name away")
            await pg.evaluate("window.__sent.length = 0"); await pg.click("#crBattleLive button:has-text('♥ B')"); await pg.wait_for_timeout(80)
            bs = sent(await pg.evaluate("__sent"), 'battle')
            if not bs or bs[0]['args'] != {'what': 'vote', 'letter': 1}: fails.append(f"vote for B not sent ({bs})")
            sb = [{"name": "Beat 4", "votes": 2, "path": "E:/Beats/b4.wav"}, {"name": "Beat 2", "votes": 1, "path": "E:/Beats/b2.wav"}, {"name": "Beat 6", "votes": 0, "path": "E:/Beats/b6.wav"}]
            await pg.evaluate(tele({"sess": {"battle": {"active": False, "finished": True, "n": 3, "round": 3, "rounds": 3, "scoreboard": sb, "tie": False, "file": "Battle.txt"}}})); await pg.wait_for_timeout(120)
            board = await pg.evaluate("document.getElementById('crBattleBoard').textContent")
            if 'WINNER' not in board or '1. Beat 4 · 2' not in board: fails.append(f"scoreboard not shown ({board!r})")

            # ---- cue mix
            await pg.evaluate("window.__sent.length = 0; " + focus); await pg.keyboard.press("Alt+Shift+KeyC"); await pg.wait_for_timeout(80)
            await pg.click("#crCueOn"); await pg.click("#crCuePhone"); await pg.wait_for_timeout(80)
            cs = [x['args'] for x in sent(await pg.evaluate("__sent"), 'cue')]
            if {'on': True} not in cs or {'phone': True} not in cs: fails.append(f"cue on / phone not sent ({cs})")
            await pg.evaluate(tele({"sess": {"cue": {"on": True, "aux": False, "phone": True, "url": "http://192.168.1.5:47800/c/abc/", "beat": 0, "vocal": -3, "click": -60, "reverb": 0.2}}})); await pg.wait_for_timeout(80)
            ct = await pg.evaluate("document.getElementById('crCueState').textContent")
            if 'second output' not in ct or '/c/abc/' not in ct: fails.append(f"cue state not honest about the output / phone link ({ct!r})")

            # ---- lyrics + teleprompter
            await pg.evaluate("window.__sent.length = 0; " + focus); await pg.keyboard.press("Alt+Shift+KeyL"); await pg.wait_for_timeout(120)
            ly = sent(await pg.evaluate("__sent"), 'lyrics')
            if not ly or ly[0].get('key') != 'song': fails.append(f"lyrics pad not asked for ({ly})")
            lyr = {"key": "song", "text": "[Verse]\nfirst line\n[Hook]\nhook line", "sections": [{"label": "Intro", "bar": 1, "bars": 4, "hook": False}, {"label": "Verse 1", "bar": 5, "bars": 8, "hook": False}, {"label": "Hook 1", "bar": 13, "bars": 4, "hook": True}],
                   "lines": [{"t": "Verse", "bar": 5, "m": True}, {"t": "first line", "bar": 5, "m": False}, {"t": "Hook", "bar": 13, "m": True}, {"t": "hook line", "bar": 13, "m": False}]}
            await pg.evaluate(f"__push('crateLyrics', {json.dumps(lyr)})"); await pg.wait_for_timeout(80)
            if await pg.evaluate("document.getElementById('crLyrText').value") != lyr["text"]: fails.append("lyrics text not shown")
            if await pg.evaluate("document.querySelectorAll('#crLyrSecs [data-lsec]').length") != 3: fails.append("learned sections not shown as chips")
            await pg.evaluate("window.__sent.length = 0"); await pg.click("#crLyrText"); await pg.keyboard.press("End"); await pg.keyboard.type("\nmore"); await pg.wait_for_timeout(600)
            ly = [x for x in sent(await pg.evaluate("__sent"), 'lyrics') if 'text' in x]
            if not ly or not ly[-1]['text'].endswith('more'): fails.append("typing lyrics did not save")
            await pg.evaluate(focus); await pg.keyboard.press("Alt+Shift+KeyP"); await pg.wait_for_timeout(150)
            await pg.evaluate(f"__push('crateLyrics', {json.dumps(lyr)})")
            await pg.evaluate(tele({"ppq": 13 * 4 - 2})); await pg.wait_for_timeout(450)   # bar 13.5 -> the hook line
            cur = await pg.evaluate("[...document.querySelectorAll('#crPromptLines [data-pl]')].filter(d => d.style.color === 'rgb(255, 255, 255)').map(d => d.textContent)")
            if not cur or not cur[0].startswith('hook line'): fails.append(f"teleprompter doesn't follow the bar ({cur})")
            if SHOTS: await pg.screenshot(path=os.path.join(SHOTS, "crate_teleprompter.png"))
            await pg.keyboard.press("Escape"); await pg.wait_for_timeout(100)
            if await pg.evaluate("document.getElementById('crPromptModal').classList.contains('open')"): fails.append("Esc did not close the teleprompter")
            if not await pg.evaluate("crOpen"): fails.append("Esc on the teleprompter closed the Crate too")

            # ---- import
            await pg.evaluate("window.__sent.length = 0; " + focus); await pg.keyboard.press("Alt+Shift+KeyI"); await pg.wait_for_timeout(80)
            if not sent(await pg.evaluate("__sent"), 'importPl'): fails.append("Alt+Shift+I did not open the import")

            # ---- nothing overlaps with every card open
            await pg.evaluate("crHumOpen = crRescueOpen = crCueOpen = crLyrOpen = true; crBattleOpen = true")
            await pg.evaluate(tele({"sess": {"hum": {"results": res}, "rescue": {"on": True, "minutes": 2, "kept": 75, "last": "Beat 1 - bar 17 - 2026-12-04 10-00-00.wav"},
                                              "battle": {"active": True, "n": 8, "letter": 3, "round": 1, "rounds": 3, "bars": 8, "auto": False},
                                              "cue": {"on": True, "aux": True, "phone": True, "url": "http://192.168.1.5:47800/c/0123456789abcdef0123456789abcdef/"}}})); await pg.wait_for_timeout(200)
            if SHOTS: await pg.screenshot(path=os.path.join(SHOTS, "crate_session_tools.png"))
            ov = await pg.evaluate(OVERLAP + "('#crDecks .cr-btns > *, #crBattleLive > *, #crHumRes > *, #crLyrCard > div > *')")
            if ov: fails.append("overlap in the Crate deck: " + "; ".join(ov))

            # ---- DJ: automix + controller
            await pg.evaluate("crSetLayout('dj')"); await pg.wait_for_timeout(250)
            await pg.evaluate("window.__sent.length = 0; " + focus); await pg.keyboard.press("Alt+Shift+KeyA"); await pg.wait_for_timeout(100)
            am = sent(await pg.evaluate("__sent"), 'automix')
            if not am or not am[0]['args'].get('on') or len(am[0]['args'].get('queue', [])) < 3: fails.append(f"Alt+Shift+A did not start automix with a queue ({am})")
            await pg.evaluate(tele({"sess": {"automix": {"on": True, "live": 0, "progress": 0.4, "bpm": 92, "queued": 6, "next": 2, "nextName": "Beat 3", "startBar": 33, "liveBar": 35}}})); await pg.wait_for_timeout(100)
            ast = await pg.evaluate("document.getElementById('djAutoState').textContent")
            if 'blending 40%' not in ast or not await pg.evaluate("document.getElementById('djAuto').checked"): fails.append(f"automix state not shown ({ast!r})")
            await pg.evaluate("window.__sent.length = 0; " + focus); await pg.keyboard.press("Alt+Shift+KeyM"); await pg.wait_for_timeout(100)
            if not [x for x in sent(await pg.evaluate("__sent"), 'djMidi') if x['args'].get('what') == 'state']: fails.append("Alt+Shift+M did not ask for the controller state")
            ctl = {"on": True, "name": "2-deck controller (standard layout)", "presets": ["2-deck controller (standard layout)", "2-deck controller (one channel)", "Mixer + pad controller"], "learning": "",
                   "targets": [{"id": "a.play", "name": "Deck A play / pause", "bind": "note 16 ch 1"}, {"id": "b.sync", "name": "Deck B sync", "bind": ""}, {"id": "xfade", "name": "Crossfader", "bind": "CC 8 ch 3"}]}
            await pg.evaluate(f"__push('crateDjMidi', {json.dumps(ctl)})"); await pg.wait_for_timeout(100)
            if await pg.evaluate("document.querySelectorAll('#djCtlPreset option').length") != 4: fails.append("controller layouts not listed")
            await pg.evaluate("window.__sent.length = 0"); await pg.click("#djCtlList button:has-text('LEARN') >> nth=1"); await pg.wait_for_timeout(80)
            ln = [x['args'] for x in sent(await pg.evaluate("__sent"), 'djMidi')]
            if {'what': 'learn', 'target': 'b.sync'} not in ln: fails.append(f"LEARN not sent ({ln})")
            await pg.select_option("#djCtlPreset", "2"); await pg.wait_for_timeout(80)
            if {'what': 'preset', 'index': 2} not in [x['args'] for x in sent(await pg.evaluate("__sent"), 'djMidi')]: fails.append("layout pick not sent")
            if SHOTS: await pg.screenshot(path=os.path.join(SHOTS, "crate_dj_automix.png"))
            ov = await pg.evaluate(OVERLAP + "('#djAutoCard > *, #djCtlCard > *, #djCtlList > div > *, .dj-mixer > div > *')")
            if ov: fails.append("overlap in the DJ automix / controller cards: " + "; ".join(ov))
            if errs: fails.append("page errors: " + "; ".join(errs[:3]))
            await b.close()
    finally:
        srv.terminate()
    if fails:
        print("FAIL\n  " + "\n  ".join(fails)); sys.exit(1)
    print("OK: hum search, never miss a take, blind battle, cue mix, lyrics + teleprompter, import, automix and the controller work in the Crate UI")

asyncio.run(main())
