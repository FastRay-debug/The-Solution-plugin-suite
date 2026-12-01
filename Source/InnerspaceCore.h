#pragma once
// Innerspace: your stereo mix on a pair of virtual studio monitors, heard on headphones.
//  1. Room: the 24 listening spaces from RoomLibrary.h (speaker / device response, early reflections from the room's
//     shape, and its late tail). Room Amount blends from the bare speakers (0) to the full room (1).
//  2. Monitors: the two speakers sit at +/- Speaker Angle in front of you, at Speaker Distance. Each one reaches each
//     ear through a Woodworth interaural delay and a Brown-Duda spherical-head shadow filter sized to your Head Size,
//     plus pinna (height) and behind-the-head cues. Zero latency: only the far ear is delayed.
//  3. Head: Head Turn / Head Tilt move your head by hand; Head Tracking (OSC tracker, phone, gamepad) turns it for real.
//     The speakers stay put in the room while your head moves, like real monitors.
// A monitoring tool: Safe Bounce switches it off during offline renders, so it never prints onto a master.
#include <juce_dsp/juce_dsp.h>
#include <array>
#include <vector>
#include <cmath>
#include "RoomLibrary.h"

namespace SolutionDSP
{
    class InnerspaceCore
    {
    public:
        struct Params
        {
            bool on = false;
            int room = -1;              // -1 = no room, else index into listeningRooms()
            float roomAmount = 1.0f;    // 0 .. 1
            float angleDeg = 30.0f;     // speaker angle each side, 10 .. 60
            float distM = 1.5f;         // speaker distance, 0.5 .. 5
            float yawDeg = 0.0f;        // head turn (+ = head turned right), hand + tracker
            float pitchDeg = 0.0f;      // head tilt (+ = looking up)
            float headCm = 17.5f;       // head diameter, 14 .. 22 cm
            float mix = 1.0f;           // 0 .. 1
        };

        // Woodworth ITD (seconds) for a source at azimuth (deg, 0 front, +90 right) and a head of this radius (m).
        static double itdSeconds (double azDeg, double radius)
        {
            double th = std::fmod (std::abs (azDeg), 360.0); if (th > 180.0) th = 360.0 - th;
            if (th > 90.0) th = 180.0 - th;
            const double rr = juce::degreesToRadians (th);
            return radius / 343.0 * (rr + std::sin (rr));
        }

        void prepare (double sampleRate, int maxBlock)
        {
            fs = sampleRate;
            room.prepare (sampleRate);
            const int maxDelay = (int) std::ceil (0.0016 * fs) + (int) std::ceil (5.0 / 343.0 * fs) + 8;   // ITD + speaker distance
            for (auto& l : lines) l.assign ((size_t) maxDelay + 1, 0.0f);
            roomL.assign ((size_t) std::max (16, maxBlock), 0.0f); roomR.assign ((size_t) std::max (16, maxBlock), 0.0f);
            reset();
        }
        void reset()
        {
            room.reset();
            for (auto& l : lines) std::fill (l.begin(), l.end(), 0.0f);
            for (auto& s : shadowZ) s = {}; for (auto& s : pinnaZ) s = {}; for (auto& s : rearZ) s = {};
            writePos = 0; first = true; fade = 0.0f;
        }

        void process (float* l, float* r, int n, const Params& p)
        {
            const float target = p.on ? 1.0f : 0.0f;
            if (! p.on && fade <= 0.0f) { first = true; return; }
            if ((int) roomL.size() < n) { roomL.assign ((size_t) n, 0.0f); roomR.assign ((size_t) n, 0.0f); }

            // 1. room (speakers in the space)
            std::copy (l, l + n, roomL.begin()); std::copy (r, r + n, roomR.begin());
            room.process (roomL.data(), roomR.data(), n, p.room);
            const float ra = p.room >= 0 ? juce::jlimit (0.0f, 1.0f, p.roomAmount) : 0.0f;

            // 2. the two monitors around the head (smoothed per block)
            const float ang = juce::jlimit (10.0f, 60.0f, p.angleDeg);
            const float targetAz[2] = { -ang - p.yawDeg, ang - p.yawDeg };
            const float radius = juce::jlimit (0.07f, 0.11f, p.headCm / 200.0f), dist = juce::jlimit (0.5f, 5.0f, p.distM);
            for (int s = 0; s < 2; ++s)
            {
                az[(size_t) s] = first ? targetAz[s] : az[(size_t) s] + 0.35f * (targetAz[s] - az[(size_t) s]);
                setupSource (s, az[(size_t) s], -p.pitchDeg, radius, dist);
            }
            first = false;
            const float distGain = juce::jlimit (0.3f, 2.0f, 1.5f / dist);
            const int len = (int) lines[0].size();
            const float fadeStep = 1.0f / (float) (0.02 * fs);
            for (int i = 0; i < n; ++i)
            {
                fade = target > fade ? std::min (target, fade + fadeStep) : std::max (target, fade - fadeStep);
                const float spk[2] = { l[i] + ra * (roomL[(size_t) i] - l[i]), r[i] + ra * (roomR[(size_t) i] - r[i]) };
                float ear[2] = { 0, 0 };
                for (int s = 0; s < 2; ++s)
                {
                    lines[(size_t) s][(size_t) writePos] = spk[s];
                    for (int e = 0; e < 2; ++e)
                    {
                        const auto& pp = paths[(size_t) (s * 2 + e)];
                        const int di = (int) pp.delay; const float fr = pp.delay - (float) di;
                        const float a = lines[(size_t) s][(size_t) ((writePos - di + len) % len)], b = lines[(size_t) s][(size_t) ((writePos - di - 1 + len) % len)];
                        float x = a + fr * (b - a);
                        x = bq (pp.shadow, shadowZ[(size_t) (s * 2 + e)], x);
                        x = bq (pp.pinna, pinnaZ[(size_t) (s * 2 + e)], x);
                        x = bq (pp.rear, rearZ[(size_t) (s * 2 + e)], x);
                        ear[e] += x;
                    }
                }
                writePos = (writePos + 1) % len;
                const float wet[2] = { ear[0] * 0.7071f * distGain, ear[1] * 0.7071f * distGain };
                const float g = fade * juce::jlimit (0.0f, 1.0f, p.mix);
                l[i] += g * (wet[0] - l[i]); r[i] += g * (wet[1] - r[i]);
            }
        }

