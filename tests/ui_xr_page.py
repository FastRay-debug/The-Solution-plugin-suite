#!/usr/bin/env python3
"""Headset over Wi-Fi: the headset page served by the real plug-in engine, in a headless browser (no headset here).

SuiteTests (SUITE_XR_SERVE) runs three live Solution tracks (The Stage, The Bunker, The Crate) and serves the page from
this repo's UI folder; the browser has no VR, so the page must fall back to the normal 3D view:

- the fallback note is shown (and on the LAN address, which isn't a secure page, the one-time chrome://flags steps
  with the exact address), ENTER VR stays hidden, the three tracks are drawn with their names and live levels
- dragging a track with the mouse moves it in the plug-in (its azimuth / distance); Shift-drag raises it
- clicking a track focuses it; its main controls appear; a slider writes that control in the plug-in
- Tab moves the focus; the view orbits and zooms
- the VR grab / panel code driven with a stand-in controller object (there is no WebXR runtime here): a grab moves the
  track 1 m to the right in the plug-in; pointing at the floating panel and pulling the trigger sets a control
- play / stop (5 Dec 2026): off by default (buttons disabled, the page says how to switch it on); switched on in the plug-in
  with The Crate on its own clock (A/B lock), the page's PLAY / STOP really holds and runs The Crate's clock, the button
  shows the state read back from the plug-in, TO START goes back to the locked bars, Space / Home on the keyboard, the
  stand-in controller's A button and a trigger on the VR panel's PLAY button send it too; without a way to play it says why
- wrong token = 404; no text overlaps at desktop and phone sizes

    python tests/ui_xr_page.py [--shots] [path/to/SuiteTests]     # exits 1 on any failure
"""
import asyncio, json, os, re, subprocess, sys, urllib.request, urllib.error
from playwright.async_api import async_playwright

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SHOTS = os.path.join(ROOT, "tests", "out") if "--shots" in sys.argv else None
args = [a for a in sys.argv[1:] if not a.startswith("--")]
CANDIDATES = args + [os.environ.get("SUITE_TESTS", ""), os.path.join(ROOT, "build", "SuiteTests_artefacts", "Release", "SuiteTests"),
                     "/home/claude/fastray-debug/the-solution-plugin-suite/build/SuiteTests_artefacts/Release/SuiteTests"]
BIN = next((c for c in CANDIDATES if c and os.path.isfile(c)), None)

OVERLAP_JS = """() => {
  const vis = (e) => { const s = getComputedStyle(e); return s.display !== 'none' && s.visibility !== 'hidden' && e.offsetParent !== null; };
  const els = [...document.querySelectorAll('#ui .box, #btns button, .lbl')].filter(vis);
  const r = els.map(e => [e.id || e.className || e.tagName, e.getBoundingClientRect()]);
  const bad = [];
  for (let i = 0; i < r.length; i++) for (let j = i + 1; j < r.length; j++) {
    const [na, a] = r[i], [nb, b] = r[j];
    if (a.width && b.width && a.left < b.right - 0.5 && b.left < a.right - 0.5 && a.top < b.bottom - 0.5 && b.top < a.bottom - 0.5) bad.push(na + ' / ' + nb);
  }
  document.querySelectorAll('.ctl .row').forEach(row => { const [x, y] = [...row.children].map(c => c.getBoundingClientRect()); if (x && y && x.right > y.left + 0.5) bad.push('control row ' + row.textContent); });
  const W = innerWidth, H = innerHeight;
  r.forEach(([n, a]) => { if (a.width && (a.left < -0.5 || a.top < -0.5 || a.right > W + 0.5 || a.bottom > H + 0.5)) bad.push(n + ' off screen'); });
  return bad;
}"""


def get(url):
    try:
        with urllib.request.urlopen(url, timeout=3) as r: return r.status, r.read().decode()
    except urllib.error.HTTPError as e: return e.code, ""
    except Exception: return 0, ""


def track(state, slot):
    return next((t for t in state["tracks"] if t["slot"] == slot), None)


