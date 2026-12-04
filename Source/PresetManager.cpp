#include "PresetManager.h"
#include "Vendor.h"

namespace
{
    constexpr int presetFormatVersion = 1;
}

PresetManager::PresetManager (juce::AudioProcessorValueTreeState& state, juce::File presetFolder)
    : apvts (state), folder (std::move (presetFolder)) {}

juce::File PresetManager::getDefaultFolder()
{
    return SolutionVendor::userFolder ("Presets");
}

const std::vector<PresetManager::Factory>& PresetManager::factoryPresets()
{
    // Values are in real units (degrees, dB, Hz, 0-1 amounts). Unlisted parameters use defaults.
    static const std::vector<Factory> list {
        { "Init",                    "#Master",    {} },
        { "-0.5 dBFS Master Glue",   "#Master",    { { "stage_depth", 0.28f }, { "stage_width", 1.05f }, { "stage_ms_mid", 1.2f } } },
        { "Car Check - '69 Lincoln", "#Master",    { { "room_profile", 2.0f }, { "room_match_mix", 1.0f } } },
        { "Club Check",              "#Master",    { { "room_profile", 3.0f }, { "room_match_mix", 1.0f } } },
        { "Mastering Room Check",    "#Master",    { { "room_profile", 1.0f }, { "room_match_mix", 1.0f } } },
        { "Lincoln Sub Warmth",      "#SubBass",   { { "stage_depth", 0.48f }, { "stage_anchor_hz", 85.0f }, { "stage_width", 0.9f } } },
        { "Mono-Safe Sub",           "#SubBass",   { { "stage_depth", 0.4f }, { "stage_anchor_hz", 120.0f }, { "stage_width", 0.8f }, { "clipper_shape", 1.0f } } },
        { "Pantheon Wide Hall",      "#Cinematic", { { "stage_depth", 0.35f }, { "stage_width", 1.45f }, { "room_match_mix", 0.42f }, { "room_profile", 1.0f } } },
        { "Wide Chorus Lift",        "#Cinematic", { { "stage_width", 1.5f }, { "stage_ms_side", 2.5f }, { "ultra_wide", 0.4f } } },
        { "Overhead Air",            "#Cinematic", { { "stage_elevation", 45.0f }, { "stage_depth", 0.15f } } },

        // ---- Per-module factory presets (4 Dec 2026). Only the module named last shows them.
        { "Club Sub Weight",         "#Bunker",     { { "bunker_sub", 45.0f }, { "bunker_sub_hz", 100.0f }, { "bunker_dyn", 30.0f }, { "bunker_w_low", 0.0f } }, "bunker" },
        { "Tight 808 Mono Lows",     "#Bunker",     { { "bunker_dyn", 55.0f }, { "bunker_x1", 140.0f }, { "bunker_w_low", 0.0f }, { "bunker_w_high", 130.0f } }, "bunker" },
        { "Felt Not Heard",          "#Bunker",     { { "infra_lift_db", 6.0f }, { "bunker_sub", 20.0f } }, "bunker" },
        { "Backyard 10 m",           "#Land",       { { "land_on", 1.0f }, { "land_dist", 10.0f }, { "land_wind", 10.0f } }, "land" },
        { "Across the Field",        "#Land",       { { "land_on", 1.0f }, { "land_dist", 80.0f }, { "land_wind", 30.0f } }, "land" },
        { "Rooftop Up High",         "#Land",       { { "land_on", 1.0f }, { "land_dist", 25.0f }, { "land_src_h", 12.0f } }, "land" },
        { "Vocal Air",               "#Loft",       { { "loft_air", 45.0f }, { "loft_air_hz", 12000.0f }, { "loft_smooth", 50.0f } }, "loft" },
        { "Overhead Pad",            "#Loft",       { { "loft_elev", 60.0f }, { "loft_ceiling", 30.0f }, { "loft_spread", 140.0f } }, "loft" },
        { "Low Ceiling Booth",       "#Loft",       { { "loft_ceil_h", 2.4f }, { "loft_ceiling", 40.0f }, { "loft_tail", 25.0f } }, "loft" },
        { "Warm Tube Push",          "#Orbit",      { { "orbit_tube_on", 1.0f }, { "orbit_tube_drive", 45.0f }, { "orbit_tube_bias", 0.3f } }, "orbit" },
        { "Dark BBD Echo",           "#Orbit",      { { "orbit_regen_mix", 35.0f }, { "orbit_regen_clock", 6000.0f } }, "orbit" },
        { "Small Bright Room",       "#Void",       { { "void_on", 1.0f }, { "void_size", 60.0f }, { "void_absorb", 20.0f }, { "void_mix", 25.0f } }, "void" },
        { "Impossible Hall",         "#Void",       { { "void_on", 1.0f }, { "void_size", 300.0f }, { "void_warp", 30.0f }, { "void_scramble", 40.0f }, { "void_mix", 40.0f } }, "void" },
        { "Drum Bus Clip",           "#Anchor",     { { "anchor_drive", 4.0f }, { "anchor_ceiling", -1.0f }, { "anchor_knee", 60.0f } }, "anchor" },
        { "Loud Master Safe",        "#Anchor",     { { "anchor_drive", 2.0f }, { "anchor_ceiling", -0.3f }, { "anchor_blend", 70.0f } }, "anchor" },
        { "Grain Shimmer",           "#Aether",     { { "aether_cloud", 40.0f }, { "aether_scatter", 70.0f }, { "aether_spread", 80.0f } }, "aether" },
        { "Ducked Tape Echo",        "#Aether",     { { "aether_dly_mix", 30.0f }, { "aether_dly_fb", 40.0f }, { "aether_dly_duck", 60.0f } }, "aether" },
        { "Gentle Morph",            "#Mosaic",     { { "mosaic_morph", 30.0f }, { "mosaic_preserve", 80.0f } }, "mosaic" },
        { "Full Morph",              "#Mosaic",     { { "mosaic_morph", 100.0f }, { "mosaic_preserve", 40.0f } }, "mosaic" },
        { "Nearfields",              "#Innerspace", { { "inner_on", 1.0f }, { "inner_angle", 30.0f }, { "inner_dist", 1.2f } }, "innerspace" },
        { "Wide Mains",              "#Innerspace", { { "inner_on", 1.0f }, { "inner_angle", 45.0f }, { "inner_dist", 3.0f } }, "innerspace" },
        { "Mono Lows Check",         "#Scope",      { { "mono_lows_hz", 120.0f } }, "scope" },
        { "Light Suite Glue",        "#Scope",      { { "glue_amount", 0.25f } }, "scope" },
        { "Beat Under Vocal",        "#Crate",      { { "crate_duck", 30.0f }, { "crate_lowcut", 40.0f } }, "crate" },
        { "Smooth Switches",         "#Crate",      { { "crate_xfade", 400.0f } }, "crate" },
        { "Vocal -18 Set",           "#PitWall",    { { "pw_mode", 0.0f }, { "pw_target", -18.0f }, { "pw_speed", 0.0f } }, "pitwall" },
        { "Vocal Ride",              "#PitWall",    { { "pw_mode", 1.0f }, { "pw_target", -18.0f }, { "pw_speed", 0.0f } }, "pitwall" },
        { "Drum Stems -20",          "#PitWall",    { { "pw_mode", 0.0f }, { "pw_target", -20.0f }, { "pw_speed", 1.0f } }, "pitwall" },
        { "Full Mix Gentle Ride",    "#PitWall",    { { "pw_mode", 1.0f }, { "pw_target", -18.0f }, { "pw_speed", 5.0f } }, "pitwall" },
        { "Dialogue Ride",           "#PitWall",    { { "pw_mode", 1.0f }, { "pw_target", -20.0f }, { "pw_speed", 6.0f } }, "pitwall" },
    };
    return list;
}