        bool active() const { return fade > 0.0f; }

    private:
        struct Path { float delay = 0; std::array<float, 5> shadow {}, pinna {}, rear {}; };
        static float bq (const std::array<float, 5>& c, std::array<float, 2>& z, float x)
        { const float y = c[0] * x + z[0]; z[0] = c[1] * x - c[3] * y + z[1]; z[1] = c[2] * x - c[4] * y; return y; }

        void setupSource (int s, float azDeg, float elDeg, float radius, float dist)
        {
            const double a = std::fmod ((double) azDeg + 540.0, 360.0) - 180.0;
            const double itd = itdSeconds (a, radius);
            const bool right = a >= 0.0;
            const double w0 = 343.0 / radius;
            for (int e = 0; e < 2; ++e)
            {
                auto& pp = paths[(size_t) (s * 2 + e)];
                const bool farEar = (e == 0) == right;
                pp.delay = (float) (farEar ? itd * fs : 0.0);
                const double earAz = e == 0 ? -90.0 : 90.0;
                const double theta = std::abs (std::fmod (a - earAz + 540.0, 360.0) - 180.0);
                const double alpha = 1.05 + 0.95 * std::cos (juce::degreesToRadians (theta / 150.0 * 180.0));   // Brown-Duda, alpha_min 0.1 at 150°
                const double K = 2.0 * fs, b0 = alpha * K + 2.0 * w0, b1 = -alpha * K + 2.0 * w0, a0 = K + 2.0 * w0, a1 = -K + 2.0 * w0;
                pp.shadow = { (float) (b0 / a0), (float) (b1 / a0), 0.0f, (float) (a1 / a0), 0.0f };
                const double el = juce::jlimit (-90.0, 90.0, (double) elDeg);
                pp.pinna = peaking (std::min (0.45 * fs, 7500.0 + 25.0 * el), -6.0 + 3.0 * std::max (0.0, el / 90.0), 3.0);
                const double rear = std::max (0.0, (std::abs (a) - 90.0) / 90.0);
                pp.rear = highShelf (4000.0, -4.0 * rear);
            }
        }
        std::array<float, 5> peaking (double f, double gainDb, double q) const
        {
            const double A = std::pow (10.0, gainDb / 40.0), w = juce::MathConstants<double>::twoPi * f / fs, al = std::sin (w) / (2.0 * q), cw = std::cos (w), a0 = 1.0 + al / A;
            return { (float) ((1.0 + al * A) / a0), (float) (-2.0 * cw / a0), (float) ((1.0 - al * A) / a0), (float) (-2.0 * cw / a0), (float) ((1.0 - al / A) / a0) };
        }
        std::array<float, 5> highShelf (double f, double gainDb) const
        {
            const double A = std::pow (10.0, gainDb / 40.0), w = juce::MathConstants<double>::twoPi * f / fs, al = std::sin (w) / 2.0 * std::sqrt (2.0), cw = std::cos (w), sq = 2.0 * std::sqrt (A) * al;
            const double a0 = (A + 1) - (A - 1) * cw + sq;
            return { (float) (A * ((A + 1) + (A - 1) * cw + sq) / a0), (float) (-2 * A * ((A - 1) + (A + 1) * cw) / a0),
                     (float) (A * ((A + 1) + (A - 1) * cw - sq) / a0), (float) (2 * ((A - 1) - (A + 1) * cw) / a0), (float) (((A + 1) - (A - 1) * cw - sq) / a0) };
        }

        double fs = 48000.0;
        ListeningRoomSim room;
        std::array<std::vector<float>, 2> lines;
        std::vector<float> roomL, roomR;
        std::array<Path, 4> paths;
        std::array<std::array<float, 2>, 4> shadowZ {}, pinnaZ {}, rearZ {};
        std::array<float, 2> az {};
        int writePos = 0; bool first = true; float fade = 0.0f;
    };
}
