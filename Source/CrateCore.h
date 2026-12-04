#pragma once

// The Crate: plays any beat in time and in key with the vocals, locked to the DAW's playhead.
//
//   * The beat's position comes from the host ppq every block (offline bounces render the same thing).
//   * Time-stretch + pitch-shift: Signalsmith Stretch. The whole file is in memory, so the input is fed ahead of the
//     playhead by the stretcher's own latency: the beat itself adds no latency.
//   * Switching beats: the new one starts rendering right away (silent) and takes over on the next bar line with an
//     equal-power crossfade - no click, no gap.
//   * "Move vocals" mode pitch-shifts the incoming vocal instead (formant-preserving); that path has latency, which the
//     processor reports to the DAW only while it is on, and the beat is shifted back by the same amount so both line up.
//   * Audio thread never allocates or locks: beats are handed over as raw pointers that the message thread keeps alive.

#include <juce_audio_basics/juce_audio_basics.h>
#include "CrateAnalysis.h"
#include "CrateStems.h"
#include <signalsmith-stretch/signalsmith-stretch.h>
#include <atomic>
#include <memory>
#include <vector>

namespace SolutionDSP { namespace Crate {

    // Song loops (hook check, A/B lock, practice): The Crate's own clock plays [startPpq, startPpq + lenPpq) over and over,
    // with an optional count-in before it (the beat is silent there and a click counts you in).
    struct SongLoop
    {
        double startPpq = 0.0, lenPpq = 0.0;       // lenPpq 0 = no loop
        double countInBeats = 0.0;
        bool countEveryTake = false;               // count in again before every pass
        bool active() const { return lenPpq > 0.0; }
        double begin() const { return startPpq - countInBeats; }
        bool counting (double ppq) const { return active() && countInBeats > 0.0 && ppq < startPpq; }
        // the clock after `dq` beats from `ppq`; every pass that ends adds one to `takes`
        double advance (double ppq, double dq, int& takes) const
        {
            double q = ppq + dq;
            if (! active()) return q;
            const double end = startPpq + lenPpq;
            for (int guard = 0; q >= end && guard < 64; ++guard)
            {
                ++takes;
                const double over = q - end;
                q = (countEveryTake && countInBeats > 0.0 ? begin() : startPpq) + over;
            }
            return q;
        }
    };

    // Producer-tag mute: regions of a beat (file samples) where its vocal stem is taken out, 10 ms ramps each side.
    struct TagRegion { double startSec = 0, endSec = 0; };
    struct TagMute
    {
        std::vector<std::pair<juce::int64, juce::int64>> r; juce::int64 ramp = 441;
        static std::shared_ptr<const TagMute> make (const std::vector<TagRegion>& regions, double fs)
        {
            auto t = std::make_shared<TagMute>(); t->ramp = juce::jmax ((juce::int64) 1, (juce::int64) (0.01 * fs));
            for (auto& x : regions) t->r.push_back ({ (juce::int64) (x.startSec * fs), (juce::int64) (x.endSec * fs) });
            return t;
        }
        float gainAt (juce::int64 k) const        // 1 = untouched, 0 = muted
        {
            float g = 1.0f;
            for (auto& [s, e] : r)
            {
                if (k < s - ramp || k > e + ramp) continue;
                if (k >= s && k <= e) return 0.0f;
                g = juce::jmin (g, k < s ? (float) (s - k) / (float) ramp : (float) (k - e) / (float) ramp);
            }
            return g;
        }
    };

    struct Beat
    {
        juce::AudioBuffer<float> audio;           // the decoded file at its own sample rate (1 or 2 channels)
        double sampleRate = 44100.0;
        Analysis a;
        juce::String path, name;
        // Stems (stage 7): split on a worker after the beat loads, then published here. The message thread keeps
        // `stemsKeep` alive for as long as the beat lives; the audio thread only reads the raw pointer.
        mutable std::shared_ptr<const StemSet> stemsKeep;
        mutable std::atomic<const StemSet*> stems { nullptr };
        mutable int stemsAsked = -1, stemsUsed = -1;   // the split asked for / the one you got (FAST 0 / CLEAN 1); message thread only
        // Producer-tag mute regions (published like the stems; the message thread keeps them alive)
        mutable std::shared_ptr<const TagMute> tagMuteKeep;
        mutable std::atomic<const TagMute*> tagMute { nullptr };
    };
    using BeatPtr = std::shared_ptr<const Beat>;

