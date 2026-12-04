#pragma once

// The Crate - session tools (4 Dec 2026, part 2):
//   * Hum        - hum / beatbox search: tempo + onset pattern (rhythm) and a note contour (melody) from a few seconds
//                  of the input; beats get a matching fingerprint (16-step onset pattern + their lead's pitch classes);
//                  ranked by rhythm and, when the query is sung / hummed, by melody (transposition-free).
//   * RollingTake - never miss a take: always keeps the last N minutes of the vocal input (16-bit, allocation-free on
//                  the audio thread) with the song position, so a take sung while nothing recorded can be saved later.
//   * Battle     - blind beat battle: 2-8 beats in a hidden, reshuffled order per round; votes; scoreboard.
//   * CueClick   - the artist cue mix's click.
//   * Lyrics     - lyric pads laid out on the song's bars, using the sections The Crate learned from the vocal.

#include "CrateCore.h"
#include <juce_audio_formats/juce_audio_formats.h>
#include <algorithm>
#include <random>
#include <vector>

namespace SolutionDSP { namespace Crate {

    // ================================================================ hum / beatbox search
    struct Hum
    {
        static constexpr double hopSec = 0.01;
        struct Query
        {
            std::vector<float> flux;          // onset strength per 10 ms
            double bpm = 0.0;                 // tempo of the hummed / beatboxed rhythm
            std::vector<int> intervals;       // melody: semitone steps between notes (pitch classes, -6..+5)
            float voiced = 0.0f;              // share of the frames with a clear pitch (hum ~ 0.5+, beatbox ~ 0)
            int notes = 0;
            bool melodic() const { return voiced >= 0.3f && intervals.size() >= 2; }
        };
        struct Print { std::array<float, 16> pattern {}; std::vector<std::int8_t> pcs; bool ok = false; };

