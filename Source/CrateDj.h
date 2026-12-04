#pragma once

// The Crate - DJ mode: two real decks, a mixer, an FX unit and a sampler, with your vocal as a third channel.
//
//   Deck: time-stretch (Signalsmith) at its own tempo (pitch fader), key lock on/off, sync to the master clock
//         (the DAW when it plays, otherwise the other deck), loops (seamless, unwrapped positions), beat jump, hot cues,
//         jog: nudge (bend +-4% while held) and scratch (varispeed read that follows the platter, forwards and back).
//   Mixer: 3-band EQ with kills + one-knob filter per deck, channel faders, crossfader (smooth / cut).
//   FX: echo, reverb, flanger - beat-synced, assignable per deck. Sampler: 8 one-shot pads, quantised to the beat.
// Audio thread: no allocation, no locks. Commands arrive through atomics; beats stay alive on the message thread.

#include <juce_audio_basics/juce_audio_basics.h>
#include "CrateCore.h"

namespace SolutionDSP { namespace Crate {

    class DjEngine
    {
    public:
        static constexpr int numPads = 8;
        enum Fx { fxEcho = 0, fxReverb = 1, fxFlanger = 2 };

        struct Mix          // from parameters, every block
        {
            float xfade = 0.5f; bool cutCurve = false;
            float vol[2] { 0.8f, 0.8f }, pitch[2] { 0, 0 };          // pitch: -0.16..0.16
            float eq[2][3] {};                                      // dB, <= -25 = kill
            float filter[2] { 0, 0 };                               // -1 low-pass .. 0 off .. +1 high-pass
            int fx = fxEcho; float fxAmt = 0.0f, fxBeats = 0.75f;
            float vocal = 1.0f, sampler = 0.8f, master = 1.0f;
        };
        struct Clock { bool dawPlaying = false; double dawPpq = 0.0, dawBpm = 120.0; };

        struct DeckCtl      // message thread -> audio thread
        {
            std::atomic<const Beat*> beat { nullptr };
            std::atomic<int> loadSerial { 0 };
            std::atomic<bool> playing { false }, keyLock { true }, sync { false }, fxOn { false };
            std::atomic<double> seekTo { -1.0 };                    // seconds (consumed)
            std::atomic<int> bend { 0 };                            // -1 / 0 / +1 while a nudge is held
            std::atomic<bool> scratching { false }; std::atomic<double> scratchPos { 0.0 };   // platter position (seconds)
            std::atomic<double> loopBeats { 0.0 };                  // 0 = no loop
            std::atomic<int> loopSerial { 0 };
            // stems on the deck (drums, bass, vocal, other): used once the track's split is ready; levels glide, no clicks
            std::atomic<bool> stemsOn { false };
            std::atomic<float> stemG[4] { { 1.0f }, { 1.0f }, { 1.0f }, { 1.0f } };
            // read back
            std::atomic<double> pos { 0.0 }, tempo { 0.0 }, rate { 1.0 }; std::atomic<float> level { 0.0f };
            std::atomic<bool> looping { false };
        };
        std::array<DeckCtl, 2> ctl;
        std::atomic<bool> padFire[numPads] {};
        std::atomic<const Beat*> pads[numPads] {};
        std::atomic<bool> quantize { true };
        std::atomic<int> master { -1 };                             // which deck is the master clock (-1 = none)
        std::atomic<float> outLevel { 0.0f };

        // ---- automix: the two decks mix a queue by themselves. The message thread loads the next track on the free
        // deck when `needNext` is up; the audio thread brings it in on a 4-bar phrase boundary of the track on air
        // (beatmatched, bar-aligned), moves the crossfader, swaps the bass at the half-way bar and sweeps a high-pass
        // on the way out, then hands over and glides to the new track's own tempo. Off = the faders are yours again.
        struct AutoMixCtl
        {
            std::atomic<bool> on { false };
            std::atomic<int> bars { 8 };              // transition length in bars (1-32)
            std::atomic<int> playBars { 32 };         // bars each track plays before the next one comes in
            // read back
            std::atomic<bool> needNext { false };
            std::atomic<int> live { -1 }, transitions { 0 };
            std::atomic<float> progress { -1.0f };    // 0..1 while a transition runs, -1 = none
            std::atomic<double> startBeat { 0.0 }, liveBeat { 0.0 }, bpm { 0.0 };
            std::atomic<float> xf { 0.5f }, lo[2] { { 0.0f }, { 0.0f } }, filt[2] { { 0.0f }, { 0.0f } };
        };
        AutoMixCtl automix;

        void prepare (double sampleRate, int maxBlock)
        {
            sr = sampleRate; maxN = juce::jmax (16, maxBlock);
            for (auto& d : decks)
            {
                d.st.presetDefault (2, (float) sr);
                std::vector<float> z ((size_t) d.st.seekLength() + 4096, 0.0f), o (4096, 0.0f);
                const float* in[2] = { z.data(), z.data() }; float* out[2] = { o.data(), o.data() };
                d.st.seek (in, d.st.seekLength(), 1.0); d.st.process (in, 4096, out, 4096); d.st.reset();
                d.buf.setSize (2, maxN, false, true, false); d.primed = false; d.beat = nullptr;
                for (auto& b : d.eq) b = {}; for (auto& b : d.flt) b = {};
            }
            mixBuf.setSize (2, maxN, false, true, false); fxBuf.setSize (2, maxN, false, true, false);
            delay.setSize (2, (int) (sr * 4.0) + 8, false, true, false); delay.clear(); dPos = 0;
            reverb.setSampleRate (sr); juce::Reverb::Parameters rp; rp.roomSize = 0.8f; rp.damping = 0.4f; rp.wetLevel = 1.0f; rp.dryLevel = 0.0f; rp.width = 1.0f; reverb.setParameters (rp);
            flange.setSize (2, (int) (sr * 0.02) + 8, false, true, false); flange.clear(); fPos = 0; fPhase = 0;
            for (auto& v : voices) v = {};
            clockPpq = 0.0;
        }