    // Reads a beat at (unwrapped) source frames; past the loop end it wraps back to the first downbeat.
    struct SourceView
    {
        const Beat* b = nullptr; juce::int64 start = 0, loopStart = 0, loopLen = 0;
        // Stem levels: when set, every sample read is the file with each stem moved by (its gain - the music gain);
        // the gains glide from g0 (at index 0) to g1 (at index rampLen) so a change never clicks.
        const StemSet* stems = nullptr; std::array<float, 4> g0 { 1, 1, 1, 1 }, g1 { 1, 1, 1, 1 }; int rampLen = 0;
        const TagMute* mute = nullptr;             // the vocal stem is taken out in these regions (needs `stems`)
        struct Channel
        {
            const float* p; juce::int64 len, start, loopStart, loopLen;
            const StemSet* st; int ch; const std::array<float, 4>* g0; const std::array<float, 4>* g1; int rampLen; const TagMute* mute;
            float operator[] (int i) const
            {
                juce::int64 k = start + i;
                if (loopLen > 0 && k >= loopStart + loopLen) k = loopStart + (k - loopStart) % loopLen;
                if (k < 0 || k >= len) return 0.0f;
                float v = p[k];
                if (st != nullptr && k < st->length)
                {
                    const float a = rampLen > 0 ? juce::jlimit (0.0f, 1.0f, (float) i / (float) rampLen) : 1.0f;
                    auto gain = [&] (int s) { return (*g0)[(size_t) s] + ((*g1)[(size_t) s] - (*g0)[(size_t) s]) * a; };
                    const float gm = gain (StemSet::music);
                    v *= gm;
                    const float mg = mute != nullptr ? mute->gainAt (k) : 1.0f;
                    for (int s = 0; s < StemSet::numStored; ++s) v += (gain (s) * (s == StemSet::vocal ? mg : 1.0f) - gm) * st->get (s, ch, k);
                }
                return v;
            }
        };
        Channel operator[] (int c) const
        {
            const int ch = juce::jmin (c, b->audio.getNumChannels() - 1);
            return { b->audio.getReadPointer (ch), (juce::int64) b->audio.getNumSamples(), start, loopStart, loopLen, stems, ch, &g0, &g1, rampLen, mute };
        }
    };

    class CrateCore
    {
    public:
        enum KeyMode { keyOff = 0, keyMoveBeat = 1, keyMoveVocals = 2 };
        enum TempoMult { tempoAuto = 0, tempoHalf = 1, tempoOne = 2, tempoDouble = 3 };

        struct Params
        {
            float beatGain = 1.0f, vocalGain = 1.0f;
            int keyMode = keyOff;
            int vocalKey = -1;  double vocalCents = 0.0;     // detected or set by hand
            int tempoMult = tempoAuto;
            double offsetBeats = 0.0, offsetMs = 0.0;
            // Every beat keeps its own nudge: while a switch is pending, the beat on its way out keeps the offsets it had
            const void* altBeat = nullptr; double altOffsetBeats = 0.0, altOffsetMs = 0.0;
            bool switchOnBar = true, loop = true;
            float lowCutHz = 20.0f, xfadeMs = 30.0f;
            bool loudMatch = false; double targetLufs = -16.0;   // every beat at the same loudness
            double pocket = 0.0;              // swing to add to the beat's off-beat 8ths (fraction of a beat): follows the singer's pocket
            const std::int16_t* barMap = nullptr; int barMapLen = 0;   // auto-arrange: song bar -> beat bar (-1 = straight through)
            bool stemsOn = false; std::array<float, 4> stemGain { 1, 1, 1, 1 };   // drums, bass, vocal, music (used once a beat's stems are ready)
            bool tagMuteOn = false;           // take the producer tag out (the beat's tag regions, once its stems are ready)
        };
        static constexpr int maxBars = 1024;
        struct Transport
        {
            bool playing = false; double ppq = 0.0, bpm = 120.0, beatsPerBar = 4.0;
            const SongLoop* loop = nullptr;   // own-clock loop: the block is split exactly where it wraps / the count-in ends
            bool silent = false;              // (set per chunk) inside the count-in: no beat
        };

