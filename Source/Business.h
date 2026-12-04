#pragma once
// Licence, update checker and crash reports (4 Dec 2026) - all BUILT and tested, all SWITCHED OFF until a store is chosen.
// Matches docs/legal/PRIVACY_DRAFT.md: nothing is sent anywhere unless the person switches it on (updates) or presses
// Send (crash reports); no audio, no file names, no personal details.
//
//  - Licence: an offline key "BAW1-<payload>.<signature>" (base64url). The payload is plain "key=value" lines (product,
//    licensee, id, edition, issued, expires); the signature is RSA over SHA-256 of the payload, checked with the PUBLIC key
//    compiled in (Source/LicenceKey.h). The private key never goes in the repo: packaging/licence/licence_tool.py makes the
//    pair and signs keys on Fast Ray's own computer. Trial mode: N days from the first run. The activation screen is only
//    built with -DSOLUTION_LICENSING=ON; without it the licence is never checked and nothing is limited.
//  - Updates: when switched on, GETs a small JSON (configurable URL) at most once a day, compares versions, shows a
//    notice with a link. It never downloads or installs anything.
//  - Crash reports: when switched on, each plug-in leaves a "running" marker in the Logs folder and removes it when it
//    closes cleanly; a marker left behind = it closed unexpectedly -> a report file (version, module, host program,
//    OS, uptime, stack if there is one - scrubbed of paths and names). The person can read it, send it (configurable
//    URL) or delete it.
#include <juce_core/juce_core.h>
#include <juce_cryptography/juce_cryptography.h>
#include "Vendor.h"
#include "LicenceKey.h"

#ifndef SOLUTION_LICENSING
 #define SOLUTION_LICENSING 0
#endif

namespace SolutionBiz
{
    //==============================================================================================
    // Settings (Settings/business.json, shared by every Solution plug-in). Everything defaults to OFF.
    struct Settings
    {
        bool updateCheck = false;   juce::String updateUrl;   juce::int64 lastUpdateCheck = 0; juce::String skipVersion;
        bool crashReports = false;  juce::String crashUrl;
        bool licensing = false;     juce::String licenceKey;  juce::int64 trialStart = 0, lastSeen = 0;

        static juce::File& fileOverride() { static juce::File f; return f; }                     // tests
        static juce::File file() { return fileOverride() != juce::File() ? fileOverride() : SolutionVendor::userFolder ("Settings").getChildFile ("business.json"); }
        static Settings load()
        {
            Settings s; const auto v = juce::JSON::parse (file().loadFileAsString());
            if (! v.isObject()) return s;
            s.updateCheck = v.getProperty ("updateCheck", false); s.updateUrl = v.getProperty ("updateUrl", {}).toString();
            s.lastUpdateCheck = (juce::int64) v.getProperty ("lastUpdateCheck", 0); s.skipVersion = v.getProperty ("skipVersion", {}).toString();
            s.crashReports = v.getProperty ("crashReports", false); s.crashUrl = v.getProperty ("crashUrl", {}).toString();
            s.licensing = v.getProperty ("licensing", false); s.licenceKey = v.getProperty ("licenceKey", {}).toString();
            s.trialStart = (juce::int64) v.getProperty ("trialStart", 0); s.lastSeen = (juce::int64) v.getProperty ("lastSeen", 0);
            return s;
        }
        bool save() const
        {
            auto* o = new juce::DynamicObject();
            o->setProperty ("updateCheck", updateCheck); o->setProperty ("updateUrl", updateUrl); o->setProperty ("lastUpdateCheck", lastUpdateCheck); o->setProperty ("skipVersion", skipVersion);
            o->setProperty ("crashReports", crashReports); o->setProperty ("crashUrl", crashUrl);
            o->setProperty ("licensing", licensing); o->setProperty ("licenceKey", licenceKey); o->setProperty ("trialStart", trialStart); o->setProperty ("lastSeen", lastSeen);
            file().getParentDirectory().createDirectory();
            return file().replaceWithText (juce::JSON::toString (juce::var (o)));
        }
    };

    inline juce::String productVersion()
    {
       #ifdef JucePlugin_VersionString
        return JucePlugin_VersionString;
       #else
        return "0.2.0";
       #endif
    }

    // Only http(s) addresses are accepted for the update / crash URLs.
    inline bool urlOk (const juce::String& u) { return (u.startsWithIgnoreCase ("https://") || u.startsWithIgnoreCase ("http://")) && u.length() > 10 && ! u.containsAnyOf (" \t\r\n\"'<>"); }

