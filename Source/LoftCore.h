#pragma once
// The Loft: vertical elevation and the silky air engine.
//  - Elevation: pinna cues for height. The pinna notch slides up (about 7 kHz level -> 10.6 kHz overhead) and the
//    "above" directional band near 8 kHz lifts as the source rises (Blauert's directional bands); below the
//    horizon the notch drops and the low mids thicken a little.
//  - Ceiling: the first ceiling bounce from an image source above the ceiling. The reflected path is longer by
//    sqrt(dh^2 + (2H - hs - hl)^2) - sqrt(dh^2 + (hs - hl)^2); it arrives darker (6 kHz) and softer (spreading + the
//    ceiling's absorption). Ceiling Tail adds the floor-to-ceiling flutter: a damped comb at 2H / c, diffused.
//  - Air: a warm-gold air-band tube stage. The band above Air Freq goes through an asymmetric tube curve (even
//    harmonics) and is added back on top, for open top end.
//  - Smooth: a sibilance watch on 5-9 kHz. When an "s" pokes out it holds the air back and dips that band
//    (up to about -6 dB), so the sheen never turns brittle.
//  - Spread: width of the processed sound (mid/side). Mix: dry/wet.
// Everything at its default (0°, no ceiling, no air, no smooth, 100% spread) passes the sound through unchanged.
#include <juce_dsp/juce_dsp.h>
#include <vector>
#include <cmath>
#include "Dialogue.h"

namespace SolutionDSP
{
    class LoftCore
    {
    public:
        struct Params
        {
            float elevDeg = 0.0f;        // -30 .. +90
            float ceilingH = 4.0f;       // metres, 2 .. 20
            float ceilingMix = 0.0f;     // 0 .. 1
            float tail = 0.0f;           // 0 .. 1
            float air = 0.0f;            // 0 .. 1
            float airHz = 12000.0f;      // 6 k .. 20 k
            float smooth = 0.0f;         // 0 .. 1
            float spread = 1.0f;         // 0 .. 2
            float mix = 1.0f;            // 0 .. 1
        };

        // Path-length difference of the ceiling bounce (metres). Listener at hl, source at hs, horizontal distance dh, ceiling H.
        static float ceilingPathDifference (float dh, float hs, float hl, float H)
        {
            const float up = std::max (0.05f, 2.0f * H - hs - hl);
            return std::sqrt (dh * dh + up * up) - std::sqrt (dh * dh + (hs - hl) * (hs - hl));
        }
        // Pinna notch centre (Hz) for an elevation in degrees.
        static float notchHz (float elevDeg) { return 7000.0f + 40.0f * juce::jlimit (-30.0f, 90.0f, elevDeg); }

        void prepare (double fs, int)
        {
            sampleRate = fs;
            line.assign ((size_t) (fs * 0.25) + 4, 0.0f);       // ceiling bounce: up to 250 ms
            for (auto& c : comb) c.assign ((size_t) (fs * 0.14) + 4, 0.0f);   // 2 x 20 m / 343 = 117 ms
            for (int k = 0; k < 2; ++k) for (int s = 0; s < 2; ++s) ap[k][s].assign ((size_t) (fs * 0.02) + 4, 0.0f);
            reset();
        }
        void reset()
        {
            std::fill (line.begin(), line.end(), 0.0f); for (auto& c : comb) std::fill (c.begin(), c.end(), 0.0f);
            for (auto& a : ap) for (auto& s : a) std::fill (s.begin(), s.end(), 0.0f);
            wp = cwp = 0; apw[0][0] = apw[0][1] = apw[1][0] = apw[1][1] = 0;
            for (auto* f : { notch, above, below, airHp, sibBp, ceilLp, combLp }) for (int c = 0; c < 2; ++c) f[c].clear();
            sibEnv = broadEnv = 0; lastKey = -1e9f; reduction = 0;
        }

