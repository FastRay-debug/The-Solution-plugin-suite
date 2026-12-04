#pragma once
// Time-savers (4 Dec 2026): the engine-side parts, kept free of the plug-in so they can be tested on their own.
//  - Smart start: measures a few seconds of the track (level, spectrum balance, dynamics, stereo width) and suggests
//    a starting point for the current module, with the reasons in plain English.
//  - Song-section scenes: bar-range snapshots that glide between settings at the section boundaries (host PPQ).
//  - Action recorder: a sequence of control moves that can be replayed on another instance (same values or same moves).
//  - Recall sheet: every non-default setting of every Solution instance in the session, as printable HTML and TXT.
//  - Session roster: every live Solution instance (any module, any plug-in binary in the DAW) publishes a small file
//    with its settings; templates, recall sheets and the shared to-do list read it, and requests go to a per-instance inbox.
#include <juce_core/juce_core.h>
#include <juce_audio_basics/juce_audio_basics.h>
#include <map>
#include <vector>
#include <cmath>
#include <algorithm>

namespace SolutionTime
{
    //==============================================================================
    // Smart start
    struct Features
    {
        double seconds = 0, rmsDb = -120, peakDb = -120, crestDb = 0;
        double lowShare = 0, midShare = 0, highShare = 0;     // energy below 150 Hz / 150 Hz-5 kHz / above 5 kHz (sum = 1)
        double width = 0;                                      // side energy / mid energy (0 = mono, 1 = as much side as mid)
        double correlation = 1;                                // L/R correlation (-1..1)
        double dynamicsDb = 0;                                 // spread of the 100 ms loudness (90th - 10th percentile, dB)
    };

    // Measures the samples. Silent stretches (below -70 dBFS per 100 ms) are left out of the dynamics reading.
    inline Features analyse (const float* L, const float* R, int n, double fs)
    {
        Features f; if (n <= 0 || fs <= 0) return f;
        f.seconds = n / fs;
        auto lpC = juce::IIRCoefficients::makeLowPass (fs, 150.0), hpC = juce::IIRCoefficients::makeHighPass (fs, 5000.0);
        juce::IIRFilter lp1, lp2, hp1, hp2; lp1.setCoefficients (lpC); lp2.setCoefficients (lpC); hp1.setCoefficients (hpC); hp2.setCoefficients (hpC);
        double sum = 0, lo = 0, hi = 0, mid2 = 0, side2 = 0, lr = 0, ll = 0, rr = 0, peak = 0;
        const int win = std::max (1, (int) (fs * 0.1)); double wSum = 0; int wN = 0; std::vector<double> wins;
        for (int i = 0; i < n; ++i)
        {
            const double l = L[i], r = R != nullptr ? R[i] : L[i], m = 0.5 * (l + r), s = 0.5 * (l - r);
            sum += 0.5 * (l * l + r * r); peak = std::max (peak, std::max (std::abs (l), std::abs (r)));
            mid2 += m * m; side2 += s * s; lr += l * r; ll += l * l; rr += r * r;
            const double a = lp2.processSingleSampleRaw (lp1.processSingleSampleRaw ((float) m));
            const double b = hp2.processSingleSampleRaw (hp1.processSingleSampleRaw ((float) m));
            lo += a * a; hi += b * b;
            wSum += 0.5 * (l * l + r * r); if (++wN == win) { const double db = 10.0 * std::log10 (wSum / wN + 1e-20); if (db > -70.0) wins.push_back (db); wSum = 0; wN = 0; }
        }
        const double ms = sum / n;
        f.rmsDb = 10.0 * std::log10 (ms + 1e-20); f.peakDb = 20.0 * std::log10 (peak + 1e-12); f.crestDb = f.peakDb - f.rmsDb;
        const double tot = std::max (1e-20, mid2);
        f.lowShare = juce::jlimit (0.0, 1.0, lo / tot); f.highShare = juce::jlimit (0.0, 1.0 - f.lowShare, hi / tot); f.midShare = std::max (0.0, 1.0 - f.lowShare - f.highShare);
        f.width = side2 / std::max (1e-20, mid2);
        f.correlation = (ll > 0 && rr > 0) ? lr / std::sqrt (ll * rr) : 1.0;
        if (wins.size() >= 3) { std::sort (wins.begin(), wins.end()); f.dynamicsDb = wins[(size_t) (wins.size() * 9 / 10)] - wins[(size_t) (wins.size() / 10)]; }
        return f;
    }