        // audio thread: `l`/`r` hold the vocal on the way in; the DJ mix is added
        void process (float* l, float* r, int numSamples, const Mix& m, const Clock& clk)
        {
            for (int done = 0; done < numSamples; )
            {
                const int n = juce::jmin (maxN, numSamples - done);
                processChunk (l + done, r + done, n, m, clk);
                done += n;
            }
        }

        // Beat phase helpers (for sync / beat jump / quantise), in beats since the beat's first downbeat.
        static double beatsAt (const Beat& b, double sec) { return b.a.bpm > 0 ? (sec - b.a.downbeatSec) * b.a.bpm / 60.0 : 0.0; }

    private:
        using Stretch = signalsmith::stretch::SignalsmithStretch<float>;
        struct Biquad { double b0 = 1, b1 = 0, b2 = 0, a1 = 0, a2 = 0; double z[2][2] {}; float key = -999.0f;
            void run (float* const* x, int n)
            {
                for (int c = 0; c < 2; ++c) { auto& s = z[c]; float* p = x[c];
                    for (int i = 0; i < n; ++i) { const double in = p[i], out = b0 * in + s[0]; s[0] = b1 * in - a1 * out + s[1]; s[1] = b2 * in - a2 * out; p[i] = (float) out; } }
            } };
        struct Deck
        {
            Stretch st { 0x5019 };
            const Beat* beat = nullptr; int serial = -1, loopSerial = -1;
            double pos = 0.0;                    // seconds of the source we are hearing (unwrapped inside a loop)
            juce::int64 feedPos = 0; bool primed = false;
            double loopStart = 0, loopLen = 0;   // seconds
            bool wasScratching = false; double scratchRead = 0.0;
            juce::AudioBuffer<float> buf;
            std::array<Biquad, 3> eq; std::array<Biquad, 2> flt;
            std::array<float, 4> g { 1, 1, 1, 1 };   // stem levels used last block
        };
        struct Voice { const Beat* b = nullptr; double pos = 0.0; juce::int64 startIn = -1; };

        double sr = 48000.0; int maxN = 512;
        std::array<Deck, 2> decks;
        juce::AudioBuffer<float> mixBuf, fxBuf, delay, flange; int dPos = 0, fPos = 0; double fPhase = 0;
        juce::Reverb reverb;
        std::array<Voice, numPads> voices;
        double clockPpq = 0.0;                   // own clock when nothing else runs

        double wrapLoop (const Deck& d, double p) const
        {
            if (d.loopLen > 0 && p >= d.loopStart + d.loopLen) return d.loopStart + std::fmod (p - d.loopStart, d.loopLen);
            return p;
        }

        // ---- automix (audio thread)
        int amLive = -1; int amFreeSerial[2] { -1, -1 }; bool amFading = false, amWasOn = false; double amStart = 0.0, amBpm = 0.0, amFold = 1.0;

