#pragma once

// The Crate: offline analysis of a beat (runs once per file on a background thread, cached in the library index).
//   * tempo (BPM) with a confidence, beat phase and the downbeat (bar 1)
//   * key (24 major / minor keys, Krumhansl-Kessler) and tuning offset from A = 440 Hz in cents
//   * integrated loudness (EBU R128) and a small timbre vector for "find more like this"
// Everything works on a mono copy at ~11 kHz, which keeps a 3-minute beat to well under a second of CPU.

#include <juce_audio_basics/juce_audio_basics.h>
#include <juce_dsp/juce_dsp.h>
#include "Metering.h"
#include <array>
#include <cmath>
#include <numeric>
#include <vector>

namespace SolutionDSP { namespace Crate {

    struct Analysis
    {
        double bpm = 0.0, bpmConfidence = 0.0;
        double firstBeatSec = 0.0;        // time of the first detected beat
        double downbeatSec = 0.0;         // time of a bar-1 downbeat (first one in the file)
        int key = -1;                     // 0-11 = C..B major, 12-23 = C..B minor, -1 = unknown
        double keyConfidence = 0.0;
        double tuningCents = 0.0;         // + = sharp of A440
        double lufs = -70.0;
        double lengthSec = 0.0;
        std::array<float, 12> chroma {};
        std::array<float, 8> timbre {};   // centroid, rolloff, flatness, low/mid/high share, onset density, crest
        std::array<float, 160> thumb {};  // waveform overview: peak level per 1/160th of the file (0..1)
        // song structure (from bar-by-bar harmony): where the hook starts, and which 4-bar phrases are hook (1) or verse (0)
        int bars = 0, hookBar = -1;
        std::vector<std::uint8_t> phraseHook;
        double swing = 0.0;               // off-beat 8th position: 0 = straight, +0.08 = a lazy swing (fraction of a beat)
    };

    //==========================================================================
    // Song structure from per-bar chroma: the hook is the 4-bar phrase that comes back most often (weighted by energy).
    struct Structure
    {
        static float sim (const std::array<float, 12>& a, const std::array<float, 12>& b)
        {
            double ab = 0, aa = 0, bb = 0; for (size_t i = 0; i < 12; ++i) { ab += a[i] * b[i]; aa += a[i] * a[i]; bb += b[i] * b[i]; }
            return aa > 0 && bb > 0 ? (float) (ab / std::sqrt (aa * bb)) : 0.0f;
        }
        // bars: chroma + energy per bar. Returns the hook's first bar (or -1) and marks each 4-bar phrase.
        static int findHook (const std::vector<std::array<float, 12>>& ch, const std::vector<float>& energy, std::vector<std::uint8_t>& phraseHook)
        {
            const int n = (int) ch.size(), L = 4;
            phraseHook.assign ((size_t) std::max (0, (n + L - 1) / L), 0);
            if (n < 2 * L) return -1;
            float eMax = 0; for (auto e : energy) eMax = std::max (eMax, e);
            if (eMax <= 0) return -1;
            auto blockSim = [&] (int s, int t) { float v = 0; for (int i = 0; i < L; ++i) v += sim (ch[(size_t) (s + i)], ch[(size_t) (t + i)]); return v / L; };
            // only the louder phrases can be the hook (the hook is where everything comes in)
            std::vector<double> blockE; for (int s = 0; s + L <= n; s += 2) { double e = 0; for (int i = 0; i < L; ++i) e += energy[(size_t) (s + i)]; blockE.push_back (e / (L * eMax)); }
            std::vector<double> sorted = blockE; std::sort (sorted.begin(), sorted.end());
            const double loud = sorted[(size_t) (sorted.size() * 0.6)] * 0.98;
            double best = -1; int hook = -1;
            for (int s = 0; s + L <= n; s += 2)
            {
                const double e = blockE[(size_t) (s / 2)];
                if (e < 0.25 || e < loud) continue;
                double rep = 0; for (int t = 0; t + L <= n; t += 2) if (std::abs (t - s) >= L) rep += std::max (0.0f, blockSim (s, t) - 0.85f);
                const double score = rep * (0.5 + e);
                if (score > best + 1e-9) { best = score; hook = s; }
            }
            if (hook < 0 || best <= 0) return -1;
            for (int ph = 0; ph < (int) phraseHook.size(); ++ph)
            {
                const int s = ph * L; if (s + L > n) break;
                double e = 0; for (int i = 0; i < L; ++i) e += energy[(size_t) (s + i)];
                phraseHook[(size_t) ph] = (blockSim (s, hook) > 0.93f && e / L > 0.4 * eMax) ? 1 : 0;
            }
            return hook;
        }
        // Swing: median position of off-beat onsets (between 0.35 and 0.75 of a beat) minus 0.5.
        static double swingFrom (const std::vector<double>& beatFractions)
        {
            std::vector<double> off; for (double g : beatFractions) if (g > 0.35 && g < 0.75) off.push_back (g);
            if (off.size() < 8) return 0.0;
            std::nth_element (off.begin(), off.begin() + (ptrdiff_t) off.size() / 2, off.end());
            return juce::jlimit (-0.15, 0.2, off[off.size() / 2] - 0.5);
        }
    };

