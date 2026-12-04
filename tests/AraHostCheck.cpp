// ARA end-to-end check (4 Dec 2026): a small ARA 2 host (JUCE's ARA hosting helpers) loads the real ARA builds of The Pit Wall
// and The Crate, gives them clips the way a DAW does (audio sources read through the host's audio access controller, playback
// regions on a track), plays the song through the plug-in and checks what comes out.
// Built only with -DSOLUTION_ARA=ON -DSOLUTION_BUILD_TESTS=ON:
//     AraHostCheck "<...>/The Pit Wall.vst3" "<...>/The Crate.vst3"
// Exit code 0 = every check passed. Prints "N checks, M failed" like SuiteTests.

#include <juce_audio_processors/juce_audio_processors.h>
#include <juce_audio_formats/juce_audio_formats.h>
#include <ARA_API/ARAInterface.h>
#include <ARA_Library/Dispatch/ARAHostDispatch.h>
#include <cstdio>

using namespace juce;

static int failures = 0, checks = 0;
#define EXPECT(cond, ...) do { ++checks; if (! (cond)) { ++failures; std::printf ("  FAIL: " __VA_ARGS__); std::printf ("\n"); } } while (0)

// ------------------------------------------------------------------ host side model (memory "files")
struct MemSource
{
    MemSource (ARA::Host::DocumentController& dc, String nameIn, AudioBuffer<float> audioIn, double fsIn)
        : name (std::move (nameIn)), id ("id-" + name), audio (std::move (audioIn)), fs (fsIn),
          source (Converter::toHostRef (this), dc, props())
    { source.enableAudioSourceSamplesAccess (true); }

    ARA::ARAAudioSourceProperties props() const
    {
        auto p = ARAHostModel::AudioSource::getEmptyProperties();
        p.name = name.toRawUTF8(); p.persistentID = id.toRawUTF8();
        p.sampleCount = audio.getNumSamples(); p.sampleRate = fs; p.channelCount = audio.getNumChannels(); p.merits64BitSamples = false;
        return p;
    }
    bool read (float* const* dest, int64 pos, int64 n) const
    {
        if (pos < 0 || pos + n > audio.getNumSamples()) return false;
        for (int c = 0; c < audio.getNumChannels(); ++c) FloatVectorOperations::copy (dest[c], audio.getReadPointer (c, (int) pos), (int) n);
        return true;
    }
    using Converter = ARAHostModel::ConversionFunctions<MemSource*, ARA::ARAAudioSourceHostRef>;
    String name, id; AudioBuffer<float> audio; double fs;
    ARAHostModel::AudioSource source;
};

struct AudioAccess final : ARA::Host::AudioAccessControllerInterface
{
    struct Reader { ARA::ARAAudioSourceHostRef src; bool use64; };
    using Conv = ARAHostModel::ConversionFunctions<Reader*, ARA::ARAAudioReaderHostRef>;
    std::map<Reader*, std::unique_ptr<Reader>> readers;
    std::atomic<int> reads { 0 };
    ARA::ARAAudioReaderHostRef createAudioReaderForSource (ARA::ARAAudioSourceHostRef s, bool use64) noexcept override
    { auto r = std::make_unique<Reader> (Reader { s, use64 }); auto* p = r.get(); readers.emplace (p, std::move (r)); return Conv::toHostRef (p); }
    bool readAudioSamples (ARA::ARAAudioReaderHostRef r, ARA::ARASamplePosition pos, ARA::ARASampleCount n, void* const* buffers) noexcept override
    {
        auto* rd = Conv::fromHostRef (r); if (rd->use64) return false;
        ++reads; return MemSource::Converter::fromHostRef (rd->src)->read (reinterpret_cast<float* const*> (buffers), pos, n);
    }
    void destroyAudioReader (ARA::ARAAudioReaderHostRef r) noexcept override { readers.erase (Conv::fromHostRef (r)); }
};

