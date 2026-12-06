#include "Unit3D.h"
#include "SolutionProcessor.h"
#include "SolutionEditor.h"
#include "BinaryData.h"
#include "Vendor.h"
#include "HostTransport.h"

// ---------- Your look, remembered: what you chose last time becomes the starting look of every new copy of this plugin ----------
// (A session keeps its own look; this is only for plugins that have never been set up in that session.)
namespace
{
    const juce::StringArray& lookKeys()
    {
        static const juce::StringArray k { "isoView", "face", "skin", "faceSpace", "crateLayout", "uiScaleUser", "env", "globeStyle",
                                           "console3d", "plateFx", "engrave", "vizFx", "gfx", "lookMode", "theme", "accent", "bezel", "knob", "paint", "crateView",
                                           "crateName", "viewLevel", "creatureTheme" };
        return k;
    }
    juce::File lookDefaultsFile() { return SolutionVendor::userFolder ("Settings").getChildFile ("look_defaults.json"); }
    // Suite-wide settings shared by every Solution plug-in (e.g. the first-time tour has been shown).
    juce::File suiteSettingsFile() { return SolutionVendor::userFolder ("Settings").getChildFile ("suite.json"); }
    juce::var suiteSettings() { auto v = juce::JSON::parse (suiteSettingsFile().loadFileAsString()); return v.isObject() ? v : juce::var (new juce::DynamicObject()); }
    juce::File actionFile (const juce::String& name) { return SolutionAudioProcessor::tsActionsFolder().getChildFile (juce::File::createLegalFileName (name) + ".json"); }
    void setSuiteSetting (const juce::String& key, const juce::var& value)
    {
        auto v = suiteSettings(); v.getDynamicObject()->setProperty (key, value);
        suiteSettingsFile().getParentDirectory().createDirectory(); suiteSettingsFile().replaceWithText (juce::JSON::toString (v));
    }
    juce::var lookDefaultsFor (const juce::String& module)
    {
        return juce::JSON::parse (lookDefaultsFile().loadFileAsString()).getProperty (module, {});
    }
    void rememberLook (const juce::String& module, const juce::String& key, const juce::String& value)
    {
        if (! lookKeys().contains (key)) return;
        const auto f = lookDefaultsFile();
        auto all = juce::JSON::parse (f.loadFileAsString());
        if (! all.isObject()) all = juce::var (new juce::DynamicObject());
        auto mine = all.getProperty (module, {});
        if (! mine.isObject()) { mine = juce::var (new juce::DynamicObject()); all.getDynamicObject()->setProperty (module, mine); }
        if (mine.getProperty (key, {}).toString() == value) return;
        mine.getDynamicObject()->setProperty (key, value);
        f.getParentDirectory().createDirectory();
        f.replaceWithText (juce::JSON::toString (all));
    }
}


#ifndef SOLUTION_BUNDLE_SKINS
#define SOLUTION_BUNDLE_SKINS 1
#endif

namespace
{
    juce::WebBrowserComponent::Resource makeResource (const void* data, size_t size, const char* mimeType)
    {
        juce::WebBrowserComponent::Resource resource;
        const auto* bytes = static_cast<const std::byte*> (data);
        resource.data.assign (bytes, bytes + size);
        resource.mimeType = mimeType;
        return resource;
    }

    std::optional<juce::WebBrowserComponent::Resource> getResource (const juce::String& url, const juce::File& sharedSkinsDir)
    {
        const auto cleanUrl = url.upToFirstOccurrenceOf ("?", false, false);
        if (cleanUrl == "/" || cleanUrl == "/index.html" || cleanUrl.isEmpty())
            return makeResource (BinaryData::index_html, (size_t) BinaryData::index_htmlSize, "text/html");

        if (cleanUrl == "/stage3d.bundle.js")
            return makeResource (BinaryData::stage3d_bundle_js, (size_t) BinaryData::stage3d_bundle_jsSize, "text/javascript");

        // Webcam head tracking (optional install): the face model and its runtime, served from the shared folder.
        if (cleanUrl.startsWith ("/facetrack/"))
        {
            const auto name = cleanUrl.fromLastOccurrenceOf ("/", false, false);
            if (name.isEmpty() || ! name.containsOnly ("abcdefghijklmnopqrstuvwxyz0123456789_-.") || name.contains ("..")) return std::nullopt;
            for (auto vendor : SolutionVendor::allNames)
                for (auto location : { juce::File::userApplicationDataDirectory, juce::File::commonApplicationDataDirectory })
                {
                    const auto f = juce::File::getSpecialLocation (location).getChildFile (SolutionVendor::prefix() + vendor + "/The Solution/FaceTracking").getChildFile (name);
                    juce::MemoryBlock mb;
                    if (f.existsAsFile() && f.loadFileAsData (mb))
                        return makeResource (mb.getData(), mb.getSize(), name.endsWith (".wasm") ? "application/wasm" : (name.endsWith (".mjs") || name.endsWith (".js")) ? "text/javascript" : "application/octet-stream");
                }
            return std::nullopt;
        }

        // The Crate's promo clips: the rendered sound of a clip (a temp WAV, made a moment before the page asks for it).
        if (cleanUrl.startsWith ("/crateclip/") && cleanUrl.endsWith (".wav"))
        {
            const auto name = cleanUrl.fromLastOccurrenceOf ("/", false, false).upToLastOccurrenceOf (".", false, false);
            if (name.isEmpty() || ! name.containsOnly ("abcdefghijklmnopqrstuvwxyz0123456789")) return std::nullopt;
            juce::MemoryBlock mb;
            if (SolutionAudioProcessor::crateClipFolder().getChildFile (name + ".wav").loadFileAsData (mb))
                return makeResource (mb.getData(), mb.getSize(), "audio/wav");
            return std::nullopt;
        }

        // Each unit's real 3D model (the optional "3D models" installer part)
        if (cleanUrl.startsWith ("/unit3d/"))
        {
            const auto f = Unit3D::find (cleanUrl);
            juce::MemoryBlock mb;
            if (f.existsAsFile() && f.loadFileAsData (mb)) return makeResource (mb.getData(), mb.getSize(), "model/gltf-binary");
            return std::nullopt;
        }

        // 3D models (optional install, shared by the whole suite): e.g. The Crate's rig.
        if (cleanUrl.startsWith ("/models3d/") && cleanUrl.endsWith (".glb"))
        {
            const auto name = cleanUrl.fromLastOccurrenceOf ("/", false, false);
            if (! name.containsOnly ("abcdefghijklmnopqrstuvwxyz0123456789_-.") || name.contains ("..")) return std::nullopt;
            for (auto vendor : { SolutionVendor::name, SolutionVendor::legacyName })
                for (auto location : { juce::File::userApplicationDataDirectory, juce::File::commonApplicationDataDirectory })
                {
                    const auto f = juce::File::getSpecialLocation (location).getChildFile (SolutionVendor::prefix() + vendor + "/The Solution/Models3D").getChildFile (name);
                    juce::MemoryBlock mb;
                    if (f.existsAsFile() && f.loadFileAsData (mb))
                        return makeResource (mb.getData(), mb.getSize(), "model/gltf-binary");
                }
            return std::nullopt;
        }

        // Worlds for the 3D space (the optional "Worlds" installer part): w_<name>.mp4 loops and w_<name>.webp stills
        if (cleanUrl.startsWith ("/worlds/") && (cleanUrl.endsWith (".mp4") || cleanUrl.endsWith (".webp")))
        {
            const auto name = cleanUrl.fromLastOccurrenceOf ("/", false, false);
            if (! name.containsOnly ("abcdefghijklmnopqrstuvwxyz0123456789_-.") || name.contains ("..")) return std::nullopt;
            for (auto vendor : { SolutionVendor::name, SolutionVendor::legacyName })
                for (auto location : { juce::File::userApplicationDataDirectory, juce::File::commonApplicationDataDirectory })
                {
                    const auto f = juce::File::getSpecialLocation (location).getChildFile (SolutionVendor::prefix() + vendor + "/The Solution/Worlds").getChildFile (name);
                    juce::MemoryBlock mb;
                    if (f.existsAsFile() && f.loadFileAsData (mb))
                        return makeResource (mb.getData(), mb.getSize(), name.endsWith (".mp4") ? "video/mp4" : "image/webp");
                }
            return std::nullopt;
        }

        // Exploded-view hardware layers (built into every plugin).
        if (cleanUrl.startsWith ("/modules/") && cleanUrl.endsWith (".webp"))
        {
            const auto baseName = cleanUrl.fromLastOccurrenceOf ("/", false, false).upToLastOccurrenceOf (".", false, false);
            if (baseName.isEmpty() || ! baseName.containsOnly ("abcdefghijklmnopqrstuvwxyz0123456789_-")) return std::nullopt;
            int size = 0;
            if (const char* ptr = BinaryData::getNamedResource ((baseName + "_webp").toRawUTF8(), size))
                return makeResource (ptr, (size_t) size, "image/webp");
            return std::nullopt;
        }

        if (cleanUrl.startsWith ("/skins/") && cleanUrl.endsWith (".jpg"))
        {
            const auto baseName = cleanUrl.fromLastOccurrenceOf ("/", false, false).upToLastOccurrenceOf (".", false, false);

            // Only plain skin names - never let a URL reach outside the Skins folder.
            if (baseName.isEmpty() || ! baseName.containsOnly ("abcdefghijklmnopqrstuvwxyz0123456789_-"))
                return std::nullopt;

            // 0. Your own skins from the phone's Skin Studio.
            if (baseName.startsWith ("custom_"))
            {
                juce::MemoryBlock fileData;
                if (SolutionVendor::userFolder ("Skins").getChildFile (baseName + ".jpg").loadFileAsData (fileData))
                    return makeResource (fileData.getData(), fileData.getSize(), "image/jpeg");
                return std::nullopt;
            }

            // 1. Shared Skins folder installed once for the whole suite.
            if (sharedSkinsDir.isDirectory())
            {
                juce::MemoryBlock fileData;
                if (sharedSkinsDir.getChildFile (baseName + ".jpg").loadFileAsData (fileData))
                    return makeResource (fileData.getData(), fileData.getSize(), "image/jpeg");
            }

            // 2. Skins embedded in this plugin (only when built with BUNDLE_SKINS=ON).
            int size = 0;
            if (const char* ptr = BinaryData::getNamedResource ((baseName + "_jpg").toRawUTF8(), size))
                return makeResource (ptr, (size_t) size, "image/jpeg");
        }
        return std::nullopt;
    }
}

juce::File SolutionAudioProcessorEditor::findSharedSkinsFolder()
{
    // Per-user install first, then the machine-wide one (Windows: %APPDATA% then %ProgramData%;
    // macOS: ~/Library then /Library). Folders from builds before each rename (Billet Audio Works, Fast Ray Media) still work.
    for (auto vendor : SolutionVendor::allNames)
        for (auto location : { juce::File::userApplicationDataDirectory, juce::File::commonApplicationDataDirectory })
        {
            const auto dir = juce::File::getSpecialLocation (location).getChildFile (SolutionVendor::prefix() + vendor + "/The Solution/Skins");
            if (dir.isDirectory() && dir.getNumberOfChildFiles (juce::File::findFiles, "*.jpg") > 0)
                return dir;
        }
    return {};
}

