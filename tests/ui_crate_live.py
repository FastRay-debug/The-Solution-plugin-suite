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
            # FAST / CLEAN
            await pg.evaluate("window.__sent.length = 0; document.getElementById('crList').focus()")
            await pg.evaluate("__push('telemetry', {crate: {path: 'E:/Beats/b1.wav', running: true, stemsReady: true, stemsUsed: 0, aiStems: false, aiSetup: true}})"); await pg.wait_for_timeout(150)
            await pg.keyboard.press("Shift+S"); await pg.wait_for_timeout(150)
            if await pg.evaluate("state.crate_stem_mode") != 1: fails.append("Shift+S did not pick CLEAN")
            if await pg.evaluate("state.crate_stems") != 1: fails.append("Shift+S turned stems off")
            if not await pg.evaluate("getComputedStyle(document.getElementById('crAiSetup')).display !== 'none'"): fails.append("SET UP AI STEMS not offered when CLEAN isn't set up")
            if 'CLEAN' not in await pg.evaluate("document.getElementById('crStemMode').textContent"): fails.append("the mode button does not say CLEAN")
            await pg.click("#crAiSetup"); await pg.wait_for_timeout(100)
            if not sent(await pg.evaluate("__sent"), 'aiSetup'): fails.append("SET UP AI STEMS did not ask the plugin to run the setup")
            await pg.evaluate("__push('telemetry', {crate: {path: 'E:/Beats/b1.wav', running: true, stemsBusy: true, stemsProgress: 63, aiStems: true, aiSetup: true}})"); await pg.wait_for_timeout(150)
            info = await pg.evaluate("document.getElementById('crStemInfo').textContent")
            if 'AI' not in info or '63' not in info: fails.append(f"AI split progress not shown ({info!r})")
            if await pg.evaluate("getComputedStyle(document.getElementById('crAiSetup')).display !== 'none'"): fails.append("SET UP still shown once AI stems are set up")
            await pg.evaluate("__push('telemetry', {crate: {path: 'E:/Beats/b1.wav', running: true, stemsReady: true, stemsUsed: 0, stemsNote: 'the AI split failed - using FAST', aiStems: true}})"); await pg.wait_for_timeout(150)
            info = await pg.evaluate("document.getElementById('crStemInfo').textContent")
            if 'FAST' not in info or 'failed' not in info: fails.append(f"the fallback reason is not shown ({info!r})")
            await pg.click("#crStemCache", modifiers=["Shift"]); await pg.wait_for_timeout(100)
            if not sent(await pg.evaluate("__sent"), 'stemCacheClear'): fails.append("Shift+click SAVED did not clear the cache")
            await pg.keyboard.press("Shift+S"); await pg.wait_for_timeout(100)
            if await pg.evaluate("state.crate_stem_mode") != 0: fails.append("Shift+S did not go back to FAST")

            # ---- sliding the beat and the vocal, snapped to SNAP
            await pg.evaluate("__push('crateList', {folders: ['E:/Beats'], items: [{p: 'E:/Beats/b1.wav', n: 'b1', ok: true, bpm: 92, k: 0, len: 120, lufs: -9, st: 0, th: Array(160).fill(0.5), db: 0}]})")
            await pg.evaluate("__push('telemetry', {crate: {path: 'E:/Beats/b1.wav', running: true, bpmHost: 92, beatsPerBar: 4, ppq: 8, takeName: 'Full vocal', takePath: 'E:/Vocals/Song B/Full vocal.wav', takeOn: true, takeSec: 60, takePpq: 0}})")
            await pg.evaluate("__push('crateTakePeaks', {path: 'E:/Vocals/Song B/Full vocal.wav', peaks: Array(600).fill(0).map((_, i) => Math.abs(Math.sin(i / 9)))})"); await pg.wait_for_timeout(300)
            async def drag(sel, dx, mods=None):
                r = await pg.evaluate(f"(() => {{ const b = document.querySelector('{sel}').getBoundingClientRect(); return [b.x + b.width / 2, b.y + b.height / 2]; }})()")
                if mods: await pg.keyboard.down(mods)
                await pg.mouse.move(*r); await pg.mouse.down(); await pg.mouse.move(r[0] + dx, r[1], steps=10); await pg.mouse.up()
                if mods: await pg.keyboard.up(mods)
                await pg.wait_for_timeout(120)
            await pg.evaluate("crSetParam('crate_offset_beats', 0); crSetParam('crate_offset_ms', 0); crSetSnap('b:1', true)")
            await drag('#crWave', 60)
            ob = await pg.evaluate("state.crate_offset_beats")
            if not (ob and ob > 0 and abs(ob - round(ob)) < 1e-9): fails.append(f"beat slide right with 1-beat snap gave {ob} (want a whole number of beats later)")
            await pg.evaluate("crSetParam('crate_offset_beats', 0); crSetSnap('ms:5', true)")
            await drag('#crWave', -3)
            om = await pg.evaluate("state.crate_offset_ms")
            if not (om and om > 0 and abs(om / 5 - round(om / 5)) < 1e-6): fails.append(f"beat slide left with 5 ms snap gave offset {om} ms (want a positive multiple of 5 = earlier)")
            if await pg.evaluate("state.crate_offset_beats") != 0: fails.append("ms slide moved whole beats")
            await pg.evaluate("crSetSnap('b:4', true); window.__sent.length = 0")
            if await pg.evaluate("getComputedStyle(document.getElementById('crTakeWave')).display") == 'none': fails.append("vocal strip not shown with a take loaded")
            await drag('#crTakeWave', 300)
            pq = await pg.evaluate("__sent.filter(x => x[1] && x[1].cmd === 'takeSetPpq').map(x => x[1].ppq)")
            if not pq or not all(abs(v / 4 - round(v / 4)) < 1e-9 for v in pq) or pq[-1] <= 0: fails.append(f"vocal slide with 1-bar snap sent {pq[-3:] if pq else pq}")
            await pg.evaluate("document.getElementById('crList').focus()"); await pg.keyboard.press("Shift+G")
            if await pg.evaluate("crSnap") != 'ms:1': fails.append("Shift+G did not step the snap size")
            if not await pg.evaluate("__sent.some(x => x[0] === 'setUiProp' && x[1].key === 'crateSnap')"): fails.append("snap size not saved")
            if SHOTS: await pg.screenshot(path=os.path.join(SHOTS, "crate_slide.png"))

            # ---- video: load one, it follows the song; then a promo clip is recorded and sent to the plugin to save
            await pg.evaluate("""(async () => {
              const c = document.createElement('canvas'); c.width = 320; c.height = 180; const g = c.getContext('2d');
              const rec = new MediaRecorder(c.captureStream(30), { mimeType: 'video/webm' }), parts = [];
              rec.ondataavailable = e => parts.push(e.data); const done = new Promise(r => rec.onstop = r); rec.start();
              const t0 = performance.now(); await new Promise(r => { const f = () => { const t = performance.now() - t0; g.fillStyle = `hsl(${t / 5 % 360},70%,50%)`; g.fillRect(0, 0, 320, 180); if (t > 2600) r(); else setTimeout(f, 33); }; f(); });
              rec.stop(); await done; window.__testVid = new File(parts, 'test clip.webm', { type: 'video/webm' });
            })()""")
            await pg.evaluate("crVidLoad(window.__testVid)"); await pg.wait_for_timeout(800)
            if await pg.evaluate("document.getElementById('crVidPanel').style.display") == 'none': fails.append("video panel did not open")
            if 'test clip' not in await pg.evaluate("document.getElementById('crVidName').textContent"): fails.append("video name not shown")
            await pg.evaluate("__push('telemetry', {crate: {path: 'E:/Beats/b1.wav', running: false, bpmHost: 120, beatsPerBar: 4, ppq: 2}})"); await pg.wait_for_timeout(600)
            vt = await pg.evaluate("crVidEl().currentTime")
            if abs(vt - 1.0) > 0.2: fails.append(f"stopped at beat 2 of a 120 BPM song the video should sit at 1.0 s, it's at {vt:.2f}")
            await pg.evaluate("crVidSetBar(2)"); await pg.wait_for_timeout(400)
            vt2 = await pg.evaluate("crVidEl().currentTime")
            if vt2 > 0.05: fails.append(f"with the video starting at bar 2, beat 2 should show its first frame (got {vt2:.2f})")
            await pg.evaluate("crVidSetBar(1)")
            # the plugin side, mocked: a 3 s WAV for the sound, and a 'saved' answer when the last piece arrives
            await pg.evaluate("""(() => {
              const sr = 48000, n = sr * 3, b = new ArrayBuffer(44 + n * 4), d = new DataView(b), w = (o, s) => [...s].forEach((ch, i) => d.setUint8(o + i, ch.charCodeAt(0)));
              w(0, 'RIFF'); d.setUint32(4, 36 + n * 4, true); w(8, 'WAVE'); w(12, 'fmt '); d.setUint32(16, 16, true); d.setUint16(20, 1, true); d.setUint16(22, 2, true); d.setUint32(24, sr, true); d.setUint32(28, sr * 4, true); d.setUint16(32, 4, true); d.setUint16(34, 16, true); w(36, 'data'); d.setUint32(40, n * 4, true);
              for (let i = 0; i < n; i++) { const v = Math.round(8000 * Math.sin(2 * Math.PI * 110 * i / sr)); d.setInt16(44 + i * 4, v, true); d.setInt16(46 + i * 4, v, true); }
              const url = URL.createObjectURL(new Blob([b], { type: 'audio/wav' })), be = window.__JUCE__.backend, orig = be.emitEvent.bind(be);
              window.__clipBytes = 0; window.__clipHead = '';
              be.emitEvent = (name, data) => { orig(name, data);
                if (name === 'crate' && data.cmd === 'clipRender') setTimeout(() => __push('crateClipAudio', { url, error: '' }), 50);
                if (name === 'crate' && data.cmd === 'clipData') { const bin = atob(data.data); window.__clipBytes += bin.length; (window.__clipAll = data.part === 0 ? [] : (window.__clipAll || [])).push(data.data); if (data.part === 0) window.__clipHead = [...bin.slice(0, 4)].map(c => c.charCodeAt(0).toString(16).padStart(2, '0')).join(''); window.__clipExt = data.ext;
                  if (data.part === data.parts - 1) setTimeout(() => __push('crateClipSaved', { ok: true, file: data.name + '.' + data.ext }), 50); } };
            })()""")
            await pg.evaluate("crClipOpen()"); await pg.wait_for_timeout(200)
            if not await pg.evaluate("document.getElementById('crClipModal').classList.contains('open')"): fails.append("promo clip window did not open")
            await pg.select_option("#clLen", "custom"); await pg.fill("#clLenCustom", "3"); await pg.fill("#clText", "prod. Test Name")
            await pg.click("#clGo")
            for _ in range(60):
                await pg.wait_for_timeout(500)
                st = await pg.evaluate("document.getElementById('clStatus').textContent")
                if st.startswith('✓') or st.startswith('▤'): break
            if not st.startswith('✓ Saved'): fails.append(f"promo clip did not finish: {st!r}")
            nb, head, ext = await pg.evaluate("[window.__clipBytes, window.__clipHead, window.__clipExt]")
            if nb < 20000 or not (head == '1a45dfa3' or ext == 'mp4'): fails.append(f"promo clip file looks wrong: {nb} bytes, starts {head}, .{ext}")
            print(f"  promo clip: {nb} bytes .{ext} · {st}")
            if 'faster than real time' not in st: fails.append(f"promo clip was not made faster than real time: {st!r}")
            import base64, json as _j, subprocess as _sp, tempfile
            parts = await pg.evaluate("window.__clipAll || []")
            data = b''.join(base64.b64decode(x) for x in parts)
            cf = os.path.join(SHOTS or tempfile.gettempdir(), "crate_clip." + ext); open(cf, 'wb').write(data)
            try:
                pr = _j.loads(_sp.run(["ffprobe", "-v", "error", "-show_streams", "-show_format", "-of", "json", cf], capture_output=True, text=True, timeout=60).stdout or '{}')
                kinds = sorted(x.get('codec_type') for x in pr.get('streams', []))
                dur = float(pr.get('format', {}).get('duration', 0))
                v = next((x for x in pr.get('streams', []) if x.get('codec_type') == 'video'), {})
                print(f"  ffprobe: {kinds} {v.get('codec_name')} {v.get('width')}x{v.get('height')} {dur:.2f} s, frames {v.get('nb_frames')}")
                if kinds != ['audio', 'video']: fails.append(f"promo clip file should have sound and picture, has {kinds}")
                if abs(dur - 3.0) > 0.25: fails.append(f"promo clip should be 3 s long, is {dur:.2f} s")
                if v.get('width') != 1080 or v.get('height') != 1920: fails.append(f"promo clip should be 1080x1920, is {v.get('width')}x{v.get('height')}")
                dec = _sp.run(["ffmpeg", "-v", "error", "-i", cf, "-f", "null", "-"], capture_output=True, text=True, timeout=120)
                if dec.returncode != 0 or dec.stderr.strip(): fails.append(f"promo clip doesn't decode cleanly: {dec.stderr.strip()[:300]}")
            except FileNotFoundError: print("  (no ffprobe here: file check skipped)")
            if SHOTS: await pg.screenshot(path=os.path.join(SHOTS, "crate_video.png"))
            await pg.evaluate("document.getElementById('crClipModal').classList.remove('open')")

            # ---- Simple / Pro (P), A/B (Q), tags (T), undo everything (Ctrl+Z), export pack
            await pg.evaluate("document.getElementById('crList').focus()")
            await pg.keyboard.press("p"); await pg.wait_for_timeout(150)
            simple = await pg.evaluate("[document.getElementById('crateModal').classList.contains('cr-simple'), getComputedStyle(document.getElementById('crStemRow')).display, getComputedStyle(document.querySelector('.cr-big')).display]")
            if not (simple[0] and simple[1] == 'none' and simple[2] != 'none'): fails.append(f"P did not switch to the Simple view {simple}")
            if SHOTS: await pg.screenshot(path=os.path.join(SHOTS, "crate_simple.png"))
            await pg.keyboard.press("p"); await pg.wait_for_timeout(150)
            if await pg.evaluate("document.getElementById('crateModal').classList.contains('cr-simple')"): fails.append("P did not switch back to Pro")
            if not await pg.evaluate("__sent.some(x => x[0] === 'setUiProp' && x[1].key === 'crateView')"): fails.append("view choice not remembered")
            await pg.evaluate("__push('crateList', {folders: ['E:/Beats'], items: [{p: 'E:/Beats/b1.wav', n: 'b1', ok: true, bpm: 92, k: 0, len: 120, lufs: -9, st: 0, th: [], tb: [.4,.4,.4,.4,.4,.4,.5,.4], ch: Array(12).fill(.3)}, {p: 'E:/Beats/b2.wav', n: 'b2', ok: true, bpm: 92, k: 0, len: 120, lufs: -9, st: 0, th: [], tg: 'dark, bouncy', tb: [.4,.4,.4,.4,.4,.4,.5,.4], ch: Array(12).fill(.3)}]})")
            await pg.evaluate("crHist = ['E:/Beats/b2.wav']; window.__sent.length = 0; document.getElementById('crList').focus()")
            await pg.keyboard.press("q"); await pg.wait_for_timeout(100)
            ab = await pg.evaluate("__sent.filter(x => x[1] && x[1].cmd === 'play').map(x => x[1])")
            if not ab or ab[-1].get('path') != 'E:/Beats/b2.wav' or not ab[-1].get('now'): fails.append(f"Q (A/B) did not flip to the last beat now: {ab}")
            await pg.evaluate("crRender()")
            if await pg.evaluate("document.querySelectorAll('#crTags [data-tag]').length") < 2: fails.append("tag chips not shown")
            await pg.click("#crTags [data-tag='dark']"); await pg.wait_for_timeout(100)
            if await pg.evaluate("crVisible().length") != 1: fails.append("tag chip did not filter the list")
            await pg.click("#crTags [data-tag='dark']")
            await pg.evaluate("document.getElementById('crList').focus(); window.__sent.length = 0"); await pg.keyboard.press("t"); await pg.wait_for_timeout(150)
            await pg.fill("#crNoTags", "Gospel, Hard"); await pg.evaluate("crNotesSave()")
            tg = await pg.evaluate("__sent.filter(x => x[1] && x[1].cmd === 'tags').map(x => x[1].tags)")
            if tg != ['gospel, hard']: fails.append(f"T + save did not store the tags: {tg}")
            await pg.evaluate("crSetParam('crate_offset_beats', 0)"); await pg.wait_for_timeout(1500)
            await pg.evaluate("crSetParam('crate_offset_beats', 4)"); await pg.wait_for_timeout(900)
            await pg.evaluate("document.getElementById('crList').focus()"); await pg.keyboard.press("Control+z"); await pg.wait_for_timeout(200)
            if await pg.evaluate("state.crate_offset_beats") != 0: fails.append("Ctrl+Z did not undo the nudge")
            await pg.keyboard.press("Control+Shift+z"); await pg.wait_for_timeout(200)
            if await pg.evaluate("state.crate_offset_beats") != 4: fails.append("Ctrl+Shift+Z did not redo the nudge")
            await pg.evaluate("window.__sent.length = 0"); await pg.click("text=📦 PACK")
            if not await pg.evaluate("__sent.some(x => x[1] && x[1].cmd === 'exportPack')"): fails.append("📦 PACK did not ask for a pack")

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
    print("OK: vocal library, stems, sliding, video, promo clips, Simple/Pro, A/B, tags, undo and packs work in the Crate UI")

asyncio.run(main())
