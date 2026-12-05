#pragma once
// The Solution - drive the DAW's transport by pressing its own keyboard shortcuts.
// Plugins can't start/stop a host's transport directly, so voice commands bring the DAW window to the
// front and send the shortcut it already uses. Defaults per DAW, every key editable by the user.
#include <juce_core/juce_core.h>
#include <juce_audio_processors/juce_audio_processors.h>

namespace SolutionVoice
{
    struct TransportKeys { juce::String play, stop, record, start, loop; };

    // Best-known defaults for the DAW we're running in (hostDescription from PluginHostType).
    TransportKeys defaultTransportKeys (const juce::String& hostDescription);
    juce::String hostIdentity();     // "the DAW we're running in": host name + program file name

    // Parses "Ctrl+Shift+R", "Space", "F9", "NumpadMultiply", "Home", "Enter"... and presses it in the
    // window that owns nativeWindow (the plugin's editor). Returns false if unsupported here.
    bool pressHostShortcut (const juce::String& keySpec, void* nativeWindow, juce::String& error);
    // Gives the keyboard back to the plugin's own window (after a key was pressed in the DAW for it).
    void refocusPluginWindow (void* nativeWindow);
    // Headset play / stop, last resort (off by default): the DAW's main window - the owner of the plug-in's window - so a
    // key can be posted to it after the plug-in's window is closed again. Windows only (nullptr elsewhere).
    void* hostRootWindow (void* nativeWindow);
    // Posts one Space key press to the DAW's window (to the control that has the keyboard in it, else the window itself).
    // Nothing is typed anywhere else and no window is brought to the front. Works only if the DAW uses Space for
    // play / stop and reads keys posted to its window. Windows only.
    bool postSpaceToWindow (void* rootWindow, juce::String& error);
}
