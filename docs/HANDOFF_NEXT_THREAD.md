# The Solution Suite — handoff to a new thread (read this first)

**For the assistant in the new thread:** this file is the full context of a long build conversation between Fast Ray (the
engineer, the owner of Billet Audio) and Claude. Read it all, then continue exactly where it left off. Fast Ray wants **live chat
mode** in the new thread. Everything below is the agreed state as of 29 Nov 2026.

**For Fast Ray:** start the new thread, attach or paste this whole file, and say *"Continue from this handoff."* Attach the repo
too (`FastRay-debug/the-solution-plugin-suite`, branch `live-features`) so the new thread can read the code.

---

## 1. Who, what, where
- **Owner:** Fast Ray, the engineer. Brand: **Billet Audio** (earlier name "Fast Ray Media", which the code still migrates from).
  Main DAW: **UAD LUNA**.
- **Product:** **The Solution**, a suite of audio plugins (VST3, AU, CLAP, Standalone; AAX when the SDK is present) with a
  highly visual WebView UI. **14 modules:**
  - The Bunker, The Stage, The Land, The Loft, The Orbit, The Bridge, The Void
  - The Anchor, The Aether, The Mosaic, Innerspace, The Matrix, The Scope
  - **The Crate** (new: beat swapper + DJ)
- **Repo:** `https://github.com/FastRay-debug/the-solution-plugin-suite`.
  - Work branch: **`live-features`**, last pushed commit `7edf078`.
  - In the cloud container it was cloned at `/home/user/solution_suite`. The session's primary folder was
    `/home/user/the-solution-plugin-suite`.