juce::WebBrowserComponent::Options SolutionAudioProcessorEditor::makeOptions()
{
    return juce::WebBrowserComponent::Options{}
           #if JUCE_WINDOWS
           .withBackend (juce::WebBrowserComponent::Options::Backend::webview2)
           .withWinWebView2Options (juce::WebBrowserComponent::Options::WinWebView2{}
                                        .withUserDataFolder (juce::File::getSpecialLocation (juce::File::tempDirectory).getChildFile ("TheSolutionWebView2")))
           #endif
           .withNativeIntegrationEnabled()
           .withResourceProvider ([skinsDir = sharedSkinsDir] (const auto& url) { return getResource (url, skinsDir); })
           .withEventListener ("setParam", [this] (const juce::var& data)
           {
               if (auto* obj = data.getDynamicObject())
               {
                   const auto paramId = obj->getProperty ("id").toString();
                   const float value  = static_cast<float> (obj->getProperty ("value"));
                   if (voice != nullptr) (*voice)->noteActive (audioProcessor.getRackSlot());   // "the last plugin you touched"
                   if (auto* param = audioProcessor.apvts.getParameter (paramId))
                   {
                       audioProcessor.undoManager.beginNewTransaction (paramId);
                       const float before = param->getValue();
                       param->setValueNotifyingHost (param->convertTo0to1 (value));
                       audioProcessor.markTouched (paramId);
                       audioProcessor.tsPersonMoved (paramId, before, param->getValue());   // linked group + action recorder
                   }
               }
           })
           .withEventListener ("captureRoomSweep", [this] (const juce::var& data)
           {
               float secs = 2.0f;
               if (auto* obj = data.getDynamicObject())
                   if (obj->hasProperty ("seconds"))
                       secs = static_cast<float> (obj->getProperty ("seconds"));
               audioProcessor.triggerRoomSweep (secs);
           })
           .withEventListener ("undoAction", [this] (const juce::var&)
           {
               audioProcessor.undoManager.undo();
           })
           .withEventListener ("redoAction", [this] (const juce::var&)
           {
               audioProcessor.undoManager.redo();
           })
           .withEventListener ("midiLearn", [this] (const juce::var& data)
           {
               if (auto* obj = data.getDynamicObject())
                   audioProcessor.armMidiLearn (obj->getProperty ("id").toString());
           })
           // Page finished loading: send it the real parameter values + saved UI settings
           .withEventListener ("uiReady", [this] (const juce::var&)
           {
               sendParamInfo();
               sendParamState();
               sendPresetList();
               sendRoomResult();
               sendCharacterState();
               sendRemoteState();
               {   // suite-wide settings (one file for every Solution plug-in): has the guided tour been shown?
                   juce::DynamicObject::Ptr o = new juce::DynamicObject();
                   o->setProperty ("tourDone", (bool) suiteSettings().getProperty ("tourDone", false));
                   emitToViews ("suiteSettings", juce::var (o.get()));
               }
               {
                   juce::Array<juce::var> rooms;
                   for (const auto& room : SolutionDSP::listeningRooms())
                   {
                       juce::DynamicObject::Ptr o = new juce::DynamicObject();
                       o->setProperty ("name", juce::String (room.name));
                       o->setProperty ("category", juce::String (room.category));
                       rooms.add (juce::var (o.get()));
                   }
                   emitToViews ("roomList", juce::var (rooms));
               }
           })
           .withEventListener ("stage", [this] (const juce::var& data)
           {
               // Exploded view: solo / bypass a circuit card. Bypass is part of the sound, so it is saved with the session.
               const juce::var d (data);
               if (auto* o = d.getDynamicObject())
               {
                   if (o->hasProperty ("solo")) audioProcessor.stageSolo.store ((int) o->getProperty ("solo"));
                   if (o->hasProperty ("bypass")) { const int m = (int) o->getProperty ("bypass"); audioProcessor.stageBypassMask.store (m); audioProcessor.setUiProperty ("stageBypass", juce::String (m)); }
               }
           })
           .withEventListener ("crate", [this] (const juce::var& data) { handleCrateCommand (data); })
           .withEventListener ("applyValues", [this] (const juce::var& data)
           {
               const juce::var d (data);
               auto* obj = d.getDynamicObject(); if (obj == nullptr) return;
               std::map<juce::String, float> values;
               if (auto* v = obj->getProperty ("values").getDynamicObject())
                   for (auto& p : v->getProperties()) values[p.name.toString()] = (float) (double) p.value;
               std::map<juce::String, float> before;
               for (auto& [id, v] : values) if (auto* q = audioProcessor.apvts.getParameter (id)) before[id] = q->getValue();
               audioProcessor.applyLabelledValues (values, obj->getProperty ("label").toString().substring (0, 80));
               for (auto& [id, b] : before) audioProcessor.tsPersonMoved (id, b, audioProcessor.apvts.getParameter (id)->getValue());   // quick moves count too
           })
           .withEventListener ("timeSavers", [this] (const juce::var& d) { handleTimeSavers (d); })
           .withEventListener ("setUiSize", [this] (const juce::var& data)
           {
               // UI size slider: 50% - 200% of the standard 1080 x 640 window (keeps your aspect if you dragged the corner)
               const float pct = juce::jlimit (50.0f, 200.0f, (float) data.getProperty ("percent", 100.0));
               const float aspect = getWidth() > 0 ? (float) getHeight() / (float) getWidth() : 640.0f / 1080.0f;
               const int w = juce::roundToInt (1080.0f * pct / 100.0f);
               setSize (w, juce::roundToInt (w * aspect));
           })
           .withEventListener ("savePlateMap", [this] (const juce::var& data)
           {
               // A faceplate the user mapped (knob sockets, globe window...) - shared by every Solution plugin.
               const juce::var d (data);
               auto* obj = d.getDynamicObject(); if (obj == nullptr) return;
               const auto skin = obj->getProperty ("skin").toString().retainCharacters ("abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789_-");
               if (skin.isEmpty()) return;
               const auto file = SolutionVendor::userFolder ("Skins").getChildFile ("plate_maps.json");
               auto all = juce::JSON::parse (file);
               if (! all.isObject()) all = juce::var (new juce::DynamicObject());
               if (obj->getProperty ("remove")) all.getDynamicObject()->removeProperty (skin);
               else all.getDynamicObject()->setProperty (skin, obj->getProperty ("map"));
               file.getParentDirectory().createDirectory();
               file.replaceWithText (juce::JSON::toString (all));
               plateMapsStamp = -1;
           })
           .withEventListener ("saveClip", [this] (const juce::var& data)
           {
               // "Show it off": a 10-second video of the unit, saved next to the snapshots.
               const juce::var d (data);
               auto* obj = d.getDynamicObject(); if (obj == nullptr) return;
               auto b64 = obj->getProperty ("webm").toString().fromFirstOccurrenceOf (",", false, false);
               juce::MemoryOutputStream vid; if (! juce::Base64::convertFromBase64 (vid, b64) || vid.getDataSize() < 100) return;
               const auto dir = juce::File::getSpecialLocation (juce::File::userDocumentsDirectory).getChildFile (SolutionVendor::name).getChildFile ("Snapshots");
               dir.createDirectory();
               const auto f = dir.getNonexistentChildFile ("Show it off " + juce::Time::getCurrentTime().formatted ("%Y-%m-%d %H.%M.%S"), ".webm");
               if (f.replaceWithData (vid.getData(), vid.getDataSize())) { emitToViews ("roomNotice", juce::var ("Clip saved: " + f.getFullPathName())); f.revealToUser(); }
           })
           .withEventListener ("saveSnapshot", [this] (const juce::var& data)
           {
               // Session snapshot card: a PNG of the globe with every track, saved to Documents/Billet Audio Works/Snapshots.
               const juce::var d (data);
               auto* obj = d.getDynamicObject(); if (obj == nullptr) return;
               auto b64 = obj->getProperty ("png").toString().fromFirstOccurrenceOf (",", false, false);
               juce::MemoryOutputStream png; if (! juce::Base64::convertFromBase64 (png, b64) || png.getDataSize() < 100) return;
               const auto dir = juce::File::getSpecialLocation (juce::File::userDocumentsDirectory).getChildFile (SolutionVendor::name).getChildFile ("Snapshots");
               dir.createDirectory();
               const auto f = dir.getNonexistentChildFile ("Snapshot " + juce::Time::getCurrentTime().formatted ("%Y-%m-%d %H.%M.%S"), ".png");
               if (f.replaceWithData (png.getData(), png.getDataSize())) { emitToViews ("roomNotice", juce::var ("Snapshot saved: " + f.getFullPathName())); f.revealToUser(); }
           })
           .withEventListener ("setUiProp", [this] (const juce::var& data)
           {
               if (auto* obj = data.getDynamicObject())
               {
                   const auto key = obj->getProperty ("key").toString(), value = obj->getProperty ("value").toString();
                   audioProcessor.setUiProperty (key, value);
                   rememberLook (SOLUTION_MODULE_NAME, key, value);     // next new copy of this plugin starts the way you left it
               }
           })
           .withEventListener ("setMic", [this] (const juce::var& data)
           {
               if (auto* obj = data.getDynamicObject())
                   audioProcessor.setMicProfile (obj->getProperty ("id").toString());
               sendRoomResult();
           })
           .withEventListener ("loadMicCal", [this] (const juce::var&)
           {
               micFileChooser = std::make_unique<juce::FileChooser> ("Choose your mic's calibration file", juce::File(), "*.cal;*.txt;*.frd;*.csv");
               micFileChooser->launchAsync (juce::FileBrowserComponent::openMode | juce::FileBrowserComponent::canSelectFiles,
                                            [this] (const juce::FileChooser& fc)
               {
                   const auto file = fc.getResult();
                   if (file.existsAsFile() && ! audioProcessor.loadMicCalibration (file))
                       emitToViews ("roomNotice", juce::var ("That file doesn't look like a mic calibration file (expected lines of: frequency dB)."));
                   sendRoomResult();
               });
           })
           .withEventListener ("stageMove",    [this] (const juce::var& d) { handleStage ("move", d); })
           .withEventListener ("stageGesture", [this] (const juce::var& d) { handleStage ("gesture", d); })
           .withEventListener ("motionPath",   [this] (const juce::var& d) { handleStage ("path", d); })
           .withEventListener ("unmaskPair",   [this] (const juce::var& d) { handleStage ("unmask", d); })
           .withEventListener ("monitorOff", [this] (const juce::var& data)
           {
               if ((bool) data.getProperty ("all", false)) audioProcessor.turnOffMonitoringEverywhere();
               else                                         audioProcessor.turnOffMonitoring();
           })
           .withEventListener ("alignNow", [this] (const juce::var&)
           {
               emitToViews ("alignResult", juce::var (audioProcessor.alignNow()));
           })
           .withEventListener ("autoStage", [this] (const juce::var&) { audioProcessor.startAutoGainStage(); })
           .withEventListener ("diag", [this] (const juce::var& data)
           {
               const auto cmd = data.getProperty ("cmd", {}).toString();
               if (cmd == "open")       { if (systemMonitor == nullptr) systemMonitor = std::make_unique<juce::SharedResourcePointer<SolutionDiag::SystemMonitor>>(); sendDiagnostics(); }
               else if (cmd == "close") systemMonitor.reset();
               else if (cmd == "export") exportDiagnostics (data.getProperty ("format", "csv").toString());
               else if (cmd == "clearLog") { diagLog.clear(); sendDiagnostics(); }
               else if (cmd == "slotParam")
                   audioProcessor.requestParamOnSlot ((int) data.getProperty ("slot", -1), data.getProperty ("id", {}).toString(), (float) data.getProperty ("value", 0.0));
               else if (cmd == "panicSlot")
               {
                   const int slot = (int) data.getProperty ("slot", -1);
                   if (slot == audioProcessor.getRackSlot()) audioProcessor.panicReset();
                   else if (slot >= 0 && slot < (int) audioProcessor.getRackBus().slots.size()) audioProcessor.getRackBus().slots[(size_t) slot].panicRequest = true;
               }
           })
           .withEventListener ("voice", [this] (const juce::var& d) { handleVoice (d); })
           .withEventListener ("hostTransport", [this] (const juce::var&)
           {
               // Space in the plugin window: the WebView keeps the key, so press the DAW's own play/stop key for it,
               // then give the keyboard back to the plugin window.
               const bool playing = audioProcessor.hostPlaying.load();
               const auto keys = SolutionVoice::defaultTransportKeys (SolutionVoice::hostIdentity());
               const auto saved = juce::JSON::parse (audioProcessor.getUiProperty (voiceKeysProp()));
               const juce::String action = playing ? "stop" : "play";
               const auto custom = saved.getProperty (action, {}).toString();
               const auto key = custom.isNotEmpty() ? custom : (playing ? keys.stop : keys.play);
               juce::String err;
               if (! SolutionVoice::pressHostShortcut (key, getPeer() != nullptr ? getPeer()->getNativeHandle() : nullptr, err))
               { emitToViews ("hostTransportResult", juce::var (err)); return; }
               juce::Component::SafePointer<SolutionAudioProcessorEditor> safe (this);
               juce::Timer::callAfterDelay (120, [safe]
               {
                   if (safe == nullptr) return;
                   SolutionVoice::refocusPluginWindow (safe->getPeer() != nullptr ? safe->getPeer()->getNativeHandle() : nullptr);
                   safe->webView.grabKeyboardFocus();
               });
           })
           .withEventListener ("curveWanted", [this] (const juce::var& d) { audioProcessor.curveWanted = (bool) d.getProperty ("on", false); lastCurveGen = -1; })
           .withEventListener ("voidRoom", [this] (const juce::var& d)
           {
               if (d.getProperty ("cmd", {}).toString() == "set")
               {
                   juce::StringArray pts;
                   const auto aHolder = d.getProperty ("poly", {});
                   if (auto* a = aHolder.getArray()) for (auto& p : *a) pts.add (juce::String ((double) p[0], 2) + "," + juce::String ((double) p[1], 2));
                   audioProcessor.setVoidShape (pts.joinIntoString (";") + "|" + juce::String (audioProcessor.voidRoomShape.height, 2));
               }
               lastVoidGen = -1;
               emitToViews ("voidState", audioProcessor.voidJson());
           })
           .withEventListener ("bridge", [this] (const juce::var& d) { handleBridge (d); })
           .withEventListener ("pitWall", [this] (const juce::var& d)
           {   // The Pit Wall: LEVEL ALL (the brain), painted freeze spots, clear the per-section view
               const auto cmd = d.getProperty ("cmd", {}).toString();
               if (cmd == "levelAll") audioProcessor.pitLevelAll();
               else if (cmd == "freeze") audioProcessor.pitSetFreezeSpots (d.getProperty ("ranges", {}).toString());
               else if (cmd == "clearBars") audioProcessor.pitClearBars();
               emitToViews ("pitWallState", audioProcessor.pitWallJson (true));
           })
           .withEventListener ("foley", [this] (const juce::var& d)
           {
               SolutionDSP::FoleySynth::Control c;
               c.motion = (float) (double) d.getProperty ("motion", 0.0); c.pan = (float) (double) d.getProperty ("pan", 0.0);
               c.speed = (float) (double) d.getProperty ("speed", 0.0); c.impact = (float) (double) d.getProperty ("impact", 0.0); c.wet = (float) (double) d.getProperty ("wet", 0.0);
               audioProcessor.foley.setControl (c);
           })
           .withEventListener ("matrix", [this] (const juce::var& d)
           {
               if (d.getProperty ("cmd", {}).toString() == "set") audioProcessor.setMatrixRoutes (d.getProperty ("routes", {}));
               juce::DynamicObject::Ptr o = new juce::DynamicObject();
               o->setProperty ("routes", audioProcessor.matrixRoutesJson());
               o->setProperty ("isMatrix", audioProcessor.getModuleId() == SolutionDSP::ModuleId::Matrix);
               emitToViews ("matrixState", juce::var (o.get()));
           })
           .withEventListener ("mosaic", [this] (const juce::var& d)
           {
               const auto cmd = d.getProperty ("cmd", {}).toString(); const int i = (int) d.getProperty ("node", -1);
               if (cmd == "capture") audioProcessor.captureMosaicNode (i);
               else if (cmd == "reset") audioProcessor.resetMosaicNode (i);
               emitToViews ("mosaicNodes", audioProcessor.mosaicNodesJson());
           })
           .withEventListener ("aiPanel", [this] (const juce::var& d)
           {
               aiPanelOpen = (bool) d.getProperty ("open", false);
               audioProcessor.moodWatch = aiPanelOpen;
               if (aiPanelOpen) sendAiState();
           })
           .withEventListener ("aiCues", [this] (const juce::var& d)
           {
               const auto cmd = d.getProperty ("cmd", {}).toString();
               const double t = d.getProperty ("t", -1.0);
               if (cmd == "add") audioProcessor.addCue (d.getProperty ("name", {}).toString(), t, (double) d.getProperty ("fade", 1.0));
               else if (cmd == "remove") audioProcessor.removeCue (t);
               else if (cmd == "edit") audioProcessor.editCue (t, d.getProperty ("name", {}).toString(), (double) d.getProperty ("fade", -1.0), (double) d.getProperty ("newT", -1.0));
               sendAiState();
           })
           .withEventListener ("biz", [this] (const juce::var& d) { handleBiz (d); })
           .withEventListener ("atmos", [this] (const juce::var& d)
           {   // Send to Atmos: { what: start / stop / cancel / reveal / bed, id }
               const auto r = audioProcessor.atmosCmd (d);
               if (r.isNotEmpty()) emitToViews ("atmosNotice", r);
           })
           .withEventListener ("ara", [this] (const juce::var& d)
           {   // ARA (The Pit Wall CLIP GAIN, The Crate learn from the clip / follow): { what, on }
               const auto r = audioProcessor.araCmd (d);
               if (r.isNotEmpty()) emitToViews ("araNotice", r);
               emitToViews ("araState", audioProcessor.araJson());
           })
           .withEventListener ("speakerSet", [this] (const juce::var& d)
           {
               emitToViews ("atmosNotice", audioProcessor.spatialSetCmd (d.getProperty ("id", {}).toString()));
           })
           .withEventListener ("aiMeta", [this] (const juce::var& d)
           {
               const auto cmd = d.getProperty ("cmd", {}).toString();
               const bool rack = (bool) d.getProperty ("rack", false);
               if (cmd == "clear") { audioProcessor.clearTrajectory(); emitMeta ("Recording cleared."); return; }
               if (cmd == "embed")
               {
                   micFileChooser = std::make_unique<juce::FileChooser> ("Choose the bounced WAV to add spatial metadata to", juce::File(), "*.wav");
                   micFileChooser->launchAsync (juce::FileBrowserComponent::openMode | juce::FileBrowserComponent::canSelectFiles, [this, rack] (const juce::FileChooser& fc)
                   {
                       const auto f = fc.getResult(); if (! f.existsAsFile()) return;
                       juce::File out; const auto err = audioProcessor.embedMetadata (f, rack, out);
                       emitMeta (err.isNotEmpty() ? err : "Saved " + out.getFileName() + " next to the original (ADM axml" + juce::String (rack ? "" : " + chna") + " + iXML).");
                   });
               }
               else if (cmd == "sidecar")
               {
                   micFileChooser = std::make_unique<juce::FileChooser> ("Save the spatial metadata (JSON + ADM XML)", juce::File(), "*.json");
                   micFileChooser->launchAsync (juce::FileBrowserComponent::saveMode | juce::FileBrowserComponent::canSelectFiles, [this, rack] (const juce::FileChooser& fc)
                   {
                       const auto f = fc.getResult(); if (f == juce::File()) return;
                       const auto err = audioProcessor.exportMetadataSidecars (f.withFileExtension (""), rack);
                       emitMeta (err.isNotEmpty() ? err : "Saved " + f.withFileExtension ("json").getFileName() + " and " + f.withFileExtension ("adm.xml").getFileName() + ".");
                   });
               }
               else emitMeta ({});
           })
           .withEventListener ("toneAnalyze", [this] (const juce::var& d)
           {
               const float hz = (float) (double) d.getProperty ("hz", 1000.0), db = (float) (double) d.getProperty ("db", -18.0);
               const bool ok = audioProcessor.startToneAnalysis (juce::jlimit (20.0f, 20000.0f, hz), juce::jlimit (-60.0f, 6.0f, db));
               emitToViews ("toneProgress", ok ? 0.02 : -1.0);
           })
           .withEventListener ("history", [this] (const juce::var& d)
           {
               const auto cmd = d.getProperty ("cmd", {}).toString();
               if (cmd == "revert")  audioProcessor.revertHistory ((int) d.getProperty ("seq", 0));
               else if (cmd == "restore")
               {
                   juce::StringArray keep;
                   const auto arrHolder = d.getProperty ("keep", {});
                   if (auto* arr = arrHolder.getArray()) for (auto& k : *arr) keep.add (k.toString());
                   audioProcessor.restoreHistory ((int) d.getProperty ("seq", 0), keep);
               }
               else if (cmd == "clear") audioProcessor.clearHistory();
               else if (cmd == "rackRevert") rackRevert ((int) d.getProperty ("slot", -1), (int) d.getProperty ("seq", 0));
               if (cmd == "rack" || cmd == "rackRevert") sendRackHistory();
               sendHistory();
           })
           .withEventListener ("midimap", [this] (const juce::var& d)
           {
               const auto cmd = d.getProperty ("cmd", {}).toString();
               if (cmd == "set") audioProcessor.setCcMapping ((int) d.getProperty ("cc", -1), d.getProperty ("id", {}).toString());
               else if (cmd == "replace") audioProcessor.setCcMapString (d.getProperty ("map", {}).toString());
               emitToViews ("midimapState", juce::var (audioProcessor.getCcMapString()));
           })
           .withEventListener ("offload", [this] (const juce::var& d)
           {
               const auto cmd = d.getProperty ("cmd", {}).toString();
               if (cmd == "discover")
               {
                   juce::Component::SafePointer<SolutionAudioProcessorEditor> safe (this);
                   std::thread ([safe] {
                       auto nodes = SolutionNet::discoverNodes (600);
                       juce::MessageManager::callAsync ([safe, nodes] { if (safe != nullptr) safe->emitToViews ("offloadNodes", juce::var (nodes)); });
                   }).detach();
               }
               else if (cmd == "connect")
               {
                   juce::String err;
                   const auto host = d.getProperty ("address", "127.0.0.1").toString();
                   if (! audioProcessor.connectOffload (host, (int) d.getProperty ("port", SolutionNet::nodePort), (int) d.getProperty ("latency", 2048), err))
                       emitToViews ("roomNotice", juce::var (err));
                   else emitToViews ("roomNotice", juce::var ("Processing on " + d.getProperty ("name", host).toString() + " - extra latency reported to your DAW"));
               }
               else if (cmd == "disconnect") audioProcessor.disconnectOffload();
           })
           .withEventListener ("learn", [this] (const juce::var& d)
           {
               // Adaptive Learning profile: one file per user, shared by every module (never leaves this computer).
               const auto file = SolutionVendor::userFolder ("Learning").getChildFile ("profile.json");
               const auto cmd = d.getProperty ("cmd", {}).toString();
               if (cmd == "load") emitToViews ("learnData", juce::var (file.loadFileAsString()));
               else if (cmd == "forget") file.deleteFile();
               else if (cmd == "save")
               {
                   const auto module = d.getProperty ("module", {}).toString().retainCharacters ("abcdefghijklmnopqrstuvwxyz ");
                   auto all = juce::JSON::parse (file);
                   if (! all.isObject()) all = juce::var (new juce::DynamicObject());
                   auto modules = all.getProperty ("modules", {});
                   if (! modules.isObject()) { modules = juce::var (new juce::DynamicObject()); all.getDynamicObject()->setProperty ("modules", modules); }
                   modules.getDynamicObject()->setProperty (module, juce::JSON::parse (d.getProperty ("data", {}).toString()));
                   all.getDynamicObject()->setProperty ("never", juce::JSON::parse (d.getProperty ("never", {}).toString()));
                   all.getDynamicObject()->setProperty ("v", 1);
                   file.getParentDirectory().createDirectory();
                   file.replaceWithText (juce::JSON::toString (all, true));
               }
           })
           .withEventListener ("head", [this] (const juce::var& d)
           {
               auto& ht = *audioProcessor.headTracker;
               const auto cmd = d.getProperty ("cmd", {}).toString();
               if (cmd == "enable") { ht.enabled = (bool) d.getProperty ("on", false); audioProcessor.setUiProperty ("headOn", ht.enabled ? "1" : "0"); }
               else if (cmd == "osc")
               {
                   const int port = (int) d.getProperty ("port", 0);
                   if (! ht.listenOsc (port)) emitToViews ("roomNotice", juce::var ("Couldn't listen for OSC on port " + juce::String (port) + " - another app may be using it."));
                   audioProcessor.setUiProperty ("oscPort", juce::String (port));
               }
               else if (cmd == "recenter") ht.recenter();
               else if (cmd == "pose") ht.setPose ((float) d.getProperty ("yaw", 0.0), (float) d.getProperty ("pitch", 0.0), (int) d.getProperty ("src", 3));
           })
           .withEventListener ("theme", [this] (const juce::var& d)
           {
               const auto id = d.getProperty ("id", {}).toString().retainCharacters ("abcdefghijklmnopqrstuvwxyz");
               audioProcessor.setUiProperty ("theme", id);
               if (! (bool) d.getProperty ("local", false)) { auto& bus = audioProcessor.getRackBus(); bus.suiteTheme = id; ++bus.suiteThemeGen; }
           })
           .withEventListener ("openSkinEditor", [this] (const juce::var&)
           {
               // The Skin Editor is its own program (separate installer). Look where it installs.
               juce::Array<juce::File> candidates {
                   juce::File::getSpecialLocation (juce::File::globalApplicationsDirectory).getChildFile ("Billet Audio Works/The Solution/Skin Editor/Skin Editor.exe"),
                   juce::File::getSpecialLocation (juce::File::globalApplicationsDirectory).getChildFile ("The Solution/Skin Editor/Skin Editor.exe"),
                   juce::File::getSpecialLocation (juce::File::globalApplicationsDirectory).getChildFile ("Billet Audio Works Skin Editor.app") };
               for (auto& f : candidates) if (f.exists()) { f.startAsProcess(); return; }
               emitToViews ("roomNotice", juce::var ("The Skin Editor isn't installed yet - it comes with the separate Skins & Skin Editor installer."));
           })
           .withEventListener ("restoreSkipped", [this] (const juce::var&) { audioProcessor.restoreSkippedState(); sendParamState(); sendPresetList(); })
           .withEventListener ("panic", [this] (const juce::var& data)
           {
               if ((bool) data.getProperty ("all", false)) audioProcessor.panicResetEverywhere();
               else                                         audioProcessor.panicReset();
               emitToViews ("panicDone", data);
           })
           .withEventListener ("remote", [this] (const juce::var& data)
           {
               const auto cmd = data.getProperty ("cmd", {}).toString();
               juce::String error;
               if (cmd == "start" && ! audioProcessor.startRemote())
                   error = "Couldn't open a network port (47800-47999). Another app may be using them, or your firewall/host blocks it.";
               else if (cmd == "stop")
                   audioProcessor.stopRemote();
               sendRemoteState (error);
           })
           // Headset over Wi-Fi: on / off / new code / status (off by default; the panel shows the address, code and QR)
           .withEventListener ("xr", [this] (const juce::var& data)
           {
               const auto cmd = data.getProperty ("cmd", {}).toString();
               juce::String msg;
               if (cmd == "on" || cmd == "off") msg = audioProcessor.xrLink (cmd == "on");
               else if (cmd == "toggle") msg = audioProcessor.xrLink (! audioProcessor.xrLinkOn());
               else if (cmd == "new") msg = audioProcessor.xrNewCode();
               else if (cmd == "transport") msg = audioProcessor.xrTransportSet (data.hasProperty ("on") ? (bool) data["on"] : ! audioProcessor.xrTransportOn());
               else if (cmd == "space") msg = audioProcessor.xrSpaceSet (data.hasProperty ("on") ? (bool) data["on"] : ! audioProcessor.xrSpaceOn());
               auto st = audioProcessor.xrLinkState();
               if (auto* o = st.getDynamicObject()) o->setProperty ("msg", msg);
               emitToViews ("xrState", st);
               sendRemoteState();
           })
           .withEventListener ("character", [this] (const juce::var& data)
           {
               auto* obj = data.getDynamicObject();
               const auto cmd = obj != nullptr ? obj->getProperty ("cmd").toString() : juce::String();
               juce::String message;
               if (cmd == "select")
               {
                   const auto name = obj->getProperty ("name").toString();
                   message = audioProcessor.setCharacterModel (name);
                   if (message.isEmpty()) message = name.isEmpty() ? "Character off" : "Loaded " + name;
               }
               else if (cmd == "reveal")
               {
                   SolutionDSP::NeuralCharacter::getModelsFolder().createDirectory();
                   SolutionDSP::NeuralCharacter::getModelsFolder().startAsProcess();
               }
               else if (cmd == "browse")      // pick a model file anywhere; it's copied into the models folder and loaded
               {
                   micFileChooser = std::make_unique<juce::FileChooser> ("Choose a neural Character model (RTNeural .json)", juce::File(), "*.json");
                   micFileChooser->launchAsync (juce::FileBrowserComponent::openMode | juce::FileBrowserComponent::canSelectFiles,
                                                [this] (const juce::FileChooser& fc)
                   {
                       const auto f = fc.getResult();
                       if (! f.existsAsFile()) return;
                       const auto dir = SolutionDSP::NeuralCharacter::getModelsFolder(); dir.createDirectory();
                       const auto dest = dir.getChildFile (f.getFileName());
                       if (dest != f) f.copyFileTo (dest);
                       auto msg = audioProcessor.setCharacterModel (dest.getFileNameWithoutExtension());
                       sendCharacterState (msg.isEmpty() ? "Loaded " + dest.getFileNameWithoutExtension() : msg);
                   });
               }
               sendCharacterState (message);
           })
           .withEventListener ("assistant", [this] (const juce::var& data) { handleAssistantCommand (data); })
           .withEventListener ("resetLoudness", [this] (const juce::var&) { audioProcessor.loudness.requestReset(); })
           .withEventListener ("presetCommand", [this] (const juce::var& data) { handlePresetCommand (data); })
        .withEventListener ("fullscreen", [this] (const juce::var& data) { handleFullscreen (data); });
}