    struct Suggestion
    {
        juce::String preset;                           // a factory preset of this module to start from ("" = none)
        std::map<juce::String, float> values;          // extra settings on top, in real units
        juce::StringArray why;                         // plain-English reasons, one per line
        juce::String heard;                            // what it heard, in one line
    };

    inline juce::String describe (const Features& f)
    {
        const char* bal = f.lowShare > 0.45 ? "bass-heavy" : f.highShare > 0.25 ? "bright" : f.highShare < 0.03 ? "dark" : "balanced";
        const char* wid = f.width < 0.03 ? "mono" : f.width < 0.25 ? "a little wide" : f.width < 0.7 ? "wide" : "very wide";
        const char* dyn = f.crestDb > 18 ? "very punchy (big peaks)" : f.crestDb > 12 ? "punchy" : "dense (already squashed)";
        return juce::String (f.rmsDb, 1) + " dBFS average, " + bal + ", " + wid + ", " + dyn;
    }

    // moduleKey: "bunker", "loft", "pitwall"... (PresetManager::moduleKeyFor). Rules are simple and explainable on purpose.
    inline Suggestion suggest (const juce::String& moduleKey, const Features& f)
    {
        Suggestion s; s.heard = describe (f);
        auto why = [&] (const juce::String& t) { s.why.add (t); };
        const bool lowsHeavy = f.lowShare > 0.45, dull = f.highShare < 0.03, punchy = f.crestDb > 14, mono = f.width < 0.03, wide = f.width > 0.35;
        const juce::String k = moduleKey;
        if (k == "bunker")
        {
            if (lowsHeavy && ! mono) { s.preset = "Tight 808 Mono Lows"; why ("Most of the energy is in the lows and they are spread in stereo - mono-ing the lows and taming the boom keeps them solid on every system."); }
            else if (f.lowShare < 0.15) { s.preset = "Club Sub Weight"; why ("There is very little low end - the sub synth adds weight an octave down."); }
            else { s.preset = "Felt Not Heard"; why ("The lows are already balanced - a little infrasonic lift adds weight you feel without changing the tone."); }
        }
        else if (k == "loft")
        {
            if (dull) { s.preset = "Vocal Air"; why ("Very little above 5 kHz - the air tubes open the top end, Smooth keeps the S's in check."); }
            else if (mono) { s.preset = "Overhead Pad"; why ("The source is mono - lifting it overhead with some ceiling gives it space without widening the mix."); }
            else { s.preset = "Low Ceiling Booth"; why ("The top end is already there - a low ceiling adds closeness without more air."); }
        }
        else if (k == "orbit")
        {
            if (punchy) { s.preset = "Warm Tube Push"; why ("Big peaks - the tube rounds them off and adds warmth."); }
            else { s.preset = "Dark BBD Echo"; why ("Dense material - a dark bucket-brigade echo adds depth without getting in the way."); }
        }
        else if (k == "void")
        {
            if (mono || ! wide) { s.preset = "Small Bright Room"; why ("A narrow, dry source - a small bright room gives it a place to sit."); }
            else { s.preset = "Impossible Hall"; why ("Already wide - a big warped hall at a low mix adds size rather than width."); }
        }
        else if (k == "anchor")
        {
            if (punchy) { s.preset = "Drum Bus Clip"; why ("Big peaks (crest " + juce::String (f.crestDb, 1) + " dB) - clipping the tips buys loudness with no pumping."); }
            else { s.preset = "Loud Master Safe"; why ("Already dense - a gentle clip with a clean blend keeps it safe without more squash."); }
        }
        else if (k == "aether")
        {
            if (punchy) { s.preset = "Ducked Tape Echo"; why ("Lots of space between hits - a ducked echo fills the gaps and gets out of the way."); }
            else { s.preset = "Grain Shimmer"; why ("Sustained material - a grain cloud adds shimmer behind it."); }
        }
        else if (k == "mosaic") { s.preset = f.crestDb > 14 ? "Gentle Morph" : "Full Morph"; why (f.crestDb > 14 ? "Sharp transients - a gentle morph keeps the hits crisp." : "Smooth material - it can take the full morph."); }
        else if (k == "innerspace") { s.preset = wide ? "Wide Mains" : "Nearfields"; why (wide ? "A wide mix - wide mains show the edges of it." : "A narrow mix - nearfields are the honest check."); }
        else if (k == "land") { s.preset = punchy ? "Backyard 10 m" : "Across the Field"; why (punchy ? "Punchy hits carry - a backyard distance keeps them clear." : "Sustained sound - across the field sounds natural for pads and ambience."); }
        else if (k == "scope")
        {
            if (lowsHeavy && ! mono) { s.preset = "Mono Lows Check"; why ("Heavy, wide lows - mono below 120 Hz keeps the low end solid."); }
            else { s.preset = "Light Suite Glue"; why ("A balanced mix - light glue ties it together."); }
        }
        else if (k == "crate") { s.preset = "Beat Under Vocal"; why ("A gentle duck and low cut keep the beat under your vocal."); }
        else if (k == "pitwall")
        {
            if (punchy && f.lowShare > 0.25) { s.preset = "Drum Stems -20"; why ("Punchy with a lot of low end - drums: -20 leaves room for the peaks."); }
            else if (wide && f.crestDb < 12) { s.preset = "Full Mix Gentle Ride"; why ("Wide and dense - a full mix: a slow ride follows the song without pumping."); }
            else { s.preset = "Vocal -18 Set"; why ("A mono-ish source with a steady level - set it once at -18."); }
        }
        else
        {   // modules without their own presets: the suite-wide ones
            if (lowsHeavy) { s.preset = "Mono-Safe Sub"; why ("Most of the energy is in the lows - keep them narrow and safe."); }
            else if (mono) { s.preset = "Wide Chorus Lift"; why ("The source is mono - a width lift gives it room."); }
            else { s.preset = "-0.5 dBFS Master Glue"; why ("Balanced and already wide - a little depth and glue."); }
        }
        // Gain staging on the way in: everything that models hardware likes about -18 dBFS average.
        if (k != "pitwall" && f.rmsDb > -60.0 && std::abs (f.rmsDb + 18.0) > 6.0)
        {
            const float t = (float) juce::jlimit (-24.0, 24.0, std::round ((-18.0 - f.rmsDb) * 2.0) / 2.0);
            s.values["trim_in_db"] = t; s.values["trim_out_db"] = -t;
            why ("It comes in at " + juce::String (f.rmsDb, 1) + " dBFS - input trim " + (t > 0 ? "+" : "") + juce::String (t, 1) + " dB drives it at about -18, output trim keeps your level.");
        }
        return s;
    }

