#pragma once

// The Crate: offline renders - your captured vocal take over a beat, exactly as The Crate would play it live
// (same tempo map, key match, arrangement, levels). Used by the Versions Pack. Runs on a worker thread.

#include <juce_audio_formats/juce_audio_formats.h>
#include "CrateCore.h"

namespace SolutionDSP { namespace Crate {

    struct Take
    {
        juce::File file;
        double startPpq = 0.0, bpm = 120.0, beatsPerBar = 4.0;
        bool valid() const { return file.existsAsFile() && bpm > 1.0; }
        juce::String toString() const { return file.getFullPathName() + "|" + juce::String (startPpq, 6) + "|" + juce::String (bpm, 6) + "|" + juce::String (beatsPerBar, 3); }
        static Take fromString (const juce::String& s)
        {
            Take t; auto p = juce::StringArray::fromTokens (s, "|", "");
            if (p.size() >= 4) { t.file = juce::File (p[0]); t.startPpq = p[1].getDoubleValue(); t.bpm = p[2].getDoubleValue(); t.beatsPerBar = p[3].getDoubleValue(); }
            return t;
        }
    };

    // Renders `take` with `beat` under it into `out` (24-bit WAV). Returns "" or an error. `progress` 0..1 (may be null).
    inline juce::String renderVersion (const Take& take, const Beat& beat, CrateCore::Params p, bool moveVocals,
                                       const juce::File& out, std::atomic<float>* progress = nullptr, std::function<bool()> cancelled = {})
    {
        juce::AudioFormatManager fm; fm.registerBasicFormats();
        std::unique_ptr<juce::AudioFormatReader> r (fm.createReaderFor (take.file));
        if (r == nullptr) return "Couldn't read the captured take";
        const double sr = r->sampleRate; const int block = 1024;
        auto core = std::make_unique<CrateCore>();
        core->prepare (sr, block);
        core->requestBeat (&beat, true);
        const int lat = moveVocals ? core->vocalShiftLatency() : 0;
        out.getParentDirectory().createDirectory();
        out.deleteFile();
        std::unique_ptr<juce::OutputStream> os (out.createOutputStream());
        if (os == nullptr) return "Couldn't write " + out.getFullPathName();
        juce::WavAudioFormat wav;
        std::unique_ptr<juce::AudioFormatWriter> w (wav.createWriterFor (os.get(), sr, 2, 24, {}, 0));
        if (w == nullptr) return "Couldn't create the WAV writer";
        os.release();
        juce::AudioBuffer<float> buf (2, block);
        const juce::int64 total = r->lengthInSamples + lat;
        juce::int64 pos = 0, written = 0;
        while (pos < total)
        {
            if (cancelled && cancelled()) return "Cancelled";
            const int n = (int) juce::jmin ((juce::int64) block, total - pos);
            buf.clear();
            if (pos < r->lengthInSamples) r->read (&buf, 0, (int) juce::jmin ((juce::int64) n, r->lengthInSamples - pos), pos, true, r->numChannels > 1);
            if (r->numChannels == 1) buf.copyFrom (1, 0, buf, 0, 0, n);
            CrateCore::Transport t; t.playing = true; t.bpm = take.bpm; t.beatsPerBar = take.beatsPerBar;
            t.ppq = take.startPpq + pos / sr * take.bpm / 60.0;
            core->process (buf.getWritePointer (0), buf.getWritePointer (1), n, t, p, lat);
            // the vocal pitch-shifter's delay is removed here (live, the DAW compensates it)
            const int skip = (int) juce::jlimit ((juce::int64) 0, (juce::int64) n, (juce::int64) lat - pos);
            if (n - skip > 0)
            {
                const float* ch[2] = { buf.getReadPointer (0) + skip, buf.getReadPointer (1) + skip };
                w->writeFromFloatArrays (ch, 2, n - skip); written += n - skip;
            }
            pos += n;
            if (progress != nullptr) progress->store ((float) pos / (float) juce::jmax ((juce::int64) 1, total));
        }
        return written > 0 ? juce::String() : "The captured take is empty";
    }

