#pragma once
// ARA 2 for The Pit Wall and The Crate (4 Dec 2026). Only compiled into plug-ins built with -DSOLUTION_ARA=ON (CMake fetches
// Celemony's ARA SDK); every other build - and every host that doesn't bind the plug-in through ARA - is exactly as before.
// The engine parts that don't need the SDK are in AraClips.h (tested in SuiteTests on every build).
//
// What ARA lets the plug-in do here, plainly:
//  - Read the audio of the clips on its track (any time, not only while they play) and play those clips itself.
//  - The Pit Wall: measure every clip and play each at its own gain (CLIP GAIN). ARA has no call for a plug-in to change the
//    host's clip gain, so the DAW's own clip-gain handle doesn't move; the gain is applied in the plug-in.
//  - The Crate: read the vocal clip (selected in the DAW, else the longest) and learn the song from it straight away.

#include <juce_audio_processors/juce_audio_processors.h>
#include <juce_audio_formats/juce_audio_formats.h>
#include "AraClips.h"

#ifndef JucePlugin_Enable_ARA
 #define JucePlugin_Enable_ARA 0
#endif

#if JucePlugin_Enable_ARA
#include <map>
#include <set>
#include <mutex>

namespace SolutionARA
{
    class DocumentController;

    // A clip on the track, with what The Pit Wall measured for it (read by the playback renderer on the audio thread)
    class Region final : public juce::ARAPlaybackRegion
    {
    public:
        Region (juce::ARAAudioModification* m, ARA::ARAPlaybackRegionHostRef h) : juce::ARAPlaybackRegion (m, h) {}
        std::atomic<float> gainDb { 0.0f };
        std::atomic<int> state { 0 };                 // 0 = not measured yet, 1 = measured, -1 = can't (too long / unreadable / other rate)
        juce::uint64 measuredKey = 0, pendingKey = 0;  // message thread
        juce::String note;                            // message thread: why it can't be measured
    };

    // Plays the clips of the track (the host gives the plug-in no audio of its own in ARA mode), each at its clip gain when
    // CLIP GAIN is on. Clips at another sample rate than the session are left silent and reported (the host converts files
    // on import in practice). Real-time: buffered readers, no allocation, no locks other than a try-lock while the host edits.
    class PlaybackRenderer final : public juce::ARAPlaybackRenderer
    {
    public:
        PlaybackRenderer (ARA::PlugIn::DocumentController* dc, DocumentController& owner) : juce::ARAPlaybackRenderer (dc), spec (owner) {}
        void prepareToPlay (double sampleRate, int maximumSamplesPerBlock, int numChannels, juce::AudioProcessor::ProcessingPrecision,
                            AlwaysNonRealtime alwaysNonRealtime) override;
        void releaseResources() override;
        bool processBlock (juce::AudioBuffer<float>& buffer, juce::AudioProcessor::Realtime realtime, const juce::AudioPlayHead::PositionInfo& positionInfo) noexcept override;
        using juce::ARAPlaybackRenderer::processBlock;

        std::atomic<bool> applyGain { false };        // The Pit Wall's CLIP GAIN switch (set by the processor)
        std::atomic<int> unplayable { 0 };            // clips skipped in the last block (other rate / no reader)
    private:
        DocumentController& spec;
        std::map<juce::ARAAudioSource*, std::unique_ptr<juce::AudioFormatReader>> readers;
        std::vector<SolutionDSP::AraClips::Region> regs; std::vector<juce::AudioFormatReader*> regReader;
        std::vector<SolutionDSP::AraClips::GainGlide> glides;
        juce::AudioBuffer<float> tmp;
        struct ReadThread : juce::TimeSliceThread { ReadThread() : juce::TimeSliceThread ("Solution ARA playback reader") { startThread (juce::Thread::Priority::high); } };
        juce::SharedResourcePointer<ReadThread> readThread;      // one reading thread for every renderer
        double fs = 48000.0; int maxBlock = 512, chans = 2; bool buffered = true;
    };

    // Keeps the DAW's selection (The Crate learns from the selected vocal clip)
    class EditorView final : public juce::ARAEditorView
    {
    public:
        EditorView (ARA::PlugIn::DocumentController* dc, DocumentController& owner) : juce::ARAEditorView (dc), spec (owner) {}
        void doNotifySelection (const ARA::PlugIn::ViewSelection* sel) noexcept override;
    private:
        DocumentController& spec;
    };

