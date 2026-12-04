# Third-party notices - The Solution (Billet Audio Works)

The Solution plug-ins, The Pit Wall app, the Skin Editor and the Solution Utility include or use the open-source
software below. Each keeps its own licence; the full licence texts ship in the installer's `Licenses` folder.

| Software | Used for | Licence |
|---|---|---|
| JUCE 8.0.7 (Raw Material Software) | the plug-in and app framework | JUCE licence (Starter / Indie / Pro) or AGPLv3 - see the note below |
| clap-juce-extensions | CLAP plug-in format | MIT |
| CLAP (free-audio) | CLAP plug-in format headers | MIT |
| RTNeural | neural character models | BSD 3-Clause |
| Signalsmith Stretch 1.4.0 + Signalsmith Linear | The Crate: time stretch and pitch | MIT |
| three.js 0.186 | 3D views, beat galaxy, 3D unit models (incl. its meshopt decoder) | MIT |
| Microsoft WebView2 loader | the plug-in screens on Windows | Microsoft WebView2 SDK licence (redistributable) |
| Demucs (htdemucs), optional | The Crate CLEAN (AI) stems helper, installed only if you run its setup | MIT |
| PyTorch, optional | runs Demucs in that helper | BSD-style |

Build-time only (not shipped): esbuild (MIT), @gltf-transform (MIT), meshoptimizer (MIT), sharp (Apache 2.0).

## Before selling - JUCE licence note
JUCE is dual-licensed: AGPLv3 (you'd have to publish the source) or the JUCE licence. To sell The Solution closed-source,
Billet Audio Works needs a JUCE licence. The free **Starter** tier covers up to $20,000 of revenue in the last 12 months
(all JUCE products together) with no splash screen; above that it's Indie ($800 perpetual, up to $300,000) or Pro.
Register for Starter on juce.com before the first sale.

## VST3 / AAX
- VST3: check Steinberg's current VST3 SDK licence terms when you set up the store (VST is a Steinberg trademark - use
  the "VST3" wording and logo only as their licence allows).
- AAX (Pro Tools) is not built yet; it needs a free Avid developer account and PACE signing.