struct Archiving final : ARA::Host::ArchivingControllerInterface
{
    ARA::ARASize getArchiveSize (ARA::ARAArchiveReaderHostRef) noexcept override { return 0; }
    bool readBytesFromArchive (ARA::ARAArchiveReaderHostRef, ARA::ARASize, ARA::ARASize, ARA::ARAByte*) noexcept override { return false; }
    bool writeBytesToArchive (ARA::ARAArchiveWriterHostRef, ARA::ARASize, ARA::ARASize, const ARA::ARAByte*) noexcept override { return true; }
    void notifyDocumentArchivingProgress (float) noexcept override {}
    void notifyDocumentUnarchivingProgress (float) noexcept override {}
    ARA::ARAPersistentID getDocumentArchiveID (ARA::ARAArchiveReaderHostRef) noexcept override { return nullptr; }
};

struct PlayHead final : AudioPlayHead
{
    Optional<PositionInfo> getPosition() const override
    { PositionInfo p; p.setTimeInSamples (t.load()); p.setTimeInSeconds ((double) t.load() / 48000.0); p.setIsPlaying (playing.load()); p.setBpm (120.0);
      p.setPpqPosition ((double) t.load() / 48000.0 * 2.0); p.setTimeSignature (AudioPlayHead::TimeSignature { 4, 4 }); return p; }
    std::atomic<int64> t { 0 }; std::atomic<bool> playing { true };
};

// One clip on the track: modification + region at a song position
struct Clip
{
    Clip (ARA::Host::DocumentController& dc, MemSource& src, ARAHostModel::MusicalContext& mc, ARAHostModel::RegionSequence& seq, double songStart, String nm)
        : name (std::move (nm)), mod (ARAHostModel::ConversionFunctions<Clip*, ARA::ARAAudioModificationHostRef>::toHostRef (this), dc, src.source, modProps()),
          region (ARAHostModel::ConversionFunctions<Clip*, ARA::ARAPlaybackRegionHostRef>::toHostRef (this), dc, mod, regionProps (src, mc, seq, songStart)) {}
    ARA::ARAAudioModificationProperties modProps() { auto p = ARAHostModel::AudioModification::getEmptyProperties(); p.name = name.toRawUTF8(); modId = "mod-" + name; p.persistentID = modId.toRawUTF8(); return p; }
    ARA::ARAPlaybackRegionProperties regionProps (MemSource& src, ARAHostModel::MusicalContext& mc, ARAHostModel::RegionSequence& seq, double songStart)
    {
        auto p = ARAHostModel::PlaybackRegion::getEmptyProperties();
        p.transformationFlags = ARA::kARAPlaybackTransformationNoChanges;
        p.startInModificationTime = 0.0; p.durationInModificationTime = src.audio.getNumSamples() / src.fs;
        p.startInPlaybackTime = songStart; p.durationInPlaybackTime = p.durationInModificationTime;
        p.musicalContextRef = mc.getPluginRef(); p.regionSequenceRef = seq.getPluginRef(); p.name = name.toRawUTF8(); p.color = nullptr;
        return p;
    }
    String name, modId;
    ARAHostModel::AudioModification mod;
    ARAHostModel::PlaybackRegion region;
};

static AudioBuffer<float> sine (int ch, int n, float amp, double hz, double fs)
{
    AudioBuffer<float> b (ch, n);
    for (int c = 0; c < ch; ++c) for (int i = 0; i < n; ++i) b.setSample (c, i, amp * (float) std::sin (2 * MathConstants<double>::pi * hz * i / fs));
    return b;
}

static double rmsDb (const AudioBuffer<float>& b, int ch, int a, int n)
{
    double s = 0; for (int i = a; i < a + n; ++i) s += (double) b.getSample (ch, i) * b.getSample (ch, i);
    return 10.0 * std::log10 (s / n + 1e-20);
}

