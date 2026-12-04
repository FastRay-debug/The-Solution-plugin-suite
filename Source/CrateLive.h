#pragma once

// The Crate - live tools (4 Dec 2026):
//   * SongLoop     - hook check, A/B lock on a spot and practice mode: The Crate's own clock loops a bar range
//                    (sample-accurate wrap inside CrateCore), with an optional count-in (clicks, beat silent) and a take counter.
//   * hookRange    - the bars of the song's hook, from what The Crate learned from the vocal.
//   * stretch      - offline time-stretch without a pitch change (Signalsmith "exact"), for half-time flips and for fitting
//                    a full song's vocal to the session tempo.
//   * Flip         - a flipped version of a beat as new audio: chop (bars re-sequenced + a stutter), reverse fills, half-time.
//   * TagFinder    - finds a producer tag: short vocal drops (from the vocal stem) near the start and / or repeated at intervals.
//   * renderBeat   - the beat as you hear it (tempo, key, nudge, stems, arrangement) for N bars, for Send to DAW.
// Everything here runs off the audio thread except SongLoop / TagMute::gainAt (no allocation).

#include "CrateCore.h"
#include <juce_audio_formats/juce_audio_formats.h>
#include <algorithm>
#include <vector>

namespace SolutionDSP { namespace Crate {

    // ---------------------------------------------------------------- hook range
    // hookBar: the song bar the hook starts on; firstBar: the first bar the vocal was heard (phrases count from there).
    // The hook is 4 bars, longer when the next 4-bar phrases are hooks too (up to 16).
    inline bool hookRange (int hookBar, int firstBar, const std::vector<std::uint8_t>& phrases, int& startBar, int& bars)
    {
        if (hookBar < 0) return false;
        startBar = hookBar; bars = 4;
        while (bars < 16)
        {
            const int p = (hookBar + bars - firstBar) / 4;
            if (p < 0 || p >= (int) phrases.size() || phrases[(size_t) p] == 0) break;
            bars += 4;
        }
        return true;
    }

    // ---------------------------------------------------------------- offline stretch
    // Returns `in` stretched to `factor` times its length (2 = half speed), same pitch.
    inline juce::AudioBuffer<float> stretch (const juce::AudioBuffer<float>& in, double fs, double factor)
    {
        const int ch = juce::jlimit (1, 2, in.getNumChannels()), nIn = in.getNumSamples();
        const int nOut = (int) std::llround (nIn * juce::jlimit (0.25, 4.0, factor));
        juce::AudioBuffer<float> out (ch, juce::jmax (1, nOut)); out.clear();
        if (nIn <= 0) return out;
        signalsmith::stretch::SignalsmithStretch<float> st (0x5020);
        st.presetDefault (ch, (float) fs);
        std::vector<const float*> ip ((size_t) ch); std::vector<float*> op ((size_t) ch);
        for (int c = 0; c < ch; ++c) { ip[(size_t) c] = in.getReadPointer (c); op[(size_t) c] = out.getWritePointer (c); }
        if (! st.exact (ip.data(), nIn, op.data(), nOut))
        {   // too short for the stretcher: plain resample (changes the pitch, but only for tiny clips)
            for (int c = 0; c < ch; ++c)
                for (int i = 0; i < nOut; ++i) { const double x = i / factor; const int k = (int) x; const float f = (float) (x - k);
                    out.setSample (c, i, k + 1 < nIn ? in.getSample (c, k) * (1 - f) + in.getSample (c, k + 1) * f : 0.0f); }
        }
        return out;
    }

