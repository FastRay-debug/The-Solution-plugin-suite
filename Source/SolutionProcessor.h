#pragma once

#include <juce_audio_processors/juce_audio_processors.h>

#ifndef SOLUTION_HEADLESS
 #define SOLUTION_HEADLESS 0
#endif
#if ! SOLUTION_HEADLESS
 #include "DiagBridge.h"
#endif
#include <juce_dsp/juce_dsp.h>
#include "ModuleEngines.h"
#include "Dialogue.h"
#include "HeadTracker.h"
#include "NetOffload.h"
#include "PresetManager.h"
#include "Metering.h"
#include "Dynamics.h"
#include "RoomCorrection.h"
#include "Spatial.h"
#include "MixAssistant.h"
#include "StemSplitter.h"
#include "NeuralCharacter.h"
#include "RemoteControl.h"
#include "XrLink.h"
#include "XrBoard.h"
#include "ProTricks.h"
#include "RoomLibrary.h"
#include "Unmask.h"
#include "AutoAlign.h"
#include "Distance.h"
#include "MotionPath.h"
#include "Dqs.h"
#include "EditHistory.h"
#include "ToneAnalyzer.h"
#include "CinemaTools.h"
#include "MetadataExport.h"
#include "AtmosExport.h"
#include "Business.h"
#include "BunkerCore.h"
#include "AnchorCore.h"
#include "AetherCore.h"
#include "MosaicCore.h"
#include "CrateLibrary.h"
#include "CrateRender.h"
#include "CrateDj.h"
#include "CrateAlign.h"
#include "CrateAIStems.h"
#include "CrateLive.h"
#include "CrateSession.h"
#include "QrCode.h"
#include "VoidCore.h"
#include "OrbitCore.h"
#include "LandCore.h"
#include "LoftCore.h"
#include "PitWallCore.h"
#include "InnerspaceCore.h"
#include "BridgeHost.h"
#include "FoleySynth.h"
#include "SpatialRenderer.h"
#include "TimeSavers.h"
#include "SolutionARA.h"
#include "ClipTools.h"
#include <thread>
#include <atomic>
#include <array>