    //==============================================================================================
    // Versions: "1.10.0" > "1.9.3"; a leading "v" is ignored; "1.4.0-beta2" < "1.4.0"; missing parts count as 0.
    inline int compareVersions (juce::String a, juce::String b)
    {
        auto split = [] (juce::String v, juce::String& pre)
        {
            v = v.trim(); if (v.startsWithIgnoreCase ("v")) v = v.substring (1);
            pre = v.contains ("-") ? v.fromFirstOccurrenceOf ("-", false, false) : juce::String();
            v = v.upToFirstOccurrenceOf ("-", false, false).upToFirstOccurrenceOf ("+", false, false);
            std::vector<int> n; for (auto& p : juce::StringArray::fromTokens (v, ".", "")) n.push_back (p.getIntValue());
            return n;
        };
        juce::String pa, pb; auto x = split (a, pa), y = split (b, pb);
        for (size_t i = 0; i < std::max (x.size(), y.size()); ++i)
        {
            const int u = i < x.size() ? x[i] : 0, w = i < y.size() ? y[i] : 0;
            if (u != w) return u < w ? -1 : 1;
        }
        if (pa.isEmpty() != pb.isEmpty()) return pa.isEmpty() ? 1 : -1;          // a release beats its pre-release
        return pa.compareNatural (pb) < 0 ? -1 : pa.compareNatural (pb) > 0 ? 1 : 0;
    }

    //==============================================================================================
    // Update checker. The JSON: { "latest": "1.4.0", "url": "https://.../download", "notes": "..." }
    struct UpdateInfo { bool ok = false, newer = false; juce::String latest, url, notes, error; };

    inline UpdateInfo parseUpdate (const juce::String& body, const juce::String& current, const juce::String& skip = {})
    {
        UpdateInfo r; const auto v = juce::JSON::parse (body);
        if (! v.isObject()) { r.error = "The update address didn't answer with update information"; return r; }
        r.latest = v.getProperty ("latest", v.getProperty ("version", {})).toString().trim();
        if (r.latest.isEmpty() || ! r.latest.containsAnyOf ("0123456789")) { r.error = "No version number in the answer"; return r; }
        r.url = v.getProperty ("url", {}).toString(); if (! urlOk (r.url)) r.url = {};
        r.notes = v.getProperty ("notes", {}).toString().substring (0, 400);
        r.ok = true; r.newer = compareVersions (r.latest, current) > 0 && (skip.isEmpty() || compareVersions (r.latest, skip) != 0);
        return r;
    }

    // The address that is asked: the configured URL + product and version (the only things sent, as the privacy note says).
    inline juce::URL updateQuery (const juce::String& url, const juce::String& current)
    {
        return juce::URL (url).withParameter ("product", "The Solution").withParameter ("version", current);
    }

    // Blocking fetch (call it from a background thread). Never downloads anything but this JSON.
    inline UpdateInfo fetchUpdate (const juce::String& url, const juce::String& current, const juce::String& skip = {}, int timeoutMs = 6000)
    {
        UpdateInfo r;
        if (! urlOk (url)) { r.error = "Set an update address (http / https) first"; return r; }
        int status = 0;
        auto in = updateQuery (url, current).createInputStream (juce::URL::InputStreamOptions (juce::URL::ParameterHandling::inAddress)
                                                                   .withConnectionTimeoutMs (timeoutMs).withStatusCode (&status).withNumRedirectsToFollow (3));
        if (in == nullptr) { r.error = "Couldn't reach the update address"; return r; }
        const auto body = in->readEntireStreamAsString();
        if (status != 0 && status != 200) { r.error = "The update address answered " + juce::String (status); return r; }
        return parseUpdate (body.substring (0, 64 * 1024), current, skip);
    }

    class UpdateChecker : private juce::Thread
    {
    public:
        UpdateChecker() : juce::Thread ("Solution update check") {}
        ~UpdateChecker() override { stopThread (8000); }
        // Starts a check unless one is running; done() is called on the message thread.
        bool check (const juce::String& url, const juce::String& current, const juce::String& skip, std::function<void (UpdateInfo)> done)
        {
            if (isThreadRunning()) return false;
            u = url; cur = current; sk = skip; cb = std::move (done);
            startThread(); return true;
        }
        bool busy() const { return isThreadRunning(); }
    private:
        juce::String u, cur, sk; std::function<void (UpdateInfo)> cb;
        void run() override
        {
            auto r = fetchUpdate (u, cur, sk);
            if (threadShouldExit()) return;
            auto f = cb;
            juce::MessageManager::callAsync ([f, r] { if (f) f (r); });
        }
    };