// ---------- Ctrl+` : send a panel fullscreen to another display ----------
struct SolutionAudioProcessorEditor::PopoutWindow final : public juce::Component
{
    PopoutWindow (juce::WebBrowserComponent::Options options) : view (std::move (options))
    {
        setOpaque (true);
        addAndMakeVisible (view);
    }
    void paint (juce::Graphics& g) override { g.fillAll (juce::Colour (0xff05070a)); }
    void resized() override { view.setBounds (getLocalBounds()); }
    juce::WebBrowserComponent view;
};

void SolutionAudioProcessorEditor::emitToViews (const juce::Identifier& name, const juce::var& value)
{
    webView.emitEventIfBrowserIsVisible (name, value);
    if (popout != nullptr)
        popout->view.emitEventIfBrowserIsVisible (name, value);
}

void SolutionAudioProcessorEditor::handleFullscreen (const juce::var& data)
{
    const auto cmd = data.getProperty ("cmd", {}).toString();
    // Never delete a browser from inside its own callback: finish on the next message-loop turn.
    juce::Component::SafePointer<SolutionAudioProcessorEditor> safe (this);
    juce::MessageManager::callAsync ([safe, cmd, panel = data.getProperty ("panel", "stage").toString()]
    {
        if (safe == nullptr) return;
        auto& ed = *safe;
        ed.popout.reset();
        if (cmd == "popout")
        {
            const auto& displays = juce::Desktop::getInstance().getDisplays();
            const auto* here = displays.getDisplayForRect (ed.getScreenBounds());
            const juce::Displays::Display* target = nullptr;
            for (const auto& d : displays.displays)                 // prefer a display the plugin isn't on
                if (here == nullptr || d.totalArea != here->totalArea) { target = &d; break; }
            if (target == nullptr) target = here != nullptr ? here : displays.getPrimaryDisplay();
            if (target == nullptr) return;

            ed.popout = std::make_unique<PopoutWindow> (ed.makeOptions());
            ed.popout->setName (juce::String (SOLUTION_MODULE_NAME) + " - Fullscreen");
            ed.popout->addToDesktop (juce::ComponentPeer::windowAppearsOnTaskbar);
            ed.popout->setBounds (target->totalArea);
            ed.popout->setVisible (true);
            ed.popout->toFront (true);
            const auto panelSafe = panel.retainCharacters ("abcdefghijklmnopqrstuvwxyz");
            ed.popout->view.goToURL (ed.baseUrl() + "&popout=1&panel=" + panelSafe);
            ed.emitToViews ("fullscreenState", juce::var (true));
        }
        else
            ed.webView.emitEventIfBrowserIsVisible ("fullscreenState", juce::var (false));
    });
}

// Custom transport keys are remembered per DAW, so the same session opened in another DAW uses that DAW's keys.
juce::String SolutionAudioProcessorEditor::voiceKeysProp()
{
    return "voiceKeys_" + juce::String::toHexString (SolutionVoice::hostIdentity().trim().toLowerCase().hashCode64());
}

juce::String SolutionAudioProcessorEditor::baseUrl() const
{
    const auto escapedName = juce::URL::addEscapeChars (juce::String (SOLUTION_MODULE_NAME), true);
    const auto mods = juce::ModifierKeys::getCurrentModifiersRealtime();
    const bool safe = mods.isCtrlDown() && mods.isShiftDown();          // Safe Load: no 3D/GPU, plain drawing
    return juce::WebBrowserComponent::getResourceProviderRoot() + "?module=" + escapedName + "&skins=" + juce::String (skinsAvailable ? "1" : "0")
           + (safe ? "&safe=1" : "");
}

SolutionAudioProcessorEditor::SolutionAudioProcessorEditor (SolutionAudioProcessor& p)
    : AudioProcessorEditor (&p),
      audioProcessor (p),
      sharedSkinsDir (findSharedSkinsFolder()),
      skinsAvailable (SOLUTION_BUNDLE_SKINS != 0 || sharedSkinsDir.isDirectory()),
      webView (makeOptions())
{
    addAndMakeVisible (webView);
    audioProcessor.scopeTap.setEnabled (true);
    webView.goToURL (baseUrl());

    setResizable (true, true);
    setResizeLimits (540, 320, 4320, 2560);
    {   // Opens at a good size for the screen it's on: the size you chose last time (UI size slider / dragging the corner),
        // otherwise most of the screen. Never bigger than the screen, so the window can't get stuck off the edge.
        const auto& displays = juce::Desktop::getInstance().getDisplays();
        const auto* d = displays.getDisplayForPoint (juce::Desktop::getMousePosition());
        if (d == nullptr) d = displays.getPrimaryDisplay();
        const auto area = d != nullptr ? d->userArea : juce::Rectangle<int> (0, 0, 1920, 1080);
        const float maxS = juce::jmax (0.5f, juce::jmin (area.getWidth() * 0.97f / 1080.0f, area.getHeight() * 0.92f / 640.0f));
        const float autoS = juce::jlimit (0.5f, maxS, juce::jmin (area.getWidth() * 0.88f / 1080.0f, area.getHeight() * 0.85f / 640.0f));
        float chosen = audioProcessor.getUiProperty ("uiScaleUser").getFloatValue();
        if (chosen <= 0.0f) chosen = lookDefaultsFor (SOLUTION_MODULE_NAME).getProperty ("uiScaleUser", {}).toString().getFloatValue();   // a new copy: your last size
        const float s = (chosen >= 0.5f && chosen <= 4.0f) ? juce::jmin (chosen, maxS) : autoS;
        sizingByCode = true;
        setSize (juce::roundToInt (1080 * s), juce::roundToInt (640 * s));
        sizingByCode = false;
    }
    startTimerHz (60);
    {   // update check (off by default): at most once a day, only when switched on and an address is set
        const auto bs = SolutionBiz::Settings::load();
        if (bs.updateCheck && SolutionBiz::urlOk (bs.updateUrl) && juce::Time::currentTimeMillis() - bs.lastUpdateCheck > 24LL * 3600 * 1000) bizCheckUpdates (false);
    }
}

void SolutionAudioProcessorEditor::resized()
{
    webView.setBounds (getLocalBounds());
    const float s = (float) getWidth() / 1080.0f;
    audioProcessor.setUiProperty ("uiScale", juce::String (s, 3));
    if (! sizingByCode && isShowing()) { audioProcessor.setUiProperty ("uiScaleUser", juce::String (s, 3)); rememberLook (SOLUTION_MODULE_NAME, "uiScaleUser", juce::String (s, 3)); }   // you sized it: remember that
    emitToViews ("uiSize", juce::var ((int) std::round (s * 100.0f)));
}

// Names, ranges and choices of every control (for the Vanilla list view). Sent once per page load.
void SolutionAudioProcessorEditor::sendParamInfo()
{
    juce::Array<juce::var> list;
    for (auto* p : audioProcessor.getParameters())
        if (auto* q = dynamic_cast<juce::RangedAudioParameter*> (p))
        {
            juce::DynamicObject::Ptr o = new juce::DynamicObject();
            const auto& r = q->getNormalisableRange();
            o->setProperty ("id", q->getParameterID()); o->setProperty ("name", q->getName (60)); o->setProperty ("label", q->getLabel());
            o->setProperty ("min", r.start); o->setProperty ("max", r.end); o->setProperty ("step", r.interval);
            o->setProperty ("def", q->convertFrom0to1 (q->getDefaultValue()));
            if (dynamic_cast<juce::AudioParameterBool*> (q) != nullptr) o->setProperty ("bool", true);
            if (auto* c = dynamic_cast<juce::AudioParameterChoice*> (q)) { juce::Array<juce::var> ch; for (auto& s : c->choices) ch.add (s); o->setProperty ("choices", ch); }
            list.add (juce::var (o.get()));
        }
    emitToViews ("paramInfo", list);
}

void SolutionAudioProcessorEditor::sendParamState()
{
    juce::DynamicObject::Ptr values = new juce::DynamicObject();
    for (auto* p : audioProcessor.getParameters())
        if (auto* param = dynamic_cast<juce::RangedAudioParameter*> (p))
            values->setProperty (param->getParameterID(), param->convertFrom0to1 (param->getValue()));

    juce::DynamicObject::Ptr ui = new juce::DynamicObject();
    ui->setProperty ("skin", audioProcessor.getUiProperty ("skin"));
    // Every saved UI setting (beginner, key map, looks, look mode, MIDI/joystick maps, meter orientation, voice...)
    const auto& st = audioProcessor.apvts.state;
    for (int i = 0; i < st.getNumProperties(); ++i)
    {
        const auto name = st.getPropertyName (i).toString();
        if (name.startsWith ("ui_")) ui->setProperty (name.substring (3), st.getProperty (name));
    }
    {   // a look this session never set: start from how you left this plugin last time
        const auto d = lookDefaultsFor (SOLUTION_MODULE_NAME);
        if (auto* o = d.getDynamicObject())
            for (auto& p : o->getProperties())
                if (ui->getProperty (p.name).toString().isEmpty()) ui->setProperty (p.name, p.value);
    }

    juce::DynamicObject::Ptr payload = new juce::DynamicObject();
    payload->setProperty ("values", juce::var (values.get()));
    payload->setProperty ("ui", juce::var (ui.get()));
    payload->setProperty ("preset", audioProcessor.presets.getCurrentPresetName());
    emitToViews ("paramState", juce::var (payload.get()));
}

void SolutionAudioProcessorEditor::sendPresetList (const juce::String& message)
{
    juce::Array<juce::var> list;
    for (const auto& info : audioProcessor.presets.getAllPresets())
    {
        juce::DynamicObject::Ptr item = new juce::DynamicObject();
        item->setProperty ("name", info.name);
        item->setProperty ("tag", info.tag);
        item->setProperty ("factory", info.factory);
        list.add (juce::var (item.get()));
    }
    juce::DynamicObject::Ptr payload = new juce::DynamicObject();
    payload->setProperty ("presets", list);
    payload->setProperty ("current", audioProcessor.presets.getCurrentPresetName());
    payload->setProperty ("folder", audioProcessor.presets.getFolder().getFullPathName());
    payload->setProperty ("message", message);
    emitToViews ("presetList", juce::var (payload.get()));
}

void SolutionAudioProcessorEditor::handlePresetCommand (const juce::var& data)
{
    auto* obj = data.getDynamicObject();
    if (obj == nullptr)
        return;
    const auto cmd  = obj->getProperty ("cmd").toString();
    const auto name = obj->getProperty ("name").toString();
    auto& pm = audioProcessor.presets;

    juce::String message;
    if (cmd == "load")
        message = pm.loadPreset (name) ? "Loaded " + name : "Couldn't load " + name;
    else if (cmd == "save")
        message = pm.savePreset (name, obj->getProperty ("tag").toString()) ? "Saved " + name : "Couldn't save " + name + " (factory names are reserved)";
    else if (cmd == "delete")
        message = pm.deletePreset (name) ? "Deleted " + name : "Couldn't delete " + name;
    else if (cmd == "reveal")
    {
        pm.getFolder().createDirectory();
        pm.getFolder().startAsProcess();
    }

    sendPresetList (message);
    sendParamState();
}

void SolutionAudioProcessorEditor::sendRackState()
{
    auto& bus = audioProcessor.getRackBus();
    juce::Array<juce::var> list;
    for (int i = 0; i < SolutionDSP::RackLinkBus::maxSlots; ++i)
    {
        const auto& slot = bus.slots[(size_t) i];
        if (! slot.active.load (std::memory_order_relaxed))
            continue;
        juce::DynamicObject::Ptr item = new juce::DynamicObject();
        item->setProperty ("self",   i == audioProcessor.getRackSlot());
        item->setProperty ("name",   slot.trackName);
        item->setProperty ("module", juce::String (SolutionDSP::moduleDisplayName (static_cast<SolutionDSP::ModuleId> (slot.moduleId.load()))));
        item->setProperty ("group",  slot.group.load());
        item->setProperty ("source", slot.duckSource.load());
        item->setProperty ("lufs",   slot.lufsShort.load());
        item->setProperty ("tp",     slot.truePeak.load());
        item->setProperty ("gr",     slot.gainReduct.load());
        item->setProperty ("slot",   i);
        item->setProperty ("az",     slot.posAz.load());
        item->setProperty ("el",     slot.posEl.load());
        item->setProperty ("dist",   slot.posDist.load());
        item->setProperty ("width",  slot.posWidth.load());
        item->setProperty ("tone",   slot.toneHz.load());
        item->setProperty ("creature", slot.creature.load());
        juce::Array<juce::var> bands;
        for (auto& bnd : slot.bandDb) bands.add (std::round (bnd.load() * 10.0f) / 10.0f);
        item->setProperty ("bands",  bands);
        item->setProperty ("unmask", slot.unmaskRole.load());
        item->setProperty ("dialogue", slot.dialogueSource.load());
        list.add (juce::var (item.get()));
    }
    juce::DynamicObject::Ptr payload = new juce::DynamicObject();
    payload->setProperty ("instances", list);
    payload->setProperty ("suiteGlue", bus.suiteGlue.load());
    payload->setProperty ("selfSlot", audioProcessor.getRackSlot());
    payload->setProperty ("suiteTheme", audioProcessor.getRackBus().suiteTheme);
    payload->setProperty ("suiteThemeGen", audioProcessor.getRackBus().suiteThemeGen);
    payload->setProperty ("animAz", audioProcessor.animAz.load());
    payload->setProperty ("animEl", audioProcessor.animEl.load());
    payload->setProperty ("animDist", audioProcessor.animDist.load());
    {
        const int room = (int) audioProcessor.apvts.getRawParameterValue ("listen_room")->load();
        const auto& rooms = SolutionDSP::listeningRooms();
        if (room > 0 && room <= (int) rooms.size() && rooms[(size_t) room - 1].length > 0.0f)
        {
            const auto& r = rooms[(size_t) room - 1];
            juce::Array<juce::var> dims; dims.add (r.width); dims.add (r.length); dims.add (r.height);
            payload->setProperty ("roomDims", dims);
            payload->setProperty ("roomName", juce::String (r.name));
        }
    }
    {
        juce::Array<juce::var> path;
        for (const auto& pt : audioProcessor.getMotionPath()) { juce::Array<juce::var> a; a.add (pt.az); a.add (pt.el); a.add (pt.dist); path.add (a); }
        payload->setProperty ("path", path);
    }
    payload->setProperty ("glueGr", audioProcessor.glueGainReductionDb.load());
    payload->setProperty ("duckGr", audioProcessor.duckGainReductionDb.load());
    juce::Array<juce::var> dips;
    for (auto& d : audioProcessor.unmaskDipDb) dips.add (std::round (d.load() * 10.0f) / 10.0f);
    payload->setProperty ("unmaskDips", dips);
    emitToViews ("rack", juce::var (payload.get()));
}

