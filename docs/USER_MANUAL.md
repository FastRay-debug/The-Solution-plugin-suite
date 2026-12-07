# The Solution — User Manual

**Billet Audio Works · The Solution Suite · version 0.2.0**

Fourteen plugins that share one engine, one look and one set of shortcuts. Learn one and you know them all.

> **Ctrl = ⌘ (Cmd) on a Mac. Alt = ⌥ (Option).** Shortcuts work while the plugin window has focus (click it once).
> Space is left to your DAW for play/stop. Every shortcut can be changed in the Shortcut Manager (**Ctrl+Shift+K**).

---

## Contents
1. [Getting started](#1-getting-started)
2. [Learning it without a manual](#2-learning-it-without-a-manual)
3. [The faceplate](#3-the-faceplate)
4. [The hardware faces and exploded view](#4-the-hardware-faces-and-exploded-view)
5. [Basic view (2D knobs and sliders)](#5-basic-view-2d-knobs-and-sliders)
6. [Looks: skins, paint, themes, FX](#6-looks-skins-paint-themes-fx)
7. [The globe and the 3D stage](#7-the-globe-and-the-3d-stage)
8. [Listening and checking](#8-listening-and-checking)
9. [Presets, undo and history](#9-presets-undo-and-history)
10. [Working across tracks (Rack Link)](#10-working-across-tracks-rack-link)
   - [Time-savers](#time-savers)
11. [Surround, Atmos beds and ambisonics](#11-surround-atmos-beds-and-ambisonics)
12. [Control from anywhere](#12-control-from-anywhere)
   - [Headset over Wi-Fi (VR in the headset's own browser)](#headset-over-wi-fi-vr-in-the-headsets-own-browser)
13. [The 15 modules](#13-the-15-modules)
   - [The Crate: swap the beat under your vocals](#the-crate-swap-the-beat-under-your-vocals)
   - [The Pit Wall: automatic gain staging](#the-pit-wall-automatic-gain-staging)
14. [Safety, recovery and performance](#14-safety-recovery-and-performance)
15. [Keyboard shortcuts (complete)](#15-keyboard-shortcuts-complete)
16. [Files and folders](#16-files-and-folders)

---

## 1. Getting started

**Install.** Run the installer (`The_Solution_Suite_Setup.exe` on Windows, `The Solution Suite.pkg` on macOS) and tick the
formats you use: VST3, AU (Mac), CLAP, and Standalone. Skins are a separate installer with one checkbox per skin.

**Clean up leftovers (Windows).** The installer has a ticked option, *Clean up leftovers from earlier or failed installs
first*: before it installs, it removes old or stray copies of the plugins (from the "Fast Ray Media" and "Billet Audio" days,
or put somewhere else by hand), the suite's temp and cache files, and old program folders - so a DAW can't list an old copy
instead of the new one. It checks each plugin file really is ours first; another company's plugin with a similar name is
never touched. Any time later: **Start menu > The Solution > Clean up leftovers** shows the list first and asks before it
cleans (it also stops The Solution's own apps, and removes broken uninstall entries and dead shortcuts). **Uninstall** (Start
menu or Windows Settings > Apps) removes the suite, then offers the same cleanup, and asks separately before touching your
settings and saved data (presets, The Crate library and saved splits, AI stems, 3D models) - kept unless you say yes.
Everything goes to the Recycle Bin; logs are never deleted (*%LOCALAPPDATA%\Billet Audio Works\Logs*, numbered).

**Open it.** Insert any Solution module on a track. It opens on its faceplate, with the meters live.

**The rule that matters:** every new feature starts **off or neutral**. A fresh instance sounds exactly like the original
tuning until you move something. The −0.5 dBTP safety ceiling is the only thing that is on from the start (see §14).

**Three ways to work, same controls:**

| View | For | How |
|---|---|---|
| Faceplate | Everyday use, the full visual experience | Default |
| Basic view | Fast, plain 2D knobs and sliders with no graphics | **Ctrl+Alt+0** or the ▤ BASIC button |
| Simple / Pro | Simple: only the essentials of this module, the presets and A/B. Pro: everything | **F2** or the ☰ SIMPLE / PRO button |
| Classic / Vanilla list | A plain list of every control | **O** cycles Custom → Classic → Vanilla |

---

## 2. Learning it without a manual

- **Guided tour.** The very first time you open any Solution plug-in, a short tour walks you through the real controls of
  that plug-in: the top bar, the knobs on the face, Simple / Pro, the views, presets, A/B, help, Basic view, the time-savers and
  the shortcuts. **Next / Back / Skip** (or **→**, **←**, **Esc**). It shows once for the whole suite. Replay it any time with
  **Ctrl+F1**, the Billet Audio Works hub (**🧭 Guided tour**) or ✨ FX.
- **Simple / Pro (F2).** The **☰ SIMPLE / PRO** button in the top bar. **Simple** keeps only the module's main controls
  (for example The Bunker: Sub Harmonics, Low Tamer, Low Width, Infra Lift), the presets and A/B; everything else on the
  face is dimmed and can't be grabbed, and the top bar keeps only Vault, Tools, A/B, Undo, Redo and Search. **Pro** shows
  everything, as before. Each plug-in remembers its own choice, and the session keeps it too. In The Pit Wall, Simple / Pro is
  the same switch as its own Simple / Expert face; in The Crate it also flips the browser's Simple / Pro view. In Basic view,
  Simple shows only the main knobs, the quick moves, the switches and the A/B snapshots.
- **Point at anything.** The **info strip** above the footer says what it is and what it does. A tooltip appears after 600 ms
  (**T** turns tooltips off).
- **Help mode (F1 or ?).** Labels every control on screen at once. Press **Esc** or **F1** again to leave.
- **Hold Ctrl.** Shows the shortcut for each control while you hold it.
- **Search everything (Ctrl+P or /).** Type what you want in plain words: "make it wider", "hear the original", "less boom".
  Type a control name and a value to set it: `width 120`. Prefixes: `>` actions, `@` controls, `#` presets.
- **Smart hints.** Short suggestions the first time something is useful. Turn them off in ✨ FX.
- **Words under the top-bar icons.** On by default, and can be turned off in ✨ FX.
- **Beginner mode (U).** Shows only the essentials and turns on Auto Safe Mode.
- **Shortcut sheet (Shift+F1).** Every key on one page. The Shortcut Manager (Ctrl+Shift+K) can print it or save it as a PDF.

---

## 3. The faceplate

Every module opens on a photoreal faceplate. **The knobs, switches, meters and the globe sit in the photo's own sockets**, and
they are the real controls.

| Part | What it does |
|---|---|
| **Knobs** | Drag up/down. **Shift**+drag = fine. Double-click = default. Right-click = MIDI learn and options. |
| **Window (globe)** | The live 3D stage as a hologram (§7). Click it to enlarge it; click outside to put it back. |
| **VU meter** | The Halo VU: a futuristic ring meter with real VU ballistics (~300 ms, 0 VU = −18 dBFS). It takes the place of the photo's gauge. |
| **Meter slot** | Digital L/R thermal LED meter. Click it for the meter menu. |
| **Six switches** | A/B · Δ (delta) · MOTION · FLY · BINAURAL · PANELS |

**Window size.** Drag the corner, use **Ctrl+Alt+=** and **Ctrl+Alt+−**, or use the size slider (in %) in ✨ FX. The size is
remembered.

**Fit / fill (Ctrl+Alt+B or ▣ FIT).** Switches between fitting the whole faceplate in the window and filling the window with it.

At small window sizes, labels shrink so they never overlap. Button text that cannot fit hides, and shows when you hover.

---

## 4. The hardware faces and exploded view

The Bunker's face is a **3D render of real hardware**, at the same angle as the product schematic. The painted knobs turn, the
VU needle moves and the meter slot lights up.

- **Turn the unit:** **Ctrl+Alt+←** and **Ctrl+Alt+→** switch between left, straight-on and right (also in ✨ FX → View). The
  controls stay in the same places in every view.
- **Explode it: E**, the small chrome stud on the faceplate (it says "Look inside"), or ⇲ EXPLODE in the footer. The lid lifts off, the board drops
  away and the five circuit cards float out with labels:
  INPUT STAGE · SUB SYNTH · LOW SHELF · M/S MATRIX · SAFETY LIMITER.
- **Every card is a real stage of the sound.** It glows with what that stage is doing right now.
  - **Click a card:** solo it. You hear only what that stage does: the sub it adds, the low end the shelf removes, the side
    signal.
  - **Double-click a card:** bypass that stage. The card dims and the change is saved with the session.
  - Double-click **SAFETY LIMITER** to switch the −0.5 dBTP ceiling off for this instance. You can also do this from ★ PRO or by
    double-clicking the ceiling badge.
- **Esc** or **E** puts it back together.

### Every other module has its own Billet hardware unit

The Stage, The Land, The Loft, The Orbit, The Bridge, The Void, The Anchor, The Aether, The Mosaic, Innerspace and The Scope each
open on **their own photoreal desk unit**, built from its picture in the 13-module breakdown book. The Matrix has its own 'Cuda
unit (below) and The Crate its turntable rig.

- **Turn it:** like The Bunker, every unit has three views: left 3/4 (the book's angle), straight-on and right 3/4.
  **Ctrl+Alt+←** / **Ctrl+Alt+→**, ✨ FX → View, or drag the unit's body sideways. The controls work in every view.
- **The photo's own 9 knobs turn.** Drag, wheel or double-click them like any knob. Hover a knob to read its value.
- **The six flip switches really flip** (A/B, Δ, MOTION, FLY, BINAURAL, PANELS, left to right).
- **The meters are real needle meters:** each needle moves live (left meter = left channel, right = right; The Scope's middle
  meter shows both).
- **The round window** (The Mosaic's XY pad, The Scope's screen) holds the globe / 3D stage.
- **The Bridge:** the chrome **T-bar shifter** is the DRY / WET of the whole Bridge. Drag it (Shift = finer), use the wheel, or
  double-click for 100%. It slides in the straight-on and right views; in the left view it stays put while you drag and shows
  the value.
- **The Aether:** both tape reels turn while sound plays and stop when it's quiet.
- **E (look inside):** the unit comes apart into its own five parts, each labelled: the **top** (tubes, reels or trim), the
  **control face**, the **meter bridge**, the **circuit boards** (named for what that plugin really does, like OUTDOOR BOARDS on
  The Land or CLIPPER BOARDS on The Anchor) and the **enclosure**. Point at a part to read what it is. **E** or **Esc** puts it
  back together. Every part does something when you click it:
  - **Circuit boards:** take them out. You hear the original at the same loudness (A/B), and the label says OUT. Click again to
    put them back.
  - **Top:** hear only what this unit adds (Delta). Click again to hear it all.
  - **Meter bridge:** the big meters.
  - **Control face:** back to the controls.
  - **Enclosure:** turn the unit to the next view.
- The older photo skins are still in the Skin menu (pick one to swap the hardware for a flat faceplate; **Hardware (3D)** brings
  it back). A saved session keeps whichever look it had.

---

## 5. Basic view (2D knobs and sliders)

**Ctrl+Alt+0** (or ▤ BASIC). A light, plain view that can do everything the plugin can. It draws no 3D graphics, so it costs almost
no CPU or GPU.

- **Hero knobs** across the top: the nine main controls.
- **Tabs** for every group of controls. Each tab shows knobs first, then sliders, then switches and choices.
- **Knob / slider mix:** **Auto** picks per control: Hz, ms, %, drive and mix are knobs; dB, width, pan and position are sliders.
  You can also choose **Knobs** or **Sliders** for everything.
- **Changed tab:** everything that is not at its default, each with a reset dot, plus **Reset all changes** (one undo step).
- **Live activity:** small bars and readouts next to controls that are working, such as "cutting 3.1 dB now".
- **★ Favourites:** star any control and it is pinned to the top row. Remembered per module.
- **Explain:** a one-line plain-English description under every control.
- **Quick moves:** one-click chips. On every module: Wider · Narrower · Safer for streaming · Back to default. On The Bunker
  also: Tighter low end · More sub · Warmer · Cleaner lows. Each move is one named undo step.
- **A/B snapshots + morph:** **Save A**, **Save B**, flip between them, or drag **Morph** to blend. Numbers glide; switches flip at
  50%. Releasing Morph records one undo step.
- **AUTO / MOD badges:** a control pulses **AUTO** when DAW automation or MIDI moves it, and **MOD** when The Matrix modulates it.
- **Smart order:** your most-used controls come first. You can turn this off.
- **Keys in Basic view:** **↑ / ↓** move between controls · **← / →** nudge (Shift = fine) · **Enter** or type a number to enter a
  value · **F** star · **R** reset.

---

## 6. Looks: skins, paint, themes, FX

**Skins.** 54 skin slots (cars and places). Pick one from the skin menu in the footer. A slot uses its photo as soon as one is
installed. **The Skin Editor** (a separate program) makes your own skin from any photo. **📐 Map this faceplate** (✨ FX) lets
you click the sockets on any photo so the real controls sit in them.
The Crate opens on its own faceplate, the **'64 Impala SS** lowrider dash (candy purple, gold insert); the '67 GTO plate it
used before is still in the skin menu.

**Car paint.** Change the paint colour (**Ctrl+Alt+C** opens the colour picker) and finish (**Ctrl+Alt+P** cycles through
them): Factory, Gloss, Metallic, Pearl, Satin, Flat/Matte, Candy, Chrome, and X-ray (see-through, showing the circuitry).
Saved per plugin.

**3D hardware themes (Ctrl+Alt+T).** Hypercar, Art Deco, Glass Dome, Abyssal, Vintage Brass, Holo Glass and Fast Ray Sunset.
A theme applies to the whole session; tick **Only here** to keep it to one instance.

**Floating 3D console (Ctrl+Alt+3, ⬢ 3D).** Raises the faceplate into a floating chassis with thickness and underglow.

**The unit in real 3D (Ctrl+Alt+4, View > 3D model, or search "3D model" with Ctrl+P).** Every plugin's unit as a real 3D model, made from its
photoreal picture. **Drag** to turn it all the way round (Shift = slow), **wheel** or pinch to zoom, **double-click** to put it
back, **← →** turn it 30°, **⟳** turns it slowly by itself (on until you grab it), **Esc** or **✕** goes back to the faceplate.
It opens at the same angle as the faceplate photo. **The knobs and switches work on the model** (every unit with a photo
faceplate: The Stage, Land, Loft, Orbit, Bridge, Void, Anchor, Aether, Mosaic, Innerspace, Scope): a ring sits on each knob -
drag it up / down (Shift = fine), use the wheel, double-click for its default; a light sits on each switch - click it. They are
the same controls as the faceplate and follow the model as it turns, hiding when they face away. **C** (or **◉**) hides / shows
them. **The Pit Wall** in 3D: the amber display is the **TARGET** (drag / wheel), the fader cap is the **TRIM**, the round button is
**LEVEL IT**, the lever is **SIMPLE / EXPERT**, and the VU needle on the model moves with the level (look only). The Bunker,
The Crate and The Matrix are look-only in 3D for now. The models come with the installer part **"3D models"** (about 82 MB,
The Pit Wall's real engines included, not ticked unless you choose it); without it the button says how to get them.

**✨ FX menu**

| FX | Default |
|---|---|
| Window size slider · Graphics (Auto / High / Low) | Auto |
| Words under top-bar icons · Info strip · Smart hints · Help mode | On |
| Audio glow: lamps, neon and painted light pulse with the level | On |
| Power-up when it opens (Replay power-up is in the menu) | On |
| Analog VU needles | On |
| Floating parallax (the plate tilts toward the mouse) | Off |
| Night mode (**Ctrl+Alt+N**): only the lit parts glow | Off |
| Knob ticks & switch clunks | Off |
| Globe scene: Deep ocean, Wireframe, Starfield, Fire, Lava lamp, Rain | Deep ocean |
| View: from the left / straight on / from the right (3D faces) | Left |
| Room behind the unit: Studio desk at night, Midnight garage, Showroom turntable, Dark-glass void, None | Studio desk |
| Underglow breathes with the kick · Globe rises on loud parts · Heat haze when it works hard · Light follows the time of day · Patina (wears in as you mix) · Cinematic open | Off |
| Engrave: your name or studio name etched into the plate | — |
| 🎬 Show it off: records a 10-second clip of the plugin | — |
| 📸 Session snapshot card (**Ctrl+Alt+J**): a 1080×1080 PNG of the globe and track names | — |

**Graphics: Auto** lowers the effects by itself when the computer is busy. **Low** keeps the graphics light on CPU and GPU.

---

## 7. The globe and the 3D stage

Every Solution track appears as a glowing creature on one shared 3D stage. That stage is what you see in the faceplate window.

- **Click the globe** to enlarge it, and click outside it to shrink it back. **Ctrl+Alt+E** keeps it large.
- **Drag** to spin it in any direction (trackball).
- **Ctrl+Alt+Y** changes the style and scene: glass sphere, holographic wireframe, starfield, fire, lava lamp, rain. All of them
  are driven by the audio. It changes the big 3D space too (the every-panel view, Ctrl+Alt+B): each look has its own sky there.
- **Worlds** (after the six looks on Ctrl+Alt+Y, or the look menu > Globe scene > Worlds): Morning clearing, Wildberry glade,
  Night campfire, Forest canopy, Turquoise riverbank, Sunset meadow, Glow stream, Mossy waterfall, Crystal alcove, Woodland bakery,
  Wildflower picnic, Crystal cave party and Granite summit. A real-looking place, moving, wraps all the way round the
  3D space, with the ground under the stage and the lights tinted to match. They come with the installer's **Worlds** part; without
  it the plug-in says so and keeps the look you had.
- **Track creatures** (look menu > Track creatures, or **Alt+Shift+K** to step through):
  - **Cartoon cast** (the default): every track is one of the Umi & Kyo characters - this track is always Umi, then Kyo, Kyoken and the
    rest of the cast in order - and they face you.
  - **Engine parts**: The Pit Wall's real engine parts, one per kind of track, so you can tell them apart at a glance - drums = the
    blower, bass / 808 = the rotor, vocals = a turbo, keys / pads = the intake plenum, guitar = headers, strings / FX = the
    intercooler, the mix / a bus = the V8 block (by the track's name, else by its tone). They turn, faster when the track is loud.
  - **Classic creatures**: the glowing creatures from before.
  All of them grow with the track's loudness. The cast and the parts come with the installer's **3D models** part.
- **◀ FACEPLATE** (top left of the 3D space in the every-panel view) takes you back to the faceplate, same as Ctrl+Alt+B.
- **Moving a track up and down:** hold **Shift** while you drag it.
- **Selecting and moving sounds:**
  - **Tab** selects the next sound.
  - Drag to move it; **Shift**+drag changes its height; scroll changes its width.
  - **G** grabs it, so it follows the mouse.
  - **Home** puts it back in the centre.
  - Arrows move it, and **[** / **]** change its width.
- **P** draws a motion path (tempo-synced); **Shift+P** plays or stops the motion.
- **1–4** switch the view: 3D · Top · Vector (vectorscope) · Spectrum. **F** or **Ctrl+0** resets the camera.
- **Fly (Shift+F or double-click the view).** Walk or fly through the mix with WASD or a gamepad, and grab tracks with the 3D hand.
- **Clashes** glow red. Click a clash for a one-click Unmask (§10).

---

## 8. Listening and checking

| Tool | Key | What it does |
|---|---|---|
| A/B | **B** | Loudness-matched original, so louder doesn't fool you |
| Delta | **D** | Hear only what the plugin changes |
| Binaural headphones | **Shift+B** | Virtual speakers around your head; head tracking via phone, OSC, webcam or gamepad (**Ctrl+Alt+H** recentres) |
| Listening rooms | **R**, then **<** / **>** | 24 rooms: studios, venues, phones, cars, mono. Monitoring only. **Shift+T** runs the Translation Tour |
| Mono check | **Shift+M** | |
| Sub safe-zone | **S** | Overlay showing where the low end is safe |
| Oscilloscope | **Shift+Space** | Surgical precision mode |
| Loudness meter | **Shift+L** | Momentary, short-term and integrated LUFS, plus true peak |
| Analog VU full screen | **Ctrl+Alt+U** | **V** flips the pop-out meter |
| Test-tone analyser | **Ctrl+Alt+A** | Response, phase, harmonics/THD, level transfer |
| Pre-Render check | **Shift+E** | Before you bounce: loudness, true peak, phase, clipping, DC, overruns, monitoring tools left on, with one-click fixes |
| Turn off all monitoring | **Shift+Esc** | Also happens automatically for offline bounces (Safe Bounce) |

**Room correction:** measure your room with any microphone (Room panel → ● SWEEP). Calibration files are supported.

---

## 9. Presets, undo and history

- **V** opens the Vault (presets); **Ctrl+S** saves; **,** and **.** step through presets. Presets are shared by every module and
  also show up in your DAW's preset menu.
- **Ctrl+Z** undoes; **Ctrl+Shift+Z** or **Ctrl+Y** redoes.
- **History (Ctrl+Alt+Z):** every edit, logged once it settles.
  - **Undo This:** undo one change and keep everything after it.
  - **Go Back Here:** return to a point while keeping the controls you tick.
  - The **Whole Rack** tab undoes edits on other tracks too.
- **Macros:** the macro strip holds 5, the bank (**Ctrl+Shift+M**) holds 20. Macros can be bound to keys.
- **Look slots (Ctrl+Shift+O or hold OS):** save and recall whole looks.

---

## 10. Working across tracks (Rack Link)

Press **L** (or click **LK**) to see every Solution instance in the session.

- **Duck groups** work without sidechain routing.
- **Unmask:** a priority track, such as a vocal or kick, makes the rest of its group dip only where they collide.
- **Auto-Align:** fixes timing and polarity between mics on the same source.
- **Glue:** set across the whole suite on The Scope.
- **Panic:** **Ctrl+.** for this track, **Ctrl+Shift+.** for the whole session.
- **Session-wide monitoring off:** switches off the monitoring tools on every track at once.
- **Auto-Connect (Ctrl+Alt+O):** recognises each track (vocal, bass, drums and so on) and places it in a spatial zone.
- **AI Analyze (A, then 1–6):**
  1. Mix Match
  2. Spatial Optimization
  3. Dialogue Ducking
  4. Cinematic Cues (**Ctrl+Alt+K** adds a cue at the playhead)
  5. Emotional Resonance
  6. Metadata Embedding (writes ADM, iXML or JSON)
- **Modulation matrix (Ctrl+Alt+X, in The Matrix):** LFOs, envelopes and macros can drive any control on any track.

### Time-savers

Open them with **⏱ TOOLS** in the top bar or **Ctrl+Shift+X**. Everything here is off until you use it, and every change it
makes to your settings is **one undo step**.

- **Copy / paste settings (Ctrl+Shift+C / Ctrl+Shift+V).** Copy takes every setting of this plug-in (not the listening tools
  like A/B, Delta or the listening rooms, and not per-track roles such as "this track is dialogue"). Paste it into another copy
  of the same module. Pasting into a different module is refused, and it tells you why.
- **Send settings to other tracks (Ctrl+Shift+S).** Lists every other copy of this module open in the session. Tick the tracks
  and press **Send settings**: they take this track's settings straight away.
- **Linked groups, relative (Ctrl+Shift+G cycles Off / A / B / C / D).** Put several copies of the same module in one group.
  Turning a control on one of them moves the same control on the others **by the same amount** - not to the same value - so
  their balance stays. Turn input +3 dB on the kick and the snare's input goes +3 dB from wherever it was. A control that
  reaches the end of its range stops there. Only moves you make count (not DAW automation). Saved with the session.
- **Action recorder (Ctrl+Shift+A starts and stops).** Records the moves you make - knob turns, typed values, quick moves -
  one step per knob turn. Name it and it is saved for every Solution plug-in on this computer. Replay it on another track as
  **Values** (the controls go to the values you recorded), **Moves** (the same changes from where that track is) or
  **▶ In time** (the moves play back at the speed you made them).
- **Notes + session to-do (Ctrl+Shift+N).** Notes for this track, saved with the session. The to-do list is for the whole
  session: add an item in one plug-in and every Solution plug-in in the session has it. Tick items off or remove them.
- **Recall sheet (Ctrl+Shift+E).** Writes a printable page (HTML) and a plain text file listing every setting that is not at
  its default, on every Solution plug-in open in the session (any module), grouped by track, with your notes and the to-do
  list. Saved in *Documents\Billet Audio Works\Recall Sheets* and the folder opens for you.
- **Session templates (Ctrl+Shift+T).** **Save template** keeps the settings of every Solution plug-in open in the session.
  **Load** puts them back: each track gets the settings of the track with the same name and module, then any track of the same
  module in order. Tracks in the template that aren't open are listed. Templates are kept for every session on this computer.
- **Smart start (Ctrl+Shift+L).** Press play, then **Listen & suggest**. It listens for 3-8 seconds (only the parts where the
  track plays count) and measures the level, the low / mid / high balance, the punch (peak to average) and the stereo width.
  Then it suggests a starting point for this module - usually one of its factory presets, plus an input / output trim when the
  track comes in far from -18 dBFS - and tells you why in plain words. Nothing changes until you press **Accept**; **Ignore**
  leaves everything as it is.
- **Song-section scenes (Ctrl+Shift+B).** A scene is a snapshot of this plug-in for a range of bars, like Verse (bars 1-8) and
  Hook (9-16). Set the controls, give the bars, press **Add scene from these settings**. While your DAW plays, the plug-in glides
  into each scene starting on its first downbeat, over the glide you choose (jump, 1, 2, 4 or 8 beats), using your DAW's bar
  position. If the bar before a scene belongs to another scene, the glide starts from that scene's settings. A tweak you make
  inside a section stays until the next section starts. **Update** stores the current settings in a scene. Adding the first
  scene switches scenes on; the **Scenes on** box turns them off. Saved with the session. Scenes move the controls like
  automation does, so don't also automate the same control in your DAW.

How the session-wide parts work: every open Solution plug-in keeps a small file with its settings in the suite's settings
folder (*Live*), refreshed every two seconds and removed when the plug-in closes. The recall sheet, templates and the shared
to-do read those files, so they work across every module. Copy-to-track, send and linked groups go through Rack Link, so they
work between copies of the same module.

---

## 11. Surround, Atmos beds and ambisonics

- **Any channel layout from mono to 64 channels.** That covers stereo, 5.1, 7.1, 5.1.2, 5.1.4, 7.1.2, 7.1.4, 9.1.6 and larger
  bed layouts. Channels the host doesn't name are spread evenly.
- **Ambisonics (AmbiX ACN/SN3D) up to 7th order.**
- The module output is placed at its 3D stage position, using energy-preserving 3D panning and an optional LFE send.
- **Atmos objects:** the plugins sit on **bed** tracks. Object panning and the renderer belong to your DAW. Object positions
  from the 3D stage can be exported as ADM metadata (AI Analyze → Metadata).
- **Speaker sets (Ctrl+Alt+Shift+W, or the picker under the speaker map).** When a track's output is a plain multichannel
  output (the DAW just says "14 channels"), pick what the speakers are and the sound is placed on them:
  **Height 9.1** (5.1 + 4 high), **Height 10.1** (9.1 + a top speaker straight overhead), **Height 11.1** (5.1 + 5 high + top),
  **Height 13.1** (7.1 + 5 high + top), **Cinema 7.1.4** (in the usual bed channel order), **Cinema 9.1.6** (adds front wides
  and top middles) and **22.2** (three layers, 24 channels). A set only plays when the output has that many channels - the
  picker says how many each one needs; otherwise the track's own layout is used. The angles follow the ITU-R BS.2051 speaker
  positions (height speakers 30° up, the top speaker straight up, the 22.2 bottom layer 30° down). The speaker map shows the
  height ring inside, the top speaker in the middle and the bottom layer as small squares outside. Saved with the session.
  Both LFE channels of 22.2 get the low end.

### Send to Atmos (one click)

**AI Analyze → 6 Metadata → ⇪ SEND TO ATMOS, or Ctrl+Alt+W.** Press it on any Solution track. Every Solution plug-in in the
session (in any plug-in file) is armed. Play the song - or bounce it - from where you want it to start. Each track records what
it sends out (its sound before the speaker placement) and where it sits on the 3D stage, ten times a second, exactly in step
with the audio. When the DAW stops, the track you pressed it on writes everything into one folder
(*Documents/Billet Audio Works/Sent to Atmos/Session <date>*):

- **…objects (ADM BWF).wav** - every track as two mono objects (its left and right half, placed where it sits on the stage,
  spread by its width), 24-bit, with **ADM object metadata** (the open ITU-R BS.2076 format: an *axml* chunk plus a *chna*
  channel map). Import it in a DAW or object renderer that reads ADM BWF files. Past 59 tracks each track becomes one mono
  object, so the usual 118-object limit holds.
- **…bed c714.wav** - the same mix rendered onto speakers: **Cinema 7.1.4** by default (pick another speaker set in the card),
  32-bit float so nothing clips. Put it on a bed / multichannel track if your DAW can't read the ADM objects.
- **…objects.json** and **…objects.csv** - every object's position over time (seconds from the start of the files; azimuth
  + = right). **…objects.adm.xml** - the ADM on its own. **Read me.txt** - what is in each file and the channel order.

Press it again while it records to **stop and write** at once; **CANCEL** stops without keeping anything; **📂** opens the folder.
Things to know (honestly):
- This is **not** the proprietary master file of any one renderer - it is the open ADM BWF plus a channel bed. Whether your
  DAW imports the ADM objects directly depends on the DAW; the bed and the JSON / CSV always work. It hasn't been tried in a
  real object renderer here - only checked against the ADM / BWF layout.
- A loop or a jump on the timeline ends a track's recording (play it through once). Tracks with no track name from the DAW
  are numbered ("The Stage 1", "The Stage 2").
- A plain WAV stops at 4 GB: a very long or very big session writes the bed and the position files, and says the objects file
  was too big (send a shorter part). The recordings are kept in a *capture* folder only until the files are written.

---

## 12. Control from anywhere

- **MIDI learn:** **K** learns the control under the mouse; right-clicking any control also works. The MIDI controllers panel
  (**Ctrl+Alt+M**) has presets for popular controllers and works with joysticks and gamepads.
- **Voice (Shift+V):** say "Solution …" followed by a command. It works offline and includes DAW transport (LUNA keys built in).
- **Phone or tablet (📱):** control the plugin from a phone on the same Wi-Fi, using a pairing code. Also includes the Mobile Skin
  Studio.
- **VR:** ENTER VR shows the 3D stage in a headset, using the system's OpenXR runtime. **Display / VR cycle:** **Ctrl+Alt+V**.
- **Headset over Wi-Fi (Ctrl+Alt+Shift+V):** a standalone headset (for example a Quest headset) shows your tracks around you
  in its own browser - no cable, no app; it can also play / stop your DAW if you switch that on. See below.
- **LAN DSP:** offload processing to another computer running Solution Utility.

### Headset over Wi-Fi (VR in the headset's own browser)

Every Solution track in your session floats around you in 3D at its real place (its azimuth, elevation and distance in metres),
with its live level. Grab one with a controller (or pinch it with your hand) and move it: the track's own position controls
follow, exactly as if you dragged it on the 3D stage. The floating panel shows the main controls of the track you last touched.
Nothing gets installed on the headset or on the computer - the plug-in itself serves the page.

**Switch it on.** Billet Audio Works hub → **🥽 Headset over Wi-Fi (VR)** (or the 📱 remote panel → **HEADSET OVER WI-FI**, or
**Ctrl+Alt+Shift+V**), then **SWITCH ON** (**Ctrl+Alt+Shift+L**). It is **off** every time you open a session; any one Solution
plug-in can serve it and the page shows every Solution track in the session.

**Open it in the headset.** In the headset's browser go to the short address the panel shows (for example
`http://192.168.1.20:47790/vr`) and type the 8-character code (like `K7QM-3PXA`; capitals, dash and spaces don't matter).
On a phone or computer you can scan the QR code or open the full link instead. **↻ NEW CODE** (**Ctrl+Alt+Shift+N**) makes a
new link and code; the old ones stop working at once. Five wrong codes lock the form for a minute.

**The one-time step in the headset (do this once).** Headset browsers only allow VR on "secure" pages, and a page that comes
from your own computer over Wi-Fi doesn't count as secure on its own. You tell the headset's browser once that your computer
is fine:

1. Put the headset on and open its **browser**.
2. In the address bar type **chrome://flags** and open it.
3. In the search box at the top type **insecure**. The setting is called **Insecure origins treated as secure**
   (its code name is `unsafely-treat-insecure-origin-as-secure`).
4. In the text box under it type the address the plug-in shows under *FIRST TIME ONLY* - for example
   `http://192.168.1.20:47790` (just the start: `http://`, the numbers, the colon and the port, nothing after it).
5. Change the setting next to it from *Default* to **Enabled**.
6. Tap outside the text box, then press **Relaunch** at the bottom. The browser restarts. (If you like, open
   **chrome://flags** again afterwards and check the address is still there.)
7. Open the short address again and type the code. Now **ENTER VR** appears (and **PASSTHROUGH**, to see your room).

You only do this again if your computer's network address changes (the plug-in always tries the same port, 47790, so the
setting keeps working). Until it's done, the page still works as a normal 3D view - it tells you this step right on the page.

**In VR:** point at a track and pull the **trigger** (or pinch with your hand) to grab it; the **grip** grabs too; push the
thumbstick forward / back to send the track farther / closer while you hold it; let go to drop it. Reach into a track to grab
it directly. Point at the floating panel and pull the trigger on a bar to set that control (hold and slide). Distances are real
metres (0.5 to 40 m); the ring on the floor is 2 m.

**Without VR** (a computer, a phone, or before the one-time step): drag a track with the mouse or a finger to move it across the
floor; **Shift**-drag (or a second finger) to raise or lower it; drag empty space to look around; wheel or pinch to zoom; click a
track (or pick it in the list) for its controls; **Tab** = next track.

**Play / stop from the headset (off by default).** In the plug-in's Headset panel switch on **HEADSET PLAY / STOP**
(**Ctrl+Alt+Shift+P**). It is off every time you open a session, and only a headset that opened *this* link (the token in the
address, or the code) can use it. Then the page - in VR on the floating panel, and in the normal 3D view - has big buttons:
**⏮** back to the start, **◀ BAR** / **BAR ▶** one bar back / on, and **▶ PLAY / ■ STOP**. In VR: **A** (or **X**) on a
controller = play / stop, **B** (or **Y**) = back to the start, or point at a button and pull the trigger / pinch. On a keyboard:
**Space** = play / stop, **Home** = back to the start. The button shows what the plug-in actually reads back from your DAW's play
head (PLAYING / STOPPED, bar and beat) - not a guess. If no audio is running through the plug-ins it says *not running*.

How the plug-in starts your DAW - a plug-in can't press the DAW's play button by itself, so it uses the first of these that works:

1. **ARA** (the proper way): The Pit Wall or The Crate in a track's **ARA slot** (LUNA: the track's **WARP** button → **ARA**).
   ARA lets a plug-in ask the DAW to play, stop and move its play head. Bars are turned into seconds at the current tempo
   (if your song changes tempo, a bar jump can land a little off - play / stop and back to the start are always exact).
   Whether the DAW answers is up to the DAW: it is part of ARA 2, but it hasn't been checked in LUNA yet.
2. **The Crate's own clock:** when The Crate plays on its own clock while the DAW is stopped (hook check, A/B lock, practice,
   auditioning, the DJ decks), the headset starts / stops The Crate itself and can send it back to the start of the loop.
   (DJ decks go back with each deck's CUE, not from the headset.)
3. **Space in the DAW - only if you tick it** (Headset panel: *Headset play / stop: press Space in the DAW*, off by default,
   Windows only): the plug-in posts one Space key press to your DAW's main window. This only works if your DAW uses Space for
   play / stop and takes keys sent to its window, and it needs a Solution plug-in's window to have been **opened once** in this
   session (that's how the plug-in finds the DAW's window). It never presses Space to "play" when the DAW is already playing, or
   to "stop" when it can't see the play head; it can't go back to the start or move by bars.

If none of these is there, the page and the panel say so and why. A held button or a stuck controller can't hammer the DAW:
the plug-in takes at most 5 presses a second.

**What it never does:** no sound goes to the headset - you hear the mix in the studio as always. Besides play / stop (only when you
switch it on) it can only move tracks and turn each track's main controls (the same ones as in Simple view) - never record,
presets or anything else. If you want sound on a device, The Crate's phone monitor (artist cue mix) plays in a browser too,
about 0.3 s late.

**Good to know:** same Wi-Fi only, and the link isn't encrypted - use it on your own network. Windows may ask once to let your
DAW through the firewall: allow **private networks**. Moves arrive at the other tracks a few times a second, so a track you
let go of may glide into place.

---

## 13. The 15 modules

Every module starts neutral, and its extra engines are off until you turn them up.

| Module | What it is |
|---|---|
| **The Bunker** | Low end: sub-harmonic synth, dynamic low shelf, three-band Mid/Side matrix, Infrasonic Lift (**I** / **Shift+I** WIDE). 3D face + exploded view. |
| **The Stage** | Spatial placement: azimuth, elevation, Haas, depth, room size |
| **The Land** | Outdoor acoustics: ground bounce, 7 surfaces, air absorption, wind, terrain |
| **The Loft** | Height and air: Elevation (pinna height cues, 0° level to 90° overhead), a ceiling bounce from the Ceiling Height you set plus Ceiling Tail flutter, the warm-gold Air Tubes (open top end from Air Freq up), Smooth (holds the air back on sibilance), Spread, Dry/Wet. At its defaults it passes the sound through untouched. |
| **The Orbit** | Triode tube stage, Regen Throttle clocked loop, Auto-Connect |
| **The Bridge** | Hosts other plugins (VST3, and AU on Mac): chain of 4, dry/wet, CV knobs, sidechain over Rack Link |
| **The Void** | Draw a room: image-source reflections, FDN tail, Warp, Scramble |
| **The Anchor** | Clipper suite: single or 4-band, 6 curves, transparent limiter mode, up to 16× oversampling |
| **The Aether** | Particle cloud (granular) + delay + Foley from picture |
| **The Mosaic** | Spectral morph with a 4-corner XY pad |
| **Innerspace** | Your mix on virtual studio monitors, on headphones: 24 listening rooms (Room, Room Amount), Speaker Angle and Distance, Head Turn / Tilt / Size, Head Tracking (OSC, phone, gamepad). Switch it on with **🎧 INNERSPACE MONITORS** or **Ctrl+Alt+I**. A monitoring tool: Safe Bounce switches it off in offline renders. |
| **The Matrix** | Session-wide modulation (4 LFOs, envelopes, macros, 32 routes) |
| **The Scope** | Analysis and session glue: diagnostics, meters, suite-wide Glue |
| **The Crate** | Beat swapper: browse a folder of beats and hear any of them under your vocals, in time and in key (see below) |
| **The Pit Wall** | Automatic gain staging: it rides one plain fader to put the track at -18 (or -20, or your own) dBFS RMS. SET learns once and holds; RIDE follows the song. No compressor, no limiter, nothing coloured (see below) |

**Every plugin has its own face.** Its own controls sit up front (and in the sockets of its photo faceplate). The spatial
controls every plugin shares (azimuth, elevation, Haas, M/S, depth, width…) are one flip away: **SPACE ▸** (bottom right) or
**Shift+Tab**, and back again. The Stage's own controls are the spatial ones, so it has no flip.

**Your look is remembered.** Each plugin keeps its look in your session (view, faceplate or hardware face, skin, window size,
SPACE flip, Crate layout and the rest). And the last look you chose becomes the starting look of every **new** copy of that
plugin, in any session (saved in *Billet Audio Works/The Solution/Settings/look_defaults.json*).

**Faceplate switches move.** Flip switches on the photo faceplates really flip: the lever snaps up when it's on and down when it's
off, and follows the setting when it changes from a shortcut, MIDI or the DAW. Lamp switches light up, buttons press in.

**The Matrix's hardware face** (the real 'Cuda unit, Panther Pink): every part is live. The 7 switches in each LFO bay pick the
wave shape (the lever really flips), the knobs turn (drag up / down, Shift = fine, double-click = default, mouse wheel), the
little screens show each LFO and the envelopes live, the three VU meters show the LFO bus, ENV 1 and CV out. Patching: click a
source's jack, then click an empty hole in the patch bay; pick the track, the control and the depth. Click a used hole to change
or unpatch it. **E** explodes it: the faceplate lifts and the real insides fan out (VU block, LFO boards, envelope follower, patch-bay bus,
enclosure, cables), each labelled; E or Esc puts it back. **PANEL VIEW** (Alt+P) flips to the clean panel below.

**The Matrix's face** (1970 'Cuda, Panther Pink and graphite): 4 LFO bays (live scope of the real LFO, 7 wave-shape switches,
sync, rate), three VU monitors (LFO bus, ENV 1, CV out), 4 big macro knobs, the envelopes (live scope, attack, release) and the
**CV patch bay**: click a source's jack, **+ PATCH** (P), pick the track and control and set the depth (−100% to +100%). Each
route is a cable that glows with its signal. ROUTE TABLE shows every route as a list.

---

### The Crate: swap the beat under your vocals

Don't love the beat? Put **The Crate** on your vocal track (or vocal bus), open it (**Ctrl+Alt+R**, it opens by itself the first
time) and click **＋ FOLDER** to add a folder of beats (MP3, WAV, AIFF, FLAC, OGG; sub-folders included; new files appear by
themselves). Each beat is analysed once for **tempo, downbeat, key, tuning and loudness**.

- **Double-click a beat (or Enter):** it plays under your vocals **stretched to your session tempo and lined up on the bar**. A new
  beat waits for the next bar line, then crossfades in (Shift+Enter switches straight away). Bouncing renders the same thing.
- **Key match (Shift+K): Off · Move beat · Move vocals.** Move beat pitch-shifts the beat to your vocals' key (smallest move,
  ±6 semitones, tuning corrected to the cent). Move vocals pitch-shifts your voice to the beat's key instead (formant-preserving;
  the DAW compensates its delay while it's on). Your vocals' key is detected from the last 30 s of singing, or set it by hand.
- **Tempo:** Auto plays each beat at half, normal or double time, whichever is nearest your session; or force ½× / 1× / 2×.
- **FIT score** on every beat: how well it suits your vocals (key, how far it stretches, room left for the voice, groove). Sort by it.
- **Deck view:** Now Playing (spinning record, waveform, hot cues) and Next Up with **DROP ⇥**. **List view** for a plain list.
- **The old-school rig:** The Crate's main face is a photoreal 1984 basement setup - two graffitied turntables and a battle mixer
  in front of a brick wall tagged BILLET AUDIO, FAST RAY and "the engineer". It's live: the record labels print the beat playing
  (left) and the next one (right) and spin with the music, the mixer's VU needle moves, the bare bulb breathes with the kick, the
  left / right upfaders set the beat / vocal level (drag them), the left record opens The Crate, the right record drops the next
  beat, and **E** (or ⊕ EXPLODE) takes the rig apart into its real parts - vinyl, slipmat, platter, tonearm, plinths, mixer - with
  labels. The same photo rig sits on top of DJ mode (drag a record to scratch, click a label to play / pause that deck, drag the
  crossfader and upfaders) and is the Now Playing record. **◐ 3D LOOK** switches to the code-built 3D version (rotatable) to
  compare; your choice is remembered.
- **DJ view (the DJ button, or Tab):** The Crate also works as DJ software, with your vocal as a channel on the mixer.
  - **Two decks:** waveform (click to jump), jog wheel (drag = scratch, Shift+drag or scroll = nudge), pitch fader ±16%, KEY lock,
    SYNC to the master (MASTER picks which deck leads), CUE, loops (½–16 beats, EXIT), beat jump (4 / 16 beats), 4 hot cues,
    ⇩ LOAD (loads the beat selected in the list).
  - **Mixer:** HI / MID / LOW per deck (all the way down = kill), one-knob FILTER (left = low-pass, right = high-pass), channel
    volumes, crossfader (Smooth or Cut curve), FX unit (echo / reverb / flanger in 1/4 to 2 beats; FX on a deck sends it there),
    VOCAL channel fader, ● REC (records the whole mix to *Documents/Billet Audio Works/Crate Mixes*).
  - **Sampler:** 8 pads - Shift+click loads the selected sound, click plays it (on the next beat with Quantise on).
  - **Stems on each deck:** the STEMS row on a deck has **DRUMS, BASS, VOCAL, OTHER**. Click one to mute it, click again to
    bring it back, **Alt+click** to solo it, **⟲** for all four. Keys **5 6 7 8** do the same on the active deck (**Alt** =
    solo). The first time, the track is split (FAST or CLEAN, whichever the beat swapper is set to; it says *splitting…*) and
    the split is saved, so it's instant next time. Levels glide, so a mute never clicks; scratching keeps the mutes too.
  - **Follow DAW:** while your DAW plays, the decks follow its tempo and bars; off = a free DJ clock.
  - **Automix (Alt+Shift+A, or the Automix box):** the two decks mix a queue of beats by themselves. In the AUTOMIX card pick the
    **queue** (your shortlist, or the list as it's sorted - best fit first), how long each **blend** is (4 / 8 / 16 bars) and how
    long each beat **plays** before the next comes in (16 / 32 / 64 bars, or to the end). The next beat is loaded on the free deck,
    then brought in **exactly on a 4-bar phrase** of the beat that's playing - its bar 1 on that bar line - and **beatmatched**
    (half / double time is understood: a 70 BPM beat plays under a 140 one at its own speed). During the blend the crossfader
    moves across, the new beat's bass stays off until the half-way bar, then the **bass swaps**, and the old beat gets a high-pass
    sweep on the way out. Then the new beat is on air and drifts back to its own tempo over a few bars. The card shows what's on
    air, the bar the next one comes in on, the blend %, and what's next. **Stop it any time** (the box, ■ STOP or Alt+Shift+A):
    the crossfader, EQ, filters and pitch stay exactly where automix left them and are yours again - nothing jumps.
    Automix runs on the decks' own clock (not the DAW's).
  - **Keys:** Q/W cue/play deck A · O/P cue/play deck B · hold Z/X or N/M to nudge · ←/→ crossfader · 1-4 hot cues (Shift sets)
    · L loads into the active deck.
  - **Controllers:** every knob and fader (crossfader, volumes, pitch, EQ, filters, FX, vocal, master) is a plugin parameter, so it
    can be automated and MIDI-learned; the MIDI panel has a *generic 2-deck DJ (CC 1-16)* preset.
  - **🎛 CONTROLLER (Alt+Shift+M):** plays the decks from a DJ controller. Pick a **layout** - *2-deck controller (standard
    layout)* (deck A on MIDI channel 1, deck B on channel 2, the mixer on channel 3), *2-deck controller (one channel)* or *Mixer +
    pad controller* (a 2-channel mixer on channel 1 plus a 16-pad grid on channel 10). These are generic layouts: if a button or
    knob on your controller doesn't answer, press **LEARN** next to that DJ control in the list and move the control - done (one
    control does one job; learning it again moves it). Buttons: play / pause, cue (back to bar 1, stopped), sync, loop 4 beats,
    load (the beat marked next up), FX send, hot cues 1-4, nudge slower / faster, the 8 sampler pads and automix. Knobs and faders:
    volume, pitch, EQ low / mid / high, filter, crossfader, FX amount, sampler level (the middle of a knob is the control's middle).
    Jog wheels (relative): nudge while playing, move through the track while stopped. **⤓ SAVE / 📂 LOAD** keep mappings as files
    (*Crate/Controllers*, share them); the mapping you use is also saved with the session. **ON / OFF** switches it. Your DAW has to
    send the controller's MIDI to the track The Crate is on (in the Standalone app: Options > MIDI inputs).
  - **⇪ IMPORT (Alt+Shift+I):** see *Importing playlists and crates* below.
- **Galaxy view:** your whole crate as a 3D star field. Left-right = energy, up-down = brightness, depth = mood (dark to bright);
  similar beats cluster together. Colour = key (Camelot), size = fit with your vocals, ★ beats shine brighter, filtered-out beats
  fade. Lines join the selected beat to its 5 closest relatives; the playing beat has a ring that pulses with the music.
  Drag to orbit, scroll to zoom, Shift+drag to pan, click a star = next up, double-click = play it, double-click empty space or
  **R** = whole view, **F** = tour (the camera glides from best fit to best fit). In low graphics it draws a light 2D version.
- **Autopilot (4 or 8 bars):** a new best-fitting beat every few bars while you listen. **K** keeps it (shortlist), **X** skips.
- **≈ More like this (M):** sorts the crate by how much each beat sounds like the one playing.
- **Hot cues 1–4:** Shift+click (or Shift+1–4) sets a cue; click jumps the beat there from the next bar.
- **Line it up:** drag across the waveform to choose where the beat sits against your song; **−5 ms / +5 ms** nudge it (Shift =
  1 ms; **hold** a button to keep going); **−8 −4 −1 / +1 +4 +8** move it whole beats (keys **[ ]**, Shift = 4, Alt = 8). The
  readout between the ms buttons shows where this beat sits (double-click it to reset). **Every beat keeps its own nudge**,
  saved in your session: come back to a beat and it's exactly where you left it.
- **◎ AUTO-ALIGN (A):** The Crate lines every beat up with where your vocals really sit: the beat's grid on your syllables (so a
  song recorded over a beat that wasn't on the DAW's grid still lines up) and its hook under your hook. Your own nudges always
  win. **ALIGN NOW (Shift+A)** does it once. If a beat drifts off where your vocals are, a **BEAT 23 ms early · FIX** chip shows
  up; click it to fix.
- **🎤 LOAD VOCAL… (V):** load your vocal (a stem or a bounce). The Crate **plays it under every beat**, locked to the song, and
  learns your song from it straight away (no play-through). Perfect for the **Standalone app** or a session without the vocal.
  A WAV bounced from your DAW starts where it was bounced from (its time stamp); otherwise at bar 1, and **⇤** moves it to the
  playhead. **▶ PLAYING / ■ LEARN ONLY** switches it: if this track already has your vocal, The Crate only learns from the file.
  **✕** unloads it. It comes back with your session (file, start, on/off).
- **SIMPLE / PRO (P):** Simple shows only what you need to pick a beat: the list, now playing, next up and three big buttons
  (**◀ BACK · ♥ KEEP · NEXT ▶**, plus 🎤 for your vocal). Pro shows everything. Your choice is remembered.
- **First time:** the GET SET UP card has three buttons: your beat folder, your tag sound, a vocal.
- **A/B (Q):** flips right now between the beat playing and the one before, at the same spot in your song, so you compare the
  same part every time.
- **Tags (T, or right-click a beat):** your own words (dark, bouncy, gospel...). The most used ones show as **#chips** in Pro: click
  one or more to show only those beats. Search finds tags too.
- **Next up learns:** in best-fit order, beats that sound like the ones you kept (♥) move up and ones like those you skipped move
  down.
- **Undo everything (Ctrl+Z, redo Ctrl+Shift+Z or Ctrl+Y):** beat swaps, nudges, slides, stems, levels, key and tempo settings;
  a fader drag or a held button counts as one step. (↶ LAST BEAT still goes back one beat from the next bar.)
- **📦 PACK (MY SONG row):** one folder for the artist in *Documents/Billet Audio Works/Crate Packs*: the beat file, its four stems,
  your vocal, a rough mix of the vocal over the beat as The Crate plays it (or 60 s of the beat if no vocal is loaded) and a
  Read me with BPM, key, how it was played, producer, licence, tags and notes. 📂 opens it.
- **🎬 VIDEO (Y):** load a music video, a film scene or your own footage (LOAD VIDEO…, or drop it on the Crate screen). It
  plays in time with your song while you swap beats under it: it starts at the bar you set (**STARTS AT BAR −1 / +1**, **⇤ HERE**
  = the playhead's bar), follows play / stop and parks on the right frame while you scrub. Its own sound is off unless you turn
  up **VIDEO SOUND**. The video stays on your computer.
- **⇩ CLIP (Shift+Y): promo clips.** Makes a video of the beat that's playing, exactly as The Crate plays it (tempo, key, nudge,
  stems), over your video, or over a gold visualizer that moves with the beat when no video is loaded. Pick:
  - **Length** (15, 30, 60, 90 s or any length), **from bar**, and **shape**: 9:16 (Reels, TikTok, Shorts), 16:9 (YouTube) or 1:1.
  - **Tempo:** the beat's own (best for a beat promo) or your song's (with your vocal, or to keep a video's timing).
  - **With my loaded vocal** (when one is loaded): the artist's vocal over the new beat.
  - **Tag sound:** your producer tag (PICK… once, it's remembered). It plays about 2.5 s in, and again 8 s before the end on
    clips of 20 s or more, at the level you set.
  - **Text on screen:** your tag name; and the beat's name, BPM and key at the top.
  The sound is made first, then every frame is drawn and encoded **faster than real time** with the computer's own H.264
  encoder (the graphics card's when it has one); the status shows how many times faster, and **■ STOP** or **Esc** stops it.
  Over your own video it goes as fast as the video can be stepped through. On a computer without that encoder it records in
  real time instead (a 30 s clip takes about 30 s). It's saved as an MP4 in *Documents/Billet Audio Works/Crate Clips*
  (WebM if this computer can't make MP4);
  📂 SHOW IT opens the folder. Use footage you own or have the rights to.
- **VIDEO TOOLS (in the clip window, all off until you pick them).** The plug-in works out the timing from the clip's own sound -
  where the beats and bars fall, the strongest hits, and the drops (where the beat comes back in hard after a quieter bit) - and
  the picture follows it:
  - **Cut to the beat (Alt+Shift+1 cycles):** off, every beat, every 2 beats, every bar or every 2 bars. Your footage - the 🎬
    video plus anything you add with **+ FOOTAGE…** (several files at once; ✕ removes one) - is cut on that grid. The shots
    take turns, and each piece of footage carries on from where it left off, so nothing repeats until a file runs out.
  - **Drops on the cuts (Alt+Shift+2):** there's always a cut at a drop, even off the grid, with a white flash.
  - **Hit points (Alt+Shift+3):** the picture punches in on the beat's strongest hits.
  - **Auto vertical (Alt+Shift+4):** for a 9:16 clip from wide footage, the crop follows where the movement is (or the
    brightest part of a still shot) and glides there, instead of always cutting the middle out.
  - **Stems drive the visuals (Alt+Shift+5):** the drums punch the picture, the bass glows warm from the bottom, the music
    colours it and the vocal lights up the text. Split the beat's stems first (**S**); if they aren't split the clip says so.
  - **⚔ BATTLE CLIP (Alt+Shift+Y):** the first two beats on your shortlist (else this one and the next up), half the length each,
    shown as **BEAT A** and **BEAT B** with no names, ending on "A or B? Vote in the comments". The status line tells you which
    beat was A and which was B. Your tag plays in each half (when the halves are 20 s or longer, at its two places).
  - **🏷 TYPE BEAT PACK (Alt+Y):** makes the clip, plus a cover picture (1280x720, a frame at the first drop with the beat's name,
    BPM and key) and a text file with a **title**, **description** and **tags** made from the beat's tempo, key, your tags and the
    producer name in its notes. **Type beat for** is only what you type there - nothing is filled in for you. All three files go
    in *Crate Clips*.
  - Auto-edit and battle clips need the fast clip maker (the computer's H.264 encoder); without it, switch Cut to the beat off.
  - **Not built: auto captions.** The suite has no free speech-to-text engine that can read a song yet (the voice control only
    knows its own command words), so captions aren't faked.
- **🎞 SYNC (Alt+Shift+E): sync pitch pack.** One folder in *Documents/Billet Audio Works/Sync Pitch Packs* to send to a music
  supervisor: the beat file, its 4 stems, **30 s** and **60 s edits** (starting 4 bars before the first drop, with your tag and a
  fade at the end), a **Sync sheet** (title, producer, licence, tempo, key, length, loudness, mood tags, every drop and hit point
  as a timecode, and the things to fill in before sending: contact, splits, publisher, one-stop), and **Cue points.csv** with
  the same drops and hits for an editor.
- **Slide the beat or your vocal (SNAP):** drag the beat's waveform left or right to slide it against your song, like moving a
  clip; drag the blue **VOCAL** strip under it (shown when a vocal is loaded) to slide your vocal. Both snap to the **SNAP** size
  next to the nudge buttons: **1, 5, 10 or 25 ms, ¼ or ½ beat, 1 beat or 1 bar** (Shift+G steps through them; your choice is
  remembered). Big snaps follow the picture; small ones move one step every few pixels. **Ctrl+drag** is ten times finer.
  **Alt+drag** on the beat jumps it to the spot you point at (the old scrub). The beat's slide is saved for that beat, the
  vocal's start with the session; the vocal strip shows the bar it starts on.
- **🎤 VOCALS (your vocal library, B):** the switch next to the search box flips the list between your **beats** and your
  **vocal takes**. Add folders of vocal takes with **＋ FOLDER** (sub-folders too, so one folder per song or per artist works
  well); each take is checked once for tempo and key, just like beats. Folder chips filter, the search finds names, folders and
  notes, ★ stars your favourite takes, right-click adds a note, and the columns sort (name, folder, tempo, key, last used, date).
  **Double-click a take (or Enter)** to load it: it plays under every beat and teaches The Crate your song, exactly like
  🎤 LOAD VOCAL. The take playing now is marked 🎤. The vocal library has its own index
  (*Crate/vocals_index.json*), so your beat crate is never mixed with your vocals.
- **◫ STEMS (S):** splits the playing beat into **DRUMS, BASS, VOCAL and MUSIC** and gives each one a level. Click a name to
  turn that stem off or on, **Alt+click** to solo it, double-click a fader for 0 dB, **⟲** for all four at 0 dB.
  **INSTRUMENTAL (I)** turns the vocal stem off: a full song (or a beat with a loud producer tag in the middle) becomes a beat
  you can swap under your song. How it works: the split is done right here on your computer with signal processing (no AI
  model, no download) in a few seconds per beat; the chip shows the progress, and until it's done the beat plays as it is. With
  all four at 0 dB the beat is untouched. The vocal stem is whatever is sung or played in the centre of a stereo file, so a
  lead synth in the middle can land there too, and a mono file has no vocal stem. The Versions Pack renders with the same stem
  levels. (Each DJ deck has its own stem buttons - see DJ view.)
- **FAST / CLEAN (Shift+S, the button next to ◫ STEMS):** **FAST** is the split described above. **CLEAN** uses an AI model
  (Demucs, free and open source) for much cleaner vocals, drums and bass: about 10-30 seconds per beat with an NVIDIA graphics
  card, a few minutes without one. It runs on your computer; nothing is uploaded. CLEAN needs a **one-time setup** (free,
  about 3 GB): tick **"AI stems for The Crate (CLEAN)"** in the Solution installer, then click **⤓ SET UP AI STEMS** in The
  Crate (or Start menu > *Set up AI stems*). Until it's set up, or if a split ever fails, The Crate uses FAST and the chip
  says why. **Every split is saved**, so a beat you've split before is instant, FAST or CLEAN. **▣ SAVED** shows how much is
  saved (up to 4 GB, the oldest go first); **Shift+click** clears it; **Alt+click** opens the AI stems logs (kept in *Billet Audio Works\Logs*; removing AI stems or clearing saved splits never deletes a log). The 📦 Pack and the
  Versions Pack use the same choice. To take it all off your computer: Start menu > *Remove AI stems* (sends it to the Recycle
  Bin).
- **Drag a vocal file onto the Crate screen** to teach it your song only: a DAW-bounced WAV lands where it was bounced from; any
  other file is found in your song the moment you press play. The first time you open The Crate, a card suggests this and
  auto-align; turn either off any time.
- **◀ ▶ next to the beat name** plays the previous / next track in the list (from the next bar; click fast to skip several).
  **◀ ▶ in NEXT UP** (or **, .**) steps through the candidates before you DROP.
- **Autopilot:** a new beat every **4, 8 or 16 bars**.
- **🎲 RANDOM: ON / OFF** (in Next Up, and next to the autopilot): a toggle. On, Next Up and the autopilot pick beats at random
  instead of best fit first. Switching it never changes the beat that's playing; nothing happens until you DROP, skip or step.
- **Mix:** the **BEAT and VOCAL faders** on the Crate screen (double-click = 0 dB, with a beat meter), and in the side panel: duck the beat while you sing, low cut on the beat, **Match loudness** (on: every beat at the
  same loudness, so a louder beat never wins just for being louder).
- **Vocals from other tracks:** set *Sidechain Send* on those tracks' Solution plugins, then *Vocals: + Sidechain A–D* here.
- **It learns your song.** While your song plays through once, The Crate listens to your vocal bar by bar and works out where your
  hook is, which phrases are verses and hooks, and your swing (shown under MY SONG; ⟲ forgets it).
  - **⇆ ALIGN HOOK:** slides the beat so its hook lands exactly where your hook is.
  - **▦ ARRANGE TO MY SONG:** rearranges the beat around your song: its intro before you come in, its verse under your verses, its
    hook under your hooks, in 4-bar phrases. Saved with the session; click again to play the beat straight through.
  - **POCKET (side panel):** pocket lock. The beat's off-beat groove moves toward where you put your syllables (0 = the beat's own
    groove). On-beats never move.
- **● CAPTURE + ⇩ VERSIONS PACK:** arm CAPTURE and play your song through once; The Crate keeps the vocal take. Then VERSIONS
  PACK renders your vocals over every beat in your shortlist (exactly as The Crate plays them: tempo, key match, arrangement,
  levels) as WAVs in *Documents/Billet Audio Works/Crate Versions/<song>*, with a contact sheet (BPM, key, shift, producer, licence,
  notes). 📂 opens the folder.
- **🕘 HISTORY:** every beat you tried in this session, newest first; click one to play it again. Play counts are kept per beat.
- **Beat notes (right-click a beat):** producer, licence (MP3 / WAV / trackout / unlimited lease, exclusive, not cleared yet…) and
  notes. They show on hover and go into the versions pack's contact sheet.
- **Phone swipe:** with the phone remote connected, a Crate card shows the beat playing: swipe right = keep, left = skip, up = the
  next beat; tap stars to rate it.
- **Tuning check:** beats tuned away from A = 440 Hz are corrected to your vocals' tuning automatically when the key match is on.
- **Preview:** DAW stopped? ▶ PREVIEW plays from The Crate's own clock.
- **Folder filters:** the folder chips next to the search box are on/off switches. Click one to show only that folder's beats,
  click more to add them, click again to turn one off; **ALL** shows everything again. ✕ on a chip takes the folder out of The
  Crate (after asking; the files stay where they are). Your filter is saved with the session.
- **Big folders:** **✕ CANCEL** next to "analysing…" stops a long scan; the beats done so far stay, ⟳ carries on later.
- **Space** plays / stops your DAW even while the plugin window has the keyboard (Windows; on Mac click the DAW first).
- **◀ BACK** (top left of every screen that opens over the plugin, or Esc) takes you back. In DJ view it says **BACK TO MY
  SONG** and returns to beat swapping.
- **↶ LAST BEAT / Ctrl+Z** returns to the beat before; **■ STOP** turns the beat off; ★ stars beats; the filters show ★ only, beats that
  fit your key, or a BPM range. Moved files are found again by name and size.

**The TOOLS row (Pro view, under MY SONG).** All of these are off until you use them.

- **◎ HOOK CHECK (Shift+C):** jumps to your song's hook and loops it, so every beat you pick plays under your hook. The Crate
  knows where your hook is once it has heard your song through once or you've loaded your vocal (MY SONG shows *your hook at
  bar …*). The hook is 4 bars, or 8-16 when the next phrases are hook too. Each beat you switch to starts at the top of the
  hook. Press it again to stop. The loop runs on **The Crate's own clock**, because a plug-in can't move your DAW's playhead:
  **stop your DAW** to hear it (the chip says so if the DAW is playing). With a loaded vocal (🎤) you hear your hook over each
  beat; with the vocal only in your DAW track, loop the same bars in your DAW instead.
- **🔒 A/B LOCK (Shift+Q):** locks the 4 or 8 bars you're on (pick it next to the button). Every beat you switch to then plays
  exactly those bars, from the top, so you compare beats on the same spot. The button shows the bars (🔒 LOCKED 9-12); press it
  again to unlock. Like hook check, it runs on The Crate's own clock with your DAW stopped.
- **🎙 PRACTICE (Shift+T):** for an artist rehearsing over the beat. Pick the bar it starts on (it suggests your hook), how many
  bars, a **count-in** (none, 1 or 2 bars of clicks; the beat stays quiet until the section starts; tick *before every take* to
  count in each time), and the **SPEED** (50-100%: slower without changing the key). **▶ START** loops it; the **TAKE** counter
  goes up every pass. Changing the speed or count-in while it runs keeps the take count. Slowed down, your loaded guide vocal
  rests (it would sound wrong slowed); the beat keeps its key. **■ STOP** (or Shift+T, or closing the card) ends it and tells you
  how many takes you did.
- **⇱ SEND TO DAW (Shift+D):** renders the beat exactly as you hear it - tempo, key match, nudge, stems, tag mute, the arrangement
  to your song - from bar 1, at your session's sample rate, as a 24-bit WAV in *Documents/Billet Audio Works/Sent from The Crate*
  (named with the tempo and key, e.g. *Night Drive - 92 BPM Fm.wav*). It's as long as the beat once through or the song you've
  played, whichever is longer. Then **drag the ⇱ chip into your DAW** and drop it at bar 1 - it lines up. If your DAW doesn't
  take a drag from a plug-in window, the file opens in its folder so you can drag it from there (📂 or double-click the chip does
  the same).
- **⟲ FLIP (Shift+U):** makes a new version of the beat that's playing, as a new WAV in your crate (folder *Documents/Billet Audio
  Works/Crate Flips*, which joins your crate by itself). Pick the kind next to the button: **Chop** (in every 4 bars the bars play
  1-3-2-4, and the last beat stutters), **Reverse** (the 4th bar of every 4 plays backwards, a reverse fill) or **Half-time**
  (twice as long at half the tempo, same key). The flip gets the tag **#flip** and a note saying which beat it came from; the
  original file is never touched. Splices are faded so there are no clicks.
- **🏷 TAG MUTE (Alt+T):** takes a producer tag out of the beat while it plays. The Crate splits the beat (the vocal stem), finds
  short vocal drops - near the start, or ones that come back sounding the same - and mutes the vocal stem there (with short fades;
  the drums, bass and music keep playing). The spots show in red on the waveform, and the chip says how many it found. Found
  spots are remembered for that beat. If it finds nothing (or the beat is a full song with vocals all the way through), mark the
  tag by hand: play to the tag and press **MARK (Alt+Shift+T)** - it marks 2 s from just before the spot; pressing it on a marked
  spot unmarks it. Needs a stereo file with FAST stems (or CLEAN for mono). The file isn't changed; Send to DAW and the phone
  link use tag mute too.
- **🎵 SWAP FROM SONG (Alt+V):** pick a finished song (WAV, MP3, AIFF, FLAC...). The Crate splits it with the stems engine,
  keeps its **vocal**, fits it to your session tempo without changing its key (so it sits on your grid), and loads it as your
  vocal - the song's first downbeat lands on bar 1. Then swap any beat under it as usual; key match is turned on (Move beat) so
  each beat moves to the song's key. The vocal is saved in *Documents/Billet Audio Works/Crate Vocals From Songs*. FAST needs a
  stereo song; CLEAN gives a much cleaner vocal. Use songs you have the rights to.
- **📱 PHONE LINK (Shift+L):** lets the artist hear the beat on their phone. A card shows a **QR code** and the link; scan it with
  a phone on the **same Wi-Fi**. The page plays the beat as it sounds right now (45 s from your hook, with your loaded vocal if it's
  on) and shows its name, BPM and key; when you swap beats it tells the phone a new one is ready. No pairing code is needed - the
  link itself is the key (a long random code), so anyone on your Wi-Fi with the link can listen. **✕ LINK OFF** (or Shift+L)
  turns it off and the old link stops working; it's off by default and never goes online. A link anyone could open from
  anywhere (outside your Wi-Fi) would need a shared host on the internet, which The Crate doesn't have.

**Importing playlists and crates (⇪ IMPORT in the list's tool bar, Alt+Shift+I).** Pick a playlist or a DJ app's export; the
tracks' folders join your crate, and **ratings and hot cues come along** wherever the file has them. Every playlist / crate
becomes a tag **#pl-name** (type it in the search box to see just that playlist). Tracks that aren't on this computer are
counted as *not on this computer* and skipped.

- **M3U / M3U8** and **PLS** playlists (paths next to the playlist, full paths or file:// links)
- **CSV / TSV** (a header row with a *Location* / *Path* / *File* column; *Rating* or *Stars* (0-5, 0-100 or 0-255);
  *Cue 1-4* / *Hot cue 1-4* in seconds or m:ss; *Playlist* / *Crate*)
- a DJ app's **exported collection XML** (tracks, rating, hot cues, playlists), an **NML** collection (ranking, hot cues,
  playlists), a **music-library XML** (rating, playlists) and **.crate** files
- **Alt+click ⇪ IMPORT** for a **folder tree**: the folder joins the crate and each sub-folder becomes a crate tag

A track's rating and cues are applied as soon as it's analysed, even if that takes a while.

**The SESSION row (Pro view, under TOOLS).** All off until you use them.

- **🔎 HUM SEARCH (Alt+Shift+H):** can't remember which beat had that melody or groove? Press **● LISTEN** (4, 6 or 10 s) and
  **hum the tune** or **beatbox the groove** into the mic on The Crate's track. The Crate works out the tempo, where the hits
  fall in the bar and, when you hum, the shape of the melody (in any key - humming it higher or lower doesn't matter), and ranks
  your crate: the card lists the best matches with a %; click one to play it from the next bar. Beatboxing (no clear notes)
  matches on rhythm only, and the card says so. The first search fingerprints each beat once (that takes a while on a big crate;
  the % shows it), after that it's quick. It's a guide, not magic: a clear tune or a steady groove works best.
- **⏺ NEVER MISS A TAKE:** pick how much to **KEEP** (1, 2, 5 or 10 minutes) and The Crate always keeps that much of your mic,
  even when nothing is recording. Sang something great you didn't record? **⤓ SAVE LAST TAKE (Alt+Shift+R)** saves the last
  thing you sang (back to the last 4-second pause, with half a second either side), or **LAST 30 s / LAST 2 min**. The WAV goes
  to *Documents/Billet Audio Works/Crate Rescued Takes*, named with the **beat and the bar** it started on (e.g. *Night Drive -
  bar 17 - 2026-12-04 21-14-03.wav*), and carries its song position, so DAWs that read it drop it right where it was sung.
  It keeps what comes **into** The Crate (your mic on that track), at 16-bit, in memory (10 minutes is about 110 MB); off =
  nothing is kept. The setting is saved with the session.
- **⚔ BATTLE (Alt+Shift+B):** a blind beat battle. Put 2-8 beats in your **shortlist** (K) - without a shortlist it takes the top
  of the list - pick the **rounds** and how many **bars each** beat plays, and **▶ START**. The beats become **A, B, C...** in a
  random order; nothing on screen shows which is which. Play your song: with **AUTO** the beats take turns every few bars (or
  click a letter to hear it). **♥** votes for a letter; the next round shuffles the letters again, so you can't follow a beat by its
  letter. After the last round the **winner is revealed** with a scoreboard, the winner plays, and the result (with each round's
  hidden order) is saved in *Documents/Billet Audio Works/Crate Battles* (📂). ✕ stops a battle without a result.
  While a battle runs, **no beat name shows anywhere**: the phone preview page shows only the letter and "BLIND BATTLE" (no
  name, tempo or key), the dig history skips the battle plays, **Send to DAW** and rescued takes are named by the letter
  ("Blind battle - Beat B"), and **Flip** and the **📦 pack** wait until the battle ends (their files would name the beat).
- **🎧 CUE MIX (Alt+Shift+C):** the artist's own headphone mix: **BEAT**, **VOCAL** (what comes into The Crate - the mic and a
  loaded guide vocal), a **CLICK** on the beat (while it plays) and extra **REVERB** on the voice - only in their headphones, not in
  your mix. Where it goes:
  - **The Crate's second output, "Artist cue"** (stereo). It's off until your DAW turns it on - in DAWs that let a plug-in have
    extra outputs, turn on The Crate's *Artist cue* output and route it to the artist's headphone output. Not every DAW offers
    extra outputs on an insert plug-in; the card tells you whether The Crate got one.
  - **📱 PHONE MONITOR:** the cue mix on the artist's phone - open the link shown on the card on a phone on the **same Wi-Fi**, tap
    LISTEN, plug in headphones. Honest limit: it arrives about **a third of a second late**, so it's for rehearsing and hearing the
    beat, not for recording in tight time (use the wired output for that). Off = the link stops working; it never goes online.
- **📝 LYRICS (Alt+Shift+L):** a lyrics pad for the **SONG** (saved with the session) and one for **THIS BEAT** (saved with the
  session and in the beat's notes in your crate). Write section headings like **[Verse]**, **[Hook]** / **[Chorus]**, **[Intro]**,
  **[Bridge]** - once The Crate has learned your song, the first [Verse] goes on its first verse, the second [Hook] on its second
  hook, and so on, and the lines under a heading share that section's bars. The learned sections are listed (Intro · 1,
  Verse 1 · 5, Hook 1 · 13...): click one to add its heading. Pin a line to a bar by starting it with **@** and the bar
  (*@33 last line*). Before The Crate knows your song, each line gets 2 bars from bar 1.
- **▶ TELEPROMPTER (Alt+Shift+P):** your lyrics big on the screen, scrolling with the bar the song is on: the line being sung is
  bright, sung lines fade, the section name and bar show at the top; **SIZE** sets the text size. Esc closes it.
- **Read the vocal from the session (ARA).** In an ARA host (LUNA 2.0+: the vocal track's **WARP** button, then **ARA**) put
  The Crate in the vocal track's ARA slot. It plays the track's clips itself and can read them any time, so it doesn't have to
  wait for the song to play through: **Alt+Q** (or LEARN FROM THE CLIP in **Ctrl+Alt+Q**) reads the vocal clip - the one selected
  in your DAW, else the longest - and learns the song from it at the place it sits. **Follow the clip (Alt+Shift+Q)**, off
  until you switch it on, learns again whenever the clip is moved or changed. The clip's place is turned into bars with the
  session tempo (like a vocal file's time stamp). This needs the ARA build of the plug-ins.

### The Pit Wall: automatic gain staging

**What it does.** The Pit Wall puts a track at the right level before your other plug-ins, the way an engineer would ride a
plain volume fader. It only ever changes the gain: every sample is multiplied by one smooth fader value, so the sound itself is
never coloured, squashed or limited. The level it reads is VU-style RMS (300 ms), the number gain staging is done to:
**-18 dBFS RMS** is the classic "0 VU" for plug-ins that model hardware; **-20** leaves a little more room.

**Simple (what you see first)**

- **LEVEL IT** (**W**): press it, play the loudest part of the track, press it again. The Pit Wall locks the one gain that puts
  the track at your target, and goes to sleep (it stops measuring and just holds the fader). The locked gain is saved with your
  session and comes back locked and asleep when you open it. Until you press LEVEL IT, SET mode does nothing at all.
  It needs at least half a second of real sound above the gate; if you stop too soon it tells you and keeps the gain it had.
- **SET / RIDE** (**Alt+R**): SET learns once and holds one fixed gain, like clip gain. RIDE keeps riding the fader toward the
  target as the song moves (quiet verse up, loud hook down), at the speed you pick.
- **Target -18 / -20 / CUSTOM** (**Alt+1** / **Alt+2**): CUSTOM = turn the **TARGET** knob, or scroll / drag on the amber display
  (-30 to -6 dBFS).
- **Speed preset**: Vocal, Drums, Bass, Keys / Pads, Guitar, Full mix, Dialogue or Custom. Each sets how fast the fader may move
  (dB per second, so it never pumps) and how far back it listens.
- **The VU meter**: the needle is what comes out; 0 on the scale is your target. The faint needle is what goes in. Next to it:
  the amber target display, the fader (the gain it's applying right now) and the in / out levels.
- **A/B** (**B**): the suite's loudness-matched A/B - hear the track as it came in, at the same loudness, so you judge the
  staging and not just "louder".
- **ON**: off = the sound passes straight through.

**Expert** (**Alt+X**, or **EXPERT ▾**) slides open the rest:

- **PEAK CEILING** (default -6 dBFS): the fader is never set higher than what keeps the loudest recent peak under this. It's a
  cap on the fader, not a limiter.
- **GATE** (default -50 dBFS): below this (silence, breaths, bleed) the fader holds still, so gaps never get pulled up.
- **RANGE** (default 24 dB): the most it will move the fader up or down. **TRIM**: your own offset on top.
- **CUSTOM SPEED / CUSTOM LOOK**: the fader speed (0.2-24 dB/s) and listening window (0.3-5 s) for the Custom preset.
- **MOVES: Live / Write automation / Read automation** (**Alt+W** cycles them). **Read automation**: the fader follows the
  **Pit Wall Fader (dB)** lane, so drawing or editing that lane in your DAW changes the sound (it glides, no clicks).
  In Write automation, while your DAW plays, every fader move is written to the
  **Pit Wall Fader (dB)** parameter, so the DAW records it as automation (arm automation write / touch on the track first).
  You can then see and edit the moves in the DAW, or copy them to a volume lane. In Write automation The Pit Wall keeps riding live; the
  lane is the record of what it did.
- **GROUP Off / A-D** (**Alt+G**): every Pit Wall in the same link group levels as one. They read the group's combined level
  and loudest peak and all get the same fader move, so a drum kit (kick, snare, overheads) keeps its own balance.
- **SCOPE FEED** (**Alt+S**, off by default): sends this track's in / out / gain to The Scope's **Gain staging** list.
- **FREEZE** (**Alt+F**): holds the fader where it is.
- **Per-section view**: every bar your DAW plays is measured (grey = level in, orange = level out, dashed line = target), up to 512
  bars, so you can see where the verse, hook and bridge sit. **Drag across bars to paint a freeze spot** (blue): while the
  playhead is inside one, the fader holds still. Drag over a blue spot to erase it. Freeze spots and the bar levels are saved
  with the session. **CLEAR** forgets the bar levels (the freeze spots stay).
- **The brain**: the first Pit Wall in the session shows a table of every Pit Wall track (name, in, out, gain, locked / riding /
  listening) and **LEVEL ALL** (**Shift+W**): every Pit Wall starts listening; press again and they all lock.

**The Pit Wall app (whole files, outside the DAW).** Installed with the suite (Start menu: *The Pit Wall (level files)*).
- **Right-click any audio file** (WAV, AIFF, FLAC, OGG, MP3, M4A, WMA) → **The Pit Wall** → **Level to -18**, **Level to -20** or
  **Custom...** (asks for your target). A small progress window shows, then closes by itself when it's done. On Windows 11 the
  menu is under *Show more options*.
- The levelled copy goes into a **Gain staged** folder next to the original, with the same name and format (MP3 / M4A / WMA come
  out as WAV). **Your original is never touched.** One fixed gain per file, peaks kept under -6 dBFS, quiet bits ignored.
- **The app window:** drop files or folders on it, pick **-18 / -20 / Custom**, press **LEVEL THEM**.
- **Watch folder:** pick a folder and switch it on: every new audio file that lands there (an export, a bounce) is levelled
  into its Gain staged folder automatically once it's finished copying.
- Shortcuts: **Ctrl+O** add files, **Enter** level them, **1** / **2** / **3** target -18 / -20 / custom, **W** watch folder on/off,
  **Ctrl+Shift+W** pick the watch folder, **Delete** clear the list, **Esc** stop.
- Every run writes a numbered log: `%LOCALAPPDATA%\Billet Audio Works\Logs\Pit Wall log N.txt` (never deleted).

**Clips from the session (ARA).** In DAWs that host ARA plug-ins (LUNA 2.0 and later: the track's **WARP** button, then
**ARA**) put The Pit Wall in the track's ARA slot instead of an insert. Then it plays the clips on that track itself and measures
each one - the same way LEVEL IT does, against your target, ceiling, gate and trim. **Ctrl+Alt+Q** shows every clip with the gain
it needs. **CLIP GAIN (Alt+C)**, off until you switch it on, plays every clip at its own gain, so a loud verse and a quiet hook
both come out at -18. Plain truth: ARA gives a plug-in no way to move your DAW's own clip-gain handle, so the gain is applied
inside The Pit Wall (saved with your session) and the DAW's clip gain stays where it was. Clips at another sample rate than the
session stay silent and are listed. This needs the ARA build of the plug-ins; as a normal insert nothing changes.
**The real unit, from three sides.** The Pit Wall opens on its photo: the racing-orange unit. **LEFT** is the original photo of the
unit itself; **FRONT** and **RIGHT** are its own 3D model with a clean brushed-gunmetal case and the very same faceplate, so all
three are the same unit and every word on it reads straight. Turn it with **◀ LEFT / FRONT / RIGHT ▶** under it or **Ctrl+Alt+← / →**. Its controls
are live and sit on the faceplate where they belong:
- the **VU meter** (the needle is what comes out, 0 = your target),
- the **gain lights** above the fader: the gain The Pit Wall is applying right now; the middle is 0 dB, each light 2.4 dB, up to the
  right, down to the left,
- the **fader**: its cap is your **TRIM** (drag left / right, **Shift** = fine, mouse wheel, double-click = 0 dB),
- the amber strip above the lights: what it is doing (SET / RIDE, LOCKED, LISTENING, group, bar),
- the amber **-18.0** display: the **TARGET** (scroll or drag on it),
- the small **FADER** readout next to the nameplate: the gain right now,
- **LEVEL IT** (the round button; it pulses while it listens and glows when locked),
- the **SIMPLE / EXPERT** switch (up = Simple, down = Expert).

ON, SET / RIDE, -18 / -20 / CUSTOM, the speed preset, A/B, IN / OUT, **⚙ LOOK INSIDE**, **◐ PAINTED** and EXPERT sit on the strip
under the unit. **◐ PAINTED** (or **Alt+L**) gives you the painted racing-orange face instead (everything works the same there); **◑ PHOTO**
brings the unit back. Each copy remembers its face and its side.

**Look inside (E).** Under the faceplate there is a racing engine, built from real, photo-real 3D parts. **E** (or **⚙ LOOK INSIDE**)
takes the faceplate off - it swings up behind the unit - and blows the engine apart, every part named and flying out along its own
line. Pick the engine at the top:
- **TWIN-TURBO V8**: engine block, two turbos, a header bank each side, intercooler and the intake plenum on top,
- **ROTARY**: rotor housings, rotor + eccentric shaft, intake manifold, turbo, oil cooler,
- **ELECTRIC**: battery pack, inverter, drive motor, reduction gearbox, radiator + fan,
- **SUPERCHARGED DRAG**: big-block, blower + injector hat, zoomie headers, fuel pump, blower belt drive,

or press **Alt+E** for the next one. Each engine takes a moment to bring in its parts. **E** again puts it back together, drag to
turn it, wheel to zoom, double-click to reset, **Esc** goes back to the faceplate. Each copy remembers its engine. The real parts
come with the installer part **"3D models"**; without it you get simpler code-built engines (it tells you so). It is a look, not a
sound: the engine doesn't change what The Pit Wall does to your track.

It also has a real 3D model (**Ctrl+Alt+4**): see "The unit in real 3D" in section 6.

## 14. Safety, recovery and performance

- **−0.5 dBTP safety ceiling:** a true-peak look-ahead limiter on every module. You can switch it off in three places:
  double-click the ceiling badge, use ★ PRO, or (on The Bunker) double-click the SAFETY LIMITER card in the exploded view.
- **Safe Load:** hold **Ctrl+Shift** while a plugin opens. It starts from defaults with no graphics, and your saved settings are
  kept. **RESTORE MY SETTINGS** brings them back.
- **Auto Safe Mode (Ctrl+Alt+G):** tames extreme drive and clipping. Off by default.
- **Lookahead limiter** (**Ctrl+Alt+L**) · **DC Guard** (**Ctrl+Alt+D**).
- **Panic:** **Ctrl+.** resets this track; **Ctrl+Shift+.** resets the whole session.
- **DQS (dynamic quality scaling):** keeps playback glitch-free when the CPU is loaded.
- **Graphics Auto / Low** (✨ FX), or use the **Basic view**, when you need every bit of CPU and GPU.
- **Diagnostics (J):** per-core load, GPU, VU, heat, a 60-second history and an error log. It can also run as the standalone
  Solution Utility app.
- **Sleep when silent (on by default, PRO panel / automation: *Sleep When Silent*):** when nothing has come in and nothing has
  come out for 10 seconds, the plugin stops processing until the next sound. It wakes on the very first sample, so nothing is
  cut: the 10 seconds is longer than any echo the suite makes. Bounces always run the full chain. The Crate, The Bridge and
  The Matrix never sleep (they can make sound without input), and neither does a plugin that is sending a sidechain, playing the
  calibration tone, measuring a room or playing foley.
- **CPU readout:** **CPU** in the meter strip (top right) is how much of the real-time budget this plugin uses; **💤** means it's
  asleep. (Hidden on narrow windows; Diagnostics always shows it.)
- **Light on the graphics:** the screen draws at full speed while you work or sound plays, and slows to about 9 frames a second
  when nothing moves. While the window is hidden it doesn't draw at all, and a sleeping or hidden plugin sends the screen 10
  updates a second instead of 60. All plugin windows in a DAW share one web engine.
- **LAN DSP (AudioGridder-style):** Solution Utility can run a DSP Node on this PC or another one on your network; a plugin can
  offload its processing there (with a latency you choose, reported to the DAW) and falls back to local processing by itself.

### Updates, crash reports and licence (all off)

**Ctrl+Shift+F**, or the Billet Audio Works hub → **🛈 Updates & crash reports**. Everything here is **off** until you switch it
on, and stays that way until a store is chosen.
- **Updates:** tick it and set the address (given when a store is chosen). Once a day, when a Solution plug-in opens, it asks
  that address for the latest version number - sending only the product name and the version you have. If there's a newer one, a
  small note appears at the bottom right: **DOWNLOAD PAGE** opens the page in your browser, **SKIP** hides that version,
  **LATER** closes the note. It never downloads or installs anything. **Ctrl+Shift+U** checks now.
- **Crash reports:** tick it and each Solution plug-in leaves a small "running" note in the Logs folder while it's open and
  removes it when it closes normally. If one is left behind (the plug-in or the DAW stopped unexpectedly), the next plug-in
  that opens turns it into a **crash report** (version, which module, the host program's name, the system, how long it ran and,
  in the standalone app, the stack). Folders, file names, your user name and e-mail addresses are taken out. Nothing is sent by
  itself: **SHOW** lets you read it, **SEND** sends exactly that file to the address you set, **DELETE** removes it, **📂 LOGS**
  opens the folder. A plug-in never takes over your DAW's own crash handling.
- **Licence:** the licence screen is not in this build. The licence check is built and tested (keys made and signed by Billet
  Audio Works, checked offline, a 14-day trial that turning the clock back doesn't restart), ready for when a store is chosen.
  Until then nothing is checked and nothing is limited.

---

## 15. Keyboard shortcuts (complete)

### Everywhere

| Key | Action |
|---|---|
| F1 or ? | Help mode: label every control |
| Shift+F1 | Shortcut sheet |
| Ctrl+P or / | Search everything |
| Ctrl+Z · Ctrl+Shift+Z / Ctrl+Y | Undo · redo |
| Ctrl+Alt+Z | History |
| Ctrl+S | Save preset |
| , / . | Previous / next preset |
| Esc | Close / cancel |
| Shift+Esc | Turn off all monitoring tools |
| Ctrl+. · Ctrl+Shift+. | Panic: this track · whole session |
| Ctrl+Shift+K | Shortcut Manager (remap, print or save as PDF) |
| Ctrl+Shift+M | 20-slot macro bank |
| Ctrl+Shift+O | Look slots |
| Ctrl+Alt+S | Secret menu |
| Ctrl+F1 | Guided tour (replay) |
| F2 | Simple / Pro view (remembered per plug-in) |
| Ctrl+Shift+X | Time-savers panel |
| Ctrl+Shift+C · Ctrl+Shift+V | Copy settings · paste settings |
| Ctrl+Shift+S | Send settings to other tracks |
| Ctrl+Shift+G | Linked group (relative): Off / A / B / C / D |
| Ctrl+Shift+A | Action recorder: record / stop |
| Ctrl+Shift+N | Notes + session to-do |
| Ctrl+Shift+E | Export the recall sheet |
| Ctrl+Shift+T | Session templates |
| Ctrl+Shift+L | Smart start: listen and suggest |
| Ctrl+Shift+B | Song-section scenes |
| Ctrl+Alt+W | Send to Atmos: arm every Solution track / stop and write |
| Ctrl+Alt+Shift+W | Speaker set for a multichannel output: next one |
| Ctrl+Alt+Shift+V | Headset over Wi-Fi (VR): open the panel (address, code, QR, one-time step) |
| Ctrl+Alt+Shift+L | Headset over Wi-Fi: link on / off (off by default) |
| Ctrl+Alt+Shift+N | Headset over Wi-Fi: new link and code (the old ones stop working) |
| Ctrl+Alt+Shift+P | Headset over Wi-Fi: headset play / stop on / off (off by default) |
| Ctrl+Shift+F | Updates, crash reports & licence (all off) |
| Ctrl+Alt+Q | Clips from the session (ARA) - The Pit Wall and The Crate |
| Ctrl+Shift+U | Check for a new version now (when switched on) |
| Ctrl+Shift held while loading | Safe Load |

### Faceplate and looks

| Key | Action |
|---|---|
| E | Exploded view: look inside the hardware (every module with a hardware face; the 11 Billet units come apart into 5 parts) |
| Ctrl+Alt+← / → | Turn the 3D face |
| Ctrl+Alt+0 | Basic view |
| O | Next look: Custom / Classic / Vanilla |
| Ctrl+Alt+= / − | Window bigger / smaller |
| Ctrl+Alt+B | Fit / fill |
| Ctrl+Alt+3 | Floating 3D console |
| Ctrl+Alt+4 | The unit in real 3D (drag to turn, Esc back) |
| C | (3D model open) its knobs and switches on / off |
| Ctrl+Alt+P | Next paint finish |
| Ctrl+Alt+C | Paint colour |
| Ctrl+Alt+N | Night / day |
| Ctrl+Alt+T (Shift = back) | Next 3D hardware theme |
| Ctrl+Alt+Y | Globe style / scene |
| Ctrl+Alt+E | Keep the globe large |
| Ctrl+Alt+J | Snapshot card |
| Ctrl+Alt+V | Display / VR cycle |
| T | Tooltips on/off |
| U | Beginner mode |
| H · Shift+H | Hand pointer style · normal pointer |

### Listening

| Key | Action |
|---|---|
| B · D | A/B · Delta |
| Shift+B | Binaural headphones |
| R · < / > | Rooms · previous/next room |
| Shift+M | Mono check |
| Shift+T | Translation Tour |
| S | Sub safe-zone |
| Shift+S | Transient shaper |
| N · Shift+N | Duck under dialogue · this track is dialogue |
| I · Shift+I | Infrasonic Lift · WIDE (The Bunker) |
| Shift+Space | Oscilloscope |
| Shift+L | Loudness meter |
| Ctrl+Alt+U | Analog VU full screen (V flips the pop-out) |
| Ctrl+Alt+A | Test-tone analyser |
| Shift+E | Pre-Render check |
| Ctrl+Alt+R | Open The Crate |
| Ctrl+Alt+] / [ | The Crate: next / previous beat |
| Ctrl+Alt+L · Ctrl+Alt+D | Lookahead limiter · DC Guard |
| Ctrl+Alt+G | Auto Safe Mode |

### Panels

| Key | Action |
|---|---|
| V | Vault (presets) |
| A | AI Analyze (then 1–6) |
| C | Character (neural models) |
| X | Pro Tricks |
| L | Rack Link |
| M | Matrix |
| J | Diagnostics |
| Q | Billet Audio Works command hub |
| Shift+R | Rear patch bay |
| Shift+A | Demo player |
| Ctrl+Alt+M | MIDI controllers |
| Ctrl+Alt+H | Recentre head tracking |
| Ctrl+Alt+I | Innerspace monitors on / off (in Innerspace) |
| Ctrl+Alt+O | Auto-Connect |
| Ctrl+Alt+X | Modulation matrix |
| Ctrl+Alt+K | Add cue at playhead |
| Ctrl+Alt+F | Modifier-linked focus |
| K | MIDI-learn the control under the mouse |
| Shift+V | Voice control |
| \` · Ctrl+\` · Alt+\` | Maximise panel · fullscreen on other display · pick panels to tile |

### 3D stage

| Key | Action |
|---|---|
| 1–4 | 3D · Top · Vector · Spectrum |
| Tab / Shift+Tab | Next / previous sound |
| Arrows · [ ] | Move · width (Shift = fine) |
| G | Grab |
| Home | Back to centre |
| F / Ctrl+0 | Reset view |
| P · Shift+P | Draw motion path · motion on/off |
| Shift+F | Fly through the mix |

### The Crate (while it's open)

| Key | Action |
|---|---|
| ↑ / ↓ | Pick a beat |
| Enter · Shift+Enter | Play from the next bar · play now |
| K · X | Keep (shortlist) · skip |
| M | More like this |
| 1–4 · Shift+1–4 | Jump to cue · set cue |
| Shift+K | Key match mode |
| Tab | Deck / Galaxy / List / DJ |
| Q/W · O/P | DJ: cue/play deck A · deck B |
| Z/X · N/M (hold) | DJ: nudge deck A · deck B |
| ← / → | DJ: crossfader |
| L | DJ: load into the active deck |
| F · R | Galaxy: tour · whole view |
| / | Search |
| Ctrl+Z | Previous beat |
| [ · ] | Beat 1 earlier · later (Shift = 4, Alt = 8) |
| Shift+, · Shift+. | Nudge 1 ms earlier · later |
| , · . | Previous · next candidate in Next Up |
| A · Shift+A | Auto-align on/off · align now |
| V | Load your vocal |
| B | Switch the list: beats · vocal library |
| Shift+G | Snap size for sliding (1 / 5 / 10 / 25 ms · ¼ / ½ / 1 beat · 1 bar) |
| S · I | Stems on/off · instrumental (vocal stem off/on) |
| Shift+S | Stems FAST · CLEAN (AI) |
| Y · Shift+Y | Video panel · make a promo clip |
| P | Simple view · Pro view |
| Q | A/B: flip to the last beat now |
| T | Tags and notes for this beat |
| Shift+C | Hook check: loop your song's hook under every beat (again = off) |
| Shift+Q | A/B lock: lock the 4 / 8 bars you're on (again = off) |
| Shift+T | Practice: count-in, slow-down, take counter |
| Shift+D | Send to DAW (then drag the ⇱ chip into your DAW) |
| Shift+U | Flip the playing beat (Chop / Reverse / Half-time) |
| Shift+L | Phone link on / off |
| Alt+T · Alt+Shift+T | Tag mute on / off · mark / unmark the tag here |
| Alt+V | Beat swap from a full song |
| Alt+Shift+H | Hum / beatbox search (starts listening) |
| Alt+Shift+K | 3D space track creatures: cartoon cast / engine parts / classic |
| Alt+Shift+R | Never miss a take: save the last take |
| Alt+Shift+B | Blind beat battle |
| Alt+Shift+C | Artist cue mix |
| Alt+Shift+L · Alt+Shift+P | Lyrics pad · teleprompter |
| Alt+Shift+1 - 5 | Clip maker: cut to the beat · drops on the cuts · hit points · auto vertical · stems drive the visuals |
| Alt+Y · Alt+Shift+Y | Type beat pack · beat battle clip |
| Alt+Shift+E | Sync pitch pack |
| Alt+Q · Alt+Shift+Q | ARA: learn the song from the vocal clip · follow the clip |
| Alt+Shift+I | Import playlists / crates |
| Alt+Shift+A | DJ: automix on / off |
| Alt+Shift+M | DJ: controller (layouts, MIDI learn) |
| 5-8 · Alt+5-8 | DJ: mute · solo drums / bass / vocal / other on the active deck |
| Ctrl+Z · Ctrl+Shift+Z | Undo · redo anything |
| Space | Play / stop the DAW |
| Esc | Back (DJ view → beat swapping; otherwise close) |

### The Pit Wall (in The Pit Wall)

| Key | Action |
|---|---|
| W | LEVEL IT (press, play the loudest part, press again to lock) |
| Shift+W | LEVEL ALL: every Pit Wall in the session listens · press again: they all lock |
| Alt+R | SET / RIDE |
| Alt+1 · Alt+2 | Target -18 · -20 dBFS |
| Alt+X | Simple / Expert |
| Alt+F | Freeze the fader |
| Alt+W | Fader moves: Live / Write automation / Read automation |
| Alt+G | Link group Off / A / B / C / D |
| Alt+S | Send readings to The Scope |
| Alt+C | ARA: CLIP GAIN on / off |
| B | A/B (loudness-matched original) |
| Alt+L | Photo of the real unit / painted face |
| Ctrl+Alt+← · Ctrl+Alt+→ | Turn the unit: from the left, straight on, from the right |
| E | Look inside: the engine under the faceplate blows apart · again: back together |
| Alt+E | Look inside with the next engine (twin-turbo V8, rotary, electric, supercharged drag) |
| Esc | Back to the faceplate |

### Basic view

| Key | Action |
|---|---|
| ↑ / ↓ | Next / previous control |
| ← / → | Nudge (Shift = fine) |
| Enter or a digit | Type a value |
| F | Star (favourite) |
| R | Reset to default |

---

## 16. Files and folders

**Billet Audio Works:** the company name changed from Billet Audio. Your presets, crate, looks and models move to the new
folders by themselves the first time a plugin opens, and saved sessions load as before. Rescan plugins in your DAW to see the
new company name.

| What | Windows | macOS |
|---|---|---|
| Skins | `%ProgramData%\Billet Audio Works\The Solution\Skins` (yours: `%APPDATA%\…`) | `/Library/Application Support/Billet Audio Works/The Solution/Skins` (yours: `~/Library/…`) |
| Snapshots and clips | `Documents\Billet Audio Works\Snapshots` | `~/Documents/Billet Audio Works/Snapshots` |
| Recall sheets | `Documents\Billet Audio Works\Recall Sheets` | `~/Documents/Billet Audio Works/Recall Sheets` |
| Session templates, recorded actions | `%APPDATA%\Billet Audio Works\The Solution\Session Templates` and `…\Actions` | `~/Library/Application Support/Billet Audio Works/The Solution/…` |
| Live session list (recall, templates, to-do) | `%APPDATA%\Billet Audio Works\The Solution\Settings\Live` | `~/Library/Application Support/Billet Audio Works/The Solution/Settings/Live` |
| Tour shown, Simple / Pro per plug-in | `%APPDATA%\Billet Audio Works\The Solution\Settings` (`suite.json`, `look_defaults.json`) | same folder on the Mac |
| Presets, learning, MIDI maps | `%APPDATA%\Billet Audio Works\The Solution` | `~/Library/Application Support/Billet Audio Works/The Solution` |
| The Crate: beats sent to your DAW | `Documents\Billet Audio Works\Sent from The Crate` | `~/Documents/Billet Audio Works/Sent from The Crate` |
| The Crate: flips | `Documents\Billet Audio Works\Crate Flips` | `~/Documents/Billet Audio Works/Crate Flips` |
| The Crate: vocals taken from full songs | `Documents\Billet Audio Works\Crate Vocals From Songs` | `~/Documents/Billet Audio Works/Crate Vocals From Songs` |
| The Crate: rescued takes | `Documents\Billet Audio Works\Crate Rescued Takes` | `~/Documents/Billet Audio Works/Crate Rescued Takes` |
| The Crate: beat battle results | `Documents\Billet Audio Works\Crate Battles` | `~/Documents/Billet Audio Works/Crate Battles` |
| The Crate: sync pitch packs | `Documents\Billet Audio Works\Sync Pitch Packs` | `~/Documents/Billet Audio Works/Sync Pitch Packs` |
| Send to Atmos | `Documents\Billet Audio Works\Sent to Atmos\Session <date>` | `~/Documents/Billet Audio Works/Sent to Atmos/Session <date>` |
| Crash reports (only if switched on) | `%LOCALAPPDATA%\Billet Audio Works\Logs` (`Crash report <date>.json`, sent ones in `Sent`) | `~/Library/Application Support/Billet Audio Works/Logs` |
| Update / crash report settings | `%APPDATA%\Billet Audio Works\The Solution\Settings\business.json` | same folder on the Mac |
| The Crate: DJ controller mappings | `%APPDATA%\Billet Audio Works\The Solution\Crate\Controllers` | `~/Library/Application Support/Billet Audio Works/The Solution/Crate/Controllers` |

Everything stays on your computer. Nothing is sent anywhere (The Crate's phone link, its phone cue monitor, the phone
remote and the headset link only serve your own Wi-Fi, and only while you have them on; the headset link saves nothing). The only exceptions are ones you switch on yourself: the
update check (product name and version only) and a crash report when you press **Send**.