    inline const char* pitchName (int pc)
    {
        static const char* n[] = { "C", "C#", "D", "Eb", "E", "F", "F#", "G", "Ab", "A", "Bb", "B" };
        return n[((pc % 12) + 12) % 12];
    }
    inline juce::String keyName (int key)
    {
        if (key < 0) return "?";
        return juce::String (pitchName (key % 12)) + (key >= 12 ? "m" : "");
    }
    // Camelot wheel code (DJ key notation): 8B = C major, 8A = A minor
    inline juce::String camelot (int key)
    {
        if (key < 0) return "?";
        const int pc = key % 12; const bool minor = key >= 12;
        const int majPc = minor ? (pc + 3) % 12 : pc;                     // relative major
        const int num = ((majPc * 7) % 12 + 7) % 12 + 1;                  // C=8, G=9 ... walk the circle of fifths
        return juce::String (num) + (minor ? "A" : "B");
    }
    // Relative-major pitch class: keys that share the same notes compare as equal.
    inline int relativeMajorPc (int key) { return key < 0 ? -1 : (key >= 12 ? (key % 12 + 3) % 12 : key % 12); }
    // Smallest shift (semitones, -6..+6) that moves key `from` onto key `to` (relative major/minor counts as a match).
    inline int keyShift (int from, int to)
    {
        if (from < 0 || to < 0) return 0;
        int d = (relativeMajorPc (to) - relativeMajorPc (from)) % 12; if (d < 0) d += 12;
        return d > 6 ? d - 12 : d;
    }

    //==========================================================================
    class Analyzer
    {
    public:
        // `channels` x `numSamples` at `sampleRate`. Safe to call on any non-audio thread.
        static Analysis analyse (const juce::AudioBuffer<float>& audio, double sampleRate)
        {
            Analysis a;
            const int n = audio.getNumSamples();
            if (n <= 0 || sampleRate <= 0) return a;
            a.lengthSec = n / sampleRate;
            a.lufs = loudness (audio, sampleRate);
            for (int i = 0; i < 160; ++i)
            {
                const int s0 = (int) ((juce::int64) n * i / 160), s1 = (int) ((juce::int64) n * (i + 1) / 160);
                float pk = 0.0f; for (int c = 0; c < audio.getNumChannels(); ++c) pk = juce::jmax (pk, audio.getMagnitude (c, s0, juce::jmax (1, s1 - s0)));
                a.thumb[(size_t) i] = juce::jmin (1.0f, pk);
            }
            double fs = 0;
            const auto mono = downmix (audio, sampleRate, fs);
            tempo (mono, fs, a);
            key (mono, fs, a);
            timbre (mono, fs, a);
            return a;
        }

        static double loudness (const juce::AudioBuffer<float>& audio, double sr)
        {
            LoudnessMeter m; m.prepare (sr);
            const float* l = audio.getReadPointer (0);
            const float* r = audio.getReadPointer (audio.getNumChannels() > 1 ? 1 : 0);
            m.process (l, r, audio.getNumSamples());
            return m.integrated.load();
        }