SolutionAudioProcessorEditor::~SolutionAudioProcessorEditor()
{
    if (voice != nullptr) (*voice)->removeClient (this);     // the hub must never call a closed window
    audioProcessor.bridge.onLearned = nullptr;               // a learn can't call back into a closed window
    for (auto& w : hostedWindows) w.reset();                 // hosted plugin windows close before their plugins can go
    audioProcessor.scopeTap.setEnabled (false);
    if (stageGestureOpen)
        for (const char* id : { "stage_azimuth", "stage_elevation", "stage_distance", "stage_width" })
            if (auto* q = audioProcessor.apvts.getParameter (id)) q->endChangeGesture();
}

void SolutionAudioProcessorEditor::handleStage (const juce::String& type, const juce::var& d)
{
    const int own = audioProcessor.getRackSlot();
    const int slot = d.hasProperty ("slot") ? (int) d.getProperty ("slot", own) : own;
    static constexpr const char* stageIds[] = { "stage_azimuth", "stage_elevation", "stage_distance", "stage_width" };

    if (type == "gesture" && (slot == own || own < 0))
    {
        // One gesture per drag so the DAW records clean automation.
        const bool begin = d.getProperty ("phase", "").toString() == "begin";
        if (begin == stageGestureOpen) return;
        for (const char* id : stageIds)
            if (auto* q = audioProcessor.apvts.getParameter (id)) begin ? q->beginChangeGesture() : q->endChangeGesture();
        stageGestureOpen = begin;
    }
    else if (type == "move")
    {
        static constexpr const char* keys[] = { "az", "el", "dist", "width" };
        for (int k = 0; k < 4; ++k)
        {
            if (! d.hasProperty (keys[k])) continue;
            const float v = (float) d.getProperty (keys[k], 0.0);
            if (slot == own || own < 0)
            {
                if (auto* q = audioProcessor.apvts.getParameter (stageIds[k]))
                {
                    const auto& range = q->getNormalisableRange();
                    const float n = q->convertTo0to1 (juce::jlimit (range.start, range.end, v));
                    if (stageGestureOpen) q->setValueNotifyingHost (n);
                    else { q->beginChangeGesture(); q->setValueNotifyingHost (n); q->endChangeGesture(); }
                }
            }
            else
                audioProcessor.requestParamOnSlot (slot, stageIds[k], v);
        }
    }
    else if (type == "path")
    {
        std::vector<SolutionDSP::MotionPoint> pts;
        const auto arrHolder = d.getProperty ("points", {});
        if (auto* arr = arrHolder.getArray())
            for (const auto& p : *arr)
                if (p.isArray() && p.size() >= 3)
                    pts.push_back ({ (float) p[0], (float) p[1], (float) p[2] });
        audioProcessor.setMotionPath (pts);
        if (pts.size() >= 2) audioProcessor.setParamReal ("motion_on", 1.0f);
    }
    else if (type == "unmask")
    {
        // One click on a clash: the chosen track becomes the priority, the other makes room.
        const int prio = (int) d.getProperty ("priority", -1), other = (int) d.getProperty ("other", -1);
        auto& bus = audioProcessor.getRackBus();
        if (! juce::isPositiveAndBelow (prio, SolutionDSP::RackLinkBus::maxSlots) || ! juce::isPositiveAndBelow (other, SolutionDSP::RackLinkBus::maxSlots)) return;
        int group = bus.slots[(size_t) prio].group.load();
        if (group <= 0) group = bus.slots[(size_t) other].group.load();
        if (group <= 0)
        {
            bool used[5] = {};
            for (const auto& sl : bus.slots) if (sl.active.load()) used[juce::jlimit (0, 4, sl.group.load())] = true;
            group = 1; while (group < 4 && used[group]) ++group;
        }
        audioProcessor.requestParamOnSlot (prio, "link_group", (float) group);
        audioProcessor.requestParamOnSlot (prio, "unmask_role", 1.0f);
        audioProcessor.requestParamOnSlot (other, "link_group", (float) group);
        audioProcessor.requestParamOnSlot (other, "unmask_role", 2.0f);
        audioProcessor.pollSessionRequests();
    }
}

void SolutionAudioProcessorEditor::sendScope()
{
    if (scopeL.empty()) { scopeL.assign (4096, 0.0f); scopeR.assign (4096, 0.0f); fftWork.assign (4096, 0.0f); }
    audioProcessor.scopeTap.drain ([this] (const float* l, const float* r, int n)
    {
        for (int i = 0; i < n; ++i) { scopeL[(size_t) scopeWrite] = l[i]; scopeR[(size_t) scopeWrite] = r[i]; scopeWrite = (scopeWrite + 1) % 4096; }
    });
    auto at = [this] (const std::vector<float>& v, int back) { return v[(size_t) ((scopeWrite - back + 4096 * 2) % 4096)]; };

    // Vectorscope: the latest 768 sample pairs (every 2nd), as (L, R).
    juce::Array<juce::var> pts;
    double sll = 0, srr = 0, slr = 0;
    for (int i = 768; i > 0; i -= 2)
    {
        const float l = at (scopeL, i), r = at (scopeR, i);
        pts.add (std::round (l * 1000.0f) / 1000.0f); pts.add (std::round (r * 1000.0f) / 1000.0f);
        sll += l * l; srr += r * r; slr += l * r;
    }
    // Spectrum: 2048-point FFT of the mid signal, 72 log-spaced bands 20 Hz - 20 kHz.
    std::fill (fftWork.begin(), fftWork.end(), 0.0f);
    for (int i = 0; i < 2048; ++i)
    {
        const float w = 0.5f * (1.0f - std::cos (juce::MathConstants<float>::twoPi * i / 2047.0f));
        fftWork[(size_t) i] = 0.5f * (at (scopeL, 2048 - i) + at (scopeR, 2048 - i)) * w;
    }
    scopeFft.performFrequencyOnlyForwardTransform (fftWork.data(), true);
    const double fs = juce::jmax (1.0, audioProcessor.getSampleRate());
    juce::Array<juce::var> spec;
    for (int b = 0; b < 72; ++b)
    {
        const double f0 = 20.0 * std::pow (1000.0, b / 72.0), f1 = 20.0 * std::pow (1000.0, (b + 1) / 72.0);
        const int k0 = juce::jlimit (1, 1023, (int) (f0 * 2048 / fs)), k1 = juce::jlimit (k0, 1023, (int) (f1 * 2048 / fs));
        float m = 0.0f; for (int k = k0; k <= k1; ++k) m = std::max (m, fftWork[(size_t) k]);
        spec.add (std::round (juce::Decibels::gainToDecibels (m / 512.0f, -90.0f) * 10.0f) / 10.0f);
    }
    juce::DynamicObject::Ptr o = new juce::DynamicObject();
    o->setProperty ("lr", pts);
    o->setProperty ("sr", audioProcessor.getSampleRate());       // the precision grid locks to the calibration tone
    o->setProperty ("step", 2);
    o->setProperty ("spec", spec);
    o->setProperty ("corr", (sll + srr) > 1e-9 ? slr / (std::sqrt (sll * srr) + 1e-12) : 1.0);
    emitToViews ("scope", juce::var (o.get()));
}

void SolutionAudioProcessorEditor::sendRoomResult()
{
    const auto& a = audioProcessor.getRoomAnalysis();
    auto toArray = [] (const auto& arr) { juce::Array<juce::var> out; for (float v : arr) out.add (std::round (v * 100.0f) / 100.0f); return out; };
    juce::Array<juce::var> bands;
    for (const auto& b : a.bands)
    {
        juce::DynamicObject::Ptr o = new juce::DynamicObject();
        o->setProperty ("freq", b.freq); o->setProperty ("gain", b.gainDb); o->setProperty ("q", b.q);
        bands.add (juce::var (o.get()));
    }
    juce::DynamicObject::Ptr payload = new juce::DynamicObject();
    payload->setProperty ("valid", a.valid);
    payload->setProperty ("message", a.message);
    payload->setProperty ("freqs", toArray (a.freqs));
    payload->setProperty ("measured", toArray (a.measuredDb));
    payload->setProperty ("correction", toArray (a.correctionDb));
    payload->setProperty ("result", toArray (a.resultDb));
    payload->setProperty ("bands", bands);

    juce::Array<juce::var> mics;
    for (const auto& m : SolutionDSP::builtInMicProfiles())
    {
        juce::DynamicObject::Ptr o = new juce::DynamicObject();
        o->setProperty ("id", m.id); o->setProperty ("name", m.name);
        mics.add (juce::var (o.get()));
    }
    const auto& mic = audioProcessor.getMicProfile();
    payload->setProperty ("mics", mics);
    payload->setProperty ("micId", mic.id);
    payload->setProperty ("micName", mic.name);
    payload->setProperty ("fitLow", juce::jmax (25.0f, mic.reliableLowHz));
    payload->setProperty ("fitHigh", juce::jmin (5000.0f, mic.reliableHighHz));
    emitToViews ("roomResult", juce::var (payload.get()));
}

void SolutionAudioProcessorEditor::handleAssistantCommand (const juce::var& data)
{
    auto* obj = data.getDynamicObject();
    if (obj == nullptr) return;
    const auto cmd = obj->getProperty ("cmd").toString();
    if (cmd == "listen")       audioProcessor.assistantStartListening();
    else if (cmd == "stop")    audioProcessor.assistantStopListening();
    else if (cmd == "genre")   audioProcessor.assistantUseGenre (obj->getProperty ("name").toString());
    else if (cmd == "apply")   audioProcessor.assistantApply ((int) obj->getProperty ("index"));
    else if (cmd == "loadRef")
    {
        referenceChooser = std::make_unique<juce::FileChooser> ("Choose a reference track", juce::File(), "*.wav;*.aif;*.aiff;*.flac;*.mp3;*.ogg");
        referenceChooser->launchAsync (juce::FileBrowserComponent::openMode | juce::FileBrowserComponent::canSelectFiles,
                                       [this] (const juce::FileChooser& fc)
        {
            if (fc.getResult().existsAsFile())
                audioProcessor.assistantLoadReference (fc.getResult());
            sendAssistantState();
        });
    }
    sendAssistantState();
}

