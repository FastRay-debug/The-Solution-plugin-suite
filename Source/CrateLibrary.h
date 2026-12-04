#pragma once

// The Crate: the beat library. Shared by every Crate instance through one index file:
//   <user data>/Billet Audio Works/The Solution/Crate/index.json
// A background thread scans the chosen folders, analyses every new or changed file once (tempo, key, tuning,
// loudness, timbre) and keeps the results. Decoding a beat for playback also happens off the audio thread.

#include <juce_audio_formats/juce_audio_formats.h>
#include <juce_events/juce_events.h>
#include "CrateCore.h"
#include "Vendor.h"
#include <map>
#include <mutex>

namespace SolutionDSP { namespace Crate {

    struct Entry
    {
        juce::String path, name;
        juce::int64 size = 0, modMs = 0;
        Analysis a;
        bool analysed = false, failed = false;
        int stars = 0;              // 0-5 (5 = favourite)
        juce::String notes, producer, lease, tags;   // tags: comma-separated words you pick (dark, bouncy, gospel...)
        std::array<float, 4> cues { -1.0f, -1.0f, -1.0f, -1.0f };   // hot cues (seconds into the file, -1 = empty)
        int plays = 0; juce::int64 lastPlayedMs = 0;
        juce::String tagMute;       // producer-tag regions "start-end;..." in seconds (found or marked by hand); "none" = looked, nothing found
    };

    class Library : private juce::Thread
    {
    public:
        static juce::StringArray extensions() { return { ".wav", ".aif", ".aiff", ".flac", ".mp3", ".ogg", ".m4a", ".wma" }; }

        explicit Library (juce::File indexFile = SolutionVendor::userFolder ("Crate").getChildFile ("index.json"))
            : juce::Thread ("Crate library"), index (std::move (indexFile))
        {
            formats.registerBasicFormats();
            load();
        }
        ~Library() override { stopThread (8000); }

        // ---- folders
        juce::StringArray getFolders() const { std::lock_guard<std::mutex> g (lock); return folders; }
        void addFolder (const juce::File& f)
        {
            { std::lock_guard<std::mutex> g (lock); if (! f.isDirectory() || folders.contains (f.getFullPathName())) return; folders.add (f.getFullPathName()); }
            save(); rescan();
        }
        void removeFolder (const juce::String& path)
        {
            { std::lock_guard<std::mutex> g (lock); folders.removeString (path); }
            save(); rescan();
        }
        void addFiles (const juce::Array<juce::File>& files)
        {   // dropped files: each one's folder joins the crate
            for (auto& f : files) addFolder (f.isDirectory() ? f : f.getParentDirectory());
        }

        void rescan() { paused.store (false); cancel.store (false); wantScan.store (true); if (! isThreadRunning()) startThread (juce::Thread::Priority::low); notify(); }
        // Stop a long scan: what's analysed so far is kept; nothing scans again until you rescan or add a folder.
        void cancelScan() { cancel.store (true); paused.store (true); }
        bool isPaused() const { return paused.load(); }
        bool isScanning() const { return scanning.load(); }
        int scanDone() const { return done.load(); }
        int scanTotal() const { return total.load(); }
        int changeCount() const { return changes.load(); }      // bumps whenever the list or an entry changes