async def main():
    if not BIN:
        print("SuiteTests not found - build it (ninja SuiteTests) or pass its path"); return 1
    if SHOTS: os.makedirs(SHOTS, exist_ok=True)
    ctl_file = os.path.join(ROOT, "tests", "out", "xr_ctl.txt"); os.makedirs(os.path.dirname(ctl_file), exist_ok=True)
    if os.path.exists(ctl_file): os.remove(ctl_file)
    env = dict(os.environ, SUITE_XR_SERVE="150", SOLUTION_UI_DIR=os.path.join(ROOT, "UI"), SUITE_XR_ALL="1", SUITE_XR_CTL=ctl_file)
    srv = subprocess.Popen([BIN], env=env, stdout=subprocess.PIPE, stderr=subprocess.DEVNULL, text=True)
    fails = []
    try:
        line = srv.stdout.readline()
        m = re.search(r"XR_PATH (\S+) PORT (\d+) SLOTS (\d+) (\d+) (\d+) CODE (\S+) ORIGIN (\S+)", line)
        if not m: print("server didn't start:", line); return 1
        path, port = m.group(1), int(m.group(2)); sa, sb, sc = (int(m.group(i)) for i in (3, 4, 5)); lan = m.group(7)
        base = f"http://127.0.0.1:{port}{path}"
        st = lambda: json.loads(get(base + "state")[1])
        if get(f"http://127.0.0.1:{port}/x/0123456789abcdef0123456789abcdef/")[0] != 404: fails.append("wrong token should be 404")
        if get(f"http://127.0.0.1:{port}/vr")[0] != 200: fails.append("short address page missing")

        async with async_playwright() as p:
            b = await p.chromium.launch()
            pg = await b.new_page(viewport={"width": 1280, "height": 800})
            errs = []; pg.on("pageerror", lambda e: errs.append(str(e)))
            await pg.goto(base); await pg.wait_for_function("window.xrPage && xrPage.polls > 3 && xrPage.tracks.size === 3", timeout=10000)
            await pg.wait_for_timeout(600)
            info = await pg.evaluate("({webgl: xrPage.webgl, mode: xrPage.mode, xr: xrPage.xr, note: document.getElementById('note').innerText, vr: document.getElementById('enterVr').hidden,"
                                     " labels: [...document.querySelectorAll('.lbl')].filter(e => e.style.display !== 'none').map(e => e.innerText), name: document.getElementById('pname').innerText,"
                                     " foot: document.getElementById('pfoot').innerText})")
            if not info["webgl"]: fails.append("no WebGL in the headless browser - the 3D checks can't run")
            if info["mode"] != "fallback" or not info["vr"]: fails.append(f"without VR the page must fall back (mode {info['mode']}, VR button hidden {info['vr']})")
            if "normal 3D view" not in info["note"]: fails.append("fallback note missing: " + info["note"])
            if len(info["labels"]) != 3 or not any("808 Bass" in l and "LUFS" in l for l in info["labels"]): fails.append(f"labels with names + live level: {info['labels']}")
            if info["name"] != "Lead Vocal": fails.append("the serving track should be focused first, got " + info["name"])
            if "No sound" not in info["foot"] or "HEADSET PLAY / STOP" not in info["foot"] or "A / X = play / stop" not in info["foot"]: fails.append("the page must say plainly: no sound; play / stop only when switched on; A / X")
            tpi = await pg.evaluate("({dis: document.getElementById('tpPlay').disabled && document.getElementById('tpStart').disabled, info: document.getElementById('tpInfo').innerText, big: document.getElementById('tpPlay').getBoundingClientRect().height})")
            if not tpi["dis"] or "Play / stop is off" not in tpi["info"] or "Ctrl+Alt+Shift+P" not in tpi["info"]: fails.append(f"play / stop off by default, the page says how: {tpi}")
            if tpi["big"] < 56: fails.append(f"PLAY button must be big enough for a hand / controller ({tpi['big']} px)")
            await pg.keyboard.press("Space"); await pg.wait_for_timeout(300)
            if await pg.evaluate("xrPage.sent.filter(s => s[0] === 'transport').length"): fails.append("play / stop off: Space must not send anything")
            bad = await pg.evaluate(OVERLAP_JS)
            if bad: fails.append(f"overlap at 1280x800: {bad}")
            if SHOTS: await pg.screenshot(path=os.path.join(SHOTS, "xr_fallback.png"))

            # ---- drag 808 Bass to the side with the mouse
            s0 = track(st(), sb)
            pt = await pg.evaluate(f"xrPage.screenOf({sb})")
            await pg.mouse.move(pt["x"], pt["y"]); await pg.mouse.down()
            for k in range(1, 11): await pg.mouse.move(pt["x"] - 26 * k, pt["y"] + 12 * k); await pg.wait_for_timeout(25)
            await pg.mouse.up(); await pg.wait_for_timeout(700)
            s1 = track(st(), sb)
            moves = await pg.evaluate(f"xrPage.sent.filter(s => s[0] === 'move' && s[1].slot === {sb})")
            if abs(s1["az"] - s0["az"]) < 5: fails.append(f"mouse drag didn't move the track in the plug-in (az {s0['az']} -> {s1['az']})")
            if not moves or not moves[-1][1]["end"] or any(m_[2] != 200 for m_ in moves): fails.append(f"moves sent / released: {moves[-3:]}")
            if abs(s1["y"] - s0["y"]) > 0.02: fails.append(f"a plain drag keeps the height (y {s0['y']} -> {s1['y']} m)")
            # Shift-drag = higher
            pt = await pg.evaluate(f"xrPage.screenOf({sb})")
            await pg.keyboard.down("Shift"); await pg.mouse.move(pt["x"], pt["y"]); await pg.mouse.down()
            for k in range(1, 9): await pg.mouse.move(pt["x"], pt["y"] - 15 * k); await pg.wait_for_timeout(25)
            await pg.mouse.up(); await pg.keyboard.up("Shift"); await pg.wait_for_timeout(700)
            s2 = track(st(), sb)
            if s2["y"] < s1["y"] + 0.3: fails.append(f"Shift-drag should raise the track (y {s1['y']} -> {s2['y']} m)")
            # the panel follows the dragged track's real position
            await pg.wait_for_timeout(300)

            # ---- click the Beat (The Crate) -> its controls; move a slider -> the plug-in
            pt = await pg.evaluate(f"xrPage.screenOf({sc})")
            await pg.mouse.click(pt["x"], pt["y"]); await pg.wait_for_timeout(400)
            name = await pg.evaluate("document.getElementById('pname').innerText")
            ids = await pg.evaluate("[...document.querySelectorAll('#pctl [data-id]')].map(e => e.dataset.id)")
            if name != "Beat" or "crate_beat_level" not in ids: fails.append(f"click focus: {name} {ids}")
            before = next(c["value"] for c in track(st(), sc)["controls"] if c["id"] == "crate_beat_level")
            await pg.evaluate("(() => { const i = document.querySelector('#pctl [data-id=\"crate_beat_level\"]'); i.value = i.min; i.dispatchEvent(new Event('input')); i.dispatchEvent(new Event('change')); })()")
            await pg.wait_for_timeout(900)
            ctl = next(c for c in track(st(), sc)["controls"] if c["id"] == "crate_beat_level")
            if abs(ctl["value"] - ctl["min"]) > 0.01 or abs(before - ctl["min"]) < 0.01: fails.append(f"slider didn't write the control (was {before}, now {ctl['value']}, min {ctl['min']})")
            bad = await pg.evaluate(OVERLAP_JS)
            if bad: fails.append(f"overlap after focusing The Crate: {bad}")
            # Tab = next track
            await pg.evaluate("document.activeElement && document.activeElement.blur()")
            await pg.keyboard.press("Tab"); await pg.wait_for_timeout(200)
            f2 = await pg.evaluate("xrPage.focus")
            if f2 == sc: fails.append("Tab didn't move the focus")
            # orbit + zoom
            p0 = await pg.evaluate(f"xrPage.screenOf({sa})")
            await pg.mouse.move(200, 500); await pg.mouse.down(); await pg.mouse.move(420, 520, steps=6); await pg.mouse.up(); await pg.wait_for_timeout(150)
            p1 = await pg.evaluate(f"xrPage.screenOf({sa})")
            if abs(p1["x"] - p0["x"]) < 20: fails.append("dragging empty space should turn the view")
            await pg.mouse.move(640, 400); await pg.mouse.wheel(0, 600); await pg.wait_for_timeout(150)
            p2 = await pg.evaluate(f"xrPage.screenOf({sa})")
            if abs(p2["x"] - p1["x"]) + abs(p2["y"] - p1["y"]) < 5: fails.append("wheel should zoom")
            sa_before = track(st(), sa)
            if abs(sa_before["az"] + 30) > 0.5: fails.append("orbiting the view must not move a track")

            # ---- the VR code with a stand-in controller (no WebXR runtime / headset here)
            r = await pg.evaluate(f"""(async () => {{
              const T = xrPage._xrTest, k = xrPage.ctrls[0], o = xrPage.tracks.get({sa}); T.setMode('xr');
              k.c.matrixAutoUpdate = true;          // a real session sets the controller's matrix from its pose
              const w = o.g.getWorldPosition(o.g.position.clone());
              k.c.position.copy(w); k.c.quaternion.identity(); k.c.updateMatrixWorld(true);
              T.xrPress(k, false);
              const grabbed = !!k.grab;
              k.c.position.x += 1; k.c.updateMatrixWorld(true); T.xrFrame(0.016);
              await new Promise(r => setTimeout(r, 150)); T.xrFrame(0.016); T.xrRelease(k);
              // the floating panel: aim at the first control's bar, a quarter of the way along, and pull the trigger
              xrPage.focus = {sb}; T.drawXrPanel(); const P = T.panel; P.mesh.updateMatrixWorld(true);
              const row = P.rows[0], W = P.cv.width, H = P.cv.height;
              const u = (row.x0 + 0.25 * (row.x1 - row.x0)) / W, v = ((row.y0 + row.y1) / 2) / H;
              const target = P.mesh.localToWorld(P.mesh.position.clone().set((u - 0.5) * P.w, (0.5 - v) * P.h, 0));
              const n = P.mesh.localToWorld(P.mesh.position.clone().set(0, 0, 1)).sub(P.mesh.localToWorld(P.mesh.position.clone().set(0, 0, 0))).normalize();
              k.c.position.copy(target).addScaledVector(n, 0.4); k.c.lookAt(k.c.position.clone().addScaledVector(n, 1)); k.c.updateMatrixWorld(true);
              T.xrPress(k, false); const onPanel = !!k.panel; T.xrRelease(k);
              T.setMode('fallback'); k.c.matrixAutoUpdate = false;
              return {{ grabbed, onPanel, id: row.id, c: row.c }};
            }})()""")
            await pg.wait_for_timeout(900)
            s3 = track(st(), sa)
            if not r["grabbed"]: fails.append("stand-in controller at the track didn't grab it")
            want_x = sa_before["x"] + 1
            if abs(s3["x"] - want_x) > 0.05 or abs(s3["z"] - sa_before["z"]) > 0.05: fails.append(f"VR grab should move the track 1 m right: x {sa_before['x']} -> {s3['x']} (want {want_x:.3f}), z {sa_before['z']} -> {s3['z']}")
            if not r["onPanel"]: fails.append("pointing at the panel didn't hit a control")
            else:
                c = r["c"]; want = c["min"] + 0.25 * (c["max"] - c["min"])
                got = next(k["value"] for k in track(st(), sb)["controls"] if k["id"] == r["id"])
                if abs(got - want) > 0.02 * (c["max"] - c["min"]) + 0.011: fails.append(f"panel trigger should set {r['id']} to about {want:.2f}, got {got}")

            # ---- play / stop: switched on in the plug-in, The Crate on its own clock (A/B lock on bars 3-6)
            with open(ctl_file, "w") as f: f.write("transport")
            await pg.wait_for_function("xrPage.transport && xrPage.transport.on", timeout=5000)
            await pg.wait_for_timeout(300)
            t = await pg.evaluate("({t: xrPage.transport, dis: document.getElementById('tpPlay').disabled, info: document.getElementById('tpInfo').innerText})")
            if t["t"]["route"] != "none" or not t["dis"] or "Can't start the DAW" not in t["info"] or "ARA" not in t["info"]: fails.append(f"on, but nothing can play: disabled and says why: {t}")
            with open(ctl_file, "w") as f: f.write("lock")
            await pg.wait_for_function("xrPage.transport && xrPage.transport.route === 'crate' && xrPage.transport.playing", timeout=5000)
            await pg.wait_for_timeout(300)
            t = await pg.evaluate("({t: xrPage.transport, play: document.getElementById('tpPlay').textContent, dis: document.getElementById('tpStart').disabled, info: document.getElementById('tpInfo').innerText})")
            if "STOP" not in t["play"] or t["dis"] or "PLAYING" not in t["info"] or "The Crate" not in t["info"]: fails.append(f"The Crate running: button shows STOP, info PLAYING: {t}")
            bad = await pg.evaluate(OVERLAP_JS)
            if bad: fails.append(f"overlap with play / stop on: {bad}")
            if SHOTS: await pg.screenshot(path=os.path.join(SHOTS, "xr_transport.png"))
            await pg.click("#tpPlay")
            await pg.wait_for_function("xrPage.transport && !xrPage.transport.playing", timeout=4000)
            bar0 = await pg.evaluate("xrPage.transport.bar"); await pg.wait_for_timeout(700); bar1 = await pg.evaluate("xrPage.transport.bar")
            t = await pg.evaluate("({play: document.getElementById('tpPlay').textContent, info: document.getElementById('tpInfo').innerText, sent: xrPage.sent.filter(s => s[0] === 'transport').map(s => [s[1].cmd, s[2]])})")
            if "PLAY" not in t["play"] or "STOPPED" not in t["info"] or t["sent"][-1] != ["stop", 202]: fails.append(f"STOP clicked: The Crate held, button back to PLAY: {t}")
            if bar0 != bar1: fails.append(f"held: The Crate's clock must not move (bar {bar0} -> {bar1})")
            await pg.keyboard.press("Space")
            await pg.wait_for_function("xrPage.transport && xrPage.transport.playing", timeout=4000)
            await pg.wait_for_timeout(1500)
            await pg.keyboard.press("Home"); await pg.wait_for_timeout(700)
            t = await pg.evaluate("({bar: xrPage.transport.bar, sent: xrPage.sent.filter(s => s[0] === 'transport').map(s => [s[1].cmd, s[2]])})")
            if t["sent"][-2:] != [["play", 202], ["start", 202]] or t["bar"] != 3: fails.append(f"Space = play, Home = back to the start of the locked bars (bar 3): {t}")
            # VR: the stand-in controller's A button and a trigger on the panel's big PLAY / STOP button
            r = await pg.evaluate("""(async () => {
              const T = xrPage._xrTest, k = xrPage.ctrls[0]; T.setMode('xr');
              const before = xrPage.sent.length;
              k.c.userData.src = { gamepad: { buttons: [0, 0, 0, 0, { pressed: true }, { pressed: false }], axes: [0, 0, 0, 0] } };
              T.xrFrame(0.016); await new Promise(r => setTimeout(r, 300)); T.xrFrame(0.016);   // held: one press, not two
              k.c.userData.src.gamepad.buttons[4].pressed = false; T.xrFrame(0.016);
              await new Promise(r => setTimeout(r, 900));
              const viaA = xrPage.sent.slice(before).filter(s => s[0] === 'transport').map(s => s[1].cmd);
              const playingAfterA = xrPage.transport.playing;
              T.drawXrPanel(); const P = T.panel; P.mesh.updateMatrixWorld(true);
              const btn = P.buttons.find(b => b.cmd === 'toggle'), W = P.cv.width, H = P.cv.height;
              const u = (btn.x0 + btn.x1) / 2 / W, v = (btn.y0 + btn.y1) / 2 / H;
              const target = P.mesh.localToWorld(P.mesh.position.clone().set((u - 0.5) * P.w, (0.5 - v) * P.h, 0));
              const n = P.mesh.localToWorld(P.mesh.position.clone().set(0, 0, 1)).sub(P.mesh.localToWorld(P.mesh.position.clone().set(0, 0, 0))).normalize();
              k.c.matrixAutoUpdate = true; k.c.position.copy(target).addScaledVector(n, 0.4); k.c.lookAt(k.c.position.clone().addScaledVector(n, 1)); k.c.updateMatrixWorld(true);
              const b2 = xrPage.sent.length; T.xrPress(k, false); T.xrRelease(k);
              await new Promise(r => setTimeout(r, 900));
              const viaPanel = xrPage.sent.slice(b2).filter(s => s[0] === 'transport').map(s => s[1].cmd);
              k.c.userData.src = null; k.c.matrixAutoUpdate = false; T.setMode('fallback');
              return { viaA, playingAfterA, viaPanel, playingAfterPanel: xrPage.transport.playing, buttons: P.buttons.length };
            })()""")
            if r["viaA"] != ["stop"] or r["playingAfterA"]: fails.append(f"A button while playing: one STOP, The Crate stopped: {r}")
            if r["viaPanel"] != ["play"] or not r["playingAfterPanel"] or r["buttons"] != 4: fails.append(f"trigger on the VR panel's PLAY: plays again: {r}")

            # ---- phone size: still no overlaps
            await pg.set_viewport_size({"width": 390, "height": 844}); await pg.wait_for_timeout(500)
            bad = await pg.evaluate(OVERLAP_JS)
            if bad: fails.append(f"overlap at 390x844: {bad}")
            if SHOTS: await pg.screenshot(path=os.path.join(SHOTS, "xr_phone.png"))

            # ---- the LAN address isn't a secure page: the one-time headset step, with the exact address
            pg2 = await b.new_page(viewport={"width": 1280, "height": 800})
            try:
                await pg2.goto(lan + path, timeout=8000)
                await pg2.wait_for_function("window.xrPage && xrPage.tracks.size === 3", timeout=8000)
                n = await pg2.evaluate("({note: document.getElementById('note').innerText, secure: isSecureContext, reason: xrPage.xr.reason, vr: document.getElementById('enterVr').hidden})")
                if n["secure"] or n["reason"] != "insecure" or "chrome://flags" not in n["note"] or lan not in n["note"] or "Insecure origins treated as secure" not in n["note"]:
                    fails.append(f"LAN address: one-time step not shown properly: {n}")
                bad = await pg2.evaluate(OVERLAP_JS)
                if bad: fails.append(f"overlap with the one-time step shown: {bad}")
                if SHOTS: await pg2.screenshot(path=os.path.join(SHOTS, "xr_insecure.png"))
            except Exception as e:
                fails.append(f"couldn't open the page on the LAN address {lan}: {e}")
            if errs: fails.append(f"page errors: {errs[:3]}")
            await b.close()
    finally:
        srv.kill(); srv.wait()
    if fails:
        print("Headset page: FAILED"); [print("  -", f) for f in fails]; return 1
    print("Headset page: OK (fallback 3D view, drag / Shift-drag / click / slider / Tab / orbit / zoom, stand-in controller grab + panel, play / stop off by default then real through The Crate's own clock - buttons / Space / Home / A button / VR panel, one-time step on the LAN address, no overlaps)")
    return 0

if __name__ == "__main__":
    sys.exit(asyncio.run(main()))