        // Mono, low-passed and decimated to roughly 11 kHz.
        static std::vector<float> downmix (const juce::AudioBuffer<float>& audio, double sr, double& outFs)
        {
            const int d = std::max (1, (int) std::floor (sr / 11025.0));
            outFs = sr / d;
            const int n = audio.getNumSamples(), ch = audio.getNumChannels();
            std::vector<float> x ((size_t) n);
            for (int c = 0; c < ch; ++c) { auto* p = audio.getReadPointer (c); for (int i = 0; i < n; ++i) x[(size_t) i] += p[i] / (float) ch; }
            if (d > 1)
            {
                auto co = juce::dsp::IIR::Coefficients<float>::makeLowPass (sr, (float) (0.45 * outFs));
                juce::dsp::IIR::Filter<float> f1 (co), f2 (co);
                for (auto& s : x) s = f2.processSample (f1.processSample (s));
            }
            std::vector<float> y ((size_t) (n / d));
            for (size_t i = 0; i < y.size(); ++i) y[i] = x[i * (size_t) d];
            return y;
        }

        //----------------------------------------------------------------------
        // Onset strength (log spectral flux), full band and low band (< 150 Hz, the kick)
        static constexpr int fftOrder = 10, N = 1 << fftOrder, hop = 128;
        struct Onsets { std::vector<float> all, low; double fps = 0; };
        static Onsets onsets (const std::vector<float>& x, double fs)
        {
            Onsets o; o.fps = fs / hop;
            const int frames = (int) x.size() > N ? (int) ((x.size() - N) / hop) + 1 : 0;
            o.all.assign ((size_t) frames, 0.0f); o.low.assign ((size_t) frames, 0.0f);
            if (frames == 0) return o;
            juce::dsp::FFT fft (fftOrder);
            juce::dsp::WindowingFunction<float> win ((size_t) N, juce::dsp::WindowingFunction<float>::hann, false);
            std::vector<float> buf (2 * N), prev (N / 2 + 1, 0.0f);
            const int lowBin = std::max (2, (int) std::round (150.0 * N / fs));
            for (int f = 0; f < frames; ++f)
            {
                std::fill (buf.begin(), buf.end(), 0.0f);
                std::copy (x.begin() + (ptrdiff_t) f * hop, x.begin() + (ptrdiff_t) f * hop + N, buf.begin());
                win.multiplyWithWindowingTable (buf.data(), (size_t) N);
                fft.performFrequencyOnlyForwardTransform (buf.data(), true);
                double s = 0, sl = 0;
                for (int k = 1; k <= N / 2; ++k)
                {
                    const float m = std::log1p (100.0f * buf[(size_t) k]);
                    const float d = std::max (0.0f, m - prev[(size_t) k]); prev[(size_t) k] = m;
                    s += d; if (k <= lowBin) sl += d;
                }
                o.all[(size_t) f] = (float) s; o.low[(size_t) f] = (float) sl;
            }
            // remove the slow trend (moving average over ~0.4 s) and half-wave rectify
            auto detrend = [&] (std::vector<float>& e) {
                const int w = std::max (3, (int) (0.4 * o.fps));
                std::vector<double> cs (e.size() + 1, 0.0); for (size_t i = 0; i < e.size(); ++i) cs[i + 1] = cs[i] + e[i];
                std::vector<float> out (e.size());
                for (size_t i = 0; i < e.size(); ++i)
                {
                    const size_t a = i >= (size_t) w ? i - (size_t) w : 0, b = std::min (e.size(), i + (size_t) w + 1);
                    out[i] = std::max (0.0f, e[i] - (float) ((cs[b] - cs[a]) / (double) (b - a)));
                }
                e.swap (out); };
            detrend (o.all); detrend (o.low);
            return o;
        }

        // Interpolated read of the onset curve at a fractional frame.
        static float at (const std::vector<float>& e, double f)
        {
            if (f < 0) return 0.0f;
            const size_t i = (size_t) f; if (i + 1 >= e.size()) return 0.0f;
            const float t = (float) (f - (double) i);
            return e[i] + (e[i + 1] - e[i]) * t;
        }
        // Comb score: mean onset strength on a beat grid (best phase). Returns score, writes the phase (frames).
        static double comb (const std::vector<float>& e, double period, double& bestPhase, double phaseStep = 1.0)
        {
            double best = -1; bestPhase = 0;
            for (double ph = 0; ph < period; ph += phaseStep)
            {
                double s = 0; int k = 0;
                for (double f = ph; f < (double) e.size() - 1; f += period) { s += at (e, f); ++k; }
                if (k > 0 && s / k > best) { best = s / k; bestPhase = ph; }
            }
            return best;
        }

