// The ARA library code (Celemony ARA SDK, Apache 2.0) for the CLAP builds of the ARA plug-ins (The Pit Wall, The Crate).
// JUCE compiles it only into the VST3 / AU wrappers (juce_audio_plugin_client_ARA.cpp), but an ARA plug-in's shared code
// uses it in every format, so the CLAP wrapper would not link without it. Same files and warning settings as JUCE uses.
// CLAP has no ARA: in the CLAP build this code is linked but never called.
#include <juce_audio_processors/juce_audio_processors.h>

#if JucePlugin_Enable_ARA

JUCE_BEGIN_IGNORE_WARNINGS_GCC_LIKE ("-Wunused-parameter",
                                     "-Wgnu-zero-variadic-macro-arguments",
                                     "-Wmissing-prototypes",
                                     "-Wfloat-equal",
                                     "-Wc++20-extensions")
JUCE_BEGIN_IGNORE_WARNINGS_MSVC (4100)

#include <ARA_Library/PlugIn/ARAPlug.cpp>
#include <ARA_Library/Dispatch/ARAPlugInDispatch.cpp>
#include <ARA_Library/Utilities/ARAPitchInterpretation.cpp>
#include <ARA_Library/Utilities/ARAChannelArrangement.cpp>

JUCE_END_IGNORE_WARNINGS_MSVC
JUCE_END_IGNORE_WARNINGS_GCC_LIKE

#endif