        void prepare (double sampleRate, int maxBlock)
        {
            sr = sampleRate; maxN = juce::jmax (16, maxBlock);
            for (auto& d : decks) { d.st.presetDefault (2, (float) sr); warmUp (d.st); d.beat = nullptr; d.primed = false; }
            vocal.presetDefault (2, (float) sr); vocal.setFormantFactor (1.0f, true); vocal.setFormantBase (200.0f / (float) sr); warmUp (vocal);   // formant-preserving: the voice keeps its character
            for (auto& b : deckBuf) b.setSize (2, maxN, false, true, false);
            vocBuf.setSize (2, maxN, false, true, false);
            vocalRing.assign ((size_t) (ringSeconds * vocalFs()), 0.0f); ringPpq.assign (vocalRing.size(), -1.0); ringWrite.store (0);
            hp = {}; hpHz = -1;
            gBeat.reset (sr, 0.03); gVocal.reset (sr, 0.03);
            current = -1; switchCountdown = -1; fadePos = 0;
        }

        int vocalShiftLatency() const { return vocal.inputLatency() + vocal.outputLatency(); }

        // message thread: ask for a beat (nullptr = stop the beat). The pointer must stay alive until inUse() stops showing it.
        void requestBeat (const Beat* b, bool immediate)
        {
            requested.store (b); requestImmediate.store (immediate); requestSerial.fetch_add (1);
        }
        bool isUsing (const Beat* b) const
        {
            return b != nullptr && (inUse[0].load() == b || inUse[1].load() == b || requested.load() == b);
        }
        const Beat* playingBeat() const { const int c = currentDeck.load(); return c >= 0 ? inUse[(size_t) c].load() : nullptr; }
        double positionSec() const { return posSec.load(); }
        double barsToSwitch() const { return barsLeft.load(); }
        float shiftSemis() const { return shownShift.load(); }
        double playRate() const { return shownRate.load(); }
        float beatLevel() const { return beatPeak.load(); }

        // Last ~30 s of the vocal (mono, ~11 kHz) for key detection on the message thread.
        double vocalFs() const { return sr / decim(); }
        // New vocal samples since `fromIndex` with the song position (ppq) of each one (-1 = DAW stopped). Returns the new index.
        size_t readVocalSince (size_t fromIndex, std::vector<float>& x, std::vector<double>& ppq) const
        {
            const size_t w = ringWrite.load(), n = vocalRing.size(); x.clear(); ppq.clear();
            if (n == 0) return w;
            size_t from = fromIndex; if (w - from > n) from = w - n;
            for (size_t i = from; i < w; ++i) { x.push_back (vocalRing[i % n]); ppq.push_back (ringPpq[i % n]); }
            return w;
        }
        void snapshotVocal (std::vector<float>& out) const
        {
            const size_t n = vocalRing.size(); out.resize (n);
            const size_t w = ringWrite.load() % juce::jmax ((size_t) 1, n);
            for (size_t i = 0; i < n; ++i) out[i] = vocalRing[(w + i) % n];
        }
        float vocalActivity() const { return vocalLevel.load(); }
        size_t vocalWriteIndex() const { return ringWrite.load(); }

        // audio thread: where to also write the beat on its own (before the beat level), for the artist cue mix; nullptr = off.
        // Set before each process() call; it must hold numSamples.
        void setBeatTap (float* l, float* r) { tapL = l; tapR = r; }