    //==============================================================================================
    // Licence keys
    struct Licence
    {
        bool valid = false; juce::String error;
        juce::String product, licensee, id, edition; juce::String issued, expires;   // dates as YYYY-MM-DD
        juce::StringPairArray fields;
    };

    inline juce::String b64url (const void* data, size_t n)
    {
        return juce::Base64::toBase64 (data, n).replace ("+", "-").replace ("/", "_").trimCharactersAtEnd ("=");
    }
    inline bool unb64url (juce::String s, juce::MemoryBlock& out)
    {
        s = s.replace ("-", "+").replace ("_", "/"); while (s.length() % 4 != 0) s << "=";
        juce::MemoryOutputStream mo (out, false);
        return juce::Base64::convertFromBase64 (mo, s);
    }
    // Big-endian bytes <-> BigInteger
    inline juce::BigInteger fromBytes (const juce::MemoryBlock& mb) { juce::BigInteger v; v.parseString (juce::String::toHexString (mb.getData(), (int) mb.getSize(), 0), 16); return v; }
    inline juce::MemoryBlock toBytes (const juce::BigInteger& v, int len)
    {
        auto hex = v.toString (16); if (hex.length() % 2) hex = "0" + hex;
        while (hex.length() < len * 2) hex = "00" + hex;
        juce::MemoryBlock mb; mb.loadFromHexString (hex); return mb;
    }

    // The number that is signed: 00 01 FF..FF 00 "BAW1" SHA-256(payload), as long as the key's modulus.
    inline juce::BigInteger signedValue (const juce::MemoryBlock& payload, int modulusBytes)
    {
        juce::SHA256 h (payload.getData(), payload.getSize());
        const auto digest = h.getRawData();
        const int tail = 4 + (int) digest.getSize(), pad = modulusBytes - 3 - tail;
        if (pad < 8) return {};
        juce::MemoryBlock m; m.ensureSize ((size_t) modulusBytes, true);
        auto* b = static_cast<juce::uint8*> (m.getData()); int i = 0;
        b[i++] = 0x00; b[i++] = 0x01; for (int k = 0; k < pad; ++k) b[i++] = 0xff; b[i++] = 0x00;
        b[i++] = 'B'; b[i++] = 'A'; b[i++] = 'W'; b[i++] = '1';
        std::memcpy (b + i, digest.getData(), digest.getSize());
        return fromBytes (m);
    }
    inline int modulusBytes (const juce::String& publicKey)
    {
        juce::BigInteger n; n.parseString (publicKey.fromFirstOccurrenceOf (",", false, false).trim(), 16);
        return (n.getHighestBit() + 8) / 8;
    }
    // publicKey: "e,n" in hex (the format juce::RSAKey uses). Returns the licence with valid = true only if the signature
    // matches, the product is The Solution and it hasn't expired on `today` (YYYY-MM-DD).
    inline Licence verifyKey (juce::String key, const juce::String& publicKey, const juce::String& today)
    {
        Licence L;
        key = key.removeCharacters (" \t\r\n");
        if (publicKey.isEmpty() || ! publicKey.contains (",")) { L.error = "This build has no licence key set up"; return L; }
        if (! key.startsWith ("BAW1-") || ! key.contains (".")) { L.error = "That isn't a Billet Audio Works licence key"; return L; }
        const auto body = key.substring (5);
        juce::MemoryBlock payload, sig;
        if (! unb64url (body.upToLastOccurrenceOf (".", false, false), payload) || ! unb64url (body.fromLastOccurrenceOf (".", false, false), sig) || payload.isEmpty() || sig.isEmpty())
        { L.error = "The key is damaged (copy it again, all of it)"; return L; }
        const int k = modulusBytes (publicKey);
        if ((int) sig.getSize() != k) { L.error = "The key doesn't match this product"; return L; }
        juce::RSAKey pub (publicKey);
        auto v = fromBytes (sig);
        pub.applyToValue (v);
        const auto expect = toBytes (signedValue (payload, k), k);
        if (v.isZero() || toBytes (v, k) != expect) { L.error = "The key's signature doesn't check out"; return L; }
        for (auto& line : juce::StringArray::fromLines (payload.toString()))
            if (line.contains ("=")) L.fields.set (line.upToFirstOccurrenceOf ("=", false, false).trim(), line.fromFirstOccurrenceOf ("=", false, false).trim());
        L.product = L.fields["product"]; L.licensee = L.fields["licensee"]; L.id = L.fields["id"]; L.edition = L.fields["edition"];
        L.issued = L.fields["issued"]; L.expires = L.fields["expires"];
        if (L.product != "The Solution") { L.error = "That key is for another product (" + L.product + ")"; return L; }
        if (L.expires.isNotEmpty() && today.isNotEmpty() && L.expires < today) { L.error = "That key ran out on " + L.expires; return L; }
        L.valid = true; return L;
    }