juce::String PresetManager::moduleKeyFor (const juce::String& pluginName)
{
    auto k = pluginName.toLowerCase().retainCharacters ("abcdefghijklmnopqrstuvwxyz");
    return k.startsWith ("the") ? k.substring (3) : k;
}

std::map<juce::String, float> PresetManager::factoryValues (const juce::String& name)
{
    std::map<juce::String, float> v;
    for (const auto& f : factoryPresets())
        if (name == f.name) { for (auto& [id, x] : f.values) v[id] = x; break; }
    return v;
}

const std::vector<const PresetManager::Factory*>& PresetManager::visibleFactory() const
{
    if (! visibleBuilt)
    {
        const auto key = moduleKeyFor (apvts.processor.getName());
        for (const auto& f : factoryPresets())
            if (juce::String (f.module).isEmpty() || key == f.module)
                visible.push_back (&f);
        visibleBuilt = true;
    }
    return visible;
}

int PresetManager::getNumFactoryPresets() const { return (int) visibleFactory().size(); }

juce::String PresetManager::getFactoryPresetName (int index) const
{
    return juce::isPositiveAndBelow (index, getNumFactoryPresets()) ? juce::String (visibleFactory()[(size_t) index]->name) : juce::String();
}

juce::File PresetManager::fileFor (const juce::String& name) const
{
    return folder.getChildFile (juce::File::createLegalFileName (name.trim()) + fileExtension);
}

