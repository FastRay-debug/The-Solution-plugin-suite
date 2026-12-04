#pragma once
// The Pit Wall, file side: stage whole audio files to a target level and write the result into a "Gain staged"
// subfolder next to the originals (the originals are never touched). Used by the standalone app, the Windows
// right-click menu (-18 / -20 / Custom...) and the watch folder.
// One fixed gain per file (like clip gain): RMS over the parts above the gate, capped so the loudest peak stays
// under the ceiling. Nothing but gain is applied.
#include <juce_audio_formats/juce_audio_formats.h>
#include "PitWallCore.h"

namespace PitWallFiles
{
    struct Result { bool ok = false; float gainDb = 0.0f; float inRmsDb = -120.0f; juce::File out; juce::String message; };

    inline bool isAudio (const juce::File& f)
    {
        return f.existsAsFile() && f.hasFileExtension ("wav;aif;aiff;flac;ogg;mp3;wma;m4a;caf;bwf");
    }

    inline juce::File outputFor (const juce::File& in)
    {   // MP3 / M4A / WMA can't be written with free encoders built in, so those come out as WAV with the same name.
        const bool keep = in.hasFileExtension ("wav;aif;aiff;flac;bwf");
        return in.getParentDirectory().getChildFile ("Gain staged").getChildFile (in.getFileNameWithoutExtension() + (keep ? in.getFileExtension() : juce::String (".wav")));
    }

    inline Result processFile (const juce::File& in, const SolutionDSP::PitWallCore::Params& p, juce::AudioFormatManager& fm)
    {
        Result r;
        std::unique_ptr<juce::AudioFormatReader> reader (fm.createReaderFor (in));
        if (reader == nullptr) { r.message = "can't read this file"; return r; }
        if (reader->lengthInSamples <= 0 || reader->lengthInSamples > (juce::int64) reader->sampleRate * 60 * 60 * 3)
        { r.message = "empty, or longer than 3 hours"; return r; }
        const int nc = (int) juce::jlimit (1u, 64u, reader->numChannels), n = (int) reader->lengthInSamples;
        juce::AudioBuffer<float> b (nc, n);
        reader->read (&b, 0, n, 0, true, true);
        r.gainDb = SolutionDSP::PitWallCore::gainForBuffer (b, reader->sampleRate, p);
        { double ms = 0; for (int c = 0; c < nc; ++c) { auto* x = b.getReadPointer (c); for (int i = 0; i < n; ++i) ms += (double) x[i] * x[i]; }
          r.inRmsDb = SolutionDSP::PitWallCore::rmsToDb (ms / ((double) n * nc)); }
        b.applyGain (juce::Decibels::decibelsToGain (r.gainDb));

        r.out = outputFor (in);
        if (! r.out.getParentDirectory().createDirectory()) { r.message = "can't make the Gain staged folder"; return r; }
        juce::AudioFormat* fmt = fm.findFormatForFileExtension (r.out.getFileExtension());
        if (fmt == nullptr) fmt = fm.findFormatForFileExtension (".wav");
        const int bits = reader->usesFloatingPointData ? 32 : juce::jmax (16, (int) reader->bitsPerSample);
        const int useBits = fmt->getPossibleBitDepths().contains (bits) ? bits : 24;
        const double sr = reader->sampleRate; const auto meta = reader->metadataValues;
        reader.reset();
        r.out.deleteFile();
        auto* stream = new juce::FileOutputStream (r.out);
        if (! stream->openedOk()) { delete stream; r.message = "can't write " + r.out.getFileName(); return r; }
        std::unique_ptr<juce::AudioFormatWriter> writer (fmt->createWriterFor (stream, sr, (unsigned int) nc, useBits, meta, 0));
        if (writer == nullptr) { delete stream; r.message = "can't write this format"; return r; }   // the writer owns the stream only on success
        writer->writeFromAudioSampleBuffer (b, 0, n);
        writer.reset();
        r.ok = true;
        r.message = juce::String (r.gainDb >= 0 ? "+" : "") + juce::String (r.gainDb, 1) + " dB";
        return r;
    }
}