        void autoMixStep (Mix& m, const Mix& mIn, double* forced, int n)
        {
            const double dt = n / sr; amWasOn = true;
            if (amLive < 0 || decks[(size_t) amLive].beat == nullptr || ! ctl[(size_t) amLive].playing.load())
            {   // who's on air: the playing deck (the master first), else start a deck that has a fresh track
                amLive = -1; amFading = false;
                const int md = master.load();
                if (md >= 0 && decks[(size_t) md].beat != nullptr && ctl[(size_t) md].playing.load()) amLive = md;
                for (int k = 0; k < 2 && amLive < 0; ++k) if (decks[(size_t) k].beat != nullptr && ctl[(size_t) k].playing.load()) amLive = k;
                for (int k = 0; k < 2 && amLive < 0; ++k)
                    if (decks[(size_t) k].beat != nullptr && decks[(size_t) k].serial != amFreeSerial[k])
                    { amLive = k; decks[(size_t) k].pos = decks[(size_t) k].beat->a.downbeatSec; decks[(size_t) k].primed = false; ctl[(size_t) k].playing.store (true); }
                if (amLive < 0) { automix.needNext.store (true); automix.live.store (-1); automix.progress.store (-1.0f); return; }
                const auto& b = *decks[(size_t) amLive].beat;
                amBpm = (b.a.bpm > 0 ? b.a.bpm : 120.0) * (1.0 + mIn.pitch[amLive]);
                const int o = 1 - amLive;
                if (ctl[(size_t) o].playing.load()) { ctl[(size_t) o].playing.store (false); amFreeSerial[o] = decks[(size_t) o].serial; }
            }
            const int L = amLive, O = 1 - L; auto& dl = decks[(size_t) L]; const Beat& bl = *dl.beat;
            master.store (L); ctl[(size_t) L].sync.store (false);
            const double native = (bl.a.bpm > 0 ? bl.a.bpm : 120.0) * (1.0 + mIn.pitch[L]);
            if (! amFading) amBpm += (native - amBpm) * juce::jmin (1.0, dt / 6.0);      // glide to the track's own tempo
            forced[L] = amBpm;
            const double beatL = beatsAt (bl, wrapLoop (dl, dl.pos));
            const bool cued = decks[(size_t) O].beat != nullptr && ! ctl[(size_t) O].playing.load() && decks[(size_t) O].serial != amFreeSerial[O];
            const double trans = 4.0 * juce::jlimit (1, 32, automix.bars.load());
            const double lenBeats = bl.a.bpm > 0 ? (bl.a.lengthSec - bl.a.downbeatSec) * bl.a.bpm / 60.0 : 0.0;
            const float xL = L == 0 ? 0.0f : 1.0f, xO = 1.0f - xL;
            m.xfade = xL;
            if (! amFading)
            {
                automix.needNext.store (! cued);
                const double want = juce::jmin (4.0 * juce::jmax (1, automix.playBars.load()), lenBeats - trans - 1.0);
                double startAt = juce::jmax (16.0, std::floor (want / 16.0) * 16.0);
                if (startAt < beatL - 1e-9) startAt = std::ceil ((beatL - 1e-9) / 16.0) * 16.0;   // past it: the next phrase
                automix.startBeat.store (startAt);
                const double beatsThis = dt * amBpm / 60.0;
                if (cued && beatL + beatsThis >= startAt)
                {   // the next track's bar 1 lands exactly on the phrase boundary
                    auto& d = decks[(size_t) O]; const Beat& bo = *d.beat;
                    const double srcO = bo.a.bpm > 0 ? bo.a.bpm : amBpm;
                    amFold = CrateCore::tempoFold (srcO, amBpm, 0);
                    const double tB = juce::jmax (0.0, (startAt - beatL) * 60.0 / amBpm), speedO = amBpm / (srcO * amFold);
                    d.pos = bo.a.downbeatSec - tB * speedO; d.primed = false; d.loopLen = 0;
                    ctl[(size_t) O].sync.store (true); ctl[(size_t) O].playing.store (true);
                    amFading = true; amStart = startAt; automix.needNext.store (false);
                }
            }
            if (amFading)
            {
                const double p = juce::jlimit (0.0, 1.0, (beatL - amStart) / trans);
                const double sm = p * p * (3.0 - 2.0 * p);
                m.xfade = (float) (xL + (xO - xL) * sm);
                m.eq[O][0] = p < 0.5 ? -26.0f : mIn.eq[O][0];                       // bass swap on the half-way bar
                m.eq[L][0] = p < 0.5 ? mIn.eq[L][0] : -26.0f;
                m.filter[L] = p > 0.5 ? (float) ((p - 0.5) * 2.0 * 0.6) : mIn.filter[L];   // high-pass on the way out
                automix.progress.store ((float) p);
                if (beatL >= amStart + trans)
                {   // hand over: the new track is on air at the same tempo, then glides to its own
                    ctl[(size_t) L].playing.store (false); amFreeSerial[L] = dl.serial;
                    ctl[(size_t) O].sync.store (false); master.store (O);
                    amBpm = amBpm / amFold; amLive = O; amFading = false;
                    forced[L] = 0.0; forced[O] = amBpm;
                    m.xfade = xO; m.eq[L][0] = mIn.eq[L][0]; m.filter[L] = mIn.filter[L];
                    automix.transitions.fetch_add (1); automix.progress.store (-1.0f); automix.needNext.store (true);
                }
            }
            else automix.progress.store (-1.0f);
            automix.live.store (amLive); automix.liveBeat.store (beatL); automix.bpm.store (amBpm);
            automix.xf.store (m.xfade);
            for (int k = 0; k < 2; ++k) { automix.lo[k].store (m.eq[k][0]); automix.filt[k].store (m.filter[k]); }
        }