static std::unique_ptr<AudioPluginInstance> load (const String& path, double fs, int block)
{
    AudioPluginFormatManager fm; fm.addFormat (new VST3PluginFormat());
    OwnedArray<PluginDescription> types; VST3PluginFormat vst3; vst3.findAllTypesForFile (types, path);
    if (types.isEmpty()) return {};
    String err; auto inst = fm.createPluginInstance (*types[0], fs, block, err);
    if (inst == nullptr) std::printf ("  can't load %s: %s\n", path.toRawUTF8(), err.toRawUTF8());
    return inst;
}

static ARAFactoryWrapper factoryOf (AudioPluginInstance& inst)
{
    ARAFactoryWrapper got; bool done = false;
    createARAFactoryAsync (inst, [&] (ARAFactoryWrapper f) { got = std::move (f); done = true; });
    for (int i = 0; i < 200 && ! done; ++i) MessageManager::getInstance()->runDispatchLoopUntil (10);
    return got;
}

// The plug-in's own state (inside the VST3 host wrapper's XML): read / change a property
static void setPluginStateProperty (AudioPluginInstance& inst, const Identifier& key, const var& value)
{
    MemoryBlock mb; inst.getStateInformation (mb);
    auto outer = AudioProcessor::getXmlFromBinary (mb.getData(), (int) mb.getSize());
    if (outer == nullptr) return;
    if (auto* comp = outer->getChildByName ("IComponent"))
    {
        MemoryBlock inner; inner.fromBase64Encoding (comp->getAllSubText());
        if (auto x = AudioProcessor::getXmlFromBinary (inner.getData(), (int) inner.getSize()))
        {
            x->setAttribute (key, value.toString());
            MemoryBlock nb; AudioProcessor::copyXmlToBinary (*x, nb);
            comp->deleteAllTextElements(); comp->addTextElement (nb.toBase64Encoding());
            MemoryBlock ob; AudioProcessor::copyXmlToBinary (*outer, ob);
            inst.setStateInformation (ob.getData(), (int) ob.getSize());
        }
    }
}

static String pluginStateProperty (AudioPluginInstance& inst, const Identifier& key)
{
    MemoryBlock mb; inst.getStateInformation (mb);
    if (auto outer = AudioProcessor::getXmlFromBinary (mb.getData(), (int) mb.getSize()))
        if (auto* comp = outer->getChildByName ("IComponent"))
        {
            MemoryBlock inner; inner.fromBase64Encoding (comp->getAllSubText());
            if (auto x = AudioProcessor::getXmlFromBinary (inner.getData(), (int) inner.getSize())) return x->getStringAttribute (key);
        }
    return {};
}

static AudioBuffer<float> play (AudioPluginInstance& inst, PlayHead& ph, double seconds, double fs, int block)
{
    AudioBuffer<float> out (2, (int) (seconds * fs)), b (juce::jmax (2, inst.getTotalNumInputChannels(), inst.getTotalNumOutputChannels()), block); MidiBuffer m;
    ph.t = 0; ph.playing = true;
    for (int o = 0; o + block <= out.getNumSamples(); o += block)
    {
        b.clear(); ph.t = o;
        inst.processBlock (b, m);
        for (int c = 0; c < 2; ++c) out.copyFrom (c, o, b, c, 0, block);
    }
    return out;
}

static void pump (int ms) { MessageManager::getInstance()->runDispatchLoopUntil (ms); }