    // ---------------------------------------------------------------- flips
    struct Flip
    {
        enum Kind { chop = 0, reverse = 1, halfTime = 2, numKinds = 3 };
        static juce::String kindName (int k) { return k == chop ? "Chop" : k == reverse ? "Reverse" : "Half-time"; }
        static juce::String describe (int k)
        {
            return k == chop ? "chopped to bars and re-sequenced (1-3-2-4 in every 4 bars, stutter on the last beat)"
                 : k == reverse ? "reverse fill: the 4th bar of every 4 played backwards"
                 : "half-time: twice as long at half the tempo, same key";
        }
        // Makes the flip. Needs the beat's tempo and downbeat (analysed). Empty buffer + error when it can't.
        static juce::AudioBuffer<float> make (const Beat& b, int kind, juce::String& error)
        {
            const double fs = b.sampleRate, bpm = b.a.bpm;
            const int ch = juce::jlimit (1, 2, b.audio.getNumChannels()), n = b.audio.getNumSamples();
            if (bpm <= 0 || n <= 0) { error = "This beat has no tempo yet - wait for it to be analysed"; return {}; }
            if (kind == halfTime) return stretch (b.audio, fs, 2.0);
            const double barSec = 4.0 * 60.0 / bpm, start = juce::jmax (0.0, b.a.downbeatSec);
            const int bars = (int) std::floor ((n / fs - start) / barSec);
            if (bars < 4) { error = "The beat is too short to flip (it needs at least 4 bars)"; return {}; }
            auto barAt = [&] (int i) { return (juce::int64) std::llround ((start + i * barSec) * fs); };
            juce::AudioBuffer<float> out (ch, n); out.makeCopyOf (b.audio, true);
            const int fade = juce::jmax (8, (int) (0.004 * fs));        // 4 ms splices: no clicks
            // copy source [s0, s1) to out at o0 (with a short fade in and out of the piece)
            auto place = [&] (juce::int64 s0, juce::int64 len, juce::int64 o0, bool rev)
            {
                for (int c = 0; c < ch; ++c)
                {
                    const float* src = b.audio.getReadPointer (juce::jmin (c, b.audio.getNumChannels() - 1)); float* dst = out.getWritePointer (c);
                    for (juce::int64 i = 0; i < len; ++i)
                    {
                        const juce::int64 si = rev ? s0 + len - 1 - i : s0 + i, oi = o0 + i;
                        if (oi < 0 || oi >= n) continue;
                        float g = 1.0f;
                        if (i < fade) g = (float) i / (float) fade; else if (len - 1 - i < fade) g = (float) (len - 1 - i) / (float) fade;
                        dst[oi] = (si >= 0 && si < n ? src[si] : 0.0f) * g;
                    }
                }
            };
            for (int ph = 0; ph + 4 <= bars; ph += 4)
            {
                if (kind == chop)
                {
                    static const int order[4] = { 0, 2, 1, 3 };
                    for (int k = 0; k < 4; ++k) place (barAt (ph + order[k]), barAt (ph + order[k] + 1) - barAt (ph + order[k]), barAt (ph + k), false);
                    // the last beat of the phrase: its first 16th, four times
                    const juce::int64 beat = (juce::int64) std::llround (60.0 / bpm * fs), lastBeat = barAt (ph + 4) - beat, sixteenth = beat / 4;
                    for (int r = 0; r < 4; ++r) place (lastBeat, sixteenth, lastBeat + r * sixteenth, false);
                }
                else place (barAt (ph + 3), barAt (ph + 4) - barAt (ph + 3), barAt (ph + 3), true);
            }
            return out;
        }
    };

    // ---------------------------------------------------------------- producer tag: find (TagRegion / TagMute live in CrateCore.h)