    class DocumentController final : public juce::ARADocumentControllerSpecialisation, private juce::Timer
    {
    public:
        DocumentController (const ARA::PlugIn::PlugInEntry* entry, const ARA::ARADocumentControllerHostInstance* instance);
        ~DocumentController() override;

        // ---- message thread
        // The Pit Wall: measure every clip with these settings (target, ceiling, gate, trim). Re-measures when they change.
        void setPitParams (const SolutionDSP::PitWallCore::Params& p);
        bool wantsGains = false;                                   // set by a bound Pit Wall: clips get measured
        // Clips of one renderer (= one track), with their measured gain - for the face / tests
        static juce::var clipsJson (const std::vector<juce::ARAPlaybackRegion*>& regions);
        static std::vector<SolutionDSP::AraClips::Clip> clipsOf (const std::vector<juce::ARAPlaybackRegion*>& regions, const DocumentController& dc);
        // The Crate: read a clip off the audio thread; done() comes back on the message thread (mono, rate, song start, name)
        using VocalDone = std::function<void (std::vector<float>&& mono, double fs, double songStartSec, const juce::String& name, const juce::String& error)>;
        void readClip (juce::ARAPlaybackRegion* region, VocalDone done);
        static juce::uint64 clipKey (const juce::ARAPlaybackRegion* r, const DocumentController& dc);
        bool isSelected (const juce::ARAPlaybackRegion* r) const { return selected.count (r) > 0; }
        int editGeneration() const { return editGen.load(); }

        juce::ReadWriteLock processLock;                           // held for writing while the host edits the document
        void setSelection (std::set<const juce::ARAPlaybackRegion*>&& s) { selected = std::move (s); ++editGen; }

    protected:
        void willBeginEditing (juce::ARADocument*) override { processLock.enterWrite(); }
        void didEndEditing (juce::ARADocument*) override { processLock.exitWrite(); ++editGen; dirty = true; }
        void doUpdateAudioSourceContent (juce::ARAAudioSource* s, juce::ARAContentUpdateScopes scope) override;
        void willDestroyAudioSource (juce::ARAAudioSource* s) override { sourceGen.erase (s); }
        void didEnableAudioSourceSamplesAccess (juce::ARAAudioSource* s, bool enable) override;
        void willDestroyPlaybackRegion (juce::ARAPlaybackRegion* r) override { alive.erase (r); selected.erase (r); }
        void didUpdatePlaybackRegionProperties (juce::ARAPlaybackRegion*) override { dirty = true; ++editGen; }

        juce::ARAPlaybackRegion* doCreatePlaybackRegion (juce::ARAAudioModification* m, ARA::ARAPlaybackRegionHostRef h) noexcept override;
        juce::ARAPlaybackRenderer* doCreatePlaybackRenderer() noexcept override { return new PlaybackRenderer (getDocumentController(), *this); }
        juce::ARAEditorView* doCreateEditorView() noexcept override { return new EditorView (getDocumentController(), *this); }
        bool doRestoreObjectsFromStream (juce::ARAInputStream& input, const juce::ARARestoreObjectsFilter* filter) noexcept override;
        bool doStoreObjectsToStream (juce::ARAOutputStream& output, const juce::ARAStoreObjectsFilter* filter) noexcept override;

    private:
        void timerCallback() override;
        void measureDirty();
        struct Result { Region* region = nullptr; juce::uint64 key = 0; float gainDb = 0.0f; int state = 0; juce::String note;
                        std::vector<float> mono; double fs = 0, startSec = 0; juce::String name; VocalDone done;
                        std::shared_ptr<juce::ARAAudioSourceReader> keep; };
        void post (Result&& r) { const std::lock_guard<std::mutex> g (resM); results.push_back (std::move (r)); }

        juce::ThreadPool pool { juce::ThreadPoolOptions{}.withThreadName ("Solution ARA reader").withNumberOfThreads (1) };
        std::mutex resM; std::vector<Result> results;
        std::set<const juce::ARAPlaybackRegion*> alive, selected;
        std::map<const juce::ARAAudioSource*, int> sourceGen;
        SolutionDSP::PitWallCore::Params pitParams; juce::uint64 pitHash = 0;
        bool dirty = true;
        std::atomic<int> editGen { 0 };
        std::shared_ptr<int> token = std::make_shared<int> (0);
    };
}
#endif
