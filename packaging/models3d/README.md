# 3D models (optional install: "3D models")

Installed once for the whole suite into `<shared>/The Solution/Models3D/` and served to the UI at `/models3d/<name>.glb`.
Without them each plugin falls back to its code-built 3D look.

- `crate_rig.glb` - The Crate: two turntables (silver "BILLET AUDIO WORKS", black), battle mixer, tonearms, platters/slipmats/records.
  Made from the Gemini art with Pixal3D (ComfyUI) -> Blender, compressed with gltfpack (`-cc -kn -km -ke`, meshopt).
  Named nodes the UI animates: `spin_a/b`, `arm_a/b`, `knob_01..12`, `fader_a/b`, `crossfader`, `pitch_a/b` (extras: `travel_min/max`),
  `slipmat_name_a/b` (custom name layer). The custom name (default "Fast Ray the Engineer") is drawn live by the plugin.