    struct TagFinder
    {
        // voc: the vocal stem (mono), mix: the whole beat (mono), both n samples at fs.
        // A tag = a short vocal drop (0.25-4 s) that comes back sounding the same, or one lone drop in the first 10 s.
        // A file where the vocal stem is busy for more than 35% of the time is a full song: nothing is marked (why says so).
        static std::vector<TagRegion> find (const float* voc, const float* mix, juce::int64 n, double fs, juce::String* why = nullptr)
        {
            std::vector<TagRegion> out;
            const int hop = juce::jmax (1, (int) (0.01 * fs));
            const int frames = (int) (n / hop);
            if (frames < 50) { if (why) *why = "too short"; return out; }
            std::vector<float> vr ((size_t) frames), mr ((size_t) frames), zc ((size_t) frames);
            for (int f = 0; f < frames; ++f)
            {
                double ev = 0, em = 0; int z = 0;
                for (int i = 0; i < hop; ++i)
                {
                    const juce::int64 k = (juce::int64) f * hop + i; ev += voc[k] * voc[k]; em += mix[k] * mix[k];
                    if (i > 0 && (voc[k] >= 0) != (voc[k - 1] >= 0)) ++z;
                }
                vr[(size_t) f] = (float) std::sqrt (ev / hop); mr[(size_t) f] = (float) std::sqrt (em / hop); zc[(size_t) f] = (float) z / hop;
            }
            auto db = [] (float v) { return 20.0f * std::log10 (v + 1e-9f); };
            // the mix level, smoothed over 1 s, is the reference: a tag sits close to the beat's level
            std::vector<float> ref ((size_t) frames);
            { double acc = 0; const int w = 100; std::vector<double> sq ((size_t) frames); for (int f = 0; f < frames; ++f) sq[(size_t) f] = mr[(size_t) f] * mr[(size_t) f];
              for (int f = 0; f < frames; ++f) { acc += sq[(size_t) f]; if (f >= w) acc -= sq[(size_t) (f - w)]; ref[(size_t) f] = (float) std::sqrt (acc / juce::jmin (f + 1, w)); } }
            std::vector<std::uint8_t> on ((size_t) frames);
            for (int f = 0; f < frames; ++f) on[(size_t) f] = db (vr[(size_t) f]) > juce::jmax (-50.0f, db (ref[(size_t) f]) - 14.0f) ? 1 : 0;
            // close gaps under 150 ms
            for (int f = 0, last = -1000; f < frames; ++f) if (on[(size_t) f]) { if (f - last > 1 && f - last <= 15 && last >= 0) for (int g = last + 1; g < f; ++g) on[(size_t) g] = 1; last = f; }
            struct Seg { int a, b; std::array<float, 24> env; float zcr; };
            std::vector<Seg> cand; int activeFrames = 0;
            for (int f = 0; f < frames; )
            {
                if (! on[(size_t) f]) { ++f; continue; }
                int g = f; while (g < frames && on[(size_t) g]) ++g;
                const int len = g - f; activeFrames += len;
                if (len >= 25 && len <= 400)
                {
                    Seg s { f, g, {}, 0.0f }; float mx = 0; double zs = 0;
                    for (int i = 0; i < 24; ++i) { const int a = f + len * i / 24, e = juce::jmax (a + 1, f + len * (i + 1) / 24); float m = 0; for (int k = a; k < e; ++k) m = juce::jmax (m, vr[(size_t) k]); s.env[(size_t) i] = m; mx = juce::jmax (mx, m); }
                    for (auto& v : s.env) v /= juce::jmax (1e-9f, mx);
                    for (int k = f; k < g; ++k) zs += zc[(size_t) k];
                    s.zcr = (float) (zs / len);
                    cand.push_back (s);
                }
                f = g;
            }
            if (activeFrames > frames * 35 / 100) { if (why) *why = "the vocal stem is busy most of the time (a full song?) - mark the tag by hand"; return out; }
            auto similar = [] (const Seg& x, const Seg& y)
            {
                const double lx = x.b - x.a, ly = y.b - y.a;
                if (juce::jmin (lx, ly) / juce::jmax (lx, ly) < 0.75) return false;
                double ab = 0, aa = 0, bb = 0, mx = 0, my = 0;
                for (int i = 0; i < 24; ++i) { mx += x.env[(size_t) i]; my += y.env[(size_t) i]; } mx /= 24; my /= 24;
                for (int i = 0; i < 24; ++i) { const double p = x.env[(size_t) i] - mx, q = y.env[(size_t) i] - my; ab += p * q; aa += p * p; bb += q * q; }
                const double corr = aa > 1e-12 && bb > 1e-12 ? ab / std::sqrt (aa * bb) : 1.0;
                const double zr = juce::jmax (x.zcr, y.zcr) > 1e-6 ? std::abs (x.zcr - y.zcr) / juce::jmax (x.zcr, y.zcr) : 0.0;
                return corr > 0.7 && zr < 0.3;
            };
            for (size_t i = 0; i < cand.size(); ++i)
            {
                bool tag = false;
                for (size_t j = 0; j < cand.size() && ! tag; ++j) if (j != i && similar (cand[i], cand[j])) tag = true;
                if (! tag && i == 0 && cand[i].a * hop < 10.0 * fs && cand.size() <= 3) tag = true;
                if (tag) out.push_back ({ juce::jmax (0.0, cand[i].a * hop / fs - 0.06), juce::jmin ((double) n / fs, cand[i].b * hop / fs + 0.06) });
            }
            if (why) *why = out.empty() ? (cand.empty() ? "no vocal drops found in this beat" : "no repeated vocal drop found - mark the tag by hand") : juce::String();
            return out;
        }
        // From a split: the vocal stem and the file, summed to mono.
        static std::vector<TagRegion> find (const Beat& b, const StemSet& s, juce::String* why = nullptr)
        {
            const juce::int64 n = juce::jmin ((juce::int64) b.audio.getNumSamples(), s.length);
            std::vector<float> v ((size_t) n), m ((size_t) n);
            const int ch = b.audio.getNumChannels();
            for (juce::int64 k = 0; k < n; ++k)
            {
                float a = 0, x = 0;
                for (int c = 0; c < ch; ++c) { a += s.get (StemSet::vocal, c, k); x += b.audio.getSample (c, (int) k); }
                v[(size_t) k] = a / (float) ch; m[(size_t) k] = x / (float) ch;
            }
            return find (v.data(), m.data(), n, b.sampleRate, why);
        }
        // Regions <-> text "1.20-2.85;20.1-21.7" (saved in the library index)
        static juce::String toString (const std::vector<TagRegion>& r)
        {
            juce::StringArray s; for (auto& x : r) s.add (juce::String (x.startSec, 2) + "-" + juce::String (x.endSec, 2));
            return s.joinIntoString (";");
        }
        static std::vector<TagRegion> fromString (const juce::String& t)
        {
            std::vector<TagRegion> r;
            for (auto& p : juce::StringArray::fromTokens (t, ";", ""))
            {
                const auto a = p.upToFirstOccurrenceOf ("-", false, false).getDoubleValue(), b = p.fromFirstOccurrenceOf ("-", false, false).getDoubleValue();
                if (p.contains ("-") && b > a) r.push_back ({ a, b });
            }
            return r;
        }
        // Mark by hand: adds [sec, sec + len) (merging overlaps); unmark: removes any region that holds `sec`.
        static void mark (std::vector<TagRegion>& r, double sec, double len)
        {
            r.push_back ({ juce::jmax (0.0, sec), sec + len });
            std::sort (r.begin(), r.end(), [] (const TagRegion& a, const TagRegion& b) { return a.startSec < b.startSec; });
            std::vector<TagRegion> m;
            for (auto& x : r) { if (! m.empty() && x.startSec <= m.back().endSec) m.back().endSec = juce::jmax (m.back().endSec, x.endSec); else m.push_back (x); }
            r = m;
        }
        static bool unmark (std::vector<TagRegion>& r, double sec)
        {
            const auto before = r.size();
            r.erase (std::remove_if (r.begin(), r.end(), [sec] (const TagRegion& x) { return sec >= x.startSec - 0.25 && sec <= x.endSec + 0.25; }), r.end());
            return r.size() != before;
        }
    };