        static void tempo (const std::vector<float>& x, double fs, Analysis& a)
        {
            const auto o = onsets (x, fs);
            if (o.all.size() < (size_t) (o.fps * 4)) return;                      // < 4 s: no tempo
            double mean = 0; for (auto v : o.all) mean += v; mean /= (double) o.all.size();
            if (mean <= 1e-9) return;
            // coarse: 60-200 BPM in 0.5 steps
            std::vector<std::pair<double, double>> sc;
            for (double b = 60.0; b <= 200.0; b += 0.5) { double ph; sc.push_back ({ b, comb (o.all, 60.0 * o.fps / b, ph, 2.0) }); }
            auto scoreOf = [&] (double bpm) {
                double best = 0; for (auto& [b, s] : sc) if (std::abs (b - bpm) <= 1.0) best = std::max (best, s); return best; };
            auto top = *std::max_element (sc.begin(), sc.end(), [] (auto& p, auto& q) { return p.second < q.second; });
            // octave choice: prefer the fastest candidate that still fits nearly as well (a slower grid also hits every beat)
            double bpm = top.first, bestScore = top.second;
            // A grid at half the real tempo also hits every beat. If the points halfway between its beats are strong too,
            // the real tempo is twice as fast (a click on every beat); if they're quiet it's half-time hats, keep it.
            for (int guard = 0; guard < 2 && bpm * 2.0 <= 200.0; ++guard)
            {
                double ph; const double period = 60.0 * o.fps / bpm;
                const double on = comb (o.all, period, ph, 1.0);
                double mid = 0; int k = 0;
                for (double f = ph + period * 0.5; f < (double) o.all.size() - 1; f += period) { mid += std::max ({ at (o.all, f - 1), at (o.all, f), at (o.all, f + 1) }); ++k; }
                mid = k > 0 ? mid / k : 0.0;
                if (on > 0 && mid >= 0.5 * on) bpm *= 2.0; else break;
            }
            juce::ignoreUnused (bestScore, scoreOf);
            // fine: +/-0.6 BPM in 0.02 steps with fractional phase
            double fineBest = -1, finePhase = 0;
            for (double b = bpm - 0.6; b <= bpm + 0.6; b += 0.02)
            {
                double ph; const double s = comb (o.all, 60.0 * o.fps / b, ph, 0.5);
                if (s > fineBest) { fineBest = s; bpm = b; finePhase = ph; }
            }
            // keep the integer BPM when it fits just as well (producers mostly make whole-number tempos)
            {
                const double r = std::round (bpm); double ph;
                const double s = comb (o.all, 60.0 * o.fps / r, ph, 0.5);
                if (std::abs (r - bpm) < 0.15 && s >= fineBest * 0.995) { bpm = r; finePhase = ph; fineBest = s; }
            }
            a.bpm = bpm;
            a.bpmConfidence = juce::jlimit (0.0, 1.0, (fineBest / mean - 1.0) / 4.0);
            const double period = 60.0 * o.fps / bpm;
            // Frame -> seconds. A frame's flux reflects the onset entering the window: calibrate on the waveform itself.
            double beat0 = (finePhase * hop + N * 0.5) / fs;
            beat0 = refineOnset (x, fs, beat0, 60.0 / bpm);
            const double beatSec = 60.0 / bpm;
            while (beat0 - beatSec >= -0.005) beat0 -= beatSec;
            a.firstBeatSec = std::max (0.0, beat0);
            // downbeat: the beat (of 4) with the most kick (energy below ~110 Hz just after the beat)
            std::vector<float> lowSig (x.size());
            {
                auto co = juce::dsp::IIR::Coefficients<float>::makeLowPass (fs, 110.0f);
                juce::dsp::IIR::Filter<float> f1 (co), f2 (co);
                for (size_t i = 0; i < x.size(); ++i) lowSig[i] = f2.processSample (f1.processSample (x[i]));
            }
            double bestDb = -1; int bestK = 0;
            for (int k = 0; k < 4; ++k)
            {
                double s = 0;
                for (double t = beat0 + k * beatSec; t < x.size() / fs - 0.1; t += 4 * beatSec)
                {
                    const size_t a0 = (size_t) std::max (0.0, t * fs), a1 = std::min (x.size(), a0 + (size_t) (0.08 * fs));
                    for (size_t i = a0; i < a1; ++i) s += lowSig[i] * lowSig[i];
                }
                if (s > bestDb + 1e-12) { bestDb = s; bestK = k; }
            }
            a.downbeatSec = std::max (0.0, beat0 + bestK * beatSec);
            structure (x, fs, o, a);
            juce::ignoreUnused (period);
        }