    //==============================================================================
    // Song-section scenes
    struct Scene { int startBar = 1, endBar = 4; juce::String name; std::map<juce::String, float> values; };   // bars 1-based inclusive; values 0..1

    class SceneList
    {
    public:
        std::vector<Scene> scenes;                     // sorted by start bar, never overlapping (message thread)

        void add (Scene s)
        {
            s.startBar = std::max (1, s.startBar); s.endBar = std::max (s.startBar, s.endBar);
            // a new scene takes its bars from any scene it overlaps
            std::vector<Scene> keep;
            for (auto& o : scenes)
            {
                if (o.endBar < s.startBar || o.startBar > s.endBar) { keep.push_back (o); continue; }
                if (o.startBar < s.startBar) { auto a = o; a.endBar = s.startBar - 1; keep.push_back (a); }
                if (o.endBar > s.endBar) { auto b = o; b.startBar = s.endBar + 1; keep.push_back (b); }
            }
            keep.push_back (std::move (s)); scenes = std::move (keep); sort(); resetPlayback();
        }
        void removeAt (int i) { if (juce::isPositiveAndBelow (i, (int) scenes.size())) scenes.erase (scenes.begin() + i); resetPlayback(); }
        void sort() { std::sort (scenes.begin(), scenes.end(), [] (const Scene& a, const Scene& b) { return a.startBar < b.startBar; }); }
        int indexAtBar (int bar) const { for (int i = 0; i < (int) scenes.size(); ++i) if (bar >= scenes[(size_t) i].startBar && bar <= scenes[(size_t) i].endBar) return i; return -1; }
        static int barAt (double ppq, double beatsPerBar) { return (int) std::floor (ppq / std::max (0.25, beatsPerBar) + 1e-9) + 1; }