        void processChunk (float* l, float* r, int n, const Mix& mIn, const Clock& clkIn)
        {
            const double dt = n / sr;
            Mix m = mIn; Clock clk = clkIn; double forced[2] { 0.0, 0.0 };
            for (int k = 0; k < 2; ++k)
            {   // new tracks first (automix needs to see them)
                auto& d = decks[(size_t) k]; auto& c = ctl[(size_t) k];
                if (c.loadSerial.load() != d.serial)
                {   // a new track on this deck: start from its first downbeat
                    d.serial = c.loadSerial.load(); d.beat = c.beat.load(); d.primed = false; d.loopLen = 0; d.g = { 1, 1, 1, 1 };
                    d.pos = d.beat != nullptr ? d.beat->a.downbeatSec : 0.0;
                }
            }
            if (automix.on.load()) { clk.dawPlaying = false; autoMixStep (m, mIn, forced, n); }
            else if (amWasOn) { amWasOn = false; amLive = -1; amFading = false; automix.progress.store (-1.0f); automix.live.store (-1); automix.needNext.store (false); }
            // ---- the master clock: the DAW while it plays, otherwise the master deck, otherwise our own
            double masterBpm = clk.dawPlaying ? clk.dawBpm : 0.0, masterBeat = clk.dawPlaying ? clk.dawPpq : 0.0;
            const int md = master.load();
            if (! clk.dawPlaying && md >= 0 && decks[(size_t) md].beat != nullptr && ctl[(size_t) md].playing.load())
            {
                const auto& d = decks[(size_t) md];
                masterBpm = forced[md] > 0 ? forced[md] : d.beat->a.bpm * (1.0 + m.pitch[md]); masterBeat = beatsAt (*d.beat, wrapLoop (d, d.pos));
            }
            if (masterBpm <= 0) { masterBpm = 120.0; masterBeat = clockPpq; }
            clockPpq += dt * masterBpm / 60.0;

            mixBuf.clear (0, n); fxBuf.clear (0, n);
            float peak = 0.0f;
            for (int k = 0; k < 2; ++k)
            {
                auto& d = decks[(size_t) k]; auto& c = ctl[(size_t) k];
                d.buf.clear (0, n);
                if (d.beat == nullptr) { c.level.store (0.0f); continue; }
                const Beat& b = *d.beat;
                const double srcBpm = b.a.bpm > 0 ? b.a.bpm : masterBpm;
                // commands
                const double seek = c.seekTo.exchange (-1.0);
                if (seek >= 0.0) { d.pos = seek; d.primed = false; if (d.loopLen > 0 && (seek < d.loopStart || seek >= d.loopStart + d.loopLen)) d.loopLen = 0; }
                if (c.loopSerial.load() != d.loopSerial)
                {
                    d.loopSerial = c.loopSerial.load();
                    const double beats = c.loopBeats.load();
                    if (beats <= 0) { d.pos = wrapLoop (d, d.pos); d.loopLen = 0; d.primed = false; }
                    else
                    {   // loop starts on the beat we are in
                        const double cur = wrapLoop (d, d.pos), beatSec = 60.0 / srcBpm;
                        const double startBeat = std::floor (beatsAt (b, cur) / std::min (1.0, beats)) * std::min (1.0, beats);
                        d.loopStart = b.a.downbeatSec + startBeat * beatSec; d.loopLen = beats * beatSec;
                        if (d.pos >= d.loopStart + d.loopLen) d.pos = wrapLoop (d, d.pos);
                    }
                }
                c.looping.store (d.loopLen > 0);
                // tempo: own pitch, or locked to the master (sync), plus a nudge
                double tempo = forced[k] > 0 ? forced[k] : srcBpm * (1.0 + m.pitch[k]);
                const bool synced = c.sync.load() && md != k;
                // half / double time: a 70 BPM track syncs to 140 at its own speed (each of its beats = 2 master beats)
                const double fold = synced && b.a.bpm > 0 ? CrateCore::tempoFold (srcBpm, masterBpm, 0) : 1.0;
                if (synced) tempo = masterBpm / fold;
                double speed = tempo / srcBpm * (1.0 + 0.04 * c.bend.load());
                if (synced && c.playing.load() && b.a.bpm > 0)
                {   // phase: pull gently onto the master's beat
                    double ph = beatsAt (b, wrapLoop (d, d.pos)) * fold - masterBeat; ph -= std::round (ph);
                    if (std::abs (ph) > 0.25) { d.pos -= ph / fold * 60.0 / srcBpm; d.primed = false; }
                    else speed *= 1.0 - juce::jlimit (-0.03, 0.03, ph * 0.5);
                }
                c.tempo.store (tempo); c.rate.store (speed);
                float* o[2] = { d.buf.getWritePointer (0), d.buf.getWritePointer (1) };
                const double fileSr = b.sampleRate;
                // stems: the levels this block glides to (the plain track when stems are off or not split yet)
                const StemSet* ss = b.stems.load (std::memory_order_acquire);
                std::array<float, 4> want { 1, 1, 1, 1 };
                if (ss != nullptr && c.stemsOn.load()) for (int s = 0; s < 4; ++s) want[(size_t) s] = c.stemG[s].load();
                if (ss == nullptr) d.g = want;
                const bool useStems = ss != nullptr && ! (StemSeparator::neutral (d.g) && StemSeparator::neutral (want));
                if (c.scratching.load())
                {   // scratch: the platter is the playhead - varispeed read, forwards and backwards
                    const double target = c.scratchPos.load();
                    if (! d.wasScratching) { d.scratchRead = d.pos; d.wasScratching = true; }
                    const double step = (target - d.scratchRead) / n;
                    SourceView sv { &b, 0, 0, 0 };
                    if (useStems) { sv.stems = ss; sv.g0 = sv.g1 = want; }
                    for (int i = 0; i < n; ++i)
                    {
                        d.scratchRead += step;
                        const double s = wrapLoop (d, d.scratchRead) * fileSr; const juce::int64 i0 = (juce::int64) std::floor (s); const float fr = (float) (s - (double) i0);
                        for (int ch = 0; ch < 2; ++ch)
                        {
                            const auto src = sv[ch];
                            auto at = [&] (juce::int64 k2) { return (k2 >= 0 && k2 < b.audio.getNumSamples()) ? src[(int) k2] : 0.0f; };
                            o[ch][i] = at (i0) + (at (i0 + 1) - at (i0)) * fr;
                        }
                    }
                    d.pos = d.scratchRead; d.primed = false;
                }
                else
                {
                    d.wasScratching = false;
                    if (c.playing.load())
                    {
                        const double rate = speed * fileSr / sr;                       // input samples per output sample
                        d.st.setTransposeFactor ((float) ((c.keyLock.load() ? 1.0 : speed) * fileSr / sr));
                        SourceView v { &b, 0, (juce::int64) std::llround (d.loopStart * fileSr), (juce::int64) std::llround (d.loopLen * fileSr) };
                        if (useStems) { v.stems = ss; v.g0 = d.g; v.g1 = want; }
                        const double latSec = d.st.outputLatency() / sr * speed;
                        const double endPos = d.pos + dt * speed;
                        const double target = (endPos + latSec) * fileSr + d.st.inputLatency();
                        const double seekEnd = (d.pos + latSec) * fileSr + d.st.inputLatency();
                        if (! d.primed || std::abs (seekEnd - (double) d.feedPos) > 0.03 * fileSr)
                        {
                            const int len = d.st.seekLength();
                            v.start = (juce::int64) std::floor (seekEnd) - len;
                            const auto g0 = v.g0; v.g0 = v.g1; v.rampLen = 0;      // a jump: no glide
                            d.st.seek (v, len, rate); v.g0 = g0;
                            d.feedPos = (juce::int64) std::floor (seekEnd); d.primed = true;
                        }
                        const int nIn = (int) juce::jlimit ((juce::int64) 0, (juce::int64) (n * rate * 2 + 64), (juce::int64) std::floor (target) - d.feedPos);
                        v.start = d.feedPos; v.rampLen = nIn; d.st.process (v, nIn, o, n); d.feedPos += nIn;
                        d.pos = endPos;
                        if (d.loopLen > 0 && d.pos >= d.loopStart + 64 * d.loopLen) { d.pos = wrapLoop (d, d.pos); d.primed = false; }   // keep numbers small
                    }
                    else d.primed = false;
                }
                d.g = want;
                c.pos.store (wrapLoop (d, d.pos));
                // EQ + filter
                setShelf (d.eq[0], 250.0, m.eq[k][0], true); setPeak (d.eq[1], 1000.0, m.eq[k][1]); setShelf (d.eq[2], 4000.0, m.eq[k][2], false);
                for (auto& q : d.eq) if (q.key != 0.0f) q.run (o, n);
                setFilter (d.flt, m.filter[k]); if (std::abs (m.filter[k]) > 0.02f) for (auto& q : d.flt) q.run (o, n);
                // fader + crossfader
                const float x = juce::jlimit (0.0f, 1.0f, m.xfade);
                float xg = k == 0 ? 1.0f - x : x;
                xg = m.cutCurve ? (xg > 0.05f ? 1.0f : xg * 20.0f) : std::sin (xg * juce::MathConstants<float>::halfPi);
                const float g = m.vol[k] * xg; float pk = 0.0f;
                for (int ch = 0; ch < 2; ++ch)
                {
                    for (int i = 0; i < n; ++i) { const float s = o[ch][i] * g; pk = juce::jmax (pk, std::abs (s)); mixBuf.getWritePointer (ch)[i] += s; }
                    if (ctl[(size_t) k].fxOn.load()) fxBuf.addFrom (ch, 0, o[ch], n, g);
                }
                c.level.store (pk); peak = juce::jmax (peak, pk);
            }
            // ---- sampler: pads start on the next beat (quantise) or now
            for (int p = 0; p < numPads; ++p)
                if (padFire[p].exchange (false))
                    if (auto* b = pads[p].load())
                    {
                        auto& v = voices[(size_t) p]; v.b = b; v.pos = 0.0;
                        const double frac = masterBeat - std::floor (masterBeat);
                        v.startIn = quantize.load() && frac > 0.02 ? (juce::int64) std::llround ((1.0 - frac) * 60.0 / masterBpm * sr) : 0;
                    }
            for (auto& v : voices)
            {
                if (v.b == nullptr) continue;
                const double step = v.b->sampleRate / sr; const int len = v.b->audio.getNumSamples();
                for (int i = 0; i < n; ++i)
                {
                    if (v.startIn > 0) { --v.startIn; continue; }
                    const juce::int64 i0 = (juce::int64) v.pos; if (i0 + 1 >= len) { v.b = nullptr; break; }
                    const float fr = (float) (v.pos - (double) i0);
                    for (int ch = 0; ch < 2; ++ch) { const float* src = v.b->audio.getReadPointer (juce::jmin (ch, v.b->audio.getNumChannels() - 1));
                        mixBuf.getWritePointer (ch)[i] += (src[i0] + (src[i0 + 1] - src[i0]) * fr) * m.sampler; }
                    v.pos += step;
                }
            }
            // ---- FX unit (on the decks that send to it)
            if (m.fxAmt > 0.001f) runFx (n, m, masterBpm);
            // ---- out: vocal channel + DJ mix
            for (int i = 0; i < n; ++i)
            {
                const float a = mixBuf.getSample (0, i) * m.master, b2 = mixBuf.getSample (1, i) * m.master;
                l[i] = l[i] * m.vocal + a; r[i] = r[i] * m.vocal + b2;
            }
            outLevel.store (peak);
        }