        // Moves the beat grid so it sits exactly on the attacks: median offset of the steepest energy rise near each beat.
        static double refineOnset (const std::vector<float>& x, double fs, double beat0, double beatSec)
        {
            const int w = std::max (4, (int) (0.003 * fs));                   // 3 ms energy windows
            std::vector<float> env (x.size() / (size_t) w);
            for (size_t i = 0; i < env.size(); ++i) { double e = 0; for (int j = 0; j < w; ++j) { const float v = x[i * (size_t) w + (size_t) j]; e += v * v; } env[i] = (float) std::log10 (e / w + 1e-9); }
            std::vector<double> offs;
            for (double t = beat0; t < x.size() / fs - 0.1 && offs.size() < 96; t += beatSec)
            {
                const int c = (int) (t * fs / w), r = (int) (0.06 * fs / w);
                int bi = -1; float bd = 0.0f;
                for (int i = std::max (1, c - r); i < std::min ((int) env.size() - 1, c + r); ++i)
                { const float d = env[(size_t) i] - env[(size_t) i - 1]; if (d > bd) { bd = d; bi = i; } }
                if (bi >= 0 && bd > 0.5f) offs.push_back ((bi * w) / fs - t);   // >5 dB jump = a real attack
            }
            if (offs.size() < 4) return beat0;
            std::nth_element (offs.begin(), offs.begin() + (ptrdiff_t) offs.size() / 2, offs.end());
            return beat0 + offs[offs.size() / 2];
        }

        // Bars, hook and swing of the beat itself.
        static void structure (const std::vector<float>& x, double fs, const Onsets& o, Analysis& a)
        {
            if (a.bpm <= 0) return;
            const double beatSec = 60.0 / a.bpm, barSec = 4 * beatSec;
            const int bars = (int) std::floor ((x.size() / fs - a.downbeatSec) / barSec);
            a.bars = std::max (0, bars);
            if (bars < 8) return;
            constexpr int order = 12, K = 1 << order;
            juce::dsp::FFT fft (order);
            juce::dsp::WindowingFunction<float> win ((size_t) K, juce::dsp::WindowingFunction<float>::hann, false);
            std::vector<float> buf (2 * K);
            std::vector<std::array<float, 12>> ch ((size_t) bars); std::vector<float> en ((size_t) bars, 0.0f);
            for (int b = 0; b < bars; ++b)
            {
                const double t0 = a.downbeatSec + b * barSec;
                for (double t = t0; t + K / fs <= t0 + barSec; t += 0.5 * K / fs)
                {
                    const size_t s0 = (size_t) (t * fs); if (s0 + K > x.size()) break;
                    std::fill (buf.begin(), buf.end(), 0.0f); std::copy (x.begin() + (ptrdiff_t) s0, x.begin() + (ptrdiff_t) s0 + K, buf.begin());
                    win.multiplyWithWindowingTable (buf.data(), (size_t) K); fft.performFrequencyOnlyForwardTransform (buf.data(), true);
                    for (int k = 2; k < K / 2; ++k)
                    {
                        const double f = k * fs / K; if (f < 80 || f > 2000) continue;
                        const int pc = (((int) std::lround (12.0 * std::log2 (f / 440.0) - a.tuningCents / 100.0) + 9) % 12 + 12) % 12;
                        ch[(size_t) b][(size_t) pc] += buf[(size_t) k] * buf[(size_t) k];
                    }
                }
                const size_t s0 = (size_t) (t0 * fs), s1 = std::min (x.size(), (size_t) ((t0 + barSec) * fs));
                double e = 0; for (size_t i = s0; i < s1; ++i) e += x[i] * x[i]; en[(size_t) b] = (float) std::sqrt (e / std::max<size_t> (1, s1 - s0));
            }
            a.hookBar = Structure::findHook (ch, en, a.phraseHook);
            // swing: where the onsets fall inside each beat
            std::vector<double> fr;
            for (size_t i = 1; i + 1 < o.all.size(); ++i)
                if (o.all[i] > o.all[i - 1] && o.all[i] >= o.all[i + 1] && o.all[i] > 1.5f)
                {
                    const double t = (i * hop + N * 0.5) / fs - a.firstBeatSec; if (t < 0) continue;
                    fr.push_back (t / beatSec - std::floor (t / beatSec));
                }
            {   // the onset detector is a little late: measure against where the on-beat hits land, not the grid
                std::vector<double> on; for (double g : fr) { const double w = g > 0.5 ? g - 1.0 : g; if (std::abs (w) < 0.15) on.push_back (w); }
                if (on.size() >= 8)
                {
                    std::nth_element (on.begin(), on.begin() + (ptrdiff_t) on.size() / 2, on.end());
                    const double d = on[on.size() / 2]; for (auto& g : fr) { g -= d; g -= std::floor (g); }
                }
            }
            a.swing = Structure::swingFrom (fr);
        }