class SolutionAudioProcessor final : public juce::AudioProcessor,
                                    #if JucePlugin_Enable_ARA
                                     public juce::AudioProcessorARAExtension,       // The Pit Wall / The Crate built with -DSOLUTION_ARA=ON
                                    #endif
                                     private juce::AudioProcessorValueTreeState::Listener,
                                     private juce::AsyncUpdater,
                                     private juce::Timer
{
public:
    // moduleOverride: run as a specific module (the DSP Node hosts every module in one app).
    explicit SolutionAudioProcessor (const juce::String& moduleOverride = {}, bool measurementCopy = false);
    const bool isMeasurementCopy;                                // private copy for the test-tone analyser: no rack slot, no timers
    ~SolutionAudioProcessor() override;

    void prepareToPlay (double sampleRate, int samplesPerBlock) override;
    void releaseResources() override;

    bool isBusesLayoutSupported (const BusesLayout& layouts) const override;
    void processBlock (juce::AudioBuffer<float>&, juce::MidiBuffer&) override;

    juce::AudioProcessorEditor* createEditor() override;
    bool hasEditor() const override { return ! SOLUTION_HEADLESS; }

    const juce::String getName() const override { return JucePlugin_Name; }
    bool acceptsMidi() const override { return true; }
    bool producesMidi() const override { return false; }
    bool isMidiEffect() const override { return false; }
    double getTailLengthSeconds() const override { return 0.05; }

    // Factory presets double as the DAW's program list
    int getNumPrograms() override { return std::max (1, presets.getNumFactoryPresets()); }
    int getCurrentProgram() override { return currentProgram; }
    void setCurrentProgram (int index) override;
    const juce::String getProgramName (int index) override { return presets.getFactoryPresetName (index); }
    void changeProgramName (int, const juce::String&) override {}

    void getStateInformation (juce::MemoryBlock& destData) override;
    void setStateInformation (const void* data, int sizeInBytes) override;

    // Room measurement (message thread). Output plays a sweep while the input (mic) is recorded.
    void triggerRoomSweep (float seconds = 2.0f);
    bool isRoomCapturing() const { return measurement.getState() == SolutionDSP::RoomMeasurement::State::running; }
    float getRoomCaptureProgress() const { return measurement.getProgress(); }
    float getAutoNotchDepth() const { return moduleEngine.getRoomMatcher().getAutoNotchDepth(); }
    // Call regularly from the message thread; returns true when a new analysis was applied.
    bool pollRoomAnalysis();
    const SolutionDSP::RoomAnalysis& getRoomAnalysis() const { return roomAnalysis; }
    bool isRoomAnalysing() const { return analysisBusy.load(); }

    // Mix Assistant (message thread, except the audio tap).
    struct Assistant
    {
        SolutionDSP::AudioTap tap;                                // audio thread -> analyser
        std::unique_ptr<SolutionDSP::MixAnalyser> live;
        SolutionDSP::MixProfile reference;
        SolutionDSP::MixComparison comparison;
        std::atomic<bool> loadingReference { false };
        juce::String referenceError;
    } assistant;
    void assistantStartListening();
    void assistantStopListening() { assistant.tap.setEnabled (false); }
    void assistantPoll();                                         // drain tap + refresh comparison
    void assistantLoadReference (const juce::File&);              // analysed on a background thread
    void assistantUseGenre (const juce::String& genre);
    bool assistantApply (int suggestionIndex);                    // -1 = apply all
    SolutionDSP::CurrentSettings currentSettingsForAssistant() const;
    SolutionDSP::MixProfile assistantMixProfile() const { return assistant.live != nullptr ? assistant.live->finish ("Your mix") : SolutionDSP::MixProfile {}; }

    // Neural Character (message thread). Empty name = no model. Returns an error message or empty.
    juce::String setCharacterModel (const juce::String& modelName);
    juce::String getCharacterModelName() const { return apvts.state.getProperty ("charModel").toString(); }
    SolutionDSP::NeuralCharacter character;

    // Phone / tablet remote (message thread). Off until started; never saved as "on".
    bool startRemote (const juce::String& bindAddress = {}, int preferredPort = 0);
    void stopRemote() { if (remote != nullptr) remote->stop(); }
    SolutionDSP::RemoteServer* getRemote() { return remote.get(); }
    std::function<void (std::function<void()>)> remoteExecutor;   // tests run commands inline
    juce::var getRemoteState() const;
    // ---- Headset over Wi-Fi (4 Dec 2026). Off by default, never saved as on. The headset's browser opens a page from the
    // remote server (LAN only, 128-bit token in the link, or /vr + an 8-character code): the session's Solution tracks in
    // 3D at their real positions with live levels; grab one to move it (its stage_azimuth / elevation / distance), and the
    // focused track's main controls. No audio over this link; play / stop only when HEADSET PLAY / STOP is on (below).
    static constexpr int xrPort = 47790;                        // tried first, so the headset's one-time browser setting keeps working
    juce::String xrLink (bool on, const juce::String& bindAddress = {});
    juce::String xrNewCode();
    bool xrLinkOn() const { return xrOn; }
    juce::var xrLinkState() const;
    juce::String xrScene();                                     // message thread: the scene the headset polls (also cached for the server)
    void xrMoveTrack (int slot, float x, float y, float z, bool released);   // message thread
    bool xrSetControl (int slot, const juce::String& id, float value);       // message thread
    bool xrAllowedOnSlot (int slot, const juce::String& id) const;           // any thread
    void xrPublish();                                           // message thread: this track's main controls into its rack slot
    void xrTick();
    void xrFlush();
    static juce::String xrFile (const juce::String& name);      // the page / script shipped in the plug-in
    // ---- Headset play / stop (5 Dec 2026, SolutionDSP::XrLink::plan / run). Off by default, never saved as on; only a headset
    // with the link's token can ask, rate-limited by the server. Order: ARA playback controller -> The Crate's own clock ->
    // (only if switched on, Windows) Space posted to the DAW's window. The page shows the play head read back, not a guess.
    juce::String xrTransportSet (bool on);                      // HEADSET PLAY / STOP (Ctrl+Alt+Shift+P)
    juce::String xrSpaceSet (bool on);                          // "Headset play / stop: press Space in the DAW"
    bool xrTransportOn() const { return xrTransportEnabled.load(); }
    bool xrSpaceOn() const { return xrSpaceEnabled; }
    juce::String xrTransport (const juce::String& cmd, int focusSlot = -1);   // message thread: from the headset
    juce::var xrTransportState();                               // message thread: { on, space, route, via, why, known, playing, bar, beat, ... }
    void xrNoteHostWindow (void* rootWindow) { xrHostWindow = rootWindow; }   // the editor: the DAW's main window (Windows)
    std::function<bool (void*, juce::String&)> xrPressSpace;     // presses Space in that window (tests swap in a fake)
   #if JUCE_WINDOWS
    bool xrSpaceSupported = true;
   #else
    bool xrSpaceSupported = false;                              // tests turn it on to drive the Space path on any system
   #endif
    // The Crate's own clock, driven by the headset (also what it reports back)
    bool crateOwnClockRunning() const;                          // loop / audition / DJ on, DAW stopped
    std::atomic<bool> crateClockHeld { false };                 // headset STOP on the own clock (audio thread reads)
    std::atomic<double> crateLocateReq { -1.0 }, crateOwnPpq { 0.0 };
    int crateDjHeldMask = 0;                                    // DJ decks the headset stopped (message thread)
    // ARA: the host's playback controller (requestStart / Stop / SetPlaybackPosition), if the host gave one
    bool araHasPlaybackController();
    bool araPlayback (int op, double seconds);                  // 0 start, 1 stop, 2 locate (song seconds)
    juce::String xrSelfTestFile;                                // SOLUTION_XR_SELFTEST_FILE (ARA host check only, loopback)

    // Pro Tricks
    void startAutoGainStage();                 // message thread: measure ~3 s of input
    bool pollAutoGainStage();                  // message thread: true when it just set the trims
    int getAutoGainStageState() const { return autoStageState.load(); }   // 0 idle, 1 listening
    std::atomic<float> abMatchDb { 0.0f }, smoothDb { 0.0f }, guardDb { 0.0f }, streamGainDb { 0.0f };

    // Monitoring tools (A/B, Delta, streaming preview, rooms, room correction, stem solo, cal tone).
    enum MonitorBits { monAB = 1, monDelta = 2, monStream = 4, monRoom = 8, monCorrection = 16, monStemSolo = 32, monCalTone = 64, monBinaural = 128 };
    static constexpr int monitorAutoBypassMask = 127;           // everything except binaural (may be intended)
    int getMonitorMask() const { return monitorMask.load(); }
    int getSessionMonitorCount() const;                          // other instances with monitoring tools on
    void turnOffMonitoring();                                    // message thread
    void turnOffMonitoringEverywhere();                          // every instance in the session
    void applyPendingChanges() { handleUpdateNowIfNeeded(); }
    // LAN / local DSP offload (message thread).
    bool connectOffload (const juce::String& host, int port, int latencyBudget, juce::String& error);
    void disconnectOffload();
    bool isOffloaded() const { return offloadActive.load(); }
    const SolutionNet::OffloadClient* getOffload() const { return offload.get(); }
    juce::String offloadNotice;
    // Safe / Vanilla Load (Ctrl+Shift while loading): the saved settings wait here until restored.
    std::atomic<bool> vanillaLoaded { false };
    bool restoreSkippedState()
    {
        if (skippedState.getSize() == 0) return false;
        restoringSkipped = true;
        setStateInformation (skippedState.getData(), (int) skippedState.getSize());
        restoringSkipped = false;
        skippedState.reset(); vanillaLoaded = false;
        return true;
    }  // run queued message-thread work now (tests, offline hosts)
    // Billet Audio Works hub - Emergency Panic Reset: flush every tail/delay/filter/limiter, then fade back in.
    void panicReset();                                           // message thread
    void panicResetEverywhere();                                 // every Solution instance in the session
    std::atomic<int> panicCount { 0 };
    std::atomic<int> panicFadeRemaining { 0 };
    void pollSessionRequests()                                   // requests from other instances (timer, message thread)
    {
        pollAlignRequests();
        if (rackSlot < 0) return;
        auto& me = rackLinkBus->slots[(size_t) rackSlot];
        if (me.monitorOffRequest.exchange (false))
            turnOffMonitoring();
        if (me.panicRequest.exchange (false))
            panicReset();
        const auto& params = getParameters();
        for (size_t i = 0; i < me.reqParam.size(); ++i)                    // moves from another track's stage
        {
            const int index = me.reqParam[i].load();
            if (index < 0) continue;
            const float value = me.reqValue[i].load();
            me.reqParam[i].store (-1);
            if (auto* ranged = dynamic_cast<juce::RangedAudioParameter*> (params[index]))
                setParamReal (ranged->getParameterID(), value);
        }
        if (me.tsSettingsInbox.isNotEmpty())                             // "send settings to other tracks"
        {
            const auto v = juce::JSON::parse (me.tsSettingsInbox); const auto from = me.tsSettingsFrom;
            me.tsSettingsInbox = {}; me.tsSettingsFrom = {};
            tsApplySettings (v.getProperty ("values", {}), "Settings from " + (from.isNotEmpty() ? from : juce::String ("another track")));
        }
        if (! me.tsRelInbox.empty())                                     // linked group: the same move, by the same amount
        {
            auto moves = std::move (me.tsRelInbox); me.tsRelInbox.clear();
            for (auto& [id, delta] : moves)
                if (auto* q = apvts.getParameter (id))
                {
                    const float v = juce::jlimit (0.0f, 1.0f, q->getValue() + delta);
                    q->beginChangeGesture(); q->setValueNotifyingHost (v); q->endChangeGesture();
                }
        }
    }

    // 3D stage (message thread).
    void setMotionPath (const std::vector<SolutionDSP::MotionPoint>& points, bool saveToState = true);
    std::vector<SolutionDSP::MotionPoint> getMotionPath() const;
    void setParamReal (const juce::String& id, float value);                    // with a host gesture
    bool requestParamOnSlot (int slot, const juce::String& id, float value);    // own slot or another instance's
    std::atomic<float> animAz { 0.0f }, animEl { 0.0f }, animDist { 2.0f };     // where the sound is right now
    SolutionDSP::AudioTap scopeTap;                                            // real-audio scopes in the UI
    std::atomic<int> dqsLevel { 0 };                                           // 0 = 4x, 1 = 2x, 2 = 1x oversampling
    std::atomic<float> dqsSuiteLoad { 0.0f }, dqsOwnLoad { 0.0f };
    std::atomic<float> voiceConfidence { 0.0f }, dialogueDuckDb { 0.0f };    // dialogue source / music ducking readouts
    std::atomic<int>   dialogueSources { 0 };
    std::atomic<bool>  hostPlaying { false }, hostRecording { false };

    // Diagnostics: real events counted on the audio thread (the utility turns them into a log).
    struct DiagCounters
    {
        std::atomic<uint32_t> overloads { 0 };    // blocks that took longer than real time allows
        std::atomic<uint32_t> inputClips { 0 };   // blocks whose input hit 0 dBFS or above
        std::atomic<uint32_t> badSamples { 0 };   // blocks containing NaN/Inf (silenced to protect speakers)
        std::atomic<uint32_t> phaseEvents { 0 };  // half-second stretches of strong phase cancellation
        std::atomic<uint32_t> dcEvents { 0 };     // times a DC offset showed up on the input (DC Guard removed it)
        std::atomic<float>    lastBlockLoad { 0.0f };
    } diag;
    float phaseBadSeconds = 0.0f;
    SolutionDSP::InfraLift infraLift;
    SolutionDSP::DcGuard dcGuardIn, dcGuardOut;
    juce::SharedResourcePointer<SolutionDSP::HeadTracker> headTracker;      // binaural follows your head
    SolutionDSP::VoiceDetector voiceDetector;
    SolutionDSP::DialogueDucker dialogueDucker;
    SolutionDSP::TransientShaper transientShaper;
    bool inputDcFlag = false;       // The Bunker: infrasonic lift, just before the limiter
   #if ! SOLUTION_HEADLESS
    juce::SharedResourcePointer<SolutionDiag::DiagBridge> diagBridge;   // feeds the standalone Solution Utility
   #endif

    // Auto-Align (message thread): measure against the group's reference and fix timing/polarity.
    juce::String alignNow();
    void pollAlignRequests();                  // applies a request from another instance (timer)

    // Stem Focus adds latency only while it's on; the host is told on the message thread.
    void updateLatencyNow();
    int getBaseLatency() const { return moduleEngine.getLatencySamples() + anchorLatency() + mosaicLatency() + crateLatency() + bridgeLatencyNow + ceilingLimiter.getLatency(); }
    int bridgeLatency() const { return moduleId == SolutionDSP::ModuleId::Bridge ? const_cast<SolutionBridge::Host&> (bridge).totalLatency() : 0; }
    // The Bridge (message thread)
    SolutionBridge::Host bridge;
    bool bridgeLoad (int slot, const juce::String& file, juce::String& error);
    void bridgeUnload (int slot);
    void bridgeMove (int from, int to);
    void bridgeChainChanged();
    juce::var bridgeJson();
    int getBridgeGen() const { return bridgeGen; }
    int anchorLatency() const { return moduleId == SolutionDSP::ModuleId::Anchor ? anchorCore.getLatency() : 0; }
    SolutionDSP::ModuleId getModuleId() const { return moduleId; }
    // ---- The Crate: beat swapper (message thread API)
    bool isCrate() const { return moduleId == SolutionDSP::ModuleId::Crate; }
    SolutionDSP::Crate::Library* crateLibrary() { return crateLib.get(); }
    SolutionDSP::Crate::CrateCore::Params crateOfflineParams();
    // Promo clips: renders the song window as The Crate plays it (+ your tag) to a temp WAV the page fetches as /crateclip/<name>.wav
    // beatPath: another beat from the library (beat battle clips; empty = the one playing). The analysis (ClipTools.h) comes back
    // with the sound: level per frame, hit points, drops, the cut list every cutBeats beats, and - with stemsViz and the beat split -
    // each stem's level per frame (the stems drive the visuals).
    struct ClipOpts { juce::String beatPath; bool stemsViz = false; double cutBeats = 0.0; };
    juce::String crateRenderClip (double startPpq, double seconds, bool withVocal, float tagGain, double bpmWanted, std::function<void (juce::String, juce::String, juce::var)> done,
                                  ClipOpts opts);   // bpmWanted 0 = the song's tempo
    juce::String crateExportPack (std::function<void (juce::String, juce::File)> done, bool syncPitch);   // syncPitch: + sync sheet, 30 / 60 s edits, cue points
    // Export pack: Documents/<vendor>/Crate Packs/<song - beat>: the beat, its 4 stems, the vocal, a rough mix and a Read me
    juce::String crateExportPack (std::function<void (juce::String, juce::File)> done);
    static juce::File crateClipFolder();
    static juce::File crateClipSettingsFile();
    std::atomic<bool> crateClipBusy { false };
    // Vocal library: folders of vocal takes, organised like the beat crate (its own index: Crate/vocals_index.json)
    SolutionDSP::Crate::Library* crateVocalLibraryIfOpen() { return crateVocLib.get(); }
    SolutionDSP::Crate::Library* crateVocalLibrary()
    {
        if (crateVocLib == nullptr) crateVocLib = std::make_unique<SolutionDSP::Crate::Library> (SolutionVendor::userFolder ("Crate").getChildFile ("vocals_index.json"));
        return crateVocLib.get();
    }
    // Loads a beat in the background and plays it (on the next bar unless `immediate`). Calls back with "" or an error.
    void cratePlay (const juce::String& path, bool immediate, std::function<void (juce::String)> done = {});
    void crateStop();
    void crateSetPreview (bool on) { cratePreview.store (on); if (on) { cratePreviewPpq = 0.0; crateClockHeld.store (false); } }
    // Song structure (learned from the vocal while the DAW plays): line the beat's hook up with yours, or arrange the beat to the song.
    juce::String crateAlignHook();
    juce::String crateArrange();
    void crateClearArrange();
    void crateForgetSong();
    // Auto-align: line the beat's grid up with where your vocals really sit (and its hook with yours when known).
    juce::String crateAutoAlignNow();
    void crateSetAutoAlign (bool on) { apvts.state.setProperty ("crateAutoAlign", on, nullptr); if (on) crateAutoAlignNow(); }
    bool crateAutoAlignOn() const { return (bool) apvts.state.getProperty ("crateAutoAlign", false); }
    // Teach The Crate your song without playing it: a vocal file (Browse) or vocal samples dropped on the Crate screen.
    // placeAt: "auto" (the file's BWF time stamp, else match it against the vocal the next time the DAW plays),
    // "playhead" (it starts where the DAW's playhead is now), "match" (always match against the live vocal).
    juce::String crateLoadVocalFile (const juce::File& f, const juce::String& placeAt, int play = -1);   // play: -1 auto, 0 learn only, 1 play it
    // A loaded vocal (stem / bounce) that The Crate plays itself, locked to the song: for the Standalone app, or a session
    // without the vocal in it. Saved with the session (the file path, where it starts, on/off).
    struct VocalTake { juce::AudioBuffer<float> audio; double sampleRate = 44100.0; juce::String name, path; std::vector<float> peaks; };
    // Slide the loaded vocal: its start, in quarter notes from the top of the song (the UI snaps it to the chosen nudge size)
    void crateTakeSetPpq (double ppq);
    juce::var crateTakePeaks() const;
    void crateTakeSetOn (bool on) { crateTakeOn.store (on); apvts.state.setProperty ("crateVocalOn", on, nullptr); }
    void crateTakeToPlayhead();
    void crateTakeUnload();
    juce::String crateLoadVocalData (std::vector<float>&& mono, double fs, double bwfSec, const juce::String& name, const juce::String& placeAt);
    // Capture: record the vocal take while the song plays once (for the Versions Pack). Versions: render it over beats.
    void crateArmCapture (bool on);
    juce::String crateVersionsPack (const juce::StringArray& paths, const juce::String& songName);
    juce::File crateVersionsFolder() const { return crateLastVersions; }
    // from the Crate screen: what's next up (the phone's "next" plays it)
    void crateSetNextUp (const juce::String& path) { crateNextUp = path; }
    void crateRemoteCommand (const juce::String& cmd, const juce::var& args);
    // DJ mode (two decks, mixer, FX, sampler, REC). Commands from the Crate screen; status for its meters.
    void crateDjCommand (const juce::var& d);
    juce::var crateDjStatus() const;
    bool crateDjMode() const { return crateDjOn.load(); }
    juce::var crateStatus() const;
    // ---- The Crate live tools (4 Dec 2026). All off until you use them; nothing here is a parameter.
    // Song loops on The Crate's own clock: hook check (the song's hook), A/B lock (a bar range every beat plays from),
    // practice (a section with count-in, slow-down and a take counter). mode: 0 off, 1 hook, 2 lock, 3 practice.
    enum { crateLoopOff = 0, crateLoopHook = 1, crateLoopLock = 2, crateLoopPractice = 3 };
    juce::String crateLoopSet (int mode, const juce::var& args);
    int crateLoopModeNow() const { return crateLoopMode.load(); }
    // Send to DAW: the beat as you hear it, bar 1 on, to Documents/<vendor>/Sent from The Crate (drag it into the DAW)
    juce::String crateSendToDaw (std::function<void (juce::String, juce::File)> done);
    juce::File crateLastSent() const { return crateSentFile; }
    static juce::File crateSentFolder();
    // Phone preview link (LAN only, off by default): a page on the remote server that plays the current beat
    juce::String cratePhoneLink (bool on);
    juce::var cratePhoneState() const;
    bool cratePreviewAudio (juce::MemoryBlock& out) const;
    juce::var cratePreviewInfo() const;
    // Flip: a flipped copy of the playing beat as a new file in the crate (Crate Flips folder), tagged "flip"
    juce::String crateFlip (int kind, std::function<void (juce::String, juce::File)> done);
    // Producer-tag mute: on / off, find, mark / unmark at the playing spot (or args.sec / args.len), clear
    juce::String crateTagMute (const juce::String& what, const juce::var& args);
    bool crateTagMuteOn() const { return crateTagMuteFlag.load(); }
    // Beat swap from a full song: split it, keep its vocal (fitted to the session tempo), play it as your vocal
    juce::String crateSwapFromSong (const juce::File& f, std::function<void (juce::String)> done);
    // DJ decks: stems per deck (mute / solo / level), using the stems engine + cache
    juce::String crateDjStems (int deck, const juce::var& args);
    int crateLatency() const { return crateVocalLatOn ? crateCore.vocalShiftLatency() : 0; }
    // ---- The Crate session tools (4 Dec 2026, part 2). All off until you use them; nothing here is a parameter.
    // DJ automix: the decks mix a queue by themselves (phrase-aligned, beatmatched, EQ / crossfader moves); stop any time.
    juce::String crateAutomix (const juce::var& args);          // { on, queue: [paths], bars, playBars }
    juce::var crateAutomixState() const;
    // DJ controller: MIDI mappings (generic presets, MIDI learn), saved / loaded as files in Crate/Controllers
    juce::String crateDjMidi (const juce::var& args);           // { what: on / off / preset / learn / unbind / clear / save / load }
    juce::var crateDjMidiState() const;
    static juce::File crateControllerFolder();
    // Library import: M3U / M3U8, PLS, a folder tree, CSV, DJ-app XML / NML / plist, binary .crate files
    juce::String crateImport (const juce::File& f);
    // Hum / beatbox search: records a few seconds of the input, then ranks the crate by rhythm and melody
    juce::String crateHum (const juce::var& args);              // { what: record (sec) / cancel }
    juce::var crateHumState() const;
    // Never miss a take: the last N minutes of the vocal input, always; save the last take (or the last N seconds) as a WAV
    juce::String crateRescue (const juce::var& args);           // { what: set (minutes, 0 = off) / save (sec, 0 = the last take) / reveal }
    juce::var crateRescueState() const;
    static juce::File crateRescueFolder();
    juce::File crateRescueLast() const { return crateRescueFile; }
    // Blind beat battle: 2-8 beats in a hidden order under the song, vote per round, scoreboard saved
    juce::String crateBattleCmd (const juce::var& args);        // { what: start (paths, rounds, bars) / play (letter) / vote (letter) / stop }
    juce::var crateBattleState() const;
    static juce::File crateBattleFolder();
    bool crateBattleHiding() const { return crateBattle.active(); }
    juce::String crateShownName (const juce::String& path, const juce::String& name) const { return crateBattle.active() ? crateBattle.hiddenName (path) : name; }   // a battle hides every name
    // Artist cue mix: beat / vocal / click / reverb for the artist's headphones: the "Artist cue" output (if the host
    // gives the plug-in its second output) or a phone / LAN monitor through the remote server
    juce::String crateCue (const juce::var& args);              // { on, beat, vocal, click, reverb (dB / 0-1), phone (bool) }
    juce::var crateCueState() const;
    bool crateCuePcm (juce::int64 from, juce::MemoryBlock& out, juce::int64& next, int& rate) const;
    bool crateCueAuxOn() const;
    // Lyrics: a pad per beat and one for the song, saved with the session (and the beat's in the library index)
    juce::String crateLyricsSet (const juce::String& key, const juce::String& text);   // key "song" or a beat path
    juce::var crateLyricsState (const juce::String& key) const;

    bool mosaicActive() const { return moduleId == SolutionDSP::ModuleId::Mosaic && apvts.getRawParameterValue ("mosaic_on")->load() > 0.5f; }
    int mosaicLatency() const { return mosaicLatencyOn ? SolutionDSP::MosaicCore::latency() : 0; }
    // Mosaic: capture what's playing into a corner of the pad / read the corners back (message thread)
    void captureMosaicNode (int i) { mosaicCore.setNode (i, mosaicCore.liveFingerprint()); saveMosaicNodes(); }
    void resetMosaicNode (int i) { mosaicCore.setNode (i, SolutionDSP::MosaicCore::preset (i)); saveMosaicNodes(); }
    juce::var mosaicNodesJson() const;
    float pv (const char* id) const;                           // a control's value including The Matrix's modulation
    void setMatrixRoutes (const juce::var& routes);            // message thread
    juce::var matrixRoutesJson() const;
    void publishMatrixRoutes();
    float modOffsetFor (const juce::String& id) const { auto* raw = apvts.getRawParameterValue (id); auto it = modIndexOf.find (raw); return it == modIndexOf.end() ? 0.0f : modOffset[(size_t) it->second]; }
    // The Void (message thread)
    SolutionDSP::VoidRoom currentVoidRoom() const;
    void updateVoidRoom();                                     // rebuild taps/tail when the room or a position changed
    void setVoidShape (const juce::String& s);
    juce::var voidJson() const;
    int getVoidGen() const { return voidGen; }
    void saveMosaicNodes();
    void loadMosaicNodes();

    // Which mic did the measuring (message thread). Changing it refits the correction instantly.
    const SolutionDSP::MicProfile& getMicProfile() const { return micProfile; }
    void setMicProfile (const juce::String& builtInId);
    bool loadMicCalibration (const juce::File& file);      // REW/miniDSP style .cal/.txt
    int getRackLinkCount() const { return rackLinkBus->activeInstances.load (std::memory_order_relaxed); }
    int getRackSlot() const { return rackSlot; }
    SolutionDSP::RackLinkBus& getRackBus() { return *rackLinkBus; }
    void updateTrackProperties (const TrackProperties& properties) override;
    float getCvLfo() const { return rackLinkBus->cvLfoValue.load (std::memory_order_relaxed); }
    float getEnvFollower() const { return rackLinkBus->envFollower.load (std::memory_order_relaxed); }

    void armMidiLearn (const juce::String& paramId);
    int getLastLearnedCc() const { return lastLearnedCc.load (std::memory_order_relaxed); }
    // MIDI mappings (CC -> parameter), saved with the session. Message thread.
    // Edit history with selective undo (message thread).
    juce::var historyJson() const;                                   // [{seq,time,label,changes:[{id,from,to,later}]}]
    int revertHistory (int seq);                                     // undo just that entry; returns controls moved
    int restoreHistory (int seq, const juce::StringArray& keepIds);  // go back to there, keep chosen controls
    void clearHistory() { history.clear(); historyGen++; publishHistory(); }
    int getHistoryGen() const { return historyGen; }
    void markTouched (const juce::String& id);                       // a person moved it (UI, voice, remote)
    juce::String historyText() const { return history.toString (40); }
    void pollHistoryForTest() { pollHistory(); }
    void recordTrajectoryForTest() { recordTrajectory(); }
    void setHostPlayingForTest (bool on) { hostPlaying.store (on); }
    // Test-tone analyser: measures a private copy of this module with the current settings (message thread).
    bool startToneAnalysis (float toneHz, float levelDb);        // false if one is already running
    float toneAnalysisProgress() const { return toneProgress.load(); }
    bool toneAnalysisRunning() const { return toneJob != nullptr; }
    juce::var takeToneAnalysisResult();                          // non-void once, when a run has finished
    // Live response curve for the holograms: re-measured on a private copy whenever a setting changes.
    bool curveWanted = false;                                    // the 3D view is showing
    int getCurveGen() const { return curveGen; }
    juce::var getResponseCurve() const { return curveResult; }
    juce::var measureResponseCurveNow();                         // blocking (tests)
    juce::var runToneAnalysisNow (float toneHz, float levelDb);  // blocking (tests, offline)
    SolutionDSP::BunkerCore bunkerCore;
    SolutionDSP::AnchorCore anchorCore;
    SolutionDSP::AetherCore aetherCore;
    SolutionDSP::MosaicCore mosaicCore;
    SolutionDSP::VoidCore voidCore;
    SolutionDSP::OrbitCore orbitCore;
    SolutionDSP::LandCore landCore;
    SolutionDSP::LoftCore loftCore;
    SolutionDSP::PitWallCore pitWallCore;
    SolutionDSP::InnerspaceCore innerspaceCore;
    SolutionDSP::FoleySynth foley;
    SolutionDSP::SpatialRenderer spatial;                      // surround / Atmos bed / ambisonic output
    juce::AudioBuffer<float> stereoBus;
    void processStereoCore (juce::AudioBuffer<float>& buffer, juce::MidiBuffer& midiMessages);
    void processStereoCoreAwake (juce::AudioBuffer<float>& buffer, juce::MidiBuffer& midiMessages);
    // Sleep when silent: once the input and our own output have both been silent (below -140 dBFS) for 10 seconds, and
    // nothing here can make sound by itself, the DSP is skipped and the output is silence - the same as running it.
    bool canSleep (const juce::MidiBuffer& midi);
    juce::int64 quietSamples = 0;
    std::atomic<bool> sleeping { false };                     // The Aether: controls arrive from the video analysis in the UI
    int bridgeLatencyNow = 0, bridgeGen = 0;
    long long scPos = 0, scFree = 0;                           // audio thread: sidechain timeline position
    juce::AudioBuffer<float> scBuf;
    juce::StringArray bridgeMissing;
    std::array<std::atomic<float>*, 8> bridgeKnob {};
    float bridgeKnobValue (int k) const { const auto i = modIndexOf.find (bridgeKnob[(size_t) k]); const float v = bridgeKnob[(size_t) k]->load();
                                          return (modActive && i != modIndexOf.end()) ? juce::jlimit (0.0f, 1.0f, v + modOffset[(size_t) i->second]) : v; }
    // The Matrix: modulated parameter reads (audio thread)
    std::map<const std::atomic<float>*, int> modIndexOf;
    std::vector<float> modOffset, modLo, modHi;
    std::array<int, 64> modTouched {}; int modTouchedCount = 0; bool modActive = false;
    std::array<double, 4> lfoPhase {}; double matrixEnv = 0, randomClock = 0; float randomValue = 0; juce::Random matrixRng;
    struct { std::array<std::atomic<float>*, 4> rate {}, shape {}, sync {}, macro {}; std::atomic<float>* atk = nullptr; std::atomic<float>* rel = nullptr; std::atomic<float>* group = nullptr; } mtxP;
    void buildModIndex();
    void applyModRoutes();
    void runMatrixSources (const juce::AudioBuffer<float>& buffer, int n);
    SolutionDSP::VoidRoom voidRoomShape;                       // the drawn floor plan (message thread)
    double voidHash = -1; int voidGen = 0;
    std::atomic<float> mosaicTransient { 0.0f };
    bool mosaicLatencyOn = false;                              // what the reported latency currently includes
    std::atomic<int> aetherGrains { 0 };
    std::atomic<float> aetherDuck { 1.0f };
    std::atomic<double> hostBpm { 120.0 };
    std::atomic<float> anchorDistPct { 0.0f }, anchorCrestLost { 0.0f };
    std::atomic<float> loftSmoothRed { 0.0f };          // The Loft: how hard Smooth is holding the air back (0..1)
    // ---- The Pit Wall: automatic gain staging (a plain fader the plug-in rides for you)
    bool isPitWall() const { return moduleId == SolutionDSP::ModuleId::PitWall; }
    static constexpr int pwMaxBars = 512;                         // per-section view: up to 512 bars
    void runPitWall (juce::AudioBuffer<float>& buffer, int numSamples);                 // audio thread
    void pitTick();                                               // message thread, 20 Hz: LEVEL ALL requests + automation write
    juce::var pitWallJson (bool withBars) const;                  // message thread: readings, session table, bars, freeze spots
    juce::var pitScopeJson() const;                               // message thread: every Pit Wall feeding The Scope
    void pitLevelAll();                                           // the brain: every Pit Wall starts listening; pressed again, they all lock
    void pitSetFreezeSpots (const juce::String& ranges);          // "3-6,12-12" (1-based bars, inclusive)
    juce::String pitFreezeSpots() const { return pwFreezeText; }
    void pitClearBars();
    void pitSetLockedGain (bool locked, float db) { pwLockedA.store (locked && std::isfinite (db)); pwLockedDbA.store (db); pwApplyLock.store (true, std::memory_order_release); }
    bool pitLocked() const { return pwLockedA.load(); }
    float pitLockedDb() const { return pwLockedDbA.load(); }
    std::atomic<float> pwGainNow { 0.0f }, pwInNow { -120.0f }, pwOutNow { -120.0f }, pwPeakNow { -120.0f };
    std::atomic<bool> pwAsleepNow { false }, pwFrozenNow { false }, pwLearnShort { false };
    std::atomic<int> pwBarNow { -1 }, pwBarsUsed { 0 };
    std::array<std::atomic<float>, pwMaxBars> pwBarIn, pwBarOut;   // dBFS RMS per bar (-120 = nothing recorded)
    std::array<std::atomic<bool>, pwMaxBars> pwFreezeBar;          // painted freeze spots
    std::atomic<int> anchorVerdict { -1 };
    std::atomic<float> bunkerShelfDb { 0.0f };                 // the dynamic low tamer's current dip
    std::atomic<float> autoSafeHolding { 0.0f };               // how much drive Auto Safe Mode is holding back (0..1)
    float autoSafeBackoff = 0.0f, autoSafePadDb = 0.0f, autoSafeLastPad = 1.0f;   // audio thread
    std::atomic<float> dialogueCarveHz { 2200.0f };            // where the dialogue notch sits right now
    // AI Analyze (message thread unless noted)
    std::atomic<double> hostTimeSec { 0.0 }, hostFps { 0.0 };   // audio thread writes
    // Send to Atmos (4 Dec 2026): one click arms every Solution track in the session (any plug-in file, through the roster);
    // each records its output + its stage position while the DAW plays; when it stops, the track you clicked writes
    // ADM BWF objects + a speaker bed + JSON / CSV / ADM XML sidecars (Source/AtmosExport.h). Off until pressed.
    // ARA 2 (4 Dec 2026, Source/SolutionARA.h): only in plug-ins built with -DSOLUTION_ARA=ON, and only when the host binds
    // the plug-in through its ARA slot. The Pit Wall: CLIP GAIN plays every clip at the gain it needs. The Crate: learns the song
    // from the vocal clip read straight from the session. Both switches off by default; saved with the session.
    static bool araBuilt() { return JucePlugin_Enable_ARA != 0; }
    bool araBound() const;
    juce::var araJson();                                        // message thread: { built, bound, clips: [...], apply, follow, status }
    juce::String araCmd (const juce::var& args);                // { what: "clipgain" (on), "learn", "follow" (on) }
    void araTick();                                             // message thread, 5 Hz
    std::atomic<bool> pwAraApply { false };                     // The Pit Wall: CLIP GAIN
    bool crateAraFollow = false;                                // The Crate: learn again whenever the vocal clip changes
    juce::uint64 crateAraKey = 0; bool crateAraBusy = false, crateAraLearnReq = false; juce::String crateAraStatus;
    std::shared_ptr<int> araToken = std::make_shared<int> (0);
    juce::String atmosCmd (const juce::var& args);              // { what: start / stop / cancel / reveal / bed (id) }
    juce::var atmosState() const;
    static juce::File atmosFolder();
    int atmosCaptureState() const { return atmosCap.getState(); }
    void atmosTick();                                           // the 5 Hz timer: starts the export a second after the DAW stops
    // Crash reports (off by default; Source/Business.h): a "running" marker while this plug-in is open, removed when it
    // closes cleanly; markers left behind by a crash become report files in the Logs folder. Nothing is ever sent from here.
    void bizCrashSet (bool on);
    bool bizCrashOn() const { return crashOn; }
    // Speaker set for a discrete (N-channel) output: a named set from SpeakerSets.h with the same channel count; "" = the host's layout
    juce::String spatialSetCmd (const juce::String& id);
    juce::String spatialSetId() const { const int i = spatialSetHave.load(); return i >= 0 ? juce::String (SolutionDSP::speakerSets()[(size_t) i].id) : juce::String(); }
    juce::String spatialChannelLabel (int c) const { return spatial.channelLabel (c); }
    void addCue (const juce::String& name, double timeSec = -1.0, double fadeSec = 1.0);
    void removeCue (double timeSec);
    void editCue (double timeSec, const juce::String& name, double fadeSec, double newTime = -1.0);
    juce::var cuesJson() const;
    int getCuesGen() const { return cuesGen; }
    void runCues();                                              // 30 Hz while playing
    juce::var moodJson() const;
    bool moodWatch = false;                                      // the UI is showing the mood meter
    juce::String embedMetadata (const juce::File& wav, bool wholeRack, juce::File& written);   // "" = ok
    juce::String exportMetadataSidecars (const juce::File& base, bool wholeRack);
    void clearTrajectory() { trajectory.clear(); trajectoryDirty = true; if (rackSlot >= 0) rackLinkBus->slots[(size_t) rackSlot].trajectoryText = {}; }
    int trajectoryPoints() const { return (int) trajectory.get().size(); }
    std::atomic<float> moodDepthOff { 0 }, moodRoomOff { 0 }, moodWidthOff { 0 };
    SolutionCinema::MoodAnalyzer mood;
    juce::String getCcMapString() const;
    void setCcMapString (const juce::String& map);
    bool setCcMapping (int cc, const juce::String& paramId);

    juce::UndoManager undoManager;
    juce::AudioProcessorValueTreeState apvts;
    PresetManager presets { apvts };

    // Saved-state format version. Bump it and extend migrateState() whenever a
    // parameter is renamed, removed or changes range, so old sessions still load.
    static constexpr int stateVersion = 38;  // v38: The Pit Wall (gain staging)  // v37: Crate CLEAN (AI) stems + stem cache  // v36: sleep when silent (idle_sleep)  // v35: Crate stems (drums / bass / vocal / music levels)  // v34: The Loft and Innerspace engines  // v33: The Crate beat swapper  // v32: surround / Atmos / ambisonic output  // v31: Foley from picture  // v30: sidechain over Rack Link  // v29: The Bridge plugin hosting  // v28: The Land outdoor acoustics  // v27: The Matrix modulation  // v26: The Orbit tube + Regen Throttle loop  // v25: The Void acoustic modeller  // v24: The Mosaic spectral morph  // v23: The Aether particle cloud + delay  // v22: The Anchor clipper suite  // v21: The Bunker core (sub synth, dynamic lows, split-core M/S)  // v20: Auto Safe Mode  // v19: AI Analyze (cues, emotional resonance)  // v18: dialogue ducking + transient shaper, v17: lookahead limiter, v16: Infrasonic Lift, v15: stage creature, v14: DQS  // v12: Safe Bounce, v13: 3D stage (distance, motion)  // v7 115 Hz notch, v8 Pro Tricks, v9 listening rooms, v10 Unmask, v11 Auto-Align

    // UI-only settings (e.g. chosen skin) saved with the session. Message thread only.
    juce::String getUiProperty (const juce::String& key) const { return apvts.state.getProperty ("ui_" + key).toString(); }
    void setUiProperty (const juce::String& key, const juce::String& value) { apvts.state.setProperty ("ui_" + key, value, nullptr); }

    // True when any parameter changed since the last call (host automation, preset, undo...).
    bool consumeParamsChanged() { return paramsChanged.exchange (false, std::memory_order_acq_rel); }
    void markParamsChanged() { paramsChanged.store (true, std::memory_order_release); }

    std::atomic<float> rmsLeft { 0.0f };
    std::atomic<float> rmsRight { 0.0f };
    std::atomic<float> phaseCorrelation { 1.0f };
    std::atomic<float> peakDb { -60.0f };
    std::atomic<float> lufsMomentary { -60.0f };
    SolutionDSP::LoudnessMeter loudness;                 // BS.1770 momentary / short-term / integrated + true peak
    std::atomic<float> limiterGainReductionDb { 0.0f };
    // Exploded view: which circuit card is soloed (-1 none, 0 = input) and which are bypassed (bit per card); live activity per card.
    std::atomic<int> stageSolo { -1 }, stageBypassMask { 0 };
    std::array<std::atomic<float>, 8> stageAct {};
    std::atomic<float> glueGainReductionDb { 0.0f };
    std::atomic<float> duckGainReductionDb { 0.0f };
    std::atomic<int>   lastLearnedCc { -1 };
public:
    std::atomic<int>   learnSeq { 0 };          // counts completed MIDI learns (wizard progress)
private:

private:
    static juce::AudioProcessorValueTreeState::ParameterLayout createParameterLayout();
    static void migrateState (juce::ValueTree& state, int fromVersion);
    void parameterChanged (const juce::String& id, float) override
    {
        markParamsChanged();
        offloadStateDirty = true;
        if (id == "limiter_lookahead") { lookaheadChanged = true; triggerAsyncUpdate(); }
        if (id == "mosaic_on") { mosaicChanged = true; triggerAsyncUpdate(); }
        if (id == "crate_key_mode") { crateChanged = true; triggerAsyncUpdate(); }
    }
    std::atomic<bool> lookaheadChanged { false }, mosaicChanged { false }, crateChanged { false };
    double limiterLookaheadMs() const { return apvts.getRawParameterValue ("limiter_lookahead")->load() > 0.5f ? 5.0 : 1.5; }

    std::atomic<bool> paramsChanged { true };
    int currentProgram = 0;

    const juce::String moduleKey;                     // e.g. "TheBunker"
    const SolutionDSP::ModuleId moduleId { SolutionDSP::moduleIdFromName (moduleKey.toRawUTF8()) };
    SolutionDSP::SuiteModuleEngine moduleEngine;
    juce::SharedResourcePointer<SolutionDSP::RackLinkBus> rackLinkBus;
    juce::AudioBuffer<float> dryCopy;
    SolutionDSP::IntegerDelay dryDelay;                  // keeps dry aligned with the oversampled wet path
    SolutionDSP::TruePeakLimiter ceilingLimiter;         // -0.5 dBTP ceiling guard
    SolutionDSP::GlueCompressor glue;
    SolutionDSP::DuckKeyFollower duckKey;
    SolutionDSP::LinkDucker ducker;
    SolutionDSP::RoomMeasurement measurement;
    SolutionDSP::RoomCorrector roomCorrector;
    SolutionDSP::BinauralRenderer binaural;
    SolutionDSP::MonoLows monoLows;
    SolutionDSP::ListeningRoomSim listeningRoom;
    SolutionDSP::Unmask unmask;
    juce::dsp::DelayLine<float, juce::dsp::DelayLineInterpolationTypes::Lagrange3rd> alignDelayLine { 4096 };
    long long ownTimeline = 0;
    std::atomic<int> monitorMask { 0 };
    SolutionDSP::DistanceStage distanceStage;
    SolutionDSP::DqsController dqs;
    float ownLoadSmoothed = 0.0f;
    SolutionDSP::MotionPlayer motion;
    double motionFreeSeconds = 0.0;
    struct ToneJob { std::unique_ptr<SolutionAudioProcessor> copy; std::thread worker; std::atomic<bool> done { false }; juce::var result; float hz = 1000, db = -18; };
    std::unique_ptr<ToneJob> toneJob;
    std::atomic<float> toneProgress { 0.0f };
    juce::var toneResultReady;
    std::unique_ptr<SolutionAudioProcessor> makeMeasurementCopy();
    static juce::var measure (SolutionAudioProcessor& copy, float hz, float db, std::atomic<float>& progress);
    void pollToneJob();
    struct CurveJob { std::unique_ptr<SolutionAudioProcessor> copy; std::thread worker; std::atomic<bool> done { false }; juce::var result; };
    std::unique_ptr<CurveJob> curveJob;
    juce::var curveResult;
    int curveGen = 0;
    double lastCurveHash = -1.0;
    juce::uint32 lastCurveStart = 0;
    static juce::var measureCurve (SolutionAudioProcessor& copy);
    void pollCurve();
    SolutionCinema::CueList cueList;
    std::map<juce::String, float> cueFrom;
    int cuesGen = 0, activeCue = -1;
    std::map<juce::String, float> cueableValues() const;
    struct CueClock : juce::Timer { std::function<void()> tick; void timerCallback() override { tick(); } } cueClock;
    SolutionDSP::AudioTap moodTap;
    std::vector<float> moodMono;
    void pollMood();
    SolutionCinema::Trajectory trajectory;
    // Send to Atmos
    SolutionAtmos::Capture atmosCap;
    int atmosPhase = 0;                    // 0 idle, 1 recording (this track leads), 2 collecting, 3 writing, 4 done, 5 error
    bool atmosMember = false;              // armed by another track
    juce::File atmosSession, atmosCaptureDir, atmosMemberDir;
    juce::String atmosMsg, atmosBed { "c714" };
    juce::StringArray atmosFiles;
    int atmosTracks = 0, atmosObjects = 0; double atmosSeconds = 0, atmosCollectUntil = 0, atmosQuietSince = 0;
    std::atomic<float> atmosProgress { 0.0f };
    std::shared_ptr<std::atomic<bool>> atmosCancel = std::make_shared<std::atomic<bool>> (false);
    std::unique_ptr<std::thread> atmosThread;
    bool atmosArmHere (const juce::File& captureDir);
    void atmosFinishHere (bool keep);
    void atmosRender();
    void atmosPush (const juce::AudioBuffer<float>& st, int len);
    std::atomic<int> spatialSetWant { -1 }, spatialSetSeen { -1 }, spatialSetHave { -1 };
    bool crashOn = false;
    void bizTouch();   // index into speakerSets(); -1 = the host's layout
    bool trajectoryDirty = false;
    juce::uint32 lastTrajPublish = 0;
    void recordTrajectory();
    std::vector<SolutionMeta::Track> metadataTracks (bool wholeRack);
    SolutionHistory::EditHistory history;
    std::unique_ptr<std::atomic<bool>[]> touchFlags;               // indexed like learnableParamIds (MIDI touches on the audio thread)
    std::map<juce::String, int> learnIndex;
    int historyGen = 0;
    juce::String historyLabel;
    void pollHistory();
    void publishHistory();
    int applyHistoryValues (const std::map<juce::String, float>& values, const juce::String& label);
    void timerCallback() override
    {
        pollSessionRequests();
        if (++tsTicks % 10 == 0) { tsPublish(); bizTouch(); } else if (tsTicks % 3 == 0) tsPollInbox();
        tsSmartPoll();
        pollHistory();
        pollToneJob();
        pollCurve();
        updateVoidRoom();
        pollMood();
        recordTrajectory();
        atmosTick();
        araTick();
        if (isCrate()) crateTick();
        if (offloadActive.load() && offload != nullptr && offloadStateDirty.exchange (false))
        {
            juce::MemoryBlock st; getStateInformation (st); offload->sendState (st);       // the node sounds identical
        }
        if (offloadFellBack.exchange (false)) { disconnectOffload(); offloadNotice = "The DSP node fell behind - processing locally again"; }
    }
public:
    // Several controls at once as ONE named undo step (Basic view quick moves, A/B recall, morph, paste, actions).
    // Values arrive in real units (Hz, dB, %...) and are converted to the 0..1 the history works in.
    int applyLabelledValues (const std::map<juce::String, float>& realValues, const juce::String& label)
    {
        std::map<juce::String, float> norm;
        for (auto& [id, v] : realValues)
            if (auto* q = dynamic_cast<juce::RangedAudioParameter*> (apvts.getParameter (id))) norm[id] = q->convertTo0to1 (q->getNormalisableRange().snapToLegalValue (v));
        return applyHistoryValues (norm, label);
    }
    std::array<std::atomic<float>, SolutionDSP::Unmask::numBands> unmaskDipDb {};

    // ---- Time-savers (message thread unless noted) ----
    juce::String tsShortKey() const;                                    // "bunker", "pitwall" ...
    juce::String tsDisplayName() const;                                 // "The Bunker"
    const juce::String& tsUid() const { return tsUidStr; }
    static bool tsSkipped (const juce::String& id);                     // per-track / listening controls never copied
    juce::var tsSettingsJson (bool nonDefaultOnly) const;               // {module, name, track, values:{id: real}, rows:[...]}
    juce::String tsCopyText() const;                                    // clipboard text: every setting of this module
    int tsPasteText (const juce::String& text, juce::String& error);    // one undo step; returns controls moved
    juce::var tsPeers() const;                                          // other open instances of this module (Rack Link)
    int tsSendTo (const juce::Array<int>& slots);                       // returns how many got the settings
    void tsSetGroup (int g);                                            // linked group 0 = off, 1-4 = A-D (saved with the session)
    int tsGetGroup() const { return rackSlot >= 0 ? rackLinkBus->slots[(size_t) rackSlot].tsGroup.load() : 0; }
    void tsPersonMoved (const juce::String& id, float fromNorm, float toNorm);   // a person moved a control: group + recorder
    void tsRecStart();
    juce::var tsRecStop (const juce::String& name);                     // saves it; returns the action
    bool tsRecording() const { return tsRec.recording; }
    int tsRecSteps() const { return (int) tsRec.steps.size(); }
    static juce::File tsActionsFolder();
    juce::var tsActionsList() const;
    int tsPlayAction (const juce::var& action, bool relative, bool inTime);   // returns controls it moves
    juce::String tsNotes() const { return apvts.state.getProperty ("tsNotes").toString(); }
    void tsSetNotes (const juce::String& t) { apvts.state.setProperty ("tsNotes", t.substring (0, 4000), nullptr); tsPublish (true); }
    juce::StringArray tsTodo() const;
    void tsSetTodo (const juce::StringArray& items, bool shareWithSession);
    std::vector<SolutionTime::RecallEntry> tsRecallEntries();           // every live Solution instance in the session
    juce::File tsExportRecall (juce::File folder = {});                 // writes .html + .txt; returns the .html
    static juce::File tsRecallFolder();
    static juce::File tsTemplatesFolder();
    juce::StringArray tsTemplateList() const;
    juce::File tsSaveTemplate (const juce::String& name);
    int tsLoadTemplate (const juce::String& name, juce::StringArray& missed);   // returns instances that got settings
    void tsSmartStart (double seconds = 4.0);
    void tsSmartCancel() { smartTap.setEnabled (false); smartState = 0; }
    void tsSmartPoll();
    void tsSmartAnalyseNow();                                           // tests: analyse what has been heard so far
    juce::var tsSmartJson() const;
    int tsSmartAccept();
    int tsAddScene (const juce::String& name, int startBar, int endBar);   // captures the current settings; returns its index
    void tsRemoveScene (int i);
    void tsUpdateScene (int i);
    void tsSetScenesOn (bool on) { apvts.state.setProperty ("tsScenesOn", on, nullptr); tsScenes.resetPlayback(); tsSceneLast.clear(); }
    bool tsScenesOn() const { return (bool) apvts.state.getProperty ("tsScenesOn", false); }
    void tsSetGlide (double beats) { apvts.state.setProperty ("tsGlide", juce::jlimit (0.0, 64.0, beats), nullptr); }
    double tsGlide() const { return (double) apvts.state.getProperty ("tsGlide", 2.0); }
    juce::var tsScenesJson() const;
    void tsScenesTick();                                                // 30 Hz: glides at section boundaries while the host plays
    void tsPublish (bool force = false);                                // roster file for this instance
    void tsPollInbox();                                                 // requests from other instances
    juce::var tsStateJson();
    std::atomic<double> hostPpq { 0.0 }, hostBeatsPerBar { 4.0 };      // audio thread writes
    static juce::File tsRosterFolder();
private:
    juce::String tsUidStr = juce::Uuid().toDashedString(), tsLastPublished;
    int tsTicks = 0;
    SolutionTime::ActionRecorder tsRec;
    struct TsPlayback { std::vector<SolutionTime::ActionStep> steps; size_t next = 0; double t0 = 0; bool relative = false; } tsPlay;
    void tsPlaybackTick();
    SolutionTime::SceneList tsScenes;
    std::map<juce::String, float> tsSceneLast;
    void tsSaveScenes() { apvts.state.setProperty ("tsScenes", tsScenes.toString(), nullptr); }
    std::map<juce::String, float> tsSceneValues() const;                // what a scene captures (0..1, only what differs from default)
    int tsApplySettings (const juce::var& values, const juce::String& label);
    SolutionDSP::AudioTap smartTap;
    std::vector<float> smartL, smartR;
    double smartWant = 4.0; int smartState = 0; juce::uint32 smartStarted = 0;   // 0 idle, 1 listening, 2 suggestion ready, 3 nothing heard
    SolutionTime::Features smartFeat; SolutionTime::Suggestion smartSug;
private:
    SolutionDSP::Smoother smoother;
    SolutionDSP::PhoneBass phoneBass;
    SolutionDSP::LoudnessMatcher abMatcher;
    juce::SmoothedValue<float> trimInGain { 1.0f }, trimOutGain { 1.0f }, previewGain { 1.0f };
    std::atomic<int> autoStageState { 0 };
    std::atomic<float> autoStageResultDb { -100.0f };
    double autoStageSum = 0.0; long long autoStageCount = 0;
    // ---- The Pit Wall (audio thread unless noted)
    std::atomic<bool> pwLockedA { false }, pwApplyLock { false }, pwClearReq { false };
    std::atomic<float> pwLockedDbA { 0.0f };
    bool pwPrevLearn = false;
    int pwPrevMode = -1;
    int pwLastBar = -1;
    double pwVuIn = 0.0, pwVuOut = 0.0;
    std::array<double, pwMaxBars> pwBarInSum {}, pwBarOutSum {}, pwBarCount {};
    juce::String pwFreezeText;                                    // message thread
    bool pwWriting = false;
    float pwReadDb = 0.0f;                                        // audio thread: Read automation fader position (dB)                                       // message thread: an automation-write gesture is open
    struct PitClock : juce::Timer { std::function<void()> tick; void timerCallback() override { tick(); } } pitClock;
    // ---- The Crate
    SolutionDSP::Crate::CrateCore crateCore;
    std::unique_ptr<SolutionDSP::Crate::Library> crateLib, crateVocLib;
    std::vector<SolutionDSP::Crate::BeatPtr> crateKeep;       // message thread keeps every beat the audio thread might use
    SolutionDSP::Crate::BeatPtr crateNow;                     // the last beat asked for
    std::atomic<int> crateVocalKey { -1 }; std::atomic<double> crateVocalCents { 0.0 };
    std::atomic<double> crateVocalSwingA { 0.0 };
    std::atomic<bool> cratePreview { false }, crateRunning { false };
    std::atomic<double> crateHostPpq { 0.0 }, crateHostBpm { 120.0 }, crateHostBar { 4.0 };
    double cratePreviewPpq = 0.0;                               // audio thread: own clock when the DAW is stopped
    bool crateVocalLatOn = false;
    int crateTicks = 0; int crateLoadSerial = 0;
    juce::String crateError;
    bool crateWantsVocalLatency() const { return isCrate() && (int) apvts.getRawParameterValue ("crate_key_mode")->load() == SolutionDSP::Crate::CrateCore::keyMoveVocals; }
    void crateTick();
    SolutionDSP::Crate::DjEngine crateDj;
    std::atomic<bool> crateDjOn { false };
    std::vector<SolutionDSP::Crate::BeatPtr> crateDjKeep;        // deck + pad beats stay alive here
    std::array<SolutionDSP::Crate::BeatPtr, 2> crateDjDeck {}; std::array<SolutionDSP::Crate::BeatPtr, SolutionDSP::Crate::DjEngine::numPads> crateDjPad {};
    std::unique_ptr<juce::AudioFormatWriter::ThreadedWriter> crateDjWriter; juce::SpinLock crateDjWriterLock;
    std::atomic<juce::int64> crateDjRecSamples { 0 }; juce::File crateDjRecFile;
    juce::String crateDjBeforePath;                               // the beat-swap beat to bring back when DJ mode ends
    juce::String crateNextUp;
    // capture
    juce::TimeSliceThread crateWriterThread { "Crate take writer" };
    std::unique_ptr<juce::AudioFormatWriter::ThreadedWriter> crateWriter;
    juce::SpinLock crateWriterLock;
    std::atomic<bool> crateCapArmed { false }, crateCapStarted { false };
    std::atomic<double> crateCapStartPpq { 0.0 }, crateCapBpm { 120.0 }, crateCapBar { 4.0 };
    std::atomic<juce::int64> crateCapSamples { 0 };
    juce::File crateCapFile;
    void crateFinishCapture();
    // versions pack
    void crateStemParams (SolutionDSP::Crate::CrateCore::Params& cp);
    void crateStemsTick();
    std::atomic<bool> crateStemBusy { false }; std::atomic<float> crateStemProgress { 0.0f }; std::atomic<int> crateStemGen { 0 }; juce::String crateStemPath;
    juce::String crateStemNote;                                   // why CLEAN fell back to FAST (shown under the stems row)
    std::vector<std::pair<double, std::shared_ptr<const SolutionDSP::Crate::StemSet>>> crateStemGrave;   // replaced splits, kept 2 s so the audio thread is done with them
    std::atomic<bool> crateAiHelper { false }, crateAiSetupThere { false }; int crateAiCheckTicks = 0;
public:
    int crateStemModeWanted() const;
    juce::String crateStemCacheInfo() const;
    int crateStemCacheClear();
    static juce::File crateAiSetupFile();
private:
    std::atomic<int> crateVerDone { 0 }, crateVerTotal { 0 }; std::atomic<float> crateVerProgress { 0.0f }; std::atomic<bool> crateVerCancel { false };
    juce::File crateLastVersions;
    // dig history (this session)
    void crateDigAdd (const juce::String& path, const juce::String& name);
    // what The Crate has learned about your song, bar by bar (message thread)
    struct SongBar { std::array<float, 12> chroma {}; double energy = 0; int samples = 0; };
    std::map<int, SongBar> crateSong;
    std::vector<double> crateOnsetFrac;
    size_t crateLearnIdx = 0; std::vector<float> crateLearnBuf; int crateLearnBar = -1; float crateLearnPrevE = 0.0f; int crateLearnFrame = 0; double crateLearnFrameE = 0;
    int crateVocalHook = -1; double crateVocalSwing = 0.0; std::vector<std::uint8_t> crateVocalPhrases;
    void crateLearn();
    void crateLearnSamples (const std::vector<float>& x, const std::vector<double>& q);
    void crateLearnChunk (int bar);
    void crateLearnStructure();
    // every beat keeps its own nudge (saved in the session); the beat on its way out keeps its offsets until the switch
    std::atomic<const void*> crateAltBeat { nullptr }; std::atomic<double> crateAltBeats { 0.0 }, crateAltMs { 0.0 };
    juce::String crateOffsetsPath;                 // the beat the current offset parameters belong to
    void crateRememberOffsets();
    bool crateRecallOffsets (const juce::String& path);
    void crateSetOffsets (double beats, double ms);
    SolutionDSP::Crate::Align::Phase crateVocalPhase;   // last estimate of where the vocals sit against the DAW grid
    double crateAlignAppliedMs = 0.0; bool crateAlignApplied = false; int crateAlignTicks = 0;
    double crateDriftMs = 0.0;
    // a dropped / browsed vocal waiting to be placed in the song
    std::vector<float> crateDropMono; double crateDropFs = 0.0; std::vector<float> crateDropEnv;
    juce::String crateDropName, crateSongSource;   // "" / "live" / "file: name"
    bool crateDropPending = false; std::vector<float> crateDropLive; double crateDropLivePpq0 = -1.0, crateDropLiveLastPpq = -1.0; size_t crateDropIdx = 0;
    void crateDropPlace (double startPpq);
    std::shared_ptr<VocalTake> crateTake; std::vector<std::shared_ptr<VocalTake>> crateTakeKeep;
    std::atomic<const VocalTake*> crateTakePlay { nullptr }; std::atomic<double> crateTakePpq { 0.0 }; std::atomic<bool> crateTakeOn { false };
    void crateTakeSave();
    void crateDropMatchTick();
    // auto-arrange bar map, double-buffered for the audio thread
    std::array<std::array<std::int16_t, SolutionDSP::Crate::CrateCore::maxBars>, 2> crateMaps {};
    std::array<int, 2> crateMapLen {}; std::atomic<int> crateMapActive { 0 }, crateMapSeen { 0 };
    bool crateSetMap (const std::vector<int>& map);
    std::shared_ptr<bool> crateAlive = std::make_shared<bool> (true);
    // ---- session tools state (see the public API)
    juce::StringArray crateAutoQueue; int crateAutoIdx = 0; bool crateAutoLoading = false; int crateAutoWait = 0; std::array<int, 2> crateAutoSerial {};
    juce::String crateMidiLearnFor;
    void crateAutomixTick();
    SolutionDSP::Crate::DjMidiMap crateMidiMap;
    std::array<SolutionDSP::Crate::DjMidiMap::Table, 2> crateMidiTables {}; std::atomic<int> crateMidiActive { 0 };
    std::atomic<bool> crateMidiOn { false };
    std::atomic<int> crateMidiLearnTarget { -1 }, crateMidiLearned { -1 }, crateMidiSeenCount { 0 };
    std::atomic<int> crateMidiLastMsg { -1 };                        // last message (kind << 16 | ch << 8 | num) for the UI
    juce::AbstractFifo crateMidiFifo { 128 }; std::array<std::pair<int, int>, 128> crateMidiQ {};
    std::array<int, 2> crateJogHold {};
    std::array<std::array<std::atomic<float>, 4>, 2> crateDjHot {};   // hot cues of the loaded tracks (seconds, -1 = empty)
    void crateMidiIn (const juce::MidiBuffer& midi, int numSamples);  // audio thread
    void crateMidiTick();                                            // message thread
    void crateMidiApply();
    void crateDjHotFrom (int deck);
    // hum search
    std::vector<float> crateHumBuf; std::atomic<int> crateHumFill { 0 }, crateHumLen { 0 }; std::atomic<bool> crateHumArmed { false };
    std::atomic<bool> crateHumBusy { false }; std::atomic<float> crateHumProgress { 0.0f };
    juce::var crateHumResults; juce::String crateHumNote; double crateHumFs = 48000.0;
    void crateHumTick();
    // never miss a take
    SolutionDSP::Crate::RollingTake crateRescueRing; double crateRescueMin = 0.0; juce::File crateRescueFile;
    // battle
    SolutionDSP::Crate::Battle crateBattle; int crateBattleLetter = -1; double crateBattleNextPpq = -1.0; bool crateBattleAuto = true;
    juce::File crateBattleSaved; juce::String crateBattleBefore;
    void crateBattleTick();
    // artist cue mix
    std::atomic<bool> crateCueOn { false }, crateCuePhone { false };
    std::atomic<float> crateCueBeat { 1.0f }, crateCueVocal { 1.0f }, crateCueClick { 0.0f }, crateCueVerb { 0.0f };
    juce::AudioBuffer<float> crateCueBuf, crateCueVoc, crateCueTap; std::atomic<int> crateCueValid { 0 };
    juce::Reverb crateCueReverb;
    std::vector<std::int16_t> crateCueRing; std::atomic<juce::int64> crateCueWrite { 0 }; int crateCueDecim = 2; double crateCueAccL = 0, crateCueAccR = 0; int crateCueAccN = 0;
    juce::String crateCueToken; bool crateCueStartedRemote = false;
    void crateCueRender (const juce::AudioBuffer<float>& vocalIn, int numSamples, double ppq, double bpm, double bpb, bool playing);   // audio thread
    void processMain (juce::AudioBuffer<float>& buffer, juce::MidiBuffer& midiMessages);

    // ---- live tools
    std::atomic<int> crateLoopMode { 0 }, crateLoopTakes { 0 };
    std::atomic<double> crateLoopStart { 0.0 }, crateLoopLen { 0.0 }, crateLoopCountIn { 0.0 }, crateLoopSpeed { 1.0 };
    std::atomic<bool> crateLoopEvery { false }, crateLoopRestart { false }, crateLoopCounting { false };
    juce::File crateSentFile; std::atomic<bool> crateSendBusy { false }; std::atomic<float> crateSendProgress { 0.0f };
    bool cratePhoneOn = false, cratePhoneStartedRemote = false; juce::String cratePhoneToken, cratePhoneSig;
    mutable juce::CriticalSection cratePhoneLock; std::shared_ptr<const juce::MemoryBlock> cratePhoneWav;
    juce::String cratePhoneName, cratePhoneKey; double cratePhoneBpm = 0.0, cratePhoneSec = 0.0; int cratePhoneSerial = 0;
    std::atomic<bool> cratePhoneBusy { false }; int cratePhoneTicks = 0;
    void cratePhoneTick();
    std::atomic<bool> crateFlipBusy { false };
    std::atomic<bool> crateTagMuteFlag { false }; juce::String crateTagChecked, crateTagNote;
    std::vector<std::pair<double, std::shared_ptr<const SolutionDSP::Crate::TagMute>>> crateTagGrave;
    void crateTagPublish (const SolutionDSP::Crate::Beat& b, const std::vector<SolutionDSP::Crate::TagRegion>& r);
    void crateTagTick();
    std::atomic<bool> crateSwapBusy { false }; std::atomic<float> crateSwapProgress { 0.0f }; juce::String crateSwapNote;
    std::array<std::atomic<bool>, 2> crateDjStemBusy {};
    std::atomic<bool> crateHostPlayingA { false };
    bool crateRunningHost() const { return crateHostPlayingA.load(); }
    mutable juce::String cratePhoneQrFor; mutable juce::var cratePhoneQr;
    SolutionDSP::StemSplitter stemSplitter;
    juce::AudioBuffer<float> stemRest;
    SolutionDSP::IntegerDelay restDelay;
    int lastStemMode = 0;
    std::atomic<bool> stemActive { false };
    void handleAsyncUpdate() override
    {
        // Lookahead length changed: re-prepare the limiter while the host outputs silence, then report the new latency.
        if (lookaheadChanged.exchange (false) && preparedSampleRate > 0.0)
        {
            suspendProcessing (true);
            ceilingLimiter.prepare (preparedSampleRate, limiterLookaheadMs());
            suspendProcessing (false);
        }
        // Spectral morph switched on/off: its 4096-sample latency comes and goes with it (dry path follows).
        if (mosaicChanged.exchange (false) && preparedSampleRate > 0.0 && mosaicActive() != mosaicLatencyOn)
        {
            suspendProcessing (true);
            mosaicLatencyOn = mosaicActive(); mosaicCore.reset();
            dryDelay.prepare (2, moduleEngine.getLatencySamples() + anchorLatency() + mosaicLatency());
            suspendProcessing (false);
        }
        // The Crate "move vocals" mode: the vocal pitch-shifter's latency comes and goes with it
        if (crateChanged.exchange (false) && preparedSampleRate > 0.0 && crateWantsVocalLatency() != crateVocalLatOn)
        {
            suspendProcessing (true);
            crateVocalLatOn = crateWantsVocalLatency();
            dryDelay.prepare (2, moduleEngine.getLatencySamples() + anchorLatency() + mosaicLatency() + crateLatency());
            suspendProcessing (false);
        }
        updateLatencyNow();
    }
    juce::AudioBuffer<float> measureOut;
    SolutionDSP::RoomAnalysis roomAnalysis;                      // message thread
    std::unique_ptr<SolutionDSP::RoomAnalysis> finishedAnalysis; // handed over from the worker
    juce::CriticalSection analysisLock;
    std::atomic<bool> analysisBusy { false };
    void applyRoomAnalysis (const SolutionDSP::RoomAnalysis&, bool saveToState);
    void saveMicToState();
    void refitForCurrentMic();
    SolutionDSP::MicProfile micProfile { SolutionDSP::findMicProfile ("generic") };
    std::unique_ptr<SolutionDSP::RemoteServer> remote;
    bool xrOn = false, xrStartedRemote = false; juce::String xrToken, xrCode; int xrTicks = 0;
    std::map<int, std::array<float, 3>> xrPending;              // moves waiting for room in that track's request queue
    juce::CriticalSection xrSceneLock; juce::String xrSceneJson;
    mutable juce::String xrQrFor; mutable juce::var xrQr;
    std::atomic<bool> xrTransportEnabled { false }; bool xrSpaceEnabled = false;
    juce::String xrTransportLast; bool xrTransportLastOk = false; juce::int64 xrTransportLastMs = 0;
    void* xrHostWindow = nullptr;
    std::atomic<juce::uint32> hostPosMs { 0 };                  // when the host's play head was last read (audio thread)
    struct XrTarget final : SolutionDSP::XrLink::TransportTarget
    {
        explicit XrTarget (SolutionAudioProcessor& o) : p (o) {}
        int rackSlot() const override { return p.rackSlot; }
        juce::String label() const override;
        bool araPlayback() const override { return p.araHasPlaybackController(); }
        bool araDo (Op op, double s) override { return p.araPlayback (op == Op::start ? 0 : op == Op::stop ? 1 : 2, s); }
        bool crateOwnClock() const override { return p.crateOwnClockRunning(); }
        bool crateCanLocate() const override { return ! p.crateDjOn.load(); }
        bool crateDo (Op op, double ppq) override;
        SolutionDSP::XrLink::TransportState hostState() const override;
        SolutionDSP::XrLink::TransportState ownState() const override;
        void* hostWindow() const override { return p.xrHostWindow; }
        SolutionAudioProcessor& p;
    };
    XrTarget xrTarget { *this };
    SolutionDSP::XrBoard::Entry* xrEntry = nullptr;             // this copy on the process-wide board (Source/XrBoard.h)
    juce::uint64 xrEntryId = 0; int xrReqSeen = 0, xrLabelTick = 0;
    void xrBoardTick();                                         // message thread, every copy: publish + carry out requests
    std::vector<std::unique_ptr<SolutionDSP::XrLink::TransportTarget>> xrBoardTargets();   // everyone who could play / stop
    juce::StringArray remotePresetNames;
    juce::CriticalSection remotePresetLock;
    std::shared_ptr<bool> aliveFlag = std::make_shared<bool> (true);   // lets async callbacks check we still exist
    juce::ThreadPool analysisPool { 1 };                         // declared last: joins first on destruction
    int rackSlot = -1;
    std::unique_ptr<SolutionNet::OffloadClient> offload;
    std::atomic<bool> offloadActive { false }, offloadStateDirty { false }, offloadFellBack { false };
    juce::MemoryBlock skippedState;
public:
    juce::String pendingSkin;          // Skin Studio upload waiting to be shown (message thread only)
private:
    bool restoringSkipped = false;
    double preparedSampleRate = 0.0;
    int preparedBlockSize = 0;

    std::atomic<int> learnArmedIndex { -1 };
    std::array<std::atomic<int>, 128> ccToParamIndex;
    std::vector<juce::String> learnableParamIds;

    JUCE_DECLARE_NON_COPYABLE_WITH_LEAK_DETECTOR (SolutionAudioProcessor)
};
