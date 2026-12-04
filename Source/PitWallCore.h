#pragma once
// The Pit Wall: automatic gain staging that behaves like an engineer riding a plain volume fader.
//  - It only ever changes the gain. No compressor, no limiter, no saturation: every sample is multiplied by one smooth
//    gain value, so the sound itself is never coloured. Move speed is capped in dB per second, so there's no pumping.
//  - Level reading: VU-style RMS (300 ms window, both channels), the number gain staging is done to (-18 dBFS RMS
//    is the classic "0 VU" for plug-ins that model hardware). Peaks are watched too.
//  - Two modes:
//      SET   - listens while you play (LEVEL IT), then holds one fixed gain for the whole track, like clip gain.
//      RIDE  - keeps riding the fader toward the target as the material changes, at the speed you pick.
//  - Peak guard: the gain is never set higher than what keeps the loudest peak heard so far under Peak Ceiling (-6 dBFS
//    by default). It's a cap on the fader, not a limiter: nothing is squashed.
//  - Gate: below the gate level (silence, breaths, bleed) the fader holds still, so gaps never get pulled up.
//  - Freeze: while frozen (a painted freeze spot), the fader holds still.
//  - Sleep: in SET mode, once the gain is learned and locked, measuring stops and only the fixed gain runs.
// Everything at its defaults with the unit OFF passes the sound through bit-exact.
#include <juce_dsp/juce_dsp.h>
#include <algorithm>
#include <cmath>
#include <vector>

namespace SolutionDSP
{
    class PitWallCore
    {
    public:
        enum class Mode { Set = 0, Ride = 1 };

        // Speed presets per material: how fast the fader may move (dB per second) and how long the level reading looks
        // back (seconds). Slower for full mixes and vocals, quicker for drums and loops.
        struct Speed { const char* name; float dbPerSec; float lookSec; };
        static const std::vector<Speed>& speeds()
        {
            static const std::vector<Speed> s = {
                { "Vocal",    3.0f, 1.5f }, { "Drums",    6.0f, 0.8f }, { "Bass",     3.0f, 1.2f },
                { "Keys / Pads", 2.0f, 2.0f }, { "Guitar",   3.0f, 1.5f }, { "Full mix", 1.0f, 3.0f },
                { "Dialogue", 4.0f, 1.0f }, { "Custom",   3.0f, 1.5f } };
            return s;
        }

        struct Params
        {
            bool on = false;
            Mode mode = Mode::Set;
            float targetDb = -18.0f;     // RMS target, dBFS (-30 .. -6)
            float ceilingDb = -6.0f;     // peak ceiling, dBFS (-20 .. 0)
            float gateDb = -50.0f;       // below this RMS the fader holds (-80 .. -20)
            float dbPerSec = 3.0f;       // fader speed (0.2 .. 24)
            float lookSec = 1.5f;        // level window (0.3 .. 5)
            float rangeDb = 24.0f;       // most it will move either way (3 .. 36)
            float trimDb = 0.0f;         // your own offset on top (-12 .. +12)
            bool freeze = false;         // hold the fader where it is
            bool learn = false;          // SET mode: listening (LEVEL IT pressed)
            // Link group: the other tracks in this group (their long-window mean squares summed, their loudest
            // remembered peak). When set, every track in the group levels to the group's combined level, so they all
            // get the same fader move and the kit keeps its internal balance.
            bool grouped = false;
            double groupOtherMs = 0.0;   // sum of the other members' mean squares (linear)
            float groupOtherPeak = 0.0f; // max of the other members' peaks (linear)
        };

        static float rmsToDb (double meanSquare) { return meanSquare > 1e-12 ? (float) (10.0 * std::log10 (meanSquare)) : -120.0f; }

        void prepare (double sampleRate)
        {
            fs = sampleRate;
            reset();
        }
        void reset()
        {
            vuMs = 0.0; longMs = 0.0; peakHeld = 0.0f; guardPeak = 0.0f; gainDb = 0.0f; curGain = 1.0f; learnedDb = 0.0f;
            learnSum = 0.0; learnN = 0.0; learnPeak = 0.0f; locked = false; asleep = false; lastRms = -120.0f; lastPeak = -120.0f;
        }

        // The fixed gain SET mode holds (dB), and whether it's locked in.
        float getGainDb() const        { return gainDb; }
        float getRmsDb() const         { return lastRms; }       // input level (before the fader), VU window
        float getOutRmsDb() const      { return lastRms + gainDb; }
        float getPeakDb() const        { return lastPeak; }
        bool isLocked() const          { return locked; }
        bool isAsleep() const          { return asleep; }
        double getLongMs() const       { return longMs; }        // long-window mean square of the input (link groups)
        float getGuardPeak() const     { return guardPeak; }     // remembered input peak, linear (link groups)
        // Restore a learned SET gain (from the saved session): it's locked and the unit goes to sleep.
        void setLockedGain (float db)  { gainDb = learnedDb = db; curGain = juce::Decibels::decibelsToGain (db); locked = true; }
        void unlock()                  { locked = false; asleep = false; learnSum = 0.0; learnN = 0.0; learnPeak = 0.0f; }
        void release()                 { unlock(); gainDb = learnedDb = 0.0f; curGain = 1.0f; }   // back to a flat fader (nothing learned)

        // The gain that puts this RMS at the target, capped by the ceiling for this peak and by the range.
        static float neededGainDb (float rmsDb, float peakDb, const Params& p)
        {
            float g = p.targetDb - rmsDb;
            if (peakDb > -119.0f) g = std::min (g, p.ceilingDb - peakDb);
            return juce::jlimit (-p.rangeDb, p.rangeDb, g);
        }

