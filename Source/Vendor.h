#pragma once
// The Solution - vendor name and the per-user data folder (presets, models).
#include <juce_core/juce_core.h>
#include <array>

namespace SolutionVendor
{
    inline constexpr const char* name       = "Billet Audio Works";
    inline constexpr const char* legacyName = "Billet Audio";       // the folder builds before the Works rename used
    // Every name the folders have had, newest first: "Billet Audio Works", then "Billet Audio", then "Fast Ray Media".
    inline constexpr std::array<const char*, 3> allNames { "Billet Audio Works", "Billet Audio", "Fast Ray Media" };

    inline juce::String prefix()
    {
       #if JUCE_MAC
        return "Application Support/";
       #else
        return {};
       #endif
    }

    // <user data>/Billet Audio Works/The Solution/<leaf>. The first time, an existing "Billet Audio/The Solution"
    // (or older "Fast Ray Media/The Solution") folder is moved across, so nobody loses presets, crate, looks or models.
    inline juce::File userFolder (const juce::String& leaf)
    {
        const auto base = juce::File::getSpecialLocation (juce::File::userApplicationDataDirectory);
        const auto root = base.getChildFile (prefix() + name + "/The Solution");
        if (! root.isDirectory())
            for (size_t i = 1; i < allNames.size(); ++i)
            {
                const auto old = base.getChildFile (prefix() + allNames[i] + "/The Solution");
                if (! old.isDirectory()) continue;
                root.getParentDirectory().createDirectory();
                if (! old.moveFileTo (root))
                    old.copyDirectoryTo (root);
                break;
            }
        return root.getChildFile (leaf);
    }
}
