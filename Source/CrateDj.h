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

        void processChunk (float* l, float* r, int n, const Mix& m, const Clock& clk)
        {
            const double dt = n / sr;
            // ---- the master clock: the DAW while it plays, otherwise the master deck, otherwise our own
            double masterBpm = clk.dawPlaying ? clk.dawBpm : 0.0, masterBeat = clk.dawPlaying ? clk.dawPpq : 0.0;
            const int md = master.load();
            if (! clk.dawPlaying && md >= 0 && decks[(size_t) md].beat != nullptr && ctl[(size_t) md].playing.load())
            {
                const auto& d = decks[(size_t) md];
                masterBpm = d.beat->a.bpm * (1.0 + m.pitch[md]); masterBeat = beatsAt (*d.beat, wrapLoop (d, d.pos));
            }
            if (masterBpm <= 0) { masterBpm = 120.0; masterBeat = clockPpq; }
            clockPpq += dt * masterBpm / 60.0;

            mixBuf.clear (0, n); fxBuf.clear (0, n);
            float peak = 0.0f;
            for (int k = 0; k < 2; ++k)
            {
                auto& d = decks[(size_t) k]; auto& c = ctl[(size_t) k];
                d.buf.clear (0, n);
                if (c.loadSerial.load() != d.serial)
                {   // a new track on this deck: start from its first downbeat
                    d.serial = c.loadSerial.load(); d.beat = c.beat.load(); d.primed = false; d.loopLen = 0; d.g = { 1, 1, 1, 1 };
                    d.pos = d.beat != nullptr ? d.beat->a.downbeatSec : 0.0;
                }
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
                double tempo = srcBpm * (1.0 + m.pitch[k]);
                const bool synced = c.sync.load() && md != k;
                if (synced) tempo = masterBpm;
                double speed = tempo / srcBpm * (1.0 + 0.04 * c.bend.load());
                if (synced && c.playing.load() && b.a.bpm > 0)
                {   // phase: pull gently onto the master's beat
                    double ph = beatsAt (b, wrapLoop (d, d.pos)) - masterBeat; ph -= std::round (ph);
                    if (std::abs (ph) > 0.25) { d.pos -= ph * 60.0 / srcBpm; d.primed = false; }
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
}}