        //----------------------------------------------------------------------
        static void key (const std::vector<float>& x, double fs, Analysis& a)
        {
            constexpr int order = 13, K = 1 << order;
            if ((int) x.size() < K) return;
            juce::dsp::FFT fft (order);
            juce::dsp::WindowingFunction<float> win ((size_t) K, juce::dsp::WindowingFunction<float>::blackmanHarris, false);
            std::vector<float> buf (2 * K);
            struct Peak { double f, m; };
            std::vector<Peak> peaks;
            double tx = 0, ty = 0;
            for (size_t start = 0; start + K <= x.size(); start += K / 2)
            {
                std::fill (buf.begin(), buf.end(), 0.0f);
                std::copy (x.begin() + (ptrdiff_t) start, x.begin() + (ptrdiff_t) start + K, buf.begin());
                win.multiplyWithWindowingTable (buf.data(), (size_t) K);
                fft.performFrequencyOnlyForwardTransform (buf.data(), true);
                float mx = 0; for (int k = 1; k < K / 2; ++k) mx = std::max (mx, buf[(size_t) k]);
                if (mx < 1e-6f) continue;
                for (int k = 2; k < K / 2 - 1; ++k)
                {
                    const float m = buf[(size_t) k];
                    if (m < mx * 0.02f || m < buf[(size_t) k - 1] || m < buf[(size_t) k + 1]) continue;
                    const double a1 = std::log (buf[(size_t) k - 1] + 1e-12), b1 = std::log (m + 1e-12), c1 = std::log (buf[(size_t) k + 1] + 1e-12);
                    const double den = a1 - 2 * b1 + c1, p = std::abs (den) > 1e-12 ? 0.5 * (a1 - c1) / den : 0.0;
                    const double f = (k + p) * fs / K;
                    if (f < 65.0 || f > 2100.0) continue;
                    peaks.push_back ({ f, (double) m });
                    const double cents = 1200.0 * std::log2 (f / 440.0), dev = cents - 100.0 * std::round (cents / 100.0);
                    const double ang = dev / 100.0 * juce::MathConstants<double>::twoPi;
                    tx += m * std::cos (ang); ty += m * std::sin (ang);
                }
            }
            if (peaks.empty()) return;
            a.tuningCents = std::atan2 (ty, tx) / juce::MathConstants<double>::twoPi * 100.0;
            std::array<double, 12> c {};
            for (auto& p : peaks)
            {
                const double semis = 12.0 * std::log2 (p.f / 440.0) - a.tuningCents / 100.0;
                const int pc = (((int) std::lround (semis) + 9) % 12 + 12) % 12;            // 0 = C
                c[(size_t) pc] += p.m;
            }
            const double tot = std::accumulate (c.begin(), c.end(), 0.0);
            for (int i = 0; i < 12; ++i) a.chroma[(size_t) i] = (float) (tot > 0 ? c[(size_t) i] / tot : 0.0);
            a.key = bestKey (c, a.keyConfidence);
        }

        // Krumhansl-Kessler profile correlation over all 24 keys.
        static int bestKey (const std::array<double, 12>& c, double& confidence)
        {
            static const double maj[12] = { 6.35, 2.23, 3.48, 2.33, 4.38, 4.09, 2.52, 5.19, 2.39, 3.66, 2.29, 2.88 };
            static const double mnr[12] = { 6.33, 2.68, 3.52, 5.38, 2.60, 3.53, 2.54, 4.75, 3.98, 2.69, 3.34, 3.17 };
            auto corr = [&] (const double* prof, int k) {
                double mx = 0, my = 0; for (int i = 0; i < 12; ++i) { mx += c[(size_t) i]; my += prof[i]; } mx /= 12; my /= 12;
                double sxy = 0, sxx = 0, syy = 0;
                for (int i = 0; i < 12; ++i) { const double xv = c[(size_t) ((i + k) % 12)] - mx, yv = prof[i] - my; sxy += xv * yv; sxx += xv * xv; syy += yv * yv; }
                return sxx > 0 ? sxy / std::sqrt (sxx * syy) : 0.0; };
            double best = -2, second = -2; int bk = -1;
            for (int k = 0; k < 24; ++k)
            {
                const double r = corr (k < 12 ? maj : mnr, k % 12);
                if (r > best) { second = best; best = r; bk = k; } else if (r > second) second = r;
            }
            confidence = juce::jlimit (0.0, 1.0, (best - second) * 5.0 + 0.3 * best);
            return bk;
        }

