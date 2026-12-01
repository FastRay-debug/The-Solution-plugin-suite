#pragma once

// The Crate, stage 7: stems. Splits a whole beat (or a full song) into four parts, off the audio thread:
//   drums  - the percussive part (harmonic / percussive median filtering, Fitzgerald 2010)
//   bass   - the sustained part below ~120-220 Hz (808s, bass lines)
//   vocal  - sustained, phase-coherent centre content, 150 Hz - 12 kHz (Avendano-style similarity mask);
//            stereo files only (a mono file has no centre to find, so its vocal stem stays empty)
//   music  - everything else (keys, pads, melodies, FX)
// This is DSP, not an AI model: it is fast, needs no download, and the four parts always add back up to the file
// exactly (music is computed as the file minus the other three), so with every stem at 0 dB the beat is untouched.
// Storage: drums / bass / vocal as 16-bit (6 dB headroom), music is derived on the fly.

#include <juce_dsp/juce_dsp.h>
#include <algorithm>
#include <array>
#include <atomic>
#include <cmath>
#include <complex>
#include <functional>
#include <vector>

namespace SolutionDSP { namespace Crate {

    struct StemSet
    {
        enum { drums = 0, bass = 1, vocal = 2, numStored = 3, music = 3, numStems = 4 };
        static constexpr float scale = 16384.0f, inv = 1.0f / 16384.0f;
        int channels = 0; juce::int64 length = 0;
        std::array<std::array<std::vector<std::int16_t>, 2>, numStored> s;     // [stem][channel][sample]
        float get (int stem, int ch, juce::int64 k) const { return (float) s[(size_t) stem][(size_t) juce::jmin (ch, channels - 1)][(size_t) k] * inv; }
    };