        // audio thread
        void process (float* l, float* r, int numSamples, const Transport& t, const Params& p, int vocalLatencyReported)
        {
            const bool looping = t.loop != nullptr && t.loop->active() && t.playing && t.bpm > 1.0;
            double q = t.ppq; int takes = 0;
            for (int done = 0; done < numSamples; )
            {
                int n = juce::jmin (maxN, numSamples - done);
                Transport tt = t;
                tt.ppq = looping ? q : t.ppq + done / sr * t.bpm / 60.0;
                if (looping)
                {   // stop the chunk exactly where the count-in ends or the loop wraps
                    const double qEnd = q + n / sr * t.bpm / 60.0, end = t.loop->startPpq + t.loop->lenPpq;
                    double cut = -1.0;
                    if (q < t.loop->startPpq && qEnd > t.loop->startPpq) cut = t.loop->startPpq; else if (qEnd > end) cut = end;
                    if (cut > q) n = juce::jlimit (1, n, (int) std::ceil ((cut - q) * 60.0 / t.bpm * sr - 1e-6));
                    tt.silent = t.loop->counting (q);
                }
                tapOff = done;
                processChunk (l + done, r + done, n, tt, p, vocalLatencyReported);
                if (looping) q = t.loop->advance (q, n / sr * t.bpm / 60.0, takes);
                done += n;
            }
        }

        // Semitones to move key `from` onto key `to`, including the tuning difference (cents).
        static double shiftFor (int from, double fromCents, int to, double toCents)
        {
            if (from < 0 || to < 0) return 0.0;
            return keyShift (from, to) + (toCents - fromCents) / 100.0;
        }
        // Tempo fold actually used for a beat: auto picks half / normal / double, whichever is closest to the session.
        static double tempoFold (double beatBpm, double hostBpm, int mult)
        {
            if (mult == tempoHalf) return 0.5;
            if (mult == tempoDouble) return 2.0;
            if (mult == tempoOne || beatBpm <= 0 || hostBpm <= 0) return 1.0;
            double best = 1.0, bd = 1e9;
            for (double m : { 0.5, 1.0, 2.0 }) { const double d = std::abs (std::log (hostBpm / (beatBpm * m))); if (d < bd) { bd = d; best = m; } }
            return best;
        }

    private:
        using Stretch = signalsmith::stretch::SignalsmithStretch<float>;
        struct Deck { Stretch st { 0x5017 }; const Beat* beat = nullptr; juce::int64 feedPos = 0; bool primed = false; std::array<float, 4> g { 1, 1, 1, 1 }, nextG { 1, 1, 1, 1 }; };   // fixed seed: bounces repeat exactly

        double sr = 48000.0; int maxN = 512;
        std::array<Deck, 2> decks;
        std::array<juce::AudioBuffer<float>, 2> deckBuf;
        Stretch vocal { 0x5018 }; juce::AudioBuffer<float> vocBuf;
        std::array<std::atomic<const Beat*>, 2> inUse {};
        std::atomic<const Beat*> requested { nullptr };
        std::atomic<bool> requestImmediate { false };
        std::atomic<int> requestSerial { 0 };
        int seenSerial = 0;
        int current = -1;                  // deck that is playing
        juce::int64 switchCountdown = -1;  // samples until the incoming deck takes over (-1 = no switch pending)
        int fadePos = 0, fadeLen = 0;
        std::atomic<int> currentDeck { -1 };
        std::atomic<double> posSec { 0.0 }, barsLeft { 0.0 }, shownRate { 1.0 };
        std::atomic<float> shownShift { 0.0f }, beatPeak { 0.0f }, vocalLevel { 0.0f };
        float beatIn = 1.0f;               // fade back in after a count-in
        float* tapL = nullptr; float* tapR = nullptr; int tapOff = 0;
        juce::SmoothedValue<float> gBeat { 1.0f }, gVocal { 1.0f };
        // vocal ring for key detection
        static constexpr double ringSeconds = 30.0;
        std::vector<float> vocalRing; std::vector<double> ringPpq; std::atomic<size_t> ringWrite { 0 }; float decAcc = 0.0f; int decCount = 0;
        int decim() const { return juce::jmax (1, (int) std::floor (sr / 11025.0)); }
        // 2nd-order high-pass on the beat (low-cut)
        struct HP { double b0 = 1, b1 = 0, b2 = 0, a1 = 0, a2 = 0; std::array<std::array<double, 2>, 2> z {}; } hp; float hpHz = -1;