static void checkPitWall (const String& path)
{
    std::printf ("The Pit Wall over ARA: plays the track's clips; CLIP GAIN puts every clip at -18 dBFS RMS\n");
    const double fs = 48000.0; const int block = 512;
    auto inst = load (path, fs, block);
    EXPECT (inst != nullptr, "The Pit Wall VST3 loads"); if (inst == nullptr) return;
    auto factory = factoryOf (*inst);
    EXPECT (factory.get() != nullptr, "The Pit Wall offers an ARA factory"); if (factory.get() == nullptr) return;
    std::printf ("  ARA factory: %s (%s)\n", factory.get()->plugInName, factory.get()->factoryID);
    auto dc = ARAHostDocumentController::create (factory, "Pit Wall check", std::make_unique<AudioAccess>(), std::make_unique<Archiving>());
    EXPECT (dc != nullptr, "an ARA document opens"); if (dc == nullptr) return;
    auto& d = dc->getDocumentController();
    std::unique_ptr<ARAHostModel::MusicalContext> mc; std::unique_ptr<ARAHostModel::RegionSequence> seq;
    std::unique_ptr<MemSource> a, b; std::unique_ptr<Clip> ca, cb;
    {
        const ARAEditGuard guard (d);
        auto mp = ARAHostModel::MusicalContext::getEmptyProperties(); mp.name = "Song"; mp.orderIndex = 0; mp.color = nullptr;
        mc = std::make_unique<ARAHostModel::MusicalContext> (ARAHostModel::ConversionFunctions<void*, ARA::ARAMusicalContextHostRef>::toHostRef (nullptr), d, mp);
        auto sp = ARAHostModel::RegionSequence::getEmptyProperties(); sp.name = "Lead Vocal"; sp.orderIndex = 0; sp.musicalContextRef = mc->getPluginRef(); sp.color = nullptr;
        seq = std::make_unique<ARAHostModel::RegionSequence> (ARAHostModel::ConversionFunctions<void*, ARA::ARARegionSequenceHostRef>::toHostRef (nullptr), d, sp);
        a = std::make_unique<MemSource> (d, "Verse take", sine (2, (int) (3 * fs), 0.4f, 220.0, fs), fs);   // loud: -11 dBFS RMS
        b = std::make_unique<MemSource> (d, "Hook take", sine (1, (int) (3 * fs), 0.02f, 330.0, fs), fs);   // quiet mono: -37 dBFS RMS
        ca = std::make_unique<Clip> (d, *a, *mc, *seq, 1.0, "Verse");
        cb = std::make_unique<Clip> (d, *b, *mc, *seq, 5.0, "Hook");
    }
    const auto roles = ARA::kARAPlaybackRendererRole | ARA::kARAEditorRendererRole | ARA::kARAEditorViewRole;
    auto ext = dc->bindDocumentToPluginInstance (*inst, roles, roles);
    EXPECT (ext.isValid(), "The Pit Wall binds to the ARA document");
    auto rend = ext.getPlaybackRendererInterface();
    EXPECT (rend.isValid(), "it takes the playback renderer role");
    rend.add (ca->region); rend.add (cb->region);
    PlayHead ph; inst->setPlayHead (&ph);
    inst->enableAllBuses(); inst->prepareToPlay (fs, block);
    pump (500);
    // 1. CLIP GAIN off: the clips play as they are (the track has no input of its own in ARA mode)
    auto out = play (*inst, ph, 9.0, fs, block);
    const double offA = rmsDb (out, 0, (int) (1.5 * fs), (int) fs), offB = rmsDb (out, 0, (int) (5.5 * fs), (int) fs), gap = rmsDb (out, 0, (int) (4.3 * fs), (int) (0.5 * fs));
    std::printf ("  CLIP GAIN off: verse %.2f dBFS RMS, hook %.2f, between %.1f\n", offA, offB, gap);
    EXPECT (std::abs (offA - (20 * std::log10 (0.4 / std::sqrt (2.0)))) < 0.3, "the verse clip plays at its own level (%.2f)", offA);
    EXPECT (std::abs (offB - (20 * std::log10 (0.02 / std::sqrt (2.0)))) < 0.3, "the mono hook clip plays at its own level (%.2f)", offB);
    EXPECT (gap < -100.0, "between the clips: silence (%.1f)", gap);
    // 2. CLIP GAIN on (the face's switch is saved in the plug-in's state): every clip is measured and played at -18 dBFS RMS
    setPluginStateProperty (*inst, "pwAraApply", true);
    EXPECT (pluginStateProperty (*inst, "pwAraApply") == "1", "CLIP GAIN on is saved with the session");
    for (int i = 0; i < 40; ++i) { pump (100); }   // the plug-in measures the clips on its reading thread
    out = play (*inst, ph, 9.0, fs, block);
    const double onA = rmsDb (out, 0, (int) (1.5 * fs), (int) fs), onB = rmsDb (out, 0, (int) (5.5 * fs), (int) fs);
    std::printf ("  CLIP GAIN on:  verse %.2f dBFS RMS, hook %.2f (target -18)\n", onA, onB);
    EXPECT (std::abs (onA + 18.0) < 0.3, "the loud verse clip comes down to -18 (%.2f)", onA);
    EXPECT (std::abs (onB + 18.0) < 0.3, "the quiet hook clip comes up to -18 (%.2f)", onB);
    // 3. the host moves the hook clip to 6.5 s: it still plays there, at its gain
    { const ARAEditGuard guard (d); cb->region.update (cb->regionProps (*b, *mc, *seq, 6.5)); }
    pump (300);
    inst->releaseResources(); inst->prepareToPlay (fs, block);
    out = play (*inst, ph, 10.0, fs, block);
    const double movedGap = rmsDb (out, 0, (int) (5.5 * fs), (int) (0.8 * fs)), moved = rmsDb (out, 0, (int) (7.0 * fs), (int) fs);
    std::printf ("  hook moved to 6.5 s: 5.5-6.3 s %.1f dBFS, 7-8 s %.2f\n", movedGap, moved);
    EXPECT (movedGap < -100.0 && std::abs (moved + 18.0) < 0.3, "a moved clip plays at its new place, still levelled");
    inst->releaseResources();
    rend = {};
    ca.reset(); cb.reset(); a.reset(); b.reset();
    { const ARAEditGuard guard (d); seq.reset(); mc.reset(); }
    dc.reset(); factory = {}; inst.reset();          // document and factory first, while the plug-in's library is still loaded (as JUCE's own ARA host does)
}

