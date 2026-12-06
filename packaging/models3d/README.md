# 3D models (optional install: "3D models")

Installed once for the whole suite into `<shared>/The Solution/Models3D/` and served to the UI at `/models3d/<name>.glb`.
Without them each plugin falls back to its code-built 3D look.

- `crate_rig.glb` - The Crate: two turntables (silver "BILLET AUDIO WORKS", black), battle mixer, tonearms, platters/slipmats/records.
  Made from the Gemini art with Pixal3D (ComfyUI) -> Blender, compressed with gltfpack (`-cc -kn -km -ke`, meshopt).
  Named nodes the UI animates: `spin_a/b`, `arm_a/b`, `knob_01..12`, `fader_a/b`, `crossfader`, `pitch_a/b` (extras: `travel_min/max`),
  `slipmat_name_a/b` (custom name layer). The custom name (default "Fast Ray the Engineer") is drawn live by the plugin.
- `pw_<engine>_<part>.glb` - The Pit Wall's look-inside engines (19 parts, ~25 MB): twin-turbo V8 (`pw_v8_block / turbo / intercooler / headers`,
  plus `pw_v8_plenum` when it is remade - it drops in with no code change), rotary (`pw_rot_housing / rotor / turbo / intake / oilcooler`),
  electric (`pw_ev_motor / inverter / battery / gearbox / radiator`), supercharged drag (`pw_drag_block / blower / headers / fuelpump / pulley`).
  Each made on Ryzen9Tower as its own object, then `node packaging/3d/prepare_engine_parts.mjs <parts folder> packaging/models3d`:
  squared up (level, centred, on the floor), stray bits dropped, ~60k triangles, 1024 px WebP textures, meshopt. Where each part
  sits in the engine bay and how it flies apart: `REAL` in `UI/stage3d/pitengine.js`. Without them the code-built engines stand in.