        // ---- onset strength: positive change of the (square-root) frame level
        static std::vector<float> onsetFlux (const float* x, int n, double fs)
        {
            const int hop = juce::jmax (1, (int) (hopSec * fs)), frames = n / hop;
            std::vector<float> lv ((size_t) juce::jmax (0, frames)), fl (lv.size(), 0.0f);
            for (int f = 0; f < frames; ++f) { double e = 0; for (int i = 0; i < hop; ++i) { const float v = x[f * hop + i]; e += v * v; } lv[(size_t) f] = (float) std::pow (e / hop, 0.25); }
            for (int f = 1; f < frames; ++f) fl[(size_t) f] = juce::jmax (0.0f, lv[(size_t) f] - lv[(size_t) f - 1]);
            return fl;
        }
        // tempo from the onset autocorrelation, 60-180 BPM (a gentle preference for 80-160)
        static double tempoOf (const std::vector<float>& fl)
        {
            const int n = (int) fl.size(); if (n < 100) return 0.0;
            double best = 0, bestBpm = 0;
            for (double bpm = 60.0; bpm <= 180.0; bpm += 0.5)
            {
                const double lag = 60.0 / bpm / hopSec; double s = 0;
                for (int m = 1; m <= 4; ++m)
                {   // the beat and its multiples, with linear interpolation between frames
                    const double L = lag * m; const int i0 = (int) L; const double fr = L - i0; double acc = 0;
                    for (int f = 0; f + i0 + 1 < n; ++f) acc += fl[(size_t) f] * (fl[(size_t) (f + i0)] * (1 - fr) + fl[(size_t) (f + i0 + 1)] * fr);
                    s += acc / (n - i0) / m;
                }
                const double w = bpm >= 80 && bpm <= 160 ? 1.0 : 0.85;
                if (s * w > best) { best = s * w; bestBpm = bpm; }
            }
            return bestBpm;
        }
        // 16 steps of a 4/4 bar, onset strength folded over every bar at `bpm` starting at `startSec`; normalised (zero mean, unit length)
        static std::array<float, 16> fold (const std::vector<float>& fl, double bpm, double startSec)
        {
            std::array<float, 16> p {};
            if (bpm <= 0) return p;
            const double stepSec = 60.0 / bpm / 4.0;
            for (size_t f = 0; f < fl.size(); ++f)
            {
                const double t = f * hopSec - startSec; if (t < -stepSec * 0.5) continue;
                const int st = ((int) std::floor (t / stepSec + 0.5) % 16 + 16) % 16;
                p[(size_t) st] += fl[f];
            }
            double mean = 0; for (auto v : p) mean += v; mean /= 16; double nn = 0;
            for (auto& v : p) { v = (float) (v - mean); nn += v * v; }
            nn = std::sqrt (nn); if (nn > 1e-12) for (auto& v : p) v = (float) (v / nn);
            return p;
        }
        // every bar on its own (normalised); a wrong tempo makes the bars disagree, so they can't all line up with one shift
        static std::vector<std::array<float, 16>> foldBars (const std::vector<float>& fl, double bpm)
        {
            std::vector<std::array<float, 16>> bars; if (bpm <= 0) return bars;
            const double stepSec = 60.0 / bpm / 4.0;
            for (size_t f = 0; f < fl.size(); ++f)
            {
                const long st = (long) std::floor (f * hopSec / stepSec + 0.5), bar = st / 16;
                if ((size_t) bar >= bars.size()) bars.resize ((size_t) bar + 1, std::array<float, 16> {});
                bars[(size_t) bar][(size_t) (st % 16)] += fl[f];
            }
            std::vector<std::array<float, 16>> out;
            for (auto& p : bars)
            {
                double mean = 0; for (auto v : p) mean += v; mean /= 16; double nn = 0;
                for (auto& v : p) { v = (float) (v - mean); nn += v * v; }
                nn = std::sqrt (nn); if (nn < 1e-9) continue;
                for (auto& v : p) v = (float) (v / nn);
                out.push_back (p);
            }
            return out;
        }
        static float barsSim (const std::vector<std::array<float, 16>>& bars, const std::array<float, 16>& b)
        {
            if (bars.empty()) return 0.0f;
            float best = -1.0f;
            for (int s = 0; s < 16; ++s)
            {
                double acc = 0; for (auto& a : bars) { float d = 0; for (int i = 0; i < 16; ++i) d += a[(size_t) i] * b[(size_t) ((i + s) % 16)]; acc += d; }
                best = juce::jmax (best, (float) (acc / bars.size()));
            }
            return best;
        }
        // best cosine over the 16 circular shifts (the hum can start anywhere in the bar)
        static float patternSim (const std::array<float, 16>& a, const std::array<float, 16>& b)
        {
            float best = -1.0f;
            for (int s = 0; s < 16; ++s) { float d = 0; for (int i = 0; i < 16; ++i) d += a[(size_t) i] * b[(size_t) ((i + s) % 16)]; best = juce::jmax (best, d); }
            return best;
        }

        // ---- pitch (YIN) on one frame; returns Hz or 0
        static double yin (const float* x, int w, double fs, double fmin = 80.0, double fmax = 1000.0)
        {
            const int tmax = juce::jmin (w / 2, (int) (fs / fmin)), tmin = juce::jmax (2, (int) (fs / fmax));
            std::vector<double> d ((size_t) tmax + 1, 0.0);
            for (int t = 1; t <= tmax; ++t) { double s = 0; for (int i = 0; i < w - tmax; ++i) { const double v = x[i] - x[i + t]; s += v * v; } d[(size_t) t] = s; }
            double run = 0; std::vector<double> dn ((size_t) tmax + 1, 1.0);
            for (int t = 1; t <= tmax; ++t) { run += d[(size_t) t]; dn[(size_t) t] = run > 0 ? d[(size_t) t] * t / run : 1.0; }
            for (int t = tmin; t < tmax; ++t)
                if (dn[(size_t) t] < 0.15)
                {
                    while (t + 1 < tmax && dn[(size_t) t + 1] < dn[(size_t) t]) ++t;
                    const double a = dn[(size_t) t - 1], b = dn[(size_t) t], c = dn[(size_t) t + 1], den = a - 2 * b + c;
                    const double tt = t + (std::abs (den) > 1e-12 ? 0.5 * (a - c) / den : 0.0);
                    return fs / tt;
                }
            return 0.0;
        }
        static int pcInterval (int from, int to) { int d = ((to - from) % 12 + 12) % 12; return d > 5 ? d - 12 : d; }

