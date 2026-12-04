#pragma once

#include <juce_core/juce_core.h>
#include "ModuleEngines.h"
#include <cmath>
#include <random>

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
}
