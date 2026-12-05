#pragma once

#include <juce_core/juce_core.h>
#include "ModuleEngines.h"
#include <cmath>
#include <random>
#include <vector>
#include <functional>
#include <array>
#include <algorithm>

// Headset over Wi-Fi (4 Dec 2026): the headset's own browser opens a page served by the plug-in on the local network.
// This header holds the parts that don't need a server: where a track sits in the room (and back), which controls a
// headset may touch for each module, and the short code typed on the headset. Off by default; nothing here is saved.
namespace SolutionDSP::XrLink
{
    // Listener-relative metres, the same convention as WebXR / three.js: x = right, y = up, -z = straight ahead.
    // Azimuth: 0 = front, +90 = right, +-180 = behind. Elevation: +90 = straight up. Distance in metres.
    struct Vec3  { float x = 0, y = 0, z = 0; };
    struct Polar { float az = 0, el = 0, dist = 2; };

    // The ranges of the stage parameters (stage_azimuth -180..180, stage_elevation -90..90, stage_distance 0.5..40 m)
    static constexpr float minDist = 0.5f, maxDist = 40.0f;

    inline Vec3 toXyz (float azDeg, float elDeg, float dist)
    {
        const float a = juce::degreesToRadians (azDeg), e = juce::degreesToRadians (juce::jlimit (-90.0f, 90.0f, elDeg));
        const float d = juce::jlimit (minDist, maxDist, std::isfinite (dist) ? dist : 2.0f);
        return { d * std::cos (e) * std::sin (a), d * std::sin (e), -d * std::cos (e) * std::cos (a) };
    }

    // Back from a hand position to the track's parameters, clamped to their ranges. Straight up / down keeps az = 0.
    inline Polar toPolar (float x, float y, float z)
    {
        if (! std::isfinite (x) || ! std::isfinite (y) || ! std::isfinite (z)) return {};
        const float h = std::sqrt (x * x + z * z), d = std::sqrt (h * h + y * y);
        Polar p;
        p.az = h > 1.0e-5f ? juce::radiansToDegrees (std::atan2 (x, -z)) : 0.0f;
        p.el = d > 1.0e-5f ? juce::radiansToDegrees (std::atan2 (y, h)) : 0.0f;
        p.dist = juce::jlimit (minDist, maxDist, d);
        if (p.az > 180.0f) p.az -= 360.0f;
        if (p.az < -180.0f) p.az += 360.0f;
        p.el = juce::jlimit (-90.0f, 90.0f, p.el);
        return p;
    }

    // The module's main controls (the same list as the plug-in's Simple view), shown on the floating panel.
    inline juce::StringArray mainControls (ModuleId m)
    {
        switch (m)
        {
            case ModuleId::Bunker:     return { "bunker_sub", "bunker_dyn", "bunker_w_low", "infra_lift_db" };
            case ModuleId::Land:       return { "land_dist", "land_wind", "land_mix" };
            case ModuleId::Loft:       return { "loft_elev", "loft_ceiling", "loft_air", "loft_mix" };
            case ModuleId::Orbit:      return { "orbit_tube_drive", "orbit_regen_mix", "global_mix" };
            case ModuleId::Bridge:     return { "trim_in_db", "bridge_k1", "bridge_k2", "bridge_k3" };
            case ModuleId::Void:       return { "void_size", "void_absorb", "void_mix" };
            case ModuleId::Anchor:     return { "anchor_drive", "anchor_ceiling", "anchor_blend", "anchor_out" };
            case ModuleId::Aether:     return { "aether_cloud", "aether_dly_mix", "aether_dly_fb", "aether_dly_duck" };
            case ModuleId::Mosaic:     return { "mosaic_morph", "mosaic_x", "mosaic_y", "global_mix" };
            case ModuleId::Innerspace: return { "inner_angle", "inner_dist", "inner_room", "inner_mix" };
            case ModuleId::Scope:      return { "glue_amount", "mono_lows_hz", "trim_out_db", "global_mix" };
            case ModuleId::Crate:      return { "crate_beat_level", "crate_vocal_level", "crate_duck", "global_mix" };
            case ModuleId::PitWall:    return { "pw_target", "pw_trim" };
            case ModuleId::Matrix:     return { "mtx_macro1", "mtx_macro2", "mtx_macro3", "mtx_macro4" };
            case ModuleId::Stage: case ModuleId::Crown: case ModuleId::Chimera: case ModuleId::Unknown: default:
                                       return { "stage_depth", "stage_width", "global_mix" };
        }
    }