void SolutionAudioProcessorEditor::handleCrateCommand (const juce::var& data)
{
    auto* obj = data.getDynamicObject();
    if (obj == nullptr || ! audioProcessor.isCrate()) return;
    const auto cmd = obj->getProperty ("cmd").toString();
    const auto path = obj->getProperty ("path").toString();
    auto* lib = audioProcessor.crateLibrary();
    if (lib == nullptr) { audioProcessor.cratePlay ({}, true); lib = audioProcessor.crateLibrary(); }   // creates the library
    if (lib == nullptr) return;
    if (cmd == "list") sendCrateList();
    else if (cmd.startsWith ("v") && cmd.length() > 1 && juce::CharacterFunctions::isUpperCase (cmd[1]))
    {   // the vocal library: same as the beat crate, its own folders and index
        auto* vl = audioProcessor.crateVocalLibrary();
        if (cmd == "vList") sendCrateVocalList();
        else if (cmd == "vAddFolder")
        {
            crateChooser = std::make_unique<juce::FileChooser> ("Add a folder of vocal takes to The Crate's vocal library", juce::File::getSpecialLocation (juce::File::userMusicDirectory));
            crateChooser->launchAsync (juce::FileBrowserComponent::openMode | juce::FileBrowserComponent::canSelectDirectories, [this] (const juce::FileChooser& fc)
            {
                if (fc.getResult().isDirectory()) audioProcessor.crateVocalLibrary()->addFolder (fc.getResult());
                sendCrateVocalList();
            });
        }
        else if (cmd == "vAddPath") { juce::File f (path); if (f.exists()) vl->addFiles ({ f }); sendCrateVocalList(); }
        else if (cmd == "vRemoveFolder") { vl->removeFolder (path); sendCrateVocalList(); }
        else if (cmd == "vRescan") vl->rescan();
        else if (cmd == "vCancelScan") { vl->cancelScan(); emitToViews ("crateError", juce::var ("OK:Scan stopped - the takes analysed so far are in your vocal library. ⟳ picks it up again.")); }
        else if (cmd == "vStars") vl->setStars (path, (int) obj->getProperty ("stars"));
        else if (cmd == "vNotes") vl->setNotes (path, obj->getProperty ("notes").toString(), {}, {});
        else if (cmd == "vLoad")
        {
            const juce::File f (path);
            if (! f.existsAsFile()) { emitToViews ("crateError", juce::var ("That take isn't there any more: " + f.getFileName())); return; }
            vl->notePlayed (path);
            emitToViews ("crateError", audioProcessor.crateLoadVocalFile (f, "auto"));
            sendCrateVocalList();
        }
        return;
    }
    else if (cmd == "addFolder")
    {
        crateChooser = std::make_unique<juce::FileChooser> ("Add a folder of beats to The Crate", juce::File::getSpecialLocation (juce::File::userMusicDirectory));
        crateChooser->launchAsync (juce::FileBrowserComponent::openMode | juce::FileBrowserComponent::canSelectDirectories,
                                   [this] (const juce::FileChooser& fc)
        {
            if (auto* l = audioProcessor.crateLibrary()) if (fc.getResult().isDirectory()) l->addFolder (fc.getResult());
            sendCrateList();
        });
    }
    else if (cmd == "addPath") { juce::File f (path); if (f.exists()) lib->addFiles ({ f }); sendCrateList(); }
    else if (cmd == "removeFolder") { lib->removeFolder (path); sendCrateList(); }
    else if (cmd == "rescan") lib->rescan();
    else if (cmd == "cancelScan") { lib->cancelScan(); emitToViews ("crateError", juce::var ("OK:Scan stopped - the beats analysed so far are in your crate. ⟳ picks it up again.")); }
    else if (cmd == "play")
    {
        juce::Component::SafePointer<SolutionAudioProcessorEditor> safe (this);
        audioProcessor.cratePlay (path, (bool) obj->getProperty ("now"), [safe] (juce::String err)
        {
            if (safe != nullptr && err.isNotEmpty()) safe->emitToViews ("crateError", err);
        });
    }
    else if (cmd == "stop") audioProcessor.crateStop();
    else if (cmd == "alignHook" || cmd == "arrange")
    {
        const auto err = cmd == "arrange" ? audioProcessor.crateArrange() : audioProcessor.crateAlignHook();
        emitToViews ("crateError", err.isEmpty() ? juce::String (cmd == "arrange" ? "OK:Beat arranged to your song: its hooks play under your hooks" : "OK:Beat hook lined up with your hook") : err);
    }
    else if (cmd == "clearArrange") audioProcessor.crateClearArrange();
    else if (cmd == "capture") audioProcessor.crateArmCapture ((bool) obj->getProperty ("on"));
    else if (cmd == "setNext") audioProcessor.crateSetNextUp (path);
    else if (cmd == "versions")
    {
        juce::StringArray paths; if (auto* a = obj->getProperty ("paths").getArray()) for (auto& v : *a) paths.add (v.toString());
        const auto err = audioProcessor.crateVersionsPack (paths, obj->getProperty ("name").toString());
        emitToViews ("crateError", err.isEmpty() ? juce::String ("OK:Rendering the versions pack...") : err);
    }
    else if (cmd == "openVersions") { const auto f = audioProcessor.crateVersionsFolder(); if (f.isDirectory()) f.revealToUser(); }
    else if (cmd == "dj") audioProcessor.crateDjCommand (obj->getProperty ("args"));
    else if (cmd == "djImport" || cmd == "importPl")
    {   // playlists / crates / DJ-app exports (or a folder tree with Alt): tracks, ratings, hot cues and crates come in
        const bool folder = (bool) obj->getProperty ("folder");
        crateChooser = std::make_unique<juce::FileChooser> (folder ? "Import a folder tree: every sub-folder becomes a crate" : "Import a playlist or crate: M3U / M3U8, PLS, CSV, a DJ app's exported XML / NML, a music-library XML or a .crate file",
                                                            juce::File::getSpecialLocation (juce::File::userMusicDirectory), folder ? "*" : "*.m3u;*.m3u8;*.pls;*.csv;*.tsv;*.txt;*.xml;*.nml;*.crate");
        crateChooser->launchAsync (juce::FileBrowserComponent::openMode | (folder ? juce::FileBrowserComponent::canSelectDirectories : juce::FileBrowserComponent::canSelectFiles), [this] (const juce::FileChooser& fc)
        { if (fc.getResult().exists()) { emitToViews ("crateError", juce::var (audioProcessor.crateImport (fc.getResult()))); sendCrateList(); } });
    }
    else if (cmd == "automix") emitToViews ("crateError", juce::var (audioProcessor.crateAutomix (obj->getProperty ("args"))));
    else if (cmd == "djMidi")
    {
        auto args = obj->getProperty ("args"); const auto what = args.getProperty ("what", {}).toString();
        if ((what == "load" || what == "save") && (bool) args.getProperty ("chooser", false))
        {   // a mapping file anywhere (share it, back it up)
            const bool save = what == "save"; const auto name = args.getProperty ("name", "My controller").toString();
            crateChooser = std::make_unique<juce::FileChooser> (save ? "Save the controller mapping" : "Load a controller mapping", SolutionAudioProcessor::crateControllerFolder().getChildFile (juce::File::createLegalFileName (name) + ".json"), "*.json");
            crateChooser->launchAsync (save ? (juce::FileBrowserComponent::saveMode | juce::FileBrowserComponent::warnAboutOverwriting) : (juce::FileBrowserComponent::openMode | juce::FileBrowserComponent::canSelectFiles),
                                       [this, what, name] (const juce::FileChooser& fc)
            {
                if (fc.getResult() == juce::File()) return;
                juce::DynamicObject::Ptr a = new juce::DynamicObject(); a->setProperty ("what", what); a->setProperty ("path", fc.getResult().withFileExtension ("json").getFullPathName()); a->setProperty ("name", name);
                emitToViews ("crateError", juce::var (audioProcessor.crateDjMidi (juce::var (a.get())))); emitToViews ("crateDjMidi", audioProcessor.crateDjMidiState());
            });
            return;
        }
        if (what.isNotEmpty() && what != "state") emitToViews ("crateError", juce::var (audioProcessor.crateDjMidi (args)));
        emitToViews ("crateDjMidi", audioProcessor.crateDjMidiState());
    }
    else if (cmd == "hum") emitToViews ("crateError", juce::var (audioProcessor.crateHum (obj->getProperty ("args"))));
    else if (cmd == "rescue") { const auto r = audioProcessor.crateRescue (obj->getProperty ("args")); if (r.isNotEmpty()) emitToViews ("crateError", juce::var (r)); }
    else if (cmd == "battle") { const auto r = audioProcessor.crateBattleCmd (obj->getProperty ("args")); if (r.isNotEmpty()) emitToViews ("crateError", juce::var (r)); }
    else if (cmd == "cue") emitToViews ("crateError", juce::var (audioProcessor.crateCue (obj->getProperty ("args"))));
    else if (cmd == "lyrics")
    {
        const auto key = obj->getProperty ("key").toString();
        if (obj->hasProperty ("text")) audioProcessor.crateLyricsSet (key.isNotEmpty() ? key : juce::String ("song"), obj->getProperty ("text").toString());
        emitToViews ("crateLyrics", audioProcessor.crateLyricsState (key));
    }
    else if (cmd == "remote") audioProcessor.crateRemoteCommand (obj->getProperty ("what").toString(), obj->getProperty ("args"));
    else if (cmd == "forgetSong") audioProcessor.crateForgetSong();
    else if (cmd == "autoAlign") audioProcessor.crateSetAutoAlign ((bool) obj->getProperty ("on"));
    else if (cmd == "alignNow") emitToViews ("crateError", audioProcessor.crateAutoAlignNow());
    else if (cmd == "takeOn") audioProcessor.crateTakeSetOn ((bool) obj->getProperty ("on"));
    else if (cmd == "takePlayhead") { audioProcessor.crateTakeToPlayhead(); emitToViews ("crateError", juce::var ("OK:Your vocal now starts at the playhead")); }
    else if (cmd == "takeUnload") audioProcessor.crateTakeUnload();
    else if (cmd == "takeSetPpq") audioProcessor.crateTakeSetPpq ((double) obj->getProperty ("ppq"));
    else if (cmd == "takePeaks") emitToViews ("crateTakePeaks", audioProcessor.crateTakePeaks());
    else if (cmd == "vocalBrowse")
    {
        const auto placeAt = obj->getProperty ("placeAt").toString();
        crateChooser = std::make_unique<juce::FileChooser> ("Load your vocal (a stem or a bounce of the vocal track - a WAV from your DAW lands in the right place)", juce::File::getSpecialLocation (juce::File::userMusicDirectory), "*.wav;*.aif;*.aiff;*.flac;*.mp3;*.ogg");
        crateChooser->launchAsync (juce::FileBrowserComponent::openMode | juce::FileBrowserComponent::canSelectFiles, [this, placeAt] (const juce::FileChooser& fc)
        {
            if (! fc.getResult().existsAsFile()) return;
            emitToViews ("crateError", audioProcessor.crateLoadVocalFile (fc.getResult(), placeAt.isNotEmpty() ? placeAt : "auto"));
        });
    }
    else if (cmd == "vocalData")
    {   // a vocal dropped on the Crate screen: 16-bit mono in base64 pieces, put back together here
        const auto id = obj->getProperty ("id").toString();
        const int part = (int) obj->getProperty ("part"), parts = (int) obj->getProperty ("parts");
        if (part == 0 || id != crateDropId) { crateDropId = id; crateDropBytes.reset(); crateDropParts = 0; }
        juce::MemoryOutputStream mo (crateDropBytes, true);
        if (! juce::Base64::convertFromBase64 (mo, obj->getProperty ("data").toString())) { crateDropId = {}; emitToViews ("crateError", juce::var ("Couldn't read the dropped file")); return; }
        mo.flush();
        if (++crateDropParts < parts) return;
        const size_t n = crateDropBytes.getSize() / 2;
        std::vector<float> mono (n);
        const auto* p16 = static_cast<const std::int16_t*> (crateDropBytes.getData());
        for (size_t i = 0; i < n; ++i) mono[i] = (float) (std::int16_t) juce::ByteOrder::swapIfBigEndian ((std::uint16_t) p16[i]) / 32768.0f;
        crateDropBytes.reset(); crateDropId = {};
        const double fs = (double) obj->getProperty ("fs"), bwf = (double) obj->getProperty ("bwf");
        emitToViews ("crateError", audioProcessor.crateLoadVocalData (std::move (mono), fs > 0 ? fs : 11025.0, bwf, obj->getProperty ("name").toString(), obj->getProperty ("placeAt").toString()));
    }
    else if (cmd == "clipSettings") sendClipSettings();
    else if (cmd == "clipTagBrowse")
    {
        crateChooser = std::make_unique<juce::FileChooser> ("Pick your producer tag (a short WAV / MP3 - it plays in every promo clip)", juce::File::getSpecialLocation (juce::File::userMusicDirectory), "*.wav;*.aif;*.aiff;*.mp3;*.flac;*.ogg");
        crateChooser->launchAsync (juce::FileBrowserComponent::openMode | juce::FileBrowserComponent::canSelectFiles, [this] (const juce::FileChooser& fc)
        {
            if (! fc.getResult().existsAsFile()) return;
            auto v = juce::JSON::parse (SolutionAudioProcessor::crateClipSettingsFile()); auto* o = v.getDynamicObject(); juce::DynamicObject::Ptr fresh = o != nullptr ? o : new juce::DynamicObject();
            fresh->setProperty ("tag", fc.getResult().getFullPathName());
            SolutionAudioProcessor::crateClipSettingsFile().getParentDirectory().createDirectory();
            SolutionAudioProcessor::crateClipSettingsFile().replaceWithText (juce::JSON::toString (juce::var (fresh.get())));
            sendClipSettings();
        });
    }
    else if (cmd == "clipSet")
    {   // remember the clip choices (text, length, shape, tag level) for next time, in every Crate
        auto v = juce::JSON::parse (SolutionAudioProcessor::crateClipSettingsFile()); auto* o = v.getDynamicObject(); juce::DynamicObject::Ptr fresh = o != nullptr ? o : new juce::DynamicObject();
        if (auto* a = obj->getProperty ("values").getDynamicObject()) for (auto& kv : a->getProperties()) if (kv.name.toString() != "tag") fresh->setProperty (kv.name, kv.value);
        if ((bool) obj->getProperty ("clearTag")) fresh->removeProperty ("tag");
        SolutionAudioProcessor::crateClipSettingsFile().getParentDirectory().createDirectory();
        SolutionAudioProcessor::crateClipSettingsFile().replaceWithText (juce::JSON::toString (juce::var (fresh.get())));
        sendClipSettings();
    }
    else if (cmd == "clipRender")
    {
        juce::Component::SafePointer<SolutionAudioProcessorEditor> safe (this);
        const auto err = audioProcessor.crateRenderClip ((double) obj->getProperty ("startPpq"), (double) obj->getProperty ("sec"), (bool) obj->getProperty ("vocal"),
                                                         (float) (double) obj->getProperty ("tagGain"), (double) obj->getProperty ("bpm"), [safe] (juce::String e, juce::String name, juce::var an)
        {
            if (safe == nullptr) return;
            juce::DynamicObject::Ptr r = new juce::DynamicObject(); r->setProperty ("error", e); r->setProperty ("url", name.isEmpty() ? juce::String() : "/crateclip/" + name + ".wav");
            r->setProperty ("analysis", an);
            safe->emitToViews ("crateClipAudio", juce::var (r.get()));
        }, SolutionAudioProcessor::ClipOpts { obj->getProperty ("beatPath").toString(), (bool) obj->getProperty ("stemsViz"), (double) obj->getProperty ("cutBeats") });
        if (err.isNotEmpty()) { juce::DynamicObject::Ptr r = new juce::DynamicObject(); r->setProperty ("error", err); emitToViews ("crateClipAudio", juce::var (r.get())); }
    }
    else if (cmd == "clipData")
    {   // the finished video from the page, in base64 pieces: put together and saved to Documents/<vendor>/Crate Clips
        const auto id = obj->getProperty ("id").toString();
        const int part = (int) obj->getProperty ("part"), parts = (int) obj->getProperty ("parts");
        if (part == 0 || id != clipId) { clipId = id; clipBytes.reset(); clipParts = 0; }
        juce::MemoryOutputStream mo (clipBytes, true);
        if (! juce::Base64::convertFromBase64 (mo, obj->getProperty ("data").toString())) { clipId = {}; emitToViews ("crateError", juce::var ("Couldn't save the clip")); return; }
        mo.flush();
        if (++clipParts < parts) return;
        const auto want = obj->getProperty ("ext").toString();      // the clip, or the type beat factory's cover (png) and text (txt)
        const juce::String ext = want == "mp4" || want == "png" || want == "txt" ? want : juce::String ("webm");
        auto folder = juce::File::getSpecialLocation (juce::File::userDocumentsDirectory).getChildFile (SolutionVendor::name).getChildFile ("Crate Clips");
        folder.createDirectory();
        auto f = folder.getChildFile (juce::File::createLegalFileName (obj->getProperty ("name").toString().trim().isNotEmpty() ? obj->getProperty ("name").toString().trim() : juce::String ("Crate clip")) + "." + ext).getNonexistentSibling (false);
        const bool ok = f.replaceWithData (clipBytes.getData(), clipBytes.getSize());
        clipBytes.reset(); clipId = {};
        lastClipFile = ok ? f : juce::File();
        juce::DynamicObject::Ptr r = new juce::DynamicObject(); r->setProperty ("ok", ok); r->setProperty ("file", f.getFileName()); r->setProperty ("folder", folder.getFullPathName());
        emitToViews ("crateClipSaved", juce::var (r.get()));
    }
    else if (cmd == "exportPack" || cmd == "syncPack")
    {
        juce::Component::SafePointer<SolutionAudioProcessorEditor> safe (this);
        const bool sync = cmd == "syncPack";
        const auto err = audioProcessor.crateExportPack ([safe, sync] (juce::String e, juce::File folder)
        {
            if (safe == nullptr) return;
            safe->lastPackFolder = folder;
            safe->emitToViews ("crateError", juce::var (e.isEmpty() ? "OK:" + juce::String (sync ? "Sync pitch pack" : "Pack") + " ready: " + folder.getFileName() + (sync ? " (Documents / Sync Pitch Packs)" : " (Documents / Crate Packs) - 📦 again opens it")
                                                                    : "Pack made with problems: " + e));
        }, sync);
        if (err.isNotEmpty()) emitToViews ("crateError", juce::var (err));
        else emitToViews ("crateError", juce::var (sync ? "OK:Making the sync pitch pack: beat, stems, 30 / 60 s edits, sync sheet, cue points..." : "OK:Making the pack: beat, stems, vocal, rough mix..."));
    }
    else if (cmd == "openPack") { if (lastPackFolder.isDirectory()) lastPackFolder.revealToUser(); }
    // CLEAN (AI) stems: the cache, the one-click setup, the log
    else if (cmd == "stemCache") emitToViews ("crateStemCache", juce::var (audioProcessor.crateStemCacheInfo()));
    else if (cmd == "stemCacheClear")
    {
        const int n = audioProcessor.crateStemCacheClear();
        emitToViews ("crateError", juce::var ("OK:Stem cache cleared (" + juce::String (n) + " split" + (n == 1 ? "" : "s") + ") - beats split again the next time they play"));
        emitToViews ("crateStemCache", juce::var (audioProcessor.crateStemCacheInfo()));
    }
    else if (cmd == "aiSetup")
    {
        const auto f = SolutionAudioProcessor::crateAiSetupFile();
        if (f.existsAsFile()) { f.startAsProcess(); emitToViews ("crateError", juce::var ("OK:AI stems setup opened in its own window (about 3 GB, one time). CLEAN turns on by itself when it finishes.")); }
        else emitToViews ("crateError", juce::var ("The AI stems setup isn't installed - run the Solution installer again and tick \"AI stems (CLEAN)\""));
    }
    else if (cmd == "aiLog")
    {
        const auto f = SolutionDSP::Crate::AIStems::logFile();
        if (f.existsAsFile()) f.revealToUser(); else { f.getParentDirectory().createDirectory(); f.getParentDirectory().revealToUser(); }
    }
    else if (cmd == "openClips") { if (lastClipFile.existsAsFile()) lastClipFile.revealToUser(); else { auto d = juce::File::getSpecialLocation (juce::File::userDocumentsDirectory).getChildFile (SolutionVendor::name).getChildFile ("Crate Clips"); d.createDirectory(); d.revealToUser(); } }
    // ---- live tools (4 Dec 2026)
    else if (cmd == "loop")
    {
        const auto r = audioProcessor.crateLoopSet ((int) obj->getProperty ("mode"), obj->getProperty ("args"));
        if (r.isNotEmpty()) emitToViews ("crateError", juce::var (r));
    }
    else if (cmd == "sendToDaw")
    {
        juce::Component::SafePointer<SolutionAudioProcessorEditor> safe (this);
        const auto err = audioProcessor.crateSendToDaw ([safe] (juce::String e, juce::File f)
        {
            if (safe == nullptr) return;
            safe->emitToViews ("crateError", juce::var (e.isEmpty() ? "OK:Ready: " + f.getFileName() + " - drag ⇱ into your DAW at bar 1 (Documents / Sent from The Crate)" : e));
        });
        emitToViews ("crateError", juce::var (err.isNotEmpty() ? err : juce::String ("OK:Rendering the beat as you hear it for your DAW...")));
    }
    else if (cmd == "dragOut")
    {   // a real file drag out of the plug-in window into the DAW (the mouse button is still down)
        const auto f = audioProcessor.crateLastSent();
        if (! f.existsAsFile()) { emitToViews ("crateError", juce::var ("Send the beat first (Shift+D), then drag it")); return; }
        if (! juce::DragAndDropContainer::performExternalDragDropOfFiles ({ f.getFullPathName() }, false, this))
        { f.revealToUser(); emitToViews ("crateError", juce::var ("OK:This host didn't take the drag - the file is shown in its folder: drag it from there")); }
    }
    else if (cmd == "revealSent") { const auto f = audioProcessor.crateLastSent(); if (f.existsAsFile()) f.revealToUser(); else { auto d = SolutionAudioProcessor::crateSentFolder(); d.createDirectory(); d.revealToUser(); } }
    else if (cmd == "phone") emitToViews ("crateError", juce::var (audioProcessor.cratePhoneLink ((bool) obj->getProperty ("on"))));
    else if (cmd == "flip")
    {
        juce::Component::SafePointer<SolutionAudioProcessorEditor> safe (this);
        const auto err = audioProcessor.crateFlip ((int) obj->getProperty ("kind"), [safe] (juce::String e, juce::File f)
        {
            if (safe == nullptr) return;
            safe->emitToViews ("crateError", juce::var (e.isEmpty() ? "OK:Flip ready: " + f.getFileNameWithoutExtension() + " - it's in your crate (tag #flip, folder Crate Flips)" : e));
            if (e.isEmpty()) safe->sendCrateList();
        });
        if (err.isNotEmpty()) emitToViews ("crateError", juce::var (err)); else emitToViews ("crateError", juce::var ("OK:Making the flip..."));
    }
    else if (cmd == "tagMute")
    {
        const auto r = audioProcessor.crateTagMute (obj->getProperty ("what").toString(), data);
        if (r.isNotEmpty()) emitToViews ("crateError", juce::var (r));
    }
    else if (cmd == "swapSong")
    {
        juce::Component::SafePointer<SolutionAudioProcessorEditor> safe (this);
        auto go = [safe] (const juce::File& f)
        {
            if (safe == nullptr || ! f.existsAsFile()) return;
            const auto err = safe->audioProcessor.crateSwapFromSong (f, [safe] (juce::String r) { if (safe != nullptr) safe->emitToViews ("crateError", juce::var (r)); });
            safe->emitToViews ("crateError", juce::var (err.isNotEmpty() ? err : "OK:Splitting " + f.getFileName() + " - keeping its vocal..."));
        };
        if (path.isNotEmpty()) go (juce::File (path));
        else
        {
            crateChooser = std::make_unique<juce::FileChooser> ("Pick a full song: The Crate keeps its vocal and swaps the beat under it", juce::File::getSpecialLocation (juce::File::userMusicDirectory), "*.wav;*.aif;*.aiff;*.flac;*.mp3;*.ogg;*.m4a");
            crateChooser->launchAsync (juce::FileBrowserComponent::openMode | juce::FileBrowserComponent::canSelectFiles, [go] (const juce::FileChooser& fc) { go (fc.getResult()); });
        }
    }
        else if (cmd == "preview") audioProcessor.crateSetPreview ((bool) obj->getProperty ("on"));
    else if (cmd == "stars") lib->setStars (path, (int) obj->getProperty ("stars"));
    else if (cmd == "cue") lib->setCue (path, (int) obj->getProperty ("slot"), (float) (double) obj->getProperty ("sec"));
    else if (cmd == "tags") { lib->setTags (path, obj->getProperty ("tags").toString()); }
    else if (cmd == "notes") lib->setNotes (path, obj->getProperty ("notes").toString(), obj->getProperty ("producer").toString(), obj->getProperty ("lease").toString());
}

