#pragma once
// ARA clip tools (4 Dec 2026) - the parts that don't need the ARA SDK, so SuiteTests can test them on any build.
//
// With ARA (LUNA 2.0+: the track's WARP button -> ARA; other ARA hosts: their ARA slot) the host hands the plug-in the clips
// on its track: where each sits in the song and a way to read its audio. Then the plug-in plays the clips itself.
//  - The Pit Wall works out the gain each clip needs (the same law as LEVEL IT: PitWallCore::gainForBuffer over the whole
//    clip) and, when CLIP GAIN is on, plays every clip at its own gain. ARA gives a plug-in no way to move the DAW's own
//    clip-gain handle, so the gain lives in the plug-in (saved with the session) and the DAW's clip gain stays where it was.
//  - The Crate reads the vocal clip (the one selected in the DAW, else the longest) straight from the session and learns the
//    song from it at once, instead of waiting for it to play through in real time.

#include <juce_audio_basics/juce_audio_basics.h>
#include <functional>
#include <vector>
#include "PitWallCore.h"

namespace SolutionDSP::AraClips
{
    // One clip as ARA describes it (seconds in the song; samples of the clip's own file)
    struct Clip
    {
        juce::String name;
        double songStartSec = 0.0, songLengthSec = 0.0;
        juce::int64 srcStart = 0, srcEnd = 0;          // the part of the file the clip plays
        double fileRate = 48000.0; int channels = 1;
        bool selected = false;
    };

    // Reads samples of one clip's file: dest (channels = the file's, at most 2), dest start, count, file position. Must not block
    // longer than the reader's own time-out (the playback path uses a buffered reader; analysis reads off the audio thread).
    using ReadFn = std::function<bool (juce::AudioBuffer<float>& dest, int destStart, int n, juce::int64 srcPos)>;

    // Reads [start, start + length) of a file in 1 s pieces into out (up to 2 channels). Longer than maxSec = refused.
    inline bool readClip (const ReadFn& read, juce::int64 start, juce::int64 length, int channels, double fs,
                          juce::AudioBuffer<float>& out, double maxSec = 1200.0)
    {
        if (length <= 0 || fs <= 0.0 || (double) length > maxSec * fs) return false;
        const int ch = juce::jlimit (1, 2, channels);
        out.setSize (ch, (int) length, false, true, false);
        const int piece = juce::jmax (1024, (int) fs);
        for (juce::int64 done = 0; done < length;)
        {
            const int n = (int) juce::jmin ((juce::int64) piece, length - done);
            if (! read (out, (int) done, n, start + done)) return false;
            done += n;
        }
        return true;
    }

    // The Pit Wall: the gain one clip needs to sit at the target (dB). Same as LEVEL IT on that clip alone.
    inline float clipGainDb (const juce::AudioBuffer<float>& clip, double fs, const PitWallCore::Params& p)
    {
        return PitWallCore::gainForBuffer (clip, fs, p);
    }

    // The Crate: which clip is the vocal to learn from - the one selected in the DAW, else the longest. -1 = none.
    inline int pickVocal (const std::vector<Clip>& clips)
    {
        int best = -1;
        for (int i = 0; i < (int) clips.size(); ++i) if (clips[(size_t) i].selected) return i;
        for (int i = 0; i < (int) clips.size(); ++i)
            if (best < 0 || clips[(size_t) i].songLengthSec > clips[(size_t) best].songLengthSec) best = i;
        return best;
    }

    inline std::vector<float> monoOf (const juce::AudioBuffer<float>& b)
    {
        std::vector<float> m ((size_t) b.getNumSamples(), 0.0f);
        const int nc = juce::jmax (1, b.getNumChannels());
        for (int c = 0; c < b.getNumChannels(); ++c) { const float* x = b.getReadPointer (c); for (size_t i = 0; i < m.size(); ++i) m[i] += x[i]; }
        for (auto& v : m) v /= (float) nc;
        return m;
    }

    // Song seconds -> quarter notes at a steady tempo (the same assumption as placing a vocal by its BWF time stamp)
    inline double secondsToPpq (double sec, double bpm) { return sec * (bpm > 1.0 ? bpm : 120.0) / 60.0; }

    // A clip's gain glides from what it used last block to its new value over the block (no zipper, no click)
    struct GainGlide
    {
        float cur = 1.0f; bool first = true;
        void apply (juce::AudioBuffer<float>& b, int start, int n, int channels, float target)
        {
            if (first) { cur = target; first = false; }
            if (n <= 0) return;
            if (std::abs (target - cur) < 1.0e-6f) { for (int c = 0; c < channels; ++c) b.applyGain (c, start, n, target); cur = target; return; }
            for (int c = 0; c < channels; ++c) b.applyGainRamp (c, start, n, cur, target);
            cur = target;
        }
    };

    // One clip in the renderer's terms (samples at the session rate = the file's rate; other rates aren't played - see below)
    struct Region
    {
        juce::int64 songStart = 0, songEnd = 0;      // where it plays in the song
        juce::int64 srcStart = 0;                    // the file sample under songStart
        int channels = 1;                            // the file's channels
        float gain = 1.0f;                           // linear
        bool playable = true;                        // false: rate doesn't match / no reader - left silent, reported
    };

    // Renders one block of the song: every clip that touches [blockStart, blockStart + n) is read, given its gain and summed
    // into out (its first `outCh` channels; a mono file goes to every channel). Gaps are silence. tmp must hold 2 x n.
    // Returns false if any read failed (that part stays silent).
    // read: bool (int region, juce::AudioBuffer<float>& dest, int destStart, int count, juce::int64 srcPos) - any callable (no std::function,
    // so nothing is allocated on the audio thread)
    template <typename ReadRegion>
    inline bool renderBlock (juce::AudioBuffer<float>& out, int outCh, juce::int64 blockStart, int n, const std::vector<Region>& regs,
                             const ReadRegion& read, std::vector<GainGlide>& glides, juce::AudioBuffer<float>& tmp)
    {
        for (int c = 0; c < outCh; ++c) juce::FloatVectorOperations::clear (out.getWritePointer (c), n);
        if (glides.size() < regs.size()) glides.resize (regs.size());
        bool ok = true;
        for (int r = 0; r < (int) regs.size(); ++r)
        {
            const auto& g = regs[(size_t) r];
            const juce::int64 a = juce::jmax (blockStart, g.songStart), e = juce::jmin (blockStart + n, g.songEnd);
            if (e <= a) continue;
            if (! g.playable) { ok = false; continue; }
            const int off = (int) (a - blockStart), cnt = (int) (e - a), sch = juce::jlimit (1, 2, g.channels);
            juce::AudioBuffer<float> view (tmp.getArrayOfWritePointers(), sch, n);
            if (! read (r, view, off, cnt, g.srcStart + (a - g.songStart))) { ok = false; continue; }
            glides[(size_t) r].apply (view, off, cnt, sch, g.gain);
            for (int c = 0; c < outCh; ++c) out.addFrom (c, off, view, juce::jmin (c, sch - 1), off, cnt);
        }
        return ok;
    }
}