juce::Array<PresetManager::Info> PresetManager::getAllPresets() const
{
    juce::Array<Info> result;
    for (const auto* f : visibleFactory())
        result.add ({ f->name, f->tag, true });

    auto files = folder.findChildFiles (juce::File::findFiles, false, juce::String ("*") + fileExtension);
    files.sort();
    for (const auto& file : files)
        if (auto xml = juce::XmlDocument::parse (file))
            if (xml->hasTagName ("SolutionPreset"))
                result.add ({ xml->getStringAttribute ("name", file.getFileNameWithoutExtension()),
                              xml->getStringAttribute ("tag", "#User"), false });
    return result;
}

void PresetManager::applyValues (const juce::NamedValueSet& values, const juce::String& presetName)
{
    apvts.undoManager->beginNewTransaction ("Load preset " + presetName);
    for (auto* p : apvts.processor.getParameters())
    {
        auto* param = dynamic_cast<juce::RangedAudioParameter*> (p);
        if (param == nullptr)
            continue;
        const auto* v = values.getVarPointer (param->getParameterID());
        const float norm = v != nullptr ? param->convertTo0to1 ((float) *v) : param->getDefaultValue();
        param->beginChangeGesture();
        param->setValueNotifyingHost (norm);
        param->endChangeGesture();
    }
    currentName = presetName;
}

bool PresetManager::loadFactoryPreset (int index)
{
    if (! juce::isPositiveAndBelow (index, getNumFactoryPresets()))
        return false;
    const auto& f = *visibleFactory()[(size_t) index];
    juce::NamedValueSet values;
    for (const auto& [id, value] : f.values)
        values.set (id, value);
    applyValues (values, f.name);
    return true;
}

bool PresetManager::loadPreset (const juce::String& name)
{
    for (int i = 0; i < getNumFactoryPresets(); ++i)
        if (name == visibleFactory()[(size_t) i]->name)
            return loadFactoryPreset (i);

    auto xml = juce::XmlDocument::parse (fileFor (name));
    if (xml == nullptr || ! xml->hasTagName ("SolutionPreset"))
        return false;

    juce::NamedValueSet values;
    for (auto* p : xml->getChildWithTagNameIterator ("PARAM"))
        values.set (p->getStringAttribute ("id"), p->getDoubleAttribute ("value"));
    applyValues (values, xml->getStringAttribute ("name", name));
    return true;
}

bool PresetManager::savePreset (const juce::String& name, const juce::String& tag)
{
    const auto clean = name.trim().substring (0, 64);
    if (clean.isEmpty())
        return false;
    for (const auto& f : factoryPresets())
        if (clean == f.name)
            return false;   // never shadow a factory preset

    juce::XmlElement xml ("SolutionPreset");
    xml.setAttribute ("name", clean);
    xml.setAttribute ("tag", tag.isNotEmpty() ? tag : juce::String ("#User"));
    xml.setAttribute ("formatVersion", presetFormatVersion);
   #ifdef JucePlugin_VersionString
    xml.setAttribute ("pluginVersion", JucePlugin_VersionString);
   #endif
    for (auto* p : apvts.processor.getParameters())
        if (auto* param = dynamic_cast<juce::RangedAudioParameter*> (p))
        {
            auto* e = xml.createNewChildElement ("PARAM");
            e->setAttribute ("id", param->getParameterID());
            e->setAttribute ("value", (double) param->convertFrom0to1 (param->getValue()));
        }

    if (! folder.createDirectory())
        return false;
    if (! xml.writeTo (fileFor (clean)))
        return false;
    currentName = clean;
    return true;
}

bool PresetManager::deletePreset (const juce::String& name)
{
    for (const auto& f : factoryPresets())
        if (name == f.name)
            return false;
    const auto file = fileFor (name);
    return file.existsAsFile() && file.deleteFile();
}