        // Values to set at host position ppq. A scene glides in over `glideBeats` from its first downbeat, starting from the
        // scene right before it (if it touches) or from wherever the controls were. Missing values mean "default"
        // (`defaults` holds every control's default, 0..1). Returns the active scene (-1 = outside every scene: nothing to do).
        int evaluate (double ppq, double beatsPerBar, double glideBeats, const std::map<juce::String, float>& current,
                      const std::map<juce::String, float>& defaults, std::map<juce::String, float>& out)
        {
            out.clear();
            const int bar = barAt (ppq, beatsPerBar), a = indexAtBar (bar);
            if (a != lastActive)
            {
                from.clear();
                const int prev = indexAtBar (a >= 0 ? scenes[(size_t) a].startBar - 1 : -1);
                for (auto& [id, d] : defaults)
                {
                    if (prev >= 0) { auto it = scenes[(size_t) prev].values.find (id); from[id] = it != scenes[(size_t) prev].values.end() ? it->second : d; }
                    else { auto it = current.find (id); from[id] = it != current.end() ? it->second : d; }
                }
                lastActive = a;
            }
            if (a < 0) return a;
            const auto& sc = scenes[(size_t) a];
            const double into = ppq - (sc.startBar - 1) * std::max (0.25, beatsPerBar);
            const double k = glideBeats <= 0.0 ? 1.0 : juce::jlimit (0.0, 1.0, into / glideBeats), sm = k * k * (3.0 - 2.0 * k);
            for (auto& [id, d] : defaults)
            {
                auto t = sc.values.find (id); const float target = t != sc.values.end() ? t->second : d;
                auto f = from.find (id); const float start = f != from.end() ? f->second : target;
                if (std::abs (target - start) < 1e-7f && t == sc.values.end()) { out[id] = target; continue; }
                out[id] = (float) (start + (target - start) * sm);
            }
            return a;
        }
        void resetPlayback() { lastActive = -2; }

        juce::String toString() const
        {
            juce::StringArray lines;
            for (auto& s : scenes)
            {
                juce::StringArray kv; for (auto& [id, v] : s.values) kv.add (id + "=" + juce::String (v, 5));
                lines.add (juce::String (s.startBar) + "|" + juce::String (s.endBar) + "|" + s.name.removeCharacters ("|\r\n") + "|" + kv.joinIntoString (","));
            }
            return lines.joinIntoString ("\n");
        }
        void fromString (const juce::String& str)
        {
            scenes.clear();
            for (auto& line : juce::StringArray::fromLines (str))
            {
                auto f = juce::StringArray::fromTokens (line, "|", ""); if (f.size() < 4) continue;
                Scene s; s.startBar = f[0].getIntValue(); s.endBar = f[1].getIntValue(); s.name = f[2];
                for (auto& kv : juce::StringArray::fromTokens (f[3], ",", ""))
                    if (kv.containsChar ('=')) s.values[kv.upToFirstOccurrenceOf ("=", false, false)] = kv.fromFirstOccurrenceOf ("=", false, false).getFloatValue();
                if (s.startBar >= 1 && s.endBar >= s.startBar) scenes.push_back (std::move (s));
            }
            sort(); resetPlayback();
        }
    private:
        int lastActive = -2;
        std::map<juce::String, float> from;
    };

    //==============================================================================
    // Action recorder: control moves in 0..1, merged while one control keeps moving.
    struct ActionStep { juce::String id; float from = 0, to = 0; double tMs = 0; };