    // Position controls every track has (moved by grabbing it).
    inline juce::StringArray positionControls() { return { "stage_azimuth", "stage_elevation", "stage_distance", "stage_width" }; }

    // A headset may only write a module's main controls and the position controls - never transport, presets or anything else.
    inline bool allowed (ModuleId m, const juce::String& id)
    {
        return id.isNotEmpty() && (positionControls().contains (id) || mainControls (m).contains (id));
    }

    // Short code typed on the headset after opening http://<computer>:<port>/vr: 8 characters from 31 that can't be
    // mixed up (no 0 / O, 1 / I / L), about 40 bits; 5 wrong tries lock the form for a minute.
    inline juce::String makeShortCode()
    {
        static constexpr const char* alphabet = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
        std::random_device rd;
        juce::String s;
        for (int i = 0; i < 8; ++i) s << juce::String::charToString ((juce::juce_wchar) alphabet[rd() % 31u]);
        return s;
    }
    inline juce::String normaliseCode (const juce::String& typed)
    {
        return typed.toUpperCase().retainCharacters ("ABCDEFGHJKMNPQRSTUVWXYZ23456789").substring (0, 16);
    }
    inline juce::String prettyCode (const juce::String& code) { return code.length() == 8 ? code.substring (0, 4) + "-" + code.substring (4) : code; }

    // Same length, every character compared (no early exit on the first difference).
    inline bool sameSecret (const juce::String& a, const juce::String& b)
    {
        if (a.isEmpty() || a.length() != b.length()) return false;
        int diff = 0;
        for (int i = 0; i < a.length(); ++i) diff |= (int) (a[i] ^ b[i]);
        return diff == 0;
    }

    // ======================================================================================================================
    // Headset play / stop (5 Dec 2026). Off by default (the Headset panel's HEADSET PLAY / STOP, Ctrl+Alt+Shift+P), never
    // saved as on, and only for a headset that opened the link with its token. A plug-in can't press the DAW's play button
    // by itself, so the request goes, in this order, to:
    //   1. ARA 2: a Solution plug-in in the host's ARA slot (The Pit Wall / The Crate) whose host gave it ARA's playback
    //      controller - the supported way: requestStartPlayback / requestStopPlayback / requestSetPlaybackPosition.
    //   2. The Crate's own clock: a Crate running on its own clock (hook check, A/B lock, practice, audition, DJ decks) while
    //      the DAW is stopped - started / held directly.
    //   3. Only if switched on ("Headset play / stop: press Space in the DAW", off by default, Windows): a Space key press
    //      posted to the DAW's main window, which needs a Solution plug-in window to have been opened once.
    // What the button shows is read back from the host's play head (or The Crate's own clock), never assumed.
    enum class TransportCmd { none, play, stop, toggle, toStart, barBack, barForward };

    inline TransportCmd parseTransport (const juce::String& s)
    {
        if (s == "play") return TransportCmd::play;
        if (s == "stop") return TransportCmd::stop;
        if (s == "toggle") return TransportCmd::toggle;
        if (s == "start") return TransportCmd::toStart;
        if (s == "barBack") return TransportCmd::barBack;
        if (s == "barForward") return TransportCmd::barForward;
        return TransportCmd::none;
    }
    inline bool isLocate (TransportCmd c) { return c == TransportCmd::toStart || c == TransportCmd::barBack || c == TransportCmd::barForward; }

