#pragma once
// Named speaker sets for the Spatial Renderer and the object export (4 Dec 2026).
// The host's own surround / bed layouts keep working as before (they name their channels). These sets add
// height layouts with a top "voice of god" speaker and larger cinema / three-layer arrays, for:
//   - a discrete (N-channel) output with the same channel count: Speaker set in the speaker map picks the directions,
//   - the bed that "Send to Atmos" renders next to the objects.
// Angles: degrees, + azimuth = right (the suite's convention), + elevation = up. The nominal positions follow
// ITU-R BS.2051 where the layout is in it (signs flipped: BS.2051 counts + to the left); the others use the same
// grid (screen +-30, wides +-60, sides +-90, surrounds +-110, rears +-135, height layer 30 deg up, top 90 deg).
#include <juce_core/juce_core.h>
#include <array>

namespace SolutionDSP
{
    struct SpeakerDef { const char* label; float az, el; bool lfe; };

    struct SpeakerSet
    {
        const char* id;          // stable key (saved with the session)
        const char* name;        // shown in the speaker map / export card
        const char* family;      // "height" / "cinema" / "three-layer"
        const SpeakerDef* spk; int count;
        int numChannels() const { return count; }
        int numLfe() const { int n = 0; for (int i = 0; i < count; ++i) n += spk[i].lfe ? 1 : 0; return n; }
    };

    namespace SpeakerSetData
    {
        // 5.1 + 4 high (4+5+0, BS.2051 System D)
        inline constexpr SpeakerDef h91[] = { { "L", -30, 0, false }, { "R", 30, 0, false }, { "C", 0, 0, false }, { "LFE", 0, 0, true },
            { "Ls", -110, 0, false }, { "Rs", 110, 0, false }, { "Lh", -30, 30, false }, { "Rh", 30, 30, false }, { "Lsh", -110, 30, false }, { "Rsh", 110, 30, false } };
        // 9.1 + a top speaker straight overhead
        inline constexpr SpeakerDef h101[] = { { "L", -30, 0, false }, { "R", 30, 0, false }, { "C", 0, 0, false }, { "LFE", 0, 0, true },
            { "Ls", -110, 0, false }, { "Rs", 110, 0, false }, { "Lh", -30, 30, false }, { "Rh", 30, 30, false }, { "Lsh", -110, 30, false }, { "Rsh", 110, 30, false },
            { "T", 0, 90, false } };
        // 5.1 + 5 high (with a centre height) + top
        inline constexpr SpeakerDef h111[] = { { "L", -30, 0, false }, { "R", 30, 0, false }, { "C", 0, 0, false }, { "LFE", 0, 0, true },
            { "Ls", -110, 0, false }, { "Rs", 110, 0, false }, { "Lh", -30, 30, false }, { "Rh", 30, 30, false }, { "Ch", 0, 30, false },
            { "Lsh", -110, 30, false }, { "Rsh", 110, 30, false }, { "T", 0, 90, false } };
        // 7.1 + 5 high + top
        inline constexpr SpeakerDef h131[] = { { "L", -30, 0, false }, { "R", 30, 0, false }, { "C", 0, 0, false }, { "LFE", 0, 0, true },
            { "Lss", -90, 0, false }, { "Rss", 90, 0, false }, { "Lrs", -135, 0, false }, { "Rrs", 135, 0, false },
            { "Lh", -30, 30, false }, { "Rh", 30, 30, false }, { "Ch", 0, 30, false }, { "Lsh", -110, 30, false }, { "Rsh", 110, 30, false }, { "T", 0, 90, false } };
        // 7.1.4 (4+7+0, BS.2051 System J) - the usual object-mix bed, in the usual bed channel order
        inline constexpr SpeakerDef c714[] = { { "L", -30, 0, false }, { "R", 30, 0, false }, { "C", 0, 0, false }, { "LFE", 0, 0, true },
            { "Lss", -90, 0, false }, { "Rss", 90, 0, false }, { "Lrs", -135, 0, false }, { "Rrs", 135, 0, false },
            { "Ltf", -45, 30, false }, { "Rtf", 45, 30, false }, { "Ltr", -135, 30, false }, { "Rtr", 135, 30, false } };
        // 9.1.6: 7.1.4 + front wides + top middles (large rooms)
        inline constexpr SpeakerDef c916[] = { { "L", -30, 0, false }, { "R", 30, 0, false }, { "C", 0, 0, false }, { "LFE", 0, 0, true },
            { "Lss", -90, 0, false }, { "Rss", 90, 0, false }, { "Lrs", -135, 0, false }, { "Rrs", 135, 0, false }, { "Lw", -60, 0, false }, { "Rw", 60, 0, false },
            { "Ltf", -45, 30, false }, { "Rtf", 45, 30, false }, { "Ltm", -90, 30, false }, { "Rtm", 90, 30, false }, { "Ltr", -135, 30, false }, { "Rtr", 135, 30, false } };
        // 22.2 (9+10+3, BS.2051 System H), in its standard channel order
        inline constexpr SpeakerDef n222[] = { { "FL", -60, 0, false }, { "FR", 60, 0, false }, { "FC", 0, 0, false }, { "LFE1", -45, -30, true },
            { "BL", -135, 0, false }, { "BR", 135, 0, false }, { "FLc", -30, 0, false }, { "FRc", 30, 0, false }, { "BC", 180, 0, false }, { "LFE2", 45, -30, true },
            { "SiL", -90, 0, false }, { "SiR", 90, 0, false }, { "TpFL", -45, 30, false }, { "TpFR", 45, 30, false }, { "TpFC", 0, 30, false }, { "TpC", 0, 90, false },
            { "TpBL", -135, 30, false }, { "TpBR", 135, 30, false }, { "TpSiL", -90, 30, false }, { "TpSiR", 90, 30, false }, { "TpBC", 180, 30, false },
            { "BtFC", 0, -30, false }, { "BtFL", -45, -30, false }, { "BtFR", 45, -30, false } };
    }

    inline const std::array<SpeakerSet, 7>& speakerSets()
    {
        using namespace SpeakerSetData;
        static const std::array<SpeakerSet, 7> sets {{
            { "h91",  "Height 9.1 (5.1 + 4 high)",              "height",      h91,  (int) std::size (h91) },
            { "h101", "Height 10.1 (9.1 + top)",                 "height",      h101, (int) std::size (h101) },
            { "h111", "Height 11.1 (5.1 + 5 high + top)",        "height",      h111, (int) std::size (h111) },
            { "h131", "Height 13.1 (7.1 + 5 high + top)",        "height",      h131, (int) std::size (h131) },
            { "c714", "Cinema 7.1.4 (bed order)",                "cinema",      c714, (int) std::size (c714) },
            { "c916", "Cinema 9.1.6 (wides + top middles)",      "cinema",      c916, (int) std::size (c916) },
            { "n222", "22.2 three-layer (24 ch)",                "three-layer", n222, (int) std::size (n222) } }};
        return sets;
    }
    inline const SpeakerSet* findSpeakerSet (const juce::String& id)
    {
        for (auto& s : speakerSets()) if (id == s.id) return &s;
        return nullptr;
    }
}