        static Query analyse (const float* x, int n, double fs)
        {
            Query q; q.flux = onsetFlux (x, n, fs); q.bpm = tempoOf (q.flux);
            // pitch track: 40 ms windows every 10 ms, only where there is level
            const int hop = (int) (hopSec * fs), w = (int) (0.04 * fs);
            double peak = 0; for (int i = 0; i < n; ++i) peak = juce::jmax (peak, (double) std::abs (x[i]));
            std::vector<double> midi; int voiced = 0, frames = 0;
            for (int s = 0; s + w < n; s += hop)
            {
                double e = 0; for (int i = 0; i < w; ++i) e += x[s + i] * x[s + i];
                const double rms = std::sqrt (e / w); ++frames;
                const double hz = rms > peak * 0.05 && rms > 1e-4 ? yin (x + s, w, fs) : 0.0;
                if (hz > 0) ++voiced;
                midi.push_back (hz > 0 ? 69.0 + 12.0 * std::log2 (hz / 440.0) : -1.0);
            }
            q.voiced = frames > 0 ? (float) voiced / (float) frames : 0.0f;
            // notes: runs of voiced frames that stay within ~0.8 semitone; at least 60 ms
            std::vector<double> notes; std::vector<double> run;
            auto close = [&] { if (run.size() >= 6) { auto r = run; std::nth_element (r.begin(), r.begin() + (long) r.size() / 2, r.end()); notes.push_back (r[r.size() / 2]); } run.clear(); };
            int gap = 0;
            for (double m : midi)
            {
                if (m < 0) { if (++gap >= 3) close(); continue; }
                gap = 0;
                if (! run.empty()) { auto r = run; std::nth_element (r.begin(), r.begin() + (long) r.size() / 2, r.end()); if (std::abs (m - r[r.size() / 2]) > 0.8) close(); }
                run.push_back (m);
            }
            close();
            q.notes = (int) notes.size();
            std::vector<int> pcs; for (double m : notes) { const int pc = ((int) std::lround (m) % 12 + 12) % 12; if (pcs.empty() || pcs.back() != pc) pcs.push_back (pc); }
            for (size_t i = 1; i < pcs.size(); ++i) q.intervals.push_back (pcInterval (pcs[i - 1], pcs[i]));
            return q;
        }

        // ---- a beat's fingerprint: onset pattern on its own grid + the lead's pitch class per 8th note (repeats merged)
        static Print fingerprint (const juce::AudioBuffer<float>& audio, double fs, double bpm, double downbeatSec)
        {
            Print p; if (bpm <= 0 || audio.getNumSamples() < (int) fs) return p;
            const int ch = audio.getNumChannels();
            const int n = juce::jmin (audio.getNumSamples(), (int) (fs * juce::jmin (90.0, 32 * 4 * 60.0 / bpm + downbeatSec)));
            std::vector<float> mono ((size_t) n);
            for (int i = 0; i < n; ++i) { float s = 0; for (int c = 0; c < ch; ++c) s += audio.getSample (c, i); mono[(size_t) i] = s / (float) ch; }
            p.pattern = fold (onsetFlux (mono.data(), n, fs), bpm, downbeatSec);
            // melody: salience (f, 2f, 3f) of MIDI 50-90 per 8th note
            const int order = 12, N = 1 << order; juce::dsp::FFT fft (order);
            std::vector<float> buf ((size_t) N * 2), win ((size_t) N);
            for (int i = 0; i < N; ++i) win[(size_t) i] = 0.5f - 0.5f * std::cos (juce::MathConstants<float>::twoPi * i / (N - 1));
            const double eighth = 30.0 / bpm;
            for (double t = downbeatSec; (t + eighth) * fs < n && p.pcs.size() < 64; t += eighth)
            {
                const int c0 = (int) ((t + eighth * 0.5) * fs) - N / 2;
                std::fill (buf.begin(), buf.end(), 0.0f);
                for (int i = 0; i < N; ++i) { const int k = c0 + i; buf[(size_t) i] = k >= 0 && k < n ? mono[(size_t) k] * win[(size_t) i] : 0.0f; }
                fft.performFrequencyOnlyForwardTransform (buf.data());
                auto mag = [&] (double hz) { const double b = hz * N / fs; const int i = (int) std::lround (b); return i > 0 && i < N / 2 ? (double) juce::jmax (buf[(size_t) i - 1], buf[(size_t) i], buf[(size_t) i + 1]) : 0.0; };
                double best = 0, total = 0; int bestM = -1;
                for (int m = 50; m <= 90; ++m)
                {
                    const double f = 440.0 * std::pow (2.0, (m - 69) / 12.0);
                    const double s = mag (f) + 0.5 * mag (2 * f) + 0.33 * mag (3 * f);
                    total += s; if (s > best) { best = s; bestM = m; }
                }
                if (bestM < 0 || best < total / 41.0 * 3.0) continue;          // nothing stands out
                const auto pc = (std::int8_t) (bestM % 12);
                if (p.pcs.empty() || p.pcs.back() != pc) p.pcs.push_back (pc);
            }
            p.ok = true;
            return p;
        }