        // ---- entries (copies, safe on the message thread)
        std::vector<Entry> entries() const
        {
            std::lock_guard<std::mutex> g (lock);
            std::vector<Entry> v; for (auto& [k, e] : byPath) if (inFolders (e.path)) v.push_back (e);
            std::sort (v.begin(), v.end(), [] (const Entry& x, const Entry& y) { return x.name.compareNatural (y.name) < 0; });
            return v;
        }
        bool find (const juce::String& path, Entry& out) const
        {
            std::lock_guard<std::mutex> g (lock); auto it = byPath.find (path); if (it == byPath.end()) return false; out = it->second; return true;
        }
        void setStars (const juce::String& path, int stars) { { std::lock_guard<std::mutex> g (lock); auto it = byPath.find (path); if (it != byPath.end()) it->second.stars = juce::jlimit (0, 5, stars); } save(); }
        void setNotes (const juce::String& path, const juce::String& notes, const juce::String& producer, const juce::String& lease)
        {
            { std::lock_guard<std::mutex> g (lock); auto it = byPath.find (path); if (it != byPath.end()) { it->second.notes = notes; it->second.producer = producer; it->second.lease = lease; } }
            save();
        }
        void setTags (const juce::String& path, const juce::String& tags)
        {
            { std::lock_guard<std::mutex> g (lock); auto it = byPath.find (path); if (it != byPath.end()) it->second.tags = tags; }
            save();
        }
        void setTagMute (const juce::String& path, const juce::String& regions)
        {
            { std::lock_guard<std::mutex> g (lock); auto it = byPath.find (path); if (it != byPath.end()) it->second.tagMute = regions; }
            save();
        }
        // A file The Crate made (a flip): analysed already, tagged, with a note, and its folder joins the crate.
        void addMade (const juce::File& f, const Analysis& a, const juce::String& tags, const juce::String& notes)
        {
            store (f, a);
            {
                std::lock_guard<std::mutex> g (lock);
                auto& e = byPath[f.getFullPathName()]; e.tags = tags; e.notes = notes;
                const auto dir = f.getParentDirectory().getFullPathName();
                if (! inFolders (f.getFullPathName())) folders.add (dir);
            }
            save();
        }
        void notePlayed (const juce::String& path)
        {
            { std::lock_guard<std::mutex> g (lock); auto it = byPath.find (path); if (it != byPath.end()) { it->second.plays++; it->second.lastPlayedMs = juce::Time::currentTimeMillis(); } }
            save();
        }
        void runJob (std::function<void()> job) { pool.addJob (std::move (job)); }

        // Import a DJ library: rekordbox XML, iTunes / Music Library XML (file:// locations) or a Serato .crate.
        // The folders those tracks live in join the crate. Returns how many existing tracks were found.
        int importDjLibrary (const juce::File& f)
        {
            juce::StringArray paths;
            if (f.hasFileExtension ("crate"))
            {   // Serato: "ptrk" + 4-byte big-endian length + UTF-16BE path (relative to the drive root)
                juce::MemoryBlock mb; if (! f.loadFileAsData (mb)) return 0;
                const auto* d = static_cast<const juce::uint8*> (mb.getData()); const size_t n = mb.getSize();
                for (size_t i = 0; i + 8 < n; ++i)
                    if (d[i] == 'p' && d[i + 1] == 't' && d[i + 2] == 'r' && d[i + 3] == 'k')
                    {
                        const size_t len = ((size_t) d[i + 4] << 24) | ((size_t) d[i + 5] << 16) | ((size_t) d[i + 6] << 8) | d[i + 7];
                        if (i + 8 + len > n || len > 4096) continue;
                        juce::String sPath; for (size_t k = 0; k + 1 < len; k += 2) sPath += (juce::juce_wchar) ((d[i + 8 + k] << 8) | d[i + 9 + k]);
                       #if JUCE_WINDOWS
                        sPath = f.getFullPathName().substring (0, 2) + "\\" + sPath.replaceCharacter ('/', '\\');
                       #else
                        if (! sPath.startsWith ("/")) sPath = "/" + sPath;
                       #endif
                        paths.add (sPath); i += 8 + len - 1;
                    }
            }
            else
            {   // XML: every file:// location (rekordbox Location="...", iTunes <string>file://...</string>)
                const auto text = f.loadFileAsString();
                for (int at = text.indexOf ("file://"); at >= 0; at = text.indexOf (at + 7, "file://"))
                {
                    int end = at; while (end < text.length() && text[end] != '"' && text[end] != '<' && text[end] != '\n') ++end;
                    auto url = juce::URL::removeEscapeChars (text.substring (at, end).replace ("&amp;", "&").replace ("&#38;", "&"));
                    url = url.fromFirstOccurrenceOf ("file://", false, false);
                    if (url.startsWith ("localhost")) url = url.substring (9);
                   #if JUCE_WINDOWS
                    if (url.startsWith ("/") && url.length() > 2 && url[2] == ':') url = url.substring (1);
                    url = url.replaceCharacter ('/', '\\');
                   #endif
                    paths.add (url);
                }
            }
            juce::StringArray folders; int found = 0;
            for (auto& p : paths)
            {
                const juce::File t (p);
                if (! t.existsAsFile() || ! extensions().contains (t.getFileExtension().toLowerCase())) continue;
                ++found; folders.addIfNotAlreadyThere (t.getParentDirectory().getFullPathName());
            }
            {
                std::lock_guard<std::mutex> g (lock);
                for (auto& fo : folders) { bool covered = false; for (auto& ex : this->folders) if (fo.startsWithIgnoreCase (ex)) covered = true; if (! covered) this->folders.addIfNotAlreadyThere (fo); }
            }
            if (found > 0) { save(); rescan(); }
            return found;
        }
        void setCue (const juce::String& path, int slot, float sec)
        {
            { std::lock_guard<std::mutex> g (lock); auto it = byPath.find (path); if (it != byPath.end() && slot >= 0 && slot < 4) it->second.cues[(size_t) slot] = sec; }
            save();
        }
        // Moved files: find a file with the same name and size somewhere in the crate.
        juce::String relink (const juce::String& missingPath, juce::int64 size) const
        {
            const auto name = juce::File (missingPath).getFileName();
            std::lock_guard<std::mutex> g (lock);
            for (auto& [k, e] : byPath) if (juce::File (e.path).getFileName() == name && (size <= 0 || e.size == size) && juce::File (e.path).existsAsFile()) return e.path;
            return {};
        }

