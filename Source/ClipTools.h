#pragma once
// Video tools for The Crate's promo clips (4 Dec 2026): what the picture is cut and timed to, worked out from the clip's own
// sound (and the beat grid), so the edit is real and the same every time.
//  - hitPoints: the strongest hits (transients) - the picture punches on them
//  - drops: bars where the beat comes back in hard (after a quieter stretch) - the edit cuts and flashes there
//  - cuts: a cut list on the beat grid (every N beats), with every drop added as a cut
//  - envelope: level per video frame (for one stem at a time: the stems drive the visuals)
//  - syncSheet: the sheet for a sync pitch pack (title, tempo, key, length, stems, hit points, drops, edits)
// Pure functions, no allocation worries (message / worker threads), tested in SuiteTests.

#include <juce_audio_basics/juce_audio_basics.h>
#include <vector>
#include <algorithm>
#include <cmath>

namespace SolutionDSP::ClipTools
{
    // RMS per frame (fps frames a second), as linear level
    inline std::vector<float> envelope (const juce::AudioBuffer<float>& b, double sr, double fps)
    {
        const int hop = juce::jmax (1, (int) std::lround (sr / fps)), n = b.getNumSamples(), nc = juce::jmax (1, b.getNumChannels());
        std::vector<float> e;
        for (int s = 0; s < n; s += hop)
        {
            const int m = juce::jmin (hop, n - s); double acc = 0;
            for (int c = 0; c < b.getNumChannels(); ++c) { const float* x = b.getReadPointer (c, s); for (int i = 0; i < m; ++i) acc += (double) x[i] * x[i]; }
            e.push_back ((float) std::sqrt (acc / ((double) m * nc)));
        }
        return e;
    }

    // Onset strength every 10 ms: how much the level rises (linear RMS, half-wave rectified) - loud hits count more than quiet ones
    inline std::vector<float> onsetStrength (const juce::AudioBuffer<float>& b, double sr)
    {
        const auto e = envelope (b, sr, 100.0);
        std::vector<float> o (e.size(), 0.0f);
        for (size_t i = 1; i < e.size(); ++i) o[i] = juce::jmax (0.0f, e[i] - e[i - 1]);
        return o;
    }

    // The strongest hits: local peaks of the onset strength at least minRel of the strongest, at least minGap apart, the `maxHits`
    // strongest, in time order (seconds)
    inline std::vector<double> hitPoints (const juce::AudioBuffer<float>& b, double sr, int maxHits = 24, double minGapSec = 0.25, float minRel = 0.25f)
    {
        const auto o = onsetStrength (b, sr);
        const float top = o.empty() ? 0.0f : *std::max_element (o.begin(), o.end());
        std::vector<std::pair<float, int>> peaks;
        if (top <= 1.0e-5f) return {};
        for (int i = 1; i + 1 < (int) o.size(); ++i)
            if (o[(size_t) i] >= minRel * top && o[(size_t) i] >= o[(size_t) i - 1] && o[(size_t) i] > o[(size_t) i + 1]) peaks.push_back ({ o[(size_t) i], i });
        std::sort (peaks.begin(), peaks.end(), [] (auto& a, auto& c) { return a.first > c.first || (a.first == c.first && a.second < c.second); });
        std::vector<double> t;
        for (auto& [v, i] : peaks)
        {
            const double s = (i - 1) * 0.01;         // the rise happens in the frame before
            if (std::any_of (t.begin(), t.end(), [&] (double q) { return std::abs (q - s) < minGapSec; })) continue;
            t.push_back (s); if ((int) t.size() >= maxHits) break;
        }
        std::sort (t.begin(), t.end());
        return t;
    }

    // Drops: the downbeat of a bar whose level is at least riseDb over the two bars before it, and within 3 dB of the loudest bar.
    // firstDownbeatSec = where bar 1 starts in this audio; bars of beatsPerBar beats at bpm.
    inline std::vector<double> drops (const juce::AudioBuffer<float>& b, double sr, double bpm, double firstDownbeatSec, double beatsPerBar = 4.0, float riseDb = 6.0f)
    {
        std::vector<double> out;
        if (bpm <= 1.0) return out;
        const double barSec = beatsPerBar * 60.0 / bpm; const int n = b.getNumSamples();
        std::vector<float> db; std::vector<double> at;
        for (double t = std::fmod (firstDownbeatSec, barSec); t + barSec <= n / sr + 1e-9; t += barSec)
        {
            if (t < 0) continue;
            const int a = (int) (t * sr), m = juce::jmin (n - a, (int) (barSec * sr)); double acc = 0;
            for (int c = 0; c < b.getNumChannels(); ++c) { const float* x = b.getReadPointer (c, a); for (int i = 0; i < m; ++i) acc += (double) x[i] * x[i]; }
            db.push_back ((float) (10.0 * std::log10 (acc / juce::jmax (1, m * b.getNumChannels()) + 1e-12))); at.push_back (t);
        }
        if (db.size() < 3) return out;
        const float loud = *std::max_element (db.begin(), db.end());
        for (size_t i = 2; i < db.size(); ++i)
        {
            const float before = 10.0f * std::log10 (0.5f * (std::pow (10.0f, db[i - 1] / 10.0f) + std::pow (10.0f, db[i - 2] / 10.0f)));
            if (db[i] - before >= riseDb && db[i] >= loud - 3.0f) out.push_back (at[i]);
        }
        return out;
    }

    // The cut list: every `beatsPerCut` beats from the first beat in the clip, plus every drop (a cut closer than a quarter beat
    // to a drop moves onto the drop). Seconds, in order, from 0 (the clip's start) to lengthSec.
    inline std::vector<double> cuts (double lengthSec, double bpm, double firstBeatSec, double beatsPerCut, const std::vector<double>& dropTimes)
    {
        std::vector<double> c { 0.0 };
        if (bpm <= 1.0 || beatsPerCut <= 0.0) return c;
        const double step = beatsPerCut * 60.0 / bpm, q = 0.25 * 60.0 / bpm;
        for (double t = firstBeatSec; t < lengthSec - 1e-6; t += step) if (t > 1e-6) c.push_back (t);
        for (double d : dropTimes)
        {
            if (d <= 1e-6 || d >= lengthSec) continue;
            auto it = std::min_element (c.begin(), c.end(), [d] (double a, double b2) { return std::abs (a - d) < std::abs (b2 - d); });
            if (std::abs (*it - d) < q && *it > 1e-6) *it = d; else c.push_back (d);
        }
        std::sort (c.begin(), c.end()); c.erase (std::unique (c.begin(), c.end(), [] (double a, double b2) { return std::abs (a - b2) < 1e-6; }), c.end());
        return c;
    }

    inline juce::String timecode (double s)
    {
        const int ms = (int) std::lround (s * 1000.0);
        return juce::String (ms / 60000) + ":" + juce::String ((ms / 1000) % 60).paddedLeft ('0', 2) + "." + juce::String (ms % 1000).paddedLeft ('0', 3);
    }
}