        static void warmUp (Stretch& s)
        {   // the stretcher sizes its scratch buffers on first use: do that here, not on the audio thread
            std::vector<float> z ((size_t) s.seekLength() + 4096, 0.0f), o (4096, 0.0f);
            const float* in[2] = { z.data(), z.data() }; float* out[2] = { o.data(), o.data() };
            s.seek (in, s.seekLength(), 1.0); s.process (in, 4096, out, 4096); s.reset();
        }

        void processChunk (float* l, float* r, int n, const Transport& t, const Params& p, int vocalLatencyReported)
        {
            // ---- take a new beat request
            const int serial = requestSerial.load();
            if (serial != seenSerial)
            {
                seenSerial = serial;
                const Beat* b = requested.load();
                if (b == nullptr) { for (auto& d : decks) d.beat = nullptr; current = -1; switchCountdown = -1; }
                else if (current < 0 || decks[(size_t) current].beat == nullptr || ! t.playing || requestImmediate.load() || ! p.switchOnBar)
                {
                    const int target = current < 0 ? 0 : 1 - current;
                    startDeck (target, b);
                    if (current >= 0 && decks[(size_t) current].beat != nullptr && t.playing) beginSwitch (0, p);   // crossfade now
                    else { if (current >= 0) decks[(size_t) current].beat = nullptr; current = target; switchCountdown = -1; }
                }
                else
                {
                    const int target = 1 - current;
                    startDeck (target, b);
                    const double bar = juce::jmax (1.0, t.beatsPerBar);
                    double next = std::ceil ((t.ppq + 1e-6) / bar) * bar;
                    if (next - t.ppq < 0.05) next += bar;                 // a hair before the bar line: take the next one
                    beginSwitch ((juce::int64) std::llround ((next - t.ppq) * 60.0 / juce::jmax (1.0, t.bpm) * sr), p);
                }
            }
            inUse[0].store (decks[0].beat); inUse[1].store (decks[1].beat); currentDeck.store (current);

            // ---- vocal key-detection tap (mono, decimated)
            {
                const int d = decim(); double e = 0;
                for (int i = 0; i < n; ++i)
                {
                    const float m = 0.5f * (l[i] + r[i]); e += m * m;
                    decAcc += m;
                    if (++decCount >= d)
                    {
                        if (! vocalRing.empty())
                        {
                            const size_t w = ringWrite.load();
                            vocalRing[w % vocalRing.size()] = decAcc / d;
                            ringPpq[w % vocalRing.size()] = t.playing ? t.ppq + i / sr * t.bpm / 60.0 : -1.0;
                            ringWrite.store (w + 1);
                        }
                        decAcc = 0; decCount = 0;
                    }
                }
                vocalLevel.store ((float) std::sqrt (e / juce::jmax (1, n)));
            }

            // ---- vocal: pitch-shift it when the vocals move to the beat's key
            const Beat* cb = current >= 0 ? decks[(size_t) current].beat : nullptr;
            double vocalShift = 0.0;
            if (p.keyMode == keyMoveVocals && cb != nullptr) vocalShift = shiftFor (p.vocalKey, p.vocalCents, cb->a.key, cb->a.tuningCents);
            if (vocalLatencyReported > 0)
            {
                vocal.setTransposeSemitones ((float) vocalShift);
                const float* in[2] = { l, r }; float* out[2] = { vocBuf.getWritePointer (0), vocBuf.getWritePointer (1) };
                vocal.process (in, n, out, n);
                std::copy (out[0], out[0] + n, l); std::copy (out[1], out[1] + n, r);
            }

            // ---- beat
            for (auto& b : deckBuf) b.clear (0, n);
            const bool playing = t.playing && t.bpm > 1.0;          // in a count-in the decks keep running (muted) so the section starts exactly
            if (! playing) { for (auto& d : decks) d.primed = false; }
            // what the listener hears now was the input `vocalLatencyReported` samples ago: render the beat for that moment
            const double ppq0 = t.ppq - vocalLatencyReported / sr * t.bpm / 60.0;
            double beatShift = 0.0, rate = 1.0;
            if (playing)
            {
                for (int k = 0; k < 2; ++k)
                    if (decks[(size_t) k].beat != nullptr && (k == current || switchCountdown >= 0))
                    {
                        const Beat& b = *decks[(size_t) k].beat;
                        const double s = p.keyMode == keyMoveBeat ? shiftFor (b.a.key, b.a.tuningCents, p.vocalKey, p.vocalCents) : 0.0;
                        const double rt = renderDeck (decks[(size_t) k], deckBuf[(size_t) k], n, ppq0, t, p, s);
                        if (p.loudMatch && b.a.lufs > -60.0)
                            deckBuf[(size_t) k].applyGain (0, n, juce::Decibels::decibelsToGain ((float) juce::jlimit (-12.0, 12.0, p.targetLufs - b.a.lufs)));
                        if (k == current) { beatShift = s; rate = rt; }
                    }
            }

            // ---- combine decks: crossfade at the switch point
            float* bl = deckBuf[0].getWritePointer (0); float* br = deckBuf[0].getWritePointer (1);
            if (current >= 0 && switchCountdown >= 0)
            {
                const int in = 1 - current;
                const float* ol = deckBuf[(size_t) current].getReadPointer (0); const float* orr = deckBuf[(size_t) current].getReadPointer (1);
                const float* il = deckBuf[(size_t) in].getReadPointer (0);      const float* ir = deckBuf[(size_t) in].getReadPointer (1);
                float* xl = vocBuf.getWritePointer (0); float* xr = vocBuf.getWritePointer (1);   // scratch
                for (int i = 0; i < n; ++i)
                {
                    float gi = 0.0f;
                    if (switchCountdown - i <= 0) { gi = fadeLen > 0 ? juce::jmin (1.0f, (float) fadePos / (float) fadeLen) : 1.0f; ++fadePos; }
                    const float a = std::sin (gi * juce::MathConstants<float>::halfPi), o = std::cos (gi * juce::MathConstants<float>::halfPi);
                    xl[i] = ol[i] * o + il[i] * a; xr[i] = orr[i] * o + ir[i] * a;
                }
                switchCountdown -= n;
                if (switchCountdown < 0 && fadePos >= fadeLen)
                {   // switch finished: the incoming deck is now the current one
                    decks[(size_t) current].beat = nullptr; decks[(size_t) current].primed = false;
                    current = in; switchCountdown = -1;
                }
                else if (switchCountdown < 0) switchCountdown = 0;     // still fading
                bl = xl; br = xr;
            }
            else if (current == 1) { bl = deckBuf[1].getWritePointer (0); br = deckBuf[1].getWritePointer (1); }

            // ---- count-in: the beat is muted; it comes back on the section's first sample with a 3 ms ramp (no click)
            if (t.silent) { std::fill (bl, bl + n, 0.0f); std::fill (br, br + n, 0.0f); beatIn = 0.0f; }
            else if (beatIn < 1.0f)
            {
                const float step = 1.0f / (float) juce::jmax (1.0, 0.003 * sr);
                for (int i = 0; i < n; ++i) { beatIn = juce::jmin (1.0f, beatIn + step); bl[i] *= beatIn; br[i] *= beatIn; }
            }

            // ---- low-cut on the beat
            updateHp (p.lowCutHz);
            if (p.lowCutHz > 21.0f)
                for (int c = 0; c < 2; ++c)
                {
                    float* x = c == 0 ? bl : br; auto& z = hp.z[(size_t) c];
                    for (int i = 0; i < n; ++i)
                    {
                        const double in = x[i], out = hp.b0 * in + z[0];
                        z[0] = hp.b1 * in - hp.a1 * out + z[1]; z[1] = hp.b2 * in - hp.a2 * out;
                        x[i] = (float) out;
                    }
                }

            // ---- mix
            gBeat.setTargetValue (p.beatGain); gVocal.setTargetValue (p.vocalGain);
            float pk = 0.0f;
            for (int i = 0; i < n; ++i)
            {
                const float gb = gBeat.getNextValue(), gv = gVocal.getNextValue();
                const float a = bl[i] * gb, b = br[i] * gb;
                if (tapL != nullptr) { tapL[tapOff + i] = bl[i]; tapR[tapOff + i] = br[i]; }
                pk = juce::jmax (pk, std::abs (a), std::abs (b));
                l[i] = l[i] * gv + a; r[i] = r[i] * gv + b;
            }
            beatPeak.store (pk);
            shownShift.store ((float) (p.keyMode == keyMoveVocals ? vocalShift : beatShift)); shownRate.store (rate);
            if (switchCountdown >= 0 && t.bpm > 0) barsLeft.store (switchCountdown / sr * t.bpm / 60.0 / juce::jmax (1.0, t.beatsPerBar)); else barsLeft.store (0.0);
        }

