# What's new in The Solution 0.3.0 (December 2026)

Billet Audio Works. Everything new is **off until you switch it on**, unless it says otherwise. Full details are in the manual.

## New plug-in: The Pit Wall (automatic gain staging)
- Levels a track like an engineer riding a plain volume fader: only gain, no compression, no pumping.
- **SET** listens while you press **LEVEL IT** (W), then holds one gain and goes to sleep. **RIDE** keeps riding the fader.
- Target **-18** / **-20** / your own; peaks kept under **-6**; quiet bits ignored; **freeze spots** painted on the bar strip.
- **LEVEL ALL** from the first Pit Wall in the session; **link groups** level drum stems as one kit; readings in **The Scope**.
- Fader moves **Live / Write automation / Read automation**; **CLIP GAIN** per clip through ARA (LUNA: WARP -> ARA).
- Its own 3D model (Ctrl+Alt+4) and presets.

## New app: The Pit Wall for files
- Right-click any audio file -> **The Pit Wall** -> **Level to -18 / -20 / Custom...**. The levelled copy goes into a
  **Gain staged** folder next to it; **your original is never touched**. Also a drop-files window and a **watch folder**.

## Every plug-in
- **Guided tour** the first time (Ctrl+F1 to replay) and a **Simple / Pro** switch (F2).
- **Time-savers** (Ctrl+Shift+X): copy / paste settings, send to other tracks, linked groups, action recorder, notes + to-do,
  recall sheets, session templates, smart start, song-section scenes.
- Factory presets of its own for each module.
- **Send to Atmos** (Ctrl+Alt+W): ADM BWF objects + 7.1.4 bed. 7 new speaker sets (height 9.1-13.1, cinema 7.1.4 / 9.1.6, 22.2).
- **Headset over Wi-Fi** (Ctrl+Alt+Shift+V): your tracks around you in 3D on a Quest headset's browser, grab to move them,
  and (if you allow it) **play / stop** from the headset. Home network only, code-protected. No sound goes to the headset.
- Licence, update checker and crash reports are built in but **switched off**.

## The 3D space
- **Worlds:** 13 real-looking places wrap all the way round the 3D space: a morning clearing, a wildberry glade, a night campfire,
  a forest canopy, a turquoise riverbank, a sunset meadow, a glowing stream, a mossy waterfall, a crystal alcove, a woodland bakery,
  a wildflower picnic, a crystal cave party and a granite summit over the city. Pick them with **Ctrl+Alt+Y** or the look menu (installer part **Worlds**).
- **The Umi & Kyo cast** are your tracks in the 3D space (on by default), or **engine parts** - drums = blower, bass = rotor, vocals =
  turbo, keys = plenum - or the classic creatures (**Alt+Shift+K**).
- **Ctrl+Alt+Y** now changes the big 3D space too, not just the faceplate globe.
- **◀ FACEPLATE** button to get back from the every-panel view. Shift + drag moves a track up and down.

## The Crate
- New **'64 Impala SS** faceplate (the GTO is still in the skin menu).
- Hook check, A/B lock on a spot, practice mode, **send to DAW**, phone preview link (home Wi-Fi), **Flip**, tag mute,
  beat swap from a full song, stems on the DJ decks, **DJ automix**, controller layouts + MIDI learn, playlist import,
  hum / beatbox search, never miss a take, **blind beat battle**, artist cue mix (a new output - LUNA may rescan The Crate),
  lyrics + teleprompter, reads the vocal clip straight from the session through ARA.
- Clip maker video tools: cut footage to the beat, drops on the cuts, hit points, auto vertical, stems drive the visuals,
  beat battle clip, type beat pack, sync pitch pack.

## Installer
- **Built-in cleanup:** the installer offers to clean leftovers from older or failed installs, the Start menu has
  **Clean up leftovers**, and uninstalling offers it too. Logs are never deleted.
- New parts: The Pit Wall plug-in, The Pit Wall app (with the right-click menu), Licences and credits.

## Fixes
- Labels could land on knobs after a slow load. They now wait until the faceplate stops moving.
- ARA (The Pit Wall, LUNA's WARP -> ARA): the **last moment of each clip** could play as silence or a faint noise,
  because the plug-in asked the DAW for audio past the clip's end. Clips now play right to their end, live and in bounces.
- Headset **play / stop**: a press that landed in the same millisecond as the DAW's audio could do the opposite
  (play instead of stop, or jump to bar 1). Fixed.

## Not tested on real hardware yet
LUNA, ARA in LUNA (CLIP GAIN, reading clips, play / stop), Atmos import into a renderer, a Quest headset and DJ controllers.
Tell us what you find.