    class ActionRecorder
    {
    public:
        bool recording = false;
        std::vector<ActionStep> steps;
        void start (double nowMs) { recording = true; steps.clear(); t0 = nowMs; }
        void stop() { recording = false; }
        void note (const juce::String& id, float from, float to, double nowMs)
        {
            if (! recording || std::abs (to - from) < 1e-7f) return;
            const double t = nowMs - t0;
            if (! steps.empty() && steps.back().id == id && t - steps.back().tMs < 600.0) { steps.back().to = to; steps.back().tMs = t; return; }   // one knob turn = one step
            steps.push_back ({ id, from, to, t });
        }
        static juce::var toVar (const std::vector<ActionStep>& st, const juce::String& name, const juce::String& module)
        {
            juce::Array<juce::var> arr;
            for (auto& s : st) { juce::DynamicObject::Ptr o = new juce::DynamicObject(); o->setProperty ("id", s.id); o->setProperty ("from", s.from); o->setProperty ("to", s.to); o->setProperty ("t", s.tMs); arr.add (juce::var (o.get())); }
            juce::DynamicObject::Ptr r = new juce::DynamicObject(); r->setProperty ("name", name); r->setProperty ("module", module); r->setProperty ("steps", arr);
            return juce::var (r.get());
        }
        static std::vector<ActionStep> fromVar (const juce::var& v)
        {
            std::vector<ActionStep> st;
            if (auto* a = v.getProperty ("steps", {}).getArray())
                for (auto& s : *a) st.push_back ({ s.getProperty ("id", {}).toString(), (float) (double) s.getProperty ("from", 0.0), (float) (double) s.getProperty ("to", 0.0), (double) s.getProperty ("t", 0.0) });
            return st;
        }
        // What the recording does to `current` (0..1 per control): the same end values, or the same moves (relative).
        static std::map<juce::String, float> result (const std::vector<ActionStep>& st, const std::map<juce::String, float>& current, bool relative)
        {
            std::map<juce::String, float> out;
            for (auto& s : st)
            {
                auto c = current.find (s.id); if (c == current.end()) continue;
                const float base = out.count (s.id) ? out[s.id] : c->second;
                out[s.id] = relative ? juce::jlimit (0.0f, 1.0f, base + (s.to - s.from)) : s.to;
            }
            return out;
        }
        double t0 = 0;
    };

    //==============================================================================
    // Recall sheet
    struct RecallEntry
    {
        juce::String module, track, host, notes;
        struct Row { juce::String name, value, def; };
        std::vector<Row> rows;                         // non-default settings only
        juce::StringArray todo;
    };

    inline juce::String recallText (const std::vector<RecallEntry>& es, const juce::String& title, const juce::Time& when)
    {
        juce::String t; t << "RECALL SHEET - " << title << "\n" << when.formatted ("%d %b %Y %H:%M") << " - " << (int) es.size() << " Solution plug-in(s)\n";
        juce::StringArray todo; for (auto& e : es) for (auto& x : e.todo) todo.addIfNotAlreadyThere (x);
        for (auto& e : es)
        {
            t << "\n== " << (e.track.isNotEmpty() ? e.track : juce::String ("(unnamed track)")) << " - " << e.module << " ==\n";
            if (e.notes.isNotEmpty()) t << "Notes: " << e.notes.replace ("\n", " / ") << "\n";
            if (e.rows.empty()) t << "  everything at its default\n";
            for (auto& r : e.rows) t << "  " << r.name.paddedRight (' ', 28) << " " << r.value.paddedRight (' ', 14) << " (default " << r.def << ")\n";
        }
        if (! todo.isEmpty()) { t << "\nSESSION TO-DO\n"; for (auto& x : todo) t << "  [ ] " << x << "\n"; }
        return t;
    }

    inline juce::String recallHtml (const std::vector<RecallEntry>& es, const juce::String& title, const juce::Time& when)
    {
        auto esc = [] (const juce::String& s) { return s.replace ("&", "&amp;").replace ("<", "&lt;").replace (">", "&gt;"); };
        juce::String h; h << "<!DOCTYPE html><html><head><meta charset=\"utf-8\"><title>Recall sheet - " << esc (title) << "</title><style>"
          "body{font-family:Segoe UI,Helvetica,sans-serif;margin:24px;color:#111}h1{font-size:20px;margin:0}h2{font-size:15px;margin:18px 0 4px;border-bottom:2px solid #c2410c}"
          "table{border-collapse:collapse;width:100%}td,th{border-bottom:1px solid #ddd;padding:3px 6px;font-size:12px;text-align:left}td.v{font-family:Consolas,monospace}"
          ".n{background:#fff7ed;padding:4px 8px;font-size:12px}.m{color:#666;font-size:12px}@media print{h2{break-after:avoid}}</style></head><body>"
          "<h1>Recall sheet - " << esc (title) << "</h1><div class=\"m\">" << when.formatted ("%d %b %Y %H:%M") << " &middot; " << (int) es.size() << " Solution plug-in(s) &middot; Billet Audio Works</div>";
        juce::StringArray todo; for (auto& e : es) for (auto& x : e.todo) todo.addIfNotAlreadyThere (x);
        for (auto& e : es)
        {
            h << "<h2>" << esc (e.track.isNotEmpty() ? e.track : juce::String ("(unnamed track)")) << " &middot; " << esc (e.module) << "</h2>";
            if (e.notes.isNotEmpty()) h << "<div class=\"n\">" << esc (e.notes).replace ("\n", "<br>") << "</div>";
            if (e.rows.empty()) { h << "<div class=\"m\">Everything at its default.</div>"; continue; }
            h << "<table><tr><th>Control</th><th>Setting</th><th>Default</th></tr>";
            for (auto& r : e.rows) h << "<tr><td>" << esc (r.name) << "</td><td class=\"v\">" << esc (r.value) << "</td><td class=\"v\">" << esc (r.def) << "</td></tr>";
            h << "</table>";
        }
        if (! todo.isEmpty()) { h << "<h2>Session to-do</h2><ul>"; for (auto& x : todo) h << "<li>&#9744; " << esc (x) << "</li>"; h << "</ul>"; }
        h << "</body></html>";
        return h;
    }