        // local alignment of the hummed intervals against the beat's (both transposition-free): 0..1
        static float melodySim (const std::vector<int>& q, const std::vector<std::int8_t>& pcs)
        {
            if (q.empty() || pcs.size() < 2) return 0.0f;
            std::vector<int> b; for (size_t i = 1; i < pcs.size(); ++i) b.push_back (pcInterval (pcs[i - 1], pcs[i]));
            const size_t Q = q.size(), B = b.size();
            std::vector<double> prev (B + 1, 0.0), cur (B + 1, 0.0); double best = 0;
            for (size_t i = 1; i <= Q; ++i)
            {
                cur[0] = 0;
                for (size_t j = 1; j <= B; ++j)
                {
                    const int d = std::abs (q[i - 1] - b[j - 1]);
                    const double m = d == 0 ? 2.0 : d == 1 ? 0.5 : -1.0;
                    cur[j] = juce::jmax (0.0, prev[j - 1] + m, prev[j] - 1.0, cur[j - 1] - 1.0);
                    best = juce::jmax (best, cur[j]);
                }
                std::swap (prev, cur);
            }
            return (float) juce::jlimit (0.0, 1.0, best / (2.0 * Q));
        }

        struct Score { float total = 0, rhythm = 0, melody = 0, tempo = 0; };
        static Score score (const Query& q, const Print& p, double beatBpm)
        {
            Score s; if (! p.ok || beatBpm <= 0 || q.bpm <= 0) return s;
            // tempo: the hum's beat may be counted as the beat's half / double / 2:3 (a syncopated kick reads as 60 at 90)
            double bd = 1e9;
            for (double m : { 0.5, 2.0 / 3.0, 0.75, 1.0, 4.0 / 3.0, 1.5, 2.0 }) bd = juce::jmin (bd, std::abs (std::log (q.bpm * m / beatBpm)) + (m == 1.0 ? 0.0 : 0.02));
            s.tempo = (float) std::exp (-bd / 0.06);
            // rhythm: the hum folded on the beat's own bar (people hum a little off tempo: try +-6 %)
            float pat = -1.0f;
            for (double d = -0.06; d <= 0.0601; d += 0.015) pat = juce::jmax (pat, barsSim (foldBars (q.flux, beatBpm * (1.0 + d)), p.pattern));
            pat = juce::jlimit (0.0f, 1.0f, pat);
            s.rhythm = 0.3f * s.tempo + 0.7f * pat;
            if (q.melodic()) { s.melody = melodySim (q.intervals, p.pcs); s.total = 0.4f * s.rhythm + 0.6f * s.melody; }
            else s.total = s.rhythm;
            return s;
        }
        // fingerprint <-> text for the library index: "p:16 numbers|m:pitch classes as hex digits"
        static juce::String toString (const Print& p)
        {
            if (! p.ok) return {};
            juce::String s; for (auto v : p.pattern) s << juce::String (v, 3) << ",";
            s << "|"; for (auto c : p.pcs) s << juce::String::toHexString ((int) c);
            return s;
        }
        static Print fromString (const juce::String& t)
        {
            Print p; if (! t.contains ("|")) return p;
            auto nums = juce::StringArray::fromTokens (t.upToFirstOccurrenceOf ("|", false, false), ",", ""); nums.removeEmptyStrings();
            if (nums.size() != 16) return p;
            for (int i = 0; i < 16; ++i) p.pattern[(size_t) i] = nums[i].getFloatValue();
            for (auto c : t.fromFirstOccurrenceOf ("|", false, false)) { const int v = juce::CharacterFunctions::getHexDigitValue (c); if (v >= 0 && v < 12) p.pcs.push_back ((std::int8_t) v); }
            p.ok = true; return p;
        }
    };