        void runFx (int n, const Mix& m, double bpm)
        {
            float* fl = fxBuf.getWritePointer (0); float* fr = fxBuf.getWritePointer (1);
            float* ml = mixBuf.getWritePointer (0); float* mr = mixBuf.getWritePointer (1);
            const float wet = m.fxAmt;
            if (m.fx == fxEcho)
            {
                const int len = delay.getNumSamples(), dly = juce::jlimit (1, len - 1, (int) (m.fxBeats * 60.0 / bpm * sr));
                float* dl = delay.getWritePointer (0); float* dr = delay.getWritePointer (1);
                for (int i = 0; i < n; ++i)
                {
                    const int rp = (dPos - dly + len) % len;
                    const float el = dl[rp], er = dr[rp];
                    dl[dPos] = fl[i] + er * 0.55f; dr[dPos] = fr[i] + el * 0.55f;      // ping-pong feedback
                    ml[i] += el * wet; mr[i] += er * wet;
                    dPos = (dPos + 1) % len;
                }
            }
            else if (m.fx == fxReverb)
            {
                reverb.processStereo (fl, fr, n);
                for (int i = 0; i < n; ++i) { ml[i] += fl[i] * wet; mr[i] += fr[i] * wet; }
            }
            else
            {   // flanger: 0.5-6 ms sweep, one cycle per `fxBeats` x 4 beats
                const int len = flange.getNumSamples(); float* bl = flange.getWritePointer (0); float* br = flange.getWritePointer (1);
                const double inc = bpm / 60.0 / (m.fxBeats * 4.0) / sr;
                for (int i = 0; i < n; ++i)
                {
                    bl[fPos] = fl[i]; br[fPos] = fr[i];
                    const double dms = 0.5 + 2.75 * (1.0 + std::sin (fPhase * juce::MathConstants<double>::twoPi));
                    const double d = dms * 0.001 * sr; const double rpos = fPos - d + len; const int i0 = (int) rpos % len; const float f = (float) (rpos - std::floor (rpos));
                    const float yl = bl[i0] + (bl[(i0 + 1) % len] - bl[i0]) * f, yr = br[i0] + (br[(i0 + 1) % len] - br[i0]) * f;
                    ml[i] += (yl - fl[i] * 0.0f) * wet * 0.9f; mr[i] += yr * wet * 0.9f;
                    fPos = (fPos + 1) % len; fPhase += inc; if (fPhase > 1) fPhase -= 1;
                }
            }
        }