    // What the transport is doing as the plug-in last saw it. known = false: no fresh play head (the DAW isn't running audio).
    struct TransportState { bool known = false, playing = false, hasBar = false; double ppq = 0.0, beatsPerBar = 4.0, bpm = 120.0; };

    inline int barOf (double ppq, double beatsPerBar)
    {
        return 1 + (int) std::floor (std::max (0.0, ppq) / std::max (1.0, beatsPerBar) + 1.0e-6);
    }
    inline int beatOf (double ppq, double beatsPerBar)
    {
        const double bpb = std::max (1.0, beatsPerBar), inBar = std::max (0.0, ppq) - (barOf (ppq, bpb) - 1) * bpb;
        return 1 + juce::jlimit (0, (int) std::ceil (bpb) - 1, (int) std::floor (inBar + 1.0e-6));
    }
    // Song time of the start of a bar (1 = the first), at a steady tempo: ARA asks for seconds and the tempo map isn't read.
    inline double barToSeconds (int bar, double beatsPerBar, double bpm)
    {
        return std::max (0, bar - 1) * std::max (1.0, beatsPerBar) * 60.0 / (bpm > 1.0 ? bpm : 120.0);
    }
    // Where a locate command goes, as a bar (1 = the start)
    inline int locateBar (TransportCmd c, const TransportState& st)
    {
        if (c == TransportCmd::toStart || ! st.hasBar) return 1;
        const int now = barOf (st.ppq, st.beatsPerBar);
        return c == TransportCmd::barBack ? std::max (1, now - 1) : now + 1;
    }

    // A held button or a stuck controller can't hammer the DAW: at most 5 requests a second, 150 ms apart.
    struct RateLimit
    {
        static constexpr int perSecond = 5;
        static constexpr juce::uint32 minGapMs = 150;
        bool allow (juce::uint32 nowMs)
        {
            if (count > 0 && nowMs - times[(size_t) ((head + count - 1) % perSecond)] < minGapMs) return false;
            while (count > 0 && nowMs - times[(size_t) head] >= 1000u) { head = (head + 1) % perSecond; --count; }
            if (count >= perSecond) return false;
            times[(size_t) ((head + count) % perSecond)] = nowMs; ++count;
            return true;
        }
        void reset() { head = count = 0; }
    private:
        std::array<juce::uint32, perSecond> times {};
        int head = 0, count = 0;
    };

    // One Solution plug-in in the session, as the headset's play / stop sees it (message thread only).
    struct TransportTarget
    {
        enum class Op { start, stop, locate };
        virtual ~TransportTarget() = default;
        virtual int rackSlot() const = 0;
        virtual juce::String label() const = 0;                            // "The Crate (Beat)"
        virtual bool araPlayback() const { return false; }                 // in the host's ARA slot, with its playback controller
        virtual bool araDo (Op, double seconds) { juce::ignoreUnused (seconds); return false; }
        virtual bool crateOwnClock() const { return false; }               // The Crate on its own clock while the DAW is stopped
        virtual bool crateCanLocate() const { return false; }
        virtual bool crateDo (Op, double ppq) { juce::ignoreUnused (ppq); return false; }
        virtual TransportState hostState() const { return {}; }            // the host's play head (fresh only while audio runs)
        virtual TransportState ownState() const { return {}; }             // The Crate's own clock
        virtual void* hostWindow() const { return nullptr; }               // the DAW's main window (once the plug-in's window was open)
    };

    enum class Route { none, ara, crate, space };
    inline const char* routeId (Route r) { return r == Route::ara ? "ara" : r == Route::crate ? "crate" : r == Route::space ? "space" : "none"; }

    struct Plan { Route route = Route::none; TransportTarget* target = nullptr; juce::String text, why; };

