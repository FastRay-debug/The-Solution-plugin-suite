# Exploded-view faces — image prompts (generate in Gemini)

Each module's face is built from **stacked layers**. At rest they look like one assembled piece of hardware, seen at the same
3/4 angle as the PDF schematics. Press **E** and the layers fly apart in 3D with labels. Every circuit card is a real stage of
the sound: it glows with what that stage is doing, a click solos it, and a double-click bypasses it.

The plugin adds the 3D angle and the explosion itself, so **every image below is shot straight from above (flat, top-down)**.
That way the layers line up perfectly, with no guessing.

## Rules for every image (paste these after each prompt)

> Straight top-down orthographic view, camera exactly perpendicular, no perspective, no tilt. Ultra-detailed photorealistic
> product render, studio lighting from the top-left, crisp and sharp, 4K. The object is centred and fills the frame with a small
> margin. **Background: solid flat pure green (#00FF00), completely even, no shadow, no gradient, no floor, no reflections on the
> background.** No text, no logos, no badges, no brand names, no numbers, no watermarks.

If Gemini adds a shadow or a grey floor, say: *"same image, but the background must be flat pure #00FF00 green with no shadow."*

Save each file with the name shown, as PNG or JPG, and send them to me (a zip is easiest).

---

## The Bunker (first module) — Camaro hugger-orange + brushed gunmetal

The faceplate layer is already done: it's the '71 Camaro faceplate we use now, with the knobs, globe and meter already fitted.
You only need the layers below it and the lid.

| File | Size | Prompt |
|---|---|---|
| `bunker_chassis.png` | 16:9 (2560x1440) | An empty rectangular audio-equipment chassis tray, hugger-orange powder-coated steel walls with brushed gunmetal corner blocks and chrome screws, black anodised floor with machined ribs and four rubber feet holes, mounting standoffs where a circuit board will sit. Empty — no circuit boards inside. |
| `bunker_board.png` | 16:9 (2560x1440) | A large high-end audio motherboard (circuit board), matte black PCB with gold-plated pads, glowing cyan and teal signal traces running between five empty card slots, small capacitors and chips around the edges, a thin orange edge-lit border. The five card slots are empty rectangular connectors spaced evenly. |
| `bunker_card_input.png` | 1:1 (1024x1024) | A small audio circuit card (daughterboard) for an INPUT STAGE: matte black PCB, gold edge connector at the bottom, a precision input transformer, two small op-amps, a glowing cyan trace path, a blank small rectangular label area on the PCB. |
| `bunker_card_sub.png` | 1:1 (1024x1024) | A small audio circuit card for a SUB-HARMONIC SYNTHESIZER: matte black PCB, gold edge connector, a large orange-glowing oscillator chip in the centre, a coil inductor, deep amber glowing traces, a blank small label area. |
| `bunker_card_shelf.png` | 1:1 (1024x1024) | A small audio circuit card for a DYNAMIC LOW-END SHELF: matte black PCB, gold edge connector, a VCA chip, a small analog gain-reduction needle meter, magenta glowing traces, a blank small label area. |
| `bunker_card_ms.png` | 1:1 (1024x1024) | A small audio circuit card for a THREE-BAND MID/SIDE STEREO MATRIX: matte black PCB, gold edge connector, three identical filter blocks side by side, two rows of tiny LED bars, cyan and white glowing traces, a blank small label area. |
| `bunker_card_ceiling.png` | 1:1 (1024x1024) | A small audio circuit card for a SAFETY PEAK LIMITER: matte black PCB, gold edge connector, a heatsinked limiter chip, a single red warning LED, red glowing traces, a blank small label area. |
| `bunker_lid.png` | 16:9 (2560x1440) | The top lid of the same chassis seen from above: a brushed gunmetal frame with a large rectangular smoked-glass window in the middle, two hood-scoop style vents with black mesh at the top, chrome screws in the corners, a hugger-orange pinstripe around the frame. |

**Tip:** do them in one Gemini chat, so the colours and materials match. If one comes out in a different style, say *"match the
materials and lighting of the previous images exactly."*

---

## The other 12 modules (after The Bunker is approved)

Same set for each: `<module>_chassis`, `<module>_board`, one card per sound stage, `<module>_lid`, in that module's colours from
the PDF. I'll write each module's list when we get there, because the cards follow its actual sound stages. For example:

- **The Anchor:** four clip-band cards plus the limiter.
- **The Mosaic:** analysis, morph and resynthesis cards.

---

# Version 2: PDF-style 3/4-angle parts (what we're using now)

The flat top-down layers looked flat once tilted. These parts are rendered **at the same 3/4 angle as your PDF schematics**, so
every part keeps real 3D depth. Press E and the live faceplate fades into these renders, then the parts slide apart with labels.

## How to do it in Gemini

1. Start a new Gemini chat and **attach your Bunker schematic from the PDF** (the orange Camaro exploded view) as the reference.
2. Paste this first: *"Use the attached image only as a reference for the camera angle, perspective, lighting and materials. Every
   image I ask for next must use exactly this same camera angle and perspective, at the same scale, so the parts line up when
   stacked. Do not copy the text labels."*
3. Then ask for each image below, one at a time, pasting **the rules block** after each prompt.

## Rules block (paste after every prompt)

> Same camera angle, perspective, lens and lighting as the reference image. Ultra-detailed photorealistic 3D product render, crisp
> and sharp, 4K, 16:9. Only this one object, centred, with a small margin around it. **Background: solid flat pure green (#00FF00),
> completely even, no shadow on the background, no floor, no reflections.** No text, no labels, no callout lines, no logos, no
> numbers, no watermarks.

## The Bunker (Camaro hugger-orange + brushed gunmetal)

| File | Prompt |
|---|---|
| `bunker_iso_assembled.png` | **This is the plugin's main face**, so the top panel must have exactly the layout below. The complete Bunker unit fully assembled and closed, exactly like the reference: hugger-orange chassis, smoked-glass lid, and on top the faceplate with this exact layout: **[FACEPLATE LAYOUT]**. |
| `bunker_iso_faceplate.png` | Only the faceplate panel of the Bunker on its own, floating, same angle as the assembled image: carbon-fibre panel with chrome side handles and orange trim, with this exact layout: **[FACEPLATE LAYOUT]**. |

**[FACEPLATE LAYOUT]**: paste this wherever it appears above.

> Exactly **9 chrome knobs**, each a separate round knob with a clear white pointer line, a thin empty dark ring around each knob,
> and a blank space above each knob for a label: **3 knobs in a column on the left edge, 3 knobs in a column on the right edge,
> 3 knobs in a column in the middle between the two windows.** Exactly **two large round windows**: the **left window is empty
> dark glass** (a hologram will be shown inside it later) and the **right window is an analog VU meter with a cream face and a
> black needle.** Along the bottom edge: **one long narrow dark meter slot in the middle**, and **6 chrome toggle switches**:
> 2 on the far left, 2 left of the meter slot... no: **2 just left of the meter slot and 2 just right of it, and 1 at each far
> end.** Nothing else on the panel: no extra knobs, no screens, no buttons. All knob pointers point straight up.

**Why the layout matters:** I turn each painted knob into a real working control, put the live globe inside the left window,
and drive the VU needle and the meter slot with the audio. If Gemini adds or drops a knob, it won't line up. Count them: 9 knobs,
2 round windows, 1 meter slot, 6 switches.
| `bunker_iso_lid.png` | Only the lid on its own: brushed gunmetal frame with an orange pinstripe and two hood-scoop vents, a large clear smoked-glass window in the middle that you can see straight through to the green background. |
| `bunker_iso_card_input.png` | Only one small upright circuit card on its own (INPUT STAGE): black PCB, gold edge connector, a chrome input transformer, glowing cyan traces. Standing upright as if plugged into a slot. |
| `bunker_iso_card_sub.png` | Only one small upright circuit card on its own (SUB SYNTH): black PCB, gold edge connector, a big orange-glowing chip and a copper coil, amber traces. Standing upright. |
| `bunker_iso_card_shelf.png` | Only one small upright circuit card on its own (LOW SHELF): black PCB, gold edge connector, a tiny analog needle meter, magenta traces. Standing upright. |
| `bunker_iso_card_ms.png` | Only one small upright circuit card on its own (M/S MATRIX): black PCB, gold edge connector, three filter blocks, rows of tiny LEDs, cyan and white traces. Standing upright. |
| `bunker_iso_card_ceiling.png` | Only one small upright circuit card on its own (SAFETY LIMITER): black PCB, gold edge connector, a heatsinked chip, one red LED, red traces. Standing upright. |
| `bunker_iso_board.png` | Only the main motherboard on its own: black PCB with five empty card slots, glowing cyan traces, gold pads, components around the edges. |
| `bunker_iso_chassis.png` | Only the empty chassis tray on its own: hugger-orange walls, brushed gunmetal corner blocks, black ribbed floor, no boards inside. |

**Check each one:** it should look like it was cut out of the reference, at the same angle. If one comes out at a different angle,
reply: *"same camera angle as the reference image, exactly."*