    // Signing (tests, and the same maths as packaging/licence/licence_tool.py). privateKey: "d,n" in hex.
    inline juce::String signKey (const juce::String& payloadText, const juce::String& privateKey)
    {
        juce::MemoryBlock payload (payloadText.toRawUTF8(), payloadText.getNumBytesAsUTF8());
        const int k = modulusBytes (privateKey);
        auto v = signedValue (payload, k);
        juce::RSAKey priv (privateKey); priv.applyToValue (v);
        const auto sig = toBytes (v, k);
        return "BAW1-" + b64url (payload.getData(), payload.getSize()) + "." + b64url (sig.getData(), sig.getSize());
    }

    //==============================================================================================
    // Trial / licence state
    struct State
    {
        enum Mode { off, licensed, trial, trialEnded };
        Mode mode = off; int daysLeft = 0; bool clockBack = false;
        juce::String licensee, edition, keyError;
        juce::String modeName() const { return mode == off ? "off" : mode == licensed ? "licensed" : mode == trial ? "trial" : "trial ended"; }
    };
    inline juce::String isoDay (juce::Time t) { return t.formatted ("%Y-%m-%d"); }

    // enabled = built with the activation screen AND switched on. Times in ms since 1970.
    inline State evaluate (bool enabled, const juce::String& key, const juce::String& publicKey, juce::int64 trialStartMs, juce::int64 lastSeenMs,
                           juce::int64 nowMs, int trialDays = 14)
    {
        State s; if (! enabled) return s;
        if (key.trim().isNotEmpty())
        {
            const auto L = verifyKey (key, publicKey, isoDay (juce::Time (nowMs)));
            if (L.valid) { s.mode = State::licensed; s.licensee = L.licensee; s.edition = L.edition; return s; }
            s.keyError = L.error;
        }
        const juce::int64 day = 24LL * 3600 * 1000;
        s.clockBack = lastSeenMs > 0 && nowMs < lastSeenMs - day;          // the computer's clock was turned back
        const juce::int64 effNow = std::max (nowMs, lastSeenMs), start = trialStartMs > 0 ? trialStartMs : nowMs;
        const int used = (int) ((effNow - start) / day);
        s.daysLeft = juce::jmax (0, trialDays - used);
        s.mode = s.daysLeft > 0 ? State::trial : State::trialEnded;
        return s;
    }
    inline bool licensingBuilt() { return SOLUTION_LICENSING != 0; }

    //==============================================================================================
    // Crash reports
    struct Crash
    {
        static juce::File& folderOverride() { static juce::File f; return f; }               // tests
        static juce::File logsFolder()
        {
            if (folderOverride() != juce::File()) return folderOverride();
           #if JUCE_WINDOWS
            return juce::File::getSpecialLocation (juce::File::windowsLocalAppData).getChildFile ("Billet Audio Works").getChildFile ("Logs");
           #else
            return juce::File::getSpecialLocation (juce::File::userApplicationDataDirectory).getChildFile ("Billet Audio Works").getChildFile ("Logs");
           #endif
        }
        static juce::File runningFolder() { return logsFolder().getChildFile ("Running"); }
        static constexpr int staleSeconds = 90;                                // a live plug-in touches its marker every few seconds

        // No paths, file names, user names, e-mail addresses or long numbers that could be serials: just the shape of the problem.
        static juce::String scrub (juce::String t)
        {
            juce::String out; const auto user = juce::SystemStats::getLogonName();
            for (auto line : juce::StringArray::fromLines (t))
            {
                juce::StringArray words; words.addTokens (line, " \t", "\"");
                for (auto& w : words)
                {
                    if (w.containsChar ('@') && w.containsChar ('.')) w = "[email]";
                    else if (w.containsChar ('\\') || w.containsChar ('/'))
                    {   // keep only the last part of a path (a module name like "The Stage.vst3" or "libc.so.6"), never folders
                        auto last = w.fromLastOccurrenceOf (w.containsChar ('\\') ? "\\" : "/", false, false);
                        const bool code = last.endsWithIgnoreCase (".dll") || last.endsWithIgnoreCase (".vst3") || last.endsWithIgnoreCase (".so") || last.containsIgnoreCase (".so.")
                                          || last.endsWithIgnoreCase (".dylib") || last.endsWithIgnoreCase (".component") || last.endsWithIgnoreCase (".clap") || last.endsWithIgnoreCase (".aaxplugin")
                                          || last.endsWithIgnoreCase (".exe") || last.contains ("(") || last.contains ("+0x");
                        w = code ? "[path]/" + last : "[path]";
                    }
                    if (user.length() > 2) w = w.replace (user, "[user]", true);
                }
                out << words.joinIntoString (" ") << "\n";
            }
            return out.trimEnd();
        }

