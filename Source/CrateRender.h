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
}}
