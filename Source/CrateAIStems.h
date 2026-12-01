#pragma once

// The Crate: CLEAN stems (an AI model) and the stem cache.
//
//   FAST  - the built-in DSP split (CrateStems.h): a few seconds, nothing to install.
//   CLEAN - Demucs (htdemucs, MIT licence, free), run by an optional helper that lives outside the plugin:
//           %LOCALAPPDATA%\Billet Audio Works\AI Stems\venv\Scripts\python.exe + billet_stems.py
//           ("Set up AI stems.bat" makes it). The plugin writes the beat to a temp WAV, starts the helper,
//           reads its progress file, then loads drums / bass / vocals.wav back. No network, no paid API.
//           If the helper isn't there or fails, The Crate uses FAST and says why.
//
// Cache: every split (FAST or CLEAN) is saved once per file + mode, so a beat you've split before is instant.
// Keyed by path + size + modified time, so an edited file is split again. Trimmed to a size cap, oldest first.

#include "CrateStems.h"
#include <juce_audio_formats/juce_audio_formats.h>

namespace SolutionDSP { namespace Crate { namespace AIStems {

    enum Mode { fast = 0, clean = 1 };
    inline const char* modeName (int m) { return m == clean ? "CLEAN" : "FAST"; }

    // ---- where things live (env overrides are for tests and for moving the helper)
    inline juce::File vendorDataFolder()
    {
       #if JUCE_WINDOWS
        return juce::File::getSpecialLocation (juce::File::windowsLocalAppData).getChildFile ("Billet Audio Works");
       #else
        return juce::File::getSpecialLocation (juce::File::userApplicationDataDirectory).getChildFile ("Billet Audio Works");
       #endif
    }
    inline juce::File cacheFolder()
    {
        const auto e = juce::SystemStats::getEnvironmentVariable ("BILLET_STEM_CACHE", {});
        return e.isNotEmpty() ? juce::File (e) : vendorDataFolder().getChildFile ("Crate").getChildFile ("Stem cache");
    }
    // Logs live in their own folder that no cleanup ever removes (a test run keeps its log next to its own cache).
    inline juce::File logFolder()
    {
        return juce::SystemStats::getEnvironmentVariable ("BILLET_STEM_CACHE", {}).isNotEmpty() ? cacheFolder() : vendorDataFolder().getChildFile ("Logs");
    }
    inline juce::File logFile() { return logFolder().getChildFile ("AI stems log.txt"); }

    struct Helper
    {
        juce::File python, script;
        bool ok() const { return python.existsAsFile() && script.existsAsFile(); }
    };
    inline Helper findHelper()
    {
        Helper h;
        const auto py = juce::SystemStats::getEnvironmentVariable ("BILLET_STEM_HELPER_PY", {});
        const auto sc = juce::SystemStats::getEnvironmentVariable ("BILLET_STEM_HELPER_SCRIPT", {});
        if (py.isNotEmpty() || sc.isNotEmpty()) { h.python = juce::File (py); h.script = juce::File (sc); return h; }
        const auto dir = vendorDataFolder().getChildFile ("AI Stems");
       #if JUCE_WINDOWS
        h.python = dir.getChildFile ("venv").getChildFile ("Scripts").getChildFile ("python.exe");
       #else
        h.python = dir.getChildFile ("venv").getChildFile ("bin").getChildFile ("python3");
       #endif
        h.script = dir.getChildFile ("billet_stems.py");
        return h;
    }

    // ---- cache
    inline juce::String cacheKey (const juce::String& path, int mode)
    {
        const juce::File f (path);
        const juce::String id = path.toLowerCase() + "|" + juce::String (f.getSize()) + "|" + juce::String (f.getLastModificationTime().toMilliseconds())
                              + "|" + juce::String (mode) + "|v1";
        return juce::String::toHexString ((juce::int64) id.hashCode64()).paddedLeft ('0', 16) + (mode == clean ? "_clean" : "_fast");
    }
    inline juce::File cacheFile (const juce::String& path, int mode) { return cacheFolder().getChildFile (cacheKey (path, mode) + ".bstm"); }

    inline bool saveCache (const juce::File& f, const StemSet& s)
    {
        f.getParentDirectory().createDirectory();
        const auto tmp = f.getSiblingFile (f.getFileName() + ".part");
        {
            juce::FileOutputStream os (tmp);
            if (! os.openedOk()) return false;
            os.setPosition (0); os.truncate();
            os.write ("BSTM", 4); os.writeInt (1); os.writeInt (s.channels); os.writeInt64 (s.length);
            for (int st = 0; st < StemSet::numStored; ++st)
                for (int c = 0; c < s.channels; ++c)
                    if (! os.write (s.s[(size_t) st][(size_t) c].data(), (size_t) s.length * sizeof (std::int16_t))) return false;
            os.flush();
            if (os.getStatus().failed()) return false;
        }
        return tmp.moveFileTo (f);
    }