void SolutionAudioProcessorEditor::sendCrateList()
{
    auto* lib = audioProcessor.crateLibrary(); if (lib == nullptr) return;
    crateListSent = lib->changeCount();
    juce::Array<juce::var> items, folders;
    for (auto& f : lib->getFolders()) folders.add (f);
    auto r1 = [] (double v, double k) { return std::round (v * k) / k; };
    for (auto& e : lib->entries())
    {
        auto* o = new juce::DynamicObject();
        o->setProperty ("p", e.path); o->setProperty ("n", e.name); o->setProperty ("ok", e.analysed); o->setProperty ("bad", e.failed);
        o->setProperty ("bpm", r1 (e.a.bpm, 10)); o->setProperty ("k", e.a.key); o->setProperty ("kc", r1 (e.a.keyConfidence, 100));
        o->setProperty ("c", (int) std::round (e.a.tuningCents)); o->setProperty ("lufs", r1 (e.a.lufs, 10)); o->setProperty ("len", r1 (e.a.lengthSec, 10));
        o->setProperty ("st", e.stars); o->setProperty ("no", e.notes); o->setProperty ("pr", e.producer); o->setProperty ("le", e.lease); o->setProperty ("tg", e.tags);
        juce::Array<juce::var> ch, tb; for (auto v : e.a.chroma) ch.add (r1 (v, 1000)); for (auto v : e.a.timbre) tb.add (r1 (v, 1000));
        juce::Array<juce::var> th, cu; for (auto v : e.a.thumb) th.add (r1 (v, 100)); for (auto v : e.cues) cu.add (r1 (v, 100));
        o->setProperty ("ch", ch); o->setProperty ("tb", tb); o->setProperty ("th", th); o->setProperty ("cu", cu); o->setProperty ("db", r1 (e.a.downbeatSec, 1000));
        items.add (juce::var (o));
    }
    auto* root = new juce::DynamicObject();
    root->setProperty ("folders", folders); root->setProperty ("items", items);
    emitToViews ("crateList", juce::var (root));
}

void SolutionAudioProcessorEditor::sendClipSettings()
{
    auto v = juce::JSON::parse (SolutionAudioProcessor::crateClipSettingsFile());
    juce::DynamicObject::Ptr r = v.getDynamicObject() != nullptr ? v.getDynamicObject() : new juce::DynamicObject();
    const juce::File tag (r->getProperty ("tag").toString());
    r->setProperty ("tagName", tag.existsAsFile() ? tag.getFileName() : juce::String());
    emitToViews ("crateClipSettings", juce::var (r.get()));
}

void SolutionAudioProcessorEditor::sendCrateVocalList()
{
    auto* lib = audioProcessor.crateVocalLibrary(); if (lib == nullptr) return;
    crateVocalListSent = lib->changeCount();
    juce::Array<juce::var> items, folders;
    for (auto& f : lib->getFolders()) folders.add (f);
    auto r1 = [] (double v, double k) { return std::round (v * k) / k; };
    for (auto& e : lib->entries())
    {
        auto* o = new juce::DynamicObject();
        o->setProperty ("p", e.path); o->setProperty ("n", e.name); o->setProperty ("ok", e.analysed); o->setProperty ("bad", e.failed);
        o->setProperty ("f", juce::File (e.path).getParentDirectory().getFileName());
        o->setProperty ("bpm", r1 (e.a.bpm, 10)); o->setProperty ("k", e.a.key); o->setProperty ("len", r1 (e.a.lengthSec, 10)); o->setProperty ("lufs", r1 (e.a.lufs, 10));
        o->setProperty ("st", e.stars); o->setProperty ("no", e.notes); o->setProperty ("pl", e.plays); o->setProperty ("lp", (double) e.lastPlayedMs);
        o->setProperty ("m", (double) e.modMs);
        items.add (juce::var (o));
    }
    auto* root = new juce::DynamicObject();
    root->setProperty ("folders", folders); root->setProperty ("items", items);
    emitToViews ("crateVocalList", juce::var (root));
}

void SolutionAudioProcessorEditor::sendAssistantState()
{
    audioProcessor.assistantPoll();
    const auto& a = audioProcessor.assistant;
    auto profileVar = [] (const SolutionDSP::MixProfile& p)
    {
        juce::DynamicObject::Ptr o = new juce::DynamicObject();
        o->setProperty ("valid", p.valid);
        o->setProperty ("name", p.name);
        o->setProperty ("lufs", p.lufs);
        o->setProperty ("plr", p.plr());
        o->setProperty ("width", p.widthDb());
        o->setProperty ("seconds", p.seconds);
        return juce::var (o.get());
    };
    juce::DynamicObject::Ptr payload = new juce::DynamicObject();
    payload->setProperty ("listening", a.tap.isEnabled());
    payload->setProperty ("loading", a.loadingReference.load());
    payload->setProperty ("error", a.referenceError);
    payload->setProperty ("reference", profileVar (a.reference));
    payload->setProperty ("mix", profileVar (audioProcessor.assistantMixProfile()));
    juce::Array<juce::var> diff, freqs, suggestions, genres;
    for (int b = 0; b < SolutionDSP::MixProfile::numBands; ++b)
    {
        diff.add (std::round (a.comparison.diffDb[(size_t) b] * 10.0f) / 10.0f);
        freqs.add (SolutionDSP::MixProfile::bandCentre (b));
    }
    for (const auto& sgn : a.comparison.suggestions)
    {
        juce::DynamicObject::Ptr o = new juce::DynamicObject();
        o->setProperty ("text", sgn.text);
        o->setProperty ("canApply", sgn.paramId.isNotEmpty());
        suggestions.add (juce::var (o.get()));
    }
    for (const auto& g : SolutionDSP::genreTargetNames()) genres.add (g);
    payload->setProperty ("diff", diff);
    payload->setProperty ("freqs", freqs);
    payload->setProperty ("suggestions", suggestions);
    payload->setProperty ("genres", genres);
    emitToViews ("assistantState", juce::var (payload.get()));
}

void SolutionAudioProcessorEditor::sendCharacterState (const juce::String& message)
{
    juce::Array<juce::var> models;
    for (const auto& m : SolutionDSP::NeuralCharacter::listModels()) models.add (m);
    juce::DynamicObject::Ptr payload = new juce::DynamicObject();
    payload->setProperty ("models", models);
    payload->setProperty ("current", audioProcessor.getCharacterModelName());
    payload->setProperty ("folder", SolutionDSP::NeuralCharacter::getModelsFolder().getFullPathName());
    payload->setProperty ("message", message);
    const double trained = audioProcessor.character.getTrainedSampleRate(), host = audioProcessor.getSampleRate();
    payload->setProperty ("rateWarning", trained > 0.0 && host > 0.0 && std::abs (trained / host - 1.0) > 0.01
                                             ? "This model was trained at " + juce::String (trained / 1000.0, 1) + " kHz; your session runs at "
                                               + juce::String (host / 1000.0, 1) + " kHz, so its tone may differ slightly."
                                             : juce::String());
    emitToViews ("characterState", juce::var (payload.get()));
}

void SolutionAudioProcessorEditor::sendRemoteState (const juce::String& error)
{
    auto* r = audioProcessor.getRemote();
    juce::DynamicObject::Ptr payload = new juce::DynamicObject();
    const bool running = r != nullptr && r->isRunning();
    payload->setProperty ("running", running);
    payload->setProperty ("url", running ? r->getUrl() : juce::String());
    payload->setProperty ("code", running ? r->getPairingCode() : juce::String());
    payload->setProperty ("devices", running ? r->getConnectedDevices() : 0);
    payload->setProperty ("error", error);
    emitToViews ("remoteState", juce::var (payload.get()));
}

// ===================== The Bridge: hosted plugins =====================
namespace
{
    struct HostedWindow : juce::DocumentWindow
    {
        HostedWindow (juce::AudioProcessorEditor* ed, const juce::String& title, std::function<void()> onClose)
            : juce::DocumentWindow (title, juce::Colour (0xff0d1015), juce::DocumentWindow::closeButton), closed (std::move (onClose))
        {
            setUsingNativeTitleBar (true); setContentOwned (ed, true); setResizable (ed->isResizable(), false);
            centreWithSize (ed->getWidth(), ed->getHeight()); setVisible (true); setAlwaysOnTop (true);
        }
        void closeButtonPressed() override { if (closed) closed(); }
        std::function<void()> closed;
    };
}

void SolutionAudioProcessorEditor::handleBridge (const juce::var& d)
{
    const auto cmd = d.getProperty ("cmd", {}).toString();
    const int slot = (int) d.getProperty ("slot", -1);
    auto& br = audioProcessor.bridge;
    if (cmd == "candidates")
    {
        juce::Array<juce::var> list; for (auto& f : br.candidateFiles()) list.add (f);
        emitToViews ("bridgeCandidates", list); return;
    }
    if (cmd == "browse")
    {
        micFileChooser = std::make_unique<juce::FileChooser> ("Choose a plugin (VST3)", juce::File(), "*.vst3;*.component");
        micFileChooser->launchAsync (juce::FileBrowserComponent::openMode | juce::FileBrowserComponent::canSelectFiles | juce::FileBrowserComponent::canSelectDirectories,
            [this, slot] (const juce::FileChooser& fc) { const auto f = fc.getResult(); if (f != juce::File()) loadBridge (slot, f.getFullPathName()); });
        return;
    }
    if (cmd == "load") { loadBridge (slot, d.getProperty ("path", {}).toString()); return; }
    if (cmd == "unload") { hostedWindows[(size_t) juce::jlimit (0, 3, slot)].reset(); audioProcessor.bridgeUnload (slot); }
    else if (cmd == "move") { const int to = (int) d.getProperty ("to", -1); hostedWindows[(size_t) juce::jlimit (0, 3, slot)].reset(); hostedWindows[(size_t) juce::jlimit (0, 3, to)].reset(); audioProcessor.bridgeMove (slot, to); }
    else if (cmd == "bypass" && juce::isPositiveAndBelow (slot, 4)) br.slot (slot).bypass = (bool) d.getProperty ("on", false);
    else if (cmd == "mix" && juce::isPositiveAndBelow (slot, 4)) br.slot (slot).mix = (float) (double) d.getProperty ("value", 1.0);
    else if (cmd == "learn") { br.onLearned = [this] (int) { sendBridgeState(); }; br.armLearn ((int) d.getProperty ("knob", -1)); }
    else if (cmd == "clearKnob") br.clearKnob ((int) d.getProperty ("knob", -1));
    else if (cmd == "edit" && juce::isPositiveAndBelow (slot, 4))
    {
        auto& w = hostedWindows[(size_t) slot];
        if (w != nullptr) { w.reset(); }
        else if (auto* inst = br.instance (slot))
        {
            if (auto* ed = inst->createEditorIfNeeded())
                w = std::make_unique<HostedWindow> (ed, br.slot (slot).desc.name + " - The Bridge slot " + juce::String (slot + 1),
                                                    [this, slot] { juce::MessageManager::callAsync ([safe = juce::Component::SafePointer<SolutionAudioProcessorEditor> (this), slot] { if (safe) safe->hostedWindows[(size_t) slot].reset(); }); });
            else emitToViews ("bridgeNotice", juce::var ("That plugin has no window of its own - use the Bridge knobs to control it."));
        }
    }
    sendBridgeState();
}

void SolutionAudioProcessorEditor::loadBridge (int slot, const juce::String& path)
{
    hostedWindows[(size_t) juce::jlimit (0, 3, slot)].reset();
    juce::String err;
    if (! audioProcessor.bridgeLoad (slot, path, err)) emitToViews ("bridgeNotice", juce::var (err));
    sendBridgeState();
}

void SolutionAudioProcessorEditor::sendBridgeState()
{
    lastBridgeGen = audioProcessor.getBridgeGen();
    emitToViews ("bridgeState", audioProcessor.bridgeJson());
}

void SolutionAudioProcessorEditor::sendAiState()
{
    emitToViews ("cuesState", audioProcessor.cuesJson());
    emitToViews ("moodState", audioProcessor.moodJson());
    emitMeta ({});
}

void SolutionAudioProcessorEditor::emitMeta (const juce::String& message)
{
    juce::DynamicObject::Ptr o = new juce::DynamicObject();
    o->setProperty ("points", audioProcessor.trajectoryPoints());
    o->setProperty ("seconds", audioProcessor.trajectoryPoints() / SolutionCinema::Trajectory::rate);
    if (message.isNotEmpty()) o->setProperty ("message", message);
    emitToViews ("metaState", juce::var (o.get()));
}

void SolutionAudioProcessorEditor::sendHistory()
{
    lastHistoryGen = audioProcessor.getHistoryGen();
    emitToViews ("historyState", audioProcessor.historyJson());
}

// Every other instance's recent edits (the Rack tab of the History panel).
void SolutionAudioProcessorEditor::sendRackHistory()
{
    auto& bus = audioProcessor.getRackBus();
    juce::Array<juce::var> list;
    for (int i = 0; i < SolutionDSP::RackLinkBus::maxSlots; ++i)
    {
        const auto& slot = bus.slots[(size_t) i];
        if (! slot.active.load() || i == audioProcessor.getRackSlot() || slot.historyText.isEmpty()) continue;
        SolutionHistory::EditHistory h; h.fromString (slot.historyText);
        const auto who = juce::String (SolutionDSP::moduleDisplayName ((SolutionDSP::ModuleId) slot.moduleId.load()))
                         + (slot.trackName.isNotEmpty() ? " (" + slot.trackName + ")" : juce::String());
        for (auto& e : h.getEntries())
        {
            juce::DynamicObject::Ptr o = new juce::DynamicObject();
            o->setProperty ("slot", i); o->setProperty ("who", who); o->setProperty ("seq", e.seq); o->setProperty ("time", (double) e.timeMs);
            juce::StringArray names;
            for (auto& c : e.changes) if (auto* q = audioProcessor.apvts.getParameter (c.id)) names.add (q->getName (30) + " " + q->getText (c.from, 12) + " → " + q->getText (c.to, 12));
            o->setProperty ("label", e.label.isNotEmpty() ? e.label : names.joinIntoString (", "));
            o->setProperty ("detail", names.joinIntoString (", "));
            list.add (juce::var (o.get()));
        }
    }
    emitToViews ("rackHistoryState", list);
}

// Undo one edit in another instance: every module shares the same parameter layout, so its values convert here.
void SolutionAudioProcessorEditor::rackRevert (int slot, int seq)
{
    auto& bus = audioProcessor.getRackBus();
    if (! juce::isPositiveAndBelow (slot, SolutionDSP::RackLinkBus::maxSlots)) return;
    SolutionHistory::EditHistory h; h.fromString (bus.slots[(size_t) slot].historyText);
    for (auto& [id, norm] : h.revertOne (seq))
        if (auto* q = audioProcessor.apvts.getParameter (id))
            audioProcessor.requestParamOnSlot (slot, id, q->convertFrom0to1 (norm));
}