        //----------------------------------------------------------------------
        static void timbre (const std::vector<float>& x, double fs, Analysis& a)
        {
            constexpr int order = 11, K = 1 << order;
            if ((int) x.size() < K) return;
            juce::dsp::FFT fft (order);
            juce::dsp::WindowingFunction<float> win ((size_t) K, juce::dsp::WindowingFunction<float>::hann, false);
            std::vector<float> buf (2 * K);
            double cen = 0, roll = 0, flat = 0, lo = 0, mid = 0, hi = 0; int frames = 0;
            for (size_t start = 0; start + K <= x.size(); start += K * 2)
            {
                std::fill (buf.begin(), buf.end(), 0.0f);
                std::copy (x.begin() + (ptrdiff_t) start, x.begin() + (ptrdiff_t) start + K, buf.begin());
                win.multiplyWithWindowingTable (buf.data(), (size_t) K);
                fft.performFrequencyOnlyForwardTransform (buf.data(), true);
                double tot = 0, num = 0, lg = 0, l = 0, m = 0, h = 0;
                for (int k = 1; k < K / 2; ++k)
                {
                    const double v = buf[(size_t) k], f = k * fs / K;
                    tot += v; num += v * f; lg += std::log (v + 1e-9);
                    (f < 250 ? l : f < 2500 ? m : h) += v * v;
                }
                if (tot < 1e-6) continue;
                double acc = 0; int rk = 1; for (int k = 1; k < K / 2; ++k) { acc += buf[(size_t) k]; if (acc >= 0.85 * tot) { rk = k; break; } }
                const double e = l + m + h + 1e-12;
                cen += num / tot; roll += rk * fs / K; flat += std::exp (lg / (K / 2 - 1)) / (tot / (K / 2 - 1));
                lo += l / e; mid += m / e; hi += h / e; ++frames;
            }
            if (frames == 0) return;
            double peak = 0, rms = 0; for (auto v : x) { peak = std::max (peak, (double) std::abs (v)); rms += v * v; }
            rms = std::sqrt (rms / (double) x.size());
            const auto o = onsets (x, fs); int on = 0;
            for (size_t i = 1; i + 1 < o.all.size(); ++i) if (o.all[i] > o.all[i - 1] && o.all[i] >= o.all[i + 1] && o.all[i] > 2.0f) ++on;
            a.timbre = { (float) (cen / frames / 5000.0), (float) (roll / frames / 5000.0), (float) (flat / frames),
                         (float) (lo / frames), (float) (mid / frames), (float) (hi / frames),
                         (float) (on / std::max (1.0, a.lengthSec) / 8.0), (float) (rms > 0 ? std::log10 (peak / rms) : 0.0) };
        }
    };

    // Similarity of two beats (0..1): timbre + chroma + tempo, used by "find more like this".
    inline double similarity (const Analysis& a, const Analysis& b)
    {
        double d = 0; for (size_t i = 0; i < a.timbre.size(); ++i) d += std::pow (a.timbre[i] - b.timbre[i], 2.0);
        double ca = 0, cb = 0, cab = 0; for (size_t i = 0; i < 12; ++i) { ca += a.chroma[i] * a.chroma[i]; cb += b.chroma[i] * b.chroma[i]; cab += a.chroma[i] * b.chroma[i]; }
        const double chromaSim = (ca > 0 && cb > 0) ? cab / std::sqrt (ca * cb) : 0.5;
        double tr = (a.bpm > 0 && b.bpm > 0) ? std::abs (std::log2 (a.bpm / b.bpm)) : 0.5;
        tr = std::min ({ tr, std::abs (tr - 1.0) });                              // half/double time counts as close
        return juce::jlimit (0.0, 1.0, 0.45 * std::exp (-d * 4.0) + 0.35 * chromaSim + 0.20 * std::exp (-tr * 8.0));
    }
}}