    // ================================================================ never miss a take
    class RollingTake
    {
    public:
        struct Mark { juce::int64 at = -1; double ppq = 0, bpm = 120, bpb = 4; bool playing = false; };
        // message thread (allocates): minutes 0 = off
        void prepare (double minutes, double sampleRate, int maxBlock)
        {
            sr = sampleRate;
            const size_t len = minutes > 0 ? (size_t) (minutes * 60.0 * sr) : 0;
            data.assign (len * 2, 0); marks.assign (len > 0 ? (size_t) (len / (size_t) juce::jmax (16, maxBlock / 4) + 64) : 0, Mark {});
            cap = len; write.store (0); markWrite.store (0);
        }
        bool active() const { return cap > 0; }
        double seconds() const { return cap / juce::jmax (1.0, sr); }
        double sampleRate() const { return sr; }
        // audio thread, no allocation
        void push (const float* l, const float* r, int n, double ppq, double bpm, double bpb, bool playing)
        {
            if (cap == 0 || n <= 0) return;
            const juce::int64 w = write.load (std::memory_order_relaxed);
            if (! marks.empty())
            {
                const juce::int64 mw = markWrite.load (std::memory_order_relaxed);
                marks[(size_t) (mw % (juce::int64) marks.size())] = { w, ppq, bpm, bpb, playing };
                markWrite.store (mw + 1, std::memory_order_release);
            }
            for (int i = 0; i < n; ++i)
            {
                const size_t k = (size_t) ((w + i) % (juce::int64) cap) * 2;
                data[k] = (std::int16_t) juce::jlimit (-32767.0f, 32767.0f, l[i] * 32767.0f);
                data[k + 1] = (std::int16_t) juce::jlimit (-32767.0f, 32767.0f, r[i] * 32767.0f);
            }
            write.store (w + n, std::memory_order_release);
        }
        juce::int64 written() const { return write.load (std::memory_order_acquire); }
        juce::int64 oldest() const { const auto w = written(); return juce::jmax ((juce::int64) 0, w - (juce::int64) cap + (juce::int64) (sr * 0.5)); }   // half a second of margin from the writer
        // message thread: samples [a, b) as float stereo
        juce::AudioBuffer<float> read (juce::int64 a, juce::int64 b) const
        {
            a = juce::jmax (a, oldest()); b = juce::jmin (b, written());
            juce::AudioBuffer<float> out (2, (int) juce::jmax ((juce::int64) 1, b - a)); out.clear();
            for (juce::int64 i = a; i < b; ++i)
            {
                const size_t k = (size_t) (i % (juce::int64) cap) * 2;
                out.setSample (0, (int) (i - a), data[k] / 32767.0f); out.setSample (1, (int) (i - a), data[k + 1] / 32767.0f);
            }
            return out;
        }
        // where the song was at sample `at` (the newest block mark at or before it)
        Mark markAt (juce::int64 at) const
        {
            Mark best; const juce::int64 mw = markWrite.load (std::memory_order_acquire), mn = (juce::int64) marks.size();
            for (juce::int64 m = mw - 1; m >= juce::jmax ((juce::int64) 0, mw - mn); --m)
            {
                const auto& k = marks[(size_t) (m % mn)];
                if (k.at <= at) { best = k; if (k.playing && k.bpm > 0) best.ppq = k.ppq + (at - k.at) / sr * k.bpm / 60.0; break; }
            }
            return best;
        }
        // The last take: the newest stretch with singing in it (50 ms windows above -45 dBFS), back to a 4 s pause,
        // with 0.5 s before and after. Returns false if nothing was sung in the buffer.
        bool lastTake (juce::int64& a, juce::int64& b, double pauseSec = 4.0) const
        {
            const juce::int64 w = written(), lo = oldest(); const int win = juce::jmax (1, (int) (0.05 * sr));
            if (w - lo < win) return false;
            auto loud = [&] (juce::int64 s) { double e = 0; for (int i = 0; i < win; ++i) { const size_t k = (size_t) ((s + i) % (juce::int64) cap) * 2; const double v = (data[k] + data[k + 1]) / 65534.0; e += v * v; } return std::sqrt (e / win) > 0.0056; };
            juce::int64 end = -1;
            for (juce::int64 s = w - win; s >= lo; s -= win) if (loud (s)) { end = s + win; break; }
            if (end < 0) return false;
            juce::int64 start = end - win, quiet = 0;
            for (juce::int64 s = end - win; s >= lo; s -= win)
            {
                if (loud (s)) { start = s; quiet = 0; }
                else if ((quiet += win) > (juce::int64) (pauseSec * sr)) break;
            }
            a = juce::jmax (lo, start - (juce::int64) (0.5 * sr)); b = juce::jmin (w, end + (juce::int64) (0.5 * sr));
            return true;
        }
        static juce::String fileName (const juce::String& beat, const Mark& m, juce::Time when)
        {
            juce::String bar = m.playing ? "bar " + juce::String ((int) std::floor (m.ppq / juce::jmax (1.0, m.bpb) + 1e-6) + 1) : juce::String ("no bar (DAW stopped)");
            return juce::File::createLegalFileName ((beat.isNotEmpty() ? beat : juce::String ("no beat")) + " - " + bar + " - " + when.formatted ("%Y-%m-%d %H-%M-%S") + ".wav");
        }
    private:
        double sr = 48000.0; size_t cap = 0;
        std::vector<std::int16_t> data; std::vector<Mark> marks;
        std::atomic<juce::int64> write { 0 }, markWrite { 0 };
    };