    // ---------------------------------------------------------------- count-in click
    // A short blip on each beat of the count-in (higher on the first beat of each bar). 0 outside the count-in.
    inline float countInClick (const SongLoop& L, double q, double bpm, double beatsPerBar)
    {
        if (! L.counting (q) || bpm <= 0) return 0.0f;
        const double rel = q - L.startPpq, beatIdx = std::floor (rel), t = (rel - beatIdx) * 60.0 / bpm;
        if (t > 0.04) return 0.0f;
        const double bpb = juce::jmax (1.0, std::round (beatsPerBar));
        const bool down = std::abs (std::fmod (beatIdx, bpb)) < 0.5;          // whole beats: 0 = the first beat of a bar
        const double f = down ? 1600.0 : 1000.0;
        return (float) (0.35 * std::exp (-t * 80.0) * std::sin (juce::MathConstants<double>::twoPi * f * t));
    }

    // ---------------------------------------------------------------- the beat as heard, for the DAW
    // `bars` bars from bar 1 (ppq 0) at `bpm`, through a fresh CrateCore with these params. Vocal-free (beat only).
    inline juce::AudioBuffer<float> renderBeat (const Beat& beat, const CrateCore::Params& pIn, double bpm, double beatsPerBar, int bars, double sr,
                                                std::atomic<float>* progress = nullptr, std::function<bool()> cancelled = {})
    {
        auto p = pIn; p.vocalGain = 0.0f;
        const double bpb = juce::jmax (1.0, beatsPerBar);
        const int block = 1024;
        const juce::int64 total = juce::jmin ((juce::int64) (sr * 600.0), (juce::int64) std::llround (bars * bpb * 60.0 / juce::jmax (1.0, bpm) * sr));
        juce::AudioBuffer<float> out (2, (int) juce::jmax ((juce::int64) 1, total)); out.clear();
        auto core = std::make_unique<CrateCore>();
        core->prepare (sr, block); core->requestBeat (&beat, true);
        {   // one bar of pre-roll (thrown away): the stretcher is already running when bar 1 starts, so its first hit is exact
            const int pre = (int) std::llround (bpb * 60.0 / juce::jmax (1.0, bpm) * sr);
            juce::AudioBuffer<float> scratch (2, block);
            for (int pos = 0; pos < pre; pos += block)
            {
                const int n = juce::jmin (block, pre - pos); scratch.clear();
                CrateCore::Transport t; t.playing = true; t.bpm = bpm; t.beatsPerBar = bpb; t.ppq = (pos - pre) / sr * bpm / 60.0;
                core->process (scratch.getWritePointer (0), scratch.getWritePointer (1), n, t, p, 0);
            }
        }
        for (juce::int64 pos = 0; pos < total; pos += block)
        {
            const int n = (int) juce::jmin ((juce::int64) block, total - pos);
            CrateCore::Transport t; t.playing = true; t.bpm = bpm; t.beatsPerBar = bpb; t.ppq = pos / sr * bpm / 60.0;
            core->process (out.getWritePointer (0, (int) pos), out.getWritePointer (1, (int) pos), n, t, p, 0);
            if (progress != nullptr) progress->store ((float) pos / (float) total);
            if (cancelled && cancelled()) break;
        }
        return out;
    }

    inline bool writeWav (const juce::File& f, const juce::AudioBuffer<float>& buf, double sr, int bits = 24)
    {
        f.getParentDirectory().createDirectory(); f.deleteFile();
        std::unique_ptr<juce::OutputStream> os (f.createOutputStream()); if (os == nullptr) return false;
        juce::WavAudioFormat wav;
        std::unique_ptr<juce::AudioFormatWriter> w (wav.createWriterFor (os.get(), sr, (unsigned int) buf.getNumChannels(), bits, {}, 0));
        if (w == nullptr) return false;
        os.release();
        return w->writeFromAudioSampleBuffer (buf, 0, buf.getNumSamples());
    }
}}