        void process (float* l, float* r, int n, const Params& p)
        {
            const float elev = juce::jlimit (-30.0f, 90.0f, p.elevDeg);
            const bool elevOn = std::abs (elev) > 0.5f, ceilOn = p.ceilingMix > 0.0005f, airOn = p.air > 0.0005f, smoothOn = p.smooth > 0.0005f;
            const bool spreadOn = std::abs (p.spread - 1.0f) > 0.001f;
            if (! elevOn && ! ceilOn && ! airOn && ! smoothOn && ! spreadOn) { reduction = 0; return; }

            const float key = elev * 1.0e4f + p.airHz + p.ceilingH * 7.0f;
            if (key != lastKey)
            {
                lastKey = key;
                const float up = std::max (0.0f, elev) / 90.0f, down = std::max (0.0f, -elev) / 30.0f;
                for (int c = 0; c < 2; ++c)
                {
                    notch[c].set (2, sampleRate, notchHz (elev), 3.0, -9.0 * (std::abs (elev) / 90.0 + down * 0.3));
                    above[c].set (2, sampleRate, 8000.0, 1.2, 4.5 * up);
                    below[c].set (2, sampleRate, 450.0, 0.9, 2.5 * down);
                    airHp[c].set (1, sampleRate, juce::jlimit (6000.0f, 20000.0f, p.airHz), 0.707);
                    ceilLp[c].set (0, sampleRate, 6000.0, 0.707);
                    combLp[c].set (0, sampleRate, 4500.0, 0.6);
                }
                for (int c = 0; c < 2; ++c) setBandPass (sibBp[c], sampleRate, 6500.0, 0.9);
                // ceiling geometry: listener ears 1.2 m up, source 2 m away horizontally, raised by the elevation
                const float hl = 1.2f, hs = juce::jlimit (0.1f, p.ceilingH - 0.05f, hl + 2.0f * std::tan (juce::degreesToRadians (juce::jlimit (-30.0f, 75.0f, elev))));
                const float dh = 2.0f, r1 = std::sqrt (dh * dh + (hs - hl) * (hs - hl)), dr = ceilingPathDifference (dh, hs, hl, p.ceilingH);
                ceilDelay = juce::jlimit (1.0, (double) line.size() - 4.0, dr / 343.0 * sampleRate);
                ceilGain = 0.72f * r1 / (r1 + dr);
                combDelay = juce::jlimit (8.0, (double) comb[0].size() - 4.0, 2.0 * p.ceilingH / 343.0 * sampleRate);
            }
            const float fb = 0.86f * p.tail, aRel = (float) std::exp (-1.0 / (0.060 * sampleRate)), aAtt = (float) std::exp (-1.0 / (0.001 * sampleRate));
            const float bRel = (float) std::exp (-1.0 / (0.120 * sampleRate));
            const int L = (int) line.size(), C = (int) comb[0].size();
            const float tubeK = 1.5f + 5.0f * p.air, bias = 0.18f, tubeNorm = 1.0f / std::tanh (tubeK);
            for (int i = 0; i < n; ++i)
            {
                const float in[2] = { l[i], r[i] };
                float w[2] = { in[0], in[1] };
                if (elevOn) for (int c = 0; c < 2; ++c) w[c] = (float) below[c].run (above[c].run (notch[c].run (w[c])));

                // ---- smooth: sibilance watch (always measured on the input)
                float sib[2] = { (float) sibBp[0].run (in[0]), (float) sibBp[1].run (in[1]) };
                const float sAbs = 0.5f * (std::abs (sib[0]) + std::abs (sib[1])), bAbs = 0.5f * (std::abs (in[0]) + std::abs (in[1]));
                sibEnv = sAbs > sibEnv ? aAtt * sibEnv + (1 - aAtt) * sAbs : aRel * sibEnv + (1 - aRel) * sAbs;
                broadEnv = bAbs > broadEnv ? aAtt * broadEnv + (1 - aAtt) * bAbs : bRel * broadEnv + (1 - bRel) * bAbs;
                const float ratio = sibEnv / (broadEnv + 1e-5f);
                const float red = smoothOn ? p.smooth * juce::jlimit (0.0f, 1.0f, (ratio - 0.35f) * 3.0f) : 0.0f;
                reduction = 0.999f * reduction + 0.001f * red;
                if (smoothOn) for (int c = 0; c < 2; ++c) w[c] -= sib[c] * red * 0.5f;

                // ---- air: the band above Air Freq through the tube, added back on top
                if (airOn)
                    for (int c = 0; c < 2; ++c)
                    {
                        const float band = (float) airHp[c].run (in[c]);
                        const float tube = (std::tanh (tubeK * (band + bias)) - std::tanh (tubeK * bias)) * tubeNorm;   // asymmetric: even harmonics
                        w[c] += p.air * (1.0f - red) * (0.9f * band + 0.35f * tube);
                    }

                // ---- ceiling: first bounce + floor-to-ceiling flutter
                if (ceilOn)
                {
                    const float m = 0.5f * (w[0] + w[1]);
                    line[(size_t) wp] = m;
                    auto tap = [&] (double d) { double rp = wp - d; while (rp < 0) rp += L; const int i0 = (int) rp, i1 = (i0 + 1) % L; const float fr = (float) (rp - i0);
                                               return line[(size_t) i0] + fr * (line[(size_t) i1] - line[(size_t) i0]); };
                    float ce[2];
                    for (int c = 0; c < 2; ++c)
                    {
                        const float bounce = (float) ceilLp[c].run (tap (ceilDelay * (c ? 1.03 : 0.97))) * ceilGain;
                        // flutter comb (darkened every pass) -> two short allpasses to diffuse it
                        const int rd = (int) (cwp - combDelay * (c ? 1.021 : 0.979) + C * 2) % C;
                        const float fbk = (float) combLp[c].run (comb[(size_t) c][(size_t) rd]);
                        comb[(size_t) c][(size_t) cwp] = bounce + fbk * fb;
                        float t = fbk * p.tail;
                        for (int k = 0; k < 2; ++k)
                        {
                            auto& buf = ap[k][c]; const int len = (int) buf.size(), dl = (int) ((k ? 0.0071 : 0.0113) * sampleRate * (c ? 1.07 : 1.0));
                            int& pw = apw[k][c]; const float d = buf[(size_t) ((pw - dl + len) % len)];
                            const float v = t + 0.6f * d; buf[(size_t) pw] = v; t = d - 0.6f * v; pw = (pw + 1) % len;
                        }
                        ce[c] = bounce + t;
                    }
                    for (int c = 0; c < 2; ++c) w[c] += p.ceilingMix * ce[c];
                    wp = (wp + 1) % L; cwp = (cwp + 1) % C;
                }

                // ---- spread (mid/side of the processed sound), then dry/wet
                if (spreadOn) { const float mid = 0.5f * (w[0] + w[1]), side = 0.5f * (w[0] - w[1]) * p.spread; w[0] = mid + side; w[1] = mid - side; }
                l[i] = in[0] + (w[0] - in[0]) * p.mix;
                r[i] = in[1] + (w[1] - in[1]) * p.mix;
            }
        }

        float smoothReduction() const { return reduction; }          // 0..1, how hard Smooth is holding the air back
        double ceilingDelayMs() const { return ceilDelay / sampleRate * 1000.0; }

    private:
        static void setBandPass (DBiquad& f, double fs, double fc, double q)
        {   // RBJ band-pass, 0 dB peak gain (not one of DBiquad's built-in types)
            const double w = juce::MathConstants<double>::twoPi * std::min (fc, 0.45 * fs) / fs, al = std::sin (w) / (2.0 * q), d0 = 1.0 + al;
            f.b0 = al / d0; f.b1 = 0.0; f.b2 = -al / d0; f.a1 = -2.0 * std::cos (w) / d0; f.a2 = (1.0 - al) / d0;
        }
        double sampleRate = 48000.0, ceilDelay = 1.0, combDelay = 8.0;
        float ceilGain = 0.0f, sibEnv = 0, broadEnv = 0, lastKey = -1e9f, reduction = 0;
        std::vector<float> line; std::vector<float> comb[2]; std::vector<float> ap[2][2];
        int wp = 0, cwp = 0, apw[2][2] {};
        DBiquad notch[2], above[2], below[2], airHp[2], sibBp[2], ceilLp[2], combLp[2];
    };
}