    // ================================================================ blind beat battle
    struct Battle
    {
        juce::StringArray paths, names;
        std::vector<int> order;          // letter (0 = A) -> contender
        std::vector<int> votes;          // per contender
        int round = 0, rounds = 3, barsEach = 8; bool finished = false;
        std::vector<std::vector<int>> history;   // the hidden order of every round (revealed at the end)
        std::mt19937 rng { 1 };

        juce::String start (const juce::StringArray& p, const juce::StringArray& n, int numRounds, unsigned seed)
        {
            if (p.size() < 2 || p.size() > 8) return "Pick 2 to 8 beats for a battle";
            paths = p; names = n; while (names.size() < paths.size()) names.add (juce::File (paths[names.size()]).getFileNameWithoutExtension());
            votes.assign ((size_t) p.size(), 0); round = 0; rounds = juce::jlimit (1, 10, numRounds); finished = false; history.clear();
            rng.seed (seed); shuffle();
            return {};
        }
        bool active() const { return ! paths.isEmpty() && ! finished; }
        int size() const { return paths.size(); }
        static juce::String letter (int i) { return juce::String::charToString ((juce::juce_wchar) ('A' + i)); }
        juce::String pathOf (int letterIdx) const { return letterIdx >= 0 && letterIdx < (int) order.size() ? paths[order[(size_t) letterIdx]] : juce::String(); }
        int letterOf (const juce::String& path) const
        {
            for (int l = 0; l < (int) order.size(); ++l) if (paths[order[(size_t) l]] == path) return l;
            return -1;
        }
        // what a beat may be called anywhere (screens, phone page, file names) while the battle runs: its letter, never its name
        juce::String hiddenName (const juce::String& path) const { const int l = letterOf (path); return l >= 0 ? "Beat " + letter (l) : juce::String ("Blind battle"); }
        // a vote for the beat behind `letterIdx`: next round (new hidden order) or the end
        bool vote (int letterIdx)
        {
            if (! active() || letterIdx < 0 || letterIdx >= (int) order.size()) return false;
            votes[(size_t) order[(size_t) letterIdx]]++;
            if (++round >= rounds) finished = true; else shuffle();
            return true;
        }
        struct Row { juce::String name, path; int votes; };
        std::vector<Row> scoreboard() const
        {
            std::vector<Row> r; for (int i = 0; i < paths.size(); ++i) r.push_back ({ names[i], paths[i], votes[(size_t) i] });
            std::stable_sort (r.begin(), r.end(), [] (const Row& a, const Row& b) { return a.votes > b.votes; });
            return r;
        }
        bool tie() const { auto s = scoreboard(); return s.size() > 1 && s[0].votes == s[1].votes; }
        juce::var toVar (const juce::String& song) const
        {
            auto* o = new juce::DynamicObject(); o->setProperty ("song", song); o->setProperty ("rounds", round);
            o->setProperty ("date", juce::Time::getCurrentTime().toISO8601 (true));
            juce::Array<juce::var> sb; for (auto& r : scoreboard()) { auto* x = new juce::DynamicObject(); x->setProperty ("name", r.name); x->setProperty ("path", r.path); x->setProperty ("votes", r.votes); sb.add (juce::var (x)); }
            o->setProperty ("scoreboard", sb); o->setProperty ("winner", tie() ? juce::String ("tie") : scoreboard()[0].name);
            juce::Array<juce::var> hist;
            for (auto& h : history) { juce::StringArray s; for (size_t i = 0; i < h.size(); ++i) s.add (letter ((int) i) + "=" + names[h[i]]); hist.add (s.joinIntoString (", ")); }
            o->setProperty ("hiddenOrders", hist);
            return juce::var (o);
        }
        juce::String toText (const juce::String& song) const
        {
            juce::String t; t << "Blind beat battle" << (song.isNotEmpty() ? " - " + song : juce::String()) << "\n" << juce::Time::getCurrentTime().toString (true, true) << "\n\n";
            int place = 1; for (auto& r : scoreboard()) t << place++ << ". " << r.name << " - " << r.votes << " vote" << (r.votes == 1 ? "" : "s") << "\n";
            t << "\n" << (tie() ? juce::String ("A tie at the top.") : "Winner: " + scoreboard()[0].name) << "\n\nHidden order per round:\n";
            for (size_t k = 0; k < history.size(); ++k) { t << "Round " << (int) k + 1 << ": "; for (size_t i = 0; i < history[k].size(); ++i) t << (i ? ", " : "") << letter ((int) i) << " = " << names[history[k][i]]; t << "\n"; }
            return t;
        }
    private:
        void shuffle()
        {
            order.resize ((size_t) paths.size()); for (size_t i = 0; i < order.size(); ++i) order[i] = (int) i;
            std::shuffle (order.begin(), order.end(), rng);
            history.push_back (order);
        }
    };