        void startDeck (int k, const Beat* b) { auto& d = decks[(size_t) k]; d.beat = b; d.primed = false; d.g = d.nextG = { 1, 1, 1, 1 }; }
        void beginSwitch (juce::int64 inSamples, const Params& p)
        {
            switchCountdown = juce::jmax ((juce::int64) 0, inSamples); fadePos = 0;
            fadeLen = juce::jmax (1, (int) std::lround (juce::jlimit (1.0f, 2000.0f, p.xfadeMs) * 0.001 * sr));
        }

        // Render one deck for this block. Returns the stretch rate (input samples per output sample).
        double renderDeck (Deck& d, juce::AudioBuffer<float>& out, int n, double ppq0, const Transport& t, const Params& p, double semis)
        {
            const Beat& b = *d.beat;
            const double fileSr = b.sampleRate;
            const double beatBpm = b.a.bpm > 0 ? b.a.bpm : t.bpm;
            const double effBpm = beatBpm * tempoFold (beatBpm, t.bpm, p.tempoMult);
            const double rate = (t.bpm / effBpm) * fileSr / sr;
            const double bpb = juce::jmax (1.0, t.beatsPerBar);
            const bool alt = p.altBeat != nullptr && p.altBeat == (const void*) &b;
            const double offB = alt ? p.altOffsetBeats : p.offsetBeats, offMs = alt ? p.altOffsetMs : p.offsetMs;
            auto srcAt = [&] (double qIn)
            {
                double q = qIn;
                if (t.loop != nullptr && t.loop->active() && q >= t.loop->startPpq + t.loop->lenPpq)      // the look-ahead wraps with the song loop
                    q = t.loop->startPpq + std::fmod (q - t.loop->startPpq, t.loop->lenPpq);
                double qq = q - offB;
                if (p.barMap != nullptr && p.barMapLen > 0 && qq >= 0)
                {   // auto-arrange: this song bar plays that beat bar
                    const double bar = std::floor (qq / bpb);
                    if (bar < p.barMapLen) { const int m = p.barMap[(int) bar]; if (m >= 0) qq = m * bpb + (qq - bar * bpb); }
                }
                if (p.pocket != 0.0)
                {   // pocket lock: move the beat's off-beat 8ths to where the singer puts them
                    const double beat = std::floor (qq), g = qq - beat, sw = juce::jlimit (-0.2, 0.2, p.pocket);
                    // song position g -> beat position: the beat's off-beat (0.5) should sound at 0.5 + sw
                    const double src = g < 0.5 + sw ? g * 0.5 / (0.5 + sw) : 0.5 + (g - 0.5 - sw) * 0.5 / (0.5 - sw);
                    qq = beat + src;
                }
                return (b.a.downbeatSec + qq * 60.0 / effBpm + offMs * 0.001) * fileSr;
            };
            const double qEnd = ppq0 + n / sr * t.bpm / 60.0;
            d.st.setTransposeFactor ((float) (std::pow (2.0, semis / 12.0) * fileSr / sr));

            SourceView v { &b, 0, 0, 0 };
            {   // stems: the levels this block glides to (back to the file as it is when stems are off)
                const StemSet* any = b.stems.load (std::memory_order_acquire);
                const std::array<float, 4> want = p.stemsOn && any != nullptr ? p.stemGain : std::array<float, 4> { 1, 1, 1, 1 };
                const TagMute* tm = p.tagMuteOn ? b.tagMute.load (std::memory_order_acquire) : nullptr;
                const bool muting = tm != nullptr && ! tm->r.empty();
                if (any == nullptr) d.g = want;
                if (any == nullptr || (StemSeparator::neutral (d.g) && StemSeparator::neutral (want) && ! muting)) v.stems = nullptr;     // bit-exact file
                else { v.stems = any; v.g0 = d.g; v.g1 = want; v.mute = muting ? tm : nullptr; }
                d.nextG = want;
            }
            if (p.loop && b.a.bpm > 0)
            {
                const double barSec = 4.0 * 60.0 / effBpm, start = b.a.downbeatSec;
                const double bars = std::floor ((b.a.lengthSec - start) / barSec);
                if (bars >= 1) { v.loopStart = (juce::int64) std::llround (start * fileSr); v.loopLen = (juce::int64) std::llround (bars * barSec * fileSr); }
            }
            // The stretcher's processing time is `outputLatency` samples ahead of what we hear: ask where the song is THEN
            // (works when the speed changes inside a bar too - pocket lock, arrangement jumps).
            const double latQ = d.st.outputLatency() / sr * t.bpm / 60.0;
            const double target = srcAt (qEnd + latQ) + d.st.inputLatency();
            const double expected = n * rate;
            const double seekEnd = srcAt (ppq0 + latQ) + d.st.inputLatency();
            if (! d.primed || std::abs (seekEnd - (double) d.feedPos) > 0.03 * fileSr)
            {
                const int len = d.st.seekLength();
                v.start = (juce::int64) std::floor (seekEnd) - len;
                const auto g0 = v.g0; v.g0 = v.g1; v.rampLen = 0;          // a jump: no glide
                d.st.seek (v, len, rate);
                v.g0 = g0;
                d.feedPos = (juce::int64) std::floor (seekEnd); d.primed = true;
            }
            const int nIn = (int) juce::jlimit ((juce::int64) 0, (juce::int64) (expected * 2 + 64), (juce::int64) std::floor (target) - d.feedPos);
            v.start = d.feedPos; v.rampLen = nIn;
            float* o[2] = { out.getWritePointer (0), out.getWritePointer (1) };
            d.st.process (v, nIn, o, n);
            d.feedPos += nIn;
            d.g = d.nextG;
            posSec.store (srcAt (qEnd) / fileSr);
            return rate;
        }

        void updateHp (float hz)
        {
            if (std::abs (hz - hpHz) < 0.5f) return;
            hpHz = hz;
            const double w = juce::MathConstants<double>::twoPi * juce::jlimit (10.0, 0.45 * sr, (double) hz) / sr, q = 0.7071;
            const double al = std::sin (w) / (2 * q), cw = std::cos (w), a0 = 1 + al;
            hp.b0 = (1 + cw) / 2 / a0; hp.b1 = -(1 + cw) / a0; hp.b2 = (1 + cw) / 2 / a0; hp.a1 = -2 * cw / a0; hp.a2 = (1 - al) / a0;
        }
    };
}}