void SolutionAudioProcessorEditor::timerCallback()
{
    if (audioProcessor.getHistoryGen() != lastHistoryGen) sendHistory();
    if (audioProcessor.getModuleId() == SolutionDSP::ModuleId::Bridge && audioProcessor.getBridgeGen() != lastBridgeGen) sendBridgeState();
    if (audioProcessor.getModuleId() == SolutionDSP::ModuleId::Void && audioProcessor.getVoidGen() != lastVoidGen) { lastVoidGen = audioProcessor.getVoidGen(); emitToViews ("voidState", audioProcessor.voidJson()); }
    if (audioProcessor.getCurveGen() != lastCurveGen && ! audioProcessor.getResponseCurve().isVoid()) { lastCurveGen = audioProcessor.getCurveGen(); emitToViews ("responseCurve", audioProcessor.getResponseCurve()); }
    if (aiPanelOpen && frameCounter % 12 == 0) sendAiState();
    if (audioProcessor.getModuleId() == SolutionDSP::ModuleId::Mosaic && frameCounter % 20 == 0) emitToViews ("mosaicNodes", audioProcessor.mosaicNodesJson());
    if (audioProcessor.toneAnalysisRunning() && frameCounter % 6 == 0) emitToViews ("toneProgress", (double) audioProcessor.toneAnalysisProgress());
    if (auto res = audioProcessor.takeToneAnalysisResult(); ! res.isVoid()) emitToViews ("toneAnalysis", res);
    audioProcessor.pollAutoGainStage();          // sets the trims when the 3 s listen is done
    if (frameCounter % 120 == 60 && audioProcessor.getRemote() != nullptr && audioProcessor.getRemote()->isRunning())
        sendRemoteState();
    if (frameCounter % 30 == 15 && audioProcessor.xrLinkOn()) emitToViews ("xrState", audioProcessor.xrLinkState());   // headsets connected
    if (frameCounter % 30 == 5)
        if (auto* peer = getPeer())
        {   // headset play / stop's last resort (Space in the DAW, off by default) needs the DAW's window: remembered from ours
            if (auto* root = SolutionVoice::hostRootWindow (peer->getNativeHandle())) audioProcessor.xrNoteHostWindow (root);
        }

    if (frameCounter % 120 == 0)
        audioProcessor.character.housekeeping();   // free models the audio thread has swapped out

    if (frameCounter % 60 == 30)
    {
        const bool busy = audioProcessor.assistant.tap.isEnabled() || audioProcessor.assistant.loadingReference.load();
        if (busy || assistantWasBusy)
            sendAssistantState();
        assistantWasBusy = busy;
    }

    if (audioProcessor.pollRoomAnalysis())
        sendRoomResult();

    if (audioProcessor.consumeParamsChanged())
        sendParamState();
    if (frameCounter % 15 == 0) updateDiagLog();          // keep the event log even while the panel is closed
    if (frameCounter % 60 == 45)                          // Skin Studio: pick up skins sent from any phone, in every plugin
    {
        const auto meta = SolutionVendor::userFolder ("Skins").getChildFile ("custom_skins.json");
        const auto stamp = meta.getLastModificationTime().toMilliseconds();
        if (stamp != customSkinsStamp) { customSkinsStamp = stamp; emitToViews ("customSkins", juce::JSON::parse (meta)); }
        const auto maps = SolutionVendor::userFolder ("Skins").getChildFile ("plate_maps.json");
        const auto mstamp = maps.existsAsFile() ? maps.getLastModificationTime().toMilliseconds() : 0;
        if (mstamp != plateMapsStamp) { plateMapsStamp = mstamp; emitToViews ("plateMaps", mstamp ? juce::JSON::parse (maps) : juce::var (new juce::DynamicObject())); }
        if (audioProcessor.pendingSkin.isNotEmpty()) { emitToViews ("applySkin", juce::var (audioProcessor.pendingSkin)); audioProcessor.pendingSkin.clear(); }
    }
    if (systemMonitor != nullptr && frameCounter % 30 == 0) sendDiagnostics();
    if (++frameCounter % 6 == 0)      // 10 times a second (the 3D stage follows every track)
        sendRackState();
    // Nothing playing (the plugin is asleep) or the window hidden: 10 updates a second instead of 60.
    const bool quietUi = audioProcessor.sleeping.load (std::memory_order_relaxed) || ! isShowing();
    if (quietUi && frameCounter % 6 != 0) return;
    if (frameCounter % 2 == 0)        // real scopes at 30 fps
        sendScope();

    juce::DynamicObject::Ptr payload = new juce::DynamicObject();
    payload->setProperty ("module",        juce::String (SOLUTION_MODULE_NAME));
    payload->setProperty ("skinsEnabled",  skinsAvailable);
    payload->setProperty ("rmsL",          audioProcessor.rmsLeft.load (std::memory_order_relaxed));
    payload->setProperty ("rmsR",          audioProcessor.rmsRight.load (std::memory_order_relaxed));
    payload->setProperty ("phase",         audioProcessor.phaseCorrelation.load (std::memory_order_relaxed));
    payload->setProperty ("peak",          audioProcessor.peakDb.load (std::memory_order_relaxed));
    payload->setProperty ("lufs",          audioProcessor.loudness.momentary.load (std::memory_order_relaxed));
    payload->setProperty ("lufsShort",     audioProcessor.loudness.shortTerm.load (std::memory_order_relaxed));
    payload->setProperty ("lufsInt",       audioProcessor.loudness.integrated.load (std::memory_order_relaxed));
    payload->setProperty ("truePeak",      audioProcessor.loudness.truePeakDb.load (std::memory_order_relaxed));
    payload->setProperty ("limiterGr",     audioProcessor.limiterGainReductionDb.load (std::memory_order_relaxed));
    payload->setProperty ("rackLinks",     audioProcessor.getRackLinkCount());
    payload->setProperty ("capturing",     audioProcessor.isRoomCapturing());
    payload->setProperty ("captureProgress", audioProcessor.getRoomCaptureProgress());
    payload->setProperty ("analysing",     audioProcessor.isRoomAnalysing());
    payload->setProperty ("notchAuto",     audioProcessor.getAutoNotchDepth());
    payload->setProperty ("monitorMask",   audioProcessor.getMonitorMask());
    payload->setProperty ("diagClips",     (int) audioProcessor.diag.inputClips.load());
    payload->setProperty ("diagBad",       (int) audioProcessor.diag.badSamples.load());
    payload->setProperty ("diagPhase",     (int) audioProcessor.diag.phaseEvents.load());
    payload->setProperty ("diagOverloads", (int) audioProcessor.diag.overloads.load());
    payload->setProperty ("diagDc",        (int) audioProcessor.diag.dcEvents.load());
    payload->setProperty ("vanilla",       audioProcessor.vanillaLoaded.load());
    payload->setProperty ("learnedCc",     audioProcessor.getLastLearnedCc());
    payload->setProperty ("learnSeq",      audioProcessor.learnSeq.load());
    if (auto* off = audioProcessor.getOffload(); off != nullptr && audioProcessor.isOffloaded())
    {
        payload->setProperty ("offload", true);
        payload->setProperty ("offloadNode", off->getNodeInfo().getProperty ("name", "node"));
        payload->setProperty ("offloadLatencyMs", off->getLatency() * 1000.0 / std::max (1.0, audioProcessor.getSampleRate()));
        payload->setProperty ("offloadLate", off->getLateBlocks());
    }
    else payload->setProperty ("offload", false);
    if (audioProcessor.offloadNotice.isNotEmpty()) { emitToViews ("roomNotice", juce::var (audioProcessor.offloadNotice)); audioProcessor.offloadNotice.clear(); }
    {
        auto& ht = *audioProcessor.headTracker;
        payload->setProperty ("headOn", ht.enabled.load());
        payload->setProperty ("headFresh", ht.isFresh());
        payload->setProperty ("headYaw", ht.yaw());
        payload->setProperty ("headPitch", ht.pitch());
        payload->setProperty ("headSource", ht.source());
        payload->setProperty ("oscPort", ht.getOscPort());
    }
    payload->setProperty ("voice",         audioProcessor.voiceConfidence.load());
    payload->setProperty ("dialogueDuckDb", audioProcessor.dialogueDuckDb.load());
    payload->setProperty ("dialogueSources", audioProcessor.dialogueSources.load());
    payload->setProperty ("anchorDist", std::round (audioProcessor.anchorDistPct.load() * 10.0f) / 10.0f);
    payload->setProperty ("loftSmooth", std::round (audioProcessor.loftSmoothRed.load() * 100.0f) / 100.0f);
    if (audioProcessor.isPitWall()) payload->setProperty ("pit", audioProcessor.pitWallJson (frameCounter % 15 == 0));   // bars 4x a second
    if (audioProcessor.getModuleId() == SolutionDSP::ModuleId::Scope && frameCounter % 6 == 0) payload->setProperty ("pitScope", audioProcessor.pitScopeJson());
    payload->setProperty ("innerOn", audioProcessor.innerspaceCore.active());
    payload->setProperty ("anchorCrest", std::round (audioProcessor.anchorCrestLost.load() * 10.0f) / 10.0f);
    payload->setProperty ("anchorVerdict", audioProcessor.anchorVerdict.load());
    payload->setProperty ("aetherGrains", audioProcessor.aetherGrains.load());
    payload->setProperty ("aetherDuck", std::round (audioProcessor.aetherDuck.load() * 100.0f) / 100.0f);
    payload->setProperty ("bpm", audioProcessor.hostBpm.load());
    if (audioProcessor.getMainBusNumOutputChannels() > 2)
    {   // speaker map for the UI: name, angles and how much of this track each speaker is playing
        const auto set = audioProcessor.getChannelLayoutOfBus (false, 0);
        payload->setProperty ("outLayout", SolutionDSP::SpatialRenderer::layoutName (set));
        juce::Array<juce::var> spk;
        for (int c = 0; c < audioProcessor.spatial.numChannels(); ++c)
        {
            float az = 0, el = 0; audioProcessor.spatial.speakerAngles (c, az, el);
            spk.add (juce::Array<juce::var> { audioProcessor.spatialChannelLabel (c), std::round (az), std::round (el),
                                              std::round (audioProcessor.spatial.speakerLevel (c) * 100.0f) / 100.0f, audioProcessor.spatial.channelIsLfe (c) });
        }
        payload->setProperty ("speakers", spk); payload->setProperty ("ambisonic", audioProcessor.spatial.isAmbisonic());
        payload->setProperty ("spkSet", audioProcessor.spatialSetId()); payload->setProperty ("spkSetWant", audioProcessor.getUiProperty ("speakerSet"));
        if (audioProcessor.spatialSetId().isNotEmpty()) payload->setProperty ("outLayout", juce::String (SolutionDSP::findSpeakerSet (audioProcessor.spatialSetId())->name));
    }
    if (frameCounter % 6 == 0) payload->setProperty ("atmos", audioProcessor.atmosState());   // Send to Atmos card
    if ((audioProcessor.isPitWall() || audioProcessor.isCrate()) && frameCounter % 6 == 0) payload->setProperty ("ara", audioProcessor.araJson());   // ARA clips (The Pit Wall / The Crate)
    payload->setProperty ("outCh", audioProcessor.getMainBusNumOutputChannels());
    payload->setProperty ("hostTime", audioProcessor.hostTimeSec.load()); payload->setProperty ("hostPlaying", audioProcessor.hostPlaying.load());
    {   // The Matrix: live source values (for meters) and how much each of this track's controls is being moved
        juce::Array<juce::var> mv; auto& mb = audioProcessor.getRackBus().mod;
        for (int i = 0; i < SolutionDSP::Mod::NumSources; ++i) mv.add (std::round (mb.value[(size_t) i].load() * 100.0f) / 100.0f);
        payload->setProperty ("mod", mv); payload->setProperty ("modRoutes", mb.routeCount.load());
    }
    if (audioProcessor.isCrate())
    {
        payload->setProperty ("crate", audioProcessor.crateStatus());
        if (auto* lib = audioProcessor.crateLibrary()) if (lib->changeCount() != crateListSent) sendCrateList();
        if (auto* vl = audioProcessor.crateVocalLibraryIfOpen()) if (vl->changeCount() != crateVocalListSent) sendCrateVocalList();
    }
    payload->setProperty ("bunkerShelf", std::round (audioProcessor.bunkerShelfDb.load() * 10.0f) / 10.0f);
    {
        juce::Array<juce::var> st;
        for (auto& a : audioProcessor.stageAct) st.add (std::round (a.load (std::memory_order_relaxed) * 1000.0f) / 1000.0f);
        payload->setProperty ("stages", st);
        payload->setProperty ("stageSolo", audioProcessor.stageSolo.load());
    }
    payload->setProperty ("autoSafe", std::round (audioProcessor.autoSafeHolding.load() * 100.0f));
    payload->setProperty ("dialogueCarveHz", std::round (audioProcessor.dialogueCarveHz.load()));
    payload->setProperty ("latency",       audioProcessor.getLatencySamples());
    payload->setProperty ("dqsLevel",      audioProcessor.dqsLevel.load());
    payload->setProperty ("dqsSuiteLoad",  audioProcessor.dqsSuiteLoad.load());
    payload->setProperty ("dqsOwnLoad",    audioProcessor.dqsOwnLoad.load());
    payload->setProperty ("sleeping",      audioProcessor.sleeping.load());
    payload->setProperty ("sessionMonitors", audioProcessor.getSessionMonitorCount());
    payload->setProperty ("abMatch",       audioProcessor.abMatchDb.load());
    payload->setProperty ("smoothDb",      audioProcessor.smoothDb.load());
    payload->setProperty ("guardDb",       audioProcessor.guardDb.load());
    payload->setProperty ("streamGain",    audioProcessor.streamGainDb.load());
    payload->setProperty ("autoStage",     audioProcessor.getAutoGainStageState());
    {
        juce::Array<juce::var> services;
        const float lufsI = audioProcessor.loudness.integrated.load(), tp = audioProcessor.loudness.truePeakDb.load();
        for (const auto& svc : SolutionDSP::streamingServices())
        {
            juce::DynamicObject::Ptr o = new juce::DynamicObject();
            o->setProperty ("name", juce::String (svc.name));
            o->setProperty ("target", svc.targetLufs);
            o->setProperty ("gain", SolutionDSP::streamingGainDb (svc, lufsI, tp));
            services.add (juce::var (o.get()));
        }
        payload->setProperty ("streaming", services);
    }
    payload->setProperty ("cvLfo",         audioProcessor.getCvLfo());
    payload->setProperty ("envFollower",   audioProcessor.getEnvFollower());
    payload->setProperty ("learnedCc",     audioProcessor.getLastLearnedCc());
    payload->setProperty ("learnSeq",      audioProcessor.learnSeq.load());

    emitToViews ("telemetry", juce::var (payload.get()));
}


//==============================================================================
// Diagnostic Utility
juce::var SolutionAudioProcessorEditor::diagPluginList()
{
    return SolutionDiag::describeRackSlots (audioProcessor.getRackBus(), audioProcessor.getRackSlot(), audioProcessor.getSampleRate());
}

void SolutionAudioProcessorEditor::updateDiagLog()
{
    auto add = [this] (const juce::String& level, const juce::String& text)
    {
        juce::DynamicObject::Ptr e = new juce::DynamicObject();
        e->setProperty ("time", juce::Time::getCurrentTime().toString (false, true, true, true));
        e->setProperty ("level", level);
        e->setProperty ("text", text);
        diagLog.insert (0, juce::var (e.get()));
        if (diagLog.size() > 200) diagLog.removeLast();
    };
    auto& d = audioProcessor.diag;
    const auto clips = d.inputClips.load(), bad = d.badSamples.load(), phase = d.phaseEvents.load();
    const int panic = audioProcessor.panicCount.load();
    if (clips > lastClips) add ("warn", "Input clipping on this track (" + juce::String ((int) (clips - lastClips)) + " blocks at or over 0 dBFS)");
    if (bad > lastBad)     add ("error", "Broken samples (NaN/Inf) arrived on this track and were silenced");
    if (phase > lastPhase) add ("warn", "Phase cancellation on this track: left and right are fighting (correlation below -0.3)");
    const auto dcEv = d.dcEvents.load();
    if (dcEv > lastDc) add ("info", "DC offset arrived on this track's input - DC Guard removed it"
                                    + juce::String (audioProcessor.apvts.getRawParameterValue ("dc_guard")->load() > 0.5f ? "" : " (DC Guard is OFF!)"));
    lastDc = dcEv;
    if (panic > lastPanic) add ("info", "Panic reset: every tail, delay and filter on this track was flushed");
    lastClips = clips; lastBad = bad; lastPhase = phase; lastPanic = panic;

    auto& bus = audioProcessor.getRackBus();
    for (size_t i = 0; i < bus.slots.size() && i < lastSlotCounts.size(); ++i)
    {
        auto& sl = bus.slots[i]; auto& last = lastSlotCounts[i];
        if (! sl.active.load()) { last = {}; continue; }
        const auto ov = sl.overloads.load(), er = sl.errors.load();
        const auto who = juce::String (SolutionDSP::moduleDisplayName (static_cast<SolutionDSP::ModuleId> (sl.moduleId.load())))
                       + (sl.trackName.isNotEmpty() ? " (" + sl.trackName + ")" : juce::String());
        if (last.seen && ov > last.overloads)
            add ("error", who + ": " + juce::String ((int) (ov - last.overloads)) + " audio block(s) ran past real time - raise the buffer size or let DQS step down");
        if (last.seen && er > last.errors && (int) i != audioProcessor.getRackSlot())
            add ("warn", who + ": " + juce::String ((int) (er - last.errors)) + " new signal event(s) (clipping / phase / broken samples)");
        last = { ov, er, true };
    }
}

void SolutionAudioProcessorEditor::sendDiagnostics()
{
    if (systemMonitor == nullptr) return;
    const auto s = (*systemMonitor)->getSnapshot();
    juce::var payload = SolutionDiag::snapshotToVar (s);      // keeps the object alive
    auto* o = payload.getDynamicObject();
    o->setProperty ("plugins", diagPluginList());
    o->setProperty ("log", diagLog);
    o->setProperty ("host", SolutionVoice::hostIdentity().trim());
    o->setProperty ("sampleRate", audioProcessor.getSampleRate());
    o->setProperty ("blockSize", audioProcessor.getBlockSize());
    emitToViews ("diagData", payload);
}

void SolutionAudioProcessorEditor::exportDiagnostics (const juce::String& format)
{
    if (systemMonitor == nullptr) systemMonitor = std::make_unique<juce::SharedResourcePointer<SolutionDiag::SystemMonitor>>();
    const auto s = (*systemMonitor)->getSnapshot();
    const bool xml = format == "xml";
    const auto text = xml ? SolutionDiag::makeXmlReport (s, diagPluginList(), juce::var (diagLog))
                          : SolutionDiag::makeCsvReport (s, diagPluginList(), juce::var (diagLog));
    const auto dir = juce::File::getSpecialLocation (juce::File::userDocumentsDirectory).getChildFile ("The Solution").getChildFile ("Diagnostics");
    dir.createDirectory();
    const auto file = dir.getChildFile ("Solution-Diagnostics-" + juce::Time::getCurrentTime().formatted ("%Y%m%d-%H%M%S") + (xml ? ".xml" : ".csv"));
    const bool ok = file.replaceWithText (text);
    if (ok) file.revealToUser();
    emitToViews ("diagExported", ok ? juce::var (file.getFullPathName()) : juce::var ("Couldn't write to " + dir.getFullPathName()));
}


//==============================================================================
// Voice control
std::vector<SolutionVoice::ParamInfo> SolutionAudioProcessorEditor::voiceParamTable() const
{
    std::vector<SolutionVoice::ParamInfo> out;
    for (auto* p : audioProcessor.getParameters())
        if (auto* r = dynamic_cast<juce::RangedAudioParameter*> (p))
        {
            SolutionVoice::ParamInfo pi;
            pi.id = r->getParameterID(); pi.name = r->getName (64);
            pi.min = r->getNormalisableRange().start; pi.max = r->getNormalisableRange().end;
            pi.isBool = dynamic_cast<juce::AudioParameterBool*> (r) != nullptr;
            if (auto* ch = dynamic_cast<juce::AudioParameterChoice*> (r)) { pi.isChoice = true; pi.choices = ch->choices; }
            // shown as % in the UI though stored 0-1 (or 0-2)
            for (auto* id : { "stage_width", "global_mix", "stage_depth", "glue_amount", "room_match_mix", "ultra_wide", "smooth_amount", "phone_bass",
                              "char_amount", "room_correct_amount", "cv_mod_depth", "regen_throttle" })
                if (pi.id == id) pi.percentUnit = true;
            out.push_back (pi);
        }
    return out;
}

void SolutionAudioProcessorEditor::handleVoice (const juce::var& data)
{
    const auto cmd = data.getProperty ("cmd", {}).toString();
    if (cmd == "on")
    {
        if (voice == nullptr) voice = std::make_unique<juce::SharedResourcePointer<SolutionVoice::VoiceHub>>();
        auto& hub = **voice;
        hub.setParams (voiceParamTable());
        hub.setInput (audioProcessor.getUiProperty ("voiceMic"));
        hub.setWakeWordRequired (audioProcessor.getUiProperty ("voiceWake") != "0");
        SolutionVoice::VoiceHub::Client c;
        c.slot = audioProcessor.getRackSlot();
        c.execute = [this] (const SolutionVoice::Command& k) { return executeVoice (k); };
        c.notify = [this] (const juce::var& v) { emitToViews ("voiceHeard", v); };
        const auto why = hub.addClient (this, c);
        hub.noteActive (audioProcessor.getRackSlot());
        emitToViews ("voiceState", juce::var (why.isEmpty() ? juce::String ("listening") : why));
        if (why.isNotEmpty()) voice.reset();
    }
    else if (cmd == "off")
    {
        if (voice != nullptr) (*voice)->removeClient (this);
        voice.reset();
        emitToViews ("voiceState", juce::var ("off"));
    }
    else if (cmd == "wake")
    {
        const bool on = (bool) data.getProperty ("value", true);
        audioProcessor.setUiProperty ("voiceWake", on ? "1" : "0");
        if (voice != nullptr) (*voice)->setWakeWordRequired (on);
    }
    else if (cmd == "keys")
    {
        audioProcessor.setUiProperty (voiceKeysProp(), juce::JSON::toString (data.getProperty ("value", {}), true));
    }
    else if (cmd == "defaults")
    {
        const auto k = SolutionVoice::defaultTransportKeys (SolutionVoice::hostIdentity());
        juce::DynamicObject::Ptr o = new juce::DynamicObject();
        o->setProperty ("host", SolutionVoice::hostIdentity().trim());
        o->setProperty ("play", k.play); o->setProperty ("stop", k.stop); o->setProperty ("record", k.record); o->setProperty ("start", k.start); o->setProperty ("loop", k.loop);
        o->setProperty ("saved", juce::JSON::parse (audioProcessor.getUiProperty (voiceKeysProp())));
        o->setProperty ("wake", audioProcessor.getUiProperty ("voiceWake") != "0");
        emitToViews ("voiceDefaults", juce::var (o.get()));
    }
    else if (cmd == "inputs")
    {
        juce::Array<juce::var> list; for (auto& n : SolutionVoice::SpeechInput::listInputs()) list.add (n);
        juce::DynamicObject::Ptr o = new juce::DynamicObject();
        o->setProperty ("list", list); o->setProperty ("current", audioProcessor.getUiProperty ("voiceMic"));
        emitToViews ("voiceInputs", juce::var (o.get()));
    }
    else if (cmd == "input")
    {
        const auto name = data.getProperty ("name", {}).toString();
        audioProcessor.setUiProperty ("voiceMic", name);
        if (voice != nullptr) { const auto why = (*voice)->setInput (name); if (why.isNotEmpty()) emitToViews ("voiceState", juce::var (why)); }
    }
    else if (cmd == "try")       // typed test phrase from the Voice panel
    {
        if (voice != nullptr) (*voice)->simulate (data.getProperty ("text", {}).toString());
    }
}