        // ---- decoding a beat (call from a background thread or via loadAsync)
        BeatPtr decode (const juce::File& f, juce::String& error)
        {
            std::unique_ptr<juce::AudioFormatReader> r (formats.createReaderFor (f));
            if (r == nullptr) { error = "Couldn't read " + f.getFileName(); return nullptr; }
            if (r->lengthInSamples <= 0 || r->lengthInSamples > (juce::int64) (r->sampleRate * 60 * 20)) { error = f.getFileName() + " is empty or longer than 20 minutes"; return nullptr; }
            auto b = std::make_shared<Beat>();
            const int ch = juce::jlimit (1, 2, (int) r->numChannels);
            b->audio.setSize (ch, (int) r->lengthInSamples);
            r->read (&b->audio, 0, (int) r->lengthInSamples, 0, true, ch > 1);
            b->sampleRate = r->sampleRate; b->path = f.getFullPathName(); b->name = f.getFileNameWithoutExtension();
            Entry e;
            if (find (b->path, e) && e.analysed && e.size == f.getSize() && e.modMs == f.getLastModificationTime().toMilliseconds()) b->a = e.a;
            else { b->a = Analyzer::analyse (b->audio, b->sampleRate); store (f, b->a); }
            return b;
        }
        // Decodes on a worker and calls back on the message thread.
        void loadAsync (const juce::File& f, std::function<void (BeatPtr, juce::String)> done)
        {
            pool.addJob ([this, f, done = std::move (done)] {
                juce::String err; auto b = decode (f, err);
                juce::MessageManager::callAsync ([b, err, done] { done (b, err); });
            });
        }

        juce::File indexFile() const { return index; }

    private:
        juce::File index;
        juce::AudioFormatManager formats;
        mutable std::mutex lock;
        juce::StringArray folders;
        std::map<juce::String, Entry> byPath;
        std::atomic<bool> wantScan { false }, scanning { false }, cancel { false }, paused { false };
        std::atomic<int> done { 0 }, total { 0 }, changes { 0 };
        juce::uint32 lastScanMs = 0;
        juce::ThreadPool pool { 2 };