    // Which way play / stop goes right now (in the order above). focusSlot = the track the headset has in front of it.
    inline Plan plan (const std::vector<TransportTarget*>& targets, int focusSlot, bool spaceOn, bool spaceSupported)
    {
        Plan p;
        auto ordered = targets;
        std::stable_sort (ordered.begin(), ordered.end(), [focusSlot] (TransportTarget* a, TransportTarget* b) { return a->rackSlot() == focusSlot && b->rackSlot() != focusSlot; });
        for (auto* t : ordered)
            if (t->araPlayback()) { p.route = Route::ara; p.target = t; p.text = "the DAW, through ARA (" + t->label() + ")"; return p; }
        for (auto* t : ordered)
            if (t->crateOwnClock()) { p.route = Route::crate; p.target = t; p.text = "The Crate's own clock (" + t->label() + ")"; return p; }
        if (spaceOn)
        {
            if (! spaceSupported) { p.why = "Pressing Space in the DAW works on Windows only"; return p; }
            for (auto* t : ordered)
                if (t->hostWindow() != nullptr) { p.route = Route::space; p.target = t; p.text = "Space in the DAW's window"; return p; }
            p.why = "Open any Solution plug-in's window once (so it knows the DAW's window), then try again";
            return p;
        }
        p.why = "Nothing here can start the DAW: put The Pit Wall or The Crate in the track's ARA slot (LUNA: WARP -> ARA), "
                "run The Crate on its own clock, or switch on 'press Space in the DAW' in the Headset panel";
        return p;
    }

    // Does it. state = the truth the button shows (host play head; The Crate's own clock for that route).
    // pressSpace (window, error) presses Space once in the DAW's window. Returns what happened, plainly; ok = it was sent.
    inline juce::String run (const Plan& p, TransportCmd cmd, const TransportState& st,
                             const std::function<bool (void*, juce::String&)>& pressSpace, bool& ok)
    {
        ok = false;
        using Op = TransportTarget::Op;
        if (cmd == TransportCmd::none) return "Unknown command";
        if (p.route == Route::none || p.target == nullptr) return p.why;
        const bool wantPlay = cmd == TransportCmd::play || (cmd == TransportCmd::toggle && ! (st.known && st.playing));
        if (p.route == Route::ara)
        {
            if (isLocate (cmd))
            {
                const int bar = locateBar (cmd, st);
                ok = p.target->araDo (Op::locate, barToSeconds (bar, st.beatsPerBar, st.bpm));
                return ok ? "Asked the DAW to go to bar " + juce::String (bar) + " (ARA)" : juce::String ("The DAW didn't take the request (ARA)");
            }
            ok = p.target->araDo (wantPlay ? Op::start : Op::stop, 0.0);
            return ok ? juce::String (wantPlay ? "Asked the DAW to play (ARA)" : "Asked the DAW to stop (ARA)") : juce::String ("The DAW didn't take the request (ARA)");
        }
        if (p.route == Route::crate)
        {
            if (isLocate (cmd))
            {
                if (! p.target->crateCanLocate()) return "The DJ decks go back with each deck's CUE, not from the headset";
                const int bar = locateBar (cmd, st);
                ok = p.target->crateDo (Op::locate, (bar - 1) * std::max (1.0, st.beatsPerBar));
                return ok ? "The Crate: bar " + juce::String (bar) : juce::String ("The Crate couldn't go there");
            }
            ok = p.target->crateDo (wantPlay ? Op::start : Op::stop, 0.0);
            return ok ? juce::String (wantPlay ? "The Crate plays (its own clock)" : "The Crate stopped (its own clock)") : juce::String ("The Crate couldn't do that");
        }
        // Space: a toggle in the DAW - pressed only when it changes something, never to "stop" a DAW we can't see playing
        if (isLocate (cmd)) return "Going back to the start needs ARA or The Crate's own clock - Space can only play / stop";
        if (wantPlay && st.known && st.playing) { ok = true; return "Already playing"; }
        if (! wantPlay && ! (st.known && st.playing)) { ok = true; return "Already stopped"; }
        juce::String err;
        ok = pressSpace != nullptr && pressSpace (p.target->hostWindow(), err);
        return ok ? juce::String (wantPlay ? "Pressed Space in the DAW (play)" : "Pressed Space in the DAW (stop)") : (err.isNotEmpty() ? err : juce::String ("Couldn't press Space in the DAW"));
    }
}