        // ---- filters (coefficients only when the setting moves)
        void setShelf (Biquad& q, double f0, float db, bool low)
        {
            const float key = db <= -25.0f ? -60.0f : db;
            if (std::abs (key - q.key) < 0.05f) return;
            q.key = std::abs (key) < 0.05f ? 0.0f : key;
            const double A = std::pow (10.0, key / 40.0), w = juce::MathConstants<double>::twoPi * f0 / sr, cw = std::cos (w), sw = std::sin (w), al = sw / 2 * std::sqrt (2.0);
            const double s = low ? 1.0 : -1.0, a0 = (A + 1) + s * (A - 1) * cw + 2 * std::sqrt (A) * al;
            if (low) { q.b0 = A * ((A + 1) - (A - 1) * cw + 2 * std::sqrt (A) * al) / a0; q.b1 = 2 * A * ((A - 1) - (A + 1) * cw) / a0; q.b2 = A * ((A + 1) - (A - 1) * cw - 2 * std::sqrt (A) * al) / a0; q.a1 = -2 * ((A - 1) + (A + 1) * cw) / a0; q.a2 = ((A + 1) + (A - 1) * cw - 2 * std::sqrt (A) * al) / a0; }
            else { q.b0 = A * ((A + 1) + (A - 1) * cw + 2 * std::sqrt (A) * al) / a0; q.b1 = -2 * A * ((A - 1) + (A + 1) * cw) / a0; q.b2 = A * ((A + 1) + (A - 1) * cw - 2 * std::sqrt (A) * al) / a0; q.a1 = 2 * ((A - 1) - (A + 1) * cw) / a0; q.a2 = ((A + 1) - (A - 1) * cw - 2 * std::sqrt (A) * al) / a0; }
        }
        void setPeak (Biquad& q, double f0, float db)
        {
            const float key = db <= -25.0f ? -60.0f : db;
            if (std::abs (key - q.key) < 0.05f) return;
            q.key = std::abs (key) < 0.05f ? 0.0f : key;
            const double A = std::pow (10.0, key / 40.0), w = juce::MathConstants<double>::twoPi * f0 / sr, al = std::sin (w) / (2 * 0.7), cw = std::cos (w), a0 = 1 + al / A;
            q.b0 = (1 + al * A) / a0; q.b1 = -2 * cw / a0; q.b2 = (1 - al * A) / a0; q.a1 = -2 * cw / a0; q.a2 = (1 - al / A) / a0;
        }
        void setFilter (std::array<Biquad, 2>& f, float x)
        {
            if (std::abs (x - f[0].key) < 0.002f) return;
            f[0].key = x;
            const bool lp = x < 0; const double t = std::abs (x);
            const double fc = lp ? 20000.0 * std::pow (150.0 / 20000.0, t) : 20.0 * std::pow (6000.0 / 20.0, t);
            const double w = juce::MathConstants<double>::twoPi * juce::jlimit (20.0, 0.45 * sr, fc) / sr, cw = std::cos (w), al = std::sin (w) / (2 * 0.9), a0 = 1 + al;
            for (auto& q : f)
            {
                if (lp) { q.b0 = (1 - cw) / 2 / a0; q.b1 = (1 - cw) / a0; q.b2 = (1 - cw) / 2 / a0; }
                else    { q.b0 = (1 + cw) / 2 / a0; q.b1 = -(1 + cw) / a0; q.b2 = (1 + cw) / 2 / a0; }
                q.a1 = -2 * cw / a0; q.a2 = (1 - al) / a0;
            }
            f[1].key = x;
        }
    };

