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
        juce::String lyrics;        // the lyrics pad for this beat (also saved with the session)
        juce::String humPrint;      // hum / beatbox search fingerprint (Hum::toString), worked out the first time you search
    };

    // What a playlist / DJ-app export said about a track: rating, hot cues, the crate / playlist it was in.
    struct ImportMeta { int stars = -1; std::array<float, 4> cues { -1.0f, -1.0f, -1.0f, -1.0f }; juce::StringArray tags; };
    struct ImportResult { int found = 0, missing = 0, rated = 0, cued = 0, crates = 0; juce::String name, format; };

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
        void setLyrics (const juce::String& path, const juce::String& text)
        {
            { std::lock_guard<std::mutex> g (lock); auto it = byPath.find (path); if (it != byPath.end()) it->second.lyrics = text; }
            save();
        }
        void setHumPrint (const juce::String& path, const juce::String& print, bool saveNow = true)
        {
            { std::lock_guard<std::mutex> g (lock); auto it = byPath.find (path); if (it != byPath.end()) it->second.humPrint = print; }
            if (saveNow) save();
        }
        void flush() { save(); }
        juce::StringArray tagsOf (const juce::String& path) const { Entry e; return find (path, e) ? juce::StringArray::fromTokens (e.tags, ",", "") : juce::StringArray(); }

        // ---- playlist / crate import: M3U / M3U8, PLS, a folder tree, CSV, DJ-app XML exports (track-collection XML,
        // NML, music-library plist) and binary .crate files. The tracks' folders join the crate; ratings and hot cues the file
        // carries are kept (applied as soon as each track is in the index); every playlist / crate / sub-folder becomes a
        // tag "pl-<name>" so you can filter by it. Tracks that aren't on this computer are counted as missing.
        static juce::String playlistTag (const juce::String& name)
        {
            juce::String t; for (auto c : name.toLowerCase().trim()) t << (juce::CharacterFunctions::isLetterOrDigit (c) ? juce::String::charToString (c) : juce::String ("-"));
            while (t.contains ("--")) t = t.replace ("--", "-");
            t = t.trimCharactersAtStart ("-").trimCharactersAtEnd ("-");
            return t.isEmpty() ? juce::String() : "pl-" + t.substring (0, 40);
        }
        static juce::String resolvePath (juce::String p, const juce::File& listDir)
        {
            p = p.trim().unquoted();
            if (p.startsWithIgnoreCase ("file:"))
            {
                p = juce::URL::removeEscapeChars (p.replace ("&amp;", "&")).fromFirstOccurrenceOf ("file:", false, false);
                while (p.startsWith ("//")) p = p.substring (1);
                if (p.startsWith ("/localhost/")) p = p.substring (10);
               #if JUCE_WINDOWS
                if (p.startsWith ("/") && p.length() > 2 && p[2] == ':') p = p.substring (1);
               #endif
            }
           #if JUCE_WINDOWS
            p = p.replaceCharacter ('/', '\\');
           #else
            if (! (p.length() > 1 && p[1] == ':')) p = p.replaceCharacter ('\\', '/');
           #endif
            if (juce::File::isAbsolutePath (p)) return juce::File (p).getFullPathName();
            return listDir.getChildFile (p).getFullPathName();
        }
        static float cueSeconds (const juce::String& v)
        {   // "83.25", "1:23.25", "01:23:250"-ish
            const auto t = v.trim(); if (t.isEmpty()) return -1.0f;
            if (t.contains (":")) { auto parts = juce::StringArray::fromTokens (t, ":", ""); double s = 0; for (auto& x : parts) s = s * 60.0 + x.getDoubleValue(); return (float) s; }
            return t.containsOnly ("0123456789.-") ? (float) t.getDoubleValue() : -1.0f;
        }
        static int starsFrom (double r)
        {   // 0-5, 0-100 (music-library apps) or 0-255 (DJ apps)
            if (r <= 0) return 0;
            if (r <= 5) return (int) std::lround (r);
            if (r <= 100) return juce::jlimit (0, 5, (int) std::lround (r / 20.0));
            return juce::jlimit (0, 5, (int) std::lround (r / 51.0));
        }
        static juce::StringArray splitCsv (const juce::String& line, juce::juce_wchar sep)
        {
            juce::StringArray out; juce::String cur; bool q = false;
            for (int i = 0; i < line.length(); ++i)
            {
                const auto c = line[i];
                if (c == '"') { if (q && i + 1 < line.length() && line[i + 1] == '"') { cur << '"'; ++i; } else q = ! q; }
                else if (c == sep && ! q) { out.add (cur.trim()); cur.clear(); }
                else cur << juce::String::charToString (c);
            }
            out.add (cur.trim()); return out;
        }

        ImportResult importPlaylist (const juce::File& f)
        {
            ImportResult res; res.name = f.getFileNameWithoutExtension();
            std::map<juce::String, ImportMeta> tracks;          // path -> what the file says
            juce::StringArray order;
            auto add = [&] (const juce::String& path, int stars, const std::array<float, 4>& cues, const juce::String& tag)
            {
                if (path.isEmpty()) return;
                if (! order.contains (path)) order.add (path);
                auto& m = tracks[path];
                if (stars >= 0) m.stars = stars;
                for (int i = 0; i < 4; ++i) if (cues[(size_t) i] >= 0) m.cues[(size_t) i] = cues[(size_t) i];
                const auto t = playlistTag (tag); if (t.isNotEmpty()) m.tags.addIfNotAlreadyThere (t);
            };
            const std::array<float, 4> noCues { -1.0f, -1.0f, -1.0f, -1.0f };
            const auto dir = f.getParentDirectory(); const auto ext = f.getFileExtension().toLowerCase();
            if (f.isDirectory())
            {   // a folder tree: every sub-folder is a crate
                res.format = "folder";
                for (const auto& it : juce::RangedDirectoryIterator (f, true, "*", juce::File::findFiles))
                {
                    const auto file = it.getFile(); if (! extensions().contains (file.getFileExtension().toLowerCase())) continue;
                    add (file.getFullPathName(), -1, noCues, file.getParentDirectory() == f ? f.getFileName() : file.getParentDirectory().getFileName());
                }
            }
            else if (ext == ".m3u" || ext == ".m3u8")
            {
                res.format = "M3U";
                for (auto& line : juce::StringArray::fromLines (f.loadFileAsString()))
                {
                    const auto t = line.trim(); if (t.isEmpty() || t.startsWith ("#")) continue;
                    add (resolvePath (t, dir), -1, noCues, res.name);
                }
            }
            else if (ext == ".pls")
            {
                res.format = "PLS";
                for (auto& line : juce::StringArray::fromLines (f.loadFileAsString()))
                    if (line.trim().startsWithIgnoreCase ("File") && line.contains ("="))
                        add (resolvePath (line.fromFirstOccurrenceOf ("=", false, false), dir), -1, noCues, res.name);
            }
            else if (ext == ".csv" || ext == ".tsv" || ext == ".txt")
            {
                res.format = "CSV";
                auto lines = juce::StringArray::fromLines (f.loadFileAsString()); lines.removeEmptyStrings();
                if (lines.size() >= 2)
                {
                    const auto h = lines[0];
                    const juce::juce_wchar sep = h.containsChar ('\t') ? '\t' : (h.containsChar (';') && ! h.containsChar (',')) ? ';' : ',';
                    auto head = splitCsv (h, sep); for (auto& x : head) x = x.toLowerCase().removeCharacters (" _-#");
                    int pathCol = -1, ratingCol = -1, listCol = -1; std::array<int, 4> cueCol { -1, -1, -1, -1 };
                    for (int c = 0; c < head.size(); ++c)
                    {
                        const auto& x = head[c];
                        if (pathCol < 0 && (x == "location" || x == "path" || x == "filepath" || x == "fullpath" || x == "file" || x == "filename")) pathCol = c;
                        else if (ratingCol < 0 && (x == "rating" || x == "stars" || x == "ranking")) ratingCol = c;
                        else if (listCol < 0 && (x == "playlist" || x == "crate")) listCol = c;
                        else for (int k = 0; k < 4; ++k) if (x == "cue" + juce::String (k + 1) || x == "hotcue" + juce::String (k + 1) || (k == 0 && x == "cue")) { if (cueCol[(size_t) k] < 0) cueCol[(size_t) k] = c; break; }
                    }
                    if (pathCol >= 0)
                        for (int i = 1; i < lines.size(); ++i)
                        {
                            const auto row = splitCsv (lines[i], sep); if (row.size() <= pathCol || row[pathCol].isEmpty()) continue;
                            std::array<float, 4> cues = noCues; for (int k = 0; k < 4; ++k) if (cueCol[(size_t) k] >= 0 && row.size() > cueCol[(size_t) k]) cues[(size_t) k] = cueSeconds (row[cueCol[(size_t) k]]);
                            add (resolvePath (row[pathCol], dir), ratingCol >= 0 && row.size() > ratingCol && row[ratingCol].isNotEmpty() ? starsFrom (row[ratingCol].getDoubleValue()) : -1, cues,
                                 listCol >= 0 && row.size() > listCol && row[listCol].isNotEmpty() ? row[listCol] : res.name);
                        }
                }
            }
            else if (ext == ".xml" || ext == ".nml")
            {
                auto xml = juce::XmlDocument::parse (f);
                if (xml != nullptr && xml->hasTagName ("DJ_PLAYLISTS"))
                {   // track-collection XML: TRACK Location / Rating 0-255 / POSITION_MARK Num Start; playlists list TRACK Key = TrackID
                    res.format = "DJ app XML"; std::map<juce::String, juce::String> byId;
                    if (auto* col = xml->getChildByName ("COLLECTION"))
                        for (auto* t : col->getChildWithTagNameIterator ("TRACK"))
                        {
                            const auto path = resolvePath (t->getStringAttribute ("Location"), dir); std::array<float, 4> cues = noCues;
                            for (auto* pm : t->getChildWithTagNameIterator ("POSITION_MARK")) { const int num = pm->getIntAttribute ("Num", -1); if (num >= 0 && num < 4) cues[(size_t) num] = (float) pm->getDoubleAttribute ("Start", -1.0); }
                            add (path, t->hasAttribute ("Rating") ? starsFrom (t->getDoubleAttribute ("Rating")) : -1, cues, {});
                            byId[t->getStringAttribute ("TrackID")] = path;
                        }
                    std::function<void (const juce::XmlElement&)> walk = [&] (const juce::XmlElement& node)
                    {
                        for (auto* c : node.getChildWithTagNameIterator ("NODE"))
                        {
                            if (c->getIntAttribute ("Type", 0) == 1) { ++res.crates; for (auto* t : c->getChildWithTagNameIterator ("TRACK")) { auto it = byId.find (t->getStringAttribute ("Key")); if (it != byId.end()) add (it->second, -1, noCues, c->getStringAttribute ("Name")); } }
                            walk (*c);
                        }
                    };
                    if (auto* pl = xml->getChildByName ("PLAYLISTS")) walk (*pl);
                }
                else if (xml != nullptr && xml->hasTagName ("NML"))
                {   // NML: ENTRY > LOCATION VOLUME / DIR ("/:Users/:me/:") / FILE, INFO RANKING 0-255, CUE_V2 START (ms) HOTCUE
                    res.format = "NML";
                    auto nmlPath = [] (const juce::String& vol, const juce::String& d, const juce::String& file)
                    {
                        auto p = d.replace ("/:", "/") + file;
                       #if JUCE_WINDOWS
                        return (vol + p).replaceCharacter ('/', '\\');
                       #else
                        juce::ignoreUnused (vol); return p;
                       #endif
                    };
                    if (auto* col = xml->getChildByName ("COLLECTION"))
                        for (auto* e : col->getChildWithTagNameIterator ("ENTRY"))
                        {
                            auto* loc = e->getChildByName ("LOCATION"); if (loc == nullptr) continue;
                            std::array<float, 4> cues = noCues;
                            for (auto* c : e->getChildWithTagNameIterator ("CUE_V2")) { const int h = c->getIntAttribute ("HOTCUE", -1); if (h >= 0 && h < 4) cues[(size_t) h] = (float) (c->getDoubleAttribute ("START", -1000.0) / 1000.0); }
                            auto* info = e->getChildByName ("INFO");
                            add (nmlPath (loc->getStringAttribute ("VOLUME"), loc->getStringAttribute ("DIR"), loc->getStringAttribute ("FILE")),
                                 info != nullptr && info->hasAttribute ("RANKING") ? starsFrom (info->getDoubleAttribute ("RANKING")) : -1, cues, {});
                        }
                    std::function<void (const juce::XmlElement&)> walk = [&] (const juce::XmlElement& node)
                    {
                        for (auto* c : node.getChildIterator())
                        {
                            if (c->hasTagName ("NODE") && c->getStringAttribute ("TYPE") == "PLAYLIST")
                                if (auto* pl = c->getChildByName ("PLAYLIST"))
                                {
                                    ++res.crates;
                                    for (auto* e : pl->getChildWithTagNameIterator ("ENTRY"))
                                        if (auto* pk = e->getChildByName ("PRIMARYKEY"))
                                        {
                                            auto key = pk->getStringAttribute ("KEY");
                                           #if JUCE_WINDOWS
                                            key = key.replace ("/:", "\\");
                                           #else
                                            key = key.fromFirstOccurrenceOf ("/:", true, false).replace ("/:", "/");
                                           #endif
                                            add (key, -1, noCues, c->getStringAttribute ("NAME"));
                                        }
                                }
                            walk (*c);
                        }
                    };
                    if (auto* pls = xml->getChildByName ("PLAYLISTS")) walk (*pls);
                }
                else if (xml != nullptr && xml->hasTagName ("plist"))
                {   // music-library plist: Tracks dict (Location, Rating 0-100) + Playlists (Name, Playlist Items > Track ID)
                    res.format = "Music library XML"; std::map<juce::String, juce::String> byId;
                    auto valueOf = [] (const juce::XmlElement& dict, const juce::String& key) -> juce::XmlElement*
                    { for (auto* c = dict.getFirstChildElement(); c != nullptr; c = c->getNextElement()) if (c->hasTagName ("key") && c->getAllSubText() == key) return c->getNextElement(); return nullptr; };
                    if (auto* root = xml->getChildByName ("dict"))
                    {
                        if (auto* tr = valueOf (*root, "Tracks"))
                            for (auto* c = tr->getFirstChildElement(); c != nullptr; c = c->getNextElement())
                                if (c->hasTagName ("dict"))
                                    if (auto* loc = valueOf (*c, "Location"))
                                    {
                                        auto* rt = valueOf (*c, "Rating"); auto* id = valueOf (*c, "Track ID");
                                        const auto path = resolvePath (loc->getAllSubText(), dir);
                                        add (path, rt != nullptr ? starsFrom (rt->getAllSubText().getDoubleValue()) : -1, noCues, {});
                                        if (id != nullptr) byId[id->getAllSubText()] = path;
                                    }
                        if (auto* pls = valueOf (*root, "Playlists"))
                            for (auto* c = pls->getFirstChildElement(); c != nullptr; c = c->getNextElement())
                            {
                                if (! c->hasTagName ("dict")) continue;
                                auto* nm = valueOf (*c, "Name"); auto* items = valueOf (*c, "Playlist Items");
                                if (nm == nullptr || items == nullptr || valueOf (*c, "Master") != nullptr) continue;
                                ++res.crates;
                                for (auto* it = items->getFirstChildElement(); it != nullptr; it = it->getNextElement())
                                    if (auto* id = valueOf (*it, "Track ID")) { auto x = byId.find (id->getAllSubText()); if (x != byId.end()) add (x->second, -1, noCues, nm->getAllSubText()); }
                            }
                    }
                }
            }
            if (tracks.empty() && (ext == ".xml" || ext == ".crate"))
            {   // anything else: the older finder (file:// locations, binary .crate files)
                const int n = importDjLibrary (f); res.found = n; res.format = ext == ".crate" ? "DJ crate file" : "XML";
                return res;
            }
            if (res.crates == 0 && res.format != "DJ app XML" && res.format != "NML" && res.format != "Music library XML") res.crates = 1;
            juce::StringArray newFolders;
            std::vector<std::pair<juce::String, ImportMeta>> found;
            for (auto& path : order)
            {
                const juce::File t (path);
                if (! t.existsAsFile() || ! extensions().contains (t.getFileExtension().toLowerCase())) { ++res.missing; continue; }
                ++res.found; const auto& m = tracks[path];
                if (m.stars > 0) ++res.rated;
                if (m.cues[0] >= 0 || m.cues[1] >= 0 || m.cues[2] >= 0 || m.cues[3] >= 0) ++res.cued;
                newFolders.addIfNotAlreadyThere (t.getParentDirectory().getFullPathName());
                found.push_back ({ t.getFullPathName(), m });
            }
            {
                std::lock_guard<std::mutex> g (lock);
                if (f.isDirectory()) { bool covered = false; for (auto& ex : folders) if (f.getFullPathName().startsWithIgnoreCase (ex)) covered = true; if (! covered) folders.addIfNotAlreadyThere (f.getFullPathName()); }
                for (auto& fo : newFolders) { bool covered = false; for (auto& ex : folders) if (fo.startsWithIgnoreCase (ex)) covered = true; if (! covered) folders.addIfNotAlreadyThere (fo); }
                for (auto& [path, m] : found)
                {
                    auto it = byPath.find (path);
                    if (it != byPath.end()) applyMeta (it->second, m);
                    else { auto& pm = pending[path]; if (m.stars >= 0) pm.stars = m.stars; for (int i = 0; i < 4; ++i) if (m.cues[(size_t) i] >= 0) pm.cues[(size_t) i] = m.cues[(size_t) i]; for (auto& t : m.tags) pm.tags.addIfNotAlreadyThere (t); }
                }
                changes.fetch_add (1);
            }
            if (res.found > 0) { save(); rescan(); }
            return res;
        }
        int pendingCount() const { std::lock_guard<std::mutex> g (lock); return (int) pending.size(); }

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
        std::map<juce::String, ImportMeta> pending;    // imported ratings / cues / crates waiting for the track to be indexed

        static void applyMeta (Entry& e, const ImportMeta& m)
        {
            if (m.stars >= 0) e.stars = m.stars;
            for (int i = 0; i < 4; ++i) if (m.cues[(size_t) i] >= 0) e.cues[(size_t) i] = m.cues[(size_t) i];
            auto tags = juce::StringArray::fromTokens (e.tags, ",", ""); tags.trim(); tags.removeEmptyStrings();
            for (auto& t : m.tags) tags.addIfNotAlreadyThere (t);
            e.tags = tags.joinIntoString (",");
        }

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
            auto pm = pending.find (e.path); if (pm != pending.end()) { applyMeta (e, pm->second); pending.erase (pm); }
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
            juce::Array<juce::var> fl; juce::Array<juce::var> items, pend;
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
                    if (e.lyrics.isNotEmpty()) o->setProperty ("ly", e.lyrics);
                    if (e.humPrint.isNotEmpty()) o->setProperty ("hp", e.humPrint);
                    items.add (juce::var (o));
                }
                for (auto& [path, m] : pending)
                {
                    auto* o = new juce::DynamicObject(); o->setProperty ("p", path); o->setProperty ("st", m.stars); o->setProperty ("cu", arr (m.cues.data(), 4)); o->setProperty ("tg", m.tags.joinIntoString (","));
                    pend.add (juce::var (o));
                }
            }
            root->setProperty ("version", 1); root->setProperty ("folders", fl); root->setProperty ("items", items); if (! pend.isEmpty()) root->setProperty ("pending", pend);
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
                    e.tagMute = o["tm"].toString(); e.lyrics = o["ly"].toString(); e.humPrint = o["hp"].toString();
                    byPath[e.path] = e;
                }
            if (auto* pe = v["pending"].getArray())
                for (auto& o : *pe)
                {
                    ImportMeta m; m.stars = o.getProperty ("st", -1); m.tags = juce::StringArray::fromTokens (o["tg"].toString(), ",", ""); m.tags.removeEmptyStrings();
                    if (auto* c = o["cu"].getArray()) for (int i = 0; i < 4 && i < c->size(); ++i) m.cues[(size_t) i] = (float) (double) (*c)[i];
                    if (o["p"].toString().isNotEmpty()) pending[o["p"].toString()] = m;
                }
        }
    };
}}