juce::String SolutionAudioProcessorEditor::executeVoice (const SolutionVoice::Command& c)
{
    using K = SolutionVoice::Command;
    const int own = audioProcessor.getRackSlot();
    const bool forMe = c.slot < 0 || c.slot == own;
    auto uiAction = [this] (const juce::String& action, float value)
    {
        juce::DynamicObject::Ptr o = new juce::DynamicObject();
        o->setProperty ("action", action); o->setProperty ("value", value);
        emitToViews ("voiceUi", juce::var (o.get()));
        return juce::String();
    };
    switch (c.kind)
    {
        case K::SetParam:
        case K::NudgeParam:
        {
            auto* q = audioProcessor.apvts.getParameter (c.paramId);
            if (q == nullptr) return "unknown control";
            const auto range = q->getNormalisableRange();
            float v = c.value;
            if (c.kind == K::NudgeParam)
            {
                if (! forMe) return "say a value for other tracks, e.g. '... 80 percent'";
                v = range.convertFrom0to1 (q->getValue()) + c.value * (range.end - range.start);
            }
            else if (v < -0.5f && (dynamic_cast<juce::AudioParameterBool*> (q) != nullptr || dynamic_cast<juce::AudioParameterChoice*> (q) != nullptr))
            {
                if (! forMe) v = range.end;                                  // can't read another track's switch: "toggle" = on
                else if (auto* ch = dynamic_cast<juce::AudioParameterChoice*> (q)) v = (float) ((ch->getIndex() + 1) % ch->choices.size());
                else v = q->getValue() > 0.5f ? range.start : range.end;
            }
            v = juce::jlimit (range.start, range.end, v);
            if (forMe) audioProcessor.setParamReal (c.paramId, v);
            else if (! audioProcessor.requestParamOnSlot (c.slot, c.paramId, v)) return "that track didn't answer";
            return {};
        }
        case K::Transport:
        {
            const bool playing = audioProcessor.hostPlaying.load();
            if ((c.action == "play" && playing) || (c.action == "stop" && ! playing)) return {};   // already there
            const auto keys = SolutionVoice::defaultTransportKeys (SolutionVoice::hostIdentity());
            const auto saved = juce::JSON::parse (audioProcessor.getUiProperty (voiceKeysProp()));
            const auto custom = saved.getProperty (c.action, {}).toString();
            const auto key = custom.isNotEmpty() ? custom
                           : c.action == "play" ? keys.play : c.action == "stop" ? keys.stop : c.action == "record" ? keys.record : c.action == "start" ? keys.start : keys.loop;
            juce::String err;
            if (! SolutionVoice::pressHostShortcut (key, getPeer() != nullptr ? getPeer()->getNativeHandle() : nullptr, err)) return err;
            return {};
        }
        case K::Panic:
            if (c.everywhere) audioProcessor.panicResetEverywhere();
            else if (forMe) audioProcessor.panicReset();
            else audioProcessor.getRackBus().slots[(size_t) c.slot].panicRequest = true;
            return {};
        case K::Ui:
            if (c.action == "monitorsOff") { audioProcessor.turnOffMonitoringEverywhere(); return {}; }
            if (! forMe) return "open that plugin's window to do that";
            return uiAction (c.action, c.value);
        case K::Macro:
            if (! forMe) return "open that plugin's window to use its snapshots";
            return uiAction (c.action == "store" ? "macroStore" : "macroRecall", c.value);
        case K::None: break;
    }
    return "not a command I know";
}

// ===================== Time-savers (4 Dec 2026) =====================
void SolutionAudioProcessorEditor::handleTimeSavers (const juce::var& d)
{
    auto& p = audioProcessor;
    const auto cmd = d.getProperty ("cmd", {}).toString();
    auto notice = [this] (const juce::String& m) { emitToViews ("roomNotice", juce::var (m)); };
    if (cmd == "copy")
    {
        juce::SystemClipboard::copyTextToClipboard (p.tsCopyText());
        notice ("Settings copied - open another " + p.tsDisplayName() + " and press Paste settings (Ctrl+Shift+V)");
    }
    else if (cmd == "paste")
    {
        juce::String err; const int n = p.tsPasteText (juce::SystemClipboard::getTextFromClipboard(), err);
        notice (n > 0 ? "Pasted " + juce::String (n) + " settings (one undo step)" : err);
        sendParamState();
    }
    else if (cmd == "send")
    {
        juce::Array<int> slots; if (auto* a = d.getProperty ("slots", {}).getArray()) for (auto& x : *a) slots.add ((int) x);
        const int n = p.tsSendTo (slots);
        notice (n > 0 ? "Settings sent to " + juce::String (n) + " track" + (n == 1 ? "" : "s") + " (one undo step on each)" : "Pick at least one other " + p.tsDisplayName());
    }
    else if (cmd == "group") p.tsSetGroup ((int) d.getProperty ("g", 0));
    else if (cmd == "recStart") p.tsRecStart();
    else if (cmd == "recStop")
    {
        const int steps = p.tsRecSteps();
        const auto v = p.tsRecStop (d.getProperty ("name", {}).toString());
        notice (v.isObject() ? "Action saved: " + v.getProperty ("name", {}).toString() + " (" + juce::String (steps) + " moves)" : "Nothing was recorded - move some controls while recording");
    }
    else if (cmd == "play")
    {
        const auto f = actionFile (d.getProperty ("name", {}).toString());
        const auto v = juce::JSON::parse (f);
        if (! v.isObject()) notice ("That action is gone");
        else
        {
            const int n = p.tsPlayAction (v, (bool) d.getProperty ("relative", false), (bool) d.getProperty ("inTime", false));
            const bool inTime = (bool) d.getProperty ("inTime", false);
            notice (n > 0 ? "Replayed " + v.getProperty ("name", {}).toString() + " (" + juce::String (n) + (inTime ? juce::String (" moves, in time)") : juce::String (" controls, one undo step)"))
                          : juce::String ("None of those controls are in this plug-in"));
            sendParamState();
        }
    }
    else if (cmd == "deleteAction") actionFile (d.getProperty ("name", {}).toString()).deleteFile();
    else if (cmd == "notes") p.tsSetNotes (d.getProperty ("text", {}).toString());
    else if (cmd == "todo")
    {
        juce::StringArray items; if (auto* a = d.getProperty ("items", {}).getArray()) for (auto& x : *a) items.add (x.toString());
        p.tsSetTodo (items, true);
    }
    else if (cmd == "recall")
    {
        const auto f = p.tsExportRecall();
        if (f.existsAsFile()) { notice ("Recall sheet saved: " + f.getFullPathName()); f.revealToUser(); }
        else notice ("Couldn't write the recall sheet to " + SolutionAudioProcessor::tsRecallFolder().getFullPathName());
    }
    else if (cmd == "saveTemplate")
    {
        const auto f = p.tsSaveTemplate (d.getProperty ("name", {}).toString());
        notice (f.existsAsFile() ? "Session template saved: " + f.getFileNameWithoutExtension() : "Give the template a name first");
    }
    else if (cmd == "loadTemplate")
    {
        juce::StringArray missed; const int n = p.tsLoadTemplate (d.getProperty ("name", {}).toString(), missed);
        notice ("Template loaded on " + juce::String (n) + " plug-in" + (n == 1 ? "" : "s") + (missed.isEmpty() ? juce::String() : " - not open in this session: " + missed.joinIntoString (", ")));
        sendParamState();
    }
    else if (cmd == "deleteTemplate") SolutionAudioProcessor::tsTemplatesFolder().getChildFile (juce::File::createLegalFileName (d.getProperty ("name", {}).toString()) + ".json").deleteFile();
    else if (cmd == "smart") p.tsSmartStart ((double) d.getProperty ("seconds", 4.0));
    else if (cmd == "smartCancel") p.tsSmartCancel();
    else if (cmd == "smartAccept") { const int n = p.tsSmartAccept(); notice (n > 0 ? "Smart start applied (" + juce::String (n) + " settings, one undo step)" : "Nothing to apply"); sendParamState(); }
    else if (cmd == "sceneAdd") p.tsAddScene (d.getProperty ("name", {}).toString(), (int) d.getProperty ("start", 1), (int) d.getProperty ("end", 4));
    else if (cmd == "sceneRemove") p.tsRemoveScene ((int) d.getProperty ("i", -1));
    else if (cmd == "sceneUpdate") p.tsUpdateScene ((int) d.getProperty ("i", -1));
    else if (cmd == "scenesOn") p.tsSetScenesOn ((bool) d.getProperty ("on", false));
    else if (cmd == "glide") p.tsSetGlide ((double) d.getProperty ("beats", 2.0));
    else if (cmd == "tourDone") { setSuiteSetting ("tourDone", (bool) d.getProperty ("done", true)); return; }
    emitToViews ("tsState", p.tsStateJson());
}

//==============================================================================
// Updates, crash reports, licence - every one off until the person switches it on (docs/legal/PRIVACY_DRAFT.md)
juce::var SolutionAudioProcessorEditor::bizState (const juce::String& crashText)
{
    using namespace SolutionBiz;
    const auto st = Settings::load();
    auto* o = new juce::DynamicObject();
    o->setProperty ("version", productVersion()); o->setProperty ("built", licensingBuilt());
    o->setProperty ("updateCheck", st.updateCheck); o->setProperty ("updateUrl", st.updateUrl); o->setProperty ("lastCheck", (double) st.lastUpdateCheck);
    o->setProperty ("checking", updater.busy());
    auto* u = new juce::DynamicObject(); u->setProperty ("ok", lastUpdate.ok); u->setProperty ("newer", lastUpdate.newer); u->setProperty ("latest", lastUpdate.latest);
    u->setProperty ("url", lastUpdate.url); u->setProperty ("notes", lastUpdate.notes); u->setProperty ("error", lastUpdate.error); u->setProperty ("asked", updateAsked);
    o->setProperty ("update", juce::var (u));
    o->setProperty ("crashReports", st.crashReports); o->setProperty ("crashUrl", st.crashUrl);
    juce::Array<juce::var> list;
    for (auto& f : Crash::pending())
    {
        const auto v = juce::JSON::parse (f); auto* c = new juce::DynamicObject();
        c->setProperty ("file", f.getFileName()); c->setProperty ("kind", v.getProperty ("kind", {})); c->setProperty ("module", v.getProperty ("module", {}));
        c->setProperty ("time", v.getProperty ("time", {})); c->setProperty ("version", v.getProperty ("version", {})); list.add (juce::var (c));
    }
    o->setProperty ("crashes", list);
    if (crashText.isNotEmpty()) o->setProperty ("crashText", crashText);
    const bool enabled = licensingBuilt() && st.licensing;
    const auto ls = evaluate (enabled, st.licenceKey, publicKey, st.trialStart, st.lastSeen, juce::Time::currentTimeMillis());
    auto* l = new juce::DynamicObject(); l->setProperty ("enabled", enabled); l->setProperty ("mode", ls.modeName()); l->setProperty ("daysLeft", ls.daysLeft);
    l->setProperty ("licensee", ls.licensee); l->setProperty ("error", ls.keyError); l->setProperty ("hasKey", juce::String (publicKey).isNotEmpty());
    l->setProperty ("keySaved", st.licenceKey.isNotEmpty());
    o->setProperty ("licence", juce::var (l));
    return juce::var (o);
}

void SolutionAudioProcessorEditor::bizCheckUpdates (bool userAsked)
{
    auto st = SolutionBiz::Settings::load();
    if (! st.updateCheck) { emitToViews ("bizState", bizState()); emitToViews ("roomNotice", juce::var ("Switch on the update check first (it's off by default)")); return; }
    if (! SolutionBiz::urlOk (st.updateUrl)) { emitToViews ("roomNotice", juce::var ("Set the update address first (http / https)")); return; }
    juce::Component::SafePointer<SolutionAudioProcessorEditor> safe (this);
    updateAsked = userAsked;
    updater.check (st.updateUrl, SolutionBiz::productVersion(), st.skipVersion, [safe, userAsked] (SolutionBiz::UpdateInfo r)
    {
        auto s2 = SolutionBiz::Settings::load(); s2.lastUpdateCheck = juce::Time::currentTimeMillis(); s2.save();
        if (safe == nullptr) return;
        safe->lastUpdate = r;
        safe->emitToViews ("bizState", safe->bizState());
        if (r.ok && r.newer) safe->emitToViews ("updateNotice", safe->bizState().getProperty ("update", {}));    // a notice; nothing is downloaded
        else if (userAsked) safe->emitToViews ("roomNotice", juce::var (r.ok ? "You have the latest version (" + SolutionBiz::productVersion() + ")" : r.error));
    });
    emitToViews ("bizState", bizState());
}

void SolutionAudioProcessorEditor::handleBiz (const juce::var& d)
{
    using namespace SolutionBiz;
    const auto cmd = d.getProperty ("cmd", {}).toString();
    auto st = Settings::load();
    auto notice = [this] (const juce::String& m) { emitToViews ("roomNotice", juce::var (m)); };
    auto reportFile = [&d] { const auto n = juce::File::createLegalFileName (d.getProperty ("file", {}).toString());
                             return n.startsWith ("Crash report") && n.endsWith (".json") ? Crash::logsFolder().getChildFile (n) : juce::File(); };
    juce::String crashText;
    if (cmd == "set")
    {
        const auto key = d.getProperty ("key", {}).toString(); const auto v = d.getProperty ("value", {});
        if (key == "updateCheck") st.updateCheck = (bool) v;
        else if (key == "updateUrl") { const auto u = v.toString().trim(); if (u.isNotEmpty() && ! urlOk (u)) { notice ("That address isn't an http / https link"); emitToViews ("bizState", bizState()); return; } st.updateUrl = u; }
        else if (key == "crashReports") { st.crashReports = (bool) v; audioProcessor.bizCrashSet (st.crashReports); }
        else if (key == "crashUrl") { const auto u = v.toString().trim(); if (u.isNotEmpty() && ! urlOk (u)) { notice ("That address isn't an http / https link"); emitToViews ("bizState", bizState()); return; } st.crashUrl = u; }
        else if (key == "licensing" && licensingBuilt()) { st.licensing = (bool) v; if (st.licensing && st.trialStart == 0) st.trialStart = juce::Time::currentTimeMillis(); }
        st.save();
        if (key == "updateCheck" && st.updateCheck && urlOk (st.updateUrl)) bizCheckUpdates (false);
    }
    else if (cmd == "check") { bizCheckUpdates (true); return; }
    else if (cmd == "skip") { st.skipVersion = lastUpdate.latest; st.save(); lastUpdate.newer = false; notice ("Version " + lastUpdate.latest + " won't be shown again"); }
    else if (cmd == "openUpdate") { if (urlOk (lastUpdate.url)) juce::URL (lastUpdate.url).launchInDefaultBrowser(); }        // the browser opens the page; nothing is installed
    else if (cmd == "crashShow") { const auto f = reportFile(); crashText = f.existsAsFile() ? f.loadFileAsString() : juce::String ("(that report is gone)"); }
    else if (cmd == "crashDelete") { const auto f = reportFile(); if (f.existsAsFile()) f.deleteFile(); }
    else if (cmd == "openLogs") { Crash::logsFolder().createDirectory(); Crash::logsFolder().revealToUser(); }
    else if (cmd == "crashSend")
    {
        const auto f = reportFile();
        if (! f.existsAsFile()) { notice ("That report is gone"); }
        else if (! st.crashReports) notice ("Switch on crash reports first (they're off by default)");
        else if (! urlOk (st.crashUrl)) notice ("Set the crash report address first (http / https)");
        else
        {
            juce::Component::SafePointer<SolutionAudioProcessorEditor> safe (this);
            const auto url = st.crashUrl;
            juce::Thread::launch ([safe, f, url]
            {
                juce::String err; const bool ok = Crash::send (f, url, err);
                if (ok) { const auto sent = f.getParentDirectory().getChildFile ("Sent"); sent.createDirectory(); f.moveFileTo (sent.getChildFile (f.getFileName())); }
                juce::MessageManager::callAsync ([safe, ok, err] { if (safe == nullptr) return; safe->emitToViews ("roomNotice", juce::var (ok ? juce::String ("Crash report sent - thank you") : err)); safe->emitToViews ("bizState", safe->bizState()); });
            });
            notice ("Sending the crash report…");
        }
    }
    else if (cmd == "activate")
    {
        if (! licensingBuilt()) notice ("Licences aren't used in this build");
        else
        {
            const auto L = verifyKey (d.getProperty ("key", {}).toString(), publicKey, isoDay (juce::Time::getCurrentTime()));
            if (L.valid) { st.licenceKey = d.getProperty ("key", {}).toString().removeCharacters (" \t\r\n"); st.save(); notice ("Licensed to " + L.licensee + " - thank you"); }
            else notice (L.error);
        }
    }
    else if (cmd == "removeLicence") { st.licenceKey = {}; st.save(); notice ("Licence key removed from this computer"); }
    if (licensingBuilt() && st.licensing) { st = Settings::load(); st.lastSeen = std::max (st.lastSeen, juce::Time::currentTimeMillis()); st.save(); }
    emitToViews ("bizState", bizState (crashText));
}