    // Returns nullptr if missing or not the shape of this beat.
    inline std::shared_ptr<StemSet> loadCache (const juce::File& f, int channels, juce::int64 length)
    {
        if (! f.existsAsFile()) return nullptr;
        juce::FileInputStream is (f);
        if (! is.openedOk()) return nullptr;
        char magic[4] {}; is.read (magic, 4);
        if (std::memcmp (magic, "BSTM", 4) != 0 || is.readInt() != 1) return nullptr;
        const int ch = is.readInt(); const auto len = is.readInt64();
        if (ch != channels || len != length || ch < 1 || ch > 2) return nullptr;
        if (is.getTotalLength() != 20 + (juce::int64) StemSet::numStored * ch * len * 2) return nullptr;
        auto out = std::make_shared<StemSet>(); out->channels = ch; out->length = len;
        for (int st = 0; st < StemSet::numStored; ++st)
            for (int c = 0; c < ch; ++c)
            {
                auto& v = out->s[(size_t) st][(size_t) c]; v.resize ((size_t) len);
                if (is.read (v.data(), (int) ((size_t) len * sizeof (std::int16_t))) != (int) ((size_t) len * sizeof (std::int16_t))) return nullptr;
            }
        f.setLastAccessTime (juce::Time::getCurrentTime());
        f.setLastModificationTime (juce::Time::getCurrentTime());     // "recently used" for the trim
        return out;
    }

    inline juce::int64 cacheBytes()
    {
        juce::int64 n = 0;
        for (auto& f : cacheFolder().findChildFiles (juce::File::findFiles, false, "*.bstm")) n += f.getSize();
        return n;
    }
    inline int cacheCount() { return cacheFolder().findChildFiles (juce::File::findFiles, false, "*.bstm").size(); }
    inline void trimCache (juce::int64 maxBytes)
    {
        auto files = cacheFolder().findChildFiles (juce::File::findFiles, false, "*.bstm");
        std::sort (files.begin(), files.end(), [] (const juce::File& a, const juce::File& b) { return a.getLastModificationTime() > b.getLastModificationTime(); });
        juce::int64 n = 0;
        for (auto& f : files) { n += f.getSize(); if (n > maxBytes) f.deleteFile(); }
    }
    inline int clearCache()
    {
        int n = 0;
        for (auto& f : cacheFolder().findChildFiles (juce::File::findFiles, false, "*.bstm")) n += f.deleteFile() ? 1 : 0;
        return n;
    }

    inline void log (const juce::String& line)
    {
        const auto f = logFile(); f.getParentDirectory().createDirectory();
        if (f.getSize() > 1024 * 1024)       // full: keep it as "AI stems log 1.txt", 2, 3... (never deleted) and start a new one
        {
            int n = 1; while (f.getSiblingFile ("AI stems log " + juce::String (n) + ".txt").exists()) ++n;
            f.moveFileTo (f.getSiblingFile ("AI stems log " + juce::String (n) + ".txt"));
        }
        f.appendText (juce::Time::getCurrentTime().formatted ("%Y-%m-%d %H:%M:%S") + "  [plugin] " + line + "\n");
    }