        void process (float* L, float* R, int n, const Params& p)
        {
            if (! p.on) { asleep = false; return; }
            const double vuA = std::exp (-1.0 / (0.3 * fs));                       // VU: 300 ms
            const double lgA = std::exp (-1.0 / (std::max (0.3f, p.lookSec) * fs));
            const float relA = (float) std::exp (-1.0 / (1.5 * fs));               // peak memory release (for the meter)
            const float guardA = (float) std::exp (-1.0 / (30.0 * fs));            // the ceiling guard remembers peaks for ~30 s
            const float maxStep = std::max (0.05f, p.dbPerSec) / (float) fs;        // dB per sample

            if (p.mode == Mode::Set && locked && ! p.learn)
            {   // Asleep: no measuring, just the fixed fader (still glides if the trim moved).
                asleep = true;
                const float want = learnedDb + p.trimDb;
                for (int i = 0; i < n; ++i)
                {
                    const float d = want - gainDb; gainDb += juce::jlimit (-maxStep * 4.0f, maxStep * 4.0f, d);
                    const float g = juce::Decibels::decibelsToGain (gainDb);
                    L[i] *= g; if (R) R[i] *= g;
                }
                return;
            }
            asleep = false;
            if (p.learn && locked) unlock();

            for (int i = 0; i < n; ++i)
            {
                const float l = L[i], r = R ? R[i] : l;
                const double ms = 0.5 * ((double) l * l + (double) r * r);
                vuMs = vuA * vuMs + (1.0 - vuA) * ms;
                longMs = lgA * longMs + (1.0 - lgA) * ms;
                const float pk = std::max (std::abs (l), std::abs (r));
                peakHeld = std::max (pk, peakHeld * relA); guardPeak = std::max (pk, guardPeak * guardA);

                const double levelMs = p.grouped ? longMs + p.groupOtherMs : longMs;       // a link group levels as one
                const float rmsDb = rmsToDb (levelMs);
                const bool loud = rmsDb > p.gateDb;
                if (p.mode == Mode::Set)
                {
                    if (p.learn && loud)
                    {
                        learnSum += p.grouped ? ms + p.groupOtherMs : ms; learnN += 1.0;
                        learnPeak = std::max (learnPeak, p.grouped ? std::max (pk, p.groupOtherPeak) : pk);
                    }
                    // While learning, the fader already heads to where it'll land, so you hear it as it learns.
                    if (p.learn && learnN > fs * 0.5)
                    {
                        const float want = neededGainDb (rmsToDb (learnSum / learnN), juce::Decibels::gainToDecibels (learnPeak, -120.0f), p);
                        learnedDb = want;
                        const float d = (want + p.trimDb) - gainDb; gainDb += juce::jlimit (-maxStep, maxStep, d);
                    }
                }
                else if (loud && ! p.freeze)
                {
                    const float gp = p.grouped ? std::max (guardPeak, p.groupOtherPeak) : guardPeak;
                    const float want = neededGainDb (rmsDb, juce::Decibels::gainToDecibels (gp, -120.0f), p) + p.trimDb;
                    const float d = want - gainDb; gainDb += juce::jlimit (-maxStep, maxStep, d);
                }
                const float g = juce::Decibels::decibelsToGain (gainDb);
                L[i] = l * g; if (R) R[i] = r * g;
            }
            lastRms = rmsToDb (vuMs); lastPeak = juce::Decibels::gainToDecibels (peakHeld, -120.0f);
        }

        // SET mode: LEVEL IT released -> lock what was learned (needs at least half a second of real signal).
        bool finishLearning()
        {
            if (learnN < fs * 0.5) return false;
            locked = true; return true;
        }
        float getLearnedDb() const { return learnedDb; }
        double secondsLearned() const { return learnN / fs; }

        // Offline: the one gain (dB) that stages a whole file - used by the right-click menu, the standalone app and the
        // watch folder. RMS over the parts above the gate, capped so the file's loudest peak stays under the ceiling.
        static float gainForBuffer (const juce::AudioBuffer<float>& b, double sampleRate, const Params& p)
        {
            const int nc = b.getNumChannels(), n = b.getNumSamples(); if (nc == 0 || n == 0) return 0.0f;
            const int win = std::max (1, (int) (0.3 * sampleRate));
            double sum = 0.0, cnt = 0.0; float peak = 0.0f;
            for (int s0 = 0; s0 < n; s0 += win)
            {
                const int m = std::min (win, n - s0); double ms = 0.0;
                for (int c = 0; c < nc; ++c) { const float* x = b.getReadPointer (c, s0); for (int i = 0; i < m; ++i) { ms += (double) x[i] * x[i]; peak = std::max (peak, std::abs (x[i])); } }
                ms /= (double) m * nc;
                if (rmsToDb (ms) > p.gateDb) { sum += ms * m; cnt += m; }
            }
            if (cnt <= 0.0) return 0.0f;
            return neededGainDb (rmsToDb (sum / cnt), juce::Decibels::gainToDecibels (peak, -120.0f), p) + p.trimDb;
        }

    private:
        double fs = 48000.0, vuMs = 0.0, longMs = 0.0, learnSum = 0.0, learnN = 0.0;
        float peakHeld = 0.0f, guardPeak = 0.0f, gainDb = 0.0f, curGain = 1.0f, learnedDb = 0.0f, learnPeak = 0.0f, lastRms = -120.0f, lastPeak = -120.0f;
        bool locked = false, asleep = false;
    };
}