        bool inFolders (const juce::String& path) const
        {
            for (auto& f : folders) if (path.startsWithIgnoreCase (f)) return true;
            return false;
        }

        void run() override
        {
            while (! threadShouldExit())
            {
                if (wantScan.exchange (false) || (! paused.load() && juce::Time::getMillisecondCounter() - lastScanMs > 120000)) scan();   // watch folders: new beats show up
                wait (2000);
            }
        }

        void scan()
        {
            scanning.store (true);
            std::vector<juce::File> files;
            cancel.store (false);
            for (auto& folder : getFolders())
                for (const auto& it : juce::RangedDirectoryIterator (juce::File (folder), true, "*", juce::File::findFiles))
                {
                    if (cancel.load() || threadShouldExit()) break;
                    if (extensions().contains (it.getFile().getFileExtension().toLowerCase())) files.push_back (it.getFile());
                }
            total.store ((int) files.size()); done.store (0);
            int sinceSave = 0;
            for (auto& f : files)
            {
                if (threadShouldExit() || wantScan.load() || cancel.load()) break;
                Entry e;
                const bool cached = find (f.getFullPathName(), e) && (e.analysed || e.failed) && e.size == f.getSize()
                                    && e.modMs == f.getLastModificationTime().toMilliseconds();
                if (! cached)
                {
                    juce::String err;
                    std::unique_ptr<juce::AudioFormatReader> r (formats.createReaderFor (f));
                    if (r != nullptr && r->lengthInSamples > 0 && r->lengthInSamples < (juce::int64) (r->sampleRate * 60 * 20))
                    {
                        juce::AudioBuffer<float> buf (juce::jlimit (1, 2, (int) r->numChannels), (int) r->lengthInSamples);
                        r->read (&buf, 0, (int) r->lengthInSamples, 0, true, buf.getNumChannels() > 1);
                        store (f, Analyzer::analyse (buf, r->sampleRate));
                    }
                    else markFailed (f);
                    if (++sinceSave >= 10) { save(); sinceSave = 0; }
                }
                done.fetch_add (1);
            }
            save();
            lastScanMs = juce::Time::getMillisecondCounter();
            scanning.store (false);
        }

        void store (const juce::File& f, const Analysis& a)
        {
            std::lock_guard<std::mutex> g (lock);
            auto& e = byPath[f.getFullPathName()];
            e.path = f.getFullPathName(); e.name = f.getFileNameWithoutExtension(); e.size = f.getSize();
            e.modMs = f.getLastModificationTime().toMilliseconds(); e.a = a; e.analysed = true; e.failed = false;
            changes.fetch_add (1);
        }
        void markFailed (const juce::File& f)
        {
            std::lock_guard<std::mutex> g (lock);
            auto& e = byPath[f.getFullPathName()];
            e.path = f.getFullPathName(); e.name = f.getFileNameWithoutExtension(); e.size = f.getSize();
            e.modMs = f.getLastModificationTime().toMilliseconds(); e.failed = true;
            changes.fetch_add (1);
        }