    //==============================================================================
    // Session roster: one small file per live instance, plus an inbox file for requests (message thread only).
    struct Roster
    {
        static juce::File& folderOverride() { static juce::File f; return f; }      // tests: roster, templates and actions go under here
        static constexpr double liveSeconds = 8.0;                                   // a file older than this belongs to a closed instance

        static void publish (const juce::File& dir, const juce::String& uid, const juce::String& json, juce::String& lastWritten)
        {
            const auto f = dir.getChildFile (uid + ".json");
            if (json != lastWritten || ! f.existsAsFile()) { dir.createDirectory(); if (f.replaceWithText (json)) lastWritten = json; }
            else f.setLastModificationTime (juce::Time::getCurrentTime());
        }
        static void remove (const juce::File& dir, const juce::String& uid) { dir.getChildFile (uid + ".json").deleteFile(); dir.getChildFile (uid + ".inbox").deleteFile(); }
        static juce::Array<juce::var> live (const juce::File& dir)
        {
            juce::Array<juce::var> out; const auto now = juce::Time::getCurrentTime();
            for (auto& f : dir.findChildFiles (juce::File::findFiles, false, "*.json"))
            {
                if ((now - f.getLastModificationTime()).inSeconds() > liveSeconds) { if ((now - f.getLastModificationTime()).inHours() > 24) f.deleteFile(); continue; }
                auto v = juce::JSON::parse (f); if (v.isObject()) out.add (v);
            }
            return out;
        }
        static void post (const juce::File& dir, const juce::String& uid, const juce::var& msg)
        {
            const auto f = dir.getChildFile (uid + ".inbox");
            auto list = juce::JSON::parse (f); if (! list.isArray()) list = juce::var (juce::Array<juce::var>());
            list.getArray()->add (msg); dir.createDirectory(); f.replaceWithText (juce::JSON::toString (list, true));
        }
        static juce::Array<juce::var> take (const juce::File& dir, const juce::String& uid)
        {
            const auto f = dir.getChildFile (uid + ".inbox"); if (! f.existsAsFile()) return {};
            auto list = juce::JSON::parse (f); f.deleteFile();
            return list.isArray() ? *list.getArray() : juce::Array<juce::var>();
        }
    };

    // Which template entry goes to which live instance: same module + same track name first, then same module in order.
    // Returns template index per instance (-1 = nothing for it).
    inline std::vector<int> matchTemplate (const juce::Array<juce::var>& tmpl, const juce::Array<juce::var>& live)
    {
        std::vector<int> pick ((size_t) live.size(), -1); std::vector<bool> used ((size_t) tmpl.size(), false);
        for (int pass = 0; pass < 2; ++pass)
            for (int i = 0; i < live.size(); ++i)
            {
                if (pick[(size_t) i] >= 0) continue;
                for (int j = 0; j < tmpl.size(); ++j)
                {
                    if (used[(size_t) j] || tmpl[j].getProperty ("module", {}).toString() != live[i].getProperty ("module", {}).toString()) continue;
                    if (pass == 0 && tmpl[j].getProperty ("track", {}).toString() != live[i].getProperty ("track", {}).toString()) continue;
                    pick[(size_t) i] = j; used[(size_t) j] = true; break;
                }
            }
        return pick;
    }
}
