# AI tools and generated assets - licence check (7 Dec 2026)

Rule: before any tool or asset goes into something Billet Audio Works sells, check its current licence at the source; if it isn't
clearly OK for commercial use, swap it for one that is. Not legal advice - confirm anything big with the licence holder or a lawyer.

| Tool / model | Used for | Licence (checked 7 Dec 2026) | OK to sell with? |
|---|---|---|---|
| Qwen-Image **2.1** (`qwen_image_2.1_int8_convrot`) | pictures behind the 20 engine parts, The Pit Wall unit picture + plates, the '64 Impala skin | Qwen Research License (20 Sep 2026): "research or evaluation purposes only", commercial use needs a separate licence from Alibaba | **NO** - redo these with an Apache 2.0 model |
| Qwen-Image (original, 2512 refresh, Edit 2509/2511, Layered) | replacement for the above | Apache 2.0 | YES (keep the licence text) |
| TRELLIS.2-4B (Microsoft) | picture -> 3D (units, engine parts, cast) | model + code MIT | YES for the model; **check**: it relies on NVIDIA nvdiffrast (NVIDIA Source Code License, non-commercial for the library itself) |
| Pixal3D (TencentARC) | picture -> 3D (shares the TRELLIS.2 backbone) | GitHub code MIT; Hugging Face weights under a custom "pixal3d-license" reported as academic-only | **NOT CLEAR - don't sell assets made with it until the weights licence says commercial use** |
| DINOv3 (Meta) | image features inside TRELLIS.2 / Pixal3D | DINOv3 License (commercial allowed, acceptable-use + trade-control terms) | YES with its terms |
| RMBG-2.0 (BRIA) / BiRefNet DIS5K weights | background removal in some image-to-3D workflows | non-commercial unless licensed from BRIA | **NO** - use an Apache/MIT background remover (e.g. BiRefNet general weights only if their data licence allows; or rembg u2net, Apache 2.0) |
| LTX-2 (Lightricks) | video (worlds, promo) | LTX-2 Community License: free commercial use under $10M yearly company revenue | YES (under $10M) |
| Blender, meshoptimizer, glTF-Transform, three.js, ffmpeg (LGPL build) | clean-up, shipping | GPL tool (outputs are yours) / MIT / MIT / MIT / LGPL | YES |
| JUCE 8 | the plug-ins | AGPLv3 or a JUCE licence (Starter is free under a revenue limit - check current terms) | YES once the JUCE licence is in place |
| ARA SDK 2.2 | ARA | Apache 2.0 | YES |

## Assets to redo (made with Qwen-Image 2.1)
- The Pit Wall: 20 engine-part pictures -> their 3D parts (packaging/models3d/pw_*.glb)
- The Pit Wall: unit picture (billet_pitwall*.png) -> pitwall.glb and the photo plates (UI/modules/hw_pitwall_*.webp)
- The Crate: '64 Impala SS faceplate (UI/skins/impala64.jpg)

## Still to check
- Which tools made the Umi & Kyo character pictures and the 13 world renders (the cartoon chat's kit logs).
- Which image tool made the pictures for the 14 original units.
- Whether the image-to-3D workflow used RMBG-2.0 for background removal.
- nvdiffrast's licence for making assets that are sold (or a TRELLIS.2 texture step without it).
