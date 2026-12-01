# The Solution Suite — Clean Source Handoff

- **Stack**: C++20, JUCE 8.0.7, `clap-juce-extensions`, `RTNeural`, WebView2 UI (`UI/index.html`)
- **13 Consolidated Modules**: `TheBunker`, `TheStage`, `TheLand`, `TheLoft`, `TheOrbit`, `TheBridge`, `TheVoid`, `TheAnchor`, `TheAether`, `TheMosaic`, `Innerspace`, `TheMatrix`, `TheScope`
- **Formats**: VST3, CLAP, AU (macOS), Standalone, plus automatic AAX detection (`C:/SDKs/AvidAAXSDK` or `aax_sdk/`)
- **Skins**: All 13 `.jpg` faceplates are in `UI/skins/` (also used by `SkinEditor/index.html` via `../UI/skins/`).
  At runtime every plugin loads them from one shared folder, so the images ship once instead of 13+ times:
  - Windows: `%APPDATA%\Billet Audio Works\The Solution\Skins`, then `%ProgramData%\Billet Audio Works\The Solution\Skins`
  - macOS: `~/Library/Application Support/Billet Audio Works/The Solution/Skins`, then `/Library/Application Support/...`
  - Building with `-DBUNDLE_SKINS=ON` also embeds them in each plugin as a fallback. With neither, the skin picker is hidden.

## Where things live
- **Engine**: `Source/SolutionProcessor.*` (APVTS, state version, history/undo via `applyHistoryValues`; `applyLabelledValues` takes real units), `Source/*Core.h` per module (e.g. `BunkerCore.h` with per-stage solo/bypass + activity), `Source/SpatialRenderer.h` (1-64 channels, SH to 7th order), `Source/ModuleEngines.h` (Rack Link bus).
- **Editor bridge**: `Source/SolutionEditor.cpp` - WebView resource provider (`/skins/*.jpg` from the shared folder, `/modules/*.webp` from BinaryData), events (`stage`, `applyValues`, `setUiSize`, `saveSnapshot`, `saveClip`, `savePlateMap` …), telemetry.
- **UI**: `UI/index.html` (single file). Faceplates = `PLATES` (socket maps per skin, `src` for cropped images, `iso` for 3D renders), `ISO_FACE` / `XMOD` for the exploded view, Basic view = `renderVanilla` / `bx*`. 3D engine = `UI/stage3d/stage3d.js`, built into `UI/stage3d.bundle.js` with `npm run build`.
- **Images**: `UI/skins/*.jpg` (skins, shipped in the Skins folder), `UI/modules/*.webp` (3D faces, layers and cropped plates, embedded in every plugin - add new ones to both lists in `CMakeLists.txt`).
- **Tests**: `tests/SuiteTests.cpp` (3289 checks) - `cmake -B build -DSOLUTION_BUILD_TESTS=ON && cmake --build build --target SuiteTests`.
- **Docs**: `docs/USER_MANUAL.md` (users), `docs/REQUIREMENTS.md` (checklist), `docs/REDESIGN_PROMPTS.md` / `docs/GEMINI_BUNKER_*.md` (image packs).
- **CI**: `.github/workflows/build.yml` - tests on Linux, Windows installers on every push, macOS pkg + auval/pluginval on Run workflow or `v*` tags.

## Manual CMake Build
```bash
cmake -B build
cmake --build build --config Release
```


## Text-overlap rule (every face)
Any new face or label must pass `python tests/ui_text_overlap.py` (all 14 modules × 3 sizes). Photo faces call `textGuard()` in
`UI/index.html` (labels vs knobs/jacks/switches/screens/meters/labels/printed sections; round parts tested as circles).