    // ---------------------------------------------------------------- DJ controller mapping (MIDI)
    // Bindings from a MIDI control (CC or note, channel 1-16 or any) to a DJ control. Factory presets use generic
    // two-deck layouts (no brand names); MIDI learn binds the next control you move. Saved / loaded as JSON files.
    // The audio thread looks bindings up in flat tables (no allocation); the message thread rebuilds and swaps them.
    struct DjMidiMap
    {
        enum Kind { button = 0, absolute = 1, relative = 2 };
        struct Target { const char* id; const char* name; int kind; const char* param; };
        static const std::vector<Target>& targets()
        {
            static const std::vector<Target> t = [] {
                std::vector<Target> v;
                static const char* deckIds[2][24] = {
                    { "a.play", "a.cue", "a.sync", "a.loop", "a.load", "a.fx", "a.hot1", "a.hot2", "a.hot3", "a.hot4", "a.nudgeDown", "a.nudgeUp", "a.jog", "a.vol", "a.pitch", "a.lo", "a.mid", "a.hi", "a.filter" },
                    { "b.play", "b.cue", "b.sync", "b.loop", "b.load", "b.fx", "b.hot1", "b.hot2", "b.hot3", "b.hot4", "b.nudgeDown", "b.nudgeUp", "b.jog", "b.vol", "b.pitch", "b.lo", "b.mid", "b.hi", "b.filter" } };
                static const char* deckNames[2][24] = {
                    { "Deck A play / pause", "Deck A cue (back to bar 1)", "Deck A sync", "Deck A loop 4 beats", "Deck A load next up", "Deck A FX send", "Deck A hot cue 1", "Deck A hot cue 2", "Deck A hot cue 3", "Deck A hot cue 4", "Deck A nudge slower", "Deck A nudge faster", "Deck A jog wheel", "Deck A volume", "Deck A pitch", "Deck A EQ low", "Deck A EQ mid", "Deck A EQ high", "Deck A filter" },
                    { "Deck B play / pause", "Deck B cue (back to bar 1)", "Deck B sync", "Deck B loop 4 beats", "Deck B load next up", "Deck B FX send", "Deck B hot cue 1", "Deck B hot cue 2", "Deck B hot cue 3", "Deck B hot cue 4", "Deck B nudge slower", "Deck B nudge faster", "Deck B jog wheel", "Deck B volume", "Deck B pitch", "Deck B EQ low", "Deck B EQ mid", "Deck B EQ high", "Deck B filter" } };
                static const char* deckParams[2][7] = { { "dj_a_vol", "dj_a_pitch", "dj_a_lo", "dj_a_mid", "dj_a_hi", "dj_a_filter" }, { "dj_b_vol", "dj_b_pitch", "dj_b_lo", "dj_b_mid", "dj_b_hi", "dj_b_filter" } };
                for (int k = 0; k < 2; ++k)
                    for (int i = 0; i < 19; ++i)
                        v.push_back ({ deckIds[k][i], deckNames[k][i], i < 12 ? button : i == 12 ? relative : absolute, i >= 13 ? deckParams[k][i - 13] : nullptr });
                v.push_back ({ "xfade", "Crossfader", absolute, "dj_xfade" });
                v.push_back ({ "fxAmt", "FX amount", absolute, "dj_fx_amt" });
                v.push_back ({ "sampler", "Sampler level", absolute, "dj_sampler" });
                static const char* padIds[8] = { "pad1", "pad2", "pad3", "pad4", "pad5", "pad6", "pad7", "pad8" };
                static const char* padNames[8] = { "Sampler pad 1", "Sampler pad 2", "Sampler pad 3", "Sampler pad 4", "Sampler pad 5", "Sampler pad 6", "Sampler pad 7", "Sampler pad 8" };
                for (int i = 0; i < 8; ++i) v.push_back ({ padIds[i], padNames[i], button, nullptr });
                v.push_back ({ "automix", "Automix on / off", button, nullptr });
                return v; }();
            return t;
        }
        static int targetIndex (const juce::String& id) { const auto& t = targets(); for (size_t i = 0; i < t.size(); ++i) if (id == t[i].id) return (int) i; return -1; }

        struct Binding { int kind = 0; int ch = 0; int num = 0; juce::String target; };   // kind 0 = CC, 1 = note; ch 0 = any
        juce::String name;
        std::vector<Binding> bindings;

        // flat table: [kind][channel 0-15][number] -> target index + 1 (0 = none)
        struct Table { std::array<std::int16_t, 2 * 16 * 128> t {}; };
        Table build() const
        {
            Table tb;
            for (auto& b : bindings)
            {
                const int ti = targetIndex (b.target); if (ti < 0 || b.num < 0 || b.num > 127) continue;
                for (int c = 0; c < 16; ++c) if (b.ch == 0 || b.ch == c + 1) tb.t[(size_t) ((b.kind & 1) * 2048 + c * 128 + b.num)] = (std::int16_t) (ti + 1);
            }
            return tb;
        }
        static int lookup (const Table& tb, int kind, int ch1, int num)
        {
            if (ch1 < 1 || ch1 > 16 || num < 0 || num > 127) return -1;
            return tb.t[(size_t) ((kind & 1) * 2048 + (ch1 - 1) * 128 + num)] - 1;
        }
        // learn: replaces whatever this control or this target did before
        void bind (int kind, int ch, int num, const juce::String& target)
        {
            bindings.erase (std::remove_if (bindings.begin(), bindings.end(), [&] (const Binding& b)
                { return b.target == target || (b.kind == kind && b.num == num && (b.ch == ch || b.ch == 0 || ch == 0)); }), bindings.end());
            bindings.push_back ({ kind, ch, num, target });
        }
        void unbind (const juce::String& target) { bindings.erase (std::remove_if (bindings.begin(), bindings.end(), [&] (const Binding& b) { return b.target == target; }), bindings.end()); }