- **Latest build:** the Windows installer passed CI with all 14 plugins.
  - [Run 46220169276](https://github.com/FastRay-debug/The-Solution-plugin-suite/actions/runs/46220169276)
  - Artifacts: TheSolution-Windows-Installer (223 MB) and TheSolution-Windows-Skins-Installer.
  - Fast Ray is about to test The Crate in LUNA.

## 2. Rules and preferences (always follow)
- **Never push without Fast Ray saying so.** Commit locally. When he says push: push, and (unless he says "Windows only") also
  start the macOS build (`workflow_dispatch`). The last push was "Windows only".
- **Never remove features.** New features default off or neutral, so the original "secret tuning" is untouched.
- Every feature must be **real**. No fakes or mock-ups shipped as features.
- **Lots of keyboard shortcuts.** Every feature gets one, listed in the Shortcut Manager (`ACTIONS` in `UI/index.html`), the
  in-plugin shortcut sheet and the manual.
- **It's a VISUAL plugin:** memorable, stunning, creative, outside the norm.
- **Text must never overlap.** Fonts scale and declutter, and Fast Ray hates cut-off or ugly labels.
- **Never put the store name Fast Ray banned (see his saved rules) in anything.** No real logos or trademarks in shipped images (no Technics, Pioneer and so on).
- No secrets in commits. No PRs unless asked.
- Commits end with:
  ```
  Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>
  Claude-Session: https://claude.ai/code/session_018gqoiotkSzwczoCciruwns
  ```
  (use the new session's link in a new thread).
- **Fast Ray makes images in Gemini.** Claude writes one-paste prompt packs (`docs/GEMINI_*.md`) with these rules:
  - real-photo look, no glow
  - exact control layout
  - the same camera for every part
  - flat #00FF00 green background
  - every part separate, for the explode
  - zip named as specified

  Claude then keys out the green and wires the images in live. The Gemini hosts permission is ON (he said "Leave it on").
- **Before reporting:** test (C++ `SuiteTests` plus Playwright in the test browser), look at the screenshots, and send
  screenshots. Be honest about what hasn't been tested in a real DAW.
- Talk to him plainly. He likes recommendations and picks quickly ("I'll take all your recommendations").

## 3. Architecture (where things live)
- **Stack:** C++20, JUCE 8.0.7, clap-juce-extensions, RTNeural, Signalsmith Stretch 1.4.0 (MIT), and a WebView UI in one file,
  `UI/index.html` (about 7,600 lines).
- **3D:** three.js in `UI/stage3d/` (`stage3d.js`, `galaxy.js`, `turntable.js`). Build with `npm run build`, which writes
  `UI/stage3d.bundle.js`.
- **Engine:** `Source/SolutionProcessor.*`.
  - APVTS at `stateVersion` 33. `pv(id)` reads parameters with modulation applied.
  - `applyHistoryValues` / `applyLabelledValues` apply a batch of changes as one undo step.
  - `Source/*Core.h` is one engine per module. `ModuleEngines.h` holds Rack Link plus `ModuleId`, which now includes `Crate`.
- **Editor bridge:** `Source/SolutionEditor.cpp`. Its jobs:
  - event listeners: `crate`, `stage`, `applyValues`, `setUiSize` and others
  - a resource provider serving `/skins/*.jpg` from the shared folder and `/modules/*.webp` from BinaryData
  - telemetry
- **Images:**
  - `UI/skins/*.jpg` ship through the Skins installer.
  - `UI/modules/*.webp` are embedded. **Add new ones to both lists in `CMakeLists.txt`.**
- **Tests:** `tests/SuiteTests.cpp` has 3,524 checks, all passing. Build with
  `cmake -B build -DSOLUTION_BUILD_TESTS=ON && cmake --build build --target SuiteTests`.
- **Browser testing:**
  - Serve `UI/` with `python3 -m http.server 8765`.
  - Open `index.html?module=The%20Crate&skins=1` with a mock `window.__JUCE__`.
  - Push events with `__push('paramState' | 'crateList' | 'telemetry', …)`.
  - The scripts lived in the old scratchpad; re-create them as needed.
- **CI** (`.github/workflows/build.yml`):
  - Linux tests run on every push. The Windows installer (Inno Setup) builds on every push.
  - The macOS pkg plus auval/pluginval validation run on manual run or a `v*` tag.
  - The plugin count is 14 and the auval codes include `Crt1`.
- **Installers:** `TheSolutionInstaller.iss` and `Install.bat` know about 14 modules; `packaging/` holds the rest.
- **Docs:**
  - `docs/USER_MANUAL.md` and `docs/The_Solution_User_Manual.pdf` (rebuild the PDF from the Markdown with Playwright).
  - `docs/REQUIREMENTS.md` (the master checklist; items only move to done) and `ARCHITECTURE_AND_HANDOFF.md`.
  - `README.md`, plus the Gemini packs.

## 4. What's built (highlights)
**Suite-wide**
- **Faceplates** for all 14 modules: photo skins with real controls in the sockets.
- **The Bunker's face:** a photoreal 3D hardware face with three views. **E** explodes it into live circuit cards (click to solo
  a card, double-click to bypass).
- **Meters and FX:** Halo VU, car paint (finishes include X-ray), and an FX menu (glow, power-up, night, globe scenes, patina,
  engraving, snapshot card, 10-second clip, and more).
- **Holographic globe:** the 3D stage with creatures inside the faceplate window.
- **Basic view** (Ctrl+Alt+0): 2D, with 8 smart features.
- **Help:** help mode (F1), the info strip, hold Ctrl for shortcuts, plain-English search (Ctrl+P), smart hints.
- **Window:** a size slider, and labels that never overlap.
- **Surround and Atmos beds** from 1 to 64 channels, and ambisonics up to 7th order.
- **Under the hood:**
  - Rack Link: unmask, auto-align, ducking, sidechain
  - room correction, binaural, AI analyse
  - voice control, MIDI learn and controller presets
  - phone remote, LAN DSP node, history and undo
- **Safety:** a −0.5 dBTP safety ceiling, and Safe Load (hold Ctrl+Shift while opening).
- **Keyboard fixes:** Pre-Render check is **Shift+E**. **Shift+F1** opens the shortcut sheet. Cmd+Option works on Mac.
- **Docs:** a full manual, plus pluginval/auval in the Mac CI.

**The Crate (the 14th module, built this conversation)**

Insert it on the vocal track or bus, browse a folder of beats, and hear any of them **in time and in key with your vocals**.
1. **Engine:**
   - analysis: BPM (octave-safe), downbeat, 24 keys, tuning cents, LUFS, timbre
   - Signalsmith time-stretch and pitch locked to the DAW playhead, with zero added latency for the beat
   - bar-line switching with a crossfade
   - key match: Off / Move beat / Move vocals (formant-preserving; latency reported only while on)
   - auto half/double time
   - a library with a cache (`index.json`), watch folders and relink of moved files
2. **Crate screen** (Ctrl+Alt+R):
   - Deck view (Now Playing plus Next Up and DROP) and List view
   - fit score, Camelot key colours, filters
   - autopilot every 4 or 8 bars, keep / skip, more like this, hot cues, loudness match
3. **Learns your song** from the vocal: hook, verses, swing. Then **align hook**, **arrange to my song** (a bar map) and
   **pocket lock**.
4. **Capture and versions pack** (offline renders plus a contact sheet), dig history, licence notes, and phone swipe
   (keep / skip / next).
5. **Beat Galaxy:** the whole crate as a 3D star field (energy / brightness / mood), with a 2D fallback.
6. **DJ mode:**
   - decks: two of them with pitch, key lock, sync to the master, loops, beat jump, hot cues, jog scratch and nudge
   - mixer: EQ kills, filter, crossfader curves, beat-synced FX, an 8-pad sampler, the vocal as a channel, REC, automix
   - MIDI-mappable parameters, plus import from rekordbox, iTunes and Serato
- **Look:** the **photoreal rig from Gemini** (docs/GEMINI_CRATE_TURNTABLES.md), made live.
  - **Main face:** a 1984 basement scene with spinning record labels showing the beat names, a live VU needle, a bulb that
    breathes with the kick, and draggable upfaders. **E explodes** it into the real photo parts.
  - **DJ view:** the same rig sits above the decks (scratch, play, crossfader).
  - **Now Playing:** shows the record photo.
  - **◐ 3D LOOK** switches to the code-built three.js rig. Fast Ray found that one "cheesy", but it's kept to compare.
- The Crate uses the '67 GTO skin as a stand-in faceplate (the Impala skin was planned). The poster is at
  `docs/screens/crate_poster.jpg`.

## 5. Agreed direction (decisions made)
- **New standard: every plugin gets the full set of looks**, switchable any time:
  1. Vanilla list
  2. Basic view
  3. Faceplate
  4. **Photoreal hardware, live** (Gemini layers, made live and explodable like The Crate)
  5. **3D model** (rotatable)

  Looks 4 and 5 come from a **separate "The Solution – 3D Models" installer** into the shared folder. Plugins detect it.
  There's one look switcher, remembered per plugin, with an all-plugins option. A GPU check on first open suggests a look and
  Graphics Auto steps down. Fast Ray's attitude: "make them step it up", so we recommend a strong GPU rather than limiting the
  looks. Each module needs a Gemini pack.
- **The Garage** (Fast Ray's idea, his name; "god developer mode"):
  - a **standalone app**, plus one **Garage Player** plugin for the DAW
  - you walk in from the 3D world through a door (or from the hub, or "Open in The Garage" in any plugin)
  - drag the **real DSP parts** of every plugin into a chain and design the face
  - live link to the Player while you build
  - god mode: inner parameters, wire anything to anything, an expression block, lock builds
  - share design files, and a marketplace later
  - built after the 3D looks
- **VR is a must-have:**
  - the 3D world in VR, with life-size hardware and grabbing by hand
  - The Garage in VR
  - Meta Quest standalone over Wi-Fi

  First step: test the existing ENTER VR (WebXR to OpenXR) on a real headset. **"We'll do the headset later."**
- **The Drive** (15th module, planned, not built): stream the master bus to a phone, then play through the car or Bluetooth.
  - Insert it last on the master. GO LIVE shows a QR code and a code.
  - Audio over WebSocket with Opus/FLAC, and WebCodecs on the phone.
  - Connection: LAN plus **Tailscale** now, a **Billet relay** (Cloudflare) later.
  - Phone controls: transport through the DAW shortcut path, markers, A/B, mono, −14 LUFS preview, time-stamped car notes
    (they land in the to-do list).
  - Expiring listen-only client links.
  - The phone page is `UI/drive.html`.
- **Store recommendation:** Lemon Squeezy rather than Paddle. Fast Ray hasn't chosen yet.

## 6. Queue (in order unless Fast Ray changes it)
1. **Right now:** Fast Ray tests The Crate in LUNA.
   - He'll connect his computer to the session (Claude desktop app → Settings → Claude Code → Remote Control → add a folder;
     computer use for screenshots) or send screenshots.
   - Fix whatever he finds: timing, clicks, key, UI.
2. **Crate stage 7: stems.**
   - Optional model download (ONNX, an HTDemucs-lite or Open-Unmix class model).
   - Stem control (drums / bass / melody / vocals), **Flip** (drums from beat A plus melody from beat B), mute a producer tag,
     swap the beat out of a full song.
   - Until it's ready, fall back to `StemSplitter.h`.
3. **Five engineer tools:**
   - hum or beatbox to search
   - never miss a take (rolling 10-minute buffer in every plugin, saved with a BWF timestamp)
   - blind beat battle (bracket)
   - artist cue mix on the phone
   - lyrics to markers (offline speech-to-text)
4. **The Drive** (section 5).
5. **The 3D-looks standard for all plugins,** plus the 3D Models installer and the look switcher.
6. **The Garage.** VR throughout.
- **Also still queued** (approved earlier):
  - time-savers: copy / paste / send, linked groups, action recorder, notes and to-do, recall sheet, session templates,
    smart start, song-section scenes
  - one-click Send to Atmos plus extra speaker sets
  - licensing, update checker and crash reporting (built switched off)
  - credits file, EULA and privacy drafts, factory presets
  - skin-photo prompts for the remaining slots
  - Meta Quest standalone
  - the macOS build on the next full push
- **Reminder Fast Ray asked for:** the **first-time tour** and **Simple / Pro view** must not be left out.

## 7. Open questions for Fast Ray
- Which VR headset (later).
- Store choice (Lemon Squeezy recommended).
- Results of the LUNA test of The Crate.
- Signing: needs his Apple Developer account and a Windows code-signing certificate before selling.
- AAX: needs the Avid SDK.

## 8. Known limits (be honest about these)
- Not yet heard in a real DAW (first LUNA test pending).
- Installers aren't code-signed (Windows SmartScreen: More info → Run anyway; Mac: right-click → Open).
- The Crate photo rig's tonearms don't move (only the 3D look moves them).
- Only The Bunker and The Crate have hardware faces so far.
- Library import relies on the folders your DJ software already uses.
- DJ controller presets are generic. Specific Hercules or Pioneer maps weren't invented; use MIDI learn or the wizard.
