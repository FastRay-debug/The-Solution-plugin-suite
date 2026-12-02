#pragma once
// Each unit's real 3D model (a .glb, about 3 MB): installed next to the plugins by the optional "3D models" installer part,
// not built into every plugin. The page asks for /unit3d/<unit>.glb; this finds the file.
#include <juce_core/juce_core.h>

namespace Unit3D
{
    inline juce::Array<juce::File> folders()
    {
        juce::Array<juce::File> f;
        const auto env = juce::SystemStats::getEnvironmentVariable ("BILLET_3D_DIR", {});
        if (env.isNotEmpty()) f.add (juce::File (env));
        f.add (juce::File::getSpecialLocation (juce::File::commonApplicationDataDirectory).getChildFile ("Billet Audio Works").getChildFile ("The Solution").getChildFile ("3D"));
       #if JUCE_WINDOWS
        f.add (juce::File::getSpecialLocation (juce::File::windowsLocalAppData).getChildFile ("Billet Audio Works").getChildFile ("3D"));
       #else
        f.add (juce::File::getSpecialLocation (juce::File::userApplicationDataDirectory).getChildFile ("Billet Audio Works").getChildFile ("3D"));
       #endif
        return f;
    }
    // "/unit3d/stage.glb" -> the file, or none (unknown name, not installed)
    inline juce::File find (const juce::String& url)
    {
        if (! url.startsWith ("/unit3d/") || ! url.endsWith (".glb")) return {};
        const auto name = url.fromLastOccurrenceOf ("/", false, false).upToLastOccurrenceOf (".", false, false);
        if (name.isEmpty() || ! name.containsOnly ("abcdefghijklmnopqrstuvwxyz")) return {};
        for (auto& d : folders())
            if (auto g = d.getChildFile (name + ".glb"); g.existsAsFile()) return g;
        return {};
    }
}