    class StemSeparator
    {
    public:
        // Splits `audio` (1 or 2 channels at `fs`). progress 0..1; cancel() returning true stops early (returns nullptr).
        static std::shared_ptr<StemSet> split (const juce::AudioBuffer<float>& audio, double fs,
                                               std::atomic<float>* progress = nullptr, std::function<bool()> cancel = {})
        {
            const int chans = juce::jlimit (1, 2, audio.getNumChannels());
            const juce::int64 len = audio.getNumSamples();
            auto out = std::make_shared<StemSet>();
            out->channels = chans; out->length = len;
            for (auto& st : out->s) for (int c = 0; c < chans; ++c) st[(size_t) c].assign ((size_t) len, 0);
            if (len <= 0) return out;

            const int order = fs > 50000.0 ? 13 : 12, N = 1 << order, hop = N / 4, bins = N / 2 + 1;
            const int look = 8, hist = 2 * look + 1, percHalf = fs > 50000.0 ? 16 : 8;
            juce::dsp::FFT fft (order);
            std::vector<float> win ((size_t) N), work ((size_t) (2 * N)), col ((size_t) hist), row ((size_t) (2 * percHalf + 1));
            for (int i = 0; i < N; ++i) win[(size_t) i] = std::sqrt (0.5f * (1.0f - std::cos (juce::MathConstants<float>::twoPi * (float) i / (float) N)));
            std::vector<std::complex<float>> spec ((size_t) (hist * 2 * bins));
            std::vector<float> mags ((size_t) (hist * bins)), harm ((size_t) bins), perc ((size_t) bins);
            std::array<std::vector<float>, StemSet::numStored> mask; for (auto& m : mask) m.assign ((size_t) bins, 0.0f);
            const int ring = 2 * N;
            std::array<std::array<std::vector<float>, 2>, StemSet::numStored> acc;
            for (auto& a : acc) for (auto& c : a) c.assign ((size_t) ring, 0.0f);
            auto S = [&] (int slot, int ch, int k) -> std::complex<float>& { return spec[(size_t) ((slot * 2 + ch) * bins + k)]; };
            auto frameStart = [&] (juce::int64 t) { return t * hop - N + hop; };            // frame t covers [start, start + N)

            // frequency weights
            std::vector<float> lowW ((size_t) bins), vocBand ((size_t) bins);
            for (int k = 0; k < bins; ++k)
            {
                const float f = (float) (k * fs / N);
                lowW[(size_t) k] = f <= 120.0f ? 1.0f : f >= 220.0f ? 0.0f : 0.5f + 0.5f * std::cos (juce::MathConstants<float>::pi * (f - 120.0f) / 100.0f);
                vocBand[(size_t) k] = juce::jlimit (0.0f, 1.0f, std::min ((f - 150.0f) / 100.0f, (12000.0f - f) / 4000.0f));
            }

            const juce::int64 frames = (len + N - hop) / hop + 1;        // the last frame still touches the last sample
            for (juce::int64 t = 0; t < frames + look; ++t)
            {
                if (cancel && (t & 31) == 0 && cancel()) return nullptr;
                if (progress != nullptr && (t & 63) == 0) progress->store ((float) t / (float) (frames + look));
                // 1. analyse frame t (zeros past the end) into the ring
                const int slot = (int) (t % hist);
                for (int ch = 0; ch < 2; ++ch)
                {
                    const float* src = audio.getReadPointer (juce::jmin (ch, chans - 1));
                    const juce::int64 s0 = frameStart (t);
                    for (int i = 0; i < N; ++i) { const juce::int64 k = s0 + i; work[(size_t) i] = (k >= 0 && k < len) ? src[k] * win[(size_t) i] : 0.0f; }
                    std::fill (work.begin() + N, work.end(), 0.0f);
                    fft.performRealOnlyForwardTransform (work.data(), true);
                    for (int k = 0; k < bins; ++k) S (slot, ch, k) = { work[(size_t) (2 * k)], work[(size_t) (2 * k + 1)] };
                }
                for (int k = 0; k < bins; ++k) mags[(size_t) (slot * bins + k)] = 0.5f * (std::abs (S (slot, 0, k)) + std::abs (S (slot, 1, k)));
                if (t < look) continue;

                // 2. masks for the centre frame c (look frames back; frames before 0 count as silence)
                const juce::int64 c = t - look; const int cs = (int) (c % hist);
                for (int k = 0; k < bins; ++k)
                {
                    int n = 0;
                    for (juce::int64 j = c - look; j <= c + look; ++j) col[(size_t) n++] = j < 0 ? 0.0f : mags[(size_t) ((j % hist) * bins + k)];
                    std::nth_element (col.begin(), col.begin() + look, col.end());
                    harm[(size_t) k] = col[(size_t) look];
                }
                const float* fm = &mags[(size_t) (cs * bins)];
                for (int k = 0; k < bins; ++k)
                {
                    int n = 0;
                    for (int j = k - percHalf; j <= k + percHalf; ++j) row[(size_t) n++] = fm[std::clamp (j, 0, bins - 1)];
                    std::nth_element (row.begin(), row.begin() + percHalf, row.end());
                    perc[(size_t) k] = row[(size_t) percHalf];
                }
                for (int k = 0; k < bins; ++k)
                {
                    const float h2 = harm[(size_t) k] * harm[(size_t) k], p2 = perc[(size_t) k] * perc[(size_t) k];
                    const float P = p2 / (h2 + p2 + 1e-20f), H = 1.0f - P;
                    float V = 0.0f;
                    if (chans > 1 && vocBand[(size_t) k] > 0.0f)
                    {
                        const auto L = S (cs, 0, k), R = S (cs, 1, k);
                        const float denom = std::norm (L) + std::norm (R) + 1e-20f;
                        const float sim = 2.0f * std::abs (L * std::conj (R)) / denom;
                        const float ph = std::max (0.0f, (L * std::conj (R)).real() / (std::abs (L) * std::abs (R) + 1e-20f));
                        V = juce::jlimit (0.0f, 1.0f, (sim * ph - 0.80f) / 0.18f) * vocBand[(size_t) k];
                    }
                    mask[StemSet::drums][(size_t) k] = P;
                    mask[StemSet::vocal][(size_t) k] = H * V;
                    mask[StemSet::bass][(size_t) k]  = H * (1.0f - V) * lowW[(size_t) k];
                }

                // 3. masked inverse FFT, overlap-added (sqrt-Hann at 75% overlap: window^2 sums to 2)
                const juce::int64 s0 = frameStart (c);
                for (int st = 0; st < StemSet::numStored; ++st)
                    for (int ch = 0; ch < chans; ++ch)
                    {
                        for (int k = 0; k < bins; ++k) { const auto v = S (cs, ch, k) * mask[(size_t) st][(size_t) k]; work[(size_t) (2 * k)] = v.real(); work[(size_t) (2 * k + 1)] = v.imag(); }
                        fft.performRealOnlyInverseTransform (work.data());
                        auto& a = acc[(size_t) st][(size_t) ch];
                        for (int i = 0; i < N; ++i) { const juce::int64 k = s0 + i; if (k >= 0) a[(size_t) (k % ring)] += work[(size_t) i] * win[(size_t) i] * 0.5f; }
                        // [s0, s0 + hop) gets nothing from later frames: it's final
                        for (int i = 0; i < hop; ++i)
                        {
                            const juce::int64 k = s0 + i; if (k < 0) continue;
                            float& v = a[(size_t) (k % ring)];
                            if (k < len) out->s[(size_t) st][(size_t) ch][(size_t) k] = (std::int16_t) juce::jlimit (-32767.0f, 32767.0f, std::round (v * StemSet::scale));
                            v = 0.0f;
                        }
                    }
            }
            if (progress != nullptr) progress->store (1.0f);
            return out;
        }

        // Level of each stem (drums, bass, vocal, music) as gains. Returns true if they are all 1 (the file as it is).
        static bool neutral (const std::array<float, 4>& g) { for (auto v : g) if (std::abs (v - 1.0f) > 1e-6f) return false; return true; }
    };
}}