static void checkCrate (const String& path)
{
    std::printf ("The Crate over ARA: reads the vocal clip straight from the session and learns the song from it\n");
    const double fs = 48000.0; const int block = 512;
    auto inst = load (path, fs, block);
    EXPECT (inst != nullptr, "The Crate VST3 loads"); if (inst == nullptr) return;
    auto factory = factoryOf (*inst);
    EXPECT (factory.get() != nullptr, "The Crate offers an ARA factory"); if (factory.get() == nullptr) return;
    auto access = std::make_unique<AudioAccess>(); auto* accessPtr = access.get();
    auto dc = ARAHostDocumentController::create (factory, "Crate check", std::move (access), std::make_unique<Archiving>());
    EXPECT (dc != nullptr, "an ARA document opens"); if (dc == nullptr) return;
    auto& d = dc->getDocumentController();
    // a "vocal": phrases of a few notes on the beat at 120 BPM for 32 s, starting at 2 s in the song
    AudioBuffer<float> voc (1, (int) (32 * fs)); voc.clear();
    Random rng (7);
    for (int beat = 0; beat < 64; ++beat)
    {
        if ((beat / 8) % 2 == 1 && beat % 8 >= 6) continue;          // breaths between phrases
        const double hz = 220.0 * std::pow (2.0, (double) ((beat * 5) % 7) / 12.0);
        const int a = (int) (beat * 0.5 * fs);
        for (int i = 0; i < (int) (0.42 * fs) && a + i < voc.getNumSamples(); ++i)
            voc.setSample (0, a + i, 0.3f * (float) std::exp (-i / (0.25 * fs)) * (float) (std::sin (2 * MathConstants<double>::pi * hz * i / fs) + 0.3 * std::sin (2 * MathConstants<double>::pi * 2 * hz * i / fs)) + 0.002f * (rng.nextFloat() - 0.5f));
    }
    std::unique_ptr<ARAHostModel::MusicalContext> mc; std::unique_ptr<ARAHostModel::RegionSequence> seq;
    std::unique_ptr<MemSource> src; std::unique_ptr<Clip> clip;
    {
        const ARAEditGuard guard (d);
        auto mp = ARAHostModel::MusicalContext::getEmptyProperties(); mp.name = "Song"; mp.orderIndex = 0; mp.color = nullptr;
        mc = std::make_unique<ARAHostModel::MusicalContext> (ARAHostModel::ConversionFunctions<void*, ARA::ARAMusicalContextHostRef>::toHostRef (nullptr), d, mp);
        auto sp = ARAHostModel::RegionSequence::getEmptyProperties(); sp.name = "Vocal"; sp.orderIndex = 0; sp.musicalContextRef = mc->getPluginRef(); sp.color = nullptr;
        seq = std::make_unique<ARAHostModel::RegionSequence> (ARAHostModel::ConversionFunctions<void*, ARA::ARARegionSequenceHostRef>::toHostRef (nullptr), d, sp);
        src = std::make_unique<MemSource> (d, "Lead vocal take 3", std::move (voc), fs);
        clip = std::make_unique<Clip> (d, *src, *mc, *seq, 2.0, "Lead vocal");
    }
    const auto roles = ARA::kARAPlaybackRendererRole | ARA::kARAEditorRendererRole | ARA::kARAEditorViewRole;
    auto ext = dc->bindDocumentToPluginInstance (*inst, roles, roles);
    auto rend = ext.getPlaybackRendererInterface(); rend.add (clip->region);
    PlayHead ph; ph.playing = false; inst->setPlayHead (&ph);
    inst->enableAllBuses(); inst->prepareToPlay (fs, block);
    { AudioBuffer<float> b (juce::jmax (2, inst->getTotalNumInputChannels(), inst->getTotalNumOutputChannels()), block); MidiBuffer m; b.clear(); inst->processBlock (b, m); }   // the host's tempo reaches the plug-in
    EXPECT (pluginStateProperty (*inst, "crateAraStatus").isEmpty(), "nothing is learned until asked (off by default)");
    // "Follow the clip" on (saved in the session): The Crate reads the clip through ARA - the DAW never plays it
    const int readsBefore = accessPtr->reads.load();
    if (std::getenv ("ARA_CHECK_NO_LEARN") == nullptr) setPluginStateProperty (*inst, "crateAraFollow", true);
    String status;
    for (int i = 0; i < 100 && ! status.contains ("learned"); ++i) { pump (100); status = pluginStateProperty (*inst, "crateAraStatus"); }
    std::printf ("  %s (%d host reads)\n", status.toRawUTF8(), accessPtr->reads.load() - readsBefore);
    EXPECT (status.contains ("learned the song from Lead vocal") && status.contains ("2.00 s"), "The Crate learned the song from the clip, placed at its song position");
    EXPECT (status.fromLastOccurrenceOf (" - ", false, false).getIntValue() >= 14, "it learned the song's bars (%s)", status.toRawUTF8());
    EXPECT (accessPtr->reads.load() > readsBefore, "the audio came through the host's ARA reader, not the track's input");
    inst->releaseResources();
    rend = {};
    clip.reset(); src.reset();
    { const ARAEditGuard guard (d); seq.reset(); mc.reset(); }
    dc.reset(); factory = {}; inst.reset();          // document and factory first, while the plug-in's library is still loaded (as JUCE's own ARA host does)
}

int main (int argc, char** argv)
{
    ScopedJuceInitialiser_GUI init;
    if (argc < 2) { std::printf ("usage: AraHostCheck <The Pit Wall.vst3> [<The Crate.vst3>]\n"); return 2; }
    checkPitWall (String::fromUTF8 (argv[1]));
    if (argc > 2) checkCrate (String::fromUTF8 (argv[2]));
    std::printf ("\n%d checks, %d failed\n", checks, failures);
    return failures == 0 ? 0 : 1;
}