    // ================================================================ artist cue mix: the click
    inline float cueClick (double ppq, double bpm, double beatsPerBar)
    {
        if (bpm <= 0 || ppq < 0) return 0.0f;
        const double beat = std::floor (ppq), t = (ppq - beat) * 60.0 / bpm;
        if (t > 0.03) return 0.0f;
        const double bpb = juce::jmax (1.0, std::round (beatsPerBar));
        const bool down = std::abs (std::fmod (beat, bpb)) < 0.5;
        return (float) (0.5 * std::exp (-t * 120.0) * std::sin (juce::MathConstants<double>::twoPi * (down ? 1500.0 : 1000.0) * t));
    }

    // ================================================================ lyrics
    struct Lyrics
    {
        struct Section { int startBar = 0, bars = 0; bool hook = false; juce::String label; };   // song bars from 0
        struct Line { juce::String text, section; int bar = 0; bool marker = false; };
        // the song's sections from what The Crate learned: an intro before the vocal, then runs of verse / hook phrases
        static std::vector<Section> sections (int firstBar, const std::vector<std::uint8_t>& phrases)
        {
            std::vector<Section> s; if (firstBar < 0 || phrases.empty()) return s;
            if (firstBar > 0) s.push_back ({ 0, firstBar, false, "Intro" });
            int verses = 0, hooks = 0;
            for (size_t p = 0; p < phrases.size(); )
            {
                const bool h = phrases[p] != 0; size_t q = p; while (q < phrases.size() && (phrases[q] != 0) == h) ++q;
                s.push_back ({ firstBar + (int) p * 4, (int) (q - p) * 4, h, h ? "Hook " + juce::String (++hooks) : "Verse " + juce::String (++verses) });
                p = q;
            }
            return s;
        }
        static bool isHookName (const juce::String& n) { const auto l = n.toLowerCase(); return l.contains ("hook") || l.contains ("chorus") || l.contains ("refrain"); }
        static bool isIntroName (const juce::String& n) { const auto l = n.toLowerCase(); return l.contains ("intro"); }
        // Lays the text out on bars. "[Verse]" / "[Hook]" / "[Chorus]" / "[Intro]" ... headings take the next learned
        // section of that kind (the n-th hook heading = the n-th learned hook); the lines under a heading share its bars.
        // "@17 line" pins a line to bar 17. Without learned sections every line gets `barsPerLine` bars from bar 1.
        static std::vector<Line> layout (const juce::String& text, const std::vector<Section>& secs, int barsPerLine = 2)
        {
            struct Block { juce::String name; std::vector<std::pair<juce::String, int>> lines; };   // pinned bar (-1 = none)
            std::vector<Block> blocks (1);
            for (auto raw : juce::StringArray::fromLines (text))
            {
                auto t = raw.trim(); if (t.isEmpty()) continue;
                if (t.startsWith ("[") && t.endsWith ("]")) { blocks.push_back ({ t.substring (1, t.length() - 1).trim(), {} }); continue; }
                int pin = -1;
                if (t.startsWith ("@")) { const auto num = t.substring (1).initialSectionContainingOnly ("0123456789"); if (num.isNotEmpty()) { pin = num.getIntValue() - 1; t = t.substring (1 + num.length()).trim(); } }
                blocks.back().lines.push_back ({ t, pin });
            }
            std::vector<Line> out; int hookUsed = 0, verseUsed = 0, cursor = 0;
            auto nextOf = [&] (bool hook, bool intro) -> const Section*
            {
                if (intro) { for (auto& s : secs) if (s.label == "Intro") return &s; return nullptr; }
                int seen = 0;
                for (auto& s : secs) if (s.label != "Intro" && s.hook == hook) { if (seen++ == (hook ? hookUsed : verseUsed)) { (hook ? hookUsed : verseUsed)++; return &s; } }
                return nullptr;
            };
            for (auto& b : blocks)
            {
                if (b.name.isEmpty() && b.lines.empty()) continue;
                const Section* sec = b.name.isNotEmpty() && ! secs.empty() ? nextOf (isHookName (b.name), isIntroName (b.name)) : nullptr;
                const int start = sec != nullptr ? sec->startBar : cursor;
                const int len = sec != nullptr ? sec->bars : (int) b.lines.size() * barsPerLine;
                if (b.name.isNotEmpty()) out.push_back ({ b.name, b.name, start, true });
                const int nl = (int) b.lines.size();
                for (int i = 0; i < nl; ++i)
                {
                    const int bar = b.lines[(size_t) i].second >= 0 ? b.lines[(size_t) i].second : start + (nl > 0 ? len * i / nl : 0);
                    out.push_back ({ b.lines[(size_t) i].first, b.name, bar, false });
                }
                cursor = juce::jmax (cursor, start + juce::jmax (len, nl > 0 ? 1 : 0));
            }
            return out;
        }
        // the line being sung at `bar` (index into layout, -1 = before the first)
        static int lineAt (const std::vector<Line>& lines, double bar)
        {
            int cur = -1;
            for (int i = 0; i < (int) lines.size(); ++i) if (! lines[(size_t) i].marker && lines[(size_t) i].bar <= bar + 1e-6) cur = i;
            return cur;
        }
    };
}}