    // Promo clips: `seconds` of the song from `startPpq` (at `bpm`), as The Crate plays it - the beat with these params, plus
    // the vocal take (if given, starting at `takePpq`) - with the producer tag about 2.5 s in and 8 s before the end (clips of
    // 20 s or more), a 20 ms fade in, a fade out of up to 1.5 s, and nothing over -1 dBFS. Runs on a worker thread.
    inline juce::AudioBuffer<float> renderClipAudio (const Beat& beat, const juce::AudioBuffer<float>* take, double takeSr, double takePpq,
                                                     double startPpq, double seconds, double bpm, double beatsPerBar, const CrateCore::Params& p,
                                                     const juce::File& tagFile, float tagGain, double sr = 48000.0, std::function<bool()> cancelled = {})
    {
        const int block = 1024, total = (int) std::lround (juce::jlimit (1.0, 600.0, seconds) * sr);
        juce::AudioBuffer<float> out (2, total); out.clear();
        auto core = std::make_unique<CrateCore>();
        core->prepare (sr, block); core->requestBeat (&beat, true);
        for (int pos = 0; pos < total; pos += block)
        {
            const int n = juce::jmin (block, total - pos);
            float* l = out.getWritePointer (0, pos); float* r = out.getWritePointer (1, pos);
            if (take != nullptr && takeSr > 0)
            {   // the vocal at the same song time (linear resampling)
                const double ratio = takeSr / sr, ppq0 = startPpq + pos / sr * bpm / 60.0, tk0 = (ppq0 - takePpq) * 60.0 / bpm * takeSr;
                const int tc = take->getNumChannels(), tn = take->getNumSamples();
                for (int i = 0; i < n; ++i)
                {
                    const double x = tk0 + i * ratio; const int k = (int) std::floor (x); const float f = (float) (x - k);
                    if (k < 0 || k + 1 >= tn) continue;
                    const float a0 = take->getSample (0, k), a1 = take->getSample (0, k + 1);
                    const float b0 = take->getSample (tc > 1 ? 1 : 0, k), b1 = take->getSample (tc > 1 ? 1 : 0, k + 1);
                    l[i] = a0 + (a1 - a0) * f; r[i] = b0 + (b1 - b0) * f;
                }
            }
            CrateCore::Transport t; t.playing = true; t.bpm = bpm; t.beatsPerBar = beatsPerBar; t.ppq = startPpq + pos / sr * bpm / 60.0;
            core->process (l, r, n, t, p, 0);
            if (cancelled && cancelled()) return out;
        }
        if (tagFile.existsAsFile())
        {
            juce::AudioFormatManager fm; fm.registerBasicFormats();
            if (std::unique_ptr<juce::AudioFormatReader> rd (fm.createReaderFor (tagFile)); rd != nullptr && rd->lengthInSamples > 0 && rd->lengthInSamples < (juce::int64) (rd->sampleRate * 30))
            {
                juce::AudioBuffer<float> tg ((int) juce::jmin (2u, rd->numChannels), (int) rd->lengthInSamples);
                rd->read (&tg, 0, tg.getNumSamples(), 0, true, tg.getNumChannels() > 1);
                const double ratio = rd->sampleRate / sr; const int tn = tg.getNumSamples();
                auto place = [&] (double atSec)
                {
                    const int s0 = (int) std::lround (atSec * sr);
                    for (int i = 0; s0 + i < total; ++i)
                    {
                        const double x = i * ratio; const int k = (int) x; if (k + 1 >= tn) break; const float f = (float) (x - k);
                        for (int c = 0; c < 2; ++c) { const int ch = juce::jmin (c, tg.getNumChannels() - 1);
                            out.addSample (c, s0 + i, tagGain * (tg.getSample (ch, k) + (tg.getSample (ch, k + 1) - tg.getSample (ch, k)) * f)); }
                    }
                };
                place (2.5);
                if (seconds >= 20.0) place (seconds - 8.0);
            }
        }
        const int fin = juce::jmin (total, (int) (0.02 * sr)), fout = juce::jmin (total / 3, (int) (1.5 * sr));
        for (int c = 0; c < 2; ++c) { out.applyGainRamp (c, 0, fin, 0.0f, 1.0f); out.applyGainRamp (c, total - fout, fout, 1.0f, 0.0f); }
        const float pk = out.getMagnitude (0, total), lim = juce::Decibels::decibelsToGain (-1.0f);
        if (pk > lim) out.applyGain (lim / pk);
        return out;
    }
}}