        juce::var toVar() const
        {
            auto* o = new juce::DynamicObject(); o->setProperty ("name", name); o->setProperty ("format", "Billet Audio Works DJ map 1");
            juce::Array<juce::var> a;
            for (auto& b : bindings) { auto* x = new juce::DynamicObject(); x->setProperty ("type", b.kind ? "note" : "cc"); x->setProperty ("ch", b.ch); x->setProperty ("num", b.num); x->setProperty ("target", b.target); a.add (juce::var (x)); }
            o->setProperty ("bindings", a);
            return juce::var (o);
        }
        static DjMidiMap fromVar (const juce::var& v)
        {
            DjMidiMap m; m.name = v.getProperty ("name", "Custom").toString();
            if (auto* a = v.getProperty ("bindings", {}).getArray())
                for (auto& x : *a)
                {
                    Binding b; b.kind = x.getProperty ("type", "cc").toString() == "note" ? 1 : 0; b.ch = juce::jlimit (0, 16, (int) x.getProperty ("ch", 0));
                    b.num = (int) x.getProperty ("num", -1); b.target = x.getProperty ("target", {}).toString();
                    if (targetIndex (b.target) >= 0 && b.num >= 0 && b.num < 128) m.bindings.push_back (b);
                }
            return m;
        }
        bool save (const juce::File& f) const { f.getParentDirectory().createDirectory(); return f.replaceWithText (juce::JSON::toString (toVar(), false)); }
        static bool load (const juce::File& f, DjMidiMap& out)
        {
            const auto v = juce::JSON::parse (f); if (! v.isObject()) return false;
            out = fromVar (v); if (out.name.isEmpty()) out.name = f.getFileNameWithoutExtension();
            return true;
        }

        // Factory layouts (generic; if your controller sends other numbers, use MIDI learn)
        static juce::StringArray presetNames() { return { "2-deck controller (standard layout)", "2-deck controller (one channel)", "Mixer + pad controller" }; }
        static DjMidiMap preset (int i)
        {
            DjMidiMap m; m.name = presetNames()[juce::jlimit (0, 2, i)];
            auto deck = [&] (int k, int ch, int noteBase, int ccBase)
            {
                const char* p = k == 0 ? "a." : "b.";
                const std::pair<const char*, int> notes[] = { { "play", 0 }, { "cue", 1 }, { "sync", 2 }, { "loop", 3 }, { "load", 4 }, { "fx", 5 }, { "hot1", 6 }, { "hot2", 7 }, { "hot3", 8 }, { "hot4", 9 }, { "nudgeDown", 10 }, { "nudgeUp", 11 } };
                for (auto& [t, o] : notes) m.bindings.push_back ({ 1, ch, noteBase + o, juce::String (p) + t });
                const std::pair<const char*, int> ccs[] = { { "vol", 0 }, { "pitch", 1 }, { "lo", 2 }, { "mid", 3 }, { "hi", 4 }, { "filter", 5 }, { "jog", 6 } };
                for (auto& [t, o] : ccs) m.bindings.push_back ({ 0, ch, ccBase + o, juce::String (p) + t });
            };
            if (i == 0)
            {   // deck A on channel 1, deck B on channel 2, same numbers on each; mixer section on channel 3
                deck (0, 1, 0x10, 0x10); deck (1, 2, 0x10, 0x10);
                m.bindings.push_back ({ 0, 3, 0x08, "xfade" }); m.bindings.push_back ({ 0, 3, 0x09, "fxAmt" }); m.bindings.push_back ({ 0, 3, 0x0A, "sampler" });
                for (int p = 0; p < 8; ++p) m.bindings.push_back ({ 1, 3, 0x24 + p, "pad" + juce::String (p + 1) });
                m.bindings.push_back ({ 1, 3, 0x30, "automix" });
            }
            else if (i == 1)
            {   // everything on channel 1: deck A notes from 0x20, deck B from 0x40; CCs A from 0x20, B from 0x30
                deck (0, 1, 0x20, 0x20); deck (1, 1, 0x40, 0x30);
                m.bindings.push_back ({ 0, 1, 0x40, "xfade" }); m.bindings.push_back ({ 0, 1, 0x41, "fxAmt" }); m.bindings.push_back ({ 0, 1, 0x42, "sampler" });
                for (int p = 0; p < 8; ++p) m.bindings.push_back ({ 1, 1, 0x60 + p, "pad" + juce::String (p + 1) });
                m.bindings.push_back ({ 1, 1, 0x70, "automix" });
            }
            else
            {   // a 2-channel mixer (faders / EQ / crossfader as CCs on channel 1) + a pad grid (notes 36-51 on channel 10)
                const char* mix[] = { "a.vol", "b.vol", "a.lo", "b.lo", "a.mid", "b.mid", "a.hi", "b.hi", "a.filter", "b.filter", "xfade", "fxAmt" };
                for (int c = 0; c < 12; ++c) m.bindings.push_back ({ 0, 1, 1 + c, mix[c] });
                const char* pads[] = { "a.play", "a.cue", "a.sync", "a.loop", "b.play", "b.cue", "b.sync", "b.loop", "pad1", "pad2", "pad3", "pad4", "pad5", "pad6", "pad7", "pad8" };
                for (int n = 0; n < 16; ++n) m.bindings.push_back ({ 1, 10, 36 + n, pads[n] });
            }
            return m;
        }
        // 0..127 -> 0..1 for an absolute control, with 64 landing exactly on the control's default (centre detent)
        static float toNorm (int v, float defNorm)
        {
            v = juce::jlimit (0, 127, v);
            if (v == 64) return defNorm;
            return v < 64 ? defNorm * (float) v / 64.0f : defNorm + (1.0f - defNorm) * (float) (v - 64) / 63.0f;
        }
        // relative (jog) CC: 1..63 = forwards that many steps, 65..127 = backwards (two's complement); 64 / 0 = none
        static int relSteps (int v) { return v == 0 || v == 64 ? 0 : v < 64 ? v : v - 128; }
    };
}}