    // ---- CLEAN split through the helper. Blocking: call it on a worker. progress 0..1. cancel() stops it (kills the helper).
    inline std::shared_ptr<StemSet> runHelper (const Helper& h, const juce::AudioBuffer<float>& audio, double fs,
                                               std::atomic<float>* progress, std::function<bool()> cancel, juce::String& err,
                                               int timeoutSeconds = 1800)
    {
        if (! h.ok()) { err = "AI stems aren't set up on this computer"; return nullptr; }
        const int chans = juce::jlimit (1, 2, audio.getNumChannels());
        const juce::int64 len = audio.getNumSamples();
        auto work = juce::File::getSpecialLocation (juce::File::tempDirectory).getChildFile ("BilletStems_" + juce::Uuid().toString().substring (0, 12));
        work.createDirectory();
        struct Cleanup { juce::File d; ~Cleanup() { d.deleteRecursively(); } } cleanup { work };
        const auto in = work.getChildFile ("in.wav"), outDir = work.getChildFile ("out"), prog = work.getChildFile ("progress.txt");
        outDir.createDirectory();
        {   // 32-bit float so nothing is lost on the way out
            std::unique_ptr<juce::OutputStream> os (in.createOutputStream()); juce::WavAudioFormat wav;
            std::unique_ptr<juce::AudioFormatWriter> w (os != nullptr ? wav.createWriterFor (os.get(), fs, (unsigned) chans, 32, {}, 0) : nullptr);
            if (w == nullptr) { err = "couldn't write the temp file for the AI split"; return nullptr; }
            os.release();
            if (! w->writeFromAudioSampleBuffer (audio, 0, (int) len)) { err = "couldn't write the temp file for the AI split"; return nullptr; }
        }
        logFolder().createDirectory();
        juce::StringArray cmd { h.python.getFullPathName(), h.script.getFullPathName(), "--in", in.getFullPathName(), "--out", outDir.getFullPathName(),
                                "--progress", prog.getFullPathName(), "--log", logFile().getFullPathName() };
        juce::ChildProcess p;
        if (! p.start (cmd, 0)) { err = "couldn't start the AI stems helper"; log (err + ": " + cmd.joinIntoString (" ")); return nullptr; }
        const auto t0 = juce::Time::getMillisecondCounterHiRes();
        while (p.isRunning())
        {
            juce::Thread::sleep (150);
            if (progress != nullptr) { const auto t = prog.loadFileAsString().trim(); if (t.isNotEmpty()) progress->store (juce::jlimit (0.0f, 0.99f, t.getFloatValue())); }
            if (cancel && cancel()) { p.kill(); log ("split cancelled"); return nullptr; }
            if (juce::Time::getMillisecondCounterHiRes() - t0 > timeoutSeconds * 1000.0) { p.kill(); err = "the AI split took too long"; log (err); return nullptr; }
        }
        const auto code = p.getExitCode();
        if (code != 0) { err = "the AI split failed (code " + juce::String ((int) code) + ") - see AI stems log.txt"; log (err); return nullptr; }

        auto out = std::make_shared<StemSet>(); out->channels = chans; out->length = len;
        const char* names[StemSet::numStored] = { "drums.wav", "bass.wav", "vocals.wav" };
        juce::AudioFormatManager fm; fm.registerBasicFormats();
        for (int st = 0; st < StemSet::numStored; ++st)
        {
            std::unique_ptr<juce::AudioFormatReader> r (fm.createReaderFor (outDir.getChildFile (names[st])));
            if (r == nullptr) { err = juce::String ("the AI split didn't make ") + names[st]; log (err); return nullptr; }
            if (std::abs (r->sampleRate - fs) > 0.5) { err = "the AI split came back at the wrong sample rate"; log (err); return nullptr; }
            juce::AudioBuffer<float> b ((int) juce::jmax (1u, r->numChannels), (int) len); b.clear();
            r->read (&b, 0, (int) juce::jmin (len, r->lengthInSamples), 0, true, true);
            for (int c = 0; c < chans; ++c)
            {
                auto& v = out->s[(size_t) st][(size_t) c]; v.resize ((size_t) len);
                const float* src = b.getReadPointer (juce::jmin (c, b.getNumChannels() - 1));
                for (juce::int64 i = 0; i < len; ++i) v[(size_t) i] = (std::int16_t) juce::jlimit (-32767.0f, 32767.0f, std::round (src[i] * StemSet::scale));
            }
        }
        if (progress != nullptr) progress->store (1.0f);
        log ("CLEAN split ok: " + juce::String (len / fs, 1) + " s of audio in " + juce::String ((juce::Time::getMillisecondCounterHiRes() - t0) / 1000.0, 1) + " s");
        return out;
    }

    // One call for every place that needs stems: the cache first, then CLEAN (if asked and set up), else FAST.
    // `used` says which split you got (CLEAN can fall back to FAST); `note` says why when it did.
    inline std::shared_ptr<StemSet> make (const juce::String& path, const juce::AudioBuffer<float>& audio, double fs, int mode,
                                          std::atomic<float>* progress, std::function<bool()> cancel, int& used, juce::String& note,
                                          juce::int64 cacheCap = (juce::int64) 4 * 1024 * 1024 * 1024)
    {
        const int chans = juce::jlimit (1, 2, audio.getNumChannels());
        used = mode; note = {};
        if (path.isNotEmpty())
            if (auto c = loadCache (cacheFile (path, mode), chans, audio.getNumSamples())) { if (progress) progress->store (1.0f); return c; }
        std::shared_ptr<StemSet> s;
        if (mode == clean)
        {
            const auto h = findHelper();
            if (! h.ok()) note = "AI stems aren't set up - using FAST (run Set up AI stems.bat)";
            else s = runHelper (h, audio, fs, progress, cancel, note);
            if (cancel && cancel()) return nullptr;
            if (s == nullptr)
            {
                used = fast; if (note.isEmpty()) note = "the AI split failed - using FAST";
                if (path.isNotEmpty())
                    if (auto c = loadCache (cacheFile (path, fast), chans, audio.getNumSamples())) { if (progress) progress->store (1.0f); return c; }
            }
        }
        if (s == nullptr) s = StemSeparator::split (audio, fs, progress, cancel);
        if (s != nullptr && path.isNotEmpty() && ! (cancel && cancel()))
        {
            saveCache (cacheFile (path, used), *s);
            trimCache (cacheCap);
        }
        return s;
    }
}}}
