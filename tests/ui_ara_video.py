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
            # ---------- video tools in The Crate's clip maker
            pg = await page(b, "The Crate", 1242, 736)
            items = [{"p": "E:/Beats/b1.wav", "n": "Night Drive", "bpm": 120, "k": 21, "tg": "dark, bouncy", "pr": "Dat Boy Fast", "len": 120},
                     {"p": "E:/Beats/b2.wav", "n": "Gold Chains", "bpm": 120, "k": 5, "tg": "soul", "len": 100}]
            await pg.evaluate(f"openCrate(); __push('crateList', {{items: {json.dumps(items)}, folders: ['E:/Beats']}}); crShortlist = ['E:/Beats/b1.wav', 'E:/Beats/b2.wav']")
            await pg.evaluate("__push('telemetry', {crate: {path: 'E:/Beats/b1.wav', running: false, bpmHost: 120, beatsPerBar: 4, ppq: 0}})"); await pg.wait_for_timeout(400)
            # two pieces of wide footage: A is red with a white box on the right, B is blue
            await pg.evaluate("""(async () => {
              const mk = async (hue, box) => { const c = document.createElement('canvas'); c.width = 640; c.height = 360; const g = c.getContext('2d');
                const rec = new MediaRecorder(c.captureStream(30), { mimeType: 'video/webm' }), parts = []; rec.ondataavailable = e => parts.push(e.data);
                const done = new Promise(r => rec.onstop = r); rec.start(); const t0 = performance.now();
                await new Promise(r => { const f = () => { const t = performance.now() - t0; g.fillStyle = `hsl(${hue},80%,45%)`; g.fillRect(0, 0, 640, 360);
                  if (box) { g.fillStyle = '#fff'; g.fillRect(470 + 20 * Math.sin(t / 150), 120, 90, 120); } if (t > 4200) r(); else setTimeout(f, 33); }; f(); });
                rec.stop(); await done; return new File(parts, (box ? 'red' : 'blue') + '.webm', { type: 'video/webm' }); };
              window.__footA = await mk(0, true); window.__footB = await mk(225, false);
            })()""")
            await pg.evaluate("crVidLoad(window.__footA); crFootAdd([window.__footB])"); await pg.wait_for_timeout(800)
            # the plug-in side, mocked: a 3 s sound + its analysis (the analysis itself is tested in SuiteTests), saved pieces kept
            await pg.evaluate("""(() => {
              const sr = 48000, n = sr * 3, buf = new ArrayBuffer(44 + n * 4), d = new DataView(buf), w = (o, s) => [...s].forEach((ch, i) => d.setUint8(o + i, ch.charCodeAt(0)));
              w(0, 'RIFF'); d.setUint32(4, 36 + n * 4, true); w(8, 'WAVE'); w(12, 'fmt '); d.setUint32(16, 16, true); d.setUint16(20, 1, true); d.setUint16(22, 2, true); d.setUint32(24, sr, true); d.setUint32(28, sr * 4, true); d.setUint16(32, 4, true); d.setUint16(34, 16, true); w(36, 'data'); d.setUint32(40, n * 4, true);
              for (let i = 0; i < n; i++) { const v = Math.round(8000 * Math.sin(2 * Math.PI * 110 * i / sr) * Math.exp(-(i % 24000) / 6000)); d.setInt16(44 + i * 4, v, true); d.setInt16(46 + i * 4, v, true); }
              const url = URL.createObjectURL(new Blob([buf], { type: 'audio/wav' })), be = window.__JUCE__.backend, orig = be.emitEvent.bind(be);
              const env = Array.from({ length: 90 }, (_, i) => Math.exp(-(i % 15) / 4));
              const an = { fps: 30, bpm: 120, firstBeat: 0, firstBar: 0, env, hits: [0, 0.5, 1, 1.5, 2, 2.5], drops: [1.5], cuts: [0, 0.5, 1, 1.5, 2, 2.5], stems: { drums: env, bass: env, vocal: env, music: env } };
              window.__saved = []; window.__renders = [];
              be.emitEvent = (name, data) => { orig(name, data);
                if (name === 'crate' && data.cmd === 'clipRender') { window.__renders.push(data); setTimeout(() => __push('crateClipAudio', { url, error: '', analysis: an }), 50); }
                if (name === 'crate' && data.cmd === 'clipData') { (window.__cur = data.part === 0 ? [] : window.__cur).push(data.data);
                  if (data.part === data.parts - 1) { window.__saved.push({ ext: data.ext, name: data.name, parts: window.__cur }); setTimeout(() => __push('crateClipSaved', { ok: true, file: data.name + '.' + data.ext }), 50); } } };
            })()""")
            await pg.evaluate("crClipOpen()"); await pg.wait_for_timeout(200)
            for k in "12345": await pg.keyboard.press(f"Alt+Shift+{k}")
            tools = await pg.evaluate("crClipTools()")
            if tools != {"cut": 1, "drops": True, "hits": True, "vert": True, "stems": True}: fails.append(f"Alt+Shift+1..5 didn't set the video tools: {tools}")
            bad = await pg.evaluate(OVERLAP, "#crClipModal"); fails += [f"clip maker overlap: {x}" for x in bad]
            if SHOTS: await pg.screenshot(path=os.path.join(SHOTS, "video_tools.png"))
            await pg.select_option("#clLen", "custom"); await pg.fill("#clLenCustom", "3")
            async def wait_status():
                for _ in range(120):
                    await pg.wait_for_timeout(500)
                    st = await pg.evaluate("document.getElementById('clStatus').textContent")
                    if st.startswith('✓') or st.startswith('▤'): return st
                return st
            await pg.click("#clGo"); st = await wait_status()
            if not st.startswith('✓ Saved'): fails.append(f"auto-edit clip did not finish: {st!r}")
            r0 = await pg.evaluate("window.__renders[0] || {}")
            if r0.get('cutBeats') != 1 or r0.get('stemsViz') is not True: fails.append(f"the render wasn't asked for the cut list / stems: {r0}")
            import base64, subprocess as sp, tempfile
            saved = await pg.evaluate("window.__saved.map(s => ({ ext: s.ext, name: s.name, parts: s.parts }))")
            clip = next((x for x in saved if x['ext'] in ('mp4', 'webm')), None)
            if clip:
                cf = os.path.join(SHOTS or tempfile.gettempdir(), "video_tools_clip." + clip['ext']); open(cf, 'wb').write(b''.join(base64.b64decode(x) for x in clip['parts']))
                def frame_rgb(t):
                    out = sp.run(["ffmpeg", "-v", "error", "-ss", str(t), "-i", cf, "-frames:v", "1", "-vf", "scale=9:16", "-f", "rawvideo", "-pix_fmt", "rgb24", "-"], capture_output=True, timeout=60).stdout
                    px = [out[i:i + 3] for i in range(0, len(out), 3)]
                    return [sum(p[c] for p in px) / max(1, len(px)) for c in range(3)], out
                try:
                    (a, _), (bb, _), (c2, _) = frame_rgb(0.3), frame_rgb(0.8), frame_rgb(1.3)
                    print(f"  auto-edit frames: 0.3 s rgb {[round(x) for x in a]}, 0.8 s {[round(x) for x in bb]}, 1.3 s {[round(x) for x in c2]}")
                    if not (a[0] > a[2] and bb[2] > bb[0] and c2[0] > c2[2]): fails.append("the auto-edit didn't alternate the footage on the beat (red, blue, red)")
                    _, raw = frame_rgb(0.3); col = [sum(raw[(y * 9 + x) * 3 + 1] for y in range(16)) / 16 for x in range(9)]
                    print(f"  auto vertical: green (white box) by column {[round(v) for v in col]}")
                    if max(col) < 60 or sum(col[5:]) < 2 * sum(col[:4]): fails.append("auto vertical lost the action (the white box isn't in the 9:16 crop)")
                except FileNotFoundError: print("  (no ffmpeg here: frame check skipped)")
            else: fails.append(f"no clip saved: {[x['ext'] for x in saved]}")
            # type beat pack: clip + cover + text
            await pg.evaluate("window.__saved = []; window.__renders = []"); await pg.fill("#clStyle", ""); await pg.evaluate("document.activeElement.blur()")
            await pg.keyboard.press("Alt+y"); st = await wait_status()
            saved = await pg.evaluate("window.__saved.map(s => ({ ext: s.ext, name: s.name, text: s.ext === 'txt' ? atob(s.parts.join('')) : '' }))")
            exts = sorted(x['ext'] for x in saved); txt = next((x['text'] for x in saved if x['ext'] == 'txt'), '')
            print(f"  type beat pack: {exts}; {txt.splitlines()[1] if txt else ''}")
            if exts not in (['mp4', 'png', 'txt'], ['png', 'txt', 'webm']) or 'TAGS' not in txt or 'Night Drive' not in txt or 'prod. by Dat Boy Fast' not in txt: fails.append(f"type beat pack incomplete: {exts} {txt[:120]!r}")
            # battle clip: two renders (the second beat from its file), names hidden in the picture
            await pg.evaluate("window.__saved = []; window.__renders = []")
            await pg.keyboard.press("Alt+Shift+y"); st = await wait_status()
            rs = await pg.evaluate("window.__renders.map(r => r.beatPath)")
            if rs != ['', 'E:/Beats/b2.wav'] or 'BEAT A = Night Drive' not in st: fails.append(f"battle clip: renders {rs}, status {st!r}")
            await pg.evaluate("__sent.length = 0"); await pg.keyboard.press("Alt+Shift+e")
            if not await pg.evaluate("__sent.some(s => s[0] === 'crate' && s[1].cmd === 'syncPack')"): fails.append("Alt+Shift+E didn't ask for the sync pitch pack")
            await pg.close()
            await b.close()
    finally:
        srv.terminate()
    for f in fails: print("FAIL", f)
    print("ARA + video UI:", "OK" if not fails else f"{len(fails)} problems")
    sys.exit(1 if fails else 0)

asyncio.run(main())