        static juce::var report (const juce::String& kind, const juce::String& module, const juce::String& host, double uptimeSec, const juce::String& stack)
        {
            auto* o = new juce::DynamicObject();
            o->setProperty ("format", "Billet Audio Works crash report 1");
            o->setProperty ("product", "The Solution"); o->setProperty ("version", productVersion());
            o->setProperty ("module", module); o->setProperty ("kind", kind);
            o->setProperty ("host", scrub (host)); o->setProperty ("os", juce::SystemStats::getOperatingSystemName());
            o->setProperty ("arch", juce::SystemStats::isOperatingSystem64Bit() ? "64-bit" : "32-bit");
            o->setProperty ("uptimeSec", std::round (uptimeSec));
            o->setProperty ("time", juce::Time::getCurrentTime().toISO8601 (true));
            o->setProperty ("stack", scrub (stack));
            o->setProperty ("note", "No audio, no file names, no personal details. Sent only if you press Send.");
            return juce::var (o);
        }
        static juce::File write (const juce::var& rep)
        {
            logsFolder().createDirectory();
            const auto f = logsFolder().getNonexistentChildFile ("Crash report " + juce::Time::getCurrentTime().formatted ("%Y-%m-%d %H-%M-%S"), ".json", false);
            return f.replaceWithText (juce::JSON::toString (rep)) ? f : juce::File();
        }
        static juce::Array<juce::File> pending() { auto a = logsFolder().findChildFiles (juce::File::findFiles, false, "Crash report *.json"); a.sort(); return a; }

        // One marker per live plug-in (only while crash reports are on).
        static juce::File marker (const juce::String& uid) { return runningFolder().getChildFile (uid + ".txt"); }
        static void markRunning (const juce::String& uid, const juce::String& module, const juce::String& host)
        {
            runningFolder().createDirectory();
            const auto f = marker (uid);
            if (f.existsAsFile()) { f.setLastModificationTime (juce::Time::getCurrentTime()); return; }
            auto* o = new juce::DynamicObject(); o->setProperty ("module", module); o->setProperty ("host", host); o->setProperty ("started", juce::Time::currentTimeMillis());
            f.replaceWithText (juce::JSON::toString (juce::var (o)));
        }
        static void markClosed (const juce::String& uid) { marker (uid).deleteFile(); }
        // Markers nobody touched for a while = a plug-in that didn't close cleanly: each becomes a report. Returns how many.
        static int collectLeftovers (juce::int64 nowMs = juce::Time::currentTimeMillis())
        {
            int n = 0;
            for (auto& f : runningFolder().findChildFiles (juce::File::findFiles, false, "*.txt"))
            {
                if (nowMs - f.getLastModificationTime().toMilliseconds() < staleSeconds * 1000LL) continue;
                const auto v = juce::JSON::parse (f);
                const double up = (f.getLastModificationTime().toMilliseconds() - (juce::int64) v.getProperty ("started", (juce::int64) 0)) / 1000.0;
                if (write (report ("closed unexpectedly", v.getProperty ("module", {}).toString(), v.getProperty ("host", {}).toString(), juce::jmax (0.0, up),
                                   "(no stack: the plug-in or its host stopped without a chance to write one)")) != juce::File()) ++n;
                f.deleteFile();
            }
            return n;
        }
        // POSTs the report as JSON (call from a background thread). Only what is in the file is sent.
        static bool send (const juce::File& reportFile, const juce::String& url, juce::String& error, int timeoutMs = 8000)
        {
            if (! urlOk (url)) { error = "Set a crash report address (http / https) first"; return false; }
            const auto body = reportFile.loadFileAsString();
            if (! juce::JSON::parse (body).isObject()) { error = "That report can't be read"; return false; }
            int status = 0;
            auto in = juce::URL (url).withPOSTData (body).createInputStream (juce::URL::InputStreamOptions (juce::URL::ParameterHandling::inPostData)
                                                                                 .withExtraHeaders ("Content-Type: application/json").withConnectionTimeoutMs (timeoutMs).withStatusCode (&status));
            if (in == nullptr) { error = "Couldn't reach the crash report address"; return false; }
            in->readEntireStreamAsString();
            if (status != 0 && (status < 200 || status >= 300)) { error = "The address answered " + juce::String (status); return false; }
            return true;
        }
    };
}