        // ---- index file
        static juce::var arr (const float* v, int n) { juce::Array<juce::var> a; for (int i = 0; i < n; ++i) a.add (std::round (v[i] * 10000.0f) / 10000.0f); return a; }
        void save()
        {
            changes.fetch_add (1);
            auto* root = new juce::DynamicObject();
            juce::Array<juce::var> fl; juce::Array<juce::var> items;
            {
                std::lock_guard<std::mutex> g (lock);
                for (auto& f : folders) fl.add (f);
                for (auto& [k, e] : byPath)
                {
                    auto* o = new juce::DynamicObject();
                    o->setProperty ("p", e.path); o->setProperty ("s", e.size); o->setProperty ("m", e.modMs);
                    o->setProperty ("ok", e.analysed); o->setProperty ("bad", e.failed);
                    o->setProperty ("bpm", e.a.bpm); o->setProperty ("bc", e.a.bpmConfidence); o->setProperty ("fb", e.a.firstBeatSec); o->setProperty ("db", e.a.downbeatSec);
                    o->setProperty ("key", e.a.key); o->setProperty ("kc", e.a.keyConfidence); o->setProperty ("tc", e.a.tuningCents);
                    o->setProperty ("lufs", e.a.lufs); o->setProperty ("len", e.a.lengthSec);
                    o->setProperty ("ch", arr (e.a.chroma.data(), 12)); o->setProperty ("tb", arr (e.a.timbre.data(), 8)); o->setProperty ("th", arr (e.a.thumb.data(), 160)); o->setProperty ("cu", arr (e.cues.data(), 4)); o->setProperty ("pl", e.plays); o->setProperty ("lp", e.lastPlayedMs);
                    o->setProperty ("st", e.stars); o->setProperty ("no", e.notes); o->setProperty ("pr", e.producer); o->setProperty ("le", e.lease); o->setProperty ("tg", e.tags);
                    if (e.tagMute.isNotEmpty()) o->setProperty ("tm", e.tagMute);
                    items.add (juce::var (o));
                }
            }
            root->setProperty ("version", 1); root->setProperty ("folders", fl); root->setProperty ("items", items);
            index.getParentDirectory().createDirectory();
            const auto tmp = index.getSiblingFile (index.getFileName() + ".tmp");
            if (tmp.replaceWithText (juce::JSON::toString (juce::var (root), true))) tmp.moveFileTo (index);
        }
        void load()
        {
            const auto v = juce::JSON::parse (index);
            if (! v.isObject()) return;
            std::lock_guard<std::mutex> g (lock);
            if (auto* fl = v["folders"].getArray()) for (auto& f : *fl) folders.addIfNotAlreadyThere (f.toString());
            if (auto* it = v["items"].getArray())
                for (auto& o : *it)
                {
                    Entry e; e.path = o["p"].toString(); if (e.path.isEmpty()) continue;
                    e.name = juce::File (e.path).getFileNameWithoutExtension();
                    e.size = (juce::int64) o["s"]; e.modMs = (juce::int64) o["m"]; e.analysed = (bool) o["ok"]; e.failed = (bool) o["bad"];
                    e.a.bpm = o["bpm"]; e.a.bpmConfidence = o["bc"]; e.a.firstBeatSec = o["fb"]; e.a.downbeatSec = o["db"];
                    e.a.key = o["key"]; e.a.keyConfidence = o["kc"]; e.a.tuningCents = o["tc"]; e.a.lufs = o["lufs"]; e.a.lengthSec = o["len"];
                    if (auto* c = o["ch"].getArray()) for (int i = 0; i < 12 && i < c->size(); ++i) e.a.chroma[(size_t) i] = (float) (double) (*c)[i];
                    if (auto* c = o["tb"].getArray()) for (int i = 0; i < 8 && i < c->size(); ++i) e.a.timbre[(size_t) i] = (float) (double) (*c)[i];
                    if (auto* c = o["th"].getArray()) for (int i = 0; i < 160 && i < c->size(); ++i) e.a.thumb[(size_t) i] = (float) (double) (*c)[i];
                    if (auto* c = o["cu"].getArray()) for (int i = 0; i < 4 && i < c->size(); ++i) e.cues[(size_t) i] = (float) (double) (*c)[i];
                    e.plays = o["pl"]; e.lastPlayedMs = (juce::int64) o["lp"];
                    e.stars = o["st"]; e.notes = o["no"].toString(); e.producer = o["pr"].toString(); e.lease = o["le"].toString(); e.tags = o["tg"].toString();
                    e.tagMute = o["tm"].toString();
                    byPath[e.path] = e;
                }
        }
    };
}}
