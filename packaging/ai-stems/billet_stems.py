# Billet Audio Works - The Crate's CLEAN stems helper.
# Splits one WAV into drums / bass / vocals with Demucs (htdemucs, MIT licence, free; runs on this computer).
# The plugin starts this with:  python billet_stems.py --in in.wav --out <folder> --progress p.txt --log "AI stems log.txt"
# It writes drums.wav, bass.wav, vocals.wav (32-bit float, same sample rate and length as the input) into --out,
# a number 0..1 into --progress as it goes, and every step into --log.
#   python billet_stems.py --check     downloads the model (first time) and tests a 4-second split; prints OK or the error.
import argparse, os, sys, time, traceback

HERE = os.path.dirname(os.path.abspath(__file__))
os.environ.setdefault("TORCH_HOME", os.path.join(HERE, "models"))       # the model lives next to this script, not in the user's profile
MODEL = "htdemucs"


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--in", dest="inp"); ap.add_argument("--out"); ap.add_argument("--progress")
    ap.add_argument("--log", default=os.path.join(os.path.dirname(HERE), "Logs", "AI stems log.txt"))   # outside the AI Stems folder, so removing it keeps the log
    ap.add_argument("--device", default="auto"); ap.add_argument("--check", action="store_true")
    a = ap.parse_args()
    os.makedirs(os.path.dirname(os.path.abspath(a.log)), exist_ok=True)
    logf = open(a.log, "a", encoding="utf-8")

    def L(*parts):
        line = time.strftime("%Y-%m-%d %H:%M:%S") + "  [helper] " + " ".join(str(p) for p in parts)
        logf.write(line + "\n"); logf.flush(); print(line, flush=True)

    def P(x):
        if not a.progress: return
        tmp = a.progress + ".tmp"
        with open(tmp, "w") as f: f.write("%.4f" % x)
        os.replace(tmp, a.progress)

    t0 = time.time()
    try:
        import numpy as np, soundfile as sf, torch, julius, tqdm as _tq
        from demucs.pretrained import get_model
        from demucs.apply import apply_model

        class T(_tq.tqdm):                                   # Demucs reports its chunks through tqdm: pass them on as progress
            def __iter__(self):
                n = self.total or 1
                for i, v in enumerate(super().__iter__()):
                    yield v
                    P(0.08 + 0.84 * (i + 1) / n)
        _tq.tqdm = T

        dev = a.device if a.device != "auto" else ("cuda" if torch.cuda.is_available() else "cpu")
        L("torch", torch.__version__, "| device", dev, ("| " + torch.cuda.get_device_name(0)) if dev == "cuda" else "")
        P(0.02)
        model = get_model(MODEL); model.eval()
        msr = model.samplerate
        P(0.06)

        if a.check:
            sr = 44100; t = np.arange(sr * 4) / sr
            data = np.stack([0.3 * np.sin(2 * np.pi * 110 * t), 0.3 * np.sin(2 * np.pi * 220 * t)], 1).astype("float32")
        else:
            data, sr = sf.read(a.inp, dtype="float32", always_2d=True)          # (samples, channels)
        n, ch = data.shape
        L("in:", a.inp or "(test tone)", "|", sr, "Hz |", ch, "ch |", "%.1f s" % (n / sr))

        wav = torch.from_numpy(data.T.copy())
        if ch == 1: wav = wav.repeat(2, 1)
        elif ch > 2: wav = wav[:2]
        if sr != msr: wav = julius.resample_frac(wav, sr, msr)
        ref = wav.mean(0); m, s = ref.mean(), ref.std() + 1e-8
        x = ((wav - m) / s)[None]

        def run(device):
            with torch.no_grad():
                return apply_model(model, x, device=device, shifts=1, split=True, overlap=0.25, progress=True)[0]
        try:
            out = run(dev)
        except RuntimeError as e:
            if dev == "cuda" and "out of memory" in str(e).lower():
                L("graphics card ran out of memory - doing this one on the CPU (slower)")
                torch.cuda.empty_cache(); out = run("cpu")
            else:
                raise
        out = out * s + m
        names = list(model.sources)                                             # drums, bass, other, vocals
        P(0.94)
        if not a.check:
            os.makedirs(a.out, exist_ok=True)
            for stem in ("drums", "bass", "vocals"):
                y = out[names.index(stem)].cpu()
                if sr != msr: y = julius.resample_frac(y, msr, sr)
                if y.shape[1] < n: y = torch.nn.functional.pad(y, (0, n - y.shape[1]))
                y = y[:, :n]
                if ch == 1: y = y.mean(0, keepdim=True)
                sf.write(os.path.join(a.out, stem + ".wav"), y.T.numpy(), sr, subtype="FLOAT")
        P(1.0)
        L("OK:", "test split" if a.check else "split", "done in %.1f s" % (time.time() - t0))
        return 0
    except Exception:
        L("FAILED:\n" + traceback.format_exc())
        return 2


if __name__ == "__main__":
    sys.exit(main())
