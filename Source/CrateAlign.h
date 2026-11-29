#pragma once

// The Crate: auto-align helpers (message thread only, pure functions so the tests can drive them).
//
//   * vocalPhase: where your singing sits against the DAW's grid. Every syllable onset is a position in beats (ppq); folded
//     inside the beat, onsets bunch up on the 16th-note grid. If the original beat sat off the DAW grid, the whole bunch is
//     shifted - that shift is how far the new beat must move so it lines up with your vocals, not with the DAW's grid.
//   * envelope / bestLag: find where a dropped vocal file sits in the song by matching its loudness shape against the live
//     vocal heard while the DAW plays (no timestamp in the file needed).
//   * bwfSeconds: a WAV's Broadcast-Wave time stamp (where the DAW bounced it from), in seconds; -1 when there's none.

#include <juce_core/juce_core.h>
#include <vector>
#include <cmath>
#include <algorithm>

namespace SolutionDSP { namespace Crate { namespace Align {

    // Score of a grid phase: onsets close to a 16th line count, the beat itself most, then the off-beat 8th, then 16ths.
    inline double gridScore (const std::vector<double>& fracs, double phase)
    {
        const double sd = 0.035;                     // ~12 ms at 175 BPM
        double s = 0.0;
        for (double g : fracs)
        {
            double x = g - phase; x -= std::floor (x);          // 0..1 inside the beat
            const double d0 = std::min (x, 1.0 - x), d8 = std::abs (x - 0.5), d16 = std::min (std::abs (x - 0.25), std::abs (x - 0.75));
            s += 1.0 * std::exp (-0.5 * (d0 / sd) * (d0 / sd)) + 0.7 * std::exp (-0.5 * (d8 / sd) * (d8 / sd)) + 0.4 * std::exp (-0.5 * (d16 / sd) * (d16 / sd));
        }
        return s;
    }

    struct Phase { double beats = 0.0; double confidence = 0.0; int onsets = 0; };

    // fracs: onset positions inside the beat (ppq - floor(ppq)). Returns the shift in beats (-0.5 .. 0.5): + = your vocals sit late.
    inline Phase vocalPhase (const std::vector<double>& fracs)
    {
        Phase r; r.onsets = (int) fracs.size();
        if (fracs.size() < 24) return r;
        double best = -1.0, bestPh = 0.0, sum = 0.0; int n = 0;
        for (int i = -100; i < 100; ++i)
        {
            const double ph = i * 0.005, s = gridScore (fracs, ph);
            sum += s; ++n;
            if (s > best) { best = s; bestPh = ph; }
        }
        // refine around the best
        for (double ph = bestPh - 0.005; ph <= bestPh + 0.005; ph += 0.0005) { const double s = gridScore (fracs, ph); if (s > best) { best = s; bestPh = ph; } }
        r.beats = bestPh - std::round (bestPh);
        r.confidence = sum > 0 ? best / (sum / n) - 1.0 : 0.0;    // 0 = flat (no grid), > 0.5 = a clear grid
        return r;
    }

    // Beat-file nudge (the Crate's "Beat Nudge (ms)", which is measured in the beat file's own time) that moves the beat
    // later by `beats` song beats. effBpm = the beat's own tempo after half/double-time folding.
    inline double nudgeMsForPhase (double beats, double effBpm)
    {
        if (! (effBpm > 0)) return 0.0;
        return -beats * 60000.0 / effBpm;
    }

    // Loudness envelope: RMS of `hopSec` frames, in dB above the floor, so loud and quiet takes match alike.
    inline std::vector<float> envelope (const float* x, size_t n, double fs, double hopSec = 0.01)
    {
        const size_t hop = (size_t) juce::jmax (1.0, std::round (fs * hopSec));
        std::vector<float> e; e.reserve (n / hop + 1);
        for (size_t i = 0; i + hop <= n; i += hop)
        {
            double s = 0; for (size_t k = 0; k < hop; ++k) s += (double) x[i + k] * x[i + k];
            e.push_back ((float) juce::jmax (0.0, 10.0 * std::log10 (s / hop + 1e-12) + 70.0));
        }
        return e;
    }

    struct Lag { int frames = -1; double score = 0.0; };

    // Where does `live` (a short stretch heard just now) start inside `file`? Normalised correlation over every lag.
    inline Lag bestLag (const std::vector<float>& file, const std::vector<float>& live)
    {
        Lag r;
        const size_t W = live.size();
        if (W < 200 || file.size() < W) return r;
        double lm = 0; for (float v : live) lm += v; lm /= (double) W;
        double lv = 0; for (float v : live) lv += (v - lm) * (v - lm);
        if (lv < 1e-6) return r;
        // running sums of the file for the mean / variance of each window
        std::vector<double> c1 (file.size() + 1, 0.0), c2 (file.size() + 1, 0.0);
        for (size_t i = 0; i < file.size(); ++i) { c1[i + 1] = c1[i] + file[i]; c2[i + 1] = c2[i] + (double) file[i] * file[i]; }
        double best = -2.0, second = -2.0; int bestK = -1;
        for (size_t k = 0; k + W <= file.size(); ++k)
        {
            const double fm = (c1[k + W] - c1[k]) / (double) W, fv = (c2[k + W] - c2[k]) - (double) W * fm * fm;
            if (fv < 1e-6) continue;
            double dot = 0; for (size_t i = 0; i < W; ++i) dot += (file[k + i] - fm) * (live[i] - lm);
            const double c = dot / std::sqrt (fv * lv);
            if (c > best) { if (bestK < 0 || std::abs ((int) k - bestK) > 50) second = best; best = c; bestK = (int) k; }
            else if (c > second && std::abs ((int) k - bestK) > 50) second = c;
        }
        r.frames = bestK; r.score = best - juce::jmax (0.0, second);   // how much better than any other spot
        if (best < 0.5) r.frames = -1;
        return r;
    }

    // A WAV's Broadcast-Wave time stamp in seconds (JUCE reads the bext chunk into metadata), or -1.
    inline double bwfSeconds (const juce::StringPairArray& meta, double sampleRate)
    {
        auto t = meta.getValue ("bwav time reference", {});            // JUCE WavAudioFormat::bwavTimeReference
        if (t.isEmpty()) t = meta.getValue ("TimeReference", {});
        if (t.isEmpty() || ! (sampleRate > 0)) return -1.0;
        const auto v = t.getLargeIntValue();
        return v > 0 ? (double) v / sampleRate : -1.0;
    }
}}}
