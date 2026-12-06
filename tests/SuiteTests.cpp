// Automated checks for The Solution Suite DSP. Built with -DSOLUTION_BUILD_TESTS=ON
// and run on every push by GitHub Actions. Exit code 0 = all passed.
//
// What it checks, for all 13 modules:
//   * produces sound (catches "silent module" bugs) and never blows up
//   * no NaN / infinity, at 44.1k-192k and buffer sizes 16-2048 (incl. ragged sizes)
//   * output decays back to silence after input stops (no stuck feedback / DC)
//   * the audio thread never allocates memory (causes clicks/dropouts in DAWs)
// And for the plugin processor: saving and restoring settings round-trips exactly.

#include "../Source/ModuleEngines.h"
#include "../Source/SolutionProcessor.h"
#include "../Source/PitWallFiles.h"
#include "../Source/SkinStore.h"
#include "../Source/SystemMonitor.h"
#include "../Source/Vendor.h"
#include "../Source/VoiceCommands.h"
#include "../Source/CrateLibrary.h"
#include "../Source/CrateDj.h"
#include "../Source/CrateSession.h"
#include "../Source/Unit3D.h"
#include "../Source/AraClips.h"
#include <atomic>
#include <thread>
#include <complex>
#include <cstdio>
#include <cstdlib>
#include <new>
#include <random>
#include <mutex>

//==============================================================================
// Allocation tracker: counts heap allocations made while `trackAllocs` is on.
static thread_local bool trackAllocs = false;
static std::atomic<int> allocCount { 0 };

void* operator new (std::size_t n)
{
    if (trackAllocs) allocCount.fetch_add (1);
    if (void* p = std::malloc (n ? n : 1)) return p;
    throw std::bad_alloc();
}
void* operator new[] (std::size_t n)                        { return operator new (n); }
void operator delete (void* p) noexcept                     { std::free (p); }
void operator delete[] (void* p) noexcept                   { std::free (p); }
void operator delete (void* p, std::size_t) noexcept        { std::free (p); }
void operator delete[] (void* p, std::size_t) noexcept      { std::free (p); }

//==============================================================================
static int failures = 0, checks = 0;
#define EXPECT(cond, ...) do { ++checks; if (! (cond)) { ++failures; std::printf ("  FAIL: " __VA_ARGS__); std::printf ("\n"); } } while (0)

using namespace SolutionDSP;

static const std::pair<const char*, ModuleId> modules[] = {
    { "TheBunker", ModuleId::Bunker }, { "TheStage", ModuleId::Stage }, { "TheLand", ModuleId::Land },
    { "TheLoft", ModuleId::Loft }, { "TheOrbit", ModuleId::Orbit }, { "TheBridge", ModuleId::Bridge },
    { "TheVoid", ModuleId::Void }, { "TheAnchor", ModuleId::Anchor }, { "TheAether", ModuleId::Aether },
    { "TheMosaic", ModuleId::Mosaic }, { "Innerspace", ModuleId::Innerspace },
    { "TheMatrix", ModuleId::Matrix }, { "TheScope", ModuleId::Scope },
    { "TheCrown", ModuleId::Crown }, { "Chimera", ModuleId::Chimera }, { "TheCrate", ModuleId::Crate },
    { "ThePitWall", ModuleId::PitWall } };

static ProcessParams randomParams (std::mt19937& rng)
{
    std::uniform_real_distribution<float> u (0.0f, 1.0f);
    ProcessParams p;
    p.azimuthDeg = -180.0f + 360.0f * u (rng);  p.elevationDeg = -90.0f + 180.0f * u (rng);
    p.depth = u (rng);                           p.haasMs = 35.0f * u (rng);
    p.width = 2.0f * u (rng);                    p.anchorHz = 20.0f + 230.0f * u (rng);
    p.midDb = -12.0f + 24.0f * u (rng);          p.sideDb = -12.0f + 24.0f * u (rng);
    p.roomMix = u (rng);                         p.roomProfile = (int) (u (rng) * 3.99f);
    p.patchOrder = u (rng) > 0.5f;               p.wetMix = u (rng);
    p.transientSculpt = u (rng) > 0.5f;          p.ultraWide = u (rng);
    p.cvModDepth = u (rng);                      p.clipperShape = (int) (u (rng) * 2.99f);
    p.regenThrottle = u (rng);                   p.dialogueDuck = u (rng) > 0.5f;
    return p;
}

struct RunResult { double rmsDb = -300.0; double peak = 0.0; bool finite = true; double tailDb = -300.0; int allocs = 0; };

static RunResult runEngine (ModuleId id, double sr, int maxBlock, bool raggedBlocks, const ProcessParams& p, unsigned seed)
{
    SuiteModuleEngine engine; auto busPtr = std::make_unique<RackLinkBus>(); auto& bus = *busPtr;
    engine.prepare ({ sr, (juce::uint32) maxBlock, 2 });
    std::mt19937 rng (seed);
    std::normal_distribution<float> noise (0.0f, 0.1f);    // about -20 dBFS RMS
    std::uniform_int_distribution<int> blockDist (1, maxBlock);
    juce::AudioBuffer<float> buf (2, maxBlock);

    RunResult r; double sum = 0.0; long n = 0;
    const long totalSamples = (long) (sr * 1.5), quietSamples = (long) (sr * 1.5);

    auto processBlock = [&] (int len, bool silent, bool measure, bool tail)
    {
        for (int ch = 0; ch < 2; ++ch)
            for (int i = 0; i < len; ++i)
                buf.setSample (ch, i, silent ? 0.0f : noise (rng));
        juce::AudioBuffer<float> view (buf.getArrayOfWritePointers(), 2, len);
        allocCount = 0; trackAllocs = true;
        engine.process (id, view, p, bus);
        trackAllocs = false; r.allocs += allocCount.load();
        double tailSum = 0.0;
        for (int ch = 0; ch < 2; ++ch)
            for (int i = 0; i < len; ++i)
            {
                const float v = view.getSample (ch, i);
                if (! std::isfinite (v)) r.finite = false;
                r.peak = std::max (r.peak, (double) std::abs (v));
                if (measure) { sum += (double) v * v; ++n; }
                if (tail) tailSum += (double) v * v;
            }
        if (tail) r.tailDb = 10.0 * std::log10 (tailSum / (2.0 * len) + 1e-30);
    };

    int warmupAllocs = -1;
    for (long done = 0; done < totalSamples; )
    {
        const int len = raggedBlocks ? blockDist (rng) : maxBlock;
        processBlock (len, false, done > (long) (sr * 0.25), false);
        if (warmupAllocs < 0) { warmupAllocs = r.allocs; r.allocs = 0; }   // first block may lazily set things up
        done += len;
    }
    for (long done = 0; done < quietSamples; )
    {
        const int len = raggedBlocks ? blockDist (rng) : maxBlock;
        const bool last = done + len >= quietSamples;
        processBlock (len, true, false, last);
        done += len;
    }
    r.rmsDb = 10.0 * std::log10 (sum / std::max (1L, n) + 1e-30) + 20.0;   // relative to the -20 dB input
    return r;
}

static void testEngines()
{
    std::printf ("== DSP engine: 13 modules x sample rates x buffer sizes\n");
    const double rates[] = { 44100.0, 48000.0, 88200.0, 96000.0, 192000.0 };
    const int blocks[]   = { 16, 64, 256, 512, 2048 };

    for (const auto& [name, id] : modules)
    {
        int moduleFails = failures;
        // Default settings must make sound at a sensible level.
        const auto def = runEngine (id, 48000.0, 512, false, ProcessParams{}, 1);
        EXPECT (def.finite, "%s: NaN/inf at default settings", name);
        EXPECT (def.rmsDb > -12.0 && def.rmsDb < 12.0, "%s: default output level %.1f dB relative to input (expected within +/-12 dB)", name, def.rmsDb);

        for (double sr : rates)
            for (int bs : blocks)
            {
                const auto r = runEngine (id, sr, bs, false, ProcessParams{}, 2);
                EXPECT (r.finite, "%s @ %.0f Hz / %d: NaN/inf", name, sr, bs);
                EXPECT (r.rmsDb > -40.0, "%s @ %.0f Hz / %d: nearly silent (%.1f dB)", name, sr, bs, r.rmsDb);
                EXPECT (r.allocs == 0, "%s @ %.0f Hz / %d: %d heap allocations on the audio thread", name, sr, bs, r.allocs);
                EXPECT (r.tailDb < -100.0, "%s @ %.0f Hz / %d: output didn't decay after input stopped (%.1f dB)", name, sr, bs, r.tailDb);
            }

        // Random knob settings with ragged (host-like) block sizes.
        std::mt19937 rng (100 + (unsigned) id);
        for (int trial = 0; trial < 12; ++trial)
        {
            const auto p = randomParams (rng);
            const auto r = runEngine (id, trial % 2 ? 44100.0 : 96000.0, 1024, true, p, 50 + trial);
            EXPECT (r.finite, "%s random settings #%d: NaN/inf", name, trial);
            EXPECT (r.peak < 8.0, "%s random settings #%d: output peak %.1f (runaway gain)", name, trial, r.peak);
            EXPECT (r.allocs == 0, "%s random settings #%d: %d heap allocations on the audio thread", name, trial, r.allocs);
            EXPECT (r.tailDb < -100.0, "%s random settings #%d: output didn't decay (%.1f dB)", name, trial, r.tailDb);
        }
        std::printf ("  %-11s default %+6.1f dB   %s\n", name, def.rmsDb, failures == moduleFails ? "ok" : "FAILED");
    }
}

static void testProcessorState()
{
    std::printf ("== Plugin processor: settings save / restore\n");
    SolutionAudioProcessor a;
    std::mt19937 rng (7);
    std::uniform_real_distribution<float> u (0.0f, 1.0f);
    for (auto* param : a.getParameters())
        if (auto* ranged = dynamic_cast<juce::RangedAudioParameter*> (param))   // snap to values the host could really send
            ranged->setValueNotifyingHost (ranged->convertTo0to1 (ranged->convertFrom0to1 (u (rng))));

    juce::MemoryBlock state;
    a.getStateInformation (state);

    SolutionAudioProcessor b;
    b.setStateInformation (state.getData(), (int) state.getSize());

    const auto pa = a.getParameters(), pb = b.getParameters();
    EXPECT (pa.size() == pb.size(), "parameter count differs after restore");
    for (int i = 0; i < std::min (pa.size(), pb.size()); ++i)
        EXPECT (std::abs (pa[i]->getValue() - pb[i]->getValue()) < 1e-6f, "parameter '%s' not restored (%f vs %f)",
                pa[i]->getName (64).toRawUTF8(), pa[i]->getValue(), pb[i]->getValue());

    // Garbage or empty state must never crash and must leave defaults intact.
    const char junk[] = "not a valid plugin state";
    SolutionAudioProcessor c;
    c.setStateInformation (junk, (int) sizeof (junk));
    c.setStateInformation (nullptr, 0);

    // Processor-level audio: stereo block through prepare/process at an odd buffer size.
    SolutionAudioProcessor d;
    d.prepareToPlay (48000.0, 333);
    juce::AudioBuffer<float> buf (2, 333);
    juce::MidiBuffer midi;
    float maxOut = 0.0f;
    for (int k = 0; k < 200; ++k)
    {
        for (int ch = 0; ch < 2; ++ch) for (int i = 0; i < 333; ++i) buf.setSample (ch, i, 0.1f * std::sin (0.05f * (float) (k * 333 + i)));
        allocCount = 0; trackAllocs = true;
        d.processBlock (buf, midi);
        trackAllocs = false;
        if (k > 0) EXPECT (allocCount.load() == 0, "processBlock allocated %d times (block %d)", allocCount.load(), k);
        maxOut = std::max (maxOut, buf.getMagnitude (0, 333));
    }
    EXPECT (maxOut <= juce::Decibels::decibelsToGain (-0.5f) + 1e-4f, "ceiling guard let %.3f through", maxOut);
    d.releaseResources();
    std::printf ("  done\n");
}

static void testPresets()
{
    std::printf ("== Presets\n");
    const auto tmp = juce::File::getSpecialLocation (juce::File::tempDirectory).getChildFile ("SolutionPresetTest_" + juce::String (juce::Random::getSystemRandom().nextInt()));
    SolutionAudioProcessor proc;
    PresetManager pm (proc.apvts, tmp);

    EXPECT (pm.getNumFactoryPresets() >= 5, "expected factory presets, got %d", pm.getNumFactoryPresets());
    EXPECT (proc.getNumPrograms() == pm.getNumFactoryPresets(), "DAW program list doesn't match factory presets");

    // Every factory preset loads and only uses real parameter IDs.
    for (int i = 0; i < pm.getNumFactoryPresets(); ++i)
        EXPECT (pm.loadFactoryPreset (i), "factory preset %d failed to load", i);

    auto* width = proc.apvts.getParameter ("stage_width");
    EXPECT (pm.loadPreset ("Wide Chorus Lift"), "load by name failed");
    EXPECT (std::abs (width->convertFrom0to1 (width->getValue()) - 1.5f) < 0.011f, "factory preset value not applied");

    // Save -> change -> load restores; reserved names refused; delete works.
    width->setValueNotifyingHost (width->convertTo0to1 (0.42f));
    EXPECT (pm.savePreset ("My Test <Preset>", "#User"), "save failed");
    EXPECT (! pm.savePreset ("Init", "#User"), "saving over a factory preset name should be refused");
    width->setValueNotifyingHost (width->convertTo0to1 (1.9f));
    EXPECT (pm.loadPreset ("My Test <Preset>"), "user preset failed to load");
    EXPECT (std::abs (width->convertFrom0to1 (width->getValue()) - 0.42f) < 0.011f, "user preset value not restored");
    bool listed = false;
    for (const auto& info : pm.getAllPresets()) listed |= (info.name == "My Test <Preset>" && ! info.factory);
    EXPECT (listed, "saved preset missing from the list");
    EXPECT (pm.deletePreset ("My Test <Preset>"), "delete failed");
    EXPECT (! pm.deletePreset ("Init"), "factory presets must not be deletable");
    EXPECT (! pm.loadPreset ("does not exist"), "loading a missing preset should fail cleanly");

    // A preset missing parameters (e.g. made by an older version) falls back to defaults.
    tmp.createDirectory();
    tmp.getChildFile ("Old.solpreset").replaceWithText ("<SolutionPreset name=\"Old\" tag=\"#User\"><PARAM id=\"stage_depth\" value=\"0.9\"/></SolutionPreset>");
    EXPECT (pm.loadPreset ("Old"), "old-format preset failed to load");
    EXPECT (std::abs (width->getValue() - width->getDefaultValue()) < 1e-6f, "missing parameter didn't fall back to default");

    // Saved session carries a state version and survives a round trip.
    juce::MemoryBlock block;
    proc.getStateInformation (block);
    auto xml = juce::AudioProcessor::getXmlFromBinary (block.getData(), (int) block.getSize());
    EXPECT (xml != nullptr && xml->getIntAttribute ("stateVersion") == SolutionAudioProcessor::stateVersion, "session state is missing its version number");

    proc.setUiProperty ("skin", "giza");
    proc.getStateInformation (block);
    SolutionAudioProcessor restored;
    restored.setStateInformation (block.getData(), (int) block.getSize());
    EXPECT (restored.getUiProperty ("skin") == "giza", "skin choice not saved with the session");

    tmp.deleteRecursively();
    std::printf ("  done\n");
}

// Independent true-peak measurement (16x oversampled) - deliberately not the plugin's own detector.
static float measureTruePeakDb (const juce::AudioBuffer<float>& in, int skip)
{
    juce::dsp::Oversampling<float> os (2, 4, juce::dsp::Oversampling<float>::filterHalfBandFIREquiripple, true);
    os.initProcessing ((size_t) in.getNumSamples());
    juce::AudioBuffer<float> copy (in);
    juce::dsp::AudioBlock<float> blk (copy);
    auto up = os.processSamplesUp (blk);
    float peak = 0.0f;
    const auto osSkip = (size_t) (skip * 16 + 512);
    for (size_t ch = 0; ch < up.getNumChannels(); ++ch)
        for (size_t i = osSkip; i < up.getNumSamples(); ++i)
            peak = std::max (peak, std::abs (up.getSample ((int) ch, (int) i)));
    return juce::Decibels::gainToDecibels (peak, -100.0f);
}

static void fillSine (juce::AudioBuffer<float>& b, double fs, double freq, float amp, double phase = 0.0, int offset = 0)
{
    for (int ch = 0; ch < b.getNumChannels(); ++ch)
        for (int i = 0; i < b.getNumSamples(); ++i)
            b.setSample (ch, i, amp * (float) std::sin (juce::MathConstants<double>::twoPi * freq * (i + offset) / fs + phase));
}

static void testMetering()
{
    std::printf ("== Loudness meter (ITU-R BS.1770) and true-peak limiter\n");
    for (double fs : { 44100.0, 48000.0, 96000.0 })
    {
        SolutionDSP::LoudnessMeter m; m.prepare (fs);
        juce::AudioBuffer<float> b (2, (int) fs * 5);
        fillSine (b, fs, 997.0, 0.1f);                 // -20 dBFS sine in both channels = -20.0 LUFS
        m.process (b.getReadPointer (0), b.getReadPointer (1), b.getNumSamples());
        EXPECT (std::abs (m.momentary.load() + 20.0f) < 0.1f, "momentary %.2f LUFS at %.0f Hz (expected -20.0)", m.momentary.load(), fs);
        EXPECT (std::abs (m.shortTerm.load() + 20.0f) < 0.1f, "short-term %.2f LUFS at %.0f Hz (expected -20.0)", m.shortTerm.load(), fs);
        EXPECT (std::abs (m.integrated.load() + 20.0f) < 0.1f, "integrated %.2f LUFS at %.0f Hz (expected -20.0)", m.integrated.load(), fs);

        // Relative gate: a long quiet section (-50) must not drag the integrated reading down.
        fillSine (b, fs, 997.0, 0.00316f);
        m.process (b.getReadPointer (0), b.getReadPointer (1), b.getNumSamples());
        EXPECT (std::abs (m.integrated.load() + 20.0f) < 0.2f, "gating: integrated %.2f LUFS (expected about -20.0)", m.integrated.load());

        m.requestReset();
        juce::AudioBuffer<float> silence (2, (int) fs); silence.clear();
        m.process (silence.getReadPointer (0), silence.getReadPointer (1), silence.getNumSamples());
        EXPECT (m.integrated.load() <= -69.9f, "after reset + silence, integrated should be -70 (got %.1f)", m.integrated.load());
    }

    // Limiter: +6 dBFS signal whose real peaks fall *between* samples.
    for (double fs : { 44100.0, 48000.0, 192000.0 })
    {
        SolutionDSP::TruePeakLimiter lim; lim.prepare (fs);
        const float ceiling = juce::Decibels::decibelsToGain (-0.5f);
        juce::AudioBuffer<float> b (2, (int) fs * 2);
        fillSine (b, fs, fs / 4.0 + 37.0, 2.0f, juce::MathConstants<double>::pi / 4.0);
        lim.process (b, b.getNumSamples(), ceiling, true);
        const float tp = measureTruePeakDb (b, lim.getLatency() + (int) (fs * 0.1));
        EXPECT (tp <= -0.4f, "limiter let a true peak of %.2f dBTP through at %.0f Hz (ceiling -0.5)", tp, fs);
        EXPECT (tp > -3.0f, "limiter over-reduced: %.2f dBTP at %.0f Hz", tp, fs);

        // Disengaged: bit-exact pass-through, delayed by exactly its latency.
        SolutionDSP::TruePeakLimiter off; off.prepare (fs);
        juce::AudioBuffer<float> x (2, 4096), y (2, 4096);
        juce::Random rnd (3);
        for (int ch = 0; ch < 2; ++ch) for (int i = 0; i < 4096; ++i) x.setSample (ch, i, rnd.nextFloat() * 2.0f - 1.0f);
        y.makeCopyOf (x);
        off.process (y, 4096, ceiling, false);
        bool exact = true;
        for (int i = off.getLatency(); i < 4096; ++i)
            exact &= y.getSample (0, i) == x.getSample (0, i - off.getLatency());
        EXPECT (exact, "bypassed limiter is not a clean delay of %d samples at %.0f Hz", off.getLatency(), fs);
    }
    std::printf ("  done\n");
}

static void testLatencyAndCeiling()
{
    std::printf ("== Plugin latency report and ceiling guard\n");
    for (double fs : { 44100.0, 96000.0 })
    {
        // Dry-only + guard off: an impulse must come out exactly getLatencySamples() later.
        SolutionAudioProcessor proc;
        proc.apvts.getParameter ("global_mix")->setValueNotifyingHost (0.0f);
        proc.apvts.getParameter ("stage_ceiling_guard")->setValueNotifyingHost (0.0f);
        proc.prepareToPlay (fs, 512);
        const int latency = proc.getLatencySamples();
        juce::AudioBuffer<float> b (2, 512); juce::MidiBuffer midi;
        int found = -1;
        for (int blockIdx = 0; blockIdx < 4 && found < 0; ++blockIdx)
        {
            b.clear();
            if (blockIdx == 0) { b.setSample (0, 0, 0.5f); b.setSample (1, 0, 0.5f); }
            proc.processBlock (b, midi);
            for (int i = 0; i < 512; ++i) if (std::abs (b.getSample (0, i)) > 0.25f) { found = blockIdx * 512 + i; break; }
        }
        EXPECT (latency > 0, "plugin reports no latency at %.0f Hz", fs);
        EXPECT (found == latency, "reported latency %d but audio arrived after %d samples at %.0f Hz", latency, found, fs);

        // Hot wet signal with the guard on: true peak stays under -0.5 dBTP.
        SolutionAudioProcessor hot;
        hot.apvts.getParameter ("stage_width")->setValueNotifyingHost (1.0f);   // max width
        hot.prepareToPlay (fs, 512);
        juce::AudioBuffer<float> all (2, (int) fs);
        for (int start = 0; start < all.getNumSamples(); start += 512)
        {
            const int len = std::min (512, all.getNumSamples() - start);
            juce::AudioBuffer<float> blk (2, len);
            fillSine (blk, fs, 3000.0, 1.6f, 0.3, start);
            hot.processBlock (blk, midi);
            for (int ch = 0; ch < 2; ++ch) all.copyFrom (ch, start, blk, ch, 0, len);
        }
        const float tp = measureTruePeakDb (all, (int) (fs * 0.2));
        EXPECT (tp <= -0.4f, "ceiling guard: output true peak %.2f dBTP at %.0f Hz", tp, fs);
    }
    std::printf ("  done\n");
}

static void setParam (SolutionAudioProcessor& p, const char* id, float realValue)
{
    auto* param = p.apvts.getParameter (id);
    param->setValueNotifyingHost (param->convertTo0to1 (realValue));
}

static double blockRmsDb (const juce::AudioBuffer<float>& b)
{
    return juce::Decibels::gainToDecibels ((double) (0.5f * (b.getRMSLevel (0, 0, b.getNumSamples()) + b.getRMSLevel (1, 0, b.getNumSamples()))), -120.0);
}

static void testRackLink()
{
    std::printf ("== Rack Link: session registry, cross-instance ducking, glue\n");
    const double fs = 48000.0; const int bs = 480;
    juce::MidiBuffer midi;

    SolutionAudioProcessor vocal, music, other;
    for (auto* p : { &vocal, &music, &other }) { p->prepareToPlay (fs, bs); setParam (*p, "global_mix", 0.0f); }   // dry: isolate link effects
    vocal.updateTrackProperties ({ juce::String ("Lead Vocal"), std::nullopt });
    EXPECT (vocal.getRackSlot() >= 0 && music.getRackSlot() >= 0 && vocal.getRackSlot() != music.getRackSlot(), "instances didn't get their own Rack Link slots");
    EXPECT (vocal.getRackBus().slots[(size_t) vocal.getRackSlot()].trackName == "Lead Vocal", "track name not registered");

    // Group A: vocal ducks music. "other" is in group B and must not duck.
    setParam (vocal, "link_group", 1.0f); setParam (vocal, "link_duck_send", 1.0f);
    setParam (music, "link_group", 1.0f); setParam (music, "link_duck_depth", 9.0f);
    setParam (other, "link_group", 2.0f); setParam (other, "link_duck_depth", 9.0f);

    auto run = [&] (bool vocalActive, double& musicDb, double& otherDb)
    {
        for (int k = 0; k < 100; ++k)    // 1 s
        {
            juce::AudioBuffer<float> v (2, bs), m (2, bs), o (2, bs);
            fillSine (v, fs, 440.0, vocalActive ? 0.5f : 0.0f, 0.0, k * bs);
            fillSine (m, fs, 220.0, 0.25f, 0.0, k * bs);
            fillSine (o, fs, 330.0, 0.25f, 0.0, k * bs);
            vocal.processBlock (v, midi); music.processBlock (m, midi); other.processBlock (o, midi);
            musicDb = blockRmsDb (m); otherDb = blockRmsDb (o);
        }
    };
    double mQuiet, oQuiet, mDucked, oDucked;
    run (false, mQuiet, oQuiet);
    run (true, mDucked, oDucked);
    EXPECT (mQuiet - mDucked > 6.0 && mQuiet - mDucked < 10.0, "music should duck ~9 dB under the vocal, ducked by %.1f dB", mQuiet - mDucked);
    EXPECT (std::abs (oQuiet - oDucked) < 0.1, "a different group must not duck (changed %.2f dB)", oQuiet - oDucked);
    double mBack, oBack;
    run (false, mBack, oBack);
    EXPECT (std::abs (mBack - mQuiet) < 0.2, "music didn't recover after the vocal stopped (%.1f dB off)", mBack - mQuiet);

    // Glue: 0 = exact bypass; more glue = less dynamic range. The Scope drives "follow suite".
    SolutionAudioProcessor g;
    g.prepareToPlay (fs, bs); setParam (g, "global_mix", 0.0f); setParam (g, "stage_ceiling_guard", 0.0f);
    auto dynamicRange = [&] (SolutionAudioProcessor& proc)
    {
        double loud = 0, quiet = 0;
        for (int k = 0; k < 200; ++k)
        {
            juce::AudioBuffer<float> b (2, bs);
            const bool isLoud = (k / 25) % 2 == 0;
            fillSine (b, fs, 500.0, isLoud ? 0.7f : 0.07f, 0.0, k * bs);
            proc.processBlock (b, midi);
            if (k % 25 == 24) (isLoud ? loud : quiet) = blockRmsDb (b);
        }
        return loud - quiet;
    };
    const double drOff = dynamicRange (g);
    setParam (g, "glue_amount", 1.0f);
    const double drOn = dynamicRange (g);
    EXPECT (std::abs (drOff - 20.0) < 0.3, "glue off should leave the 20 dB swing untouched (got %.1f)", drOff);
    EXPECT (drOn < drOff - 3.0, "glue at 100%% should reduce dynamic range (%.1f -> %.1f dB)", drOff, drOn);

    SolutionAudioProcessor follower;
    follower.prepareToPlay (fs, bs); setParam (follower, "global_mix", 0.0f); setParam (follower, "stage_ceiling_guard", 0.0f);
    setParam (follower, "glue_follow_suite", 1.0f);
    follower.getRackBus().suiteGlue.store (1.0f);   // as if The Scope set 100%
    const double drFollow = dynamicRange (follower);
    EXPECT (drFollow < drOff - 3.0, "'follow suite glue' didn't pick up the suite amount (%.1f dB)", drFollow);
    follower.getRackBus().suiteGlue.store (0.0f);
    std::printf ("  done\n");
}

static void testRoomCorrection()
{
    std::printf ("== Room measurement + correction (simulated room loopback)\n");
    const double fs = 48000.0; const int bs = 512;
    juce::MidiBuffer midi;

    // A fake room: 60 Hz +8 dB, 120 Hz +6 dB boom, a 300 Hz dip, 3 ms latency and an echo.
    using SolutionDSP::RoomCorrector;
    const std::array<std::array<double, 5>, 3> room { RoomCorrector::peaking (fs, 60, 8, 4), RoomCorrector::peaking (fs, 120, 6, 3), RoomCorrector::peaking (fs, 300, -5, 2) };
    std::array<std::array<double, 2>, 3> z {};
    std::vector<float> delayLine ((size_t) (0.003 * fs) + 1, 0.0f), echo ((size_t) (0.011 * fs) + 1, 0.0f);
    size_t dp = 0, ep = 0;
    auto roomSample = [&] (float x)
    {
        double y = x;
        for (size_t b = 0; b < room.size(); ++b)
        {
            const auto& c = room[b]; auto& st = z[b];
            const double out = c[0] * y + st[0]; st[0] = c[1] * y - c[3] * out + st[1]; st[1] = c[2] * y - c[4] * out; y = out;
        }
        const float delayed = delayLine[dp]; delayLine[dp] = (float) y; dp = (dp + 1) % delayLine.size();
        const float e = echo[ep]; echo[ep] = delayed; ep = (ep + 1) % echo.size();
        return 0.5f * (delayed + 0.3f * e);
    };

    SolutionAudioProcessor proc;
    proc.prepareToPlay (fs, bs);
    proc.setMicProfile ("measurement");
    proc.triggerRoomSweep (3.0f);
    EXPECT (proc.isRoomCapturing(), "measurement didn't start");

    juce::AudioBuffer<float> io (2, bs); io.clear();
    std::vector<float> mic ((size_t) bs, 0.0f);
    int guard = 0;
    while (proc.isRoomCapturing() && ++guard < 2000)
    {
        for (int i = 0; i < bs; ++i) { io.setSample (0, i, mic[(size_t) i]); io.setSample (1, i, mic[(size_t) i]); }   // mic -> input
        proc.processBlock (io, midi);                                                                                 // output -> speakers
        for (int i = 0; i < bs; ++i) mic[(size_t) i] = roomSample (io.getSample (0, i));
    }
    for (int k = 0; k < 500 && ! proc.pollRoomAnalysis(); ++k) juce::Thread::sleep (20);
    const auto& a = proc.getRoomAnalysis();
    EXPECT (a.valid, "analysis failed: %s", a.message.toRawUTF8());

    auto rangeMax = [&] (const auto& arr, float lo, float hi) {
        float m = 0.0f;
        for (int i = 0; i < SolutionDSP::RoomAnalysis::numPoints; ++i)
            if (a.freqs[(size_t) i] >= lo && a.freqs[(size_t) i] <= hi) m = std::max (m, std::abs (arr[(size_t) i]));
        return m;
    };
    const float before = rangeMax (a.measuredDb, 40.0f, 200.0f), after = rangeMax (a.resultDb, 40.0f, 200.0f);
    bool found60 = false, found120 = false;
    for (const auto& b : a.bands) { found60 |= (b.freq > 50 && b.freq < 72 && b.gainDb < -4); found120 |= (b.freq > 100 && b.freq < 145 && b.gainDb < -3); }
    std::printf ("  measured 40-200 Hz worst %.1f dB -> corrected %.1f dB, %d filters\n", before, after, (int) a.bands.size());
    EXPECT (before > 6.0f, "measurement didn't see the simulated room boom (%.1f dB)", before);
    EXPECT (after < 3.0f, "correction left %.1f dB of error between 40-200 Hz", after);
    EXPECT (found60 && found120, "didn't fit cuts at the 60 Hz and 120 Hz room modes");
    for (const auto& b : a.bands) EXPECT (b.gainDb <= 3.01f && b.gainDb >= -12.01f, "band gain %.1f dB out of range", b.gainDb);

    const auto measuredBands = a.bands;   // keep: switching mic below refits the live analysis

    // Mic compensation: switching mic refits instantly from the stored measurement, within that mic's limits.
    proc.setMicProfile ("laptop");
    for (const auto& b : proc.getRoomAnalysis().bands)
        EXPECT (b.freq >= 149.0f && b.gainDb >= -6.01f, "laptop mic: band at %.0f Hz / %.1f dB is outside its trusted range or cut limit", b.freq, b.gainDb);
    EXPECT (proc.getRoomAnalysis().micName.contains ("Laptop"), "mic name not recorded");

    // A calibration file that says "this mic has +6 dB at 60 Hz" should shrink the 60 Hz cut by about 6 dB.
    const auto calFile = juce::File::getSpecialLocation (juce::File::tempDirectory).getChildFile ("solution_test_mic.cal");
    calFile.replaceWithText ("\"Sens Factor =-1.2dB\"\n* comment\n20 0\n40 0\n50 3\n60 6\n70 3\n90 0\n1000 0\n20000 0\n");
    EXPECT (proc.loadMicCalibration (calFile), "calibration file not accepted");
    float cut60 = 0.0f;
    for (const auto& b : proc.getRoomAnalysis().bands) if (b.freq > 50 && b.freq < 72) cut60 = std::min (cut60, b.gainDb);
    float cut60Before = 0.0f;
    for (const auto& b : measuredBands) if (b.freq > 50 && b.freq < 72) cut60Before = std::min (cut60Before, b.gainDb);
    EXPECT (cut60 > cut60Before + 3.0f, "calibration didn't reduce the 60 Hz cut (%.1f -> %.1f dB)", cut60Before, cut60);
    calFile.deleteFile();
    EXPECT (! proc.loadMicCalibration (juce::File::getSpecialLocation (juce::File::tempDirectory).getChildFile ("missing.cal")), "missing calibration file should be rejected");
    proc.setMicProfile ("measurement");

    // Correction survives a session save/reload.
    juce::MemoryBlock state; proc.getStateInformation (state);
    SolutionAudioProcessor reloaded; reloaded.setStateInformation (state.getData(), (int) state.getSize());
    EXPECT (reloaded.getRoomAnalysis().valid && reloaded.getRoomAnalysis().bands.size() == measuredBands.size(), "room correction not restored from the session");

    // Correction actually filters audio when switched on (and not when off).
    reloaded.prepareToPlay (fs, bs);
    setParam (reloaded, "global_mix", 0.0f); setParam (reloaded, "stage_ceiling_guard", 0.0f);
    auto level60 = [&] { double db = 0; for (int k = 0; k < 60; ++k) { juce::AudioBuffer<float> b (2, bs); fillSine (b, fs, 60.0, 0.1f, 0.0, k * bs); reloaded.processBlock (b, midi); db = blockRmsDb (b); } return db; };
    const double off = level60();
    setParam (reloaded, "room_correct_on", 1.0f);
    const double on = level60();
    EXPECT (off - on > 4.0, "60 Hz should be cut when correction is on (cut %.1f dB)", off - on);

    // A silent mic gives a clear message instead of a bogus correction.
    SolutionAudioProcessor deaf; deaf.prepareToPlay (fs, bs); deaf.triggerRoomSweep (1.0f);
    guard = 0;
    while (deaf.isRoomCapturing() && ++guard < 2000) { io.clear(); deaf.processBlock (io, midi); }
    for (int k = 0; k < 500 && ! deaf.pollRoomAnalysis(); ++k) juce::Thread::sleep (20);
    EXPECT (! deaf.getRoomAnalysis().valid && deaf.getRoomAnalysis().message.contains ("silent"), "silent mic should report an error");
    std::printf ("  done\n");
}

static void testBinaural()
{
    std::printf ("== Binaural headphone rendering\n");
    for (double fs : { 44100.0, 48000.0, 96000.0 })
    {
        auto render = [&] (float az, float el, juce::AudioBuffer<float>& out)
        {
            SolutionDSP::BinauralRenderer r; r.prepare (fs);
            juce::Random rnd (11);
            out.setSize (2, (int) fs);
            for (int i = 0; i < out.getNumSamples(); ++i) { const float v = rnd.nextFloat() * 0.5f - 0.25f; out.setSample (0, i, v); out.setSample (1, i, v); }
            r.process (out.getWritePointer (0), out.getWritePointer (1), out.getNumSamples(), az, el, 0.0f);   // width 0: one point source
        };
        auto hfEnergyDb = [&] (const juce::AudioBuffer<float>& b, int ch) {   // simple first-difference high-pass
            double e = 0; for (int i = 1; i < b.getNumSamples(); ++i) { const double d = b.getSample (ch, i) - b.getSample (ch, i - 1); e += d * d; }
            return 10.0 * std::log10 (e + 1e-20);
        };
        auto lagOfMaxXcorr = [&] (const juce::AudioBuffer<float>& b) {   // >0 = left ear late
            int best = 0; double bestV = -1e9;
            for (int lag = -80; lag <= 80; ++lag) {
                double v = 0; for (int i = 200; i < b.getNumSamples() - 200; ++i) v += (double) b.getSample (1, i) * b.getSample (0, i + lag);
                if (v > bestV) { bestV = v; best = lag; }
            }
            return best;
        };

        juce::AudioBuffer<float> right90, front, back;
        render (90.0f, 0.0f, right90);
        const double ild = hfEnergyDb (right90, 1) - hfEnergyDb (right90, 0);
        const int lag = lagOfMaxXcorr (right90);
        const double expected = SolutionDSP::BinauralRenderer::itdSeconds (90.0) * fs;
        EXPECT (ild > 6.0, "source at +90 deg: right ear should be much brighter (ILD %.1f dB) at %.0f Hz", ild, fs);
        EXPECT (std::abs (lag - expected) <= 2.0, "source at +90 deg: left ear delay %d samples, expected ~%.1f at %.0f Hz", lag, expected, fs);

        render (0.0f, 0.0f, front);
        float maxDiff = 0.0f;
        for (int i = 0; i < front.getNumSamples(); ++i) maxDiff = std::max (maxDiff, std::abs (front.getSample (0, i) - front.getSample (1, i)));
        EXPECT (maxDiff < 1e-5f, "a source straight ahead should reach both ears identically (diff %g)", maxDiff);

        render (180.0f, 0.0f, back);
        EXPECT (hfEnergyDb (back, 0) < hfEnergyDb (front, 0) - 1.0, "a source behind should sound duller than in front at %.0f Hz", fs);
    }

    // Through the plugin: finite, no audio-thread allocation, and actually changes the image.
    SolutionAudioProcessor proc; proc.prepareToPlay (48000.0, 256);
    setParam (proc, "binaural_mode", 1.0f); setParam (proc, "stage_azimuth", 60.0f);
    juce::MidiBuffer midi; bool finite = true; int allocs = 0;
    for (int k = 0; k < 100; ++k)
    {
        juce::AudioBuffer<float> b (2, 256); fillSine (b, 48000.0, 2000.0, 0.2f, 0.0, k * 256);
        allocCount = 0; trackAllocs = true; proc.processBlock (b, midi); trackAllocs = false;
        if (k > 0) allocs += allocCount.load();
        for (int ch = 0; ch < 2; ++ch) for (int i = 0; i < 256; ++i) finite &= std::isfinite (b.getSample (ch, i));
        if (k == 99) EXPECT (blockRmsDb (b) > -40.0, "binaural mode went silent");
    }
    EXPECT (finite && allocs == 0, "binaural processing: finite=%d allocations=%d", (int) finite, allocs);
    std::printf ("  done\n");
}

static void testMixAssistant()
{
    std::printf ("== Mix Assistant\n");
    using namespace SolutionDSP;
    const double fs = 48000.0;
    juce::Random rnd (5);

    // White noise rises 1 dB per third-octave band; L=R has no side; L=-R is all side.
    {
        MixAnalyser an (fs);
        juce::AudioBuffer<float> b (2, (int) fs * 6);
        for (int i = 0; i < b.getNumSamples(); ++i) { const float v = rnd.nextFloat() * 0.4f - 0.2f; b.setSample (0, i, v); b.setSample (1, i, v); }
        an.addStereo (b.getReadPointer (0), b.getReadPointer (1), b.getNumSamples());
        const auto p = an.finish ("noise");
        const float slope = (p.midDb[27] - p.midDb[12]) / 15.0f;
        EXPECT (std::abs (slope - 1.0f) < 0.2f, "white noise should rise ~1 dB per third-octave band (got %.2f)", slope);
        EXPECT (p.widthDb() < -40.0f, "identical channels should have no side signal (width %.1f dB)", p.widthDb());
        EXPECT (std::abs (p.lufs - (-10.0f)) < 3.0f && p.valid, "noise loudness looks wrong (%.1f LUFS)", p.lufs);
    }

    // Reference track from a real WAV file.
    const auto wav = juce::File::getSpecialLocation (juce::File::tempDirectory).getChildFile ("solution_ref_test.wav");
    {
        juce::AudioBuffer<float> b (2, (int) fs * 8);
        for (int i = 0; i < b.getNumSamples(); ++i) { const float m = rnd.nextFloat() * 0.3f - 0.15f, sd = rnd.nextFloat() * 0.2f - 0.1f; b.setSample (0, i, m + sd); b.setSample (1, i, m - sd); }
        wav.deleteFile();
        std::unique_ptr<juce::FileOutputStream> os (wav.createOutputStream());
        std::unique_ptr<juce::AudioFormatWriter> w (juce::WavAudioFormat().createWriterFor (os.get(), fs, 2, 24, {}, 0));
        if (w != nullptr) { os.release(); w->writeFromAudioSampleBuffer (b, 0, b.getNumSamples()); }
    }
    juce::String err;
    const auto ref = analyseReferenceFile (wav, err);
    EXPECT (ref.valid && std::abs (ref.seconds - 8.0) < 0.1, "reference WAV analysis failed: %s", err.toRawUTF8());
    wav.deleteFile();
    EXPECT (! analyseReferenceFile (juce::File::getSpecialLocation (juce::File::tempDirectory).getChildFile ("nope.wav"), err).valid && err.isNotEmpty(), "missing file should give an error");

    // A dull, narrow, very dynamic mix vs that bright, wide, dense reference.
    SolutionAudioProcessor proc; proc.prepareToPlay (fs, 512);
    setParam (proc, "global_mix", 0.0f); setParam (proc, "stage_ceiling_guard", 0.0f);
    proc.assistant.reference = ref;
    proc.assistantStartListening();
    juce::MidiBuffer midi;
    float lp = 0.0f;
    for (int k = 0; k < (int) (fs * 8 / 512); ++k)
    {
        juce::AudioBuffer<float> b (2, 512);
        const float level = (k / 40) % 2 == 0 ? 0.3f : 0.03f;              // very dynamic
        for (int i = 0; i < 512; ++i) { lp += 0.08f * ((rnd.nextFloat() * 2.0f - 1.0f) - lp); b.setSample (0, i, level * lp); b.setSample (1, i, level * lp * 0.97f); }   // dull + narrow
        proc.processBlock (b, midi);
        if (k % 50 == 0) proc.assistantPoll();
    }
    proc.assistantPoll();
    const auto& sug = proc.assistant.comparison.suggestions;
    float elevation = 0, width = 0, glue = 0; bool hasE = false, hasW = false, hasG = false;
    for (const auto& sgn : sug)
    {
        if (sgn.paramId == "stage_elevation") { hasE = true; elevation = sgn.newValue; }
        if (sgn.paramId == "stage_width")     { hasW = true; width = sgn.newValue; }
        if (sgn.paramId == "glue_amount")     { hasG = true; glue = sgn.newValue; }
    }
    EXPECT (hasE && elevation > 10.0f, "dull mix: should suggest more air via Elevation (got %d / %.1f)", (int) hasE, elevation);
    EXPECT (hasW && width > 1.2f, "narrow mix: should suggest more width (got %d / %.2f)", (int) hasW, width);
    EXPECT (hasG && glue > 0.1f, "dynamic mix: should suggest Glue (got %d / %.2f)", (int) hasG, glue);
    EXPECT (proc.assistantApply (-1), "apply all did nothing");
    auto real = [&] (const char* id) { auto* p = proc.apvts.getParameter (id); return p->convertFrom0to1 (p->getValue()); };
    EXPECT (std::abs (real ("stage_width") - width) < 0.02f && std::abs (real ("glue_amount") - glue) < 0.02f, "apply didn't set the suggested values");

    // Genre targets exist and compare without crashing.
    for (const auto& g : genreTargetNames())
        EXPECT (genreTarget (g).valid, "genre target %s invalid", g.toRawUTF8());
    std::printf ("  done\n");
}

static void testStemFocus()
{
    std::printf ("== Stem Focus (drums / tonal / vocal split)\n");
    using SolutionDSP::StemSplitter;
    const double fs = 48000.0; const int bs = 300;   // odd block size on purpose
    const int D = StemSplitter::latency;

    auto run = [&] (StemSplitter::Mode mode, const juce::AudioBuffer<float>& in, juce::AudioBuffer<float>& focus, juce::AudioBuffer<float>& rest, int* allocs = nullptr)
    {
        StemSplitter sp; sp.prepare (fs, bs);
        focus.makeCopyOf (in); rest.setSize (2, in.getNumSamples()); rest.clear();
        for (int start = 0; start < in.getNumSamples(); start += bs)
        {
            const int n = std::min (bs, in.getNumSamples() - start);
            if (allocs) { allocCount = 0; trackAllocs = true; }
            sp.process (focus.getWritePointer (0) + start, focus.getWritePointer (1) + start, rest.getWritePointer (0) + start, rest.getWritePointer (1) + start, n, mode);
            if (allocs) { trackAllocs = false; *allocs += allocCount.load(); }
        }
    };
    auto energyDb = [] (const juce::AudioBuffer<float>& b, int from) {
        double e = 0; for (int ch = 0; ch < 2; ++ch) for (int i = from; i < b.getNumSamples(); ++i) e += (double) b.getSample (ch, i) * b.getSample (ch, i);
        return 10.0 * std::log10 (e + 1e-20);
    };

    // 1. Lossless: focus + rest == input delayed by exactly `latency`, in every mode.
    juce::Random rnd (21);
    juce::AudioBuffer<float> noise (2, (int) fs);
    for (int ch = 0; ch < 2; ++ch) for (int i = 0; i < noise.getNumSamples(); ++i) noise.setSample (ch, i, rnd.nextFloat() - 0.5f);
    for (auto mode : { StemSplitter::drums, StemSplitter::tonal, StemSplitter::vocal })
    {
        juce::AudioBuffer<float> f, r; int allocs = 0;
        run (mode, noise, f, r, &allocs);
        float err = 0.0f;
        for (int ch = 0; ch < 2; ++ch) for (int i = D; i < noise.getNumSamples(); ++i)
            err = std::max (err, std::abs (f.getSample (ch, i) + r.getSample (ch, i) - noise.getSample (ch, i - D)));
        EXPECT (err < 1e-5f, "mode %d: focus + rest differs from the input by %g", (int) mode, err);
        EXPECT (allocs == 0, "mode %d: %d allocations on the audio thread", (int) mode, allocs);
    }

    // 2. Drums vs tonal on a steady tone and on isolated clicks.
    juce::AudioBuffer<float> tone (2, (int) fs * 2), clicks (2, (int) fs * 2);
    fillSine (tone, fs, 440.0, 0.3f);
    clicks.clear();
    for (int i = 6000; i < clicks.getNumSamples(); i += 12000) for (int k = 0; k < 24; ++k) { const float v = 0.8f * std::exp (-k / 6.0f) * (k % 2 ? -1.0f : 1.0f); clicks.setSample (0, i + k, v); clicks.setSample (1, i + k, v); }
    juce::AudioBuffer<float> f, r;
    const int skip = D + 4096;
    run (StemSplitter::drums, tone, f, r);   const double toneInDrums = energyDb (f, skip) - energyDb (tone, skip);
    run (StemSplitter::drums, clicks, f, r); const double clicksInDrums = energyDb (f, skip) - energyDb (clicks, skip);
    run (StemSplitter::tonal, tone, f, r);   const double toneInTonal = energyDb (f, skip) - energyDb (tone, skip);
    run (StemSplitter::tonal, clicks, f, r); const double clicksInTonal = energyDb (f, skip) - energyDb (clicks, skip);
    std::printf ("  drums stem: clicks %.1f dB, tone %.1f dB | tonal stem: tone %.1f dB, clicks %.1f dB\n", clicksInDrums, toneInDrums, toneInTonal, clicksInTonal);
    EXPECT (clicksInDrums > -4.0 && toneInDrums < -15.0, "drums focus should take the clicks and leave the tone");
    EXPECT (toneInTonal > -1.0 && clicksInTonal < -6.0, "tonal focus should take the tone and leave the clicks");

    // 3. Vocal/centre: centred 500 Hz kept, hard-left 1200 Hz left out.
    juce::AudioBuffer<float> mixIn (2, (int) fs * 2);
    for (int i = 0; i < mixIn.getNumSamples(); ++i)
    {
        const float c = 0.3f * (float) std::sin (juce::MathConstants<double>::twoPi * 500.0 * i / fs);
        const float side = 0.3f * (float) std::sin (juce::MathConstants<double>::twoPi * 1200.0 * i / fs);
        mixIn.setSample (0, i, c + side); mixIn.setSample (1, i, c);
    }
    run (StemSplitter::vocal, mixIn, f, r);
    auto toneLevel = [&] (const juce::AudioBuffer<float>& b, int ch, double hz) {   // single-bin DFT
        std::complex<double> acc; const int start = skip, n = b.getNumSamples() - skip;
        for (int i = start; i < b.getNumSamples(); ++i) acc += (double) b.getSample (ch, i) * std::polar (1.0, -juce::MathConstants<double>::twoPi * hz * i / fs);
        return 20.0 * std::log10 (std::abs (acc) / n * 2.0 + 1e-12);
    };
    const double centreKept = toneLevel (f, 1, 500.0) - toneLevel (mixIn, 1, 500.0);
    const double sideLeaked = toneLevel (f, 0, 1200.0) - toneLevel (mixIn, 0, 1200.0);
    std::printf ("  vocal stem: centre tone %.1f dB, hard-panned tone %.1f dB\n", centreKept, sideLeaked);
    EXPECT (centreKept > -3.0 && sideLeaked < -12.0, "vocal/centre focus should keep the centred tone and drop the panned one");

    // 4. Plugin: reports the extra latency only while on, and stays aligned to it.
    SolutionAudioProcessor proc; proc.prepareToPlay (fs, 512);
    const int base = proc.getLatencySamples();
    setParam (proc, "stem_focus", 1.0f); setParam (proc, "global_mix", 0.0f); setParam (proc, "stage_ceiling_guard", 0.0f);
    juce::MidiBuffer midi; juce::AudioBuffer<float> b (2, 512);
    int found = -1;
    for (int k = 0; k < 12 && found < 0; ++k)
    {
        b.clear(); if (k == 0) { b.setSample (0, 0, 0.5f); b.setSample (1, 0, 0.5f); }
        proc.processBlock (b, midi);
        if (k == 0) proc.updateLatencyNow();          // the async update would do this on the message thread
        for (int i = 0; i < 512; ++i) if (std::abs (b.getSample (0, i)) > 0.25f) { found = k * 512 + i; break; }
    }
    EXPECT (proc.getLatencySamples() == base + D, "latency with Stem Focus on: %d, expected %d", proc.getLatencySamples(), base + D);
    EXPECT (found == proc.getLatencySamples(), "audio arrived after %d samples but %d was reported", found, proc.getLatencySamples());
    setParam (proc, "stem_focus", 0.0f); proc.processBlock (b, midi); proc.updateLatencyNow();
    EXPECT (proc.getLatencySamples() == base, "latency should drop back to %d when Stem Focus is off (got %d)", base, proc.getLatencySamples());
    std::printf ("  done\n");
}

static void testNeuralCharacter()
{
    std::printf ("== Neural Character models\n");
    using SolutionDSP::NeuralCharacter;
    const auto tmp = juce::File::getSpecialLocation (juce::File::tempDirectory).getChildFile ("solution_models_test");
    tmp.createDirectory();
    const auto half = tmp.getChildFile ("Half.json"), soft = tmp.getChildFile ("Soft.json"), bad = tmp.getChildFile ("Broken.json"), stereo = tmp.getChildFile ("TwoIn.json");
    half.replaceWithText (R"({"in_shape":[null,null,1],"samplerate":48000,"layers":[{"type":"dense","activation":"","shape":[null,null,1],"weights":[[[0.5]],[0.0]]}]})");
    soft.replaceWithText (R"({"in_shape":[null,null,1],"layers":[{"type":"dense","activation":"tanh","shape":[null,null,1],"weights":[[[2.0]],[0.0]]}]})");
    bad.replaceWithText ("{ this is not json");
    stereo.replaceWithText (R"({"in_shape":[null,null,2],"layers":[{"type":"dense","activation":"","shape":[null,null,1],"weights":[[[1.0],[1.0]],[0.0]]}]})");

    juce::String err;
    EXPECT (NeuralCharacter::load (half, err) != nullptr, "valid model failed to load: %s", err.toRawUTF8());
    err = {}; EXPECT (NeuralCharacter::load (bad, err) == nullptr && err.isNotEmpty(), "broken JSON should be rejected with a message");
    err = {}; EXPECT (NeuralCharacter::load (stereo, err) == nullptr && err.contains ("1 input"), "2-input model should be rejected");

    NeuralCharacter nc;
    juce::AudioBuffer<float> b (2, 256);
    auto runBlock = [&] (float drive, float amount) { fillSine (b, 48000.0, 300.0, 0.4f); allocCount = 0; trackAllocs = true; nc.process (b.getWritePointer (0), b.getWritePointer (1), 256, drive, amount); trackAllocs = false; return allocCount.load(); };

    nc.setModel (NeuralCharacter::load (half, err));
    int allocs = runBlock (0.0f, 1.0f);
    juce::AudioBuffer<float> ref (2, 256); fillSine (ref, 48000.0, 300.0, 0.4f);
    float maxErr = 0.0f; for (int i = 0; i < 256; ++i) maxErr = std::max (maxErr, std::abs (b.getSample (0, i) - 0.5f * ref.getSample (0, i)));
    EXPECT (maxErr < 1e-5f, "x0.5 model output wrong (err %g)", maxErr);
    EXPECT (std::abs (nc.getTrainedSampleRate() - 48000.0) < 1.0, "model sample rate not read");
    allocs += runBlock (6.0206f, 1.0f);   // +6 dB drive -> 0.5 * 2x = unity
    maxErr = 0.0f; for (int i = 0; i < 256; ++i) maxErr = std::max (maxErr, std::abs (b.getSample (1, i) - ref.getSample (1, i)));
    EXPECT (maxErr < 1e-4f, "drive into model wrong (err %g)", maxErr);
    allocs += runBlock (0.0f, 0.0f);
    maxErr = 0.0f; for (int i = 0; i < 256; ++i) maxErr = std::max (maxErr, std::abs (b.getSample (0, i) - ref.getSample (0, i)));
    EXPECT (maxErr == 0.0f, "amount 0 must be an exact bypass");

    nc.setModel (NeuralCharacter::load (soft, err));                 // live swap
    allocs += runBlock (0.0f, 1.0f);
    for (int i = 0; i < 256; ++i) maxErr = std::max (maxErr, std::abs (b.getSample (0, i) - std::tanh (2.0f * ref.getSample (0, i))));
    EXPECT (maxErr < 1e-4f && nc.getModelName() == "Soft", "model swap failed");
    EXPECT (allocs == 0, "Character processing / model swap allocated %d times on the audio thread", allocs);
    nc.housekeeping();
    nc.setModel (nullptr); runBlock (0.0f, 1.0f); nc.housekeeping();
    EXPECT (nc.getModelName().isEmpty(), "clearing the model failed");

    // Through the plugin: model chosen by name from the Models folder, restored with the session.
    const auto folder = NeuralCharacter::getModelsFolder();
    const bool folderExisted = folder.isDirectory();
    folder.createDirectory();
    const auto installed = folder.getChildFile ("SolutionTestHalf.json");
    half.copyFileTo (installed);
    SolutionAudioProcessor proc; proc.prepareToPlay (48000.0, 256);
    EXPECT (proc.setCharacterModel ("SolutionTestHalf").isEmpty(), "plugin failed to load a model from the Models folder");
    EXPECT (proc.setCharacterModel ("DoesNotExist").isNotEmpty(), "missing model should report an error");
    proc.setCharacterModel ("SolutionTestHalf");
    juce::MemoryBlock state; proc.getStateInformation (state);
    SolutionAudioProcessor reloaded; reloaded.setStateInformation (state.getData(), (int) state.getSize());
    EXPECT (reloaded.getCharacterModelName() == "SolutionTestHalf", "Character model not restored with the session");
    installed.deleteFile();
    if (! folderExisted) folder.deleteRecursively();
    tmp.deleteRecursively();
    std::printf ("  done\n");
}

struct HttpResult { int status = 0; juce::String body; };
static HttpResult http (int port, const juce::String& method, const juce::String& path, const juce::String& body = {}, const juce::String& token = {})
{
    juce::StreamingSocket s;
    HttpResult r;
    if (! s.connect ("127.0.0.1", port, 2000)) return r;
    juce::String req;
    req << method << " " << path << " HTTP/1.1\r\nHost: localhost\r\nContent-Type: application/json\r\nContent-Length: " << (int) body.getNumBytesAsUTF8() << "\r\n";
    if (token.isNotEmpty()) req << "Authorization: Bearer " << token << "\r\n";
    req << "\r\n" << body;
    s.write (req.toRawUTF8(), (int) req.getNumBytesAsUTF8());
    juce::MemoryBlock got; char buf[4096];
    while (s.waitUntilReady (true, 3000) > 0) { const int n = s.read (buf, sizeof (buf), false); if (n <= 0) break; got.append (buf, (size_t) n); }
    const auto text = got.toString();
    r.status = text.fromFirstOccurrenceOf (" ", false, false).getIntValue();
    r.body = text.fromFirstOccurrenceOf ("\r\n\r\n", false, false);
    return r;
}

static void testRemote()
{
    std::printf ("== Phone / tablet remote\n");
    SolutionAudioProcessor proc;
    proc.remoteExecutor = [] (std::function<void()> fn) { fn(); };    // run commands immediately in the test
    EXPECT (proc.startRemote ("127.0.0.1"), "remote server didn't start");
    auto* srv = proc.getRemote();
    const int port = srv->getPort();
    EXPECT (srv->getPairingCode().length() == 6, "pairing code should be 6 digits");

    EXPECT (http (port, "GET", "/").status == 200, "page not served");
    EXPECT (http (port, "GET", "/api/state").status == 401, "state must need pairing");
    EXPECT (http (port, "POST", "/api/param", R"({"id":"stage_width","value":2})", "0123456789abcdef0123456789abcdef").status == 401, "made-up token must be rejected");

    const auto paired = http (port, "POST", "/api/pair", "{\"code\":\"" + srv->getPairingCode() + "\"}");
    const auto token = juce::JSON::parse (paired.body).getProperty ("token", {}).toString();
    EXPECT (paired.status == 200 && token.length() == 32, "pairing with the right code failed (%d)", paired.status);
    EXPECT (srv->getConnectedDevices() == 1, "connected device count wrong");

    const auto state = http (port, "GET", "/api/state", {}, token);
    const auto json = juce::JSON::parse (state.body);
    EXPECT (state.status == 200 && json.getProperty ("params", {}).size() == proc.getParameters().size(), "state should list every parameter");

    auto realValue = [&] (const char* id) { auto* p = proc.apvts.getParameter (id); return p->convertFrom0to1 (p->getValue()); };
    EXPECT (http (port, "POST", "/api/param", R"({"id":"stage_width","value":1.5})", token).status == 200 && std::abs (realValue ("stage_width") - 1.5f) < 0.011f, "phone couldn't set a parameter");
    http (port, "POST", "/api/param", R"({"id":"stage_width","value":99})", token);
    EXPECT (std::abs (realValue ("stage_width") - 2.0f) < 0.011f, "out-of-range values must be clamped");
    EXPECT (http (port, "POST", "/api/param", R"({"id":"","value":1})", token).status == 400, "bad request should be rejected");
    http (port, "POST", "/api/preset", R"({"name":"Wide Chorus Lift"})", token);
    EXPECT (proc.presets.getCurrentPresetName() == "Wide Chorus Lift", "phone couldn't load a preset");
    EXPECT (http (port, "POST", "/api/param", juce::String::repeatedString ("x", 9000), token).status == 413, "oversized request must be refused");
    EXPECT (http (port, "POST", "/api/cmd", R"({"cmd":"keep"})", token).status == 200, "phone command route (The Crate swipe)");
    EXPECT (http (port, "POST", "/api/cmd", R"({"args":{}})", token).status == 400, "phone command without a name is refused");
    EXPECT (http (port, "POST", "/api/cmd", R"({"cmd":"keep"})", "0123456789abcdef0123456789abcdef").status == 401, "phone command needs pairing");
    {   // Skin Studio: a phone photo (base64 JPEG) becomes custom_<name>.jpg and the plugin switches to it.
        juce::Image img (juce::Image::RGB, 270, 160, true); juce::Graphics g (img); g.fillAll (juce::Colours::darkorange);
        juce::MemoryOutputStream jpg; juce::JPEGImageFormat fmt; fmt.writeImageToStream (img, jpg);
        juce::String bodyJson; bodyJson << "{\"name\":\"Test Skin!\",\"jpeg\":\"" << juce::Base64::toBase64 (jpg.getData(), jpg.getDataSize()) << "\",\"accent\":\"#ff6a1a\",\"accent2\":\"bad\"}";
        const auto r = http (port, "POST", "/api/skin", bodyJson, token);
        const auto file = SolutionVendor::userFolder ("Skins").getChildFile ("custom_testskin.jpg");
        const auto meta = juce::JSON::parse (SolutionVendor::userFolder ("Skins").getChildFile ("custom_skins.json"));
        EXPECT (r.status == 200 && file.existsAsFile() && proc.pendingSkin == "custom_testskin", "skin upload saved (%d) and queued", r.status);
        if (r.status != 200) std::printf ("  skin upload reply %d: %s\n", r.status, r.body.toRawUTF8());
        EXPECT (meta.isArray() && meta.size() > 0 && meta[0]["accent"].toString() == "#ff6a1a" && meta[0]["accent2"].toString() == "#38BDF8", "accent kept, bad colour replaced");
        EXPECT (http (port, "POST", "/api/skin", "{\"name\":\"x\",\"jpeg\":\"aGVsbG8=\"}", token).status == 400, "non-JPEG refused");
        file.deleteFile();
    }

    // Wrong codes: 5 strikes then a lockout (even the right code is refused for a minute).
    for (int i = 0; i < 5; ++i) http (port, "POST", "/api/pair", R"({"code":"000000"})");
    EXPECT (http (port, "POST", "/api/pair", "{\"code\":\"" + srv->getPairingCode() + "\"}").status == 429, "brute-force lockout not applied");

    proc.stopRemote();
    EXPECT (http (port, "GET", "/").status == 0, "server still answering after stop");
    std::printf ("  done\n");
}

static void testModeNotchSwitch()
{
    std::printf ("== 115 Hz mode notch: Off / On / Auto\n");
    juce::Random rnd (77);
    // Through a translation profile at 100% Room Matcher mix. Returns {level at 115 Hz, auto depth}.
    auto run = [&] (int mode, bool boomy, double probeHz)
    {
        SolutionAudioProcessor proc; proc.prepareToPlay (48000.0, 512);
        EXPECT (proc.apvts.getParameter ("mode_notch")->convertFrom0to1 (proc.apvts.getParameter ("mode_notch")->getValue()) == 2.0f, "notch should default to Auto");
        setParam (proc, "room_profile", 1.0f); setParam (proc, "room_match_mix", 1.0f);
        setParam (proc, "stage_ceiling_guard", 0.0f); setParam (proc, "mode_notch", (float) mode);
        juce::MidiBuffer midi; double db = 0.0; float depth = 0.0f; std::complex<double> acc115;
        // Pink-ish noise bed (balanced bass) plus, if boomy, a strong 115 Hz build-up. Measure a probe tone level.
        double b0 = 0, b1 = 0, b2 = 0;
        for (int k = 0; k < 150; ++k)
        {
            juce::AudioBuffer<float> b (2, 512), probe (2, 512);
            fillSine (probe, 48000.0, probeHz, 0.02f, 0.0, k * 512);
            for (int i = 0; i < 512; ++i)
            {
                const double w = rnd.nextFloat() * 2.0 - 1.0;          // Paul Kellet's cheap pink filter
                b0 = 0.99765 * b0 + w * 0.0990460; b1 = 0.96300 * b1 + w * 0.2965164; b2 = 0.57000 * b2 + w * 1.0526913;
                float v = (float) (0.02 * (b0 + b1 + b2 + w * 0.1848));
                if (boomy) v += 0.15f * (float) std::sin (juce::MathConstants<double>::twoPi * 115.0 * (k * 512 + i) / 48000.0);
                b.setSample (0, i, v + probe.getSample (0, i)); b.setSample (1, i, v + probe.getSample (1, i));
            }
            proc.processBlock (b, midi);
            if (k >= 100)    // level of the 115 Hz component itself (single-bin DFT over the last 50 blocks)
                for (int i = 0; i < 512; ++i) acc115 += (double) b.getSample (0, i) * std::polar (1.0, -juce::MathConstants<double>::twoPi * 115.0 * (k * 512 + i) / 48000.0);
            depth = proc.getAutoNotchDepth();
        }
        db = 20.0 * std::log10 (std::abs (acc115) / (50.0 * 512) * 2.0 + 1e-12);
        return std::pair<double, float> { db, depth };
    };
    const auto calm = run (2, false, 1000.0);
    const auto boom = run (2, true, 1000.0);
    std::printf ("  auto depth: balanced mix %.2f, 115 Hz build-up %.2f\n", calm.second, boom.second);
    EXPECT (calm.second < 0.15f, "auto notch should stay out of a balanced mix (depth %.2f)", calm.second);
    EXPECT (boom.second > 0.9f, "auto notch should fully engage on a 115 Hz build-up (depth %.2f)", boom.second);

    // Level of the 115 Hz boom itself: On and full Auto both cut it by the original 2.85 dB.
    const double off = run (0, true, 1000.0).first, on = run (1, true, 1000.0).first, autoLvl = boom.first;
    std::printf ("  115 Hz level: off %.2f dB, on %.2f dB, auto %.2f dB\n", off, on, autoLvl);
    EXPECT (std::abs ((off - on) - 2.85) < 0.3, "On should cut 115 Hz by 2.85 dB (got %.2f)", off - on);
    EXPECT (std::abs (autoLvl - on) < 0.3, "Auto at full depth should match On at 115 Hz (%.2f vs %.2f dB)", autoLvl, on);
    std::printf ("  done\n");
}

static double toneDb (const juce::AudioBuffer<float>& b, int ch, double hz, double fs, int from)
{
    std::complex<double> acc; const int n = b.getNumSamples() - from;
    for (int i = from; i < b.getNumSamples(); ++i) acc += (double) b.getSample (ch, i) * std::polar (1.0, -juce::MathConstants<double>::twoPi * hz * i / fs);
    return 20.0 * std::log10 (std::abs (acc) / n * 2.0 + 1e-12);
}

static void testProTricks()
{
    std::printf ("== Pro Tricks\n");
    using namespace SolutionDSP;
    const double fs = 48000.0; const int bs = 480;
    juce::MidiBuffer midi; juce::Random rnd (99);

    // Run a processor over `seconds` of generated audio; returns the last second.
    auto render = [&] (SolutionAudioProcessor& proc, double seconds, std::function<void (juce::AudioBuffer<float>&, int)> gen)
    {
        const int blocks = (int) (seconds * fs / bs);
        juce::AudioBuffer<float> tail (2, (int) fs);
        for (int k = 0; k < blocks; ++k)
        {
            juce::AudioBuffer<float> b (2, bs); gen (b, k * bs); proc.processBlock (b, midi);
            const int pos = k * bs - (blocks * bs - (int) fs);
            if (pos >= 0) for (int ch = 0; ch < 2; ++ch) tail.copyFrom (ch, pos, b, ch, 0, bs);
        }
        return tail;
    };
    auto noise = [&] (juce::AudioBuffer<float>& b, int) { for (int ch = 0; ch < 2; ++ch) for (int i = 0; i < b.getNumSamples(); ++i) b.setSample (ch, i, 0.1f * (rnd.nextFloat() * 2 - 1)); };

    // A/B: processed is +6 dB louder; the loudness-matched original must play at the processed level.
    {
        SolutionAudioProcessor proc; proc.prepareToPlay (fs, bs);
        setParam (proc, "stage_ms_mid", 6.0f); setParam (proc, "stage_ms_side", 6.0f); setParam (proc, "stage_ceiling_guard", 0.0f);
        const double processedDb = blockRmsDb (render (proc, 5.0, noise));
        setParam (proc, "ab_bypass", 1.0f);
        const double originalDb = blockRmsDb (render (proc, 4.0, noise));
        std::printf ("  A/B: processed %.1f dB, matched original %.1f dB (match %+.1f dB)\n", processedDb, originalDb, proc.abMatchDb.load());
        EXPECT (proc.abMatchDb.load() > 4.0f && proc.abMatchDb.load() < 8.0f, "A/B match should be about +6 dB (got %.1f)", proc.abMatchDb.load());
        EXPECT (std::abs (processedDb - originalDb) < 1.5, "A/B original should play as loud as the processed sound");
    }
    // Delta: with Global Wet/Dry at 0 nothing changes, so Delta must be silent.
    {
        SolutionAudioProcessor proc; proc.prepareToPlay (fs, bs);
        setParam (proc, "global_mix", 0.0f); setParam (proc, "delta_listen", 1.0f);
        EXPECT (blockRmsDb (render (proc, 1.0, noise)) < -90.0, "Delta should be silent when the module changes nothing");
    }
    // Mono the lows: 45 Hz in the left only becomes centred (crossover at 150 Hz); 3 kHz in the left stays left.
    {
        SolutionAudioProcessor proc; proc.prepareToPlay (fs, bs);
        setParam (proc, "global_mix", 0.0f); setParam (proc, "stage_ceiling_guard", 0.0f); setParam (proc, "mono_lows_hz", 150.0f);
        auto tail = render (proc, 2.0, [&] (juce::AudioBuffer<float>& b, int off) {
            for (int i = 0; i < b.getNumSamples(); ++i) {
                const double t = (off + i) / fs;
                b.setSample (0, i, (float) (0.3 * std::sin (juce::MathConstants<double>::twoPi * 45 * t) + 0.3 * std::sin (juce::MathConstants<double>::twoPi * 3000 * t)));
                b.setSample (1, i, 0.0f); } });
        const double lowL = toneDb (tail, 0, 45, fs, 0), lowR = toneDb (tail, 1, 45, fs, 0), hiR = toneDb (tail, 1, 3000, fs, 0), hiL = toneDb (tail, 0, 3000, fs, 0);
        EXPECT (std::abs (lowL - lowR) < 0.5, "45 Hz should be equal in both channels (L %.1f / R %.1f dB)", lowL, lowR);
        EXPECT (hiL - hiR > 40.0, "3 kHz should stay in the left channel only (L %.1f / R %.1f dB)", hiL, hiR);
    }
    // Phase Guard: an anti-phase mix (cancels in mono) gets its width pulled back.
    {
        SolutionAudioProcessor proc; proc.prepareToPlay (fs, bs);
        setParam (proc, "global_mix", 0.0f); setParam (proc, "stage_ceiling_guard", 0.0f); setParam (proc, "phase_guard", 1.0f);
        auto tail = render (proc, 2.0, [&] (juce::AudioBuffer<float>& b, int) { for (int i = 0; i < b.getNumSamples(); ++i) { const float m = 0.03f * (rnd.nextFloat() * 2 - 1), sd = 0.1f * (rnd.nextFloat() * 2 - 1); b.setSample (0, i, m + sd); b.setSample (1, i, m - sd); } });
        double sll = 0, srr = 0, slr = 0;
        for (int i = 0; i < tail.getNumSamples(); ++i) { const double l = tail.getSample (0, i), r = tail.getSample (1, i); sll += l * l; srr += r * r; slr += l * r; }
        const double corr = slr / std::sqrt (sll * srr);
        std::printf ("  Phase Guard: correlation %.2f (input about -0.8), width %.1f dB\n", corr, proc.guardDb.load());
        EXPECT (corr > -0.2 && proc.guardDb.load() < -3.0f, "Phase Guard should pull an out-of-phase mix back toward mono-safe");
    }
    // Smooth: harsh material is tamed, dull material untouched.
    {
        Smoother sm; sm.prepare (fs);
        juce::AudioBuffer<float> harsh (2, (int) fs), dull (2, (int) fs);
        BandPass emph; emph.set (fs, 6500.0, 1.0); Biquad lp; lp.lowPass (fs, 1500.0);
        for (int i = 0; i < (int) fs; ++i) { const double w = rnd.nextFloat() * 2 - 1; const float h = (float) (0.05 * w + 0.4 * emph.run (w)), d = (float) (0.3 * lp.run (w)); harsh.setSample (0, i, h); harsh.setSample (1, i, h); dull.setSample (0, i, d); dull.setSample (1, i, d); }
        sm.process (harsh.getWritePointer (0), harsh.getWritePointer (1), harsh.getNumSamples(), 1.0f);
        const float harshCut = sm.getReductionDb();
        sm.reset(); sm.process (dull.getWritePointer (0), dull.getWritePointer (1), dull.getNumSamples(), 1.0f);
        std::printf ("  Smooth: harsh cut %.1f dB, dull cut %.1f dB\n", harshCut, sm.getReductionDb());
        EXPECT (harshCut < -3.0f && sm.getReductionDb() > -0.5f, "Smooth should act on harsh material only");
    }
    // Phone Bass: a 60 Hz note gains audible harmonics (180 Hz) only when on.
    {
        PhoneBass pb; pb.prepare (fs);
        juce::AudioBuffer<float> on (2, (int) fs), off (2, (int) fs);
        fillSine (on, fs, 60.0, 0.3f); fillSine (off, fs, 60.0, 0.3f);
        pb.process (on.getWritePointer (0), on.getWritePointer (1), on.getNumSamples(), 1.0f);
        const double h3on = toneDb (on, 0, 180.0, fs, 4800), h3off = toneDb (off, 0, 180.0, fs, 4800);
        std::printf ("  Phone Bass: 180 Hz harmonic %.1f dB (off: %.1f dB)\n", h3on, h3off);
        EXPECT (h3on > -30.0 && h3on - h3off > 40.0, "Phone Bass should add harmonics of the bass");
    }
    // Streaming preview maths.
    {
        const auto& sv = streamingServices();
        EXPECT (std::abs (streamingGainDb (sv[0], -8.0f, -0.5f) + 6.0f) < 0.01f, "Spotify should turn a -8 LUFS master down 6 dB");
        EXPECT (std::abs (streamingGainDb (sv[0], -20.0f, -6.0f) - 5.0f) < 0.01f, "Spotify should turn a quiet master up only to -1 dBTP (5 dB)");
        EXPECT (streamingGainDb (sv[2], -20.0f, -6.0f) == 0.0f, "YouTube never turns quiet tracks up");
        EXPECT (std::abs (streamingGainDb (sv[1], -20.0f, -2.0f) - 1.0f) < 0.01f, "Apple Music limited by peak headroom");
        EXPECT (streamingGainDb (sv[0], -20.0f, 0.0f) == 0.0f, "quiet but peaky track must not be turned down");
    }
    // Auto gain stage: -30 dBFS input -> +12 dB in, -12 dB out.
    {
        SolutionAudioProcessor proc; proc.prepareToPlay (fs, bs);
        proc.startAutoGainStage();
        render (proc, 3.5, [&] (juce::AudioBuffer<float>& b, int off) { fillSine (b, fs, 440.0, 0.04472f, 0.0, off); });   // -30 dBFS RMS
        EXPECT (proc.pollAutoGainStage(), "auto gain stage didn't finish");
        auto realValue = [&] (const char* id) { auto* q = proc.apvts.getParameter (id); return q->convertFrom0to1 (q->getValue()); };
        EXPECT (std::abs (realValue ("trim_in_db") - 12.0f) < 0.3f && std::abs (realValue ("trim_out_db") + 12.0f) < 0.3f,
                "auto gain stage set %.1f / %.1f dB (expected +12 / -12)", realValue ("trim_in_db"), realValue ("trim_out_db"));
    }
    std::printf ("  done\n");
}

static void testListeningRooms()
{
    std::printf ("== Listening Room library\n");
    using namespace SolutionDSP;
    const auto& rooms = listeningRooms();
    EXPECT (rooms.size() >= 20, "expected 20+ rooms, got %d", (int) rooms.size());
    juce::Random rnd (31);
    for (double fs : { 48000.0, 96000.0 })
        for (int idx = 0; idx < (int) rooms.size(); ++idx)
        {
            ListeningRoomSim sim; sim.prepare (fs);
            const int bs = 256, total = (int) (fs * 1.0), tailLen = (int) (fs * (rooms[(size_t) idx].rt60 * 1.6 + 0.6));
            juce::AudioBuffer<float> b (2, bs);
            bool finite = true, mono = true; int allocs = 0; double energy = 0, tailEnergy = 0;
            for (int pos = 0; pos < total + tailLen; pos += bs)
            {
                for (int ch = 0; ch < 2; ++ch) for (int i = 0; i < bs; ++i) b.setSample (ch, i, pos < total ? 0.1f * (rnd.nextFloat() * 2 - 1) : 0.0f);
                allocCount = 0; trackAllocs = true;
                sim.process (b.getWritePointer (0), b.getWritePointer (1), bs, idx);
                trackAllocs = false; allocs += allocCount.load();
                for (int i = 0; i < bs; ++i)
                {
                    const float l = b.getSample (0, i), r = b.getSample (1, i);
                    finite &= std::isfinite (l) && std::isfinite (r);
                    const bool strictMono = rooms[(size_t) idx].mono && rooms[(size_t) idx].length <= 0.0f;   // in a room, reflections reach each ear differently
                    if (strictMono && pos > (int) (0.02 * fs)) mono &= std::abs (l - r) < 1e-6f;
                    if (pos < total) energy += (double) l * l; else if (pos + bs >= total + tailLen) tailEnergy += (double) l * l;
                }
            }
            const char* nm = rooms[(size_t) idx].name;
            EXPECT (finite, "%s @ %.0f: NaN/inf", nm, fs);
            EXPECT (allocs == 0, "%s @ %.0f: %d allocations on the audio thread", nm, fs, allocs);
            EXPECT (10 * std::log10 (energy / total + 1e-20) > -40.0, "%s @ %.0f: nearly silent", nm, fs);
            EXPECT (10 * std::log10 (tailEnergy / bs + 1e-30) < -90.0, "%s @ %.0f: reverb didn't decay", nm, fs);
            if (rooms[(size_t) idx].mono && rooms[(size_t) idx].length <= 0.0f) EXPECT (mono, "%s should be mono", nm);
        }

    auto find = [&] (const char* name) { for (int i = 0; i < (int) rooms.size(); ++i) if (juce::String (rooms[(size_t) i].name) == name) return i; return -1; };
    const double fs = 48000.0;
    auto toneThrough = [&] (int idx, double hz) {
        ListeningRoomSim sim; sim.prepare (fs);
        juce::AudioBuffer<float> b (2, (int) fs); fillSine (b, fs, hz, 0.1f);
        sim.process (b.getWritePointer (0), b.getWritePointer (1), b.getNumSamples(), idx);
        return toneDb (b, 0, hz, fs, 4800);
    };
    const int phone = find ("Phone Speaker");
    EXPECT (phone >= 0 && toneThrough (phone, 2000) - toneThrough (phone, 100) > 15.0, "phone speaker should lose its deep bass");
    const int sub = find ("Car - SUV with Subwoofer");
    EXPECT (sub >= 0 && toneThrough (sub, 45) - toneThrough (sub, 1000) > 6.0, "SUV subwoofer should boost the low end");

    // Reverb length: a cathedral rings far longer than a vocal booth.
    auto tailAfter = [&] (int idx, double seconds) {
        ListeningRoomSim sim; sim.prepare (fs);
        juce::AudioBuffer<float> b (2, (int) (fs * (seconds + 0.6)));
        b.clear(); for (int i = 0; i < 2400; ++i) { const float v = rnd.nextFloat() * 2 - 1; b.setSample (0, i, v); b.setSample (1, i, v); }
        sim.process (b.getWritePointer (0), b.getWritePointer (1), b.getNumSamples(), idx);
        double e = 0; for (int i = (int) (fs * seconds); i < (int) (fs * (seconds + 0.1)); ++i) e += (double) b.getSample (0, i) * b.getSample (0, i);
        return 10 * std::log10 (e + 1e-30);
    };
    const double cathedral = tailAfter (find ("Church / Cathedral"), 1.0), booth = tailAfter (find ("Vocal Booth"), 1.0);
    std::printf ("  energy 1 s after a burst: cathedral %.0f dB, vocal booth %.0f dB\n", cathedral, booth);
    EXPECT (cathedral - booth > 40.0, "a cathedral should ring much longer than a vocal booth");

    // Switching rooms while audio plays: no blow-ups, no big jumps.
    {
        ListeningRoomSim sim; sim.prepare (fs);
        juce::AudioBuffer<float> b (2, 256); float maxJump = 0, last = 0; bool finite = true;
        for (int k = 0; k < 400; ++k)
        {
            fillSine (b, fs, 220.0, 0.2f, 0.0, k * 256);
            sim.process (b.getWritePointer (0), b.getWritePointer (1), 256, (k / 20) % ((int) rooms.size() + 1) - 1);
            for (int i = 0; i < 256; ++i) { const float v = b.getSample (0, i); finite &= std::isfinite (v); maxJump = std::max (maxJump, std::abs (v - last)); last = v; }
        }
        EXPECT (finite && maxJump < 0.3f, "room switching produced a jump of %.2f", maxJump);
    }

    // Through the plugin.
    SolutionAudioProcessor proc; proc.prepareToPlay (fs, 512);
    setParam (proc, "listen_room", (float) (find ("Mono Check") + 1));
    juce::MidiBuffer midi; juce::AudioBuffer<float> b (2, 512);
    for (int k = 0; k < 20; ++k) { for (int i = 0; i < 512; ++i) { b.setSample (0, i, 0.2f * (float) std::sin (0.05 * (k * 512 + i))); b.setSample (1, i, 0.0f); } proc.processBlock (b, midi); }
    float diff = 0; for (int i = 0; i < 512; ++i) diff = std::max (diff, std::abs (b.getSample (0, i) - b.getSample (1, i)));
    EXPECT (diff < 1e-4f, "plugin Listening Room 'Mono Check' isn't mono (diff %g)", diff);
    std::printf ("  done\n");
}

static void testUnmask()
{
    std::printf ("== Unmask (frequency-specific make-room)\n");
    const double fs = 48000.0; const int bs = 480;
    juce::MidiBuffer midi; juce::Random rnd (4);
    auto run = [&] (int musicRole, int musicGroup, bool vocalLoud)
    {
        SolutionAudioProcessor vocal, music;
        for (auto* p : { &vocal, &music }) { p->prepareToPlay (fs, bs); setParam (*p, "global_mix", 0.0f); setParam (*p, "stage_ceiling_guard", 0.0f); }
        setParam (vocal, "link_group", 1.0f); setParam (vocal, "unmask_role", 1.0f);
        setParam (music, "link_group", (float) musicGroup); setParam (music, "unmask_role", (float) musicRole); setParam (music, "unmask_depth", 9.0f);
        juce::AudioBuffer<float> tail (2, (int) fs);
        for (int k = 0; k < (int) (3 * fs / bs); ++k)
        {
            juce::AudioBuffer<float> v (2, bs), m (2, bs);
            fillSine (v, fs, 1100.0, vocalLoud ? 0.3f : 0.0f, 0.0, k * bs);         // the "vocal" lives at 1.1 kHz
            for (int i = 0; i < bs; ++i) { const double t = (k * bs + i) / fs;       // the "music": tones at 220 Hz and 1.1 kHz
                const float x = (float) (0.1 * std::sin (juce::MathConstants<double>::twoPi * 220 * t) + 0.1 * std::sin (juce::MathConstants<double>::twoPi * 1100 * t));
                m.setSample (0, i, x); m.setSample (1, i, x); }
            vocal.processBlock (v, midi); music.processBlock (m, midi);
            const int pos = k * bs - (int) (2 * fs);
            if (pos >= 0) for (int ch = 0; ch < 2; ++ch) tail.copyFrom (ch, pos, m, ch, 0, bs);
        }
        return std::pair<double, double> { toneDb (tail, 0, 1100, fs, 0), toneDb (tail, 0, 220, fs, 0) };
    };
    const auto base = run (0, 1, true), room = run (2, 1, true), quiet = run (2, 1, false), otherGroup = run (2, 2, true);
    std::printf ("  music @1.1 kHz: %.1f dB normally, %.1f dB making room | @220 Hz: %.1f -> %.1f dB\n", base.first, room.first, base.second, room.second);
    EXPECT (base.first - room.first > 6.0, "make-room should dip 1.1 kHz under the priority (dipped %.1f dB)", base.first - room.first);
    EXPECT (std::abs (base.second - room.second) < 1.0, "220 Hz should be left alone (changed %.1f dB)", base.second - room.second);
    EXPECT (std::abs (quiet.first - base.first) < 0.3, "no dip when the priority is silent");
    EXPECT (std::abs (otherGroup.first - base.first) < 0.3, "a different group must not be affected");
    std::printf ("  done\n");
}

static void testAutoAlign()
{
    std::printf ("== Auto-Align (time + polarity between mics)\n");
    const double fs = 48000.0; const int bs = 512;
    juce::MidiBuffer midi; juce::Random rnd (12);
    // A shared "drum" source; the follower mic hears it `offset` samples later (negative = earlier), maybe inverted.
    auto scenario = [&] (int offset, bool inverted)
    {
        SolutionAudioProcessor ref, fol;
        for (auto* p : { &ref, &fol }) { p->prepareToPlay (fs, bs); setParam (*p, "global_mix", 0.0f); setParam (*p, "stage_ceiling_guard", 0.0f); setParam (*p, "link_group", 3.0f); }
        setParam (ref, "align_role", 1.0f); setParam (fol, "align_role", 2.0f);
        std::vector<float> src ((size_t) (fs * 4));
        for (size_t i = 0; i < src.size(); ++i) src[i] = (i % 6000 < 800 ? 0.6f : 0.05f) * (rnd.nextFloat() * 2 - 1);   // hits + bleed
        auto sample = [&] (long long i) { return (i >= 0 && i < (long long) src.size()) ? src[(size_t) i] : 0.0f; };
        auto feed = [&] (int blocks, long long start, double& coherence)
        {
            double eSum = 0, eA = 0, eB = 0;
            for (int k = 0; k < blocks; ++k)
            {
                juce::AudioBuffer<float> a (2, bs), b (2, bs);
                for (int i = 0; i < bs; ++i)
                {
                    const long long t = start + (long long) k * bs + i;
                    const float x = sample (t), y = (inverted ? -1.0f : 1.0f) * sample (t - offset);
                    a.setSample (0, i, x); a.setSample (1, i, x); b.setSample (0, i, y); b.setSample (1, i, y);
                }
                ref.processBlock (a, midi); fol.processBlock (b, midi);
                for (int i = 0; i < bs; ++i) { const double s = a.getSample (0, i) + b.getSample (0, i); eSum += s * s; eA += (double) a.getSample (0, i) * a.getSample (0, i); eB += (double) b.getSample (0, i) * b.getSample (0, i); }
            }
            coherence = eSum / (2 * (eA + eB) + 1e-20);      // 1.0 = perfectly aligned & same polarity
        };
        double before = 0, after = 0;
        feed (100, 0, before);
        const auto msg = fol.alignNow();
        ref.pollAlignRequests(); fol.pollAlignRequests();
        feed (100, 100LL * bs, after);
        auto realValue = [&] (SolutionAudioProcessor& p, const char* id) { auto* q = p.apvts.getParameter (id); return q->convertFrom0to1 (q->getValue()); };
        std::printf ("  offset %+d%s: %s | coherence %.2f -> %.2f (ref delay %.3f ms, follower delay %.3f ms)\n", offset, inverted ? " inverted" : "", msg.toRawUTF8(),
                     before, after, realValue (ref, "align_delay_ms"), realValue (fol, "align_delay_ms"));
        return after;
    };
    EXPECT (scenario (37, false) > 0.97, "follower 37 samples late: should end up coherent");
    EXPECT (scenario (-23, true) > 0.97, "follower 23 samples early and inverted: should end up coherent");
    EXPECT (scenario (0, true) > 0.97, "polarity-only problem should be fixed");

    SolutionAudioProcessor lonely; lonely.prepareToPlay (fs, bs);
    setParam (lonely, "link_group", 1.0f); setParam (lonely, "align_role", 2.0f);
    juce::AudioBuffer<float> b (2, bs); b.clear(); lonely.processBlock (b, midi);
    EXPECT (lonely.alignNow().contains ("No reference"), "aligning without a reference should explain why");
    std::printf ("  done\n");
}

static void testSafeBounce()
{
    std::printf ("== Safe Bounce / monitoring warnings\n");
    const double fs = 48000.0; const int bs = 512;
    juce::MidiBuffer midi;
    auto render = [&] (bool monitorsOn, bool offline, bool safeBounce)
    {
        SolutionAudioProcessor proc; proc.prepareToPlay (fs, bs);
        proc.setNonRealtime (offline);
        setParam (proc, "safe_bounce", safeBounce ? 1.0f : 0.0f);
        if (monitorsOn) { setParam (proc, "ab_bypass", 1.0f); setParam (proc, "listen_room", 11.0f); setParam (proc, "stream_preview", 1.0f); setParam (proc, "room_correct_on", 1.0f); }
        juce::Random rnd (8); juce::AudioBuffer<float> all (2, bs * 200);
        for (int k = 0; k < 200; ++k)
        {
            juce::AudioBuffer<float> b (2, bs);
            for (int ch = 0; ch < 2; ++ch) for (int i = 0; i < bs; ++i) b.setSample (ch, i, 0.2f * (rnd.nextFloat() * 2 - 1));
            proc.processBlock (b, midi);
            for (int ch = 0; ch < 2; ++ch) all.copyFrom (ch, k * bs, b, ch, 0, bs);
        }
        return std::pair<juce::AudioBuffer<float>, int> { all, proc.getMonitorMask() };
    };
    auto maxDiff = [] (const juce::AudioBuffer<float>& a, const juce::AudioBuffer<float>& b) {
        float d = 0; for (int ch = 0; ch < 2; ++ch) for (int i = 0; i < a.getNumSamples(); ++i) d = std::max (d, std::abs (a.getSample (ch, i) - b.getSample (ch, i))); return d; };

    const auto clean = render (false, true, true), forgot = render (true, true, true);
    EXPECT (maxDiff (clean.first, forgot.first) == 0.0f, "offline bounce with monitoring tools left on should be identical to a clean bounce (diff %g)", maxDiff (clean.first, forgot.first));
    EXPECT ((forgot.second & SolutionAudioProcessor::monitorAutoBypassMask) != 0, "monitoring tools should still be reported (for the warning)");
    const auto noSafety = render (true, true, false), live = render (true, false, true);
    EXPECT (maxDiff (clean.first, noSafety.first) > 1e-3f, "with Safe Bounce off the tools should stay active");
    EXPECT (maxDiff (clean.first, live.first) > 1e-3f, "during normal playback the tools must work");

    // One click: this module, and every module in the session.
    SolutionAudioProcessor a, b; a.prepareToPlay (fs, bs); b.prepareToPlay (fs, bs);
    setParam (a, "delta_listen", 1.0f); setParam (b, "listen_room", 5.0f); setParam (b, "ab_bypass", 1.0f);
    juce::AudioBuffer<float> buf (2, bs); buf.clear(); a.processBlock (buf, midi); buf.clear(); b.processBlock (buf, midi);
    EXPECT (a.getSessionMonitorCount() == 1, "module A should see that one other module has monitoring on");
    a.turnOffMonitoringEverywhere();
    b.pollSessionRequests();
    buf.clear(); a.processBlock (buf, midi); buf.clear(); b.processBlock (buf, midi);
    EXPECT ((a.getMonitorMask() & SolutionAudioProcessor::monitorAutoBypassMask) == 0 && (b.getMonitorMask() & SolutionAudioProcessor::monitorAutoBypassMask) == 0,
            "TURN ALL OFF IN EVERY MODULE didn't clear everything (A %d, B %d)", a.getMonitorMask(), b.getMonitorMask());
    std::printf ("  done\n");
}

static void testStageEngine()
{
    std::printf ("== 3D stage engine: distance, motion paths, cross-track moves\n");
    using namespace SolutionDSP;
    const double fs = 48000.0;
    // Distance: transparent at the 2 m reference, -6 dB at 4 m, darker and roomier far away.
    auto through = [&] (float metres, double hz, bool tailOnly)
    {
        DistanceStage d; d.prepare (fs);
        juce::AudioBuffer<float> b (2, (int) fs * 2);
        fillSine (b, fs, hz, 0.2f);
        if (tailOnly) for (int ch = 0; ch < 2; ++ch) b.clear (ch, (int) fs, (int) fs);
        d.process (b.getWritePointer (0), b.getWritePointer (1), b.getNumSamples(), metres);
        if (tailOnly) { double e = 0; for (int i = (int) (fs * 1.2); i < (int) (fs * 1.4); ++i) e += (double) b.getSample (0, i) * b.getSample (0, i); return 10 * std::log10 (e / (0.2 * fs) + 1e-30); }
        return toneDb (b, 0, hz, fs, (int) (fs * 0.5));
    };
    {
        DistanceStage d; d.prepare (fs);
        juce::AudioBuffer<float> b (2, 4096), ref (2, 4096); fillSine (b, fs, 440.0, 0.3f); ref.makeCopyOf (b);
        d.process (b.getWritePointer (0), b.getWritePointer (1), 4096, 2.0f);
        float diff = 0; for (int i = 0; i < 4096; ++i) diff = std::max (diff, std::abs (b.getSample (0, i) - ref.getSample (0, i)));
        EXPECT (diff == 0.0f, "2 m must be exactly transparent (diff %g)", diff);
    }
    const double at2 = through (2.0f, 1000.0, false), at4 = through (4.0f, 1000.0, false);
    EXPECT (std::abs ((at2 - at4) - 6.0) < 1.0, "doubling distance should drop ~6 dB (got %.1f)", at2 - at4);
    const double tilt2 = through (2.0f, 500.0, false) - through (2.0f, 8000.0, false), tilt30 = through (30.0f, 500.0, false) - through (30.0f, 8000.0, false);
    EXPECT (tilt30 - tilt2 > 6.0, "far away should lose high frequencies (extra loss %.1f dB)", tilt30 - tilt2);
    const double roomNear = through (2.0f, 1000.0, true), roomFar = through (20.0f, 1000.0, true);
    std::printf ("  distance: 4 m %.1f dB, 30 m extra HF loss %.1f dB, room tail far %.0f dB vs near %.0f dB\n", at4 - at2, tilt30 - tilt2, roomFar, roomNear);
    EXPECT (roomFar > roomNear + 40.0, "more room sound should be heard far away");

    // Motion: a 4-point loop is followed in order; host sync maps song position to the loop.
    MotionPlayer mp;
    mp.setPath ({ { 0, 0, 2 }, { 90, 0, 2 }, { 180, 0, 2 }, { -90, 0, 2 } });
    MotionPoint at;
    EXPECT (mp.evaluate (0.0, at) && std::abs (at.az) < 1.0f, "phase 0 should be at the first point (az %.1f)", at.az);
    mp.evaluate (0.25, at); EXPECT (std::abs (at.az - 90.0f) < 1.0f, "phase 0.25 should be at +90 (az %.1f)", at.az);
    mp.evaluate (0.5, at);  EXPECT (std::abs (std::abs (at.az) - 180.0f) < 1.0f, "phase 0.5 should be behind (az %.1f)", at.az);
    mp.evaluate (0.125, at); EXPECT (at.az > 20.0f && at.az < 70.0f && std::abs (at.dist - 2.0f) < 0.6f, "between points should glide smoothly (az %.1f, d %.2f)", at.az, at.dist);
    EXPECT (std::abs (MotionPlayer::phaseFor (true, 6.0, 4.0, 1.0, 0.0) - 1.5) < 1e-9, "host sync: beat 6 in a 1-bar loop is phase 1.5");

    SolutionAudioProcessor proc; proc.prepareToPlay (fs, 512);
    proc.setMotionPath ({ { -90, 0, 3 }, { 0, 30, 3 }, { 90, 0, 3 }, { 0, -10, 3 } });
    setParam (proc, "motion_on", 1.0f); setParam (proc, "motion_rate", 0.0f);   // 1/4 bar = 0.5 s at 120 BPM
    juce::MidiBuffer midi; float minAz = 999, maxAz = -999;
    for (int k = 0; k < 60; ++k) { juce::AudioBuffer<float> b (2, 512); fillSine (b, fs, 300.0, 0.1f, 0.0, k * 512); proc.processBlock (b, midi);
                                   minAz = std::min (minAz, proc.animAz.load()); maxAz = std::max (maxAz, proc.animAz.load()); }
    EXPECT (minAz < -60.0f && maxAz > 60.0f, "the sound should travel along the path (az %.0f..%.0f)", minAz, maxAz);
    juce::MemoryBlock state; proc.getStateInformation (state);
    SolutionAudioProcessor reloaded; reloaded.setStateInformation (state.getData(), (int) state.getSize());
    EXPECT (reloaded.getMotionPath().size() == 4, "motion path not saved with the session");

    // Dragging another track's orb on my stage moves that track.
    SolutionAudioProcessor a, b2; a.prepareToPlay (fs, 512); b2.prepareToPlay (fs, 512);
    EXPECT (a.requestParamOnSlot (b2.getRackSlot(), "stage_distance", 10.0f) && a.requestParamOnSlot (b2.getRackSlot(), "stage_azimuth", -45.0f), "move request refused");
    b2.pollSessionRequests();
    auto realValue = [&] (SolutionAudioProcessor& pr, const char* id) { auto* q = pr.apvts.getParameter (id); return q->convertFrom0to1 (q->getValue()); };
    EXPECT (std::abs (realValue (b2, "stage_distance") - 10.0f) < 0.05f && std::abs (realValue (b2, "stage_azimuth") + 45.0f) < 0.2f, "the other track didn't move");
    std::printf ("  done\n");
}

static void testDqs()
{
    std::printf ("== DQS (dynamic quality scaling)\n");
    using namespace SolutionDSP;
    const double fs = 48000.0; const int bs = 256;
    // Same latency at every quality level (an impulse lands on the same sample).
    auto impulsePeak = [&] (int level)
    {
        SuiteModuleEngine e; auto busPtr = std::make_unique<RackLinkBus>(); auto& bus = *busPtr; e.prepare ({ fs, (juce::uint32) bs, 2 });
        e.setQualityLevel (level);
        juce::AudioBuffer<float> b (2, bs);
        for (int k = 0; k < 20; ++k) { b.clear(); e.process (ModuleId::Matrix, b, ProcessParams{}, bus); }   // let the switch finish
        int peakAt = -1; float peak = 0.0f;
        for (int k = 0; k < 8; ++k)
        {
            b.clear(); if (k == 0) { b.setSample (0, 0, 1.0f); b.setSample (1, 0, 1.0f); }
            e.process (ModuleId::Matrix, b, ProcessParams{}, bus);
            for (int i = 0; i < bs; ++i) if (std::abs (b.getSample (0, i)) > peak) { peak = std::abs (b.getSample (0, i)); peakAt = k * bs + i; }
        }
        EXPECT (e.getQualityLevel() == level, "engine didn't reach quality level %d", level);
        return peakAt;
    };
    const int p0 = impulsePeak (0), p1 = impulsePeak (1), p2 = impulsePeak (2);
    std::printf ("  impulse arrives at sample %d / %d / %d (4x / 2x / 1x)\n", p0, p1, p2);
    EXPECT (std::abs (p0 - p1) <= 1 && std::abs (p0 - p2) <= 1, "latency must not change with quality level");

    // Switching while audio plays: no clicks.
    {
        SuiteModuleEngine e; auto busPtr = std::make_unique<RackLinkBus>(); auto& bus = *busPtr; e.prepare ({ fs, (juce::uint32) bs, 2 });
        juce::AudioBuffer<float> b (2, bs); float last = 0.0f, maxJump = 0.0f; bool finite = true;
        const int seq[] = { 2, 1, 0, 2, 0 };
        for (int k = 0; k < 400; ++k)
        {
            if (k % 80 == 40) e.setQualityLevel (seq[(k / 80) % 5]);
            fillSine (b, fs, 220.0, 0.5f, 0.0, k * bs);
            e.process (ModuleId::Matrix, b, ProcessParams{}, bus);
            for (int i = 0; i < bs; ++i) { const float v = b.getSample (0, i); finite &= std::isfinite (v); if (k > 4) maxJump = std::max (maxJump, std::abs (v - last)); last = v; }
        }
        const float sineStep = 0.5f * (float) (juce::MathConstants<double>::twoPi * 220.0 / fs);
        std::printf ("  largest sample-to-sample step while switching: %.4f (a 220 Hz sine's own max step: %.4f)\n", maxJump, sineStep);
        EXPECT (finite && maxJump < sineStep * 1.5f, "quality switching produced a click (step %.4f)", maxJump);
    }

    // Controller behaviour.
    DqsController c; const double blk = bs / fs;
    for (int i = 0; i < 60; ++i) c.update (DqsController::autoMode, false, 0.95f, 0.8f, blk);       // ~0.3 s overloaded
    EXPECT (c.level >= 1, "should step down after 1/4 s of overload");
    for (int i = 0; i < 200; ++i) c.update (DqsController::autoMode, false, 0.95f, 0.8f, blk);
    EXPECT (c.level == 2, "sustained overload should reach the lightest level");
    for (int i = 0; i < 1300; ++i) c.update (DqsController::autoMode, false, 0.2f, 0.8f, blk);     // ~7 s of headroom
    EXPECT (c.level == 0, "headroom should bring full quality back (level %d)", c.level);
    c.update (DqsController::autoMode, false, 0.99f, 0.8f, 1.0);
    EXPECT (c.update (DqsController::autoMode, true, 0.99f, 0.8f, 1.0) == 0, "offline bounces always use full quality");
    EXPECT (c.update (DqsController::locked4x, false, 0.99f, 0.8f, 1.0) == 0, "Locked 4x must stay at full quality");
    EXPECT (c.update (DqsController::eco, false, 0.0f, 0.8f, 1.0) == 2, "Eco must use the lightest level");

    // Plugin: Eco mode really switches, latency reported to the DAW never changes.
    SolutionAudioProcessor proc; proc.prepareToPlay (fs, 512);
    const int lat = proc.getLatencySamples();
    setParam (proc, "dqs_mode", 2.0f);
    juce::MidiBuffer midi; juce::AudioBuffer<float> b (2, 512);
    for (int k = 0; k < 20; ++k) { fillSine (b, fs, 440.0, 0.2f, 0.0, k * 512); proc.processBlock (b, midi); }
    EXPECT (proc.dqsLevel.load() == 2 && proc.getLatencySamples() == lat, "Eco mode: level %d, latency %d (was %d)", proc.dqsLevel.load(), proc.getLatencySamples(), lat);
    std::printf ("  done\n");
}

static void testInfraLift()
{
    std::printf ("Infrasonic Lift (The Bunker)\n");
    for (double fs : { 44100.0, 48000.0, 96000.0, 192000.0 })
    {
        InfraLift lift; lift.prepare (fs);
        float l[64] = {}, r[64] = {};
        auto db = [&] (double f) { return 20 * std::log10 (lift.magnitudeAt (f)); };
        lift.process (l, r, 64, 6.0f, false);               // default: narrow, true infrasonics only
        const double n763 = db (7.63), n15 = db (15.0), n20 = db (20.0), n30 = db (30.0);
        EXPECT (std::abs (n763 - 6.0) < 1.0, "%.0f Hz narrow: +%.2f dB at 7.63 Hz (want ~+6)", fs, n763);
        EXPECT (n15 < 1.2 && n20 < 0.6 && std::abs (n30) < 0.3, "%.0f Hz narrow: leaves 15-30 Hz alone (%.2f / %.2f / %.2f dB)", fs, n15, n20, n30);
        lift.process (l, r, 64, 6.0f, true);                // WIDE: skirt fills 15-30 Hz
        const double g763 = db (7.63), g20 = db (20.0), g60 = db (60.0), g1k = db (1000.0), g1 = db (1.0);
        EXPECT (std::abs (g763 - 6.0) < 1.0, "%.0f Hz wide: +%.2f dB at 7.63 Hz (want ~+6)", fs, g763);
        EXPECT (g20 > 1.0 && g20 < 5.5, "%.0f Hz wide: skirt lifts 20 Hz by %.2f dB", fs, g20);
        EXPECT (std::abs (g60) < 0.6 && std::abs (g1k) < 0.05, "%.0f Hz: leaves 60 Hz (%.2f) and 1 kHz (%.3f) alone", fs, g60, g1k);
        EXPECT (g1 < -6.0, "%.0f Hz: 3 Hz guard cuts 1 Hz (%.1f dB)", fs, g1);
    }
    // Real signal: DC never gets through, and the plugin chain stays stable and under the ceiling.
    {
        InfraLift lift; lift.prepare (48000.0);
        std::vector<float> dc (96000, 0.5f), dc2 (96000, 0.5f);
        lift.process (dc.data(), dc2.data(), 96000, 12.0f);
        EXPECT (std::abs (dc.back()) < 0.002f, "DC must be blocked (%.4f left after 2 s)", dc.back());
    }
    {
        SolutionAudioProcessor proc; proc.prepareToPlay (48000.0, 512);
        setParam (proc, "infra_lift", 1.0f); setParam (proc, "infra_lift_db", 12.0f);
        juce::MidiBuffer midi; juce::AudioBuffer<float> b (2, 512);
        float peak = 0; bool finite = true;
        for (int k = 0; k < 200; ++k)
        {
            fillSine (b, 48000.0, 9.0, 0.6f, 0.0, k * 512);
            proc.processBlock (b, midi);
            peak = std::max (peak, b.getMagnitude (0, 512));
            for (int ch = 0; ch < 2; ++ch) for (int i = 0; i < 512; ++i) finite = finite && std::isfinite (b.getSample (ch, i));
        }
        EXPECT (finite && peak <= juce::Decibels::decibelsToGain (-0.5f) * 1.02f, "+12 dB lift on a hot 9 Hz tone stays finite and under the ceiling (peak %.3f)", peak);
    }
    std::printf ("  done\n");
}

static void testLookaheadAndLearn()
{
    std::printf ("Lookahead limiter + MIDI Learn on every control\n");
    SolutionAudioProcessor proc; proc.prepareToPlay (48000.0, 512);
    const int before = proc.getLatencySamples();
    setParam (proc, "limiter_lookahead", 1.0f);
    proc.applyPendingChanges();                    // the host's message loop would run this
    const int after = proc.getLatencySamples();
    EXPECT (after - before == (int) std::round (0.005 * 48000.0) - (int) std::round (0.0015 * 48000.0),
            "lookahead adds exactly 3.5 ms of reported latency (%d -> %d)", before, after);
    juce::MidiBuffer midi; juce::AudioBuffer<float> b (2, 512); float peak = 0;
    for (int k = 0; k < 40; ++k) { fillSine (b, 48000.0, 100.0, 2.0f, 0.0, k * 512); proc.processBlock (b, midi); peak = std::max (peak, b.getMagnitude (0, 512)); }
    EXPECT (peak <= juce::Decibels::decibelsToGain (-0.5f) * 1.02f, "ceiling still holds with lookahead on (peak %.3f)", peak);

    // Learn: arm the Infrasonic Lift amount (not in the old list) and move CC 21.
    proc.armMidiLearn ("infra_lift_db");
    juce::MidiBuffer cc; cc.addEvent (juce::MidiMessage::controllerEvent (1, 21, 64), 0);
    proc.processBlock (b, cc);
    juce::MidiBuffer cc2; cc2.addEvent (juce::MidiMessage::controllerEvent (1, 21, 127), 0);
    proc.processBlock (b, cc2);
    const float v = proc.apvts.getRawParameterValue ("infra_lift_db")->load();
    EXPECT (std::abs (v - 12.0f) < 0.05f, "CC 21 learned onto Infrasonic Lift dB (now %.2f)", v);
    EXPECT (proc.learnSeq.load() >= 1, "learn counter advanced for the setup wizard");

    // MIDI map: presets replace the map, and it survives a save/reload.
    proc.setCcMapString ("16=stage_azimuth;17=global_mix");
    EXPECT (proc.setCcMapping (18, "glue_amount"), "single CC mapping accepted");
    EXPECT (! proc.setCcMapping (19, "no_such_param"), "unknown parameter rejected");
    juce::MemoryBlock saved; proc.getStateInformation (saved);
    SolutionAudioProcessor proc2; proc2.prepareToPlay (48000.0, 512);
    proc2.setStateInformation (saved.getData(), (int) saved.getSize());
    const auto m2 = proc2.getCcMapString();
    EXPECT (m2.contains ("16=stage_azimuth") && m2.contains ("17=global_mix") && m2.contains ("18=glue_amount") && ! m2.contains ("21="),
            "MIDI map restored with the session, preset replace dropped old CC 21 (%s)", m2.toRawUTF8());
    juce::MidiBuffer cc3; cc3.addEvent (juce::MidiMessage::controllerEvent (1, 17, 0), 0);
    proc2.processBlock (b, cc3);
    EXPECT (proc2.apvts.getRawParameterValue ("global_mix")->load() < 0.01f, "restored mapping drives the control");
    std::printf ("  done\n");
}

static void testDcGuard()
{
    std::printf ("DC Guard\n");
    {
        DcGuard g; g.prepare (48000.0);
        std::vector<float> l (48000 * 3), r (48000 * 3);
        for (size_t i = 0; i < l.size(); ++i) { l[i] = 0.25f + 0.1f * (float) std::sin (2 * juce::MathConstants<double>::pi * 8.0 * (double) i / 48000.0); r[i] = l[i]; }   // 8 Hz: whole cycles per second
        g.process (l.data(), r.data(), (int) l.size());
        double mean = 0, peak = 0; const size_t from = l.size() - 48000;
        for (size_t i = from; i < l.size(); ++i) { mean += l[i]; peak = std::max (peak, (double) std::abs (l[i])); }
        mean /= 48000.0;
        EXPECT (std::abs (mean) < 0.002, "0.25 DC offset removed (mean now %.4f)", mean);
        EXPECT (std::abs (peak - 0.1) < 0.004, "8 Hz infrasonic content survives (peak %.4f, want 0.100)", peak);
    }
    {
        // Through the plugin: DC on the input is gone at the output, and it's logged.
        SolutionAudioProcessor proc; proc.prepareToPlay (48000.0, 512);
        juce::MidiBuffer midi; juce::AudioBuffer<float> b (2, 512); double mean = 0;
        for (int k = 0; k < 400; ++k)
        {
            fillSine (b, 48000.0, 220.0, 0.2f, 0.0, k * 512);
            for (int ch = 0; ch < 2; ++ch) for (int i = 0; i < 512; ++i) b.setSample (ch, i, b.getSample (ch, i) + 0.2f);
            proc.processBlock (b, midi);
            if (k >= 300) for (int i = 0; i < 512; ++i) mean += b.getSample (0, i);
        }
        mean /= 100.0 * 512.0;
        EXPECT (std::abs (mean) < 0.003 && proc.diag.dcEvents.load() >= 1, "plugin output mean %.4f with 0.2 DC in, %u event(s) logged", mean, proc.diag.dcEvents.load());
    }
    std::printf ("  done\n");
}

// Speech-like test signal: a 130 Hz voiced buzz with vowel-ish peaks; gated at syllable rate (4/s) or held.
static float speechLike (int i, double fs, bool syllables, float level = 0.3f)
{
    const double t = i / fs;
    double v = 0;
    for (int h = 1; h <= 25; ++h)
    {
        const double f = 130.0 * h, form = std::exp (-std::pow ((f - 700) / 250, 2)) + 0.7 * std::exp (-std::pow ((f - 1200) / 300, 2)) + 0.4 * std::exp (-std::pow ((f - 2500) / 400, 2));
        v += (0.05 + form) / h * std::sin (2 * juce::MathConstants<double>::pi * f * t);
    }
    double env = 1.0;
    if (syllables) { const double ph = std::fmod (t * 4.0, 1.0); env = ph < 0.6 ? std::pow (std::sin (juce::MathConstants<double>::pi * ph / 0.6), 2) : 0.0; }
    return (float) (level * env * v);
}

static void testDialogueAndTransients()
{
    std::printf ("Voice-activated dialogue ducking + transient shaper\n");
    const double fs = 48000.0;
    auto detect = [&] (int kind) {   // 0 speech, 1 held vowel/pad, 2 noise, 3 silence
        VoiceDetector vd; vd.prepare (fs); std::mt19937 rng (7); std::normal_distribution<float> nd (0.0f, 0.1f);
        std::vector<float> x (512); float maxConf = 0, endConf = 0;
        for (int b = 0; b < (int) (3 * fs / 512); ++b)
        {
            for (int i = 0; i < 512; ++i) { const int n = b * 512 + i; x[(size_t) i] = kind == 0 ? speechLike (n, fs, true) : kind == 1 ? speechLike (n, fs, false) : kind == 2 ? nd (rng) : 0.0f; }
            vd.process (x.data(), x.data(), 512);
            if (b * 512 > fs) maxConf = std::max (maxConf, vd.getConfidence());
            endConf = vd.getConfidence();
        }
        return std::make_pair (maxConf, endConf);
    };
    const auto sp = detect (0), held = detect (1), noise = detect (2), quiet = detect (3);
    std::printf ("  voice confidence: speech %.2f, held vowel %.2f, noise %.2f, silence %.2f\n", sp.second, held.first, noise.first, quiet.first);
    EXPECT (sp.second > 0.8f, "speech must be detected (%.2f)", sp.second);
    EXPECT (held.first < 0.2f && noise.first < 0.2f && quiet.first < 0.05f, "held tones, noise and silence must not count as speech");

    // Session: track A is dialogue, track B ducks under it.
    {
        auto a = std::make_unique<SolutionAudioProcessor>(), b = std::make_unique<SolutionAudioProcessor>();
        a->prepareToPlay (fs, 512); b->prepareToPlay (fs, 512);
        setParam (*a, "dialogue_source", 1.0f); setParam (*b, "dialogue_duck", 1.0f); setParam (*b, "dialogue_duck_db", -6.0f);
        juce::MidiBuffer midi; juce::AudioBuffer<float> ba (2, 512), bb (2, 512);
        auto runFor = [&] (double secs, bool talking) {
            double e = 0; int n = 0;
            for (int k = 0; k < (int) (secs * fs / 512); ++k)
            {
                for (int i = 0; i < 512; ++i) { const float v = talking ? speechLike (k * 512 + i, fs, true) : 0.0f; ba.setSample (0, i, v); ba.setSample (1, i, v); }
                fillSine (bb, fs, 2200.0, 0.2f, 0.0, k * 512);
                a->processBlock (ba, midi); b->processBlock (bb, midi);
                if (k * 512 > (secs - 0.5) * fs) { for (int i = 0; i < 512; ++i) e += bb.getSample (0, i) * bb.getSample (0, i); ++n; }
            }
            return 10 * std::log10 (e / (n * 512.0) + 1e-12);
        };
        const double quietDb = runFor (1.5, false), talkDb = runFor (2.0, true), afterDb = runFor (2.0, false);
        std::printf ("  music at 2.2 kHz: %.1f dB before, %.1f dB while talking, %.1f dB after\n", quietDb, talkDb, afterDb);
        EXPECT (quietDb - talkDb > 4.5 && quietDb - talkDb < 9.5, "music ducks ~6-8 dB in the speech band while someone talks (%.1f dB)", quietDb - talkDb);
        EXPECT (std::abs (afterDb - quietDb) < 0.5, "music comes back when the talking stops (%.1f vs %.1f)", afterDb, quietDb);
        // The notch follows where this voice carries its presence (not a fixed 2.2 kHz).
        const float carve = b->dialogueCarveHz.load();
        std::printf ("  dialogue notch follows the voice: %.0f Hz\n", carve);
        EXPECT (carve > 900.0f && carve < 4500.0f, "notch inside the intelligibility range (%.0f Hz)", carve);
        // A brighter voice (energy around 3.6 kHz) pulls the notch up.
        for (int k = 0; k < (int) (2.0 * fs / 512); ++k)
        {
            for (int i = 0; i < 512; ++i) { const double t = (k * 512 + i) / fs; const float v = (float) ((0.15 * std::sin (2 * juce::MathConstants<double>::pi * 3600.0 * t)
                                                 + 0.03 * std::sin (2 * juce::MathConstants<double>::pi * 1100.0 * t)) * speechLike (k * 512 + i, fs, true) * 6.0); ba.setSample (0, i, v); ba.setSample (1, i, v); }
            fillSine (bb, fs, 2200.0, 0.2f, 0.0, k * 512);
            a->processBlock (ba, midi); b->processBlock (bb, midi);
        }
        EXPECT (b->dialogueCarveHz.load() > carve + 300.0f, "brighter dialogue moves the notch up (%.0f -> %.0f Hz)", carve, b->dialogueCarveHz.load());
    }

    // Transient shaper: +attack makes hits stand out, -attack softens them, sustain lengthens tails.
    {
        auto hitRatio = [&] (float atk, float sus) {
            TransientShaper ts; ts.prepare (fs);
            std::vector<float> l ((size_t) fs), r ((size_t) fs);
            for (size_t i = 0; i < l.size(); ++i) { const double t = std::fmod ((double) i / fs, 0.25); l[i] = r[i] = (float) (0.5 * std::exp (-t * 30.0) * std::sin (2 * juce::MathConstants<double>::pi * 180.0 * (double) i / fs)); }
            ts.process (l.data(), r.data(), (int) l.size(), atk, sus);
            double head = 0, tail = 0;     // last hit: first 10 ms vs 80-200 ms
            const size_t s0 = (size_t) (0.75 * fs);
            for (size_t i = s0; i < s0 + (size_t) (0.010 * fs); ++i) head = std::max (head, (double) std::abs (l[i]));
            for (size_t i = s0 + (size_t) (0.080 * fs); i < s0 + (size_t) (0.200 * fs); ++i) tail = std::max (tail, (double) std::abs (l[i]));
            return 20 * std::log10 (head / tail);
        };
        const double flat = hitRatio (0, 0), punch = hitRatio (1, 0), soft = hitRatio (-1, 0), longer = hitRatio (0, 1);
        std::printf ("  hit-to-tail: flat %.1f dB, +attack %.1f dB, -attack %.1f dB, +sustain %.1f dB\n", flat, punch, soft, longer);
        EXPECT (std::abs (flat - hitRatio (0, 0)) < 1e-9 && punch > flat + 3 && soft < flat - 3 && longer < flat - 3, "attack and sustain must reshape the hits");
    }
    std::printf ("  done\n");
}

static void testVoiceParser()
{
    std::printf ("Voice command parser\n");
    using namespace SolutionVoice;
    SolutionAudioProcessor proc;
    Parser vp;
    for (auto* p : proc.getParameters())
        if (auto* r = dynamic_cast<juce::RangedAudioParameter*> (p))
        {
            ParamInfo pi; pi.id = r->getParameterID(); pi.name = r->getName (64);
            pi.min = r->getNormalisableRange().start; pi.max = r->getNormalisableRange().end;
            pi.isBool = dynamic_cast<juce::AudioParameterBool*> (r) != nullptr;
            if (auto* ch = dynamic_cast<juce::AudioParameterChoice*> (r)) { pi.isChoice = true; pi.choices = ch->choices; }
            pi.percentUnit = pi.id == "stage_width" || pi.id == "global_mix" || pi.id == "stage_depth" || pi.id == "glue_amount";
            vp.params.push_back (pi);
        }
    vp.targets = { { "the bunker", 3 }, { "bunker", 3 }, { "lead vocal", 5 }, { "the stage", 1 } };
    struct Case { const char* said; Command::Kind kind; const char* what; float value; int slot; };
    const Case cases[] = {
        { "Solution play", Command::Transport, "play", 0, -1 },
        { "solution stop", Command::Transport, "stop", 0, -1 },
        { "solution go to the beginning", Command::Transport, "start", 0, -1 },
        { "solution record", Command::Transport, "record", 0, -1 },
        { "solution panic everything", Command::Panic, "", 0, -1 },
        { "solution width one hundred and twenty percent", Command::SetParam, "stage_width", 1.2f, -1 },
        { "solution lead vocal width 80 percent", Command::SetParam, "stage_width", 0.8f, 5 },
        { "solution azimuth minus thirty", Command::SetParam, "stage_azimuth", -30.0f, -1 },
        { "solution bunker infra lift on", Command::SetParam, "infra_lift", 1.0f, 3 },
        { "solution the bunker infrasonic lift eight point five db", Command::SetParam, "infra_lift_db", 8.5f, 3 },
        { "solution dc guard off", Command::SetParam, "dc_guard", 0.0f, -1 },
        { "solution lookahead on", Command::SetParam, "limiter_lookahead", 1.0f, -1 },
        { "solution transient attack sixty", Command::SetParam, "transient_attack", 60.0f, -1 },
        { "solution duck depth minus nine", Command::SetParam, "dialogue_duck_db", -9.0f, -1 },
        { "solution more width", Command::NudgeParam, "stage_width", 0.1f, -1 },
        { "solution recall three", Command::Macro, "recall", 3.0f, -1 },
        { "solution snapshot two", Command::Macro, "store", 2.0f, -1 },
        { "solution a b", Command::Ui, "ab", 0, -1 },
        { "solution full screen", Command::Ui, "fullscreen", 0, -1 },
        { "solution next preset", Command::Ui, "nextPreset", 0, -1 },
        { "solution undo", Command::Ui, "undo", 0, -1 },
        { "solution analyzer", Command::Ui, "analyzer", 0, -1 },
        { "solution add cue", Command::Ui, "addCue", 0, -1 },
        { "solution safe mode", Command::Ui, "autoSafe", 0, -1 },
        { "solution show history", Command::Ui, "history", 0, -1 },
        { "solution midi controllers", Command::Ui, "midi", 0, -1 },
        { "solution turn the monitors off", Command::Ui, "monitorsOff", 0, -1 },
        { "play", Command::None, "", 0, -1 },                         // no wake word: ignored
        { "solution what's for lunch", Command::None, "", 0, -1 },   // nonsense: ignored
    };
    int ok = 0;
    for (auto& cs : cases)
    {
        const auto c = vp.parse (cs.said);
        const juce::String what = c.kind == Command::SetParam || c.kind == Command::NudgeParam ? c.paramId : c.action;
        const bool good = c.kind == cs.kind && what == cs.what && (cs.kind != Command::SetParam && cs.kind != Command::NudgeParam && cs.kind != Command::Macro || std::abs (c.value - cs.value) < 1e-3f) && c.slot == cs.slot;
        EXPECT (good, "'%s' -> kind %d '%s' %.3f slot %d", cs.said, (int) c.kind, what.toRawUTF8(), c.value, c.slot);
        ok += good;
    }
    std::printf ("  %d/%d phrases understood correctly, vocabulary %d words\n", ok, (int) std::size (cases), vp.vocabulary().size());
}

static void testHeadTracking()
{
    std::printf ("Head tracking (OSC / phone / gamepad)\n");
    HeadTracker ht;
    ht.handle (juce::OSCMessage ("/SceneRotator/ypr", 30.0f, -10.0f, 0.0f));
    EXPECT (std::abs (ht.yaw() - 30.0f) < 0.01f && std::abs (ht.pitch() + 10.0f) < 0.01f && ht.isFresh(), "IEM ypr degrees (%.1f, %.1f)", ht.yaw(), ht.pitch());
    ht.handle (juce::OSCMessage ("/head/ypr", 0.5f, 0.2f, 0.0f));                           // radians
    EXPECT (std::abs (ht.yaw() - 28.65f) < 0.1f, "radians converted (%.2f)", ht.yaw());
    const float a = juce::MathConstants<float>::pi / 4.0f;                                 // 90 degree yaw quaternion (w x y z)
    ht.handle (juce::OSCMessage ("/SceneRotator/quaternions", std::cos (a), 0.0f, 0.0f, std::sin (a)));
    EXPECT (std::abs (ht.yaw() - 90.0f) < 0.5f, "quaternion yaw (%.2f)", ht.yaw());
    ht.handle (juce::OSCMessage ("/gyrosc/gyro", 0.1f, 0.0f, 1.0f));                         // GyrOSC: pitch roll yaw
    EXPECT (std::abs (ht.yaw() - 57.3f) < 0.2f && std::abs (ht.pitch() - 5.73f) < 0.1f, "GyrOSC order (%.1f, %.1f)", ht.yaw(), ht.pitch());
    ht.recenter();
    EXPECT (std::abs (ht.yaw()) < 0.01f && std::abs (ht.pitch()) < 0.01f, "recenter zeroes the pose");

    // Binaural: a source straight ahead is centred; turn your head 90 deg right and it moves to your left ear.
    SolutionAudioProcessor proc; proc.prepareToPlay (48000.0, 512);
    setParam (proc, "binaural_mode", 1.0f);
    auto lr = [&] (float yaw) {
        proc.headTracker->enabled = true; proc.headTracker->setPose (yaw, 0, 1);
        juce::MidiBuffer midi; juce::AudioBuffer<float> b (2, 512); double el = 0, er = 0;
        for (int k = 0; k < 60; ++k) { fillSine (b, 48000.0, 1000.0, 0.2f, 0.0, k * 512); proc.processBlock (b, midi);
            if (k > 30) for (int i = 0; i < 512; ++i) { el += b.getSample (0, i) * b.getSample (0, i); er += b.getSample (1, i) * b.getSample (1, i); } }
        return 10 * std::log10 (el / er);
    };
    proc.headTracker->recenter();
    const double ahead = lr (0.0f), right = lr (90.0f), left = lr (-90.0f);
    std::printf ("  L-R balance: head ahead %.1f dB, turned right %.1f dB, turned left %.1f dB\n", ahead, right, left);
    EXPECT (std::abs (ahead) < 1.5 && right > 4.0 && left < -4.0, "turning your head moves the mix the other way");
    proc.headTracker->enabled = false;
}

static void testNetworkOffload()
{
    std::printf ("LAN / local DSP offload (node <-> plugin over TCP)\n");
    const double fs = 48000.0;
    SolutionNet::NodeServer node ([] (const juce::String& key) { return std::make_unique<SolutionAudioProcessor> (key); }, "Test Node");
    if (! node.start (47950)) { std::printf ("  (couldn't open a port - skipped)\n"); return; }
    const auto found = SolutionNet::discoverNodes (300);
    std::printf ("  discovery found %d node(s)\n", found.size());

    auto remoteProc = std::make_unique<SolutionAudioProcessor>(), localProc = std::make_unique<SolutionAudioProcessor>();
    remoteProc->prepareToPlay (fs, 512); localProc->prepareToPlay (fs, 512);
    for (auto* p : { remoteProc.get(), localProc.get() }) { setParam (*p, "stage_width", 1.6f); setParam (*p, "stage_azimuth", 30.0f); }
    const int baseLatency = remoteProc->getLatencySamples();
    juce::String err;
    const bool ok = remoteProc->connectOffload ("127.0.0.1", 47950, 2048, err);
    EXPECT (ok, "connect to node: %s", err.toRawUTF8());
    if (! ok) return;
    remoteProc->applyPendingChanges();
    EXPECT (remoteProc->getLatencySamples() == baseLatency + 2048, "offload latency reported (%d)", remoteProc->getLatencySamples());
    juce::Thread::sleep (200);                                   // node receives the settings
    juce::MidiBuffer midi; juce::AudioBuffer<float> a (2, 512), b (2, 512);
    std::vector<float> outRemote, outLocal;
    for (int k = 0; k < 200; ++k)
    {
        fillSine (a, fs, 330.0, 0.25f, 0.0, k * 512); b.makeCopyOf (a);
        remoteProc->processBlock (a, midi); localProc->processBlock (b, midi);
        outRemote.insert (outRemote.end(), a.getReadPointer (0), a.getReadPointer (0) + 512);
        outLocal.insert (outLocal.end(), b.getReadPointer (0), b.getReadPointer (0) + 512);
        juce::Thread::sleep (3);                                 // roughly real time for the network threads
    }
    EXPECT (remoteProc->isOffloaded() && node.getActiveSessions() == 1, "still offloaded, 1 session on the node");
    // Compare the node's output (2048 samples later) with local processing, after things settle.
    double err2 = 0, sig2 = 0;
    for (size_t i = 60000; i < outLocal.size() - 2048 && i + 2048 < outRemote.size(); ++i) { const double d = outRemote[i + 2048] - outLocal[i]; err2 += d * d; sig2 += outLocal[i] * outLocal[i]; }
    const double snr = 10 * std::log10 (sig2 / (err2 + 1e-20));
    std::printf ("  node output vs local processing: %.1f dB match\n", snr);
    EXPECT (snr > 40.0, "the node must sound like local processing (%.1f dB)", snr);
    remoteProc->disconnectOffload();
    EXPECT (! remoteProc->isOffloaded() && remoteProc->getLatencySamples() == baseLatency, "back to local, latency restored");
    node.stop();
}




struct FakePlayHead : juce::AudioPlayHead
{
    double t = 0; bool playing = true;
    juce::Optional<PositionInfo> getPosition() const override
    {
        PositionInfo p; p.setIsPlaying (playing); p.setTimeInSeconds (t); p.setTimeInSamples ((juce::int64) (t * 48000));
        p.setFrameRate (juce::AudioPlayHead::FrameRate().withBaseRate (25)); return p;
    }
};

static void testAiAnalyzeCinema()
{
    std::printf ("AI Analyze: cinematic cues, timecode, emotional resonance, spatial metadata embedding\n");
    // ---- cues ----
    {
        SolutionAudioProcessor proc; proc.prepareToPlay (48000.0, 512);
        FakePlayHead ph; proc.setPlayHead (&ph);
        juce::MidiBuffer midi; juce::AudioBuffer<float> b (2, 512); b.clear();
        auto at = [&] (double t) { ph.t = t; proc.processBlock (b, midi); proc.runCues(); return proc.apvts.getRawParameterValue ("stage_width")->load(); };
        setParam (proc, "stage_width", 1.0f); proc.addCue ("Opening", 0.0, 0.0);
        setParam (proc, "stage_width", 0.4f); proc.addCue ("Chase", 10.0, 2.0);
        setParam (proc, "stage_width", 1.7f);                       // the user moves it before playing
        EXPECT (std::abs (at (5.0) - 1.0f) < 0.02f, "playing inside the first scene recalls it (width %.2f)", proc.apvts.getRawParameterValue ("stage_width")->load());
        const float mid = at (11.0);
        EXPECT (mid < 0.95f && mid > 0.45f, "half-way through the 2 s crossfade into the next scene (%.2f)", mid);
        EXPECT (std::abs (at (12.5) - 0.4f) < 0.02f, "crossfade lands on the scene's value (%.2f)", proc.apvts.getRawParameterValue ("stage_width")->load());
        EXPECT (std::abs (at (3.0) - 1.0f) < 0.02f, "jumping back recalls the earlier scene");
        const auto js = proc.cuesJson();
        EXPECT (js["cues"].size() == 2 && js["cues"][1]["tc"].toString() == "00:00:10:00", "cue list with timecode (%s)", js["cues"][1]["tc"].toString().toRawUTF8());
        juce::MemoryBlock st; proc.getStateInformation (st);
        SolutionAudioProcessor p2; p2.setStateInformation (st.getData(), (int) st.getSize());
        EXPECT (p2.cuesJson()["cues"].size() == 2, "cues saved with the session");
        proc.setPlayHead (nullptr);
    }
    EXPECT (SolutionCinema::smpte (3661.5, 25.0) == "01:01:01:12", "SMPTE 25 fps (%s)", SolutionCinema::smpte (3661.5, 25.0).toRawUTF8());
    EXPECT (SolutionCinema::smpte (1800.0 / 29.97 + 1e-6, 29.97) == "00:01:00;02", "SMPTE 29.97 drop-frame skips frame labels 00-01 at the minute (%s)", SolutionCinema::smpte (1800.0 / 29.97 + 1e-6, 29.97).toRawUTF8());
    EXPECT (SolutionCinema::smpte (17982.0 / 29.97 + 1e-6, 29.97) == "00:10:00;00", "...but not on every tenth minute (%s)", SolutionCinema::smpte (17982.0 / 29.97 + 1e-6, 29.97).toRawUTF8());
    // ---- mood ----
    {
        auto run = [] (std::initializer_list<double> notes, float amp, double pulseHz) {
            SolutionCinema::MoodAnalyzer m; const double fs = 48000; std::vector<float> x (4096);
            for (int blk = 0; blk < 120; ++blk)
            {
                for (int i = 0; i < 4096; ++i)
                {
                    const double t = (blk * 4096 + i) / fs; double v = 0;
                    for (double f : notes) v += std::sin (2 * juce::MathConstants<double>::pi * f * t) + 0.3 * std::sin (4 * juce::MathConstants<double>::pi * f * t);
                    const double env = pulseHz > 0 ? std::exp (-std::fmod (t * pulseHz, 1.0) * 8.0) : 1.0;
                    x[(size_t) i] = (float) (amp * env * v / notes.size());
                }
                m.push (x.data(), 4096, fs);
            }
            return std::make_pair (m.valence, m.arousal);
        };
        const auto maj = run ({ 261.63, 329.63, 392.0, 523.25 }, 0.5f, 4.0), mnr = run ({ 261.63, 311.13, 392.0, 523.25 }, 0.5f, 4.0);
        const auto calm = run ({ 261.63, 329.63, 392.0 }, 0.03f, 0.0);
        std::printf ("  major v=%.2f a=%.2f | minor v=%.2f a=%.2f | calm a=%.2f\n", maj.first, maj.second, mnr.first, mnr.second, calm.second);
        EXPECT (maj.first > mnr.first + 0.2, "major chord reads happier than minor (%.2f vs %.2f)", maj.first, mnr.first);
        EXPECT (maj.second > calm.second + 0.2, "loud pulsing reads more energetic than quiet sustained (%.2f vs %.2f)", maj.second, calm.second);
    }
    // ---- metadata embedding ----
    {
        auto dir = juce::File::getSpecialLocation (juce::File::tempDirectory).getChildFile ("solution_meta_test");
        dir.deleteRecursively(); dir.createDirectory();
        auto wav = dir.getChildFile ("Stem.wav");
        {
            juce::WavAudioFormat f; auto os = wav.createOutputStream();
            std::unique_ptr<juce::AudioFormatWriter> w (f.createWriterFor (os.release(), 48000.0, 2, 24, {}, 0));
            juce::AudioBuffer<float> b (2, 48000); fillSine (b, 48000.0, 440.0, 0.25f, 0.0, 0); w->writeFromAudioSampleBuffer (b, 0, b.getNumSamples());
        }
        SolutionAudioProcessor proc; proc.prepareToPlay (48000.0, 512);
        FakePlayHead ph; proc.setPlayHead (&ph);
        juce::MidiBuffer midi; juce::AudioBuffer<float> b (2, 512); b.clear();
        setParam (proc, "stage_azimuth", 30.0f);
        for (int i = 0; i < 5; ++i) { ph.t = i * 0.2; proc.processBlock (b, midi); proc.recordTrajectoryForTest(); }
        setParam (proc, "stage_azimuth", -45.0f);
        for (int i = 5; i < 10; ++i) { ph.t = i * 0.2; proc.processBlock (b, midi); proc.recordTrajectoryForTest(); }
        proc.setPlayHead (nullptr);
        juce::File out;
        const auto err = proc.embedMetadata (wav, false, out);
        EXPECT (err.isEmpty() && out.existsAsFile(), "metadata embedded into a copy (%s)", err.toRawUTF8());
        juce::MemoryBlock mb; out.loadFileAsData (mb);
        const std::string bytes (static_cast<const char*> (mb.getData()), mb.getSize());
        struct { const std::string& b; bool contains (const char* t) const { return b.find (t) != std::string::npos; } } raw { bytes };
        EXPECT (raw.contains ("axml") && raw.contains ("chna") && raw.contains ("iXML"), "axml, chna and iXML chunks present");
        EXPECT (raw.contains ("<position coordinate=\"azimuth\">-30.00</position>") && raw.contains ("<position coordinate=\"azimuth\">45.00</position>"),
                "ADM blocks follow the move (ADM azimuth is + left)");
        juce::WavAudioFormat f;
        std::unique_ptr<juce::AudioFormatReader> r (f.createReaderFor (new juce::FileInputStream (out), true));
        EXPECT (r != nullptr && r->lengthInSamples == 48000 && r->numChannels == 2, "the WAV still plays: same length and channels");
        EXPECT (proc.exportMetadataSidecars (dir.getChildFile ("Session"), true).isEmpty() && dir.getChildFile ("Session.json").existsAsFile()
                && dir.getChildFile ("Session.adm.xml").existsAsFile(), "JSON + ADM sidecars written");
        dir.deleteRecursively();
    }
    std::printf ("  done\n");
}

static void testToneAnalyzer()
{
    std::printf ("Test-tone analyser: known devices give known answers, and the module can be measured\n");
    using namespace SolutionAnalyzer;
    auto at = [] (const Curve& c, float hz, bool right = false) { size_t best = 0; for (size_t i = 0; i < c.hz.size(); ++i) if (std::abs (std::log (c.hz[i] / hz)) < std::abs (std::log (c.hz[best] / hz))) best = i; return (right ? c.r : c.l)[best]; };
    // 1) -6 dB gain on L, +0 on R, with a 64-sample delay that the device reports as latency.
    {
        Device d; d.sampleRate = 48000.0; d.latency = 64;
        std::vector<float> hl (64, 0.0f), hr (64, 0.0f); int pos = 0;
        d.reset = [&] { std::fill (hl.begin(), hl.end(), 0.0f); std::fill (hr.begin(), hr.end(), 0.0f); pos = 0; };
        d.process = [&] (juce::AudioBuffer<float>& b) { for (int i = 0; i < b.getNumSamples(); ++i) { const float l = b.getSample (0, i), r = b.getSample (1, i);
            b.setSample (0, i, hl[(size_t) pos] * 0.5f); b.setSample (1, i, hr[(size_t) pos]); hl[(size_t) pos] = l; hr[(size_t) pos] = r; pos = (pos + 1) % 64; } };
        Curve mag, ph; response (d, mag, ph);
        EXPECT (std::abs (at (mag, 100) + 6.02f) < 0.2f && std::abs (at (mag, 1000) + 6.02f) < 0.2f && std::abs (at (mag, 10000) + 6.02f) < 0.2f,
                "-6 dB gain reads -6 dB flat (%.2f / %.2f / %.2f)", at (mag, 100), at (mag, 1000), at (mag, 10000));
        EXPECT (std::abs (at (mag, 1000, true)) < 0.2f, "unity right channel reads 0 dB (%.2f)", at (mag, 1000, true));
        EXPECT (std::abs (at (ph, 1000)) < 3.0f && std::abs (at (ph, 8000)) < 3.0f, "reported latency removed from phase (%.1f / %.1f deg)", at (ph, 1000), at (ph, 8000));
        const auto h = harmonics (d, 1000.0f, -18.0f);
        EXPECT (h.thdPct < 0.01f, "linear device THD below 0.01%% (%.5f%%)", h.thdPct);
        EXPECT (std::abs (h.fundamentalDb - (-18.0f)) < 0.3f, "fundamental level reads right: louder channel at -18 dBFS (%.2f)", h.fundamentalDb);
    }
    // 2) tanh saturation: odd harmonics, real THD; transfer curve flattens.
    {
        Device d; d.sampleRate = 48000.0; d.reset = [] {};
        d.process = [] (juce::AudioBuffer<float>& b) { for (int c = 0; c < 2; ++c) for (int i = 0; i < b.getNumSamples(); ++i) b.setSample (c, i, std::tanh (4.0f * b.getSample (c, i)) / 4.0f); };
        const auto h = harmonics (d, 1000.0f, -6.0f);
        EXPECT (h.thdPct > 1.0f, "tanh drive shows real THD (%.2f%%)", h.thdPct);
        EXPECT (h.levelsDb[1] > h.levelsDb[0] + 30.0f, "odd harmonic (3rd %.1f dBc) dominates even (2nd %.1f dBc)", h.levelsDb[1], h.levelsDb[0]);
        const auto t = transfer (d);
        EXPECT (std::abs (t.outDbL.front() - t.inDb.front()) < 0.5f, "transfer: quiet signal passes at unity (%.2f vs %.2f)", t.outDbL.front(), t.inDb.front());
        EXPECT (t.outDbL.back() < t.inDb.back() - 6.0f, "transfer: hot signal is squashed (%.2f for %.2f in)", t.outDbL.back(), t.inDb.back());
        EXPECT (h.outSpectrum.l.size() == h.outSpectrum.hz.size() && h.inSpectrum.l.size() == h.outSpectrum.l.size(), "before/after spectra line up");
    }
    // 3) The real module, measured on a private copy (no rack slot taken, live instance untouched).
    {
        SolutionAudioProcessor proc; proc.prepareToPlay (48000.0, 512);
        const int active = proc.getRackBus().activeInstances.load();
        setParam (proc, "global_mix", 0.0f);                     // fully dry: the module must measure as a straight wire
        auto r = proc.runToneAnalysisNow (1000.0f, -18.0f);
        EXPECT (proc.getRackBus().activeInstances.load() == active, "measurement copy is invisible to Rack Link");
        const auto* m = r["magnitude"]["l"].getArray();
        EXPECT (m != nullptr && m->size() > 100, "magnitude curve returned");
        float worst = 0; if (m) for (int i = 20; i < m->size() - 20; ++i) worst = std::max (worst, std::abs ((float) (*m)[i]));
        EXPECT (worst < 1.0f, "dry module measures flat within 1 dB (worst %.2f dB)", worst);
        EXPECT ((float) r["harmonics"]["thd"] < 0.1f, "dry module THD tiny (%.4f%%)", (float) r["harmonics"]["thd"]);
        setParam (proc, "global_mix", 1.0f);
        EXPECT (proc.startToneAnalysis (1000.0f, -18.0f), "background analysis starts");
        EXPECT (! proc.startToneAnalysis (1000.0f, -18.0f), "only one runs at a time");
        juce::var res; for (int i = 0; i < 600 && res.isVoid(); ++i) { juce::Thread::sleep (20); res = proc.takeToneAnalysisResult(); }
        EXPECT (! res.isVoid() && res["transfer"]["in"].size() == 23, "background analysis finished with a transfer curve");
        // Live hologram curve: fast, and it follows the settings.
        setParam (proc, "global_mix", 0.0f);
        const auto t0 = juce::Time::getMillisecondCounterHiRes();
        auto flat = proc.measureResponseCurveNow();
        const double ms = juce::Time::getMillisecondCounterHiRes() - t0;
        setParam (proc, "global_mix", 1.0f);
        const float base1k = (float) proc.measureResponseCurveNow()["l"][40];
        setParam (proc, "stage_ms_mid", 6.0f);
        auto lifted = proc.measureResponseCurveNow();
        std::printf ("  hologram curve: %d points in %.0f ms, 1 kHz %.1f dB -> %.1f dB with Mid +6\n", flat["l"].size(), ms, base1k, (float) lifted["l"][40]);
        EXPECT (flat["l"].size() == 64 && std::abs ((float) flat["l"][32]) < 1.0f, "dry curve is flat (%.2f dB)", (float) flat["l"][32]);
        EXPECT ((float) lifted["l"][40] - base1k > 4.0f, "curve shows the Mid +6 dB move");
    }
    std::printf ("  done\n");
}



static double toneLevelDb (const float* x, int n, double hz, double fs)
{   // Goertzel: level of one frequency in a signal
    const double w = 2 * juce::MathConstants<double>::pi * hz / fs, c = 2 * std::cos (w); double s1 = 0, s2 = 0;
    for (int i = 0; i < n; ++i) { const double s0 = x[i] + c * s1 - s2; s2 = s1; s1 = s0; }
    const double pw = s1 * s1 + s2 * s2 - c * s1 * s2;
    return 10 * std::log10 (pw * 4.0 / ((double) n * n) + 1e-20);
}

static void testBunkerCore()
{
    std::printf ("The Bunker core: sub-harmonic synth, dynamic low tamer, split-core M/S\n");
    const double fs = 48000.0; const int N = 48000;
    using SolutionDSP::BunkerCore;
    auto run = [&] (BunkerCore::Params p, std::function<void (int, float&, float&)> gen, std::vector<float>& L, std::vector<float>& R, BunkerCore* keep = nullptr) {
        BunkerCore local; BunkerCore& c = keep ? *keep : local; c.prepare (fs, 512);
        L.assign (N, 0); R.assign (N, 0); for (int i = 0; i < N; ++i) gen (i, L[(size_t) i], R[(size_t) i]);
        for (int o = 0; o < N; o += 512) c.process (L.data() + o, R.data() + o, std::min (512, N - o), p);
    };
    auto sine = [&] (double hz, double a) { return [=] (int i, float& l, float& r) { l = r = (float) (a * std::sin (2 * juce::MathConstants<double>::pi * hz * i / fs)); }; };
    std::vector<float> L, R;
    // neutral = untouched
    { BunkerCore::Params p; run (p, sine (80, 0.5), L, R); bool same = true; for (int i = 0; i < N; ++i) same &= L[(size_t) i] == (float) (0.5 * std::sin (2 * juce::MathConstants<double>::pi * 80 * i / fs));
      EXPECT (same, "neutral settings are a bit-exact pass-through"); }
    // sub synth: 90 Hz in -> 45 Hz appears
    { BunkerCore::Params p; p.subAmount = 0.0f; p.dynLow = 0.0f; p.wMid = 1.0001f; run (p, sine (90, 0.3), L, R);
      const double off = toneLevelDb (L.data() + 24000, 24000, 45, fs);
      p.subAmount = 0.8f; run (p, sine (90, 0.3), L, R);
      const double on = toneLevelDb (L.data() + 24000, 24000, 45, fs), fund = toneLevelDb (L.data() + 24000, 24000, 90, fs);
      std::printf ("  45 Hz: %.1f dB off -> %.1f dB with the sub synth (90 Hz fundamental %.1f dB)\n", off, on, fund);
      EXPECT (on > off + 30.0 && on > fund - 12.0, "sub synth adds a real octave below (%.1f dB)", on); }
    // dynamic low tamer: boomy (loud 60 Hz, quiet 2 kHz) dips; balanced doesn't
    { BunkerCore c; BunkerCore::Params p; p.dynLow = 1.0f;
      run (p, [&] (int i, float& l, float& r) { l = r = (float) (0.6 * std::sin (2 * juce::MathConstants<double>::pi * 60 * i / fs) + 0.02 * std::sin (2 * juce::MathConstants<double>::pi * 2000 * i / fs)); }, L, R, &c);
      const float boomy = c.getShelfDb();
      BunkerCore c2; run (p, [&] (int i, float& l, float& r) { l = r = (float) (0.1 * std::sin (2 * juce::MathConstants<double>::pi * 60 * i / fs) + 0.3 * std::sin (2 * juce::MathConstants<double>::pi * 2000 * i / fs)); }, L, R, &c2);
      std::printf ("  dynamic low shelf: %.1f dB on a boomy mix, %.1f dB on a balanced one\n", boomy, c2.getShelfDb());
      EXPECT (boomy < -4.0f && c2.getShelfDb() > -0.5f, "only booming lows get tamed"); }
    // split core: flat sum for mono, low band goes mono at width 0, highs keep their side
    { BunkerCore::Params p; p.wHigh = 1.001f;
      for (double hz : { 50.0, 120.0, 500.0, 2500.0, 9000.0 }) { run (p, sine (hz, 0.5), L, R); const double g = toneLevelDb (L.data() + 24000, 24000, hz, fs) - toneLevelDb (nullptr == L.data() ? nullptr : L.data(), 0, hz, fs) * 0;
        EXPECT (std::abs (toneLevelDb (L.data() + 24000, 24000, hz, fs) - 20 * std::log10 (0.5)) < 0.15, "crossovers sum flat at %.0f Hz (%.2f dB)", hz, g - 20 * std::log10 (0.5)); }
      p.wLow = 0.0f; p.wHigh = 1.0f;
      run (p, [&] (int i, float& l, float& r) { const double t = i / fs; l = (float) (0.4 * std::sin (2 * juce::MathConstants<double>::pi * 60 * t) + 0.2 * std::sin (2 * juce::MathConstants<double>::pi * 6000 * t)); r = (float) (0.4 * std::sin (2 * juce::MathConstants<double>::pi * 60 * t + 1.5) + 0.2 * std::sin (2 * juce::MathConstants<double>::pi * 6000 * t + 1.5)); }, L, R);
      std::vector<float> S (N); for (int i = 0; i < N; ++i) S[(size_t) i] = L[(size_t) i] - R[(size_t) i];
      const double side60 = toneLevelDb (S.data() + 24000, 24000, 60, fs), side6k = toneLevelDb (S.data() + 24000, 24000, 6000, fs);
      std::printf ("  low width 0%%: side at 60 Hz %.1f dB, at 6 kHz %.1f dB\n", side60, side6k);
      EXPECT (side60 < -5.3 - 20.0 && side6k > -12.0, "lows collapse to mono (side 20+ dB down), highs stay wide"); }
}


static void testAnchorCore()
{
    std::printf ("The Anchor clipper suite: curves, 16x, 4-band, PAM, limiter, squash detector\n");
    using SolutionDSP::AnchorCore;
    const double fs = 48000.0; const int N = 48000;
    auto run = [&] (AnchorCore::Params p, std::function<float (int)> gen, std::vector<float>& L, AnchorCore* keep = nullptr) {
        AnchorCore local; AnchorCore& c = keep ? *keep : local; c.prepare (fs, 512);
        L.assign (N, 0); std::vector<float> R (N);
        for (int i = 0; i < N; ++i) L[(size_t) i] = R[(size_t) i] = gen (i);
        for (int o = 0; o < N; o += 512) c.process (L.data() + o, R.data() + o, std::min (512, N - o), p);
        return c.getLatency();
    };
    auto sine = [&] (double hz, double a) { return [=] (int i) { return (float) (a * std::sin (2 * juce::MathConstants<double>::pi * hz * i / fs)); }; };
    std::vector<float> L;
    // off = original, exactly delayed
    { AnchorCore::Params p; const int lat = run (p, sine (440, 0.5), L); bool ok = true;
      for (int i = lat; i < N; ++i) ok &= std::abs (L[(size_t) i] - sine (440, 0.5) (i - lat)) < 1e-6f;
      EXPECT (ok && lat > 0, "off: untouched, just delayed by the fixed %d samples", lat); }
    // same latency and alignment at every oversampling setting: an impulse lands on the same sample
    { int where[5];
      for (int k = 0; k < 5; ++k) { AnchorCore::Params p; p.on = true; p.osIndex = k; p.curve = AnchorCore::Hard; p.ceilingDb = 0;
        run (p, [] (int i) { return i == 1000 ? 0.5f : 0.0f; }, L);
        where[k] = (int) (std::max_element (L.begin(), L.end(), [] (float a, float b) { return std::abs (a) < std::abs (b); }) - L.begin()); }
      EXPECT (where[0] == where[1] && where[1] == where[2] && where[2] == where[3] && where[3] == where[4], "1x..16x all line up (%d %d %d %d %d)", where[0], where[1], where[2], where[3], where[4]); }
    // ceiling holds, drive > 100%
    { AnchorCore::Params p; p.on = true; p.driveDb = 18.0f; p.curve = AnchorCore::Hard; p.ceilingDb = -1.0f; p.osIndex = 4;
      run (p, sine (997, 0.9), L); float pk = 0; for (int i = 4000; i < N; ++i) pk = std::max (pk, std::abs (L[(size_t) i]));
      EXPECT (pk < juce::Decibels::decibelsToGain (-1.0f) * 1.12f, "ceiling holds at +18 dB drive, 16x (peak %.3f)", pk); }
    // PAM: 4-band at 50% blend, no drive -> flat; without PAM the dry/wet phase combs
    { auto gainAt = [&] (bool pam, double hz) { AnchorCore::Params p; p.on = true; p.multiband = true; p.blend = 0.5f; p.pam = pam; p.ceilingDb = 0; p.driveDb = 0;
        run (p, sine (hz, 0.1), L); return toneLevelDb (L.data() + 24000, 24000, hz, fs) - 20 * std::log10 (0.1); };
      float worstPam = 0, worstNo = 0;
      for (double hz : { 80.0, 120.0, 400.0, 1000.0, 3000.0, 6000.0 }) { worstPam = std::max (worstPam, (float) std::abs (gainAt (true, hz))); worstNo = std::max (worstNo, (float) std::abs (gainAt (false, hz))); }
      std::printf ("  50%% blend, 4-band: worst deviation %.2f dB with PAM, %.2f dB without\n", worstPam, worstNo);
      EXPECT (worstPam < 0.3f && worstNo > 2.0f, "PAM keeps a parallel blend flat (comb without it)"); }
    // transparent limiter vs clipper at the same drive
    { AnchorCore c1, c2; AnchorCore::Params p; p.on = true; p.driveDb = 12.0f; p.curve = AnchorCore::Hard; p.ceilingDb = -1.0f;
      run (p, sine (200, 0.5), L, &c1); const float clipDist = c1.getDistortionPct();
      p.limitMode = true; run (p, sine (200, 0.5), L, &c2); const float limDist = c2.getDistortionPct();
      float pk = 0; for (int i = 4000; i < N; ++i) pk = std::max (pk, std::abs (L[(size_t) i]));
      std::printf ("  +12 dB into -1 dB: clipper %.1f%% distortion, limiter %.2f%% (peak %.3f)\n", clipDist, limDist, pk);
      EXPECT (limDist < clipDist * 0.25f && pk <= juce::Decibels::decibelsToGain (-1.0f) + 1e-4f, "limiter mode is far cleaner and still holds the ceiling"); }
    // squash / crest detector
    { AnchorCore a, b; AnchorCore::Params p; p.on = true; p.ceilingDb = 0; p.curve = AnchorCore::Hard;
      auto drums = [&] (int i) { const double t = std::fmod (i / fs, 0.25); return (float) (0.9 * std::exp (-t * 40) * std::sin (2 * juce::MathConstants<double>::pi * 70 * t) + 0.05 * std::sin (2 * juce::MathConstants<double>::pi * 3000 * i / fs)); };
      run (p, drums, L, &a);
      p.driveDb = 20.0f; p.curve = AnchorCore::Hard; run (p, drums, L, &b);
      std::printf ("  detector: clean %.2f%% / crest -%.1f dB -> verdict %d; slammed %.1f%% / crest -%.1f dB -> verdict %d\n", a.getDistortionPct(), a.getCrestLostDb(), a.verdict(), b.getDistortionPct(), b.getCrestLostDb(), b.verdict());
      EXPECT (a.verdict() == 0 && b.verdict() == 3 && b.getCrestLostDb() > 6.0f, "detector tells clean from squashed"); }
    // dynamic multiband: the booming band is driven less
    { AnchorCore a, b; AnchorCore::Params p; p.on = true; p.multiband = true; p.driveDb = 12.0f; p.curve = AnchorCore::Soft; p.knee = 1.0f; p.ceilingDb = 0;
      auto mix = [&] (int i) { return (float) (0.7 * std::sin (2 * juce::MathConstants<double>::pi * 60 * i / fs) + 0.05 * std::sin (2 * juce::MathConstants<double>::pi * 3000 * i / fs)); };
      run (p, mix, L, &a); p.dynamic = true; run (p, mix, L, &b);
      std::printf ("  bass-heavy mix: %.1f%% distortion static, %.1f%% dynamic multiband\n", a.getDistortionPct(), b.getDistortionPct());
      EXPECT (b.getDistortionPct() < a.getDistortionPct() * 0.9f, "dynamic multiband eases the hottest band"); }
    // every curve stays inside the ceiling
    for (int curve = 0; curve < 6; ++curve) { float lo = 1, hi = -1;
      for (float u = -4; u <= 4; u += 0.01f) { const float y = AnchorCore::shape (u, curve, 0.6f); lo = std::min (lo, y); hi = std::max (hi, y); }
      EXPECT (lo >= -1.0001f && hi <= 1.0001f, "curve %d stays within the ceiling", curve); }
}


static void testAetherCore()
{
    std::printf ("The Aether: particle cloud + delay (focus, soften, duck, tape)\n");
    using SolutionDSP::AetherCore;
    const double fs = 48000.0;
    auto run = [&] (AetherCore& c, const AetherCore::Params& p, std::vector<float>& L, std::vector<float>& R) { for (size_t o = 0; o < L.size(); o += 512) c.process (L.data() + o, R.data() + o, (int) std::min<size_t> (512, L.size() - o), p); };
    // neutral = untouched
    { AetherCore c; c.prepare (fs, 512); AetherCore::Params p; std::vector<float> L (4800), R (4800); for (int i = 0; i < 4800; ++i) L[(size_t) i] = R[(size_t) i] = (float) std::sin (i * 0.05);
      auto L0 = L; run (c, p, L, R); EXPECT (L == L0, "mixes at 0: bit-exact pass-through"); }
    // echo lands where it should: free 250 ms, and 1/4 at 120 BPM = 500 ms
    for (auto [ms, label] : { std::pair<double, const char*> { 250.0, "free 250 ms" }, { AetherCore::tempoMs (3, 120.0), "1/4 at 120 BPM" } })
    { AetherCore c; c.prepare (fs, 512); AetherCore::Params p; p.dlyMix = 1.0f; p.fb = 0.0f; p.dlyMs = (float) ms;
      std::vector<float> L (48000, 0.0f), R (48000, 0.0f); L[100] = R[100] = 1.0f; run (c, p, L, R);
      int pk = 200; for (int i = 200; i < 48000; ++i) if (std::abs (L[(size_t) i]) > std::abs (L[(size_t) pk])) pk = i;
      EXPECT (std::abs (pk - 100 - ms * 48.0) <= 2.0, "echo for %s at %.1f ms", label, (pk - 100) / 48.0); }
    // focus + soften: the 3rd repeat of a click keeps much less top end than the 1st
    { auto hfRatio = [&] (float focus, float soften) {
        AetherCore c; c.prepare (fs, 512); AetherCore::Params p; p.dlyMix = 1.0f; p.fb = 0.7f; p.dlyMs = 200.0f; p.focus = focus; p.soften = soften;
        std::vector<float> L (48000, 0.0f), R (48000, 0.0f); L[10] = R[10] = 1.0f; run (c, p, L, R);
        auto hf = [&] (int start) { double e = 0, prev = 0; for (int i = start; i < start + 2400; ++i) { const double d = L[(size_t) i] - prev; prev = L[(size_t) i]; e += d * d; } return e; };
        auto all = [&] (int start) { double e = 0; for (int i = start; i < start + 2400; ++i) e += L[(size_t) i] * L[(size_t) i]; return e; };
        return (hf (9600 + 10 - 200) / all (9600 + 10 - 200)) / (hf (28800 + 10 - 200) / all (28800 + 10 - 200) + 1e-12); };
      const double plain = hfRatio (0, 0), shaped = hfRatio (0.7f, 0.8f);
      std::printf ("  top-end loss 1st -> 3rd repeat: x%.1f plain, x%.1f with focus+soften\n", plain, shaped);
      EXPECT (shaped > plain * 3.0, "focus + soften darken the repeats"); }
    // ducking: repeats are quieter while the input plays than after it stops
    { AetherCore c; c.prepare (fs, 512); AetherCore::Params p; p.dlyMix = 1.0f; p.fb = 0.6f; p.dlyMs = 300.0f; p.duck = 1.0f;
      std::vector<float> L (96000, 0.0f), R (96000, 0.0f);
      for (int i = 0; i < 48000; ++i) L[(size_t) i] = R[(size_t) i] = (float) (0.3 * std::sin (2 * juce::MathConstants<double>::pi * 440 * i / fs));
      auto dry = L; run (c, p, L, R);
      double during = 0, after = 0; for (int i = 36000; i < 48000; ++i) during += std::pow (L[(size_t) i] - dry[(size_t) i], 2); for (int i = 60000; i < 72000; ++i) after += L[(size_t) i] * L[(size_t) i];
      std::printf ("  ducked repeats while playing %.1f dB vs %.1f dB once you stop\n", 10 * std::log10 (during + 1e-12), 10 * std::log10 (after + 1e-12));
      EXPECT (10 * std::log10 (after + 1e-12) - 10 * std::log10 (during + 1e-12) > 10.0, "repeats bloom after you stop playing"); }
    // tape: harmonics in the loop
    { auto h3 = [&] (float tape) { AetherCore c; c.prepare (fs, 512); AetherCore::Params p; p.dlyMix = 1.0f; p.fb = 0.8f; p.dlyMs = 100.0f; p.tape = tape;
        std::vector<float> L (48000), R (48000); for (int i = 0; i < 48000; ++i) L[(size_t) i] = R[(size_t) i] = (float) (0.4 * std::sin (2 * juce::MathConstants<double>::pi * 300 * i / fs)); run (c, p, L, R);
        return toneLevelDb (L.data() + 24000, 24000, 900, fs) - toneLevelDb (L.data() + 24000, 24000, 300, fs); };
      const double clean = h3 (0), tape = h3 (1);
      EXPECT (tape > clean + 15.0, "tape adds odd harmonics in the loop (3rd: %.1f -> %.1f dBc)", clean, tape); }
    // cloud: keeps sounding after the input stops (from the buffer), frozen it holds; octave up puts energy at 2f
    { auto cloudAfter = [&] (bool freeze, int pitch, double& octave) {
        AetherCore c; c.prepare (fs, 512); AetherCore::Params p; p.cloudMix = 1.0f; p.scatter = 0.3f; p.freeze = false; p.pitch = pitch;
        std::vector<float> L (48000 * 3, 0.0f), R (48000 * 3, 0.0f);
        for (int i = 0; i < 48000; ++i) L[(size_t) i] = R[(size_t) i] = (float) (0.3 * std::sin (2 * juce::MathConstants<double>::pi * 220 * i / fs));
        for (size_t o = 0; o < L.size(); o += 512) { p.freeze = freeze && o > 47000; c.process (L.data() + o, R.data() + o, (int) std::min<size_t> (512, L.size() - o), p); }
        octave = toneLevelDb (L.data() + 30000, 16000, 440, fs);
        double e = 0; for (int i = 48000 * 2 + 24000; i < 48000 * 3; ++i) e += L[(size_t) i] * L[(size_t) i]; return 10 * std::log10 (e / 24000 + 1e-20); };
      double o1, o2; const double loose = cloudAfter (false, 0, o1), frozen = cloudAfter (true, 0, o2); double up; cloudAfter (false, 1, up); const double oct = up - o1;
      std::printf ("  cloud 1.5 s after the input stops: %.1f dB free, %.1f dB frozen; 440 Hz %+.1f dB with octave-up grains\n", loose, frozen, oct);
      EXPECT (frozen > -40.0 && frozen > loose + 10.0, "freeze holds the cloud"); EXPECT (oct > 15.0, "octave-up grains sound an octave up"); }
}


static void testMosaicCore()
{
    std::printf ("The Mosaic: STFT spectral morph, 4-node pad, transient preservation\n");
    using SolutionDSP::MosaicCore;
    const double fs = 48000.0; const int N = 48000 * 3;
    juce::Random rng (7);
    auto noise = [&] (std::vector<float>& L, std::vector<float>& R, bool dark) { L.assign (N, 0); R.assign (N, 0); double z = 0;
        for (int i = 0; i < N; ++i) { const double w = rng.nextFloat() * 2 - 1; z += (w - z) * (dark ? 0.05 : 1.0); L[(size_t) i] = R[(size_t) i] = (float) (dark ? z * 2.0 : w * 0.2); } };
    auto run = [&] (MosaicCore& c, const MosaicCore::Params& p, std::vector<float>& L, std::vector<float>& R) { for (int o = 0; o < N; o += 512) c.process (L.data() + o, R.data() + o, std::min (512, N - o), p); };
    // morph 0 reconstructs the input exactly, delayed by 4096, at every FFT size
    for (int k = 0; k < 3; ++k)
    { MosaicCore c; c.prepare (fs, 512); MosaicCore::Params p; p.morph = 0; p.sizeIndex = k;
      std::vector<float> L, R; noise (L, R, false); const auto in = L; run (c, p, L, R);
      double e = 0, sig = 0; for (int i = 20000; i < N; ++i) { const double d = L[(size_t) i] - in[(size_t) i - 4096]; e += d * d; sig += in[(size_t) i - 4096] * in[(size_t) i - 4096]; }
      EXPECT (10 * std::log10 (sig / (e + 1e-20)) > 60.0, "FFT %d: morph 0 = the input, 4096 samples later (%.0f dB)", 1024 << k, 10 * std::log10 (sig / (e + 1e-20))); }
    // band level helper
    auto tilt = [&] (const std::vector<float>& x) { return toneLevelDb (nullptr, 0, 0, fs), 0.0; };
    juce::ignoreUnused (tilt);
    auto bandDb = [&] (const std::vector<float>& x, double lo, double hi) {   // crude: energy of a band via a 2-pole bandpass
        SolutionDSP::DBiquad h, l; h.set (1, fs, lo, 0.707); l.set (0, fs, hi, 0.707); double e = 0;
        for (int i = 0; i < N; ++i) { const double y = l.run (h.run (x[(size_t) i])); if (i > 40000) e += y * y; } return 10 * std::log10 (e + 1e-20); };
    // morph toward Air (corner A: x 0, y 1) tilts white noise up
    { MosaicCore c; c.prepare (fs, 512); MosaicCore::Params p; p.morph = 1.0f; p.x = 0; p.y = 1; p.preserve = 0;
      std::vector<float> L, R; noise (L, R, false); const auto in = L; run (c, p, L, R);
      const double before = bandDb (in, 6000, 12000) - bandDb (in, 100, 200), after = bandDb (L, 6000, 12000) - bandDb (L, 100, 200);
      std::printf ("  Air node: 8 kHz vs 150 Hz %.1f dB -> %.1f dB\n", before, after);
      EXPECT (after > before + 8.0, "morphing toward Air brightens"); }
    // capture: a dark sound captured into corner D becomes that corner's fingerprint
    { MosaicCore c; c.prepare (fs, 512); MosaicCore::Params p; p.morph = 0;
      std::vector<float> L, R; noise (L, R, true); run (c, p, L, R);
      c.setNode (3, c.liveFingerprint()); const auto d = c.getNode (3);
      EXPECT (d[6] - d[24] > 10.0f, "captured fingerprint is dark (80 Hz %.1f vs 5 kHz %.1f dB)", d[6], d[24]); }
    // transient preservation: a click keeps more of its original shape with Preserve on
    { auto clickErr = [&] (float preserve) { MosaicCore c; c.prepare (fs, 512); MosaicCore::Params p; p.morph = 1.0f; p.x = 1; p.y = 0; p.preserve = preserve;
        std::vector<float> L (N, 0.0f), R (N, 0.0f); for (int i = 0; i < N; ++i) { const double t = std::fmod (i / fs, 0.5); L[(size_t) i] = R[(size_t) i] = (float) (0.03 * (rng.nextFloat() - 0.5) + (t < 0.004 ? 0.8 * std::sin (2 * juce::MathConstants<double>::pi * 3000 * t) : 0.0)); }
        const auto in = L; run (c, p, L, R);
        double e = 0, s = 0; for (int k = 2; k < 5; ++k) for (int i = k * 24000; i < k * 24000 + 192; ++i) { const double d = L[(size_t) i + 4096] - in[(size_t) i]; e += d * d; s += in[(size_t) i] * in[(size_t) i]; }
        return 10 * std::log10 (s / (e + 1e-20)); };
      const double off = clickErr (0), on = clickErr (1);
      std::printf ("  click fidelity under a heavy morph: %.1f dB, %.1f dB with transient preserve\n", off, on);
      EXPECT (on > off + 3.0, "transient preservation keeps hits intact"); }
    // in the plugin: latency appears only while the morph is on
    { SolutionAudioProcessor proc ("TheMosaic"); proc.prepareToPlay (48000.0, 512);
      const int before = proc.getLatencySamples();
      setParam (proc, "mosaic_on", 1.0f); proc.applyPendingChanges();
      const int on = proc.getLatencySamples();
      setParam (proc, "mosaic_on", 0.0f); proc.applyPendingChanges();
      EXPECT (on - before == 4096 && proc.getLatencySamples() == before, "morph adds 4096 samples of latency only while on (%d -> %d -> %d)", before, on, proc.getLatencySamples()); }
}


static void testVoidCore()
{
    std::printf ("The Void: drawn room -> image-source reflections + Sabine tail, warp, phase scramble\n");
    using namespace SolutionDSP;
    VoidRoom room; room.src = { 2, 3 }; room.lis = { 6, 3 }; room.absorb = 0.3f;
    auto taps = room.taps (64);
    auto hasTap = [&] (float ms) { for (auto& t : taps) if (std::abs (t.delay - ms) < 0.05f) return true; return false; };
    EXPECT (hasTap (4.05f / 343.0f * 1000.0f) && hasTap (8.0f / 343.0f * 1000.0f + 0.15f) | hasTap (8.05f / 343.0f * 1000.0f),
            "direct sound (4 m) and the left-wall reflection (8 m) arrive on time");
    const float expectRt = 0.161f * 144.0f / (180.0f * 0.3f);
    EXPECT (std::abs (room.rt60() - expectRt) < 0.01f, "Sabine RT60 of an 8x6x3 m room at 30%% absorption: %.3f s (expect %.3f)", room.rt60(), expectRt);
    // warp bends path lengths: d^(1+w)
    { VoidRoom w = room; w.warp = 0.3f; auto t2 = w.taps (64); float direct = 1e9f; for (auto& t : t2) if (t.order == 0) direct = t.delay;
      EXPECT (std::abs (direct - std::pow (4.05f, 1.3f) / 343.0f * 1000.0f) < 0.05f, "warp bends the direct path (%.2f ms)", direct); }
    // the real thing: impulse -> direct at the right time, tail decays at about the Sabine rate
    { const double fs = 48000.0; VoidCore c; c.prepare (fs, 512); c.setRoom (room);
      const int N = (int) (fs * 1.5); std::vector<float> L (N, 0.0f), R (N, 0.0f); L[0] = R[0] = 1.0f;
      for (int o = 0; o < N; o += 512) c.process (L.data() + o, R.data() + o, std::min (512, N - o), 1.0f, 0.0f);
      int first = 1; while (first < N && std::abs (L[(size_t) first]) + std::abs (R[(size_t) first]) < 1e-4f) ++first;
      EXPECT (std::abs (first / fs * 1000.0 - 4.05 / 343.0 * 1000.0) < 0.3, "first arrival at %.2f ms", first / fs * 1000.0);
      auto win = [&] (double t0) { double e = 0; for (int i = (int) (t0 * fs); i < (int) ((t0 + 0.05) * fs); ++i) e += L[(size_t) i] * L[(size_t) i] + R[(size_t) i] * R[(size_t) i]; return 10 * std::log10 (e + 1e-30); };
      const double slope = (win (0.1) - win (0.4)) / 0.3;               // dB per second
      const double rt = 60.0 / slope;
      std::printf ("  measured tail RT60 %.2f s (Sabine %.2f s)\n", rt, expectRt);
      EXPECT (rt > expectRt * 0.6 && rt < expectRt * 1.6, "tail decays at about the room's RT60"); }
    // position: source to the listener's left -> louder on the left
    { VoidRoom p = room; p.src = { 1, 5.5f }; p.lis = { 4, 2 }; double l = 0, r = 0; for (auto& t : p.taps (64)) if (t.order == 0) { l = t.gl; r = t.gr; }
      VoidRoom q = room; q.src = { 7, 5.5f }; q.lis = { 4, 2 }; double l2 = 0, r2 = 0; for (auto& t : q.taps (64)) if (t.order == 0) { l2 = t.gl; r2 = t.gr; }
      EXPECT (l > r && r2 > l2, "a source on the left sounds on the left, on the right on the right"); }
    // phase scramble: same energy, decorrelated sides
    { const double fs = 48000.0; VoidCore c; c.prepare (fs, 512); c.setRoom (room); const int N = 48000;
      juce::Random rng (3); std::vector<float> L (N), R (N); for (int i = 0; i < N; ++i) L[(size_t) i] = R[(size_t) i] = rng.nextFloat() - 0.5f;
      double ein = 0; for (auto x : L) ein += x * x;
      for (int o = 0; o < N; o += 512) c.process (L.data() + o, R.data() + o, std::min (512, N - o), 0.0f, 1.0f);
      double eout = 0, lr = 0, ll = 0, rr = 0; for (int i = 4800; i < N; ++i) { eout += L[(size_t) i] * L[(size_t) i]; lr += L[(size_t) i] * R[(size_t) i]; ll += L[(size_t) i] * L[(size_t) i]; rr += R[(size_t) i] * R[(size_t) i]; }
      const double corr = lr / std::sqrt (ll * rr), dB = 10 * std::log10 (eout / (ein * (N - 4800.0) / N));
      std::printf ("  scramble: level %+.2f dB, L/R correlation %.2f (mono in)\n", dB, corr);
      EXPECT (std::abs (dB) < 1.0 && corr < 0.5, "scramble keeps the level and decorrelates"); }
}


static void testOrbitCore()
{
    std::printf ("The Orbit: triode tube (true bypass) + Regen Throttle clocked loop\n");
    using SolutionDSP::OrbitCore;
    const double fs = 48000.0;
    auto run = [&] (OrbitCore& c, const OrbitCore::Params& p, std::vector<float>& L, std::vector<float>& R) { for (size_t o = 0; o < L.size(); o += 512) c.process (L.data() + o, R.data() + o, (int) std::min<size_t> (512, L.size() - o), p); };
    auto sineBuf = [&] (double hz, double a, int N) { std::vector<float> v (N); for (int i = 0; i < N; ++i) v[(size_t) i] = (float) (a * std::sin (2 * juce::MathConstants<double>::pi * hz * i / fs)); return v; };
    { OrbitCore c; c.prepare (fs, 512); OrbitCore::Params p; auto L = sineBuf (200, 0.5, 9600), R = L; const auto in = L; run (c, p, L, R);
      EXPECT (L == in, "tube off + loop off = true bypass (bit-exact)"); }
    { OrbitCore c; c.prepare (fs, 512); OrbitCore::Params p; p.tubeOn = true; p.drive = 0.5f; p.bias = 0.2f; auto L = sineBuf (200, 0.3, 48000), R = L; run (c, p, L, R);
      const double f = toneLevelDb (L.data() + 24000, 24000, 200, fs), h2 = toneLevelDb (L.data() + 24000, 24000, 400, fs) - f, h3 = toneLevelDb (L.data() + 24000, 24000, 600, fs) - f;
      std::printf ("  triode: H2 %.1f dBc, H3 %.1f dBc\n", h2, h3);
      EXPECT (h2 > -35.0 && h2 > h3, "even (2nd) harmonic leads, like a triode"); }
    { auto gainAt = [&] (double amp) { OrbitCore c; c.prepare (fs, 512); OrbitCore::Params p; p.tubeOn = true; p.drive = 0.6f; auto L = sineBuf (150, amp, 48000), R = L; run (c, p, L, R);
        return toneLevelDb (L.data() + 24000, 24000, 150, fs) - 20 * std::log10 (amp); };
      const double quiet = gainAt (0.01), loud = gainAt (0.5);
      std::printf ("  tube gain: %.1f dB quiet, %.1f dB loud (sag + saturation)\n", quiet, loud);
      EXPECT (quiet - loud > 3.0, "loud passages compress"); }
    { auto repeats = [&] (float throttle, float clock, double& firstHf) { OrbitCore c; c.prepare (fs, 512); OrbitCore::Params p; p.regenMix = 1.0f; p.regen = throttle; p.regenMs = 200.0f; p.clockHz = clock;
        const int N = 48000; std::vector<float> L (N, 0.0f), R (N, 0.0f); juce::Random rng (5); for (int i = 0; i < 480; ++i) L[(size_t) i] = R[(size_t) i] = rng.nextFloat() - 0.5f;
        run (c, p, L, R);
        auto e = [&] (int s0) { double x = 0; for (int i = s0; i < s0 + 600; ++i) x += L[(size_t) i] * L[(size_t) i]; return 10 * std::log10 (x + 1e-20); };
        { SolutionDSP::DBiquad hp; hp.set (1, fs, 4000, 0.707); double h = 0, a = 0; for (int i = 9600; i < 10600; ++i) { const double y = hp.run (L[(size_t) i]); h += y * y; a += L[(size_t) i] * L[(size_t) i]; } firstHf = 10 * std::log10 (h / (a + 1e-20)); }
        return std::make_pair (e (9600), e (3 * 9600)); };
      double hf1, hf2, hf3;
      const auto lo = repeats (0.4f, 48000, hf1), hi = repeats (0.9f, 48000, hf2); repeats (0.4f, 4000, hf3);
      std::printf ("  regen: 3rd repeat %.1f dB (throttle 0.4) vs %.1f dB (0.9); top-end share %.1f dB at 48 kHz clock, %.1f dB at 4 kHz\n", lo.second, hi.second, hf1, hf3);
      EXPECT (lo.first > -40.0, "first repeat arrives on time (200 ms)");
      EXPECT (hi.second > lo.second + 10.0, "the throttle keeps more repeats alive");
      EXPECT (hf3 < hf1 - 15.0, "a lower loop clock darkens the repeats (bucket-brigade)"); }
}


static void testMatrix()
{
    std::printf ("The Matrix: LFOs / envelopes / macros routed to any control on any track\n");
    using namespace SolutionDSP;
    EXPECT (std::abs (Mod::shape (0, 0.25) - 1.0f) < 1e-5f && std::abs (Mod::shape (1, 0.5) - 1.0f) < 1e-5f && Mod::shape (4, 0.1) == 1.0f && Mod::shape (4, 0.6) == -1.0f, "LFO shapes");
    bool smooth = true; for (double ph = 0; ph < 5; ph += 0.001) smooth &= std::abs (Mod::shape (6, ph + 0.001) - Mod::shape (6, ph)) < 0.02f;
    EXPECT (smooth, "smooth random never jumps");
    auto matrix = std::make_unique<SolutionAudioProcessor> ("TheMatrix"); matrix->prepareToPlay (48000.0, 512);
    auto a = std::make_unique<SolutionAudioProcessor> ("TheStage"), b = std::make_unique<SolutionAudioProcessor> ("TheStage");
    a->prepareToPlay (48000.0, 512); b->prepareToPlay (48000.0, 512);
    juce::Array<juce::var> routes;
    auto route = [&] (int slot, const char* id, int src, double depth, double phase) { juce::DynamicObject::Ptr o = new juce::DynamicObject(); o->setProperty ("slot", slot); o->setProperty ("id", id);
        o->setProperty ("src", src); o->setProperty ("depth", depth); o->setProperty ("phase", phase); routes.add (juce::var (o.get())); };
    route (a->getRackSlot(), "stage_width", Mod::Lfo1, 1.0, 0.0);
    route (b->getRackSlot(), "stage_width", Mod::Lfo1, 1.0, 0.5);                 // same LFO, half a cycle later ("poly")
    route (a->getRackSlot(), "global_mix", Mod::Macro1, -0.5, 0.0);
    setParam (*matrix, "mtx_lfo1_rate", 1.0f); setParam (*matrix, "mtx_lfo1_shape", 0.0f); setParam (*matrix, "mtx_macro1", 0.6f);
    matrix->setMatrixRoutes (routes);
    juce::MidiBuffer midi; juce::AudioBuffer<float> buf (2, 512);
    float minA = 9, maxA = -9; bool opposite = true;
    for (int k = 0; k < 94; ++k)       // ~1 s
    {
        buf.clear(); matrix->processBlock (buf, midi); buf.clear(); a->processBlock (buf, midi); buf.clear(); b->processBlock (buf, midi);
        const float oa = a->modOffsetFor ("stage_width"), ob = b->modOffsetFor ("stage_width");
        minA = std::min (minA, oa); maxA = std::max (maxA, oa);
        if (std::abs (oa) > 0.3f) opposite &= (oa > 0) != (ob > 0);
    }
    std::printf ("  LFO 1 on width: offset %.2f .. %.2f; macro 0.6 x -50%% on mix: %.2f\n", minA, maxA, a->modOffsetFor ("global_mix"));
    EXPECT (minA < -0.9f && maxA > 0.9f, "a 1 Hz sine sweeps width through its whole range in a second");
    EXPECT (opposite, "phase offset 0.5: the second track moves the opposite way");
    EXPECT (std::abs (a->modOffsetFor ("global_mix") + 0.3f) < 0.01f, "macro routes are unipolar and scaled (0.6 x -0.5 = -0.3)");
    EXPECT (std::abs (a->pv ("global_mix") - 0.7f) < 0.01f, "the control the audio reads is moved (1.0 - 0.3)");
    // tempo lock: 1/4 at the host's beat position
    { FakePlayHead ph; ph.t = 0; matrix->setPlayHead (&ph); setParam (*matrix, "mtx_lfo1_sync", 3.0f);
      struct PPQ : juce::AudioPlayHead { double q = 2.25; juce::Optional<PositionInfo> getPosition() const override { PositionInfo p; p.setIsPlaying (true); p.setPpqPosition (q); p.setBpm (120); return p; } } pq;
      matrix->setPlayHead (&pq); buf.clear(); matrix->processBlock (buf, midi);
      EXPECT (std::abs (matrix->getRackBus().mod.lfoPhase[0].load() - 2.25) < 1e-6, "1/4-synced LFO follows the host's beat (phase %.3f)", matrix->getRackBus().mod.lfoPhase[0].load());
      matrix->setPlayHead (nullptr); }
    // saved with the Matrix's session
    { juce::MemoryBlock st; matrix->getStateInformation (st); EXPECT (juce::String::fromUTF8 ((const char*) st.getData(), (int) st.getSize()).isNotEmpty() && matrix->matrixRoutesJson().size() == 3, "routes kept in the session"); }
    // the Matrix leaves: its routes stop
    matrix.reset(); buf.clear(); a->processBlock (buf, midi);
    EXPECT (a->modOffsetFor ("stage_width") == 0.0f, "removing the Matrix removes its modulation");
}


static void testLandCore()
{
    std::printf ("The Land: ground reflection notch, surfaces, terrain echoes, wind\n");
    using SolutionDSP::LandCore;
    const double fs = 48000.0;
    const float f0 = LandCore::firstNotchHz (10.0f, 1.5f, 1.7f);
    auto levelAt = [&] (double hz, LandCore::Params p, double from = 0.5, double len = 0.5) {
        LandCore c; c.prepare (fs, 512); const int N = (int) (fs * (from + len)); std::vector<float> L (N), R (N);
        for (int i = 0; i < N; ++i) L[(size_t) i] = R[(size_t) i] = (float) (0.3 * std::sin (2 * juce::MathConstants<double>::pi * hz * i / fs));
        for (int o = 0; o < N; o += 512) c.process (L.data() + o, R.data() + o, std::min (512, N - o), p);
        return toneLevelDb (L.data() + (int) (from * fs), (int) (len * fs), hz, fs) - 20 * std::log10 (0.3); };
    LandCore::Params p; p.ground = 1; p.dist = 10; p.srcH = 1.5f; p.lisH = 1.7f; p.air = false;
    const double notch = levelAt (f0, p), peak = levelAt (2 * f0, p);
    std::printf ("  concrete, 10 m: notch at %.0f Hz %.1f dB, %.0f Hz %+.1f dB\n", f0, notch, 2 * f0, peak);
    EXPECT (notch < -15.0 && peak > 4.0, "hard ground: deep notch where the bounce cancels, lift where it adds");
    p.ground = 2; const double snowNotch = levelAt (f0, p);
    EXPECT (snowNotch > notch + 8.0, "snow swallows the bounce: shallow notch (%.1f dB)", snowNotch);
    // canyon: impulse -> echo at 52 ms
    { LandCore c; c.prepare (fs, 512); LandCore::Params q; q.terrain = 2; q.air = false; q.ground = 2; const int N = 9600; std::vector<float> L (N, 0.0f), R (N, 0.0f); L[0] = R[0] = 1.0f;
      for (int o = 0; o < N; o += 512) c.process (L.data() + o, R.data() + o, std::min (512, N - o), q);
      int pk = 1000; for (int i = 1000; i < N; ++i) if (std::abs (L[(size_t) i]) > std::abs (L[(size_t) pk])) pk = i;
      EXPECT (std::abs (pk / fs * 1000.0 - 52.0) < 0.5, "canyon wall echo at %.1f ms", pk / fs * 1000.0); }
    // wind moves the notch: the level at f0 changes over time
    { LandCore c; c.prepare (fs, 512); LandCore::Params q = p; q.ground = 1; q.wind = 1.0f; const int N = (int) (fs * 6); std::vector<float> L (N), R (N);
      for (int i = 0; i < N; ++i) L[(size_t) i] = R[(size_t) i] = (float) (0.3 * std::sin (2 * juce::MathConstants<double>::pi * f0 * i / fs));
      for (int o = 0; o < N; o += 512) c.process (L.data() + o, R.data() + o, std::min (512, N - o), q);
      double lo = 0, hi = -200; for (int w = 1; w < 30; ++w) { const double v = toneLevelDb (L.data() + w * 9600, 4800, f0, fs); lo = std::min (lo, v); hi = std::max (hi, v); }
      std::printf ("  wind: level at the notch swings %.1f dB\n", hi - lo);
      EXPECT (hi - lo > 6.0, "wind makes the ground effect drift"); }
}


static void testBridgeHosting()
{
    std::printf ("The Bridge: hosting a real VST3 (The Stage), latency, dry alignment, CV knobs, session\n");
    auto vst = juce::File::getCurrentWorkingDirectory().getChildFile ("TheStage_artefacts/Release/VST3/The Stage.vst3");
    if (! vst.exists()) vst = juce::File::getSpecialLocation (juce::File::currentExecutableFile).getParentDirectory().getParentDirectory().getParentDirectory().getChildFile ("TheStage_artefacts/Release/VST3/The Stage.vst3");
    const bool hasBinary = vst.findChildFiles (juce::File::findFiles, true, "*.so").size() + vst.findChildFiles (juce::File::findFiles, true, "*.vst3").size()
                           + vst.findChildFiles (juce::File::findFiles, true, "The Stage").size() > 0;
    if (! vst.exists() || ! hasBinary) { std::printf ("  (The Stage VST3 not built - skipped)\n"); return; }
    const double fs = 48000.0; const int bs = 512;
    auto proc = std::make_unique<SolutionAudioProcessor> ("TheBridge"); proc->prepareToPlay (fs, bs);
    const int base = proc->getLatencySamples();
    juce::String err;
    const bool ok = proc->bridgeLoad (0, vst.getFullPathName(), err);
    EXPECT (ok, "loads a VST3 into slot 1 (%s)", err.toRawUTF8());
    if (! ok) return;
    auto* hosted = proc->bridge.instance (0);
    const int hostedLat = hosted->getLatencySamples();
    EXPECT (proc->getLatencySamples() == base + hostedLat && hostedLat > 0, "the hosted plugin's latency is reported (%d + %d)", base, hostedLat);
    auto info = proc->bridgeJson();
    EXPECT (info["slots"][0]["name"].toString() == "The Stage", "slot shows the plugin (%s)", info["slots"][0]["name"].toString().toRawUTF8());
    // mix 0: the hosted plugin is fully dry, so output = the no-plugin output delayed by its latency
    auto run = [&] (SolutionAudioProcessor& p, std::vector<float>& out) { juce::MidiBuffer midi; juce::AudioBuffer<float> b (2, bs); out.clear();
        for (int k = 0; k < 60; ++k) { for (int i = 0; i < bs; ++i) { const float v = (float) (0.3 * std::sin (2 * juce::MathConstants<double>::pi * 220 * (k * bs + i) / fs)); b.setSample (0, i, v); b.setSample (1, i, v); }
            p.processBlock (b, midi); out.insert (out.end(), b.getReadPointer (0), b.getReadPointer (0) + bs); } };
    std::vector<float> empty, dryMix, wetMix;
    { auto plain = std::make_unique<SolutionAudioProcessor> ("TheBridge"); plain->prepareToPlay (fs, bs); run (*plain, empty); }
    proc->bridge.slot (0).mix = 0.0f; run (*proc, dryMix);
    double e = 0, sig = 0; for (size_t i = 8000; i + hostedLat < dryMix.size(); ++i) { const double d = dryMix[i + (size_t) hostedLat] - empty[i]; e += d * d; sig += empty[i] * empty[i]; }
    EXPECT (10 * std::log10 (sig / (e + 1e-20)) > 60.0, "dry path is delayed to match the plugin exactly (%.0f dB)", 10 * std::log10 (sig / (e + 1e-20)));
    // CV knob 1 learns a hosted parameter, then drives it
    int idx = -1; auto& ps = hosted->getParameters();
    for (int i = 0; i < ps.size(); ++i) if (ps[i]->getName (64).containsIgnoreCase ("Stage Width")) idx = i;
    proc->bridge.armLearn (0);
    if (idx >= 0) ps[idx]->setValueNotifyingHost (0.3f);
    EXPECT (proc->bridge.knobMap (0).param == idx && idx >= 0, "knob 1 learned '%s'", proc->bridge.knobTarget (0).toRawUTF8());
    setParam (*proc, "bridge_k1", 0.0f); { juce::MidiBuffer midi; juce::AudioBuffer<float> b (2, bs); b.clear(); proc->processBlock (b, midi); }
    proc->bridge.slot (0).mix = 1.0f;
    EXPECT (idx >= 0 && ps[idx]->getValue() < 0.01f, "moving the Bridge knob moves the hosted control (%.3f)", idx >= 0 ? ps[idx]->getValue() : -1.0f);
    run (*proc, wetMix);
    double diff = 0; for (size_t i = 8000; i < wetMix.size() && i < dryMix.size(); ++i) diff += std::abs (wetMix[i] - dryMix[i]);
    EXPECT (diff > 1.0, "with mix 100%% the hosted plugin is heard");
    // session: the plugin, its state and the knob mapping come back
    juce::MemoryBlock st; proc->getStateInformation (st);
    auto again = std::make_unique<SolutionAudioProcessor> ("TheBridge"); again->prepareToPlay (fs, bs);
    again->setStateInformation (st.getData(), (int) st.getSize());
    EXPECT (again->bridge.instance (0) != nullptr && again->bridge.knobMap (0).param == idx, "session restores the hosted plugin and the knob mapping");
    proc->bridgeUnload (0);
    EXPECT (proc->getLatencySamples() == base, "unloading gives the latency back");
}

static void testSidechainLink()
{
    std::printf ("Sidechain over Rack Link: a track sends, another reads the same samples one block later\n");
    auto sender = std::make_unique<SolutionAudioProcessor> ("TheStage"); sender->prepareToPlay (48000.0, 512);
    setParam (*sender, "sc_send", 2.0f);                     // channel B
    FakePlayHead ph; sender->setPlayHead (&ph);
    juce::MidiBuffer midi; juce::AudioBuffer<float> b (2, 512);
    for (int k = 0; k < 4; ++k) { ph.t = k * 512 / 48000.0; for (int i = 0; i < 512; ++i) { b.setSample (0, i, (float) (k * 512 + i)); b.setSample (1, i, -(float) (k * 512 + i)); } sender->processBlock (b, midi); }
    std::vector<float> L (512), R (512);
    sender->getRackBus().mod.sidechain[1].read (L.data(), R.data(), 512, 3 * 512, 512);     // the receiver's block 3, one block behind
    EXPECT (L[0] == 1024.0f && L[511] == 1535.0f && R[10] == -1034.0f, "receiver gets the sender's samples, timeline-aligned (%.0f .. %.0f)", L[0], L[511]);
    sender->setPlayHead (nullptr);
}


static void testSkinStore()
{
    std::printf ("Skin library: save, rename, pack export / import, delete\n");
    auto dir = juce::File::getSpecialLocation (juce::File::tempDirectory).getChildFile ("solution_skins_test"); dir.deleteRecursively();
    juce::MemoryBlock jpg; { juce::Image img (juce::Image::RGB, 64, 38, true); juce::Graphics g (img); g.fillAll (juce::Colours::orange); juce::MemoryOutputStream mo; juce::JPEGImageFormat f; f.writeImageToStream (img, mo); jpg = mo.getMemoryBlock(); }
    const auto key = SolutionSkins::save (dir, "Vidalia Night", jpg.getData(), jpg.getSize(), "#ff8800", "nope");
    EXPECT (key == "custom_vidalia_night" && dir.getChildFile (key + ".jpg").existsAsFile(), "saved as %s", key.toRawUTF8());
    EXPECT (SolutionSkins::readList (dir)[0]["accent2"].toString() == "#38BDF8", "bad colours fall back safely");
    EXPECT (SolutionSkins::rename (dir, key, "Vidalia Friday Night") && SolutionSkins::readList (dir)[0]["name"].toString() == "Vidalia Friday Night", "rename");
    const auto pack = dir.getSiblingFile ("test.solutionskin");
    EXPECT (SolutionSkins::exportPack (dir, juce::StringArray (key), pack) && pack.getSize() > 100, "pack exported");
    EXPECT (SolutionSkins::remove (dir, key) && ! dir.getChildFile (key + ".jpg").exists() && SolutionSkins::readList (dir).size() == 0, "deleted");
    EXPECT (! SolutionSkins::remove (dir, "../../etc"), "refuses anything that isn't one of your skins");
    EXPECT (SolutionSkins::importPack (dir, pack) == 1 && dir.getChildFile (key + ".jpg").existsAsFile(), "pack imported back");
    dir.deleteRecursively(); pack.deleteFile();
}


static void testFoley()
{
    std::printf ("Foley from picture: motion -> wind, side -> pan, hit -> impact, wet -> rain\n");
    using SolutionDSP::FoleySynth;
    const double fs = 48000.0;
    auto render = [&] (FoleySynth::Control c, double secs, double& l, double& r, std::vector<float>* keep = nullptr) {
        FoleySynth f; f.prepare (fs); f.setControl (c); const int N = (int) (secs * fs); std::vector<float> L (N, 0.0f), R (N, 0.0f);
        for (int o = 0; o < N; o += 512) f.process (L.data() + o, R.data() + o, std::min (512, N - o), 1.0f);
        l = r = 0; for (int i = N / 2; i < N; ++i) { l += L[(size_t) i] * L[(size_t) i]; r += R[(size_t) i] * R[(size_t) i]; }
        if (keep) *keep = L; };
    double l0, r0, l1, r1;
    render ({}, 1.0, l0, r0); render ({ 0.8f, 0.0f, 0, 0, 0 }, 1.0, l1, r1);
    EXPECT (l0 < 1e-9 && l1 > 1e-3, "still picture is silent, motion brings wind (%.4f)", l1);
    render ({ 0.8f, 1.0f, 0, 0, 0 }, 1.0, l1, r1);
    EXPECT (r1 > l1 * 1.5, "motion on the right sounds on the right (R/L %.1f)", r1 / (l1 + 1e-12));
    { FoleySynth f; f.prepare (fs); std::vector<float> L (24000, 0.0f), R (24000, 0.0f);
      f.setControl ({ 0, 0, 0, 1.0f, 0 }); for (int o = 0; o < 24000; o += 512) f.process (L.data() + o, R.data() + o, std::min (512, 24000 - o), 1.0f);
      const double thump = toneLevelDb (L.data(), 4800, 115, fs), later = toneLevelDb (L.data() + 19200, 4800, 115, fs);
      EXPECT (thump > -30.0 && thump > later + 20.0, "a hit makes a low thump that dies away (%.1f -> %.1f dB)", thump, later); }
    { FoleySynth f; f.prepare (fs); std::vector<float> L (48000, 0.0f), R (48000, 0.0f); f.setControl ({ 0, 0, 0.9f, 0, 0 });
      for (int o = 0; o < 48000; o += 512) f.process (L.data() + o, R.data() + o, std::min (512, 48000 - o), 1.0f);
      double e = 0; for (int i = 0; i < 24000; ++i) e += L[(size_t) i] * L[(size_t) i];
      EXPECT (e > 1.0, "fast motion makes a whoosh (%.1f)", e); }
    render ({ 0, 0, 0, 0, 1.0f }, 2.0, l1, r1);
    EXPECT (l1 > 1e-2, "a wet picture rains (%.3f)", l1);
}


static void testSpatialOutput()
{
    std::printf ("Surround / Atmos / ambisonic output: layouts, placement, energy, LFE, ambisonics\n");
    using CS = juce::AudioChannelSet;
    auto make = [] (CS in, CS out) { auto p = std::make_unique<SolutionAudioProcessor> ("TheStage"); juce::AudioProcessor::BusesLayout l; l.inputBuses.add (in); l.outputBuses.add (out);
        const bool ok = p->setBusesLayout (l); p->prepareToPlay (48000.0, 512); return std::make_pair (std::move (p), ok); };
    { juce::AudioProcessor::BusesLayout l; SolutionAudioProcessor p ("TheStage");
      l.inputBuses.add (CS::stereo()); l.outputBuses.add (CS::create7point1point4()); const bool a = p.checkBusesLayoutSupported (l);
      l.inputBuses.getReference (0) = CS::create5point1(); l.outputBuses.getReference (0) = CS::create5point1(); const bool b = p.checkBusesLayoutSupported (l);
      l.outputBuses.getReference (0) = CS::create7point1point4(); const bool c = p.checkBusesLayoutSupported (l);
      EXPECT (a && b && ! c, "stereo->7.1.4 and 5.1->5.1 accepted, 5.1->7.1.4 refused"); }
    auto runAt = [&] (CS out, float az, float el, float width, float hz, std::vector<double>& energy, SolutionAudioProcessor** keep = nullptr, CS in = CS::stereo()) {
        auto pr = make (in, out); auto& p = *pr.first;
        setParam (p, "stage_azimuth", az); setParam (p, "stage_elevation", el); setParam (p, "stage_width", width); setParam (p, "global_mix", 0.0f);
        const int ch = std::max (in.size(), out.size()); juce::AudioBuffer<float> b (ch, 512); juce::MidiBuffer m; energy.assign ((size_t) out.size(), 0.0);
        for (int k = 0; k < 60; ++k)
        {
            b.clear();
            for (int c = 0; c < in.size(); ++c) for (int i = 0; i < 512; ++i) b.setSample (c, i, (float) (0.2 * std::sin (2 * juce::MathConstants<double>::pi * hz * (k * 512 + i) / 48000.0)) * (in.size() > 2 && in.getTypeOfChannel (c) != CS::centre ? 0.0f : 1.0f));
            p.processBlock (b, m);
            if (k > 20) for (int c = 0; c < out.size(); ++c) for (int i = 0; i < 512; ++i) energy[(size_t) c] += b.getSample (c, i) * b.getSample (c, i);
        }
        if (keep) *keep = pr.first.release();
        return pr.second; };
    const auto bed = CS::create7point1point4();
    auto idx = [&] (CS set, CS::ChannelType t) { return set.getChannelIndexForType (t); };
    std::vector<double> e;
    EXPECT (runAt (bed, 0, 0, 0, 440, e), "7.1.4 layout set");
    const auto loudest = [&] { return (int) (std::max_element (e.begin(), e.end()) - e.begin()); };
    EXPECT (loudest() == idx (bed, CS::centre), "front, narrow -> the centre speaker leads");
    double total = 0; for (auto v : e) total += v;
    std::vector<double> st; runAt (CS::stereo(), 0, 0, 0, 440, st); const double stTotal = st[0] + st[1];
    EXPECT (std::abs (10 * std::log10 (total / stTotal)) < 1.0, "energy kept (%.2f dB vs stereo)", 10 * std::log10 (total / stTotal));
    runAt (bed, 90, 0, 0, 440, e);
    EXPECT (loudest() == idx (bed, CS::rightSurroundSide), "90 deg right -> right side speaker");
    runAt (bed, 0, 70, 0, 440, e);
    const double tops = e[(size_t) idx (bed, CS::topFrontLeft)] + e[(size_t) idx (bed, CS::topFrontRight)] + e[(size_t) idx (bed, CS::topRearLeft)] + e[(size_t) idx (bed, CS::topRearRight)];
    EXPECT (tops > e[(size_t) idx (bed, CS::centre)] * 2, "raised high -> the height speakers carry it");
    // LFE send: lows only
    SolutionAudioProcessor* p = nullptr; runAt (bed, 0, 0, 1, 50, e, &p); delete p;
    const double lfeOff = e[(size_t) idx (bed, CS::LFE)];
    { auto pr = make (CS::stereo(), bed); setParam (*pr.first, "spatial_lfe", 1.0f); juce::AudioBuffer<float> b (12, 512); juce::MidiBuffer m; double lo = 0, hi = 0;
      for (int pass = 0; pass < 2; ++pass) for (int k = 0; k < 40; ++k) { b.clear(); const double hz = pass ? 3000 : 50;
        for (int c = 0; c < 2; ++c) for (int i = 0; i < 512; ++i) b.setSample (c, i, (float) (0.2 * std::sin (2 * juce::MathConstants<double>::pi * hz * (k * 512 + i) / 48000.0)));
        pr.first->processBlock (b, m); if (k > 20) for (int i = 0; i < 512; ++i) (pass ? hi : lo) += std::pow (b.getSample (idx (bed, CS::LFE), i), 2); }
      EXPECT (lfeOff == 0.0 && lo > hi * 100, "LFE send carries lows only (and nothing when off)"); }
    // ambisonics (AmbiX ACN/SN3D): a source on the right gives negative Y (ACN 1); W carries everything
    runAt (CS::ambisonic (3), 90, 0, 0, 440, e);
    { auto pr = make (CS::stereo(), CS::ambisonic (3)); setParam (*pr.first, "stage_azimuth", 90.0f); setParam (*pr.first, "stage_width", 0.0f); setParam (*pr.first, "global_mix", 0.0f);
      juce::AudioBuffer<float> b (16, 512); juce::MidiBuffer m; double wy = 0;
      for (int k = 0; k < 30; ++k) { b.clear(); for (int c = 0; c < 2; ++c) for (int i = 0; i < 512; ++i) b.setSample (c, i, (float) (0.2 * std::sin (2 * juce::MathConstants<double>::pi * 440 * (k * 512 + i) / 48000.0)));
        pr.first->processBlock (b, m); if (k > 20) for (int i = 0; i < 512; ++i) wy += b.getSample (0, i) * b.getSample (1, i); }
      EXPECT (wy < 0 && e[0] > 0, "3rd-order AmbiX: right-side source -> W and Y opposite (Y negative)"); }
    // exploded view: Bunker cards - solo the sub voice hears only the added sub; bypassing the sub card removes it
    {
        auto run = [&] (int solo, int byp) { SolutionAudioProcessor p ("TheBunker"); p.setPlayConfigDetails (2, 2, 48000, 512); p.prepareToPlay (48000, 512);
            setParam (p, "bunker_sub", 100.0f); p.stageSolo.store (solo); p.stageBypassMask.store (byp);
            juce::AudioBuffer<float> b (2, 512); juce::MidiBuffer m; double e = 0;
            for (int blk = 0; blk < 60; ++blk) { for (int i = 0; i < 512; ++i) { const float x = 0.3f * (float) std::sin (2.0 * juce::MathConstants<double>::pi * 80.0 * (blk * 512 + i) / 48000.0); b.setSample (0, i, x); b.setSample (1, i, x); }
                p.processBlock (b, m); if (blk > 30) for (int i = 0; i < 512; ++i) e += b.getSample (0, i) * b.getSample (0, i); }
            return std::sqrt (e / (29 * 512)); };
        const double soloSub = run (2, 0), normal = run (-1, 0), bypassed = run (-1, 2), input = run (0, 0);
        EXPECT (soloSub > 0.05 && std::abs (soloSub - input) > 0.02, "solo sub card plays only the generated sub (%.3f, input %.3f)", soloSub, input);
        EXPECT (std::abs (bypassed - input) < 0.01, "bypassing the sub card = the input card (%.3f vs %.3f)", bypassed, input);
    }
    // Basic view: several controls in real units become one labelled step
    { SolutionAudioProcessor p ("TheBunker");
      const int n = p.applyLabelledValues ({ { "bunker_sub", 40.0f }, { "trim_out_db", -3.0f }, { "no_such_param", 1.0f } }, "Quick move");
      auto* sub = p.apvts.getParameter ("bunker_sub"); auto* trim = dynamic_cast<juce::RangedAudioParameter*> (p.apvts.getParameter ("trim_out_db"));
      const float subReal = dynamic_cast<juce::RangedAudioParameter*> (sub)->convertFrom0to1 (sub->getValue()), trimReal = trim->convertFrom0to1 (trim->getValue());
      EXPECT (n == 2 && std::abs (subReal - 40.0f) < 0.2f && std::abs (trimReal + 3.0f) < 0.05f, "labelled batch applies real-unit values (%d applied, sub %.1f %%, trim %.2f dB)", n, subReal, trimReal); }
    // every layout the host can offer is accepted
    { SolutionAudioProcessor p ("TheStage"); int ok = 0, total = 0;
      for (auto out : { CS::mono(), CS::stereo(), CS::createLCR(), CS::createLCRS(), CS::quadraphonic(), CS::create5point0(), CS::create5point1(), CS::create6point0(), CS::create6point1(),
                        CS::create7point0(), CS::create7point1(), CS::create7point0SDDS(), CS::create7point1SDDS(), CS::create5point0point2(), CS::create5point1point2(), CS::create5point0point4(),
                        CS::create5point1point4(), CS::create7point0point2(), CS::create7point1point2(), CS::create7point0point4(), CS::create7point1point4(), CS::create7point0point6(), CS::create7point1point6(),
                        CS::create9point0point4(), CS::create9point1point4(), CS::create9point0point6(), CS::create9point1point6(), CS::discreteChannels (24), CS::ambisonic (1), CS::ambisonic (5), CS::ambisonic (7) })
      { juce::AudioProcessor::BusesLayout l; l.inputBuses.add (CS::stereo()); l.outputBuses.add (out); ++total; ok += p.checkBusesLayoutSupported (l) ? 1 : 0; }
      EXPECT (ok == total, "all %d speaker layouts accepted (mono .. 9.1.6, SDDS, 24-ch discrete, ambisonics to 7th order) - %d ok", total, ok); }
    // the general spherical-harmonic encoder matches the closed-form 3rd-order terms and is SN3D (W = 1)
    { const double a = 0.7, e = 0.3, x = std::cos (a) * std::cos (e), y = std::sin (a) * std::cos (e), z = std::sin (e);
      const double ref[16] = { 1.0, y, z, x, std::sqrt (3.0) * x * y, std::sqrt (3.0) * y * z, 0.5 * (3 * z * z - 1), std::sqrt (3.0) * x * z, std::sqrt (3.0) / 2 * (x * x - y * y),
          std::sqrt (5.0 / 8) * y * (3 * x * x - y * y), std::sqrt (15.0) * x * y * z, std::sqrt (3.0 / 8) * y * (5 * z * z - 1), 0.5 * z * (5 * z * z - 3), std::sqrt (3.0 / 8) * x * (5 * z * z - 1), std::sqrt (15.0) / 2 * z * (x * x - y * y), std::sqrt (5.0 / 8) * x * (x * x - 3 * y * y) };
      double worst = 0; for (int l = 0; l <= 3; ++l) for (int m = -l; m <= l; ++m) worst = std::max (worst, std::abs (SolutionDSP::SpatialRenderer::realSH (l, m, a, z) - ref[l * l + l + m]));
      EXPECT (worst < 1e-9, "spherical harmonics match the reference to 3rd order (max error %.2g)", worst); }
    // mono output and a 24-channel discrete array both play
    runAt (CS::mono(), 0, 0, 0, 440, e);
    EXPECT (e[0] > 1.0, "mono output plays the track");
    runAt (CS::ambisonic (7), 30, 10, 0, 440, e);
    EXPECT (e.size() == 64 && e[63] > 0.0, "7th-order ambisonics: all 64 channels carry the encoding");
    // a 5.1 bed track: its centre feeds the module (folded to stereo) and comes back out
    runAt (CS::create5point1(), 0, 0, 0, 440, e, nullptr, CS::create5point1());
    EXPECT (e[(size_t) idx (CS::create5point1(), CS::centre)] > 1.0, "5.1 in/out: bed input folds down, plays back out");
}

static void testAutoSafe()
{
    std::printf ("Auto Safe Mode: extreme drive is eased back, distortion drops\n");
    SolutionAudioProcessor proc ("TheAnchor"); proc.prepareToPlay (48000.0, 512);   // the clipper: Depth / Drive really distorts
    setParam (proc, "stage_depth", 1.0f);                          // maximum Depth / Drive
    float lvl = 0;
    auto thdAt = [&] () { auto r = proc.runToneAnalysisNow (200.0f, -3.0f); lvl = (float) r["transfer"]["l"][19]; return (float) r["harmonics"]["thd"]; };   // transfer[19] = -3 dBFS in
    const float off = thdAt(); const float lvlOff = lvl;
    setParam (proc, "auto_safe", 1.0f);
    const float on = thdAt(); const float lvlOn = lvl;
    std::printf ("  output at -3 dBFS in: %.1f dB off, %.1f dB with Auto Safe\n", lvlOff, lvlOn);
    EXPECT (std::abs (lvlOn - lvlOff) < 3.0f, "loudness kept within 3 dB (%.1f vs %.1f)", lvlOn, lvlOff);
    juce::MidiBuffer midi; juce::AudioBuffer<float> b (2, 512);
    for (int k = 0; k < 200; ++k) { fillSine (b, 48000.0, 200.0, 1.0f, 0.0, k * 512); proc.processBlock (b, midi); }
    std::printf ("  THD at full drive: %.2f%% off, %.2f%% with Auto Safe; holding back %.0f%% drive\n", off, on, proc.autoSafeHolding.load() * 100.0f);
    EXPECT (on < off * 0.25f, "less distortion with Auto Safe on (%.3f%% vs %.3f%%)", on, off);
    EXPECT (proc.autoSafeHolding.load() > 0.25f, "it reports how much drive it holds back (%.2f)", proc.autoSafeHolding.load());
    setParam (proc, "auto_safe", 0.0f); proc.processBlock (b, midi);
    EXPECT (proc.autoSafeHolding.load() == 0.0f, "off means off");
}

static void testEditHistory()
{
    std::printf ("Edit history: selective undo, go back but keep, automation ignored, saved with the session\n");
    SolutionAudioProcessor proc; proc.prepareToPlay (48000.0, 512);
    auto tick = [&] (int n = 2) { for (int i = 0; i < n; ++i) proc.pollHistoryForTest(); };
    auto norm = [&] (const char* id) { return proc.apvts.getParameter (id)->getValue(); };
    tick();                                                      // adopt the starting values
    const float w0 = norm ("stage_width"), g0 = norm ("glue_amount"), m0 = norm ("global_mix");
    proc.setParamReal ("stage_width", 1.5f); tick();
    proc.setParamReal ("glue_amount", 0.7f); tick();
    proc.setParamReal ("global_mix", 0.4f); tick();
    auto list = proc.historyJson();
    EXPECT (list.size() == 3, "three edits logged (%d)", list.size());
    const int sWidth = list[0]["seq"], sGlue = list[1]["seq"];
    EXPECT ((bool) list[0]["changes"][0]["later"] == false, "width not changed later");

    // Selective undo: only the glue edit goes back.
    EXPECT (proc.revertHistory (sGlue) == 1, "revert one moves one control"); tick();
    EXPECT (std::abs (norm ("glue_amount") - g0) < 1e-4f && std::abs (norm ("stage_width") - w0) > 0.01f && std::abs (norm ("global_mix") - m0) > 0.01f,
            "glue reverted, width and mix kept");
    list = proc.historyJson();
    EXPECT (list.size() == 4 && list[3]["label"].toString().startsWith ("Reverted"), "the revert is itself in the history (%s)", list[3]["label"].toString().toRawUTF8());

    // Go back to before everything, but keep the mix as it is now.
    proc.restoreHistory (0, juce::StringArray ("global_mix")); tick();
    EXPECT (std::abs (norm ("stage_width") - w0) < 1e-4f && std::abs (norm ("glue_amount") - g0) < 1e-4f, "went back to the start");
    EXPECT (std::abs (norm ("global_mix") - m0) > 0.01f, "kept the chosen control (mix)");
    (void) sWidth;

    // Automation while playing is not an edit; a hand on a control while playing is.
    const auto before = proc.historyJson().size();
    proc.setHostPlayingForTest (true);
    proc.apvts.getParameter ("stage_depth")->setValueNotifyingHost (0.9f); tick();
    EXPECT (proc.historyJson().size() == before, "automation playback not logged");
    proc.setParamReal ("stage_depth", 0.1f); tick();
    EXPECT (proc.historyJson().size() == before + 1, "a user move during playback is logged");
    proc.setHostPlayingForTest (false);

    // Saved with the session; loading is not itself an edit.
    juce::MemoryBlock saved; proc.getStateInformation (saved);
    SolutionAudioProcessor p2; p2.prepareToPlay (48000.0, 512);
    for (int i = 0; i < 2; ++i) p2.pollHistoryForTest();
    p2.setStateInformation (saved.getData(), (int) saved.getSize());
    for (int i = 0; i < 3; ++i) p2.pollHistoryForTest();
    EXPECT (p2.historyJson().size() == proc.historyJson().size(), "history restored, load not logged (%d vs %d)", p2.historyJson().size(), proc.historyJson().size());
    EXPECT (p2.revertHistory (sGlue) == 1, "old entries still revertible after reload");
    std::printf ("  done\n");
}


//==============================================================================
// The Crate: beat analysis (tempo, downbeat, key, tuning) and the playhead-locked stretch player.
namespace CrateTest
{
    using namespace SolutionDSP::Crate;
    // A beat: kick (60 Hz thump) on every bar's beat 1, a bright click on the other beats.
    static juce::AudioBuffer<float> clickTrack (double sr, double bpm, double seconds, double downbeat, double tuneHz = 0.0, bool kicks = true)
    {
        juce::AudioBuffer<float> b (2, (int) (sr * seconds)); b.clear();
        const double beat = 60.0 / bpm; std::mt19937 rng (7); std::uniform_real_distribution<float> u (-1.0f, 1.0f);
        int idx = 0;
        for (double t = downbeat - 4 * beat; t < seconds; t += beat, ++idx)
        {
            if (t < 0) continue;
            const bool one = kicks && (idx % 4) == 0;
            const int s0 = (int) std::lround (t * sr);
            for (int i = 0; i < (int) (0.12 * sr) && s0 + i < b.getNumSamples(); ++i)
            {
                const double tt = i / sr;
                float v = one ? (float) (0.9 * std::sin (2 * juce::MathConstants<double>::pi * 60.0 * tt) * std::exp (-tt * 25.0))
                              : (float) (0.5 * u (rng) * std::exp (-tt * 120.0));
                if (tuneHz > 0) v += (float) (0.2 * std::sin (2 * juce::MathConstants<double>::pi * tuneHz * (s0 + i) / sr));
                b.addSample (0, s0 + i, v); b.addSample (1, s0 + i, v);
            }
        }
        return b;
    }
    // A chord progression: I-IV-V-I (major) or i-iv-V-i (minor) in `tonic`, tuned `cents` away from A440.
    static juce::AudioBuffer<float> progression (double sr, int tonic, bool minor, double cents)
    {
        const int seg = (int) (2.0 * sr); juce::AudioBuffer<float> b (1, seg * 4); b.clear();
        const int third = minor ? 3 : 4;
        const std::array<std::array<int, 3>, 4> chords {{ { 0, third, 7 }, { 5, 5 + (minor ? 3 : 4), 12 }, { 7, 11, 14 }, { 0, third, 7 } }};
        for (int c = 0; c < 4; ++c)
            for (int note : chords[(size_t) c])
            {
                const double midi = 48 + tonic + note, f = 440.0 * std::pow (2.0, (midi - 69) / 12.0 + cents / 1200.0);
                for (int i = 0; i < seg; ++i)
                    for (int h = 1; h <= 3; ++h)
                        b.addSample (0, c * seg + i, (float) (0.15 / h * std::sin (2 * juce::MathConstants<double>::pi * f * h * i / sr)));
            }
        // the tonic again in the bass, all the way through
        const double fb = 440.0 * std::pow (2.0, (36 + tonic - 69) / 12.0 + cents / 1200.0);
        for (int i = 0; i < b.getNumSamples(); ++i) b.addSample (0, i, (float) (0.2 * std::sin (2 * juce::MathConstants<double>::pi * fb * i / sr)));
        return b;
    }
    static std::shared_ptr<Beat> makeBeat (juce::AudioBuffer<float> a, double sr, bool analyse = true)
    {
        auto b = std::make_shared<Beat>(); b->audio = std::move (a); b->sampleRate = sr;
        if (analyse) b->a = Analyzer::analyse (b->audio, sr);
        b->a.lengthSec = b->audio.getNumSamples() / sr;
        return b;
    }
    static juce::AudioBuffer<float> render (CrateCore& core, double sr, double bpm, double seconds, int block, const CrateCore::Params& p,
                                            std::function<void (double)> atTime = {})
    {
        juce::AudioBuffer<float> out (2, (int) (sr * seconds)); out.clear();
        for (int pos = 0; pos < out.getNumSamples(); )
        {
            const int n = std::min (block, out.getNumSamples() - pos);
            if (atTime) atTime (pos / sr);
            CrateCore::Transport t; t.playing = true; t.bpm = bpm; t.ppq = pos / sr * bpm / 60.0;
            core.process (out.getWritePointer (0) + pos, out.getWritePointer (1) + pos, n, t, p, 0);
            pos += n;
        }
        return out;
    }
    static double zeroCrossFreq (const float* x, int a, int b, double sr)
    {
        int first = -1, last = -1, count = 0;
        for (int i = a + 1; i < b; ++i) if (x[i - 1] <= 0 && x[i] > 0) { if (first < 0) first = i; last = i; ++count; }
        return count > 1 ? (count - 1) * sr / (last - first) : 0.0;
    }
}

static void testCrate()
{
    using namespace CrateTest;
    std::printf ("The Crate...\n");
    // --- tempo + downbeat
    for (double bpm : { 85.0, 92.0, 140.0, 174.0 })
    {
        const double down = 0.37 + 60.0 / bpm;                   // one pickup beat before bar 1
        auto a = Analyzer::analyse (clickTrack (44100.0, bpm, 30.0, down), 44100.0);
        EXPECT (std::abs (a.bpm - bpm) <= 0.5, "Crate tempo %.1f detected as %.2f", bpm, a.bpm);
        const double beat = 60.0 / bpm, bar = 4 * beat;
        double err = std::fmod (a.downbeatSec - down + 100 * bar, bar); err = std::min (err, bar - err);
        EXPECT (err < 0.012, "Crate downbeat at %.1f BPM off by %.1f ms", bpm, err * 1000.0);
    }
    // --- key (24 keys) + tuning
    int right = 0; double worstCents = 0;
    for (int k = 0; k < 24; ++k)
    {
        const double cents = (k % 3 == 0) ? 22.0 : (k % 3 == 1 ? -15.0 : 0.0);
        auto a = Analyzer::analyse (progression (44100.0, k % 12, k >= 12, cents), 44100.0);
        if (a.key == k) ++right;
        worstCents = std::max (worstCents, std::abs (a.tuningCents - cents));
    }
    EXPECT (right >= 22, "Crate key detection %d/24", right);
    EXPECT (worstCents < 5.0, "Crate tuning detection off by %.1f cents", worstCents);
    EXPECT (camelot (0) == "8B" && camelot (21) == "8A" && camelot (7) == "9B", "Camelot codes");
    EXPECT (keyShift (9 + 12, 0) == 0 && keyShift (0, 7) == -5 && keyShift (0, 2) == 2, "key shift: relative minor counts, smallest move");
    EXPECT (CrateCore::tempoFold (170.0, 86.0, CrateCore::tempoAuto) == 0.5 && CrateCore::tempoFold (92.0, 95.0, CrateCore::tempoAuto) == 1.0, "auto half/double time");

    // --- stretch timing: a 90 BPM beat (44.1k) played in a 100 BPM session (48k): attacks land on the session grid
    {
        const double fileSr = 44100.0, sr = 48000.0;
        auto beat = makeBeat (clickTrack (fileSr, 90.0, 40.0, 0.5, 0.0, false), fileSr);
        CrateCore core; core.prepare (sr, 512); core.requestBeat (beat.get(), true);
        CrateCore::Params p;
        auto out = render (core, sr, 100.0, 9.0, 512, p);
        // find the hits: loudest 1 ms frame within each 0.3 s stretch
        const float* x = out.getReadPointer (0); std::vector<double> att;
        const int fr = 48; std::vector<double> env ((size_t) (out.getNumSamples() / fr));
        for (size_t f = 0; f < env.size(); ++f) { double e = 0; for (int j = 0; j < fr; ++j) e += x[f * fr + (size_t) j] * x[f * fr + (size_t) j]; env[f] = e; }
        double mx = 0; for (auto e : env) mx = std::max (mx, e);
        for (size_t f = 1; f + 1 < env.size(); ++f)
        {
            if (env[f] < mx * 0.02) continue;
            bool peak = true; for (int k = -300; k <= 300 && peak; ++k) { const long g = (long) f + k; if (g >= 0 && g < (long) env.size() && env[(size_t) g] > env[f]) peak = false; }
            if (peak && (att.empty() || f * fr / sr - att.back() > 0.3)) att.push_back ((f + 0.5) * fr / sr);
        }
        double worst = 0; int n = 0;
        for (double t : att) if (t > 1.0) { const double g = 0.6; double d = std::fmod (t + 100 * g, g); d = std::min (d, g - d); worst = std::max (worst, d); ++n; }
        EXPECT (n >= 10 && worst < 0.006, "Crate stretch: %d attacks, worst %.1f ms off the grid", n, worst * 1000.0);
    }
    // --- pitch: A440 beat moved to G (vocals in G) = 392 Hz, and 44.1k -> 48k doesn't change the pitch
    {
        const double fileSr = 44100.0, sr = 48000.0;
        juce::AudioBuffer<float> tone (1, (int) (fileSr * 10)); for (int i = 0; i < tone.getNumSamples(); ++i) tone.setSample (0, i, 0.5f * (float) std::sin (2 * juce::MathConstants<double>::pi * 440.0 * i / fileSr));
        auto beat = makeBeat (tone, fileSr, false); beat->a.key = 9; beat->a.tuningCents = 0;
        CrateCore core; core.prepare (sr, 512); core.requestBeat (beat.get(), true);
        CrateCore::Params p; auto out0 = render (core, sr, 120.0, 3.0, 512, p);
        const double f0 = zeroCrossFreq (out0.getReadPointer (0), (int) (1.0 * sr), (int) (2.8 * sr), sr);
        EXPECT (std::abs (f0 - 440.0) < 1.0, "Crate keeps pitch across sample rates: %.1f Hz", f0);
        CrateCore core2; core2.prepare (sr, 512); core2.requestBeat (beat.get(), true);
        p.keyMode = CrateCore::keyMoveBeat; p.vocalKey = 7;
        auto out = render (core2, sr, 120.0, 3.0, 512, p);
        const double f = zeroCrossFreq (out.getReadPointer (0), (int) (1.0 * sr), (int) (2.8 * sr), sr);
        EXPECT (std::abs (f - 392.0) < 1.0, "Crate moves the beat to the vocal key: %.1f Hz (want 392)", f);
    }
    // --- switching on the bar line: no click, new beat after the bar
    {
        const double sr = 48000.0;
        auto mk = [&] (double hz) { juce::AudioBuffer<float> t (2, (int) (sr * 20)); for (int i = 0; i < t.getNumSamples(); ++i) { const float v = 0.4f * (float) std::sin (2 * juce::MathConstants<double>::pi * hz * i / sr); t.setSample (0, i, v); t.setSample (1, i, v); } auto b = makeBeat (t, sr, false); return b; };
        auto a = mk (220.0), b = mk (330.0);
        CrateCore core; core.prepare (sr, 256); core.requestBeat (a.get(), true);
        CrateCore::Params p; bool asked = false;
        auto out = render (core, sr, 120.0, 6.0, 256, p, [&] (double t) { if (! asked && t >= 2.3) { core.requestBeat (b.get(), false); asked = true; } });
        // bar = 2 s at 120 BPM: the switch must happen at 4.0 s
        const double fBefore = zeroCrossFreq (out.getReadPointer (0), (int) (3.0 * sr), (int) (3.9 * sr), sr);
        const double fAfter  = zeroCrossFreq (out.getReadPointer (0), (int) (4.2 * sr), (int) (5.8 * sr), sr);
        float jump = 0; for (int i = (int) (1.0 * sr); i < out.getNumSamples(); ++i) jump = std::max (jump, std::abs (out.getSample (0, i) - out.getSample (0, i - 1)));
        EXPECT (std::abs (fBefore - 220.0) < 2 && std::abs (fAfter - 330.0) < 2, "Crate switches on the bar line (%.0f -> %.0f Hz)", fBefore, fAfter);
        EXPECT (jump < 0.06f, "Crate switch is click-free (largest step %.3f)", jump);
    }
    // --- block size doesn't change the result (a bounce sounds like playback), and no allocations on the audio thread
    {
        const double sr = 48000.0;
        auto beat = makeBeat (clickTrack (44100.0, 95.0, 30.0, 0.3, 330.0), 44100.0);
        CrateCore::Params p; p.keyMode = CrateCore::keyMoveBeat; p.vocalKey = 2;
        CrateCore c1; c1.prepare (sr, 1024); c1.requestBeat (beat.get(), true);
        CrateCore c2; c2.prepare (sr, 1024); c2.requestBeat (beat.get(), true);
        auto o1 = render (c1, sr, 100.0, 6.0, 1024, p);
        allocCount = 0; trackAllocs = true;
        auto o2 = render (c2, sr, 100.0, 6.0, 97, p);
        trackAllocs = false;
        // render() itself allocates the output buffer once before tracking matters; the player must add nothing
        EXPECT (allocCount.load() <= 1, "Crate audio thread allocated %d times", allocCount.load());
        // same beat, same place, same level: 20 ms loudness envelopes match (a phase vocoder isn't sample-identical across block sizes)
        const int fr = (int) (0.02 * sr); double diff = 0; int cnt = 0;
        for (int f = (int) (1.0 * sr) / fr; (f + 1) * fr <= o1.getNumSamples(); ++f)
        {
            double a = 0, b = 0; for (int i = f * fr; i < (f + 1) * fr; ++i) { a += o1.getSample (0, i) * o1.getSample (0, i); b += o2.getSample (0, i) * o2.getSample (0, i); }
            const double da = 10 * std::log10 (a / fr + 1e-12), db = 10 * std::log10 (b / fr + 1e-12);
            if (std::max (da, db) > -40.0) { diff += std::abs (da - db); ++cnt; }
        }
        EXPECT (cnt > 50 && diff / cnt < 1.0, "Crate bounce vs playback: envelopes differ by %.2f dB on average", cnt ? diff / cnt : 99.0);
    }
}


static void testCrateLibrary()
{
    using namespace CrateTest;
    std::printf ("The Crate library...\n");
    auto dir = juce::File::getSpecialLocation (juce::File::tempDirectory).getChildFile ("crate_test_" + juce::String (juce::Random::getSystemRandom().nextInt()));
    dir.getChildFile ("sub").createDirectory();
    juce::WavAudioFormat wav;
    auto write = [&] (const juce::File& f, const juce::AudioBuffer<float>& b) {
        std::unique_ptr<juce::OutputStream> os (f.createOutputStream());
        std::unique_ptr<juce::AudioFormatWriter> w (wav.createWriterFor (os.get(), 44100.0, 2, 16, {}, 0));
        if (w != nullptr) { os.release(); w->writeFromAudioSampleBuffer (b, 0, b.getNumSamples()); } };
    write (dir.getChildFile ("Beat A.wav"), clickTrack (44100.0, 92.0, 20.0, 0.4));
    write (dir.getChildFile ("sub").getChildFile ("Beat B.wav"), clickTrack (44100.0, 140.0, 20.0, 0.2));
    dir.getChildFile ("notes.txt").replaceWithText ("not audio");
    const auto index = dir.getChildFile ("index.json");
    {
        Library lib (index);
        lib.addFolder (dir);
        for (int i = 0; i < 400 && (lib.isScanning() || lib.entries().size() < 2); ++i) juce::Thread::sleep (50);
        auto es = lib.entries();
        EXPECT (es.size() == 2, "Crate library found %d beats (want 2, sub-folders included, text ignored)", (int) es.size());
        bool ok = es.size() == 2 && std::abs (es[0].a.bpm - 92.0) < 0.6 && std::abs (es[1].a.bpm - 140.0) < 0.6;
        EXPECT (ok, "Crate library analysed tempos");
        lib.setStars (dir.getChildFile ("Beat A.wav").getFullPathName(), 5);
        lib.setCue (dir.getChildFile ("Beat A.wav").getFullPathName(), 1, 12.5f);
    }
    {
        Library lib (index);                 // a new instance (another plugin, next session) reads the cache
        auto es = lib.entries();
        EXPECT (es.size() == 2 && es[0].analysed && es[0].stars == 5 && std::abs (es[0].cues[1] - 12.5f) < 0.01f, "Crate index cache round-trips (stars, cues, analysis)");
        juce::String err; auto b = lib.decode (dir.getChildFile ("Beat A.wav"), err);
        EXPECT (b != nullptr && b->audio.getNumSamples() > 44100 * 19 && std::abs (b->a.bpm - 92.0) < 0.6, "Crate decodes a beat with its cached analysis");
        // a moved file is found again by name + size
        dir.getChildFile ("moved").createDirectory();
        dir.getChildFile ("sub").getChildFile ("Beat B.wav").moveFileTo (dir.getChildFile ("moved").getChildFile ("Beat B.wav"));
        lib.rescan(); for (int i = 0; i < 400 && (lib.isScanning() || lib.relink ("/nowhere/Beat B.wav", 0).isEmpty()); ++i) juce::Thread::sleep (50);
        EXPECT (lib.relink ("/old/place/Beat B.wav", 0).endsWith ("moved" + juce::String (juce::File::getSeparatorString()) + "Beat B.wav"), "Crate relinks a moved beat");
    }
    dir.deleteRecursively();
}


static void testCrateStems()
{
    using namespace CrateTest;
    std::printf ("The Crate stems...\n");
    const double sr = 44100.0; const int len = (int) (sr * 8.0);
    const double pi2 = 2.0 * juce::MathConstants<double>::pi;
    // drums: noise hits on every beat (centre) · bass: 55 Hz (centre) · vocal: 440 Hz + harmonics (centre) · music: 660 Hz left, 990 Hz right
    juce::AudioBuffer<float> a (2, len); a.clear();
    std::mt19937 rng (11); std::uniform_real_distribution<float> u (-1.0f, 1.0f);
    for (int hit = 0; hit < 16; ++hit)
        for (int i = 0; i < (int) (0.08 * sr); ++i)
        {   const int k = (int) (hit * 0.5 * sr) + i; const float v = 0.5f * u (rng) * std::exp (-(float) i / (float) (0.015 * sr)); a.addSample (0, k, v); a.addSample (1, k, v); }
    for (int i = 0; i < len; ++i)
    {
        const float bass = (float) (0.3 * std::sin (pi2 * 55.0 * i / sr));
        const float voc = (float) (0.2 * std::sin (pi2 * 440.0 * i / sr) + 0.08 * std::sin (pi2 * 880.0 * i / sr) + 0.04 * std::sin (pi2 * 1320.0 * i / sr));
        a.addSample (0, i, bass + voc + (float) (0.2 * std::sin (pi2 * 660.0 * i / sr)));
        a.addSample (1, i, bass + voc + (float) (0.2 * std::sin (pi2 * 990.0 * i / sr)));
    }
    auto ss = StemSeparator::split (a, sr);
    EXPECT (ss != nullptr && ss->length == len && ss->channels == 2, "stems: split a stereo beat");
    if (ss == nullptr) return;
    auto stem = [&] (int which, int ch, int i) -> float { return which == StemSet::music ? a.getSample (ch, i) - ss->get (0, ch, i) - ss->get (1, ch, i) - ss->get (2, ch, i) : ss->get (which, ch, i); };
    auto tone = [&] (auto x, double f)
    {   // amplitude of f over the middle of the file (Goertzel)
        const int i0 = (int) (sr * 1.5), i1 = (int) (sr * 6.5); double re = 0, im = 0;
        for (int i = i0; i < i1; ++i) { const double v = x (i); re += v * std::cos (pi2 * f * i / sr); im -= v * std::sin (pi2 * f * i / sr); }
        return 2.0 * std::sqrt (re * re + im * im) / (i1 - i0);
    };
    auto share = [&] (int which, int ch, double f) { return tone ([&] (int i) { return stem (which, ch, i); }, f) / tone ([&] (int i) { return a.getSample (ch, i); }, f); };
    EXPECT (share (StemSet::bass, 0, 55.0) > 0.8, "stems: the 55 Hz bass lands in BASS (%.2f)", share (StemSet::bass, 0, 55.0));
    EXPECT (share (StemSet::vocal, 0, 440.0) > 0.7 && share (StemSet::vocal, 1, 880.0) > 0.6, "stems: the centre voice lands in VOCAL (%.2f, %.2f)", share (StemSet::vocal, 0, 440.0), share (StemSet::vocal, 1, 880.0));
    EXPECT (share (StemSet::music, 0, 660.0) > 0.8 && share (StemSet::vocal, 0, 660.0) < 0.15, "stems: the side keys stay in MUSIC (%.2f), not VOCAL (%.2f)", share (StemSet::music, 0, 660.0), share (StemSet::vocal, 0, 660.0));
    {   // drums: the high end (2nd difference) of the hits goes to DRUMS
        double eo = 0, ed = 0;
        for (int i = 2; i < len; ++i) { const double o = a.getSample (0, i) - 2 * a.getSample (0, i - 1) + a.getSample (0, i - 2); const double d = stem (0, 0, i) - 2 * stem (0, 0, i - 1) + stem (0, 0, i - 2); eo += o * o; ed += d * d; }
        EXPECT (ed / eo > 0.6, "stems: the hits land in DRUMS (%.2f of the top end)", ed / eo);
    }
    {   // a mono file has no centre to find: the vocal stem stays empty
        juce::AudioBuffer<float> m (1, len); m.copyFrom (0, 0, a, 0, 0, len);
        auto ms = StemSeparator::split (m, sr); double e = 0;
        if (ms != nullptr) for (int i = 0; i < len; ++i) e += std::abs (ms->get (StemSet::vocal, 0, i));
        EXPECT (ms != nullptr && ms->channels == 1 && e == 0.0, "stems: mono file -> empty vocal stem");
    }
    {   // cancel stops it
        auto c = StemSeparator::split (a, sr, nullptr, [] { return true; });
        EXPECT (c == nullptr, "stems: a split can be cancelled");
    }
    {   // playback: stems on at 0 dB = the file exactly; vocal off takes the voice out and leaves the rest
        auto beat = makeBeat (a, sr, false); beat->a.bpm = 120.0; beat->a.downbeatSec = 0.0; beat->a.lengthSec = len / sr;
        auto play = [&] (bool on, std::array<float, 4> g, bool withStems)
        {
            beat->stems.store (withStems ? ss.get() : nullptr);
            CrateCore core; core.prepare (sr, 512); core.requestBeat (beat.get(), true);
            CrateCore::Params p; p.loudMatch = false; p.loop = false; p.stemsOn = on; p.stemGain = g;
            return render (core, sr, 120.0, 7.0, 512, p);
        };
        auto plain = play (false, { 1, 1, 1, 1 }, true), neutral = play (true, { 1, 1, 1, 1 }, true);
        bool same = true; for (int c = 0; c < 2; ++c) for (int i = 0; i < plain.getNumSamples(); ++i) if (plain.getSample (c, i) != neutral.getSample (c, i)) same = false;
        EXPECT (same, "stems: on at 0 dB plays the beat bit-exact");
        auto inst = play (true, { 1, 1, 0, 1 }, true);
        auto amp = [&] (const juce::AudioBuffer<float>& b, int ch, double f) { return tone ([&] (int i) { return b.getSample (ch, i); }, f); };
        const double vDrop = 20 * std::log10 (amp (inst, 0, 440.0) / amp (plain, 0, 440.0)), mDiff = 20 * std::log10 (amp (inst, 0, 660.0) / amp (plain, 0, 660.0));
        const double bDiff = 20 * std::log10 (amp (inst, 0, 55.0) / amp (plain, 0, 55.0));
        EXPECT (vDrop < -10.0 && std::abs (mDiff) < 1.5 && std::abs (bDiff) < 1.5, "stems: instrumental takes the voice out (%.1f dB) and keeps keys (%.1f dB) and bass (%.1f dB)", vDrop, mDiff, bDiff);
        auto noDrums = play (true, { 0, 1, 1, 1 }, true); double eo = 0, ed = 0;
        for (int i = (int) sr; i < (int) (6 * sr); ++i) { const double o = plain.getSample (0, i) - plain.getSample (0, i - 1), d = noDrums.getSample (0, i) - noDrums.getSample (0, i - 1); eo += o * o; ed += d * d; }
        EXPECT (ed / eo < 0.4, "stems: drums off takes the hits out (%.2f of the top end left)", ed / eo);
        auto notReady = play (true, { 0, 0, 0, 0 }, false);
        bool same2 = true; for (int i = 0; i < plain.getNumSamples(); ++i) if (plain.getSample (0, i) != notReady.getSample (0, i)) same2 = false;
        EXPECT (same2, "stems: until the split is ready the beat plays as it is");
        beat->stems.store (nullptr);
    }
    {   // the vocal library is its own crate: separate index, separate folders
        auto dir = juce::File::getSpecialLocation (juce::File::tempDirectory).getChildFile ("crate_vox_" + juce::String (juce::Random::getSystemRandom().nextInt()));
        dir.getChildFile ("Song 1").createDirectory();
        juce::WavAudioFormat wav;
        { std::unique_ptr<juce::OutputStream> os (dir.getChildFile ("Song 1").getChildFile ("Verse take 3.wav").createOutputStream());
          std::unique_ptr<juce::AudioFormatWriter> w (wav.createWriterFor (os.get(), 44100.0, 2, 16, {}, 0));
          if (w != nullptr) { os.release(); w->writeFromAudioSampleBuffer (a, 0, a.getNumSamples()); } }
        Library beats (dir.getChildFile ("index.json")), vox (dir.getChildFile ("vocals_index.json"));
        vox.addFolder (dir);
        for (int i = 0; i < 400 && (vox.isScanning() || vox.entries().empty()); ++i) juce::Thread::sleep (50);
        EXPECT (vox.entries().size() == 1 && vox.entries()[0].name == "Verse take 3" && beats.getFolders().isEmpty() && beats.entries().empty(),
                "vocal library: finds takes in sub-folders, keeps its own index (beat crate untouched)");
        vox.setStars (vox.entries()[0].path, 5); vox.setTags (vox.entries()[0].path, "gospel, hard");
        Library vox2 (dir.getChildFile ("vocals_index.json"));
        EXPECT (vox2.entries().size() == 1 && vox2.entries()[0].stars == 5, "vocal library: stars kept in its own index");
        EXPECT (vox2.entries().size() == 1 && vox2.entries()[0].tags == "gospel, hard", "tags are kept in the index");
        dir.deleteRecursively();
    }
}

static void testSleepAndLoad()
{
    std::printf ("Sleep when silent + suite load...\n");
    const double fs = 48000.0; const int bs = 256;
    const char* keys[] = { "TheBunker", "TheStage", "TheLand", "TheLoft", "TheOrbit", "TheBridge", "TheVoid", "TheAnchor", "TheAether",
                           "TheMosaic", "Innerspace", "TheMatrix", "TheScope", "TheCrate", "ThePitWall" };
    std::mt19937 rng (5); std::uniform_real_distribution<float> u (-0.3f, 0.3f);
    auto noise = [&] (juce::AudioBuffer<float>& b) { for (int c = 0; c < 2; ++c) for (int i = 0; i < b.getNumSamples(); ++i) b.setSample (c, i, u (rng)); };
    juce::MidiBuffer midi; int slept = 0; juce::StringArray who;
    for (auto* k : keys)
    {
        SolutionAudioProcessor p (k, true);
        p.prepareToPlay (fs, bs);
        juce::AudioBuffer<float> b (2, bs);
        for (int i = 0; i < (int) (fs / bs); ++i) { noise (b); p.processBlock (b, midi); }       // 1 s of sound
        bool sleptHere = false, loudWhileAsleep = false;
        for (int i = 0; i < (int) (14 * fs / bs); ++i)                                            // 14 s of silence
        {
            b.clear(); p.processBlock (b, midi);
            if (p.sleeping.load()) { sleptHere = true; if (b.getMagnitude (0, 0, bs) + b.getMagnitude (1, 0, bs) != 0.0f) loudWhileAsleep = true; }
        }
        const bool generator = juce::String (k) == "TheCrate" || juce::String (k) == "TheBridge" || juce::String (k) == "TheMatrix";
        EXPECT (! loudWhileAsleep, "sleep: %s output something while asleep", k);
        if (generator) EXPECT (! sleptHere, "sleep: %s can play without input, so it must never sleep", k);
        if (sleptHere) { ++slept; who.add (k); }
        // it wakes on the first sound: not asleep in that block, and sound comes out within a few blocks
        float out = 0.0f;
        for (int i = 0; i < 24; ++i) { noise (b); p.processBlock (b, midi); if (i == 0) EXPECT (! p.sleeping.load(), "sleep: %s did not wake on the first sound", k); out = juce::jmax (out, b.getMagnitude (0, 0, bs)); }
        EXPECT (out > 1.0e-4f, "sleep: %s stayed quiet after waking (%g)", k, (double) out);
    }
    std::printf ("  asleep after 14 s of silence: %s\n", who.joinIntoString (", ").toRawUTF8());
    EXPECT (slept >= 8, "sleep: only %d modules went to sleep in silence", slept);
    {   // the switch: off = never sleeps
        SolutionAudioProcessor p ("TheStage", true); setParam (p, "idle_sleep", 0.0f); p.prepareToPlay (fs, bs);
        juce::AudioBuffer<float> b (2, bs); bool any = false;
        for (int i = 0; i < (int) (12 * fs / bs); ++i) { b.clear(); p.processBlock (b, midi); any |= p.sleeping.load(); }
        EXPECT (! any, "sleep: Sleep When Silent off still slept");
    }
    {   // an echo that comes back after a long silent gap is never cut: a 2 s free delay with feedback on The Aether
        SolutionAudioProcessor p ("TheAether", true); p.prepareToPlay (fs, bs);
        setParam (p, "aether_dly_time", 7.0f); setParam (p, "aether_dly_ms", 2000.0f);
        juce::AudioBuffer<float> b (2, bs); bool asleep = false;
        for (int i = 0; i < 8; ++i) { noise (b); p.processBlock (b, midi); }
        for (int i = 0; i < (int) (6 * fs / bs); ++i) { b.clear(); p.processBlock (b, midi); asleep |= p.sleeping.load(); }
        EXPECT (! asleep, "sleep: fell asleep within 6 s of sound (the window is 10 s)");
    }
    {   // load: every module on one core at 48 kHz / 128, 5 s of audio, like a heavy session on a slow machine
        const int n = 128; std::vector<std::unique_ptr<SolutionAudioProcessor>> ps;
        for (auto* k : keys) { ps.push_back (std::make_unique<SolutionAudioProcessor> (k, true)); ps.back()->prepareToPlay (fs, n); }
        juce::AudioBuffer<float> b (2, n); double worst = 0.0, total = 0.0; const int blocks = (int) (5 * fs / n);
        std::vector<double> modAvg (ps.size(), 0.0), modWorst (ps.size(), 0.0);
        for (int i = 0; i < blocks; ++i)
        {
            const auto t0 = juce::Time::getHighResolutionTicks();
            for (size_t m = 0; m < ps.size(); ++m)
            {
                noise (b); const auto m0 = juce::Time::getHighResolutionTicks();
                ps[m]->processBlock (b, midi);
                const double u = juce::Time::highResolutionTicksToSeconds (juce::Time::getHighResolutionTicks() - m0) / (n / fs);
                modAvg[m] += u / blocks; if (i > 20) modWorst[m] = std::max (modWorst[m], u);
            }
            const double used = juce::Time::highResolutionTicksToSeconds (juce::Time::getHighResolutionTicks() - t0) / (n / fs);
            if (i > 20) worst = std::max (worst, used);
            total += used;
        }
        for (size_t m = 0; m < ps.size(); ++m) std::printf ("    %-11s avg %5.1f%%  worst block %6.1f%%\n", keys[m], 100.0 * modAvg[m], 100.0 * modWorst[m]);
        std::printf ("  all 14 modules on one core: %.0f%% of real time on average, worst block %.0f%%\n", 100.0 * total / blocks, 100.0 * worst);
        EXPECT (total / blocks < 0.75, "load: the 14 modules together use %.0f%% of one core", 100.0 * total / blocks);
    }
}

static void testCrateStructure()
{
    using namespace CrateTest;
    std::printf ("The Crate structure...\n");
    // hook finder: verse chords, then a louder hook that comes back three times
    {
        std::vector<std::array<float, 12>> ch; std::vector<float> en;
        auto chord = [] (std::initializer_list<int> pcs) { std::array<float, 12> c {}; for (int p : pcs) c[(size_t) p] = 1.0f; return c; };
        const auto v1 = chord ({ 0, 4, 7 }), v2 = chord ({ 9, 0, 4 }), h1 = chord ({ 5, 9, 0 }), h2 = chord ({ 7, 11, 2 });
        for (int b = 0; b < 32; ++b)
        {
            const bool hook = (b >= 8 && b < 12) || (b >= 16 && b < 20) || (b >= 24 && b < 28);
            ch.push_back (hook ? (b % 2 ? h2 : h1) : (b % 2 ? v2 : v1)); en.push_back (hook ? 1.0f : 0.5f);
        }
        std::vector<std::uint8_t> ph; const int h = Structure::findHook (ch, en, ph);
        EXPECT (h == 8 || h == 16 || h == 24, "Crate finds the hook (bar %d)", h);
        EXPECT (ph.size() == 8 && ph[2] && ph[4] && ph[6] && ! ph[1] && ! ph[3], "Crate marks hook / verse phrases");
    }
    // swing: off-beat 8ths 8% late
    {
        const double sr = 44100.0, bpm = 90.0, beat = 60.0 / bpm; juce::AudioBuffer<float> b (1, (int) (sr * 30)); b.clear(); std::mt19937 rng (3); std::uniform_real_distribution<float> u (-1, 1);
        for (double t = 0.3; t < 29.5; t += beat)
            for (double at : { t, t + beat * 0.58 })
            { const int s0 = (int) (at * sr); const float amp = at == t ? 0.8f : 0.5f; for (int i = 0; i < (int) (0.05 * sr); ++i) b.addSample (0, s0 + i, amp * u (rng) * (float) std::exp (-i / sr * 120.0)); }
        auto a = Analyzer::analyse (b, sr);
        EXPECT (std::abs (a.swing - 0.08) < 0.03, "Crate measures swing (%.3f, want 0.080)", a.swing);
    }
    // bar map: song bar 0 plays beat bar 4; pocket lock moves off-beats
    {
        const double sr = 48000.0, bpm = 120.0;           // 1 bar = 2 s
        juce::AudioBuffer<float> t (2, (int) (sr * 40)); for (int i = 0; i < t.getNumSamples(); ++i) { const int bar = (int) (i / sr / 2.0); const float v = 0.4f * (float) std::sin (2 * juce::MathConstants<double>::pi * (200.0 + 50.0 * bar) * i / sr); t.setSample (0, i, v); t.setSample (1, i, v); }
        auto beat = makeBeat (t, sr, false); beat->a.bpm = bpm; beat->a.downbeatSec = 0.0; beat->a.lengthSec = 40.0;
        CrateCore core; core.prepare (sr, 512); core.requestBeat (beat.get(), true);
        std::vector<std::int16_t> map { 4, 5, 6, 7, 2, 3 };
        CrateCore::Params p; p.barMap = map.data(); p.barMapLen = (int) map.size(); p.loop = false;
        auto out = render (core, sr, bpm, 10.0, 512, p);
        const double f0 = zeroCrossFreq (out.getReadPointer (0), (int) (0.5 * sr), (int) (1.8 * sr), sr);
        const double f4 = zeroCrossFreq (out.getReadPointer (0), (int) (8.5 * sr), (int) (9.8 * sr), sr);
        EXPECT (std::abs (f0 - 400.0) < 3 && std::abs (f4 - 300.0) < 3, "Crate auto-arrange map (song bar 1 -> beat bar 5: %.0f Hz, bar 5 -> beat bar 3: %.0f Hz)", f0, f4);
    }
    {
        const double sr = 48000.0, bpm = 100.0, g = 0.6;
        auto beat = makeBeat (clickTrack (44100.0, 100.0, 30.0, 0.5, 0.0, false), 44100.0);
        // add straight off-beat clicks would need another track: instead check that on-beats stay put and the grid stretches between them
        CrateCore core; core.prepare (sr, 512); core.requestBeat (beat.get(), true);
        CrateCore::Params p; p.pocket = 0.08;
        auto out = render (core, sr, bpm, 8.0, 512, p);
        const float* x = out.getReadPointer (0); double worst = 0; int n = 0;
        for (double tb = 1.2; tb < 7.5; tb += g)
        { int bi = (int) (tb * sr); float bm = 0; for (int i = (int) ((tb - 0.05) * sr); i < (int) ((tb + 0.05) * sr); ++i) if (std::abs (x[i]) > bm) { bm = std::abs (x[i]); bi = i; }
          if (bm > 0.05f) { worst = std::max (worst, std::abs (bi / sr - tb)); ++n; } }
        EXPECT (n > 8 && worst < 0.012, "Crate pocket lock keeps the on-beats in place (%d hits, worst %.1f ms)", n, worst * 1000.0);
    }
}


static void testCrateVersions()
{
    using namespace CrateTest;
    std::printf ("The Crate versions pack...\n");
    const double sr = 48000.0;
    auto dir = juce::File::getSpecialLocation (juce::File::tempDirectory).getChildFile ("crate_ver_" + juce::String (juce::Random::getSystemRandom().nextInt()));
    dir.createDirectory();
    // a captured "vocal" take: 6 s of a voice-like 220 Hz tone (8 harmonics) starting at bar 2 of a 120 BPM song
    Take take; take.file = dir.getChildFile ("take.wav"); take.startPpq = 4.0; take.bpm = 120.0;
    {
        juce::AudioBuffer<float> v (2, (int) (sr * 6)); for (int i = 0; i < v.getNumSamples(); ++i) { double x = 0; for (int h = 1; h <= 8; ++h) x += 0.3 / h * std::sin (2 * juce::MathConstants<double>::pi * 220.0 * h * i / sr); v.setSample (0, i, (float) x); v.setSample (1, i, (float) x); }
        juce::WavAudioFormat wav; std::unique_ptr<juce::OutputStream> os (take.file.createOutputStream());
        std::unique_ptr<juce::AudioFormatWriter> w (wav.createWriterFor (os.get(), sr, 2, 24, {}, 0)); os.release(); w->writeFromAudioSampleBuffer (v, 0, v.getNumSamples());
    }
    juce::AudioBuffer<float> t (2, (int) (sr * 30)); for (int i = 0; i < t.getNumSamples(); ++i) { const float x = 0.3f * (float) std::sin (2 * juce::MathConstants<double>::pi * 110.0 * i / sr); t.setSample (0, i, x); t.setSample (1, i, x); }
    auto beat = makeBeat (t, sr, false); beat->a.bpm = 120.0; beat->a.key = 9; beat->a.lengthSec = 30.0;
    for (bool moveVocals : { false, true })
    {
        CrateCore::Params p; p.keyMode = moveVocals ? CrateCore::keyMoveVocals : CrateCore::keyOff; p.vocalKey = 7;   // vocals in G, beat in A
        const auto out = dir.getChildFile (moveVocals ? "v2.wav" : "v1.wav");
        const auto err = renderVersion (take, *beat, p, moveVocals, out);
        juce::AudioFormatManager fm; fm.registerBasicFormats(); std::unique_ptr<juce::AudioFormatReader> r (fm.createReaderFor (out));
        EXPECT (err.isEmpty() && r != nullptr && std::abs ((double) r->lengthInSamples - sr * 6) < 2, "versions pack renders the whole take (%s, %d samples)", err.toRawUTF8(), r ? (int) r->lengthInSamples : -1);
        if (r != nullptr)
        {
            juce::AudioBuffer<float> o (2, (int) r->lengthInSamples); r->read (&o, 0, o.getNumSamples(), 0, true, true);
            // the vocal: 220 Hz as sung, or moved up 2 st (246.9 Hz) when the vocals follow the beat
            auto level = [&] (double hz) { double re = 0, im = 0; for (int i = (int) sr; i < (int) (5 * sr); ++i) { const double ph = 2 * juce::MathConstants<double>::pi * hz * i / sr; re += o.getSample (0, i) * std::cos (ph); im += o.getSample (0, i) * std::sin (ph); } return std::sqrt (re * re + im * im) / (4 * sr); };
            auto near = [&] (double hz) { double m = 0; for (double f = hz - 3; f <= hz + 3; f += 0.25) m = std::max (m, level (f)); return m; };   // a phase vocoder lands within a few cents
            const double voc = near (moveVocals ? 246.94 : 220.0), bt = level (110.0), old = moveVocals ? level (220.0) : 0.0;
            EXPECT (voc > 0.05 && bt > 0.05 && old < voc * 0.2, "version has the vocal (%.3f, old pitch %.3f) and the beat (%.3f)%s", voc, old, bt, moveVocals ? " with the vocal moved to the beat's key" : "");
        }
    }
    EXPECT (Take::fromString (take.toString()).startPpq == 4.0 && Take::fromString (take.toString()).file == take.file, "take info round-trips");
    dir.deleteRecursively();
}



// CLEAN (AI) stems: the cache, the helper process (a fake helper stands in for Demucs), falling back to FAST, cancel
static void testCrateAIStems()
{
    using namespace SolutionDSP::Crate;
    std::printf ("The Crate CLEAN stems + stem cache...\n");
    auto dir = juce::File::getSpecialLocation (juce::File::tempDirectory).getChildFile ("crate_ai_" + juce::String (juce::Random::getSystemRandom().nextInt (1 << 30)));
    dir.createDirectory();
    const auto cache = dir.getChildFile ("cache");
    setenv ("BILLET_STEM_CACHE", cache.getFullPathName().toRawUTF8(), 1);
    // a beat file on disk (its path, size and date make the cache key)
    const double sr = 44100.0; const int len = (int) (sr * 3);
    juce::AudioBuffer<float> a (2, len);
    for (int i = 0; i < len; ++i) { a.setSample (0, i, 0.4f * (float) std::sin (0.031 * i)); a.setSample (1, i, 0.3f * (float) std::sin (0.017 * i)); }
    const auto beatFile = dir.getChildFile ("beat.wav");
    { juce::WavAudioFormat wav; std::unique_ptr<juce::OutputStream> os (beatFile.createOutputStream());
      std::unique_ptr<juce::AudioFormatWriter> w (wav.createWriterFor (os.get(), sr, 2, 24, {}, 0)); os.release(); w->writeFromAudioSampleBuffer (a, 0, len); }
    const auto path = beatFile.getFullPathName();

    // 1. cache round trip, and a wrong shape is refused
    {
        auto s = StemSeparator::split (a, sr);
        const auto f = AIStems::cacheFile (path, AIStems::fast);
        EXPECT (AIStems::saveCache (f, *s), "stem cache: saved");
        auto back = AIStems::loadCache (f, 2, len);
        bool same = back != nullptr;
        for (int st = 0; same && st < StemSet::numStored; ++st) same = back->s[(size_t) st][0] == s->s[(size_t) st][0] && back->s[(size_t) st][1] == s->s[(size_t) st][1];
        EXPECT (same, "stem cache: loads back exactly");
        EXPECT (AIStems::loadCache (f, 2, len - 1) == nullptr && AIStems::loadCache (f, 1, len) == nullptr, "stem cache: a different shape isn't used");
        EXPECT (AIStems::cacheKey (path, 0) != AIStems::cacheKey (path, 1), "stem cache: FAST and CLEAN are kept apart");
        AIStems::clearCache();
        EXPECT (AIStems::cacheCount() == 0, "stem cache: cleared");
    }
    // 2. CLEAN with no helper set up: FAST is used and the reason is given; the second time comes from the cache
    {
        setenv ("BILLET_STEM_HELPER_PY", dir.getChildFile ("missing_python").getFullPathName().toRawUTF8(), 1);
        setenv ("BILLET_STEM_HELPER_SCRIPT", dir.getChildFile ("missing.py").getFullPathName().toRawUTF8(), 1);
        int used = -1; juce::String note;
        auto s = AIStems::make (path, a, sr, AIStems::clean, nullptr, {}, used, note);
        EXPECT (s != nullptr && used == AIStems::fast && note.contains ("FAST"), "CLEAN without the helper: falls back to FAST and says so (used %d, '%s')", used, note.toRawUTF8());
        EXPECT (AIStems::cacheFile (path, AIStems::fast).existsAsFile(), "CLEAN without the helper: the FAST split is cached");
        const auto t0 = juce::Time::getMillisecondCounterHiRes();
        int used2 = -1; juce::String note2;
        auto s2 = AIStems::make (path, a, sr, AIStems::fast, nullptr, {}, used2, note2);
        const auto ms = juce::Time::getMillisecondCounterHiRes() - t0;
        EXPECT (s2 != nullptr && s2->s[0][0] == s->s[0][0], "stem cache: the second split of a beat comes back the same");
        std::printf ("    cached split loaded in %.1f ms\n", ms);
        EXPECT (ms < 200.0, "stem cache: a cached beat is quick (%.0f ms)", ms);
    }
    // 3. CLEAN through a helper process (a stand-in for Demucs with the same files in and out)
    const auto py = juce::File ("/usr/bin/python3");
    if (py.existsAsFile())
    {
        const auto helper = dir.getChildFile ("fake_stems.py");
        helper.replaceWithText (R"PY(
import argparse, struct, sys, time, os
ap = argparse.ArgumentParser(); ap.add_argument('--in', dest='inp'); ap.add_argument('--out'); ap.add_argument('--progress'); ap.add_argument('--log')
a = ap.parse_args()
if os.environ.get('FAKE_FAIL'): sys.exit(3)
d = open(a.inp, 'rb').read(); pos = 12; fmt = None; data = None
while pos + 8 <= len(d):
    cid, n = d[pos:pos+4], struct.unpack('<I', d[pos+4:pos+8])[0]
    if cid == b'fmt ': fmt = struct.unpack('<HHIIHH', d[pos+8:pos+24])
    if cid == b'data': data = d[pos+8:pos+8+n]
    pos += 8 + n + (n & 1)
tag, ch, sr, _, _, bits = fmt
assert bits == 32, 'expected float'
x = struct.unpack('<%df' % (len(data) // 4), data)
for i in range(10):
    open(a.progress, 'w').write(str((i + 1) / 10.0))
    time.sleep(float(os.environ.get('FAKE_SLOW', '0.02')))
def write(name, g):
    y = struct.pack('<%df' % len(x), *[v * g for v in x])
    hdr = struct.pack('<4sI4s4sIHHIIHH4sI', b'RIFF', 36 + len(y), b'WAVE', b'fmt ', 16, 3, ch, sr, sr * ch * 4, ch * 4, 32, b'data', len(y))
    open(os.path.join(a.out, name), 'wb').write(hdr + y)
write('drums.wav', 0.5); write('bass.wav', 0.25); write('vocals.wav', 0.125)
open(a.log, 'a').write('fake helper ok\n')
)PY");
        setenv ("BILLET_STEM_HELPER_PY", py.getFullPathName().toRawUTF8(), 1);
        setenv ("BILLET_STEM_HELPER_SCRIPT", helper.getFullPathName().toRawUTF8(), 1);
        std::atomic<float> prog { 0.0f };
        int used = -1; juce::String note;
        auto s = AIStems::make (path, a, sr, AIStems::clean, &prog, {}, used, note);
        EXPECT (s != nullptr && used == AIStems::clean && note.isEmpty(), "CLEAN: the helper's split is used (used %d, '%s')", used, note.toRawUTF8());
        if (s != nullptr)
        {
            double err = 0; const float g[3] = { 0.5f, 0.25f, 0.125f };
            for (int st = 0; st < 3; ++st) for (int c = 0; c < 2; ++c) for (int i = 0; i < len; i += 97) err = std::max (err, (double) std::abs (s->get (st, c, i) - g[st] * a.getSample (c, i)));
            EXPECT (err < 2.0e-4, "CLEAN: drums / bass / vocal come back from the helper, both channels, in time (worst error %.6f)", err);
        }
        EXPECT (prog.load() >= 0.99f, "CLEAN: progress reaches the end (%.2f)", prog.load());
        EXPECT (AIStems::cacheFile (path, AIStems::clean).existsAsFile(), "CLEAN: the split is cached");
        EXPECT (AIStems::logFile().loadFileAsString().contains ("CLEAN split ok"), "CLEAN: the log file says what happened");
        // cancel: the helper is stopped quickly
        AIStems::clearCache();
        setenv ("FAKE_SLOW", "1.0", 1);
        const auto t0 = juce::Time::getMillisecondCounterHiRes();
        std::atomic<bool> stop { false };
        std::thread killer ([&stop] { juce::Thread::sleep (400); stop = true; });
        auto c = AIStems::make (path, a, sr, AIStems::clean, nullptr, [&stop] { return stop.load(); }, used, note);
        killer.join();
        const auto ms = juce::Time::getMillisecondCounterHiRes() - t0;
        EXPECT (c == nullptr && ms < 2500.0, "CLEAN: cancel stops the helper (%.0f ms)", ms);
        EXPECT (! AIStems::cacheFile (path, AIStems::clean).existsAsFile(), "CLEAN: a cancelled split isn't cached");
        unsetenv ("FAKE_SLOW");
        // a helper that fails: FAST is used, with the reason
        setenv ("FAKE_FAIL", "1", 1);
        auto f = AIStems::make (path, a, sr, AIStems::clean, nullptr, {}, used, note);
        EXPECT (f != nullptr && used == AIStems::fast && note.contains ("failed"), "CLEAN: a failed helper falls back to FAST ('%s')", note.toRawUTF8());
        unsetenv ("FAKE_FAIL");
    }
    else std::printf ("    (no python3 here: helper process checks skipped)\n");
    // 4. the cache keeps itself under its size cap, newest kept
    {
        AIStems::clearCache();
        auto s = StemSeparator::split (a, sr);
        for (int k = 0; k < 5; ++k)
        {
            const auto f = cache.getChildFile ("t" + juce::String (k) + ".bstm"); AIStems::saveCache (f, *s);
            f.setLastModificationTime (juce::Time::getCurrentTime() - juce::RelativeTime::minutes (10 - k));
        }
        const auto one = cache.getChildFile ("t0.bstm").getSize();
        AIStems::trimCache (one * 2 + 10);
        EXPECT (AIStems::cacheCount() == 2 && cache.getChildFile ("t4.bstm").existsAsFile() && cache.getChildFile ("t3.bstm").existsAsFile(),
                "stem cache: trimmed to its cap, newest kept (%d left)", AIStems::cacheCount());
    }
    unsetenv ("BILLET_STEM_HELPER_PY"); unsetenv ("BILLET_STEM_HELPER_SCRIPT"); unsetenv ("BILLET_STEM_CACHE");
    dir.deleteRecursively();
}

// Each unit's 3D model: /unit3d/<unit>.glb finds the installed file; anything else finds nothing
static void testUnit3D()
{
    std::printf ("Unit 3D models...\n");
    auto dir = juce::File::getSpecialLocation (juce::File::tempDirectory).getChildFile ("unit3d_" + juce::String (juce::Random::getSystemRandom().nextInt (1 << 30)));
    dir.createDirectory(); dir.getChildFile ("stage.glb").replaceWithText ("glTF");
    setenv ("BILLET_3D_DIR", dir.getFullPathName().toRawUTF8(), 1);
    EXPECT (Unit3D::find ("/unit3d/stage.glb") == dir.getChildFile ("stage.glb"), "3D: an installed model is found");
    EXPECT (Unit3D::find ("/unit3d/crate.glb") == juce::File(), "3D: a model that isn't installed isn't found");
    EXPECT (Unit3D::find ("/unit3d/../x.glb") == juce::File() && Unit3D::find ("/unit3d/st..age.glb") == juce::File() && Unit3D::find ("/unit3d/stage.txt") == juce::File(),
            "3D: only plain unit names are looked up");
    unsetenv ("BILLET_3D_DIR"); dir.deleteRecursively();
    const auto models = juce::File (__FILE__).getParentDirectory().getParentDirectory().getChildFile ("packaging/3d/models");
    if (models.isDirectory())
    {
        const char* units[] = { "stage", "land", "loft", "orbit", "bridge", "void", "anchor", "aether", "mosaic", "innerspace", "scope", "bunker", "crate", "matrix", "pitwall" };
        int ok = 0; for (auto u : units) { auto f = models.getChildFile (juce::String (u) + ".glb"); juce::MemoryBlock mb;
                                           if (f.loadFileAsData (mb) && mb.getSize() > 100000 && std::memcmp (mb.getData(), "glTF", 4) == 0) ++ok; }
        EXPECT (ok == 15, "3D: all 15 unit models are in packaging/3d/models (%d)", ok);
    }
    // The Pit Wall's look-inside engines: 20 real parts (the V8's intake plenum included), shipped in the same
    // "3D models" part, served at /models3d/<part>.glb; light (meshopt + 1024 px WebP, under 2.5 MB each)
    const auto parts = juce::File (__FILE__).getParentDirectory().getParentDirectory().getChildFile ("packaging/models3d");
    if (parts.isDirectory())
    {
        const char* ids[] = { "pw_v8_block", "pw_v8_turbo", "pw_v8_intercooler", "pw_v8_headers", "pw_rot_housing", "pw_rot_rotor", "pw_rot_turbo", "pw_rot_intake",
                              "pw_rot_oilcooler", "pw_ev_motor", "pw_ev_inverter", "pw_ev_battery", "pw_ev_gearbox", "pw_ev_radiator", "pw_drag_block", "pw_drag_blower",
                              "pw_drag_headers", "pw_drag_fuelpump", "pw_drag_pulley", "pw_v8_plenum" };
        int ok = 0; juce::int64 total = 0;
        for (auto id : ids) { auto f = parts.getChildFile (juce::String (id) + ".glb"); juce::MemoryBlock mb;
                              if (f.loadFileAsData (mb) && mb.getSize() > 100000 && mb.getSize() < 2500000 && std::memcmp (mb.getData(), "glTF", 4) == 0
                                  && juce::String::fromUTF8 (static_cast<const char*> (mb.getData()) + 20, 2000).contains ("EXT_meshopt_compression")) { ++ok; total += (juce::int64) mb.getSize(); } }
        EXPECT (ok == 20, "3D: all 20 Pit Wall engine parts are in packaging/models3d, meshopt, under 2.5 MB each (%d, %.1f MB)", ok, (double) total / 1.0e6);
        const auto iss = juce::File (__FILE__).getParentDirectory().getParentDirectory().getChildFile ("TheSolutionInstaller.iss").loadFileAsString();
        EXPECT (iss.contains ("Source: \"packaging\\models3d\\*.glb\"") && iss.contains ("Components: models3d"), "3D: the installer's 3D models part ships them");
    }
}

// The Pit Wall's photo plates (5 Dec 2026): the three sides + the scene are real 1376 x 768 WebP pictures in both built-in lists,
// every live control's socket lands on the unit in every view, and the face / side / engine picked are saved with each copy.
static void testPitWallPlates()
{
    std::printf ("The Pit Wall photo plates...\n");
    const auto root = juce::File (__FILE__).getParentDirectory().getParentDirectory();
    const auto cmake = root.getChildFile ("CMakeLists.txt").loadFileAsString(), html = root.getChildFile ("UI/index.html").loadFileAsString();
    if (cmake.isEmpty() || html.isEmpty()) { std::printf ("  (source tree not found - skipped)\n"); return; }
    auto webpSize = [] (const juce::MemoryBlock& mb, int& w, int& h) {           // canvas size from the WebP header (VP8X, VP8L or VP8)
        const auto* b = static_cast<const uint8_t*> (mb.getData()); w = h = 0;
        if (mb.getSize() < 30 || std::memcmp (b, "RIFF", 4) != 0 || std::memcmp (b + 8, "WEBP", 4) != 0) return false;
        if (std::memcmp (b + 12, "VP8X", 4) == 0) { w = 1 + (b[24] | b[25] << 8 | b[26] << 16); h = 1 + (b[27] | b[28] << 8 | b[29] << 16); }
        else if (std::memcmp (b + 12, "VP8L", 4) == 0) { const uint32_t v = b[21] | b[22] << 8 | b[23] << 16 | (uint32_t) b[24] << 24; w = 1 + (int) (v & 0x3FFF); h = 1 + (int) ((v >> 14) & 0x3FFF); }
        else if (std::memcmp (b + 12, "VP8 ", 4) == 0) { w = (b[26] | b[27] << 8) & 0x3FFF; h = (b[28] | b[29] << 8) & 0x3FFF; }
        return w > 0;
    };
    for (auto v : { "left", "front", "right", "scene" })
    {
        const juce::String name = juce::String ("hw_pitwall_") + v + ".webp";
        juce::MemoryBlock mb; int w = 0, h = 0;
        const bool ok = root.getChildFile ("UI/modules/" + name).loadFileAsData (mb) && webpSize (mb, w, h);
        EXPECT (ok && w == 1376 && h == 768 && mb.getSize() > 20000 && mb.getSize() < 400000, "Pit Wall plate %s: a 1376 x 768 WebP (%d x %d, %d bytes)", name.toRawUTF8(), w, h, (int) mb.getSize());
        int n = 0; for (int i = cmake.indexOf ("UI/modules/" + name); i >= 0; i = cmake.indexOf (i + 1, "UI/modules/" + name)) ++n;
        EXPECT (n == 2, "Pit Wall plate %s is in both built-in picture lists (%d)", name.toRawUTF8(), n);
    }
    // the faceplate on its own (squared up from the photo): the look-inside lid's picture
    {
        const juce::String name = "hw_pitwall_face.webp"; juce::MemoryBlock mb; int w = 0, h = 0;
        const bool ok = root.getChildFile ("UI/modules/" + name).loadFileAsData (mb) && webpSize (mb, w, h);
        EXPECT (ok && w == 1376 && h == 364 && mb.getSize() > 20000 && mb.getSize() < 200000, "Pit Wall faceplate picture: a 1376 x 364 WebP (%d x %d, %d bytes)", w, h, (int) mb.getSize());
        int n = 0; for (int i = cmake.indexOf ("UI/modules/" + name); i >= 0; i = cmake.indexOf (i + 1, "UI/modules/" + name)) ++n;
        EXPECT (n == 2, "Pit Wall faceplate picture is in both built-in picture lists (%d)", n);
    }
    // the socket map in the page: every control on every side sits on the unit, and the unit is on the plate
    const int at = html.indexOf ("const PW_PLATES = ");
    const auto json = juce::JSON::parse (html.substring (at + 18, html.indexOf (at, ";\n")));
    const char* socks[] = { "vu", "leds", "fader", "status", "display", "level", "toggle", "gain" };
    int placed = 0, off = 0;
    for (auto v : { "left", "front", "right" })
    {
        const auto view = json.getProperty (v, {}); const auto* bb = view.getProperty ("bbox", {}).getArray();
        if (bb == nullptr || bb->size() != 4) { ++off; continue; }
        const double x0 = (*bb)[0], y0 = (*bb)[1], x1 = (*bb)[2], y1 = (*bb)[3];
        if (! (x0 >= 0 && y0 >= 0 && x1 <= 1376 && y1 <= 768 && x1 - x0 > 900)) ++off;
        for (auto k : socks)
            if (const auto* q = view.getProperty (k, {}).getArray(); q != nullptr && q->size() == 4)
            {
                ++placed;
                for (auto& p : *q) { const double x = p[0], y = p[1]; if (x < x0 || x > x1 || y < y0 || y > y1) ++off; }
            }
    }
    EXPECT (placed == 24 && off == 0, "Pit Wall: all 8 live controls placed on each of the 3 photo plates, all on the unit (%d placed, %d off)", placed, off);
    // face, side and engine are saved with this copy of the plug-in
    {
        SolutionAudioProcessor a ("ThePitWall"); a.setUiProperty ("pwFace", "painted"); a.setUiProperty ("pwView", "right"); a.setUiProperty ("pwEngine", "rotary");
        juce::MemoryBlock st; a.getStateInformation (st);
        SolutionAudioProcessor b ("ThePitWall"); b.setStateInformation (st.getData(), (int) st.getSize());
        EXPECT (b.getUiProperty ("pwFace") == "painted" && b.getUiProperty ("pwView") == "right" && b.getUiProperty ("pwEngine") == "rotary",
                "Pit Wall: the face, the side and the engine are saved with each copy");
    }
    std::printf ("  done\n");
}

static void testCrateClipAudio()
{
    using namespace CrateTest;
    std::printf ("The Crate promo clip sound...\n");
    const double sr = 48000.0;
    auto dir = juce::File::getSpecialLocation (juce::File::tempDirectory).getChildFile ("crate_clip_" + juce::String (juce::Random::getSystemRandom().nextInt()));
    dir.createDirectory();
    // the beat: 110 Hz all through; the vocal: 220 Hz from bar 3 (ppq 8) at 120 BPM; the tag: a 1 kHz blip of 0.2 s
    juce::AudioBuffer<float> t (2, (int) (sr * 40)); for (int i = 0; i < t.getNumSamples(); ++i) { const float x = 0.3f * (float) std::sin (2 * juce::MathConstants<double>::pi * 110.0 * i / sr); t.setSample (0, i, x); t.setSample (1, i, x); }
    auto beat = makeBeat (t, sr, false); beat->a.bpm = 120.0; beat->a.lengthSec = 40.0;
    juce::AudioBuffer<float> vox (1, (int) (44100 * 20)); for (int i = 0; i < vox.getNumSamples(); ++i) vox.setSample (0, i, 0.3f * (float) std::sin (2 * juce::MathConstants<double>::pi * 220.0 * i / 44100.0));
    const auto tag = dir.getChildFile ("tag.wav");
    {
        juce::AudioBuffer<float> b (1, (int) (sr * 0.2)); for (int i = 0; i < b.getNumSamples(); ++i) b.setSample (0, i, 0.5f * (float) std::sin (2 * juce::MathConstants<double>::pi * 1000.0 * i / sr));
        juce::WavAudioFormat wav; std::unique_ptr<juce::OutputStream> os (tag.createOutputStream());
        std::unique_ptr<juce::AudioFormatWriter> w (wav.createWriterFor (os.get(), sr, 1, 16, {}, 0)); os.release(); w->writeFromAudioSampleBuffer (b, 0, b.getNumSamples());
    }
    CrateCore::Params p; p.loudMatch = false;
    auto out = renderClipAudio (*beat, &vox, 44100.0, 8.0, 0.0, 30.0, 120.0, 4.0, p, tag, 1.0f, sr);
    EXPECT (out.getNumSamples() == (int) (30 * sr), "clip: 30 s long (%d samples)", out.getNumSamples());
    auto level = [&] (double hz, double t0, double t1) { double re = 0, im = 0; const int a = (int) (t0 * sr), b = (int) (t1 * sr);
        for (int i = a; i < b; ++i) { const double ph = 2 * juce::MathConstants<double>::pi * hz * i / sr; re += out.getSample (0, i) * std::cos (ph); im += out.getSample (0, i) * std::sin (ph); } return 2 * std::sqrt (re * re + im * im) / (b - a); };
    EXPECT (level (110.0, 1.0, 3.0) > 0.05, "clip: the beat plays");
    EXPECT (level (220.0, 1.0, 3.8) < 0.01 && level (220.0, 4.2, 8.0) > 0.05, "clip: the vocal comes in at bar 3 (4 s at 120 BPM): before %.3f, after %.3f", level (220.0, 1.0, 3.8), level (220.0, 4.2, 8.0));
    EXPECT (level (1000.0, 2.5, 2.7) > 0.1 && level (1000.0, 22.0, 22.2) > 0.1 && level (1000.0, 10.0, 10.2) < 0.01, "clip: the tag at 2.5 s and 8 s before the end, not in between");
    EXPECT (out.getMagnitude (0, out.getNumSamples()) <= juce::Decibels::decibelsToGain (-1.0f) + 1e-4f && std::abs (out.getSample (0, 0)) < 1e-3f && std::abs (out.getSample (0, out.getNumSamples() - 1)) < 1e-3f,
            "clip: no louder than -1 dBFS, fades in and out");
    auto shortOne = renderClipAudio (*beat, nullptr, 0.0, 0.0, 16.0, 15.0, 120.0, 4.0, p, tag, 1.0f, sr);
    double late = 0; for (int i = (int) (6.9 * sr); i < (int) (7.2 * sr); ++i) late = std::max (late, (double) std::abs (shortOne.getSample (0, i)));
    EXPECT (shortOne.getNumSamples() == (int) (15 * sr), "clip: a 15 s clip is 15 s");
    dir.deleteRecursively();
}

static void testPitWallFiles()
{
    std::printf ("The Pit Wall app: a file goes to -18 in a Gain staged folder, the original is untouched\n");
    auto dir = juce::File::getSpecialLocation (juce::File::tempDirectory).getChildFile ("pitwall_files_test"); dir.deleteRecursively(); dir.createDirectory();
    const double fs = 44100.0; const int n = (int) (3 * fs);
    juce::AudioBuffer<float> b (2, n); for (int c = 0; c < 2; ++c) for (int i = 0; i < n; ++i) b.setSample (c, i, 0.05f * (float) std::sin (2 * juce::MathConstants<double>::pi * 330.0 * i / fs));
    auto in = dir.getChildFile ("vocal take.wav");
    { juce::WavAudioFormat wav; auto* os = new juce::FileOutputStream (in);
      std::unique_ptr<juce::AudioFormatWriter> w (wav.createWriterFor (os, fs, 2, 24, {}, 0)); w->writeFromAudioSampleBuffer (b, 0, n); }
    const auto before = in.getSize(); const auto beforeHash = in.hashCode64();
    juce::AudioFormatManager fm; fm.registerBasicFormats();
    SolutionDSP::PitWallCore::Params p;
    const auto r = PitWallFiles::processFile (in, p, fm);
    EXPECT (r.ok, "the file was levelled (%s)", r.message.toRawUTF8());
    EXPECT (r.out == dir.getChildFile ("Gain staged").getChildFile ("vocal take.wav"), "it lands in Gain staged with the same name");
    EXPECT (in.getSize() == before && in.hashCode64() == beforeHash, "the original file is untouched");
    std::unique_ptr<juce::AudioFormatReader> rd (fm.createReaderFor (r.out));
    EXPECT (rd != nullptr && rd->bitsPerSample == 24 && (int) rd->numChannels == 2, "same format: 24-bit stereo WAV");
    if (rd != nullptr)
    {
        juce::AudioBuffer<float> o (2, n); rd->read (&o, 0, n, 0, true, true);
        double ms = 0; for (int c = 0; c < 2; ++c) for (int i = 0; i < n; ++i) ms += (double) o.getSample (c, i) * o.getSample (c, i);
        const double db = 10 * std::log10 (ms / (2.0 * n));
        std::printf ("  -29 dBFS RMS in -> %.2f dBFS RMS out\n", db);
        EXPECT (std::abs (db + 18.0) < 0.1, "the output sits at -18 dBFS RMS");
    }
    EXPECT (PitWallFiles::outputFor (dir.getChildFile ("beat.mp3")).getFileName() == "beat.wav", "MP3s come out as WAV (no built-in MP3 encoder)");
    rd.reset(); dir.deleteRecursively();
}

static void testPitWallCore()
{
    std::printf ("The Pit Wall: off = untouched, only gain, SET learns and sleeps, RIDE follows, ceiling, gate, freeze, offline\n");
    using SolutionDSP::PitWallCore;
    const double fs = 48000.0;
    auto tone = [&] (int N, float amp, std::vector<float>& L, std::vector<float>& R) { L.assign ((size_t) N, 0); R.assign ((size_t) N, 0);
        for (int i = 0; i < N; ++i) L[(size_t) i] = R[(size_t) i] = amp * (float) std::sin (2 * juce::MathConstants<double>::pi * 440.0 * i / fs); };
    auto run = [&] (PitWallCore& c, PitWallCore::Params p, std::vector<float>& L, std::vector<float>& R) {
        const int N = (int) L.size(); for (int o = 0; o < N; o += 512) c.process (L.data() + o, R.data() + o, std::min (512, N - o), p); };
    auto rmsDb = [] (const float* x, int n) { double s = 0; for (int i = 0; i < n; ++i) s += (double) x[i] * x[i]; return 10 * std::log10 (s / n + 1e-20); };
    // 1. off: bit-exact
    { std::vector<float> L, R; tone (9000, 0.3f, L, R); auto L0 = L; PitWallCore c; c.prepare (fs); run (c, {}, L, R);
      EXPECT (L == L0, "The Pit Wall switched off leaves the sound untouched"); }
    // 2. only gain: output / input is the same at every sample in a stretch where the fader isn't moving (no colouring)
    { std::vector<float> L, R; tone ((int) (8 * fs), 0.02f, L, R); auto L0 = L; PitWallCore c; c.prepare (fs);
      PitWallCore::Params p; p.on = true; p.mode = PitWallCore::Mode::Ride; p.dbPerSec = 24.0f; run (c, p, L, R);
      const int a = (int) (7 * fs); double rmin = 1e9, rmax = -1e9;
      for (int i = a; i < a + 4800; ++i) if (std::abs (L0[(size_t) i]) > 0.005f) { const double q = L[(size_t) i] / L0[(size_t) i]; rmin = std::min (rmin, q); rmax = std::max (rmax, q); }
      EXPECT (rmax - rmin < 1e-3 * rmax, "RIDE only changes the gain (ratio spread %.2g)", (rmax - rmin) / rmax);
      const double out = rmsDb (L.data() + a, (int) fs);
      std::printf ("  RIDE: -37 dBFS RMS in -> %.1f dBFS out (target -18)\n", out);
      EXPECT (std::abs (out + 18.0) < 0.5, "RIDE brings a quiet track up to -18 dBFS RMS (got %.1f)", out); }
    // 3. ceiling: a peaky signal is not pushed past -6 dBFS peak
    { std::vector<float> L, R; tone ((int) (6 * fs), 0.01f, L, R); for (int i = 0; i < (int) L.size(); i += 4800) { L[(size_t) i] = R[(size_t) i] = 0.25f; }
      PitWallCore c; c.prepare (fs); PitWallCore::Params p; p.on = true; p.mode = PitWallCore::Mode::Ride; p.dbPerSec = 24.0f; run (c, p, L, R);
      float pk = 0; for (int i = (int) (4 * fs); i < (int) L.size(); ++i) pk = std::max (pk, std::abs (L[(size_t) i]));
      std::printf ("  ceiling: loudest peak %.1f dBFS (ceiling -6)\n", juce::Decibels::gainToDecibels (pk));
      EXPECT (juce::Decibels::gainToDecibels (pk) <= -5.9f, "the peak ceiling holds without limiting"); }
    // 4. SET: learn, lock, sleep, keep the same gain
    { std::vector<float> L, R; tone ((int) (3 * fs), 0.4f, L, R); PitWallCore c; c.prepare (fs); PitWallCore::Params p; p.on = true; p.learn = true; p.dbPerSec = 24.0f;
      run (c, p, L, R); EXPECT (c.finishLearning(), "SET locks after listening");
      const float g = c.getLearnedDb(); std::printf ("  SET: -11 dBFS RMS in -> learned %+.1f dB\n", g);
      EXPECT (std::abs (g - (-18.0f - (20 * std::log10 (0.4 / std::sqrt (2.0))))) < 0.3f, "SET learns the gain that hits -18 (%.1f)", g);
      p.learn = false; tone ((int) fs, 0.05f, L, R); auto L0 = L; run (c, p, L, R);
      EXPECT (c.isAsleep(), "SET sleeps once locked");
      EXPECT (std::abs (L[1000] / L0[1000] - juce::Decibels::decibelsToGain (g)) < 1e-3, "locked SET keeps one fixed gain, whatever comes in"); }
    // 5. gate + freeze: silence and frozen spots don't move the fader
    { std::vector<float> L, R; tone ((int) (2 * fs), 0.0005f, L, R); PitWallCore c; c.prepare (fs); PitWallCore::Params p; p.on = true; p.mode = PitWallCore::Mode::Ride;
      run (c, p, L, R); EXPECT (std::abs (c.getGainDb()) < 0.01f, "the gate keeps quiet bits from being pulled up");
      tone ((int) (2 * fs), 0.02f, L, R); p.freeze = true; run (c, p, L, R); EXPECT (std::abs (c.getGainDb()) < 0.01f, "a freeze spot holds the fader"); }
    // 6. offline gain for a whole file (right-click menu / standalone / watch folder)
    { juce::AudioBuffer<float> b (2, (int) (4 * fs)); for (int c = 0; c < 2; ++c) for (int i = 0; i < b.getNumSamples(); ++i) b.setSample (c, i, 0.1f * (float) std::sin (2 * juce::MathConstants<double>::pi * 220.0 * i / fs));
      PitWallCore::Params p; const float g = PitWallCore::gainForBuffer (b, fs, p); const float expect = -18.0f - 20.0f * std::log10 (0.1f / std::sqrt (2.0f));
      std::printf ("  file: %+.2f dB (expected %+.2f)\n", g, expect); EXPECT (std::abs (g - expect) < 0.1f, "offline gain puts a file at -18 dBFS RMS");
      p.targetDb = -20.0f; EXPECT (std::abs (PitWallCore::gainForBuffer (b, fs, p) - (expect - 2.0f)) < 0.1f, "the -20 target is 2 dB lower"); }
    // 7. link group (core): a loud and a quiet track level as one - both get the same fader move, so their balance stays
    { std::vector<float> La, Ra, Lb, Rb; tone ((int) (6 * fs), 0.3f, La, Ra); tone ((int) (6 * fs), 0.05f, Lb, Rb);
      PitWallCore a, b; a.prepare (fs); b.prepare (fs); PitWallCore::Params p; p.on = true; p.mode = PitWallCore::Mode::Ride; p.dbPerSec = 24.0f; p.ceilingDb = 0.0f;
      for (int o = 0; o < (int) La.size(); o += 512)
      {
          const int n = std::min (512, (int) La.size() - o);
          auto pa = p; pa.grouped = true; pa.groupOtherMs = b.getLongMs(); pa.groupOtherPeak = b.getGuardPeak();
          auto pb = p; pb.grouped = true; pb.groupOtherMs = a.getLongMs(); pb.groupOtherPeak = a.getGuardPeak();
          a.process (La.data() + o, Ra.data() + o, n, pa); b.process (Lb.data() + o, Rb.data() + o, n, pb);
      }
      const double sumMs = 0.3 * 0.3 / 2 + 0.05 * 0.05 / 2, want = -18.0 - 10.0 * std::log10 (sumMs);
      std::printf ("  link group: loud track %+.2f dB, quiet track %+.2f dB (group needs %+.2f)\n", a.getGainDb(), b.getGainDb(), want);
      EXPECT (std::abs (a.getGainDb() - b.getGainDb()) < 0.1f, "a link group moves every fader the same (%.2f vs %.2f)", a.getGainDb(), b.getGainDb());
      EXPECT (std::abs (a.getGainDb() - want) < 0.5, "the group levels from its combined level (%.2f, want %.2f)", a.getGainDb(), want); }
}

// Time-savers: relative linked groups, send / copy / paste, action recorder, scenes gliding at bar boundaries,
// session templates round-trip, recall sheet contents, shared to-do, smart start on test signals.
static float realOf (SolutionAudioProcessor& p, const char* id) { auto* q = p.apvts.getParameter (id); return q->convertFrom0to1 (q->getValue()); }
static void personMove (SolutionAudioProcessor& p, const char* id, float real)
{   // what the editor does when a person turns a control
    auto* q = p.apvts.getParameter (id); const float before = q->getValue();
    q->setValueNotifyingHost (q->convertTo0to1 (real)); p.tsPersonMoved (id, before, q->getValue());
}
static void testTimeSavers()
{
    std::printf ("Time-savers: linked groups, send / paste, actions, scenes, templates, recall sheet, smart start\n");
    juce::TemporaryFile tmp; const auto dir = tmp.getFile(); dir.createDirectory();
    SolutionTime::Roster::folderOverride() = dir;
    {   // linked groups move by the same amount, only inside the group and only the same module
        SolutionAudioProcessor a ("TheBunker"), b ("TheBunker"), c ("TheBunker"), d ("TheLoft");
        setParam (a, "bunker_sub", 20.0f); setParam (b, "bunker_sub", 50.0f); setParam (c, "bunker_sub", 10.0f); setParam (d, "bunker_sub", 30.0f);
        a.tsSetGroup (1); b.tsSetGroup (1); d.tsSetGroup (1);
        personMove (a, "bunker_sub", 35.0f);
        for (auto* p : { &a, &b, &c, &d }) p->pollSessionRequests();
        std::printf ("  group A: a 20 -> 35, b 50 -> %.1f, c (no group) %.1f, other module %.1f\n", realOf (b, "bunker_sub"), realOf (c, "bunker_sub"), realOf (d, "bunker_sub"));
        EXPECT (std::abs (realOf (b, "bunker_sub") - 65.0f) < 0.2f, "a linked track moves by the same amount, not to the same value (%.2f)", realOf (b, "bunker_sub"));
        EXPECT (std::abs (realOf (c, "bunker_sub") - 10.0f) < 0.01f, "a track outside the group stays put");
        EXPECT (std::abs (realOf (d, "bunker_sub") - 30.0f) < 0.01f, "another module in group A stays put");
        EXPECT (std::abs (realOf (a, "bunker_sub") - 35.0f) < 0.01f, "the move does not echo back");
        personMove (a, "bunker_sub", 95.0f); b.pollSessionRequests();
        EXPECT (std::abs (realOf (b, "bunker_sub") - 100.0f) < 0.01f, "a relative move stops at the end of the range (%.2f)", realOf (b, "bunker_sub"));
        juce::MemoryBlock st; b.getStateInformation (st);
        SolutionAudioProcessor r ("TheBunker"); r.setStateInformation (st.getData(), (int) st.getSize());
        EXPECT (r.tsGetGroup() == 1, "the linked group is saved with the session");

        // send settings to other tracks (Rack Link) and copy / paste
        setParam (a, "bunker_dyn", 42.0f);
        auto peers = a.tsPeers();
        EXPECT (peers.size() == 3, "send settings lists the other open instances of the same module (%d)", peers.size());
        EXPECT (a.tsSendTo ({ c.getRackSlot(), d.getRackSlot() }) == 1, "settings only go to the same module");
        c.pollSessionRequests(); d.pollSessionRequests();
        EXPECT (std::abs (realOf (c, "bunker_dyn") - 42.0f) < 0.05f && std::abs (realOf (c, "bunker_sub") - 95.0f) < 0.05f, "a track that was sent the settings has them (%.1f / %.1f)", realOf (c, "bunker_dyn"), realOf (c, "bunker_sub"));
        juce::String err;
        EXPECT (d.tsPasteText (a.tsCopyText(), err) == 0 && err.contains ("The Bunker"), "pasting into another module is refused with a reason (%s)", err.toRawUTF8());
        SolutionAudioProcessor e ("TheBunker");
        EXPECT (e.tsPasteText (a.tsCopyText(), err) > 10 && std::abs (realOf (e, "bunker_dyn") - 42.0f) < 0.05f, "copy / paste carries every setting");
        EXPECT (e.tsPasteText ("hello", err) == 0 && err.isNotEmpty(), "random clipboard text is not pasted");
    }
    {   // action recorder: record moves on one track, replay as the same values or the same moves on another
        SolutionAudioProcessor a ("TheLoft"), b ("TheLoft");
        setParam (a, "loft_air", 10.0f); setParam (b, "loft_air", 30.0f);
        a.tsRecStart(); personMove (a, "loft_air", 20.0f); personMove (a, "loft_air", 25.0f); personMove (a, "loft_smooth", 40.0f);
        const auto act = a.tsRecStop ("Air lift");
        EXPECT (act.getProperty ("steps", {}).size() == 2, "one knob turn is one step (%d steps)", act.getProperty ("steps", {}).size());
        EXPECT (SolutionAudioProcessor::tsActionsFolder().getChildFile ("Air lift.json").existsAsFile(), "the action is saved for every plug-in");
        b.tsPlayAction (act, true, false);
        EXPECT (std::abs (realOf (b, "loft_air") - 45.0f) < 0.1f && std::abs (realOf (b, "loft_smooth") - 40.0f) < 0.1f, "replayed as moves: +15 on air (%.1f)", realOf (b, "loft_air"));
        b.tsPlayAction (act, false, false);
        EXPECT (std::abs (realOf (b, "loft_air") - 25.0f) < 0.1f, "replayed as values: air at 25 (%.1f)", realOf (b, "loft_air"));
    }
    {   // song-section scenes glide at the section boundary (4/4, glide 2 beats)
        SolutionTime::SceneList sl;
        sl.add ({ 1, 4, "Verse", { { "x", 0.2f } } }); sl.add ({ 5, 8, "Hook", { { "x", 0.8f } } });
        std::map<juce::String, float> cur { { "x", 0.5f } }, def { { "x", 0.0f } }, out;
        auto at = [&] (double ppq) { sl.evaluate (ppq, 4.0, 2.0, cur, def, out); return out["x"]; };
        const float v15 = at (15.9), v16 = at (16.0), v17 = at (17.0), v18 = at (18.0), v30 = at (30.0);
        std::printf ("  scenes: bar 4 %.2f | bar 5 beat 1 %.2f, beat 2 %.2f, beat 3 %.2f | bar 8 %.2f\n", v15, v16, v17, v18, v30);
        EXPECT (std::abs (v15 - 0.2f) < 1e-4f && std::abs (v16 - 0.2f) < 1e-4f, "the hook starts gliding from the verse at its first downbeat");
        EXPECT (std::abs (v17 - 0.5f) < 1e-3f, "half way through the glide (%.3f)", v17);
        EXPECT (std::abs (v18 - 0.8f) < 1e-4f && std::abs (v30 - 0.8f) < 1e-4f, "and arrives after the glide");
        sl.add ({ 3, 6, "Bridge", {} });
        EXPECT (sl.scenes.size() == 3 && sl.scenes[0].endBar == 2 && sl.scenes[2].startBar == 7, "a new scene takes its bars from the ones it overlaps");
        SolutionTime::SceneList back; back.fromString (sl.toString());
        EXPECT (back.toString() == sl.toString(), "scenes survive a save");

        SolutionAudioProcessor p ("TheLoft");
        setParam (p, "loft_air", 20.0f); p.tsAddScene ("Verse", 1, 4);
        setParam (p, "loft_air", 80.0f); p.tsAddScene ("Hook", 5, 8);
        p.tsSetGlide (2.0); p.setHostPlayingForTest (true);
        auto tick = [&] (double ppq) { p.hostPpq.store (ppq); p.hostBeatsPerBar.store (4.0); p.tsScenesTick(); return realOf (p, "loft_air"); };
        const float a1 = tick (2.0), a2 = tick (16.0), a3 = tick (17.0), a4 = tick (18.5);
        std::printf ("  plug-in scenes: verse %.1f, hook start %.1f, mid-glide %.1f, after %.1f\n", a1, a2, a3, a4);
        EXPECT (p.tsScenesOn() && std::abs (a1 - 20.0f) < 0.2f, "in the verse the verse settings come back");
        EXPECT (std::abs (a2 - 20.0f) < 0.2f && std::abs (a3 - 50.0f) < 0.5f && std::abs (a4 - 80.0f) < 0.2f, "at the hook it glides 20 -> 80 over two beats");
        setParam (p, "loft_air", 60.0f); const float kept = tick (24.0);
        EXPECT (std::abs (kept - 60.0f) < 0.2f, "your own tweak inside a section stays (%.1f)", kept);
        juce::MemoryBlock st; p.getStateInformation (st);
        SolutionAudioProcessor r ("TheLoft"); r.setStateInformation (st.getData(), (int) st.getSize());
        EXPECT (r.tsScenesJson().getProperty ("scenes", {}).size() == 2 && r.tsScenesOn(), "scenes are saved with the session");
    }
    {   // session templates, recall sheet and the shared to-do (every Solution plug-in in the session, any module)
        SolutionAudioProcessor a ("TheBunker"), b ("TheLoft");
        a.getRackBus().slots[(size_t) a.getRackSlot()].trackName = "Kick";
        b.getRackBus().slots[(size_t) b.getRackSlot()].trackName = "Lead Vox";
        setParam (a, "bunker_sub", 33.0f); setParam (b, "loft_air", 44.0f);
        a.tsSetNotes ("Kick is a little boomy in the car");
        a.tsPublish(); b.tsPublish();
        EXPECT (a.tsSaveTemplate ("Rap vocal session").existsAsFile(), "a session template is saved");
        setParam (a, "bunker_sub", 0.0f); setParam (b, "loft_air", 0.0f);
        a.tsPublish(); b.tsPublish();
        juce::StringArray missed; const int n = a.tsLoadTemplate ("Rap vocal session", missed);
        b.tsPollInbox();
        std::printf ("  template: %d plug-ins, sub %.1f, air %.1f\n", n, realOf (a, "bunker_sub"), realOf (b, "loft_air"));
        EXPECT (n == 2 && missed.isEmpty(), "the template finds both tracks (%d)", n);
        EXPECT (std::abs (realOf (a, "bunker_sub") - 33.0f) < 0.05f && std::abs (realOf (b, "loft_air") - 44.0f) < 0.05f, "template load brings every track back (round trip)");
        a.tsSetTodo ({ "Print stems", "Check the hook in mono" }, true); b.tsPollInbox();
        EXPECT (b.tsTodo().size() == 2 && b.tsTodo()[0] == "Print stems", "the to-do list is shared with every plug-in in the session");
        const auto html = a.tsExportRecall (dir.getChildFile ("Recall"));
        const auto H = html.loadFileAsString(), T = html.withFileExtension ("txt").loadFileAsString();
        std::printf ("  recall sheet: %s (%d bytes)\n", html.getFileName().toRawUTF8(), (int) H.length());
        EXPECT (H.contains ("Kick") && H.contains ("Lead Vox") && H.contains ("The Bunker") && H.contains ("The Loft"), "the recall sheet lists every track and module");
        EXPECT (H.contains ("Sub Harmonics") && H.contains ("33") && H.contains ("Air Tubes") && H.contains ("44"), "with every non-default setting and its value");
        EXPECT (! H.contains ("Dynamic Low Tamer") && ! T.contains ("Dynamic Low Tamer"), "and nothing left at its default");
        EXPECT (T.contains ("boomy") && T.contains ("[ ] Print stems") && H.contains ("Check the hook in mono"), "notes and the to-do are on it, HTML and TXT");
    }
    {   // smart start on test signals
        const double fs = 48000.0; const int n = (int) (3 * fs);
        std::vector<float> L ((size_t) n), R ((size_t) n); juce::Random rng (7);
        auto run = [&] (const char* mod) { return SolutionTime::suggest (mod, SolutionTime::analyse (L.data(), R.data(), n, fs)); };
        for (int i = 0; i < n; ++i) { const double t = i / fs; L[(size_t) i] = 0.5f * (float) std::sin (2 * M_PI * 50 * t); R[(size_t) i] = 0.5f * (float) std::cos (2 * M_PI * 50 * t); }
        auto s1 = run ("bunker"); auto f1 = SolutionTime::analyse (L.data(), R.data(), n, fs);
        std::printf ("  wide 50 Hz: low %.2f width %.2f -> %s\n", f1.lowShare, f1.width, s1.preset.toRawUTF8());
        EXPECT (s1.preset == "Tight 808 Mono Lows" && ! s1.why.isEmpty(), "wide booming lows -> mono the lows (%s)", s1.preset.toRawUTF8());
        for (int i = 0; i < n; ++i) { L[(size_t) i] = R[(size_t) i] = 0.0141f * (float) std::sin (2 * M_PI * 300 * i / fs); }
        auto s2 = run ("loft");
        EXPECT (s2.preset == "Vocal Air", "quiet dull mono -> air (%s)", s2.preset.toRawUTF8());
        EXPECT (s2.values.count ("trim_in_db") && std::abs (s2.values["trim_in_db"] - 22.0f) < 0.6f, "and an input trim that brings -40 dBFS up to about -18 (%.1f)", s2.values.count ("trim_in_db") ? s2.values["trim_in_db"] : 0.0f);
        for (int i = 0; i < n; ++i) { const int ph = i % (int) (fs / 4); const float env = ph < 400 ? 1.0f : 0.02f; L[(size_t) i] = R[(size_t) i] = env * (rng.nextFloat() * 2 - 1) * 0.9f; }
        auto s3 = run ("anchor");
        EXPECT (s3.preset == "Drum Bus Clip", "hits with big peaks -> clip the tips (%s)", s3.preset.toRawUTF8());
        for (int i = 0; i < n; ++i) { L[(size_t) i] = (rng.nextFloat() * 2 - 1) * 0.5f; R[(size_t) i] = (rng.nextFloat() * 2 - 1) * 0.5f; }
        auto s4 = run ("anchor"); auto f4 = SolutionTime::analyse (L.data(), R.data(), n, fs);
        std::printf ("  dense noise: crest %.1f dB, width %.2f, high %.2f -> %s\n", f4.crestDb, f4.width, f4.highShare, s4.preset.toRawUTF8());
        EXPECT (s4.preset == "Loud Master Safe" && f4.width > 0.8, "dense wide noise -> gentle safe clip (%s)", s4.preset.toRawUTF8());
        // through the plug-in: it listens to the track, suggests, and Accept applies it as one undo step
        SolutionAudioProcessor p ("TheBunker"); p.prepareToPlay (fs, 512); juce::MidiBuffer midi; juce::AudioBuffer<float> b (2, 512);
        p.tsSmartStart (2.0);
        for (long long k = 0, ph = 0; k < (long long) (2.2 * fs / 512); ++k)
        {
            for (int i = 0; i < 512; ++i, ++ph) { const double t = ph / fs; b.setSample (0, i, 0.5f * (float) std::sin (2 * M_PI * 50 * t)); b.setSample (1, i, 0.5f * (float) std::cos (2 * M_PI * 50 * t)); }
            p.processBlock (b, midi);
            if (k % 20 == 0) p.tsSmartPoll();
        }
        p.tsSmartAnalyseNow();
        const auto js = p.tsSmartJson();
        EXPECT ((int) js.getProperty ("state", 0) == 2 && js.getProperty ("preset", {}).toString() == "Tight 808 Mono Lows", "the plug-in hears the track and suggests (%s)", js.getProperty ("preset", {}).toString().toRawUTF8());
        EXPECT (p.tsSmartAccept() > 0 && std::abs (realOf (p, "bunker_dyn") - 55.0f) < 0.1f && std::abs (realOf (p, "bunker_w_low")) < 0.1f, "Accept applies the suggestion");
    }
    SolutionTime::Roster::folderOverride() = juce::File();
}

// The Pit Wall plug-in: the locked SET gain survives the session, link groups, LEVEL ALL, freeze spots by bar, per-bar levels.
static void testClipTools()
{
    std::printf ("Video tools: hit points, drops, the cut list on the beat grid (drops on the cuts), level per frame, timecodes\n");
    namespace CT = SolutionDSP::ClipTools;
    const double sr = 48000.0, bpm = 120.0;           // 0.5 s a beat, 2 s a bar
    // 16 bars: bars 1-4 quiet hats, bars 5-8 full (kick on every beat), bars 9-10 a breakdown, bars 11-16 full again
    juce::AudioBuffer<float> b (2, (int) (32 * sr)); b.clear();
    juce::Random rng (3);
    auto hit = [&] (double t, float amp, double hz, double dec) { const int a = (int) (t * sr);
        for (int i = 0; i < (int) (0.3 * sr) && a + i < b.getNumSamples(); ++i) { const float v = amp * (float) std::exp (-i / (dec * sr)) * (float) std::sin (2 * juce::MathConstants<double>::pi * hz * i / sr);
            b.addSample (0, a + i, v); b.addSample (1, a + i, v); } };
    for (int beat = 0; beat < 64; ++beat)
    {
        const int bar = beat / 4; const double t = beat * 0.5;
        hit (t + 0.25, 0.03f, 6000.0, 0.01);                                 // off-beat hats everywhere
        if ((bar >= 4 && bar < 8) || bar >= 10) hit (t, 0.8f, 55.0, 0.12);   // the kick in the full parts
    }
    const auto hits = CT::hitPoints (b, sr, 64, 0.25);
    int onKick = 0; for (double h : hits) { const double ph = std::fmod (h, 0.5); if (ph < 0.03 || ph > 0.47) ++onKick; }
    std::printf ("  %d hit points, %d on the kicks; first %.2f s\n", (int) hits.size(), onKick, hits.empty() ? -1.0 : hits.front());
    EXPECT (hits.size() >= 20 && onKick == (int) hits.size(), "hit points are the kicks (%d of %d)", onKick, (int) hits.size());
    EXPECT (! hits.empty() && std::abs (hits.front() - 8.0) < 0.03, "the first hit point is the first kick at 8 s (%.2f)", hits.empty() ? -1.0 : hits.front());
    const auto dr = CT::drops (b, sr, bpm, 0.0);
    std::printf ("  drops at:"); for (double d : dr) std::printf (" %.1f", d); std::printf (" s\n");
    EXPECT (dr.size() == 2 && std::abs (dr[0] - 8.0) < 1e-6 && std::abs (dr[1] - 20.0) < 1e-6, "the drops are bar 5 (8 s) and bar 11 (20 s), on their downbeats");
    // cut every bar from a clip that starts half a beat in (first beat at 0.5 s; downbeat at 1.5 s), with a drop at 8.1 s
    const auto c = CT::cuts (12.0, bpm, 0.5, 4.0, { 8.1, 10.6 });
    std::printf ("  cuts:"); for (double x : c) std::printf (" %.2f", x); std::printf ("\n");
    EXPECT (c.front() == 0.0 && std::abs (c[1] - 0.5) < 1e-9 && std::abs (c[2] - 2.5) < 1e-9, "cuts fall on the beat grid every bar");
    EXPECT (std::find_if (c.begin(), c.end(), [] (double x) { return std::abs (x - 8.1) < 1e-9; }) != c.end()
            && std::find_if (c.begin(), c.end(), [] (double x) { return std::abs (x - 8.5) < 1e-9; }) != c.end(), "a drop off the grid gets its own cut");
    EXPECT (std::find_if (c.begin(), c.end(), [] (double x) { return std::abs (x - 10.6) < 1e-9; }) != c.end()
            && std::find_if (c.begin(), c.end(), [] (double x) { return std::abs (x - 10.5) < 1e-9; }) == c.end(), "a drop within a quarter beat moves that cut onto the drop");
    const auto e = CT::envelope (b, sr, 30.0);
    EXPECT (e.size() == 960 && e[(size_t) (9.0 * 30)] > 10 * e[(size_t) (3.0 * 30)], "level per frame: 30 a second, loud where the kick plays");
    EXPECT (CT::timecode (83.0456) == "1:23.046", "timecodes m:ss.mmm (%s)", CT::timecode (83.0456).toRawUTF8());
}

static void testAraClips()
{
    std::printf ("ARA clips: read a clip, the gain each clip needs, which clip is the vocal, the clip renderer (positions, gains, mono, gaps)\n");
    using namespace SolutionDSP::AraClips;
    const double fs = 48000.0;
    // two "files": a stereo one at 0.4 and a mono one at 0.02 (very different levels)
    auto sine = [&] (int ch, int N, float amp, double hz) { juce::AudioBuffer<float> b (ch, N); for (int c = 0; c < ch; ++c) for (int i = 0; i < N; ++i) b.setSample (c, i, amp * (float) std::sin (2 * juce::MathConstants<double>::pi * hz * i / fs)); return b; };
    const auto fileA = sine (2, (int) (6 * fs), 0.4f, 220.0), fileB = sine (1, (int) (5 * fs), 0.02f, 330.0);
    auto reader = [] (const juce::AudioBuffer<float>& f) { return ReadFn ([&f] (juce::AudioBuffer<float>& d, int at, int n, juce::int64 pos) {
        if (pos < 0 || pos + n > f.getNumSamples()) return false;
        for (int c = 0; c < d.getNumChannels(); ++c) d.copyFrom (c, at, f, juce::jmin (c, f.getNumChannels() - 1), (int) pos, n); return true; }); };
    // 1. reading a part of a file in pieces gives exactly those samples; too long is refused
    { juce::AudioBuffer<float> clip; const bool ok = readClip (reader (fileA), 12345, (juce::int64) (2.5 * fs), 2, fs, clip);
      bool same = ok && clip.getNumSamples() == (int) (2.5 * fs);
      for (int i = 0; same && i < clip.getNumSamples(); i += 97) same = clip.getSample (1, i) == fileA.getSample (1, 12345 + i);
      EXPECT (same, "readClip reads exactly the clip's part of the file");
      EXPECT (! readClip (reader (fileA), 0, (juce::int64) (30 * fs), 2, fs, clip, 20.0), "a clip longer than the limit is refused");
      EXPECT (! readClip (reader (fileA), (juce::int64) (5 * fs), (juce::int64) (2 * fs), 2, fs, clip), "a read past the end of the file fails (no garbage)"); }
    // 2. the gain each clip needs = LEVEL IT on that clip alone; both come out at -18 dBFS RMS
    SolutionDSP::PitWallCore::Params p;
    juce::AudioBuffer<float> ca, cb; readClip (reader (fileA), 0, fileA.getNumSamples(), 2, fs, ca); readClip (reader (fileB), 0, fileB.getNumSamples(), 1, fs, cb);
    const float ga = clipGainDb (ca, fs, p), gb = clipGainDb (cb, fs, p);
    const float ea = -18.0f - 20.0f * std::log10 (0.4f / std::sqrt (2.0f)), eb = -18.0f - 20.0f * std::log10 (0.02f / std::sqrt (2.0f));
    std::printf ("  clip A %+.2f dB (expected %+.2f), clip B %+.2f dB (expected %+.2f; ceiling -6 dBFS peak caps it at %+.2f)\n", ga, ea, gb, eb, -6.0f - 20.0f * std::log10 (0.02f));
    EXPECT (std::abs (ga - ea) < 0.1f, "a loud clip gets the cut that puts it at -18 (%.2f)", ga);
    EXPECT (std::abs (gb - std::min (eb, -6.0f - 20.0f * std::log10 (0.02f))) < 0.1f, "a quiet clip gets the boost to -18, capped by the peak ceiling (%.2f)", gb);
    // 3. which clip is the vocal
    { std::vector<Clip> cl (3); cl[0].songLengthSec = 10; cl[1].songLengthSec = 95; cl[2].songLengthSec = 40;
      EXPECT (pickVocal (cl) == 1, "no selection: the longest clip is the vocal");
      cl[2].selected = true; EXPECT (pickVocal (cl) == 2, "the clip selected in the DAW wins");
      EXPECT (pickVocal ({}) == -1, "no clips: nothing to learn from");
      EXPECT (std::abs (secondsToPpq (6.0, 90.0) - 9.0) < 1e-9, "6 s at 90 BPM = 9 quarter notes"); }
    // 4. the renderer: clip A at 1 s (from 0.5 s into its file), clip B (mono) at 3.5 s, a gap between; one at a gain
    {
        std::vector<Region> regs (2);
        regs[0].songStart = (juce::int64) fs; regs[0].songEnd = (juce::int64) (3 * fs); regs[0].srcStart = (juce::int64) (0.5 * fs); regs[0].channels = 2; regs[0].gain = juce::Decibels::decibelsToGain (ga);
        regs[1].songStart = (juce::int64) (3.5 * fs); regs[1].songEnd = (juce::int64) (6 * fs); regs[1].srcStart = 0; regs[1].channels = 1; regs[1].gain = 1.0f;
        const juce::AudioBuffer<float>* files[] = { &fileA, &fileB };
        auto read = [&] (int r, juce::AudioBuffer<float>& d, int at, int n, juce::int64 pos) { const auto& f = *files[r];
            if (pos < 0 || pos + n > f.getNumSamples()) return false;
            for (int c = 0; c < d.getNumChannels(); ++c) d.copyFrom (c, at, f, juce::jmin (c, f.getNumChannels() - 1), (int) pos, n); return true; };
        std::vector<GainGlide> glides; juce::AudioBuffer<float> tmp (2, 512), out (2, (int) (7 * fs)), blk (2, 512);
        glides.resize (2);                                     // the ARA renderer sizes these in prepareToPlay
        bool ok = true; trackAllocs = true; allocCount = 0;
        for (int o = 0; o + 512 <= out.getNumSamples(); o += 512)
        {   // ragged blocks would also work; 512 keeps the check simple
            ok = renderBlock (blk, 2, o, 512, regs, read, glides, tmp) && ok;
            for (int c = 0; c < 2; ++c) out.copyFrom (c, o, blk, c, 0, 512);
        }
        trackAllocs = false;
        EXPECT (ok, "every clip read");
        const int at = (int) (1.7 * fs);
        EXPECT (std::abs (out.getSample (1, at) - fileA.getSample (1, (int) (0.5 * fs) + at - (int) fs) * regs[0].gain) < 1e-5f, "clip A plays its own file position at its clip gain");
        EXPECT (out.getMagnitude (0, (int) (3 * fs), (int) (0.5 * fs)) == 0.0f && out.getMagnitude (0, 0, (int) fs) == 0.0f, "before and between clips: silence");
        const int bt = (int) (4.2 * fs) + 3;
        EXPECT (out.getSample (0, bt) == fileB.getSample (0, bt - (int) (3.5 * fs)) && out.getSample (1, bt) == out.getSample (0, bt), "a mono clip plays on both sides");
        double s = 0; for (int i = (int) (1.2 * fs); i < (int) (2.8 * fs); ++i) s += (double) out.getSample (0, i) * out.getSample (0, i);
        const double rms = 10 * std::log10 (s / (1.6 * fs));
        std::printf ("  clip A through the renderer with CLIP GAIN: %.2f dBFS RMS\n", rms);
        EXPECT (std::abs (rms + 18.0) < 0.1, "clip A plays at -18 dBFS RMS with its clip gain (%.2f)", rms);
        EXPECT (allocCount.load() == 0, "the clip renderer doesn't allocate (%d)", allocCount.load());
        // a gain change glides over one block (no click): the first sample keeps the old gain
        regs[0].gain = 1.0f; const int o = (int) (2 * fs) - 7 * 512 / 7; ok = renderBlock (blk, 2, o, 512, regs, read, glides, tmp);
        const float src0 = fileA.getSample (0, (int) (0.5 * fs) + o - (int) fs);
        EXPECT (ok && std::abs (blk.getSample (0, 0) - src0 * juce::Decibels::decibelsToGain (ga)) < 1e-4f, "a new clip gain starts from the old one (glide, no step)");
        // a clip the renderer can't play (other sample rate / no reader) stays silent and is reported
        regs[1].playable = false; ok = renderBlock (blk, 2, (int) (4 * fs), 512, regs, read, glides, tmp);
        EXPECT (! ok && blk.getMagnitude (0, 0, 512) == 0.0f, "an unplayable clip is silent and reported, not garbage");
    }
    // 5. a processor built without ARA says so plainly (this test build has no ARA SDK)
    {
        SolutionAudioProcessor pw ("ThePitWall");
        EXPECT (! SolutionAudioProcessor::araBuilt() || pw.araBound() == false, "not bound outside an ARA host");
        const auto j = pw.araJson();
        EXPECT ((bool) j["built"] == SolutionAudioProcessor::araBuilt() && ! (bool) j["bound"], "the face is told whether ARA is built and bound");
        EXPECT (pw.araCmd (juce::JSON::parse ("{\"what\":\"clipgain\",\"on\":true}")).isNotEmpty() && ! pw.pwAraApply.load(), "CLIP GAIN can't switch on outside ARA, and says why");
    }
}

static void testPitWallPlugin()
{
    std::printf ("The Pit Wall plug-in: session keeps the locked gain, link groups, LEVEL ALL, freeze spots by bar\n");
    const double fs = 48000.0; const int bs = 512;
    juce::MidiBuffer midi;
    auto fill = [&] (juce::AudioBuffer<float>& b, float amp, long long& ph) {
        for (int i = 0; i < b.getNumSamples(); ++i) { const float v = amp * (float) std::sin (2 * juce::MathConstants<double>::pi * 330.0 * (double) (ph + i) / fs); b.setSample (0, i, v); b.setSample (1, i, v); }
        ph += b.getNumSamples(); };
    {   // pass-through until LEVEL IT, then SET learns, locks and the session brings it back asleep
        SolutionAudioProcessor a ("ThePitWall"); a.prepareToPlay (fs, bs); juce::AudioBuffer<float> b (2, bs); long long ph = 0;
        for (int k = 0; k < 40; ++k) { fill (b, 0.05f, ph); a.processBlock (b, midi); }
        EXPECT (std::abs (a.pwGainNow.load()) < 0.01f, "SET does nothing until LEVEL IT is pressed (%.2f dB)", a.pwGainNow.load());
        setParam (a, "pw_learn", 1.0f);
        for (int k = 0; k < (int) (2.5 * fs / bs); ++k) { fill (b, 0.05f, ph); a.processBlock (b, midi); }
        setParam (a, "pw_learn", 0.0f); fill (b, 0.05f, ph); a.processBlock (b, midi);
        const float expect = -18.0f - 20.0f * std::log10 (0.05f / std::sqrt (2.0f));
        std::printf ("  LEVEL IT: locked %+.2f dB (expected %+.2f)\n", a.pitLockedDb(), expect);
        EXPECT (a.pitLocked() && std::abs (a.pitLockedDb() - expect) < 0.4f, "LEVEL IT locks the gain that hits -18 (%.2f)", a.pitLockedDb());
        juce::MemoryBlock st; a.getStateInformation (st);
        SolutionAudioProcessor r ("ThePitWall"); r.setStateInformation (st.getData(), (int) st.getSize()); r.prepareToPlay (fs, bs);
        EXPECT (r.pitLocked() && std::abs (r.pitLockedDb() - a.pitLockedDb()) < 0.01f, "the locked gain is saved with the session");
        for (int k = 0; k < 20; ++k) { fill (b, 0.2f, ph); r.processBlock (b, midi); }
        EXPECT (r.pwAsleepNow.load(), "a restored SET wakes up locked and asleep");
        EXPECT (std::abs (r.pwGainNow.load() - a.pitLockedDb()) < 0.05f, "restored SET applies the saved gain whatever comes in (%.2f)", r.pwGainNow.load());
    }
    {   // Read automation: the fader follows the "Pit Wall Fader (dB)" lane
        SolutionAudioProcessor a ("ThePitWall"); a.prepareToPlay (fs, bs); juce::AudioBuffer<float> b (2, bs); long long ph = 0;
        setParam (a, "pw_write", 2.0f); setParam (a, "pw_fader", -6.0f);
        for (int k = 0; k < (int) (1.0 * fs / bs); ++k) { fill (b, 0.1f, ph); a.processBlock (b, midi); }
        float pk = 0; for (int i = 0; i < bs; ++i) pk = std::max (pk, std::abs (b.getSample (0, i)));
        std::printf ("  Read automation: lane -6 dB -> fader %.2f dB, peak %.2f dBFS\n", a.pwGainNow.load(), juce::Decibels::gainToDecibels (pk));
        EXPECT (std::abs (a.pwGainNow.load() + 6.0f) < 0.01f, "Read automation follows the fader lane");
        EXPECT (std::abs (juce::Decibels::gainToDecibels (pk) - (juce::Decibels::gainToDecibels (0.1f) - 6.0f)) < 0.3f, "and the sound follows it too");
    }
    {   // link group A: a loud and a quiet track ride together; LEVEL ALL reaches every Pit Wall in the session
        SolutionAudioProcessor a ("ThePitWall"), b ("ThePitWall"); a.prepareToPlay (fs, bs); b.prepareToPlay (fs, bs);
        for (auto* p : { &a, &b }) { setParam (*p, "pw_mode", 1.0f); setParam (*p, "pw_group", 1.0f); setParam (*p, "pw_speed", 7.0f); setParam (*p, "pw_custom_speed", 24.0f); setParam (*p, "pw_ceiling", 0.0f); }
        juce::AudioBuffer<float> ba (2, bs), bb (2, bs); long long pa = 0, pb = 0;
        for (int k = 0; k < (int) (6 * fs / bs); ++k) { fill (ba, 0.3f, pa); fill (bb, 0.05f, pb); a.processBlock (ba, midi); b.processBlock (bb, midi); }
        std::printf ("  link group A: loud %+.2f dB, quiet %+.2f dB\n", a.pwGainNow.load(), b.pwGainNow.load());
        EXPECT (std::abs (a.pwGainNow.load() - b.pwGainNow.load()) < 0.2f, "grouped Pit Walls keep the kit's balance (%.2f vs %.2f)", a.pwGainNow.load(), b.pwGainNow.load());
        setParam (b, "pw_group", 0.0f);
        for (int k = 0; k < (int) (6 * fs / bs); ++k) { fill (ba, 0.3f, pa); fill (bb, 0.05f, pb); a.processBlock (ba, midi); b.processBlock (bb, midi); }
        EXPECT (b.pwGainNow.load() - a.pwGainNow.load() > 10.0f, "out of the group, each track levels on its own (%.2f vs %.2f)", a.pwGainNow.load(), b.pwGainNow.load());
        // LEVEL ALL from the brain
        for (auto* p : { &a, &b }) setParam (*p, "pw_mode", 0.0f);
        SolutionAudioProcessor* brain = a.pitWallJson (false).getProperty ("brain", false) ? &a : &b;
        EXPECT ((bool) brain->pitWallJson (false).getProperty ("brain", false), "the first Pit Wall in the session is the brain");
        const auto table = brain->pitWallJson (false).getProperty ("table", {});
        EXPECT (table.size() >= 2, "the brain's session table lists every Pit Wall (%d)", table.size());
        brain->pitLevelAll(); a.pitTick(); b.pitTick();
        EXPECT (a.apvts.getRawParameterValue ("pw_learn")->load() > 0.5f && b.apvts.getRawParameterValue ("pw_learn")->load() > 0.5f, "LEVEL ALL starts every Pit Wall listening");
        for (int k = 0; k < (int) (2 * fs / bs); ++k) { fill (ba, 0.3f, pa); fill (bb, 0.05f, pb); a.processBlock (ba, midi); b.processBlock (bb, midi); }
        brain->pitLevelAll(); a.pitTick(); b.pitTick();
        fill (ba, 0.3f, pa); fill (bb, 0.05f, pb); a.processBlock (ba, midi); b.processBlock (bb, midi);
        EXPECT (a.pitLocked() && b.pitLocked(), "LEVEL ALL pressed again locks every Pit Wall");
    }
    {   // freeze spots by bar + the per-section view (480 BPM 4/4: a bar is half a second)
        struct PPQ : juce::AudioPlayHead { double q = 0.0; juce::Optional<PositionInfo> getPosition() const override
            { PositionInfo p; p.setIsPlaying (true); p.setPpqPosition (q); p.setBpm (480.0); p.setTimeSignature (juce::AudioPlayHead::TimeSignature { 4, 4 }); return p; } } ph;
        SolutionAudioProcessor a ("ThePitWall"); a.prepareToPlay (fs, bs); a.setPlayHead (&ph);
        setParam (a, "pw_mode", 1.0f); setParam (a, "pw_speed", 7.0f); setParam (a, "pw_custom_speed", 24.0f);
        a.pitSetFreezeSpots ("5-6");
        EXPECT (a.pitFreezeSpots() == "5-6", "freeze spots are kept as bar ranges (%s)", a.pitFreezeSpots().toRawUTF8());
        juce::AudioBuffer<float> b (2, bs); long long t = 0; float gainAtFreeze = 0.0f, drift = 0.0f;
        for (int k = 0; k < (int) (4.0 * fs / bs); ++k)
        {
            ph.q = (double) t / fs * 8.0;                          // 480 BPM = 8 beats a second
            const int bar = (int) (ph.q / 4.0);
            fill (b, bar < 4 ? 0.05f : 0.2f, t); a.processBlock (b, midi);
            if (bar == 4 && gainAtFreeze == 0.0f) gainAtFreeze = a.pwGainNow.load();
            if (bar == 4 || bar == 5) drift = std::max (drift, std::abs (a.pwGainNow.load() - gainAtFreeze));
        }
        std::printf ("  freeze spot bars 5-6: fader held within %.3f dB; bar 1 in %.1f dBFS, bar 8 in %.1f dBFS\n", drift, a.pwBarIn[0].load(), a.pwBarIn[7].load());
        EXPECT (drift < 0.05f, "a painted freeze spot holds the fader while the playhead is inside it (%.3f dB)", drift);
        EXPECT (std::abs (a.pwBarIn[0].load() - (20.0f * std::log10 (0.05f / std::sqrt (2.0f)))) < 0.3f, "each bar's input level is recorded (%.1f)", a.pwBarIn[0].load());
        EXPECT (a.pwBarOut[7].load() > a.pwBarIn[7].load() - 30.0f && a.pwBarsUsed.load() == 8, "every bar played shows up in the per-section view (%d)", a.pwBarsUsed.load());
        juce::MemoryBlock st; a.getStateInformation (st);
        SolutionAudioProcessor r ("ThePitWall"); r.setStateInformation (st.getData(), (int) st.getSize());
        EXPECT (r.pitFreezeSpots() == "5-6" && r.pwFreezeBar[4].load() && ! r.pwFreezeBar[3].load(), "freeze spots are saved with the session");
        EXPECT (r.pwBarsUsed.load() == 8 && std::abs (r.pwBarIn[0].load() - a.pwBarIn[0].load()) < 0.1f, "the per-section levels are saved with the session");
        a.setPlayHead (nullptr);
    }
}

static void testLoftCore()
{
    std::printf ("The Loft: neutral by default, elevation cues, ceiling bounce, air tubes, Smooth\n");
    using SolutionDSP::LoftCore;
    const double fs = 48000.0;
    auto run = [&] (LoftCore::Params p, std::vector<float>& L, std::vector<float>& R) { LoftCore c; c.prepare (fs, 512);
        const int N = (int) L.size(); for (int o = 0; o < N; o += 512) c.process (L.data() + o, R.data() + o, std::min (512, N - o), p); };
    auto toneDb = [&] (double hz, LoftCore::Params p) { const int N = (int) fs; std::vector<float> L (N), R (N);
        for (int i = 0; i < N; ++i) L[(size_t) i] = R[(size_t) i] = (float) (0.2 * std::sin (2 * juce::MathConstants<double>::pi * hz * i / fs));
        run (p, L, R); return toneLevelDb (L.data() + N / 2, N / 2, hz, fs) - 20 * std::log10 (0.2); };
    // 1. defaults: bit-exact pass-through
    { const int N = 4096; std::vector<float> L (N), R (N); juce::Random rg (7); for (int i = 0; i < N; ++i) { L[(size_t) i] = rg.nextFloat() - 0.5f; R[(size_t) i] = rg.nextFloat() - 0.5f; }
      auto L0 = L, R0 = R; run ({}, L, R); bool same = true; for (int i = 0; i < N; ++i) same = same && L[(size_t) i] == L0[(size_t) i] && R[(size_t) i] == R0[(size_t) i];
      EXPECT (same, "The Loft at its defaults leaves the sound untouched"); }
    // 2. elevation: the pinna notch moves up as the source rises
    { LoftCore::Params lo; lo.elevDeg = 0.6f; LoftCore::Params hi; hi.elevDeg = 90.0f;
      const double at7 = toneDb (LoftCore::notchHz (90.0f), lo), notchHigh = toneDb (LoftCore::notchHz (90.0f), hi);
      std::printf ("  overhead: %.0f Hz %+.1f dB (level %.1f dB)\n", LoftCore::notchHz (90.0f), notchHigh, at7);
      EXPECT (notchHigh < at7 - 5.0, "overhead the pinna notch sits at %.0f Hz", LoftCore::notchHz (90.0f));
      EXPECT (toneDb (8000.0, hi) > toneDb (8000.0, lo) - 9.5, "the 8 kHz above-band keeps air while the notch cuts"); }
    // 3. ceiling: an impulse comes back after the geometric delay
    { LoftCore::Params p; p.ceilingMix = 1.0f; p.ceilingH = 3.0f; p.elevDeg = 0.0001f;   // level source
      const int N = 4800; std::vector<float> L (N, 0.0f), R (N, 0.0f); L[0] = R[0] = 1.0f; run (p, L, R);
      const float dr = LoftCore::ceilingPathDifference (2.0f, 1.2f, 1.2f, 3.0f); const double expectMs = dr / 343.0 * 1000.0;
      int pk = 24; for (int i = 24; i < N; ++i) if (std::abs (L[(size_t) i] + R[(size_t) i]) > std::abs (L[(size_t) pk] + R[(size_t) pk])) pk = i;
      std::printf ("  3 m ceiling: bounce at %.2f ms (geometry %.2f ms)\n", pk / fs * 1000.0, expectMs);
      EXPECT (std::abs (pk / fs * 1000.0 - expectMs) < 0.35, "ceiling bounce lands where the geometry says"); }
    // 4. air tubes: more top end, plus harmonics above a pure tone
    { LoftCore::Params p; p.air = 1.0f; p.airHz = 8000.0f;
      const double lift = toneDb (14000.0, p), low = toneDb (1000.0, p);
      std::printf ("  air 100%%: 14 kHz %+.1f dB, 1 kHz %+.1f dB\n", lift, low);
      EXPECT (lift > 3.0 && std::abs (low) < 0.5, "air lifts the top and leaves the body alone"); }
    // 5. smooth: holds the air back on an "s"
    { auto sss = [&] (float smooth) { LoftCore::Params p; p.air = 1.0f; p.airHz = 6000.0f; p.smooth = smooth; const int N = (int) fs; std::vector<float> L (N), R (N); juce::Random rg (3);
        for (int i = 0; i < N; ++i) { const double x = 0.3 * std::sin (2 * juce::MathConstants<double>::pi * 7000.0 * i / fs) + 0.02 * (rg.nextFloat() - 0.5); L[(size_t) i] = R[(size_t) i] = (float) x; }
        run (p, L, R); return toneLevelDb (L.data() + N / 2, N / 2, 7000.0, fs); };
      const double off = sss (0.0f), on = sss (1.0f);
      std::printf ("  sibilant 7 kHz: Smooth off %.1f dB, on %.1f dB\n", off, on);
      EXPECT (on < off - 4.0, "Smooth tames the sibilance the air would have pushed"); }
}

static void testInnerspaceCore()
{
    std::printf ("Innerspace: off = untouched, virtual monitors (ITD + head shadow), head turn, room, Safe Bounce\n");
    using SolutionDSP::InnerspaceCore;
    const double fs = 48000.0;
    auto run = [&] (InnerspaceCore::Params p, std::vector<float>& L, std::vector<float>& R) { InnerspaceCore c; c.prepare (fs, 512);
        const int N = (int) L.size(); for (int o = 0; o < N; o += 512) c.process (L.data() + o, R.data() + o, std::min (512, N - o), p); };
    { const int N = 2048; std::vector<float> L (N, 0.1f), R (N, -0.1f); auto L0 = L; InnerspaceCore::Params p; run (p, L, R);
      EXPECT (L == L0, "Innerspace off leaves the sound untouched"); }
    // left speaker only: the left ear hears it first, the right ear later by the Woodworth ITD for 30°
    { InnerspaceCore::Params p; p.on = true; p.room = -1; const int N = 9600; std::vector<float> L (N, 0.0f), R (N, 0.0f); L[4800] = 1.0f; run (p, L, R);
      auto peak = [&] (const std::vector<float>& v) { int k = 4800; for (int i = 4800; i < 4800 + 200; ++i) if (std::abs (v[(size_t) i]) > std::abs (v[(size_t) k])) k = i; return k; };
      const int pl = peak (L), pr = peak (R); const double itd = (pr - pl) / fs * 1e6, want = InnerspaceCore::itdSeconds (30.0, 0.0875) * 1e6;
      float eL = 0, eR = 0; for (int i = 4800; i < N; ++i) { eL += L[(size_t) i] * L[(size_t) i]; eR += R[(size_t) i] * R[(size_t) i]; }
      std::printf ("  left speaker: right ear %.0f us later (Woodworth %.0f us), left ear %+.1f dB louder\n", itd, want, 10 * std::log10 (eL / eR));
      EXPECT (std::abs (itd - want) < 30.0, "interaural delay matches Woodworth");
      EXPECT (eL > eR * 1.4f, "head shadow: the near ear is louder"); }
    // head turned 30° left puts the left speaker straight ahead: both ears equal
    { InnerspaceCore::Params p; p.on = true; p.room = -1; p.yawDeg = -30.0f; const int N = 9600; std::vector<float> L (N, 0.0f), R (N, 0.0f); L[4800] = 1.0f; run (p, L, R);
      float eL = 0, eR = 0; for (int i = 4800; i < N; ++i) { eL += L[(size_t) i] * L[(size_t) i]; eR += R[(size_t) i] * R[(size_t) i]; }
      EXPECT (std::abs (10 * std::log10 (eL / eR)) < 0.5, "head turned toward the speaker: it's dead centre (%.2f dB)", 10 * std::log10 (eL / eR)); }
    // bigger head: longer ITD
    EXPECT (InnerspaceCore::itdSeconds (90.0, 0.11) > InnerspaceCore::itdSeconds (90.0, 0.07) * 1.5, "head size changes the interaural delay");
    // a room adds a tail after the sound stops
    { InnerspaceCore::Params p; p.on = true; p.room = 12; const int N = (int) fs * 2; std::vector<float> L (N, 0.0f), R (N, 0.0f); for (int i = 0; i < 480; ++i) L[(size_t) i] = R[(size_t) i] = 0.5f;
      run (p, L, R); float tail = 0; for (int i = (int) (fs * 0.3); i < (int) (fs * 0.6); ++i) tail += std::abs (L[(size_t) i]);
      EXPECT (tail > 0.5f, "the church room rings on after the sound stops"); }
    // the processor carries both engines' controls (Safe Bounce bypass is in SolutionProcessor: ip.on needs ! bouncing)
    { SolutionAudioProcessor proc; proc.setPlayConfigDetails (2, 2, 48000.0, 512); proc.prepareToPlay (48000.0, 512);
      if (auto* q = proc.apvts.getParameter ("inner_on")) q->setValueNotifyingHost (1.0f);
      EXPECT (proc.apvts.getParameter ("inner_on") != nullptr && proc.apvts.getParameter ("inner_room") != nullptr && proc.apvts.getParameter ("loft_air") != nullptr,
              "Loft and Innerspace controls exist"); }
}

static void testCrateAlign()
{
    using namespace CrateTest;
    namespace AL = SolutionDSP::Crate::Align;
    std::printf ("The Crate auto-align...\n");
    // where the vocals sit against the grid: syllables on the 16ths, all shifted 0.12 beats late (with a little human jitter)
    {
        std::mt19937 rng (11); std::normal_distribution<double> jit (0.0, 0.012); std::discrete_distribution<int> pos ({ 40, 12, 30, 12 });   // like a rapper: most on the beat, then the 'and', fewest on the 16ths
        for (double shift : { 0.0, 0.12, -0.2 })
        {
            std::vector<double> fr;
            for (int i = 0; i < 400; ++i) { const int k = pos (rng); const double at = k * 0.25 + shift + jit (rng); fr.push_back (at - std::floor (at)); }
            const auto ph = AL::vocalPhase (fr);
            EXPECT (std::abs (ph.beats - shift) < 0.02 && ph.confidence > 0.35, "auto-align finds the vocals' grid %.2f beats off (got %.3f, confidence %.2f)", shift, ph.beats, ph.confidence);
        }
        std::uniform_real_distribution<double> u (0.0, 1.0); std::vector<double> flat; for (int i = 0; i < 400; ++i) flat.push_back (u (rng));
        EXPECT (AL::vocalPhase (flat).confidence < 0.35, "auto-align doesn't trust onsets with no grid (confidence %.2f)", AL::vocalPhase (flat).confidence);
        EXPECT (AL::vocalPhase ({ 0.1, 0.2 }).confidence == 0.0, "auto-align waits for enough syllables");
        EXPECT (std::abs (AL::nudgeMsForPhase (0.25, 120.0) + 125.0) < 1e-9, "a quarter beat late at 120 = the beat file moves 125 ms back");
    }
    // the nudge in the engine really moves the beat by that much: offsetMs = -125 at 120 BPM == offsetBeats = +0.25
    {
        const double sr = 48000.0;
        auto beat = makeBeat (clickTrack (sr, 120.0, 20.0, 0.5), sr, false); beat->a.bpm = 120.0; beat->a.downbeatSec = 0.5;
        CrateCore::Params pa; pa.offsetMs = AL::nudgeMsForPhase (0.25, 120.0);
        CrateCore::Params pb; pb.offsetBeats = 0.25;
        CrateCore a, b; a.prepare (sr, 512); b.prepare (sr, 512); a.requestBeat (beat.get(), true); b.requestBeat (beat.get(), true);
        const auto oa = render (a, sr, 120.0, 6.0, 512, pa), ob = render (b, sr, 120.0, 6.0, 512, pb);
        double d = 0, e = 0; for (int i = (int) sr; i < (int) (5 * sr); ++i) { d += std::abs (oa.getSample (0, i) - ob.getSample (0, i)); e += std::abs (ob.getSample (0, i)); }
        EXPECT (e > 1.0 && d < e * 0.05, "auto-align's ms nudge = the same move in beats (difference %.4f)", d / juce::jmax (1e-9, e));
        // every beat keeps its own offsets: the beat named in altBeat plays with the alt offsets
        CrateCore::Params pc; pc.altBeat = beat.get(); pc.altOffsetBeats = 0.25; pc.offsetBeats = 3.0;
        CrateCore c; c.prepare (sr, 512); c.requestBeat (beat.get(), true);
        const auto oc = render (c, sr, 120.0, 6.0, 512, pc);
        d = 0; for (int i = (int) sr; i < (int) (5 * sr); ++i) d += std::abs (oc.getSample (0, i) - ob.getSample (0, i));
        EXPECT (d < e * 0.05, "a beat on its way out keeps its own nudge (difference %.4f)", d / juce::jmax (1e-9, e));
    }
    // a dropped vocal file: find where the live stretch sits inside it
    {
        std::mt19937 rng (5); std::uniform_real_distribution<float> u (-1, 1);
        const double fs = 12000.0; std::vector<float> file ((size_t) (fs * 60));
        double env = 0; for (size_t i = 0; i < file.size(); ++i) { if (i % 2400 == 0) env = u (rng) > 0 ? 0.6 : 0.02; file[i] = (float) env * u (rng); }   // words and gaps
        const size_t at = (size_t) (fs * 23.37);
        std::vector<float> live (file.begin() + (ptrdiff_t) at, file.begin() + (ptrdiff_t) (at + (size_t) (fs * 9)));
        for (auto& v : live) v = v * 0.5f + 0.003f * u (rng);              // quieter, a little noise (a different mic gain / reverb send)
        const auto ef = AL::envelope (file.data(), file.size(), fs), el = AL::envelope (live.data(), live.size(), fs);
        const auto lag = AL::bestLag (ef, el);
        EXPECT (std::abs (lag.frames - 2337) <= 1 && lag.score > 0.05, "dropped vocal found in the song (frame %d, want 2337, score %.2f)", lag.frames, lag.score);
        std::vector<float> other (live.size()); for (auto& v : other) v = 0.3f * u (rng);
        const auto el2 = AL::envelope (other.data(), other.size(), fs);
        EXPECT (AL::bestLag (ef, el2).frames < 0 || AL::bestLag (ef, el2).score < 0.05, "a different vocal isn't matched");
    }
    // BWF time stamp from a WAV bounced by the DAW
    {
        const double sr = 48000.0;
        auto f = juce::File::getSpecialLocation (juce::File::tempDirectory).getChildFile ("crate_bwf_" + juce::String (juce::Random::getSystemRandom().nextInt()) + ".wav");
        auto meta = juce::WavAudioFormat::createBWAVMetadata ("vocal", "test", "ref", juce::Time::getCurrentTime(), (juce::int64) (sr * 12.5), "");
        { juce::WavAudioFormat wav; std::unique_ptr<juce::OutputStream> os (f.createOutputStream());
          std::unique_ptr<juce::AudioFormatWriter> w (wav.createWriterFor (os.get(), sr, 1, 24, meta, 0)); os.release();
          juce::AudioBuffer<float> z (1, 4800); z.clear(); w->writeFromAudioSampleBuffer (z, 0, z.getNumSamples()); }
        juce::AudioFormatManager fm; fm.registerBasicFormats(); std::unique_ptr<juce::AudioFormatReader> r (fm.createReaderFor (f));
        const double sec = r != nullptr ? AL::bwfSeconds (r->metadataValues, r->sampleRate) : -2.0;
        EXPECT (std::abs (sec - 12.5) < 1e-6, "reads where the DAW bounced the vocal from (%.3f s, want 12.5)", sec);
        r.reset(); f.deleteFile();
        juce::StringPairArray none; EXPECT (AL::bwfSeconds (none, sr) < 0, "no time stamp = -1");
    }
}

// ===================== The Crate: live tools (4 Dec 2026) =====================
namespace juce { namespace detail { bool dispatchNextMessageOnSystemQueue (bool returnIfNoPendingMessages); } }
// Runs the message loop (timers, callAsync) until `done` or `ms` milliseconds.
static bool pumpUntil (std::function<bool()> done, double ms)
{
    const double t0 = juce::Time::getMillisecondCounterHiRes();
    while (! done())
    {
        if (juce::Time::getMillisecondCounterHiRes() - t0 > ms) return false;
        juce::detail::dispatchNextMessageOnSystemQueue (true);
        juce::Thread::sleep (2);
    }
    return true;
}

static void testCrateLive()
{
    using namespace CrateTest;
    std::printf ("The Crate live tools (loops, flip, tag mute, send to DAW, phone link, DJ stems, QR)...\n");
    auto rms = [] (const juce::AudioBuffer<float>& b, double sr, double a, double z, int ch = 0)
    { const int i0 = (int) (a * sr), i1 = juce::jmin (b.getNumSamples(), (int) (z * sr)); double e = 0; for (int i = i0; i < i1; ++i) e += b.getSample (ch, i) * b.getSample (ch, i); return std::sqrt (e / juce::jmax (1, i1 - i0)); };

    // ---- song loop clock: wrap, take counter, count-in
    {
        SongLoop L; L.startPpq = 16; L.lenPpq = 8; L.countInBeats = 4;
        int takes = 0; double q = L.begin();
        EXPECT (q == 12.0 && L.counting (q), "loop starts with the count-in (%.2f)", q);
        q = L.advance (q, 3, takes); EXPECT (q == 15.0 && L.counting (q) && takes == 0, "still counting in at 15");
        q = L.advance (q, 9, takes); EXPECT (std::abs (q - 16.0) < 1e-9 && takes == 1 && ! L.counting (q), "loop wraps to its start and counts a take (%.3f, %d)", q, takes);
        L.countEveryTake = true; q = L.advance (23.0, 2.0, takes);
        EXPECT (std::abs (q - 13.0) < 1e-9 && takes == 2, "count-in before every take (%.3f)", q);
        EXPECT (std::abs (countInClick (L, 12.0005, 120.0, 4.0)) > 0.0f && countInClick (L, 12.5, 120.0, 4.0) == 0.0f && countInClick (L, 16.0, 120.0, 4.0) == 0.0f, "count-in clicks on the beat, none after the start");
        SongLoop off; int t2 = 0; EXPECT (off.advance (3.0, 1.5, t2) == 4.5 && t2 == 0, "no loop = plain clock");
    }
    // ---- hook range from the learned phrases
    {
        int s = -1, b = 0; const std::vector<std::uint8_t> ph { 0, 0, 1, 1, 0, 1 };
        EXPECT (hookRange (10, 2, ph, s, b) && s == 10 && b == 8, "hook range: start %d, %d bars (want 10, 8)", s, b);
        EXPECT (! hookRange (-1, 0, ph, s, b), "no hook, no range");
    }
    // ---- CrateCore under a song loop: count-in silent, the section repeats sample-accurately
    {
        const double sr = 44100.0, bpm = 120.0;
        auto beat = makeBeat (clickTrack (sr, bpm, 24.0, 0.0), sr, false); beat->a.bpm = bpm; beat->a.downbeatSec = 0.0;
        CrateCore core; core.prepare (sr, 512); core.requestBeat (beat.get(), true);
        CrateCore::Params p;
        SongLoop L; L.startPpq = 8; L.lenPpq = 8; L.countInBeats = 4;
        juce::AudioBuffer<float> out (2, (int) (sr * 12.0)); out.clear();
        double q = L.begin(); int takes = 0;
        for (int pos = 0; pos < out.getNumSamples(); pos += 512)
        {
            const int n = juce::jmin (512, out.getNumSamples() - pos);
            CrateCore::Transport t; t.playing = true; t.bpm = bpm; t.ppq = q; t.loop = &L;
            core.process (out.getWritePointer (0) + pos, out.getWritePointer (1) + pos, n, t, p, 0);
            q = L.advance (q, n / sr * bpm / 60.0, takes);
        }
        EXPECT (out.getMagnitude (0, 0, (int) (1.95 * sr)) < 1e-4f, "count-in: the beat is silent (%.4f)", out.getMagnitude (0, 0, (int) (1.95 * sr)));
        int first = -1; for (int i = (int) (1.9 * sr); i < (int) (2.5 * sr); ++i) if (std::abs (out.getSample (0, i)) > 0.1f) { first = i; break; }
        EXPECT (first >= 0 && std::abs (first / sr - 2.0) < 0.01, "the section starts right after the count-in (%.4f s)", first / sr);
        // the second pass plays the same bars: same hits at the same times, same level envelope (10 ms frames)
        auto env = [&] (double from) { std::vector<double> e; for (int f = 0; f < 390; ++f) { double v = 0; for (int j = 0; j < 441; ++j) { const float y = out.getSample (0, (int) (from * sr) + f * 441 + j); v += y * y; } e.push_back (std::sqrt (v / 441)); } return e; };
        const auto e1 = env (2.05), e2 = env (6.05);
        double ab = 0, aa = 0, bb = 0; for (size_t i = 0; i < e1.size(); ++i) { ab += e1[i] * e2[i]; aa += e1[i] * e1[i]; bb += e2[i] * e2[i]; }
        const double corr = ab / std::sqrt (aa * bb + 1e-12);
        auto hitsFrom = [&] (double from) { std::vector<double> h; for (int i = (int) (from * sr); i < (int) ((from + 3.9) * sr); ++i) if (std::abs (out.getSample (0, i)) > 0.3f && (h.empty() || i / sr - from - h.back() > 0.3)) h.push_back (i / sr - from); return h; };
        const auto h1 = hitsFrom (2.0), h2 = hitsFrom (6.0);
        double worst = h1.size() == h2.size() && ! h1.empty() ? 0.0 : 1.0; for (size_t i = 0; i < h1.size() && i < h2.size(); ++i) worst = std::max (worst, std::abs (h1[i] - h2[i]));
        EXPECT (corr > 0.97 && worst < 0.002, "second pass repeats the first (envelope %.3f, %d hits, worst %.2f ms apart)", corr, (int) h1.size(), worst * 1000.0);
        EXPECT (takes == 2, "two passes counted (%d)", takes);
    }
    // ---- flips: chop re-sequences bars, reverse fill, half-time keeps the pitch
    {
        const double sr = 44100.0, bpm = 120.0, barSec = 2.0; const int bars = 8;
        juce::AudioBuffer<float> a (2, (int) (sr * barSec * bars));
        for (int i = 0; i < a.getNumSamples(); ++i)
        {
            const int bar = (int) (i / (sr * barSec)); const double f = 200.0 + 40.0 * bar;
            const double ramp = bar % 4 == 3 ? std::fmod (i / sr, barSec) / barSec : 1.0;            // bar 4 of each 4 swells up
            const float v = (float) (0.4 * ramp * std::sin (juce::MathConstants<double>::twoPi * f * i / sr));
            a.setSample (0, i, v); a.setSample (1, i, v);
        }
        auto beat = makeBeat (a, sr, false); beat->a.bpm = bpm; beat->a.downbeatSec = 0.0;
        juce::String err;
        auto chop = Flip::make (*beat, Flip::chop, err);
        const float* x = chop.getReadPointer (0);
        auto fAt = [&] (const float* y, double t0) { return zeroCrossFreq (y, (int) ((t0 + 0.3) * sr), (int) ((t0 + 1.2) * sr), sr); };
        EXPECT (err.isEmpty() && chop.getNumSamples() == a.getNumSamples(), "chop flip made (%s)", err.toRawUTF8());
        EXPECT (std::abs (fAt (x, 0.0) - 200) < 2 && std::abs (fAt (x, 2.0) - 280) < 2 && std::abs (fAt (x, 4.0) - 240) < 2 && std::abs (fAt (x, 10.0) - 440) < 2,
                "chop: bars play 1-3-2-4 (%.0f %.0f %.0f / bar 6 = %.0f Hz)", fAt (x, 0.0), fAt (x, 2.0), fAt (x, 4.0), fAt (x, 10.0));
        float jump = 0; for (int i = 1; i < chop.getNumSamples(); ++i) jump = std::max (jump, std::abs (x[i] - x[i - 1]));
        EXPECT (jump < 0.08f, "chop splices are click-free (largest step %.3f)", jump);
        auto rev = Flip::make (*beat, Flip::reverse, err);
        EXPECT (rms (rev, sr, 6.1, 6.9) > 2.0 * rms (rev, sr, 7.1, 7.9) && rms (a, sr, 6.1, 6.9) < rms (a, sr, 7.1, 7.9), "reverse fill: bar 4 plays backwards (%.3f vs %.3f)", rms (rev, sr, 6.1, 6.9), rms (rev, sr, 7.1, 7.9));
        EXPECT (std::abs (fAt (rev.getReadPointer (0), 2.0) - 240) < 2, "reverse fill leaves the other bars alone");
        auto half = Flip::make (*beat, Flip::halfTime, err);
        EXPECT (std::abs (half.getNumSamples() - 2 * a.getNumSamples()) < 4, "half-time is twice as long (%d vs %d)", half.getNumSamples(), a.getNumSamples());
        const double fh = zeroCrossFreq (half.getReadPointer (0), (int) (0.5 * sr), (int) (3.5 * sr), sr);
        EXPECT (std::abs (fh - 200.0) < 2.0, "half-time keeps the key (%.1f Hz, want 200)", fh);
        auto shortBeat = makeBeat (juce::AudioBuffer<float> (2, (int) (sr * 3.0)), sr, false); shortBeat->a.bpm = 120;
        EXPECT (Flip::make (*shortBeat, Flip::chop, err).getNumSamples() == 0 && err.isNotEmpty(), "a beat under 4 bars can't be chopped");
    }
    // ---- producer tag: found from the vocal stem (repeated drops), not a one-off vocal chop later on
    auto tagSound = [] (double sr, int n)
    {
        std::vector<float> t ((size_t) n);
        for (int i = 0; i < n; ++i)
        {
            const double tt = i / sr, env = std::min (1.0, tt / 0.05) * std::min (1.0, (n / sr - tt) / 0.15) * (0.7 + 0.3 * std::sin (tt * 18.0));
            t[(size_t) i] = (float) (0.3 * env * (std::sin (juce::MathConstants<double>::twoPi * 380 * tt) + 0.5 * std::sin (juce::MathConstants<double>::twoPi * 760 * tt) + 0.25 * std::sin (juce::MathConstants<double>::twoPi * 1520 * tt)));
        }
        return t;
    };
    {
        const double sr = 44100.0; const int n = (int) (60 * sr);
        std::vector<float> voc ((size_t) n, 0.0f), mix ((size_t) n);
        const auto tag = tagSound (sr, (int) (0.8 * sr));
        for (double at : { 1.0, 21.0, 41.0 }) for (size_t i = 0; i < tag.size(); ++i) voc[(size_t) (at * sr) + i] += tag[i];
        std::mt19937 rng (3); std::uniform_real_distribution<float> u (-1.0f, 1.0f);
        for (int i = 0; i < (int) (0.4 * sr); ++i) voc[(size_t) (30 * sr) + (size_t) i] += 0.3f * u (rng);     // a different, one-off vocal chop
        for (int i = 0; i < n; ++i) mix[(size_t) i] = voc[(size_t) i] + 0.2f * u (rng);
        juce::String why;
        const auto r = TagFinder::find (voc.data(), mix.data(), n, sr, &why);
        bool all = r.size() == 3;
        for (size_t k = 0; k < r.size() && all; ++k) { const double want = k == 0 ? 1.0 : k == 1 ? 21.0 : 41.0; all = std::abs (r[k].startSec - want) < 0.15 && std::abs (r[k].endSec - want - 0.8) < 0.2; }
        EXPECT (all, "tag found at 1 / 21 / 41 s, not the chop at 30 s (%d regions: %s %s)", (int) r.size(), TagFinder::toString (r).toRawUTF8(), why.toRawUTF8());
        // a full song (vocal busy most of the time) is not guessed at
        std::vector<float> song ((size_t) n); for (int i = 0; i < n; ++i) song[(size_t) i] = 0.3f * (float) std::sin (i * 0.05) * (float) (0.6 + 0.4 * std::sin (i / sr * 3.0));
        EXPECT (TagFinder::find (song.data(), song.data(), n, sr, &why).empty() && why.contains ("full song"), "busy vocal = full song: nothing marked (%s)", why.toRawUTF8());
        // marks by hand: add (merging), remove, text round trip
        std::vector<TagRegion> m; TagFinder::mark (m, 5.0, 2.0); TagFinder::mark (m, 6.5, 2.0); TagFinder::mark (m, 20.0, 1.0);
        EXPECT (m.size() == 2 && std::abs (m[0].endSec - 8.5) < 1e-9, "marks merge (%d)", (int) m.size());
        EXPECT (TagFinder::unmark (m, 20.4) && m.size() == 1 && ! TagFinder::unmark (m, 40.0), "unmark removes the spot played");
        const auto back = TagFinder::fromString (TagFinder::toString (m));
        EXPECT (back.size() == 1 && std::abs (back[0].startSec - 5.0) < 0.01 && std::abs (back[0].endSec - 8.5) < 0.01, "tag spots saved as text and read back");
    }
    {   // through the real (FAST) split: a stereo beat, the tag in the centre
        const double sr = 44100.0; const int n = (int) (45 * sr);
        juce::AudioBuffer<float> a (2, n); a.clear();
        std::mt19937 rng (11); std::uniform_real_distribution<float> u (-1.0f, 1.0f);
        auto bed = clickTrack (sr, 90.0, 45.0, 0.2);
        for (int i = 0; i < n; ++i) { a.setSample (0, i, 0.5f * bed.getSample (0, i) + 0.05f * u (rng)); a.setSample (1, i, 0.5f * bed.getSample (1, i) + 0.05f * u (rng)); }
        const auto tag = tagSound (sr, (int) (0.9 * sr));
        for (double at : { 0.8, 16.0, 31.0 }) for (size_t i = 0; i < tag.size(); ++i) { a.addSample (0, (int) (at * sr) + (int) i, tag[i]); a.addSample (1, (int) (at * sr) + (int) i, tag[i]); }
        auto beat = makeBeat (a, sr, false);
        auto ss = StemSeparator::split (beat->audio, sr);
        juce::String why;
        const auto r = TagFinder::find (*beat, *ss, &why);
        int hit = 0; bool wrong = false;
        for (auto& x : r) { bool ok = false; for (double at : { 0.8, 16.0, 31.0 }) if (std::abs (x.startSec - at) < 0.3) ok = true; if (ok) ++hit; else wrong = true; }
        EXPECT (hit >= 2 && ! wrong, "tag found through the stems split (%d of 3, regions %s %s)", hit, TagFinder::toString (r).toRawUTF8(), why.toRawUTF8());
    }
    // ---- tag mute in the player: the vocal stem goes out in the regions, the rest plays
    auto toneBeat = [] (double sr, double secs, double hz, int stemSlot)
    {
        const int n = (int) (sr * secs);
        juce::AudioBuffer<float> a (2, n);
        for (int i = 0; i < n; ++i) { const float v = 0.4f * (float) std::sin (juce::MathConstants<double>::twoPi * hz * i / sr); a.setSample (0, i, v); a.setSample (1, i, v); }
        auto b = CrateTest::makeBeat (a, sr, false); b->a.bpm = 120.0; b->a.downbeatSec = 0.0;
        auto st = std::make_shared<StemSet>(); st->channels = 2; st->length = n;
        for (int s = 0; s < StemSet::numStored; ++s) for (int c = 0; c < 2; ++c)
        {
            st->s[(size_t) s][(size_t) c].assign ((size_t) n, 0);
            if (s == stemSlot) for (int i = 0; i < n; ++i) st->s[(size_t) s][(size_t) c][(size_t) i] = (std::int16_t) std::lround (a.getSample (c, i) * StemSet::scale);
        }
        b->stemsKeep = st; b->stems.store (st.get());
        return b;
    };
    {
        const double sr = 44100.0;
        auto beat = toneBeat (sr, 8.0, 300.0, StemSet::vocal);
        auto tm = TagMute::make ({ { 2.0, 3.0 } }, sr); beat->tagMuteKeep = tm; beat->tagMute.store (tm.get());
        for (int on = 0; on < 2; ++on)
        {
            CrateCore core; core.prepare (sr, 512); core.requestBeat (beat.get(), true);
            CrateCore::Params p; p.tagMuteOn = on == 1;
            auto o = render (core, sr, 120.0, 4.0, 512, p);
            if (on) EXPECT (rms (o, sr, 2.2, 2.8) < 0.003 && rms (o, sr, 1.0, 1.8) > 0.2 && rms (o, sr, 3.3, 3.9) > 0.2, "tag mute takes the tag out and nothing else (%.4f in, %.3f / %.3f around)", rms (o, sr, 2.2, 2.8), rms (o, sr, 1.0, 1.8), rms (o, sr, 3.3, 3.9));
            else EXPECT (rms (o, sr, 2.2, 2.8) > 0.2, "tag mute off: the beat plays as it is");
            if (on) { float jump = 0; const float* y = o.getReadPointer (0); for (int i = (int) (1.9 * sr); i < (int) (3.1 * sr); ++i) jump = std::max (jump, std::abs (y[i] - y[i - 1])); EXPECT (jump < 0.06f, "tag mute ramps (largest step %.3f)", jump); }
        }
        EXPECT (tm->gainAt ((juce::int64) (2.5 * sr)) == 0.0f && tm->gainAt ((juce::int64) (1.0 * sr)) == 1.0f && std::abs (tm->gainAt ((juce::int64) (2.0 * sr) - tm->ramp / 2) - 0.5f) < 0.01f, "tag mute gain curve");
    }
    // ---- stems on a DJ deck: mute the drums of that deck's track
    {
        const double sr = 48000.0;
        auto beat = toneBeat (44100.0, 20.0, 200.0, StemSet::drums);
        DjEngine dj; dj.prepare (sr, 256); dj.ctl[0].beat.store (beat.get()); dj.ctl[0].loadSerial.fetch_add (1); dj.ctl[0].playing.store (true);
        DjEngine::Mix m; m.xfade = 0.0f; m.vol[0] = 1.0f;
        auto run = [&] (double secs) { juce::AudioBuffer<float> o (2, (int) (sr * secs)); o.clear(); for (int pos = 0; pos < o.getNumSamples(); pos += 256) dj.process (o.getWritePointer (0) + pos, o.getWritePointer (1) + pos, std::min (256, o.getNumSamples() - pos), m, {}); return o; };
        auto o1 = run (1.0);
        dj.ctl[0].stemsOn.store (true); dj.ctl[0].stemG[StemSet::drums].store (0.0f);
        run (0.3); auto o2 = run (1.0);
        dj.ctl[0].stemG[StemSet::drums].store (1.0f); run (0.3); auto o3 = run (1.0);
        EXPECT (rms (o1, sr, 0.3, 1.0) > 0.15 && rms (o2, sr, 0.0, 1.0) < 0.003 && rms (o3, sr, 0.0, 1.0) > 0.15, "DJ deck stems: drums out and back in (%.3f / %.4f / %.3f)", rms (o1, sr, 0.3, 1.0), rms (o2, sr, 0.0, 1.0), rms (o3, sr, 0.0, 1.0));
        allocCount = 0; trackAllocs = true; dj.ctl[0].stemG[StemSet::drums].store (0.5f); run (0.0); juce::AudioBuffer<float> sb (2, 256);
        for (int i = 0; i < 50; ++i) { sb.clear(); dj.process (sb.getWritePointer (0), sb.getWritePointer (1), 256, m, {}); }
        trackAllocs = false;
        EXPECT (allocCount.load() == 0, "DJ deck stems don't allocate on the audio thread (%d)", allocCount.load());
    }
    // ---- send to DAW: the beat as heard, exact length, written as a WAV
    {
        const double sr = 48000.0;
        auto beat = makeBeat (clickTrack (44100.0, 100.0, 30.0, 0.5), 44100.0, false); beat->a.bpm = 100.0; beat->a.downbeatSec = 0.5;
        CrateCore::Params p;
        auto out = renderBeat (*beat, p, 120.0, 4.0, 8, sr);
        EXPECT (out.getNumSamples() == (int) std::llround (8 * 4 * 0.5 * sr), "send to DAW: 8 bars at 120 = 16 s (%d samples)", out.getNumSamples());
        int first = -1; for (int i = 0; i < out.getNumSamples(); ++i) if (std::abs (out.getSample (0, i)) > 0.1f) { first = i; break; }
        EXPECT (first >= 0 && first / sr < 0.01, "the beat's first downbeat is at bar 1 (%.4f s)", first / sr);
        const auto f = juce::File::getSpecialLocation (juce::File::tempDirectory).getChildFile ("crate_send_test.wav");
        EXPECT (writeWav (f, out, sr, 24), "WAV written");
        juce::AudioFormatManager fm; fm.registerBasicFormats(); std::unique_ptr<juce::AudioFormatReader> rd (fm.createReaderFor (f));
        EXPECT (rd != nullptr && rd->lengthInSamples == out.getNumSamples() && rd->sampleRate == sr && rd->bitsPerSample == 24, "WAV reads back (length, rate, 24-bit)");
        rd.reset(); f.deleteFile();
    }
    // ---- QR code for the phone link
    {
        const std::vector<std::uint8_t> d { 32, 91, 11, 120, 209, 114, 220, 77, 67, 64, 236, 17, 236, 17, 236, 17 };
        const std::vector<std::uint8_t> want { 196, 35, 39, 119, 235, 215, 231, 226, 93, 23 };
        EXPECT (QrCode::rsRemainder (d, QrCode::rsDivisor (10)) == want, "QR Reed-Solomon matches the published 1-M example");
        EXPECT (QrCode::numDataCodewords (1) == 16 && QrCode::numDataCodewords (5) == 86 && QrCode::numDataCodewords (10) == 216, "QR capacities (level M)");
        QrCode qr; const juce::String url ("http://192.168.1.20:47812/p/0123456789abcdef0123456789abcdef/");
        EXPECT (qr.encode (url) && qr.getVersion() == 4 && qr.getSize() == 33, "QR for the link: version %d, %d modules", qr.getVersion(), qr.getSize());
        EXPECT (qr.dark (0, 0) && ! qr.dark (1, 1) && qr.dark (3, 3) && qr.dark (6, 6) && ! qr.dark (7, 7) && qr.dark (32, 0) && qr.dark (0, 32) && qr.dark (8, 25), "QR finder patterns and dark module");
        EXPECT (! QrCode().encode (juce::String::repeatedString ("x", 300)), "too long for a phone code: refused");
        // pictures for the decoder check (tests/qr_decode_check.py reads them with OpenCV): versions 1-10, one per length
        auto writePgm = [] (const QrCode& q, const juce::String& name)
        {
            const int scale = 8, quiet = 4, w = (q.getSize() + 2 * quiet) * scale;
            juce::MemoryOutputStream pgm; pgm << "P5\n" << w << " " << w << "\n255\n";
            for (int y = 0; y < w; ++y) for (int x = 0; x < w; ++x) pgm.writeByte (q.dark (x / scale - quiet, y / scale - quiet) ? (char) 0 : (char) 255);
            juce::File::getSpecialLocation (juce::File::tempDirectory).getChildFile (name).replaceWithData (pgm.getData(), pgm.getDataSize());
        };
        writePgm (qr, "crate_qr_test.pgm");
        int vSeen = 0;
        for (int len : { 10, 20, 30, 50, 70, 100, 120, 150, 180, 213 })
        {
            QrCode q; juce::String t; for (int i = 0; i < len; ++i) t << juce::String::charToString ((juce::juce_wchar) ('a' + (i * 7) % 26));
            if (q.encode (t)) { vSeen |= 1 << q.getVersion(); writePgm (q, "crate_qr_v" + juce::String (q.getVersion()) + ".pgm"); }
        }
        EXPECT ((vSeen & 0x7FE) == 0x7FE, "QR versions 1-10 all made (mask %x)", vSeen);
    }
    // ---- the phone preview route on the remote server (token in the link, Range for phone players)
    {
        auto wav = std::make_shared<juce::MemoryBlock> (1000); for (int i = 0; i < 1000; ++i) static_cast<char*> (wav->getData())[i] = (char) ('A' + i % 26);
        SolutionDSP::RemoteServer::Host h;
        h.getPage = [] { return juce::String ("x"); };
        h.previewInfo = [] { auto* o = new juce::DynamicObject(); o->setProperty ("name", "Test Beat"); o->setProperty ("serial", 3); o->setProperty ("ready", true); return juce::var (o); };
        h.previewAudio = [wav] (juce::MemoryBlock& mb) { mb = *wav; return true; };
        SolutionDSP::RemoteServer srv (h);
        EXPECT (srv.start (47790, 50, "127.0.0.1"), "preview server starts");
        const int port = srv.getPort();
        const auto tok = SolutionDSP::RemoteServer::makeToken();
        EXPECT (http (port, "GET", "/p/" + tok + "/").status == 404, "preview link off = 404");
        srv.setPreviewToken (tok);
        EXPECT (srv.getPreviewUrl().endsWith ("/p/" + tok + "/") && tok.length() == 32, "preview URL carries the token");
        const auto page = http (port, "GET", "/p/" + tok + "/");
        EXPECT (page.status == 200 && page.body.contains ("BEAT PREVIEW"), "preview page served");
        EXPECT (http (port, "GET", "/p/" + tok).status == 302, "link without the slash redirects");
        const auto info = http (port, "GET", "/p/" + tok + "/info");
        EXPECT (info.status == 200 && juce::JSON::parse (info.body).getProperty ("name", {}).toString() == "Test Beat", "preview info");
        const auto au = http (port, "GET", "/p/" + tok + "/beat.wav");
        EXPECT (au.status == 200 && au.body.length() == 1000, "preview audio (%d, %d bytes)", au.status, au.body.length());
        {
            juce::StreamingSocket s; s.connect ("127.0.0.1", port, 2000);
            juce::String req; req << "GET /p/" << tok << "/beat.wav HTTP/1.1\r\nHost: x\r\nRange: bytes=10-19\r\n\r\n"; s.write (req.toRawUTF8(), (int) req.getNumBytesAsUTF8());
            juce::MemoryBlock got; char buf[4096]; while (s.waitUntilReady (true, 3000) > 0) { const int n = s.read (buf, sizeof (buf), false); if (n <= 0) break; got.append (buf, (size_t) n); }
            const auto text = got.toString();
            EXPECT (text.startsWith ("HTTP/1.1 206") && text.contains ("Content-Range: bytes 10-19/1000") && text.fromFirstOccurrenceOf ("\r\n\r\n", false, false).length() == 10, "Range request answered with 206 + 10 bytes");
        }
        EXPECT (http (port, "GET", "/p/0123456789abcdef0123456789abcdef/beat.wav").status == 404, "wrong token = 404");
        EXPECT (http (port, "GET", "/api/state").status == 401, "the preview token doesn't open the remote");
        srv.setPreviewToken ({});
        EXPECT (http (port, "GET", "/p/" + tok + "/info").status == 404, "link off again = 404");
        srv.stop();
    }
}

// The live tools through the plug-in: loops on its own clock, count-in, beat swap from a song, flip, send to DAW, tag marks, phone link.
static void testCrateLivePlugin()
{
    std::printf ("The Crate live tools in the plug-in...\n");
    const double sr = 48000.0; const int bs = 512;
    SolutionAudioProcessor proc ("TheCrate"); proc.prepareToPlay (sr, bs);
    juce::AudioBuffer<float> buf (2, bs); juce::MidiBuffer midi;
    auto run = [&] (double secs, float* peak = nullptr) { for (int i = 0; i < (int) (secs * sr / bs); ++i) { buf.clear(); proc.processBlock (buf, midi); if (peak) *peak = std::max (*peak, buf.getMagnitude (0, 0, bs)); } };
    auto st = [&] { return proc.crateStatus(); };
    EXPECT (! proc.crateLoopSet (1, {}).startsWith ("OK:"), "hook check without a learned song explains why");
    {   // practice: count-in clicks straight away (no beat needed), then the loop counts takes
        juce::DynamicObject::Ptr a = new juce::DynamicObject(); a->setProperty ("bars", 1); a->setProperty ("startBar", 3); a->setProperty ("countIn", 1);
        EXPECT (proc.crateLoopSet (3, juce::var (a.get())).startsWith ("OK:"), "practice starts");
        float pk = 0; run (0.1, &pk);
        EXPECT (pk > 0.1f, "count-in click heard (%.3f)", pk);
        EXPECT ((int) st()["loopMode"] == 3 && std::abs ((double) st()["loopStartBar"] - 3.0) < 0.01 && (bool) st()["loopCounting"], "practice status: bar 3, counting in");
        run (6.0);
        EXPECT ((int) st()["loopTakes"] >= 2, "takes counted (%d)", (int) st()["loopTakes"]);
        juce::DynamicObject::Ptr k = new juce::DynamicObject(); k->setProperty ("keep", true); k->setProperty ("speed", 0.75);
        proc.crateLoopSet (3, juce::var (k.get()));
        EXPECT ((int) st()["loopTakes"] >= 2 && std::abs ((double) st()["loopSpeed"] - 0.75) < 1e-6, "slowing down keeps the take count");
        EXPECT (proc.crateLoopSet (0, {}).contains ("take"), "practice over reports the takes");
        juce::DynamicObject::Ptr l = new juce::DynamicObject(); l->setProperty ("bars", 4); l->setProperty ("startBar", 5);
        EXPECT (proc.crateLoopSet (2, juce::var (l.get())).startsWith ("OK:") && (int) st()["loopMode"] == 2 && std::abs ((double) st()["loopBars"] - 4.0) < 0.01, "A/B lock on bars 5-8");
        proc.crateLoopSet (0, {});
    }
    // files for the plug-in: a beat and a full song (stereo: drums in the middle + a sung tone in the middle, a wide pad)
    const auto dir = juce::File::getSpecialLocation (juce::File::tempDirectory).getChildFile ("crate_live_test"); dir.deleteRecursively(); dir.createDirectory();
    const double fs = 44100.0;
    {
        auto b = CrateTest::clickTrack (fs, 120.0, 20.0, 0.0);
        CrateTest::makeBeat (b, fs, false);
        SolutionDSP::Crate::writeWav (dir.getChildFile ("test beat.wav"), b, fs, 16);
        auto song = CrateTest::clickTrack (fs, 100.0, 16.0, 0.3);
        std::mt19937 rng (5); std::uniform_real_distribution<float> u (-1.0f, 1.0f);
        for (int i = 0; i < song.getNumSamples(); ++i)
        {
            const double t = i / fs; const float v = (float) (0.25 * (0.6 + 0.4 * std::sin (t * 4.0)) * std::sin (juce::MathConstants<double>::twoPi * 330.0 * t));
            song.addSample (0, i, v + 0.03f * u (rng)); song.addSample (1, i, v + 0.03f * u (rng));
        }
        SolutionDSP::Crate::writeWav (dir.getChildFile ("test song.wav"), song, fs, 16);
    }
    {   // beat swap from a full song: its vocal becomes the loaded vocal, fitted to the session tempo
        juce::String res; bool done = false;
        EXPECT (proc.crateSwapFromSong (dir.getChildFile ("test song.wav"), [&] (juce::String r) { res = r; done = true; }).isEmpty(), "swap from song starts");
        EXPECT (pumpUntil ([&] { return done; }, 120000.0), "swap from song finished");
        const auto s = st();
        SolutionDSP::Crate::Entry e; proc.crateLibrary()->find (dir.getChildFile ("test song.wav").getFullPathName(), e);
        const double eff = e.a.bpm * SolutionDSP::Crate::CrateCore::tempoFold (e.a.bpm, 120.0, 0);
        EXPECT (res.startsWith ("OK:") && s["takeName"].toString().contains ("vocal") && (bool) s["takeOn"], "the song's vocal plays as the loaded vocal (%s)", res.toRawUTF8());
        EXPECT (std::abs ((double) s["takeSec"] - 16.0 * eff / 120.0) < 0.15, "vocal fitted to the session tempo: %.2f s (song %.1f BPM -> 120)", (double) s["takeSec"], eff);
        EXPECT ((int) proc.apvts.getRawParameterValue ("crate_key_mode")->load() == 1, "key match turned on (the beat moves to the song's key)");
        proc.crateTakeUnload();
        juce::File (SolutionAudioProcessor::crateSentFolder()).getSiblingFile ("Crate Vocals From Songs").getChildFile ("test song - vocal (120 BPM).wav").deleteFile();
    }
    {   // play the beat, then flip it, send it to the DAW, mark its tag by hand, and share it to a phone
        juce::String err = "?";
        proc.cratePlay (dir.getChildFile ("test beat.wav").getFullPathName(), true, [&] (juce::String e) { err = e; });
        EXPECT (pumpUntil ([&] { return err != "?"; }, 30000.0) && err.isEmpty(), "beat loads (%s)", err.toRawUTF8());
        run (0.2);
        juce::File flipped; juce::String ferr = "?";
        EXPECT (proc.crateFlip (0, [&] (juce::String e, juce::File f) { ferr = e; flipped = f; }).isEmpty(), "flip starts");
        EXPECT (pumpUntil ([&] { return ferr != "?"; }, 60000.0) && ferr.isEmpty() && flipped.existsAsFile(), "flip written (%s)", ferr.toRawUTF8());
        SolutionDSP::Crate::Entry fe;
        EXPECT (proc.crateLibrary()->find (flipped.getFullPathName(), fe) && fe.tags.contains ("flip") && fe.notes.contains ("Flip of test beat") && fe.analysed, "flip is in the crate, tagged, analysed");
        bool inList = false; for (auto& x : proc.crateLibrary()->entries()) if (x.path == flipped.getFullPathName()) inList = true;
        EXPECT (inList, "flip shows in the beat list");
        const auto flippedPathForBattle = dir.getChildFile ("test song.wav").getFullPathName();
        proc.crateLibrary()->removeFolder (flipped.getParentDirectory().getFullPathName()); flipped.deleteFile();

        juce::File sent; juce::String serr = "?";
        EXPECT (proc.crateSendToDaw ([&] (juce::String e, juce::File f) { serr = e; sent = f; }).isEmpty(), "send to DAW starts");
        EXPECT (pumpUntil ([&] { return serr != "?"; }, 60000.0) && serr.isEmpty() && sent.existsAsFile() && proc.crateLastSent() == sent, "send to DAW wrote %s", sent.getFileName().toRawUTF8());
        {
            juce::AudioFormatManager fm; fm.registerBasicFormats(); std::unique_ptr<juce::AudioFormatReader> rd (fm.createReaderFor (sent));
            EXPECT (rd != nullptr && rd->sampleRate == sr && rd->lengthInSamples >= (juce::int64) (16.0 * sr) - 2 && sent.getFileName().contains ("120 BPM"), "sent file: session rate, at least 8 bars, named with the tempo");
        }
        sent.deleteFile();

        {   // video tools: the clip's sound comes back with its analysis (cuts every bar on the grid, hits, level per frame);
            // a battle clip renders another beat from its file; a sync pitch pack writes the sheet, cue points and edits
            juce::String cerr = "?", cname; juce::var an;
            SolutionAudioProcessor::ClipOpts co; co.cutBeats = 4.0;
            EXPECT (proc.crateRenderClip (0.5, 8.0, false, 0.0f, 0.0, [&] (juce::String e, juce::String n, juce::var a) { cerr = e; cname = n; an = a; }, co).isEmpty(), "clip with analysis starts");
            EXPECT (pumpUntil ([&] { return cerr != "?"; }, 60000.0) && cerr.isEmpty() && cname.isNotEmpty(), "clip rendered (%s)", cerr.toRawUTF8());
            const auto* cuts = an["cuts"].getArray(); const auto* env = an["env"].getArray(); const auto* hits = an["hits"].getArray();
            std::printf ("  clip analysis: %d cuts, %d hit points, %d frames, first beat %.2f s\n", cuts ? cuts->size() : -1, hits ? hits->size() : -1, env ? env->size() : -1, (double) an["firstBeat"]);
            EXPECT (cuts != nullptr && cuts->size() >= 4 && std::abs ((double) (*cuts)[1] - 0.25) < 1e-6 && std::abs ((double) (*cuts)[2] - 2.25) < 1e-6, "cuts every bar from the first beat (clip starts half a beat in)");
            EXPECT (env != nullptr && env->size() == 240 && hits != nullptr && hits->size() >= 4, "level per frame (30 fps) and hit points come with the sound");
            cerr = "?";
            SolutionAudioProcessor::ClipOpts bo; bo.beatPath = flippedPathForBattle;
            EXPECT (proc.crateRenderClip (0.0, 4.0, false, 0.0f, 0.0, [&] (juce::String e, juce::String n, juce::var) { cerr = e; cname = n; }, bo).isEmpty(), "battle clip (another beat) starts");
            EXPECT (pumpUntil ([&] { return cerr != "?"; }, 60000.0) && cerr.isEmpty(), "the other beat rendered from its file (%s)", cerr.toRawUTF8());
            juce::File pack; juce::String perr = "?";
            EXPECT (proc.crateExportPack ([&] (juce::String e, juce::File f) { perr = e; pack = f; }, true).isEmpty(), "sync pitch pack starts");
            EXPECT (pumpUntil ([&] { return perr != "?"; }, 120000.0) && pack.isDirectory(), "sync pitch pack made (%s)", perr.toRawUTF8());
            const auto sheet = pack.getChildFile ("Sync sheet.txt").loadFileAsString();
            EXPECT (sheet.contains ("Tempo:        120.0 BPM") && sheet.contains ("Hit points") && pack.getChildFile ("Cue points.csv").loadFileAsString().startsWith ("type,time,seconds")
                    && pack.getChildFile ("Stem - Drums.wav").existsAsFile(), "sync sheet (tempo, hits), cue points and stems are in the pack");
            pack.deleteRecursively();
        }

        juce::DynamicObject::Ptr m = new juce::DynamicObject(); m->setProperty ("sec", 1.0); m->setProperty ("len", 1.0);
        EXPECT (proc.crateTagMute ("mark", juce::var (m.get())).startsWith ("OK:") && (int) st()["tagRegions"] == 1 && (bool) st()["tagMute"], "tag marked by hand (tag mute on)");
        SolutionDSP::Crate::Entry te; proc.crateLibrary()->find (dir.getChildFile ("test beat.wav").getFullPathName(), te);
        EXPECT (te.tagMute == "1.00-2.00", "tag spot saved in the library (%s)", te.tagMute.toRawUTF8());
        juce::DynamicObject::Ptr u = new juce::DynamicObject(); u->setProperty ("sec", 1.5);
        EXPECT (proc.crateTagMute ("unmark", juce::var (u.get())).startsWith ("OK:") && (int) st()["tagRegions"] == 0, "tag unmarked");
        proc.crateTagMute ("off", {});

        EXPECT (proc.cratePhoneLink (true).startsWith ("OK:"), "phone link on");
        const auto ph = proc.cratePhoneState();
        const auto url = ph["url"].toString();
        EXPECT (url.contains ("/p/") && ph["qr"].isArray() && ph["qr"].size() >= 21, "phone link has a URL and a QR code");
        EXPECT (pumpUntil ([&] { return (bool) proc.cratePhoneState()["ready"]; }, 60000.0), "phone preview rendered");
        const int port = url.fromFirstOccurrenceOf ("://", false, false).fromFirstOccurrenceOf (":", false, false).getIntValue();
        const auto path = "/" + url.fromFirstOccurrenceOf ("://", false, false).fromFirstOccurrenceOf ("/", false, false);
        const auto au = http (port, "GET", path + "beat.wav");
        EXPECT (au.status == 200 && au.body.startsWith ("RIFF"), "phone gets the beat as a WAV (%d)", au.status);
        const auto info = juce::JSON::parse (http (port, "GET", path + "info").body);
        EXPECT (info["name"].toString() == "test beat" && (bool) info["ready"], "phone sees the beat's name");
        EXPECT (proc.cratePhoneLink (false).startsWith ("OK:") && http (port, "GET", path + "info").status != 200, "phone link off: the link is dead");
    }
    dir.deleteRecursively();
}

static void testCrateDj()
{
    using namespace CrateTest;
    std::printf ("The Crate DJ mode...\n");
    const double sr = 48000.0;
    auto runDj = [&] (DjEngine& dj, double seconds, const DjEngine::Mix& m, std::function<void (double)> at = {}) {
        juce::AudioBuffer<float> out (2, (int) (sr * seconds)); out.clear();
        for (int pos = 0; pos < out.getNumSamples(); pos += 256) { if (at) at (pos / sr); dj.process (out.getWritePointer (0) + pos, out.getWritePointer (1) + pos, std::min (256, out.getNumSamples() - pos), m, {}); }
        return out; };
    auto hits = [&] (const juce::AudioBuffer<float>& o, double from) {           // loudest point of each click (>= 0.25 s apart)
        std::vector<double> h; const float* x = o.getReadPointer (0); const int fr = 48; double mx = 0;
        for (int i = 0; i < o.getNumSamples(); ++i) mx = std::max (mx, (double) std::abs (x[i]));
        for (int f = (int) (from * sr) / fr; (f + 1) * fr < o.getNumSamples(); ++f)
        { double e = 0; for (int j = 0; j < fr; ++j) e = std::max (e, (double) std::abs (x[f * fr + j])); if (e > mx * 0.5 && (h.empty() || f * fr / sr - h.back() > 0.25)) h.push_back (f * fr / sr); }
        return h; };
    auto a = makeBeat (clickTrack (44100.0, 100.0, 30.0, 0.25, 0.0, false), 44100.0);
    auto b = makeBeat (clickTrack (44100.0, 90.0, 30.0, 0.4, 0.0, false), 44100.0);
    {   // pitch +10%: 100 BPM plays at 110
        DjEngine dj; dj.prepare (sr, 256); dj.ctl[0].beat.store (a.get()); dj.ctl[0].loadSerial.fetch_add (1); dj.ctl[0].playing.store (true);
        DjEngine::Mix m; m.xfade = 0.0f; m.vol[0] = 1.0f; m.pitch[0] = 0.10f;
        auto o = runDj (dj, 8.0, m); auto h = hits (o, 1.0);
        double gap = h.size() > 4 ? (h.back() - h.front()) / (h.size() - 1) : 0;
        EXPECT (std::abs (gap - 60.0 / 110.0) < 0.004, "DJ deck pitch +10%%: beat every %.1f ms (want %.1f)", gap * 1000, 60000.0 / 110.0);
        EXPECT (std::abs (dj.ctl[0].tempo.load() - 110.0) < 0.2, "DJ deck reports 110 BPM (%.2f)", dj.ctl[0].tempo.load());
    }
    {   // sync: deck B (90 BPM) locks to deck A (100 BPM, master) - tempo and phase
        DjEngine dj; dj.prepare (sr, 256);
        for (int k = 0; k < 2; ++k) { dj.ctl[(size_t) k].beat.store ((k ? b : a).get()); dj.ctl[(size_t) k].loadSerial.fetch_add (1); dj.ctl[(size_t) k].playing.store (true); }
        dj.master.store (0); dj.ctl[1].sync.store (true);
        DjEngine::Mix m; m.xfade = 1.0f; m.vol[1] = 1.0f;                     // listen to B only
        auto o = runDj (dj, 10.0, m); auto h = hits (o, 3.0);
        double gap = h.size() > 4 ? (h.back() - h.front()) / (h.size() - 1) : 0;
        // where is A's grid? A started at its downbeat at t=0 -> beats at 0.6 s multiples
        double worst = 0; for (double t : h) { double d = std::fmod (t + 60.0, 0.6); d = std::min (d, 0.6 - d); worst = std::max (worst, d); }
        EXPECT (std::abs (gap - 0.6) < 0.004 && worst < 0.015, "DJ sync: deck B at %.1f ms per beat, worst %.1f ms off deck A's beat", gap * 1000, worst * 1000);
    }
    {   // loop 1 beat, crossfader, EQ kill, scratch
        DjEngine dj; dj.prepare (sr, 256); dj.ctl[0].beat.store (a.get()); dj.ctl[0].loadSerial.fetch_add (1); dj.ctl[0].playing.store (true);
        DjEngine::Mix m; m.xfade = 0.0f; m.vol[0] = 1.0f;
        runDj (dj, 2.0, m);
        dj.ctl[0].loopBeats.store (1.0); dj.ctl[0].loopSerial.fetch_add (1);
        runDj (dj, 1.0, m);
        const double p0 = dj.ctl[0].pos.load(); runDj (dj, 3.0, m); const double p1 = dj.ctl[0].pos.load();
        EXPECT (dj.ctl[0].looping.load() && std::abs (p1 - p0) < 0.6 + 1e-3, "DJ loop holds the playhead inside one beat (%.3f -> %.3f s)", p0, p1);
        DjEngine::Mix mx = m; mx.xfade = 1.0f;                                  // crossfader all the way to B (empty): silence
        auto o = runDj (dj, 1.0, mx); EXPECT (o.getMagnitude (0, 0, o.getNumSamples()) < 1e-4f, "DJ crossfader cuts deck A at the B side");
        dj.ctl[0].loopBeats.store (0.0); dj.ctl[0].loopSerial.fetch_add (1); runDj (dj, 0.1, m);   // loop off
        allocCount = 0; trackAllocs = true; dj.ctl[0].scratching.store (true);
        juce::AudioBuffer<float> sb (2, 256);
        for (int i = 0; i < 100; ++i) { sb.clear(); dj.ctl[0].scratchPos.store (3.0 + 0.2 * std::sin (i * 0.3)); dj.process (sb.getWritePointer (0), sb.getWritePointer (1), 256, m, {}); }
        trackAllocs = false; dj.ctl[0].scratching.store (false);
        EXPECT (allocCount.load() == 0, "DJ engine allocated %d times on the audio thread", allocCount.load());
        EXPECT (std::abs (dj.ctl[0].pos.load() - (3.0 + 0.2 * std::sin (99 * 0.3))) < 0.02, "DJ scratch: the playhead follows the platter");
    }
    {   // EQ low kill removes a 60 Hz tone
        juce::AudioBuffer<float> t (2, (int) (sr * 10)); for (int i = 0; i < t.getNumSamples(); ++i) { const float v = 0.5f * (float) std::sin (2 * juce::MathConstants<double>::pi * 60.0 * i / sr); t.setSample (0, i, v); t.setSample (1, i, v); }
        auto lowBeat = makeBeat (t, sr, false); lowBeat->a.bpm = 120.0;
        DjEngine dj; dj.prepare (sr, 256); dj.ctl[0].beat.store (lowBeat.get()); dj.ctl[0].loadSerial.fetch_add (1); dj.ctl[0].playing.store (true);
        DjEngine::Mix m; m.xfade = 0.0f; m.vol[0] = 1.0f; m.eq[0][0] = -26.0f;
        auto o = runDj (dj, 3.0, m);
        EXPECT (o.getRMSLevel (0, (int) sr, (int) sr) < 0.02f, "DJ low kill: 60 Hz down to %.3f", o.getRMSLevel (0, (int) sr, (int) sr));
    }
    {   // sampler pad waits for the next beat (quantise)
        juce::AudioBuffer<float> one (1, 4800); one.clear(); for (int i = 0; i < 480; ++i) one.setSample (0, i, 0.8f);
        auto pad = makeBeat (one, sr, false);
        DjEngine dj; dj.prepare (sr, 256); dj.pads[0].store (pad.get());
        DjEngine::Mix m; bool fired = false;
        auto o = runDj (dj, 2.0, m, [&] (double t) { if (! fired && t >= 0.13) { dj.padFire[0].store (true); fired = true; } });   // own clock: 120 BPM, beats at 0.5 s
        int first = -1; for (int i = 0; i < o.getNumSamples(); ++i) if (std::abs (o.getSample (0, i)) > 0.1f) { first = i; break; }
        EXPECT (std::abs (first / sr - 0.5) < 0.01, "DJ sampler pad lands on the beat (%.3f s)", first / sr);
    }
    {   // DJ library import: rekordbox XML + Serato crate
        auto dir = juce::File::getSpecialLocation (juce::File::tempDirectory).getChildFile ("crate_dj_" + juce::String (juce::Random::getSystemRandom().nextInt()));
        dir.getChildFile ("music").createDirectory();
        auto track = dir.getChildFile ("music").getChildFile ("My Beat.wav");
        { juce::WavAudioFormat wav; std::unique_ptr<juce::OutputStream> os (track.createOutputStream()); std::unique_ptr<juce::AudioFormatWriter> w (wav.createWriterFor (os.get(), 44100.0, 2, 16, {}, 0)); os.release(); auto cb = clickTrack (44100.0, 95.0, 6.0, 0.2); w->writeFromAudioSampleBuffer (cb, 0, cb.getNumSamples()); }
        const auto url = juce::URL (track).toString (false).replace (" ", "%20");
        dir.getChildFile ("rb.xml").replaceWithText ("<?xml version=\"1.0\"?><DJ_PLAYLISTS><COLLECTION><TRACK Name=\"My Beat\" Location=\"" + url.replace ("file:///", "file://localhost/") + "\"/></COLLECTION></DJ_PLAYLISTS>");
        Library lib (dir.getChildFile ("index.json"));
        EXPECT (lib.importDjLibrary (dir.getChildFile ("rb.xml")) == 1 && lib.getFolders().contains (dir.getChildFile ("music").getFullPathName()), "rekordbox XML import");
        juce::MemoryOutputStream crate; crate.write ("vrsn", 4);
        auto rel = track.getFullPathName();
       #if JUCE_WINDOWS
        rel = rel.substring (3).replaceCharacter ('\\', '/');
       #else
        rel = rel.substring (1);
       #endif
        crate.write ("otrk", 4); const juce::uint32 innerLen = (juce::uint32) (8 + rel.length() * 2); for (int sft = 24; sft >= 0; sft -= 8) crate.writeByte ((char) ((innerLen >> sft) & 0xff));
        crate.write ("ptrk", 4); const juce::uint32 len = (juce::uint32) (rel.length() * 2); for (int sft = 24; sft >= 0; sft -= 8) crate.writeByte ((char) ((len >> sft) & 0xff));
        for (auto ch : rel) { crate.writeByte ((char) ((ch >> 8) & 0xff)); crate.writeByte ((char) (ch & 0xff)); }
        dir.getChildFile ("beats.crate").replaceWithData (crate.getData(), crate.getDataSize());
        EXPECT (lib.importDjLibrary (dir.getChildFile ("beats.crate")) == 1, "Serato crate import");
        dir.deleteRecursively();
    }
}


// ---- The Crate session tools (4 Dec 2026, part 2)
static juce::MemoryBlock rawGet (int port, const juce::String& path, juce::String& headers)
{
    juce::StreamingSocket s; juce::MemoryBlock body; if (! s.connect ("127.0.0.1", port, 2000)) return body;
    juce::String req; req << "GET " << path << " HTTP/1.1\r\nHost: x\r\n\r\n"; s.write (req.toRawUTF8(), (int) req.getNumBytesAsUTF8());
    juce::MemoryBlock got; char buf[4096]; while (s.waitUntilReady (true, 3000) > 0) { const int n = s.read (buf, sizeof (buf), false); if (n <= 0) break; got.append (buf, (size_t) n); }
    const auto* d = static_cast<const char*> (got.getData()); size_t he = 0;
    for (size_t i = 0; i + 3 < got.getSize(); ++i) if (d[i] == '\r' && d[i + 1] == '\n' && d[i + 2] == '\r' && d[i + 3] == '\n') { he = i; break; }
    headers = juce::String::fromUTF8 (d, (int) he); body.append (d + he + 4, got.getSize() - he - 4);
    return body;
}
static void writeTestWav (const juce::File& f, const juce::AudioBuffer<float>& b, double sr) { SolutionDSP::Crate::writeWav (f, b, sr, 16); }

static void testCrateSession()
{
    using namespace CrateTest;
    std::printf ("The Crate session tools (automix, controller, import, hum search, rescue, battle, cue mix, lyrics)...\n");
    const double sr = 48000.0;
    const auto tmp = juce::File::getSpecialLocation (juce::File::tempDirectory).getChildFile ("crate_session_" + juce::String (juce::Random::getSystemRandom().nextInt (1000000)));
    tmp.createDirectory();

    // ---------------------------------------------------------------- 1. DJ automix
    {
        auto a = makeBeat (clickTrack (44100.0, 100.0, 30.0, 0.25, 0.0, true), 44100.0);
        auto b = makeBeat (clickTrack (44100.0, 90.0, 30.0, 0.4, 0.0, true), 44100.0);
        EXPECT (std::abs (a->a.bpm - 100.0) < 0.6 && std::abs (b->a.bpm - 90.0) < 0.6, "automix test beats analysed (%.2f / %.2f)", a->a.bpm, b->a.bpm);
        DjEngine dj; dj.prepare (sr, 256);
        dj.ctl[0].beat.store (a.get()); dj.ctl[0].loadSerial.fetch_add (1);
        dj.ctl[1].beat.store (b.get()); dj.ctl[1].loadSerial.fetch_add (1);
        dj.automix.bars.store (2); dj.automix.playBars.store (8); dj.automix.on.store (true);
        DjEngine::Mix m; m.vol[0] = m.vol[1] = 1.0f;
        juce::AudioBuffer<float> blk (2, 256);
        double worstAlign = 0, startedAt = -1, maxProg = -1; int alignN = 0; bool aStillOn = false, allocFree = true;
        for (int i = 0; i < (int) (27.0 * sr / 256); ++i)
        {
            blk.clear();
            const bool track = i % 50 == 0 && dj.automix.progress.load() >= 0.0f;
            if (track) { allocCount = 0; trackAllocs = true; }
            dj.process (blk.getWritePointer (0), blk.getWritePointer (1), 256, m, {});
            if (track) { trackAllocs = false; if (allocCount.load() != 0) allocFree = false; }
            const float pr = dj.automix.progress.load();
            if (pr >= 0.0f && startedAt < 0) startedAt = i * 256 / sr;
            maxProg = std::max (maxProg, (double) pr);
            if (pr > 0.05f && pr < 0.95f)
            {   // the incoming track's bar 1 sits on bar 9 of the outgoing one, beat for beat
                const double bA = DjEngine::beatsAt (*a, dj.ctl[0].pos.load()), bB = DjEngine::beatsAt (*b, dj.ctl[1].pos.load());
                worstAlign = std::max (worstAlign, std::abs ((bA - 32.0) - bB)); ++alignN;
                aStillOn = aStillOn || dj.ctl[0].playing.load();
            }
        }
        EXPECT (startedAt > 0 && std::abs (startedAt - 32 * 0.6) < 0.05, "automix brings the next track in on the 4-bar phrase (bar 9, at %.2f s)", startedAt);
        EXPECT (alignN > 20 && worstAlign < 0.06 && aStillOn, "automix: beatmatched and bar-aligned through the blend (worst %.3f beats, %d checks)", worstAlign, alignN);
        EXPECT (dj.automix.transitions.load() == 1 && ! dj.ctl[0].playing.load() && dj.ctl[1].playing.load() && dj.master.load() == 1, "automix hands over: deck A stopped, deck B on air as the master");
        EXPECT (dj.automix.xf.load() > 0.99f && dj.automix.needNext.load() && dj.automix.live.load() == 1, "automix: crossfader on B (%.2f), asks for the next track", dj.automix.xf.load());
        EXPECT (maxProg > 0.9 && allocFree, "automix blend ran to the end with no allocation on the audio thread");
        {   // during the blend: bass swapped half-way, high-pass on the way out
            DjEngine dj2; dj2.prepare (sr, 256);
            dj2.ctl[0].beat.store (a.get()); dj2.ctl[0].loadSerial.fetch_add (1); dj2.ctl[1].beat.store (b.get()); dj2.ctl[1].loadSerial.fetch_add (1);
            dj2.automix.bars.store (4); dj2.automix.playBars.store (8); dj2.automix.on.store (true);
            bool earlyOk = false, lateOk = false;
            for (int i = 0; i < (int) (30.0 * sr / 256); ++i)
            {
                blk.clear(); dj2.process (blk.getWritePointer (0), blk.getWritePointer (1), 256, m, {});
                const float pr = dj2.automix.progress.load();
                if (pr > 0.1f && pr < 0.4f) earlyOk = dj2.automix.lo[1].load() <= -25.0f && dj2.automix.lo[0].load() > -1.0f && dj2.automix.xf.load() > 0.0f && dj2.automix.xf.load() < 0.5f;
                if (pr > 0.7f && pr < 0.95f) lateOk = dj2.automix.lo[0].load() <= -25.0f && dj2.automix.lo[1].load() > -1.0f && dj2.automix.filt[0].load() > 0.1f;
            }
            EXPECT (earlyOk && lateOk, "automix EQ: incoming bass killed until the half-way bar, then the bass swaps and the outgoing track is high-passed");
            dj2.automix.on.store (false); blk.clear(); dj2.process (blk.getWritePointer (0), blk.getWritePointer (1), 256, m, {});
            EXPECT (dj2.automix.progress.load() < 0.0f && dj2.automix.live.load() == -1, "automix stops at once");
        }
    }

    // ---------------------------------------------------------------- 2. DJ controller mapping
    {
        using M = DjMidiMap;
        EXPECT (M::targetIndex ("a.play") == 0 && M::targetIndex ("b.play") == 19 && M::targetIndex ("xfade") == 38 && M::targetIndex ("pad1") == 41 && M::targetIndex ("automix") == 49, "controller target table layout");
        auto m = M::preset (0); const auto tb = m.build();
        EXPECT (M::lookup (tb, 1, 1, 0x10) == M::targetIndex ("a.play") && M::lookup (tb, 1, 2, 0x10) == M::targetIndex ("b.play") && M::lookup (tb, 0, 3, 0x08) == M::targetIndex ("xfade"), "standard layout: deck A ch 1, deck B ch 2, mixer ch 3");
        EXPECT (M::lookup (tb, 1, 4, 0x10) == -1, "unmapped channel does nothing");
        EXPECT (M::toNorm (64, 0.3f) == 0.3f && M::toNorm (0, 0.3f) == 0.0f && M::toNorm (127, 0.3f) == 1.0f && M::relSteps (1) == 1 && M::relSteps (127) == -1 && M::relSteps (64) == 0, "centre detent + relative jog values");
        for (int i = 0; i < M::presetNames().size(); ++i) { auto p = M::preset (i); bool brandFree = p.name.startsWith ("2-deck") || p.name.startsWith ("Mixer"); EXPECT (p.bindings.size() >= 20 && brandFree, "preset %d has %d generic bindings", i, (int) p.bindings.size()); }
        m.bind (0, 5, 20, "b.sync"); m.bind (0, 5, 20, "b.loop");
        int n20 = 0; for (auto& x : m.bindings) if (x.kind == 0 && x.num == 20 && x.ch == 5) ++n20;
        EXPECT (n20 == 1 && M::lookup (m.build(), 0, 5, 20) == M::targetIndex ("b.loop"), "learning the same knob again moves it (no double mapping)");
        const auto f = tmp.getChildFile ("my ctl.json"); m.name = "My ctl";
        M back; EXPECT (m.save (f) && M::load (f, back) && back.bindings.size() == m.bindings.size() && back.name == "My ctl", "controller mapping file round trip");

        SolutionAudioProcessor proc ("TheCrate"); proc.prepareToPlay (sr, 512);
        juce::AudioBuffer<float> buf (2, 512);
        auto send = [&] (juce::MidiMessage msg) { juce::MidiBuffer mb; mb.addEvent (msg, 0); buf.clear(); proc.processBlock (buf, mb); };
        juce::DynamicObject::Ptr mode = new juce::DynamicObject(); mode->setProperty ("cmd", "mode"); mode->setProperty ("on", true); proc.crateDjCommand (juce::var (mode.get()));
        juce::DynamicObject::Ptr pr = new juce::DynamicObject(); pr->setProperty ("what", "preset"); pr->setProperty ("index", 0);
        EXPECT (proc.crateDjMidi (juce::var (pr.get())).startsWith ("OK:"), "controller preset loads");
        auto playing = [&] (int k) { return (bool) proc.crateStatus()["dj"]["decks"][k]["playing"]; };
        send (juce::MidiMessage::noteOn (1, 0x10, (juce::uint8) 100));
        EXPECT (playing (0) && ! playing (1), "controller: deck A play button starts deck A");
        send (juce::MidiMessage::noteOff (1, 0x10)); send (juce::MidiMessage::noteOn (1, 0x10, (juce::uint8) 100));
        EXPECT (! playing (0), "controller: play again pauses");
        send (juce::MidiMessage::controllerEvent (3, 0x08, 127));
        EXPECT (realOf (proc, "dj_xfade") > 0.99f, "controller: crossfader CC moves dj_xfade (%.2f)", realOf (proc, "dj_xfade"));
        send (juce::MidiMessage::controllerEvent (3, 0x08, 64));
        EXPECT (std::abs (proc.apvts.getParameter ("dj_xfade")->getValue() - proc.apvts.getParameter ("dj_xfade")->getDefaultValue()) < 1e-4f, "controller: CC 64 = the control's centre");
        send (juce::MidiMessage::controllerEvent (1, 0x12, 0));
        EXPECT (realOf (proc, "dj_a_lo") <= proc.apvts.getParameter ("dj_a_lo")->getNormalisableRange().start + 0.01f, "controller: EQ low knob all the way down");
        juce::DynamicObject::Ptr ln = new juce::DynamicObject(); ln->setProperty ("what", "learn"); ln->setProperty ("target", "b.sync");
        EXPECT (proc.crateDjMidi (juce::var (ln.get())).startsWith ("OK:"), "MIDI learn arms");
        send (juce::MidiMessage::controllerEvent (7, 33, 127));
        EXPECT (pumpUntil ([&] { return proc.crateDjMidiState()["learning"].toString().isEmpty(); }, 3000.0), "MIDI learn picked up the control");
        bool learned = false; const auto ms1 = proc.crateDjMidiState(); if (auto* tg = ms1["targets"].getArray()) for (auto& t : *tg) if (t["id"].toString() == "b.sync" && t["bind"].toString() == "CC 33 ch 7") learned = true;
        EXPECT (learned, "MIDI learn: deck B sync = CC 33 ch 7");
        const bool before = (bool) proc.crateStatus()["dj"]["decks"][1]["sync"];
        send (juce::MidiMessage::controllerEvent (7, 33, 127));
        EXPECT ((bool) proc.crateStatus()["dj"]["decks"][1]["sync"] != before, "the learned control works");
        juce::MemoryBlock st; proc.getStateInformation (st);
        SolutionAudioProcessor p2 ("TheCrate"); p2.setStateInformation (st.getData(), (int) st.getSize());
        bool kept = false; const auto ms2 = p2.crateDjMidiState(); if (auto* tg = ms2["targets"].getArray()) for (auto& t : *tg) if (t["id"].toString() == "b.sync" && t["bind"].toString() == "CC 33 ch 7") kept = true;
        EXPECT (kept && (bool) p2.crateDjMidiState()["on"], "controller mapping is saved with the session");
        juce::DynamicObject::Ptr sv = new juce::DynamicObject(); sv->setProperty ("what", "save"); sv->setProperty ("path", tmp.getChildFile ("saved.json").getFullPathName()); sv->setProperty ("name", "Session ctl");
        EXPECT (proc.crateDjMidi (juce::var (sv.get())).startsWith ("OK:") && tmp.getChildFile ("saved.json").existsAsFile(), "mapping saved as a file");
        juce::DynamicObject::Ptr ld = new juce::DynamicObject(); ld->setProperty ("what", "load"); ld->setProperty ("path", tmp.getChildFile ("my ctl.json").getFullPathName());
        EXPECT (proc.crateDjMidi (juce::var (ld.get())).startsWith ("OK:") && proc.crateDjMidiState()["name"].toString() == "My ctl", "mapping loaded from a file");
    }

    // ---------------------------------------------------------------- 3. library import
    {
        const auto dir = tmp.getChildFile ("imp"); dir.getChildFile ("music").createDirectory(); dir.getChildFile ("tree").getChildFile ("Crate One").createDirectory();
        const auto A = dir.getChildFile ("music").getChildFile ("Track A.wav"), B = dir.getChildFile ("music").getChildFile ("Track B.wav"), C = dir.getChildFile ("tree").getChildFile ("Crate One").getChildFile ("Track C.wav");
        for (auto& f : { A, B, C }) writeTestWav (f, clickTrack (44100.0, 95.0, 4.0, 0.2), 44100.0);
        Library lib (dir.getChildFile ("index.json"));
        auto waitScan = [&] { juce::Thread::sleep (200); return pumpUntil ([&] { return ! lib.isScanning() && lib.pendingCount() == 0; }, 60000.0); };
        auto entry = [&] (const juce::File& f) { Entry e; lib.find (f.getFullPathName(), e); return e; };
        dir.getChildFile ("My List.m3u8").replaceWithText ("#EXTM3U\n#EXTINF:120,Track A\nmusic/Track A.wav\n#EXTINF:120,B\n" + B.getFullPathName() + "\nmusic/not here.wav\n");
        auto r = lib.importPlaylist (dir.getChildFile ("My List.m3u8"));
        EXPECT (r.found == 2 && r.missing == 1 && r.format == "M3U", "M3U8: 2 found (relative + absolute), 1 missing (%d / %d)", r.found, r.missing);
        EXPECT (waitScan() && entry (A).tags.contains ("pl-my-list") && entry (B).tags.contains ("pl-my-list"), "M3U8 playlist becomes a crate tag once the tracks are indexed (%s)", entry (A).tags.toRawUTF8());
        dir.getChildFile ("x.pls").replaceWithText ("[playlist]\nFile1=music/Track B.wav\nTitle1=B\nNumberOfEntries=1\n");
        r = lib.importPlaylist (dir.getChildFile ("x.pls"));
        EXPECT (r.found == 1 && entry (B).tags.contains ("pl-x"), "PLS import");
        dir.getChildFile ("list.csv").replaceWithText ("Title,Location,Rating,Cue 1,Hot Cue 2,Playlist\n\"A, the one\",\"music/Track A.wav\",4,1:02.5,70.25,Friday Set\n");
        r = lib.importPlaylist (dir.getChildFile ("list.csv"));
        EXPECT (r.found == 1 && r.rated == 1 && r.cued == 1 && entry (A).stars == 4 && std::abs (entry (A).cues[0] - 62.5f) < 0.01f && std::abs (entry (A).cues[1] - 70.25f) < 0.01f && entry (A).tags.contains ("pl-friday-set"),
                "CSV import: rating, two hot cues (m:ss and seconds), playlist column (stars %d, cue %.2f)", entry (A).stars, entry (A).cues[0]);
        const auto urlA = juce::URL (A).toString (false).replace (" ", "%20").replace ("file:///", "file://localhost/");
        dir.getChildFile ("coll.xml").replaceWithText ("<?xml version=\"1.0\"?><DJ_PLAYLISTS Version=\"1.0.0\"><COLLECTION Entries=\"1\"><TRACK TrackID=\"7\" Name=\"A\" Rating=\"153\" Location=\"" + urlA
            + "\"><POSITION_MARK Name=\"\" Type=\"0\" Start=\"12.500\" Num=\"0\"/><POSITION_MARK Type=\"0\" Start=\"30.000\" Num=\"-1\"/></TRACK></COLLECTION><PLAYLISTS><NODE Type=\"0\" Name=\"ROOT\"><NODE Name=\"Warm Up\" Type=\"1\" Entries=\"1\"><TRACK Key=\"7\"/></NODE></NODE></PLAYLISTS></DJ_PLAYLISTS>");
        r = lib.importPlaylist (dir.getChildFile ("coll.xml"));
        EXPECT (r.found == 1 && entry (A).stars == 3 && std::abs (entry (A).cues[0] - 12.5f) < 0.01f && entry (A).tags.contains ("pl-warm-up") && r.crates == 1, "DJ-app collection XML: rating 0-255, hot cue, playlist node (%d stars)", entry (A).stars);
        auto nmlDir = B.getParentDirectory().getFullPathName(); if (! nmlDir.endsWith ("/")) nmlDir << "/";
        const auto nd = nmlDir.replace ("/", "/:");
        dir.getChildFile ("coll.nml").replaceWithText ("<?xml version=\"1.0\"?><NML VERSION=\"19\"><COLLECTION ENTRIES=\"1\"><ENTRY TITLE=\"B\"><LOCATION DIR=\"" + nd + "\" FILE=\"Track B.wav\" VOLUME=\"\"/><INFO RANKING=\"255\"/><CUE_V2 NAME=\"x\" TYPE=\"0\" START=\"3000.0\" HOTCUE=\"1\"/></ENTRY></COLLECTION>"
            "<PLAYLISTS><NODE TYPE=\"FOLDER\" NAME=\"$ROOT\"><SUBNODES><NODE TYPE=\"PLAYLIST\" NAME=\"Peak Time\"><PLAYLIST ENTRIES=\"1\" TYPE=\"LIST\"><ENTRY><PRIMARYKEY TYPE=\"TRACK\" KEY=\"" + nd + "Track B.wav\"/></ENTRY></PLAYLIST></NODE></SUBNODES></NODE></PLAYLISTS></NML>");
        r = lib.importPlaylist (dir.getChildFile ("coll.nml"));
        EXPECT (r.found >= 1 && entry (B).stars == 5 && std::abs (entry (B).cues[1] - 3.0f) < 0.01f && entry (B).tags.contains ("pl-peak-time"), "NML import: ranking, CUE_V2 hot cue 2 (ms), playlist (%d stars, cue %.2f, %s)", entry (B).stars, entry (B).cues[1], entry (B).tags.toRawUTF8());
        const auto urlB = juce::URL (B).toString (false).replace (" ", "%20");
        dir.getChildFile ("Library.xml").replaceWithText ("<?xml version=\"1.0\"?><plist version=\"1.0\"><dict><key>Tracks</key><dict><key>5</key><dict><key>Track ID</key><integer>5</integer><key>Rating</key><integer>60</integer><key>Location</key><string>" + urlB
            + "</string></dict></dict><key>Playlists</key><array><dict><key>Name</key><string>Library</string><key>Master</key><true/></dict><dict><key>Name</key><string>Late Night</string><key>Playlist Items</key><array><dict><key>Track ID</key><integer>5</integer></dict></array></dict></array></dict></plist>");
        r = lib.importPlaylist (dir.getChildFile ("Library.xml"));
        EXPECT (r.found == 1 && entry (B).stars == 3 && entry (B).tags.contains ("pl-late-night") && ! entry (B).tags.contains ("pl-library"), "Music library XML: rating 0-100, playlist (master list skipped)");
        r = lib.importPlaylist (dir.getChildFile ("tree"));
        EXPECT (r.found == 1 && r.format == "folder" && lib.pendingCount() == 1, "folder tree import waits for the scan (%d pending)", lib.pendingCount());
        EXPECT (waitScan() && entry (C).tags.contains ("pl-crate-one") && lib.getFolders().contains (dir.getChildFile ("tree").getFullPathName()), "folder tree: each sub-folder becomes a crate");
        lib.setLyrics (A.getFullPathName(), "[Hook]\nline"); lib.setHumPrint (A.getFullPathName(), "x|0");
        Library lib2 (dir.getChildFile ("index.json")); Entry e2; lib2.find (A.getFullPathName(), e2);
        EXPECT (e2.lyrics == "[Hook]\nline" && e2.humPrint == "x|0" && e2.stars == 3 && e2.tags.contains ("pl-warm-up"), "lyrics, fingerprints, imported ratings and crates survive in the index");
        EXPECT (Library::playlistTag ("  Friday: Set #2!! ") == "pl-friday-set-2", "playlist tag spelling (%s)", Library::playlistTag ("  Friday: Set #2!! ").toRawUTF8());
    }

    // ---------------------------------------------------------------- 4. hum / beatbox search
    {
        const double fs = 44100.0;
        auto mkBeat = [&] (double bpm, std::vector<int> kicks, std::vector<int> mel, double secs)
        {
            juce::AudioBuffer<float> b (2, (int) (fs * secs)); b.clear();
            const double beat = 60.0 / bpm, step = beat / 4.0;
            for (int bar = 0; bar * 4 * beat < secs; ++bar)
                for (int st : kicks)
                {
                    const int s0 = (int) ((bar * 4 * beat + st * step) * fs);
                    for (int i = 0; i < (int) (0.15 * fs) && s0 + i < b.getNumSamples(); ++i) { const double t = i / fs; const float v = (float) (0.8 * std::sin (juce::MathConstants<double>::twoPi * 55.0 * t) * std::exp (-t * 20.0)); b.addSample (0, s0 + i, v); b.addSample (1, s0 + i, v); }
                }
            for (int j = 0; j * beat < secs; ++j)
            {
                const double f = 440.0 * std::pow (2.0, (mel[(size_t) j % mel.size()] - 69) / 12.0); const int s0 = (int) (j * beat * fs);
                for (int i = 0; i < (int) (0.9 * beat * fs) && s0 + i < b.getNumSamples(); ++i)
                { const double t = i / fs; const float v = (float) (0.18 * std::min (1.0, t * 50) * (std::sin (juce::MathConstants<double>::twoPi * f * t) + 0.4 * std::sin (juce::MathConstants<double>::twoPi * 2 * f * t) + 0.2 * std::sin (juce::MathConstants<double>::twoPi * 3 * f * t)));
                  b.addSample (0, s0 + i, v); b.addSample (1, s0 + i, v); }
            }
            return b;
        };
        const std::vector<int> melX { 60, 64, 67, 69, 67, 64, 62, 60 }, melY { 72, 71, 69, 67, 65, 64, 62, 60 }, melZ { 60, 62 };
        auto X = mkBeat (90.0, { 0, 6, 10 }, melX, 24.0), Y = mkBeat (90.0, { 0, 4, 8, 12 }, melY, 24.0), Z = mkBeat (120.0, { 0, 8 }, melZ, 24.0);
        using H = Hum;
        const auto pX = H::fingerprint (X, fs, 90.0, 0.0), pY = H::fingerprint (Y, fs, 90.0, 0.0), pZ = H::fingerprint (Z, fs, 120.0, 0.0);
        EXPECT (pX.ok && pX.pcs.size() >= 6, "beat fingerprint finds the lead (%d pitch classes)", (int) pX.pcs.size());
        EXPECT (H::fromString (H::toString (pX)).pcs == pX.pcs && std::abs (H::fromString (H::toString (pX)).pattern[0] - pX.pattern[0]) < 0.002f, "fingerprint text round trip");
        // a hum: X's tune, 3 semitones up, with vibrato and a gap between notes, at 90 BPM
        std::vector<float> hum ((size_t) (fs * 10.7), 0.0f);
        for (int j = 0; j < 16; ++j)
        {
            const double f = 440.0 * std::pow (2.0, (melX[(size_t) j % 8] + 3 - 69) / 12.0); const int s0 = (int) (j * (60.0 / 90.0) * fs); double ph = 0;
            for (int i = 0; i < (int) (0.8 * 60.0 / 90.0 * fs) && s0 + i < (int) hum.size(); ++i)
            { const double t = i / fs; ph += juce::MathConstants<double>::twoPi * f * (1.0 + 0.006 * std::sin (t * 30.0)) / fs; hum[(size_t) (s0 + i)] = (float) (0.3 * std::min (1.0, t * 30) * (std::sin (ph) + 0.25 * std::sin (2 * ph))); }
        }
        const auto q = H::analyse (hum.data(), (int) hum.size(), fs);
        EXPECT (q.melodic() && std::abs (q.bpm - 90.0) < 3.0, "hum heard as a melody at %.1f BPM (%d notes, voiced %.2f)", q.bpm, q.notes, q.voiced);
        const float sx = H::score (q, pX, 90.0).total, sy = H::score (q, pY, 90.0).total, sz = H::score (q, pZ, 120.0).total;
        EXPECT (sx > sy && sx > sz && H::score (q, pX, 90.0).melody > 0.6f, "hummed tune finds its beat first (X %.2f, Y %.2f, Z %.2f)", sx, sy, sz);
        // a beatbox: noise hits on X's kick pattern, no tune
        std::vector<float> bb ((size_t) (fs * 8.0), 0.0f); std::mt19937 rng (3); std::uniform_real_distribution<float> u (-1.0f, 1.0f);
        for (int bar = 0; bar < 3; ++bar) for (int st : { 0, 6, 10 }) { const int s0 = (int) ((bar * 4 * (60.0 / 90.0) + st * (15.0 / 90.0)) * fs); for (int i = 0; i < (int) (0.05 * fs); ++i) bb[(size_t) (s0 + i)] = 0.6f * u (rng) * std::exp (-i / (0.01f * (float) fs)); }
        const auto qb = H::analyse (bb.data(), (int) bb.size(), fs);
        const float bx = H::score (qb, pX, 90.0).total, by = H::score (qb, pY, 90.0).total, bz = H::score (qb, pZ, 120.0).total;
        EXPECT (! qb.melodic() && bx > by && bx > bz, "beatbox pattern finds the beat with that kick pattern (X %.2f, Y %.2f, Z %.2f; %.1f BPM)", bx, by, bz, qb.bpm);

        // through the plug-in: record from the input, search the crate
        const auto hd = tmp.getChildFile ("hum"); hd.createDirectory();
        writeTestWav (hd.getChildFile ("Beat X.wav"), X, fs); writeTestWav (hd.getChildFile ("Beat Y.wav"), Y, fs); writeTestWav (hd.getChildFile ("Beat Z.wav"), Z, fs);
        SolutionAudioProcessor proc ("TheCrate"); proc.prepareToPlay (fs, 512);
        proc.cratePlay ({}, true); auto* lib = proc.crateLibrary(); lib->addFolder (hd);
        juce::Thread::sleep (200); pumpUntil ([&] { return ! lib->isScanning(); }, 90000.0);
        juce::DynamicObject::Ptr rec = new juce::DynamicObject(); rec->setProperty ("what", "record"); rec->setProperty ("sec", 10.0);
        EXPECT (proc.crateHum (juce::var (rec.get())).startsWith ("OK:"), "hum search starts listening");
        juce::AudioBuffer<float> buf (2, 512); juce::MidiBuffer midi;
        for (size_t pos = 0; pos < hum.size(); pos += 512) { buf.clear(); for (int i = 0; i < 512 && pos + (size_t) i < hum.size(); ++i) { buf.setSample (0, i, hum[pos + (size_t) i]); buf.setSample (1, i, hum[pos + (size_t) i]); } proc.processBlock (buf, midi); }
        EXPECT (pumpUntil ([&] { const auto h = proc.crateHumState(); return ! (bool) h["listening"] && ! (bool) h["busy"] && h["results"].isArray(); }, 120000.0), "hum search finished");
        juce::String top; const auto hs = proc.crateHumState(); if (auto* rs = hs["results"].getArray()) for (auto& x : *rs) if (x["p"].toString().startsWith (hd.getFullPathName())) { top = x["n"].toString(); break; }
        EXPECT (top == "Beat X", "hum search through the plug-in ranks Beat X first among the test beats (got '%s', %s)", top.toRawUTF8(), hs["note"].toString().toRawUTF8());
        lib->removeFolder (hd.getFullPathName());
    }

    // ---------------------------------------------------------------- 5. never miss a take
    {
        RollingTake rt; rt.prepare (0.1, sr, 512);
        EXPECT (rt.active() && std::abs (rt.seconds() - 6.0) < 0.01, "rolling buffer: 6 s");
        juce::AudioBuffer<float> blk (2, 480); double ppq = 0;
        auto feed = [&] (double secs, bool tone)
        {
            for (int k = 0; k < (int) (secs * sr / 480); ++k)
            {
                for (int i = 0; i < 480; ++i) { const float v = tone ? 0.3f * (float) std::sin (0.05 * (k * 480 + i)) : 0.0f; blk.setSample (0, i, v); blk.setSample (1, i, v); }
                rt.push (blk.getReadPointer (0), blk.getReadPointer (1), 480, ppq, 120.0, 4.0, true); ppq += 480 / sr * 2.0;
            }
        };
        feed (2.0, false); feed (1.5, true); feed (1.0, false);
        juce::int64 a = 0, b = 0;
        EXPECT (rt.lastTake (a, b) && std::abs (a / sr - 1.5) < 0.06 && std::abs (b / sr - 4.0) < 0.06, "last take found with 0.5 s either side (%.2f-%.2f s)", a / sr, b / sr);
        const auto mk = rt.markAt (a);
        EXPECT (mk.playing && std::abs (mk.ppq - 3.0) < 0.05 && RollingTake::fileName ("My Beat", mk, juce::Time (2026, 11, 4, 10, 30)).startsWith ("My Beat - bar 1 - 2026-12-04"), "the take's song position + file name (%s)", RollingTake::fileName ("My Beat", mk, juce::Time (2026, 11, 4, 10, 30)).toRawUTF8());
        feed (4.0, false);                       // 8.5 s in a 6 s buffer: wrapped
        const auto old = rt.read (rt.oldest(), rt.written());
        EXPECT (old.getNumSamples() > 5.0 * sr && rt.lastTake (a, b) && a / sr > 2.4, "after wrapping: only the newest 6 s, the take still found (%.2f s)", a / sr);
        allocCount = 0; trackAllocs = true; rt.push (blk.getReadPointer (0), blk.getReadPointer (1), 480, 0, 120, 4, true); trackAllocs = false;
        EXPECT (allocCount.load() == 0, "rolling buffer push allocates nothing");

        SolutionAudioProcessor proc ("TheCrate"); proc.prepareToPlay (sr, 512);
        juce::DynamicObject::Ptr save0 = new juce::DynamicObject(); save0->setProperty ("what", "save");
        EXPECT (! proc.crateRescue (juce::var (save0.get())).startsWith ("OK:"), "rescue off: nothing to save, says why");
        juce::DynamicObject::Ptr on = new juce::DynamicObject(); on->setProperty ("what", "set"); on->setProperty ("minutes", 0.5);
        EXPECT (proc.crateRescue (juce::var (on.get())).startsWith ("OK:") && (bool) proc.crateRescueState()["on"], "never miss a take turns on");
        proc.crateSetPreview (true);
        juce::AudioBuffer<float> buf (2, 512); juce::MidiBuffer midi;
        auto run = [&] (double secs, bool tone) { for (int k = 0; k < (int) (secs * sr / 512); ++k) { for (int i = 0; i < 512; ++i) { const float v = tone ? 0.25f * (float) std::sin (0.06 * i) : 0.0f; buf.setSample (0, i, v); buf.setSample (1, i, v); } proc.processBlock (buf, midi); } };
        run (2.2, false); run (1.0, true); run (0.6, false);
        const auto msg = proc.crateRescue (juce::var (save0.get()));
        const auto f = proc.crateRescueLast();
        EXPECT (msg.startsWith ("OK:") && f.existsAsFile() && f.getFileName().startsWith ("no beat - bar 2 - "), "rescued take saved with the bar in its name (%s / %s)", msg.toRawUTF8(), f.getFileName().toRawUTF8());
        juce::AudioFormatManager fm; fm.registerBasicFormats(); std::unique_ptr<juce::AudioFormatReader> rd (fm.createReaderFor (f));
        if (rd != nullptr)
        {
            juce::AudioBuffer<float> got (2, (int) rd->lengthInSamples); rd->read (&got, 0, (int) rd->lengthInSamples, 0, true, true);
            EXPECT (std::abs (got.getNumSamples() / sr - 2.0) < 0.1 && got.getMagnitude (0, (int) (0.7 * sr), (int) (0.5 * sr)) > 0.2f, "rescued WAV holds the take (%.2f s)", got.getNumSamples() / sr);
            EXPECT (rd->metadataValues.getValue ("bwav time reference", "").getLargeIntValue() > 0, "rescued WAV carries the song position (BWF) so DAWs can drop it in place");
        }
        else EXPECT (false, "rescued WAV readable");
        f.deleteFile();
    }

    // ---------------------------------------------------------------- 6. blind beat battle
    {
        Battle bt;
        EXPECT (bt.start ({ "a" }, {}, 3, 1).isNotEmpty(), "battle needs 2+ beats");
        EXPECT (bt.start ({ "/x/a.wav", "/x/b.wav", "/x/c.wav" }, { "A beat", "B beat", "C beat" }, 3, 42).isEmpty() && bt.active(), "battle starts");
        std::vector<int> sorted = bt.order; std::sort (sorted.begin(), sorted.end());
        EXPECT (sorted == std::vector<int> ({ 0, 1, 2 }), "hidden order is a shuffle of all beats");
        bool reshuffled = false; const auto first = bt.order;
        const int bLetter = (int) (std::find (bt.order.begin(), bt.order.end(), 1) - bt.order.begin()); bt.vote (bLetter);
        if (bt.order != first) reshuffled = true;
        bt.vote ((int) (std::find (bt.order.begin(), bt.order.end(), 1) - bt.order.begin()));
        bt.vote ((int) (std::find (bt.order.begin(), bt.order.end(), 2) - bt.order.begin()));
        EXPECT (bt.finished && ! bt.active() && bt.scoreboard()[0].name == "B beat" && bt.scoreboard()[0].votes == 2 && bt.history.size() == 3, "battle: 3 rounds, B wins 2-1, every round's hidden order kept");
        EXPECT (reshuffled || bt.history[0] != bt.history[1] || bt.history[1] != bt.history[2], "rounds get new hidden orders");
        EXPECT (bt.toText ("Song").contains ("Winner: B beat") && bt.toVar ("Song")["winner"].toString() == "B beat", "scoreboard text + JSON");

        const auto bd = tmp.getChildFile ("battle"); bd.createDirectory();
        writeTestWav (bd.getChildFile ("One.wav"), clickTrack (44100.0, 96.0, 6.0, 0.1), 44100.0); writeTestWav (bd.getChildFile ("Two.wav"), clickTrack (44100.0, 100.0, 6.0, 0.1), 44100.0);
        SolutionAudioProcessor proc ("TheCrate"); proc.prepareToPlay (sr, 512);
        juce::DynamicObject::Ptr st = new juce::DynamicObject(); st->setProperty ("what", "start"); st->setProperty ("rounds", 2);
        juce::Array<juce::var> ps; ps.add (bd.getChildFile ("One.wav").getFullPathName()); ps.add (bd.getChildFile ("Two.wav").getFullPathName()); st->setProperty ("paths", ps);
        EXPECT (proc.crateBattleCmd (juce::var (st.get())).startsWith ("OK:"), "battle starts in the plug-in");
        juce::AudioBuffer<float> buf (2, 512); juce::MidiBuffer midi;
        pumpUntil ([&] { buf.clear(); proc.processBlock (buf, midi); return proc.crateStatus()["beatLevel"].isDouble() && (double) proc.crateStatus()["beatLevel"] > 0.0; }, 15000.0);
        const auto s = proc.crateStatus();
        EXPECT (s["name"].toString() == "Beat A" && s["path"].toString() == "battle:A" && ! s.hasProperty ("bpm") && ! s.hasProperty ("key"), "battle hides the beat: '%s' (no name, path, tempo or key on screen)", s["name"].toString().toRawUTF8());
        {   // the phone preview link and everything else that could name the beat
            EXPECT (proc.cratePhoneLink (true).startsWith ("OK:"), "battle: phone link on");
            pumpUntil ([&] { buf.clear(); proc.processBlock (buf, midi); return (bool) proc.cratePhoneState()["ready"]; }, 60000.0);
            const auto url = proc.cratePhoneState()["url"].toString();
            const int port = url.fromFirstOccurrenceOf ("://", false, false).fromFirstOccurrenceOf (":", false, false).getIntValue();
            const auto path = "/" + url.fromFirstOccurrenceOf ("://", false, false).fromFirstOccurrenceOf ("/", false, false);
            const auto body = http (port, "GET", path + "info").body; const auto info = juce::JSON::parse (body);
            EXPECT (info["name"].toString() == "Beat A" && (bool) info["battle"] && ! info.hasProperty ("bpm") && ! info.hasProperty ("key")
                    && ! body.contains ("One") && ! body.contains ("Two"), "battle: the phone page shows the letter only (%s)", body.toRawUTF8());
            EXPECT (http (port, "GET", path).body.contains ("BLIND BATTLE"), "battle: the phone page says names are hidden");
            proc.cratePhoneLink (false);
            const auto dig = proc.crateStatus()["dig"].toString();
            EXPECT (! dig.contains ("One") && ! dig.contains ("Two"), "battle: no names in the dig history");
            EXPECT (proc.crateFlip (0, nullptr).contains ("battle") && proc.crateExportPack (nullptr).contains ("battle"), "battle: flip / pack wait (their files would name the beat)");
        }
        juce::DynamicObject::Ptr v = new juce::DynamicObject(); v->setProperty ("what", "vote"); v->setProperty ("letter", 0);
        proc.crateBattleCmd (juce::var (v.get())); const auto res = proc.crateBattleCmd (juce::var (v.get()));
        const auto bs = proc.crateBattleState();
        EXPECT ((bool) bs["finished"] && bs["scoreboard"].isArray() && bs["file"].toString().endsWith (".txt") && res.contains ("saved"), "battle result revealed and saved (%s)", res.toRawUTF8());
        int total = 0; if (auto* sb = bs["scoreboard"].getArray()) for (auto& r : *sb) total += (int) r["votes"];
        EXPECT (total == 2, "scoreboard counts every vote");
        const auto saved = SolutionAudioProcessor::crateBattleFolder().getChildFile (bs["file"].toString());
        EXPECT (saved.existsAsFile() && saved.withFileExtension ("json").existsAsFile(), "battle files written (Documents / Crate Battles)");
        saved.deleteFile(); saved.withFileExtension ("json").deleteFile();
    }

    // ---------------------------------------------------------------- 7. artist cue mix
    {
        SolutionAudioProcessor proc ("TheCrate");
        EXPECT (proc.getBusCount (false) == 2 && ! proc.getBus (false, 1)->isEnabled(), "The Crate has an 'Artist cue' output, off by default");
        SolutionAudioProcessor stage ("TheStage");
        EXPECT (stage.getBusCount (false) == 1, "other modules keep one output");
        auto lay = proc.getBusesLayout(); lay.outputBuses.getReference (1) = juce::AudioChannelSet::stereo();
        EXPECT (proc.setBusesLayout (lay) && proc.getBus (false, 1)->isEnabled(), "host can turn the cue output on");
        proc.prepareToPlay (sr, 512);
        juce::DynamicObject::Ptr c = new juce::DynamicObject(); c->setProperty ("on", true); c->setProperty ("vocal", -6.0); c->setProperty ("beat", 0.0); c->setProperty ("click", -60.0);
        EXPECT (proc.crateCue (juce::var (c.get())).contains ("Artist cue"), "cue on: goes out of the Artist cue output");
        juce::AudioBuffer<float> buf (4, 512); juce::MidiBuffer midi;
        auto fill = [&] { buf.clear(); for (int i = 0; i < 512; ++i) { const float v = 0.2f * (float) std::sin (0.03 * i); buf.setSample (0, i, v); buf.setSample (1, i, v); } };
        for (int k = 0; k < 5; ++k) { fill(); proc.processBlock (buf, midi); }
        const float main = buf.getRMSLevel (0, 0, 512), aux = buf.getRMSLevel (2, 0, 512), auxR = buf.getRMSLevel (3, 0, 512);
        EXPECT (main > 0.1f && std::abs (aux / main - 0.5f) < 0.05f && std::abs (auxR - aux) < 1e-4f, "cue output: the vocal at -6 dB (main %.3f, cue %.3f)", main, aux);
        juce::DynamicObject::Ptr ck = new juce::DynamicObject(); ck->setProperty ("click", 0.0); ck->setProperty ("vocal", -60.0); proc.crateCue (juce::var (ck.get()));
        proc.crateSetPreview (true);
        float clickPk = 0; for (int k = 0; k < 100; ++k) { buf.clear(); proc.processBlock (buf, midi); clickPk = std::max (clickPk, buf.getMagnitude (2, 0, 512)); }
        EXPECT (clickPk > 0.3f, "cue click on the beat (%.2f)", clickPk);
        proc.crateSetPreview (false);
        juce::DynamicObject::Ptr off = new juce::DynamicObject(); off->setProperty ("on", false); proc.crateCue (juce::var (off.get()));
        fill(); proc.processBlock (buf, midi);
        EXPECT (buf.getMagnitude (2, 0, 512) == 0.0f, "cue off: the cue output is silent");

        SolutionAudioProcessor p2 ("TheCrate"); p2.prepareToPlay (sr, 512);
        juce::DynamicObject::Ptr ph = new juce::DynamicObject(); ph->setProperty ("phone", true); ph->setProperty ("vocal", 0.0);
        const auto r = p2.crateCue (juce::var (ph.get()));
        EXPECT (r.startsWith ("OK:") && ! (bool) p2.crateCueState()["aux"], "no cue output given: phone monitor (%s)", r.toRawUTF8());
        juce::AudioBuffer<float> b2 (2, 512);
        for (int k = 0; k < 50; ++k) { for (int i = 0; i < 512; ++i) { const float v = 0.3f * (float) std::sin (0.02 * (k * 512 + i)); b2.setSample (0, i, v); b2.setSample (1, i, v); } p2.processBlock (b2, midi); }
        juce::MemoryBlock pcm; juce::int64 next = 0; int rate = 0;
        EXPECT (p2.crateCuePcm (-1, pcm, next, rate) && rate == 24000 && pcm.getSize() == (size_t) (rate / 4) * 4, "phone monitor PCM: 24 kHz, starts a quarter second behind (%d bytes)", (int) pcm.getSize());
        const auto url = p2.crateCueState()["url"].toString();
        const int port = url.fromFirstOccurrenceOf ("://", false, false).fromFirstOccurrenceOf (":", false, false).getIntValue();
        const auto tok = url.fromFirstOccurrenceOf ("/c/", false, false).upToFirstOccurrenceOf ("/", false, false);
        EXPECT (tok.length() == 32 && port > 0, "phone monitor link (%s)", url.toRawUTF8());
        EXPECT (http (port, "GET", "/c/" + tok + "/").body.contains ("ARTIST CUE MIX"), "phone monitor page served");
        juce::String hdr; const auto body = rawGet (port, "/c/" + tok + "/pcm?from=-1", hdr);
        EXPECT (hdr.contains ("X-Rate: 24000") && hdr.contains ("X-Next: ") && body.getSize() > 1000 && body.getSize() % 4 == 0, "phone monitor audio over HTTP (%d bytes)", (int) body.getSize());
        if (body.getSize() > 400) { const auto* d16 = static_cast<const std::int16_t*> (body.getData()); int mx = 0; for (size_t i = 0; i < body.getSize() / 2; ++i) mx = std::max (mx, std::abs ((int) d16[i])); EXPECT (mx > 5000, "phone monitor audio carries the vocal (peak %d)", mx); }
        EXPECT (http (port, "GET", "/c/0123456789abcdef0123456789abcdef/pcm").status == 404, "wrong cue token = 404");
        juce::DynamicObject::Ptr pf = new juce::DynamicObject(); pf->setProperty ("phone", false); p2.crateCue (juce::var (pf.get()));
        EXPECT (! p2.crateCuePcm (-1, pcm, next, rate), "phone monitor off");
    }

    // ---------------------------------------------------------------- 8. lyrics
    {
        const auto secs = Lyrics::sections (4, { 0, 0, 1, 0, 1 });
        EXPECT (secs.size() == 5 && secs[0].label == "Intro" && secs[1].bars == 8 && secs[2].hook && secs[2].startBar == 12 && secs[3].label == "Verse 2", "lyrics: sections from what The Crate learned");
        const juce::String text = "[Verse]\nfirst line\nsecond line\n\n[Hook]\nhook line\n[Verse 2]\nverse two\n[Chorus]\nhook again\n@30 the end";
        const auto lines = Lyrics::layout (text, secs);
        auto barOf = [&] (const juce::String& t) { for (auto& l : lines) if (l.text == t && ! l.marker) return l.bar; return -99; };
        EXPECT (barOf ("first line") == 4 && barOf ("second line") == 8 && barOf ("hook line") == 12 && barOf ("verse two") == 16 && barOf ("hook again") == 20 && barOf ("the end") == 29,
                "lyrics land on the learned sections (%d %d %d %d %d %d)", barOf ("first line"), barOf ("second line"), barOf ("hook line"), barOf ("verse two"), barOf ("hook again"), barOf ("the end"));
        const int cur = Lyrics::lineAt (lines, 13.5);
        EXPECT (cur >= 0 && lines[(size_t) cur].text == "hook line", "teleprompter: the line at bar 14 is the hook line");
        const auto plain = Lyrics::layout ("one\ntwo\nthree", {});
        EXPECT (plain.size() == 3 && plain[1].bar == 2 && plain[2].bar == 4, "no learned song: two bars a line");

        SolutionAudioProcessor proc ("TheCrate");
        EXPECT (proc.crateLyricsSet ("song", text).isEmpty() && proc.crateLyricsState ("song")["text"].toString() == text, "song lyrics pad");
        juce::MemoryBlock st; proc.getStateInformation (st);
        SolutionAudioProcessor p2 ("TheCrate"); p2.setStateInformation (st.getData(), (int) st.getSize());
        EXPECT (p2.crateLyricsState ("song")["text"].toString() == text && p2.crateLyricsState ("song")["lines"].size() >= 6, "lyrics saved with the session");
    }
    tmp.deleteRecursively();
}

// Speaker sets (height layouts with a top speaker, cinema arrays, 22.2) and Send to Atmos (objects + bed + sidecars)
static double chanEnergy (const juce::AudioBuffer<float>& b, int c, int from, int n) { double e = 0; for (int i = from; i < from + n && i < b.getNumSamples(); ++i) e += (double) b.getSample (c, i) * b.getSample (c, i); return e; }
static juce::AudioBuffer<float> readWavAll (const juce::File& f, double* fs = nullptr)
{
    juce::WavAudioFormat w; std::unique_ptr<juce::AudioFormatReader> r (w.createReaderFor (new juce::FileInputStream (f), true));
    if (r == nullptr) return {};
    juce::AudioBuffer<float> b ((int) r->numChannels, (int) r->lengthInSamples); r->read (&b, 0, (int) r->lengthInSamples, 0, true, true);
    if (fs != nullptr) *fs = r->sampleRate;
    return b;
}
static void testSpeakerSetsAndAtmos()
{
    std::printf ("Speaker sets + Send to Atmos (ADM BWF objects, bed, sidecars)...\n");
    using namespace SolutionDSP;
    // ---- the sets: channel counts, angles, symmetry, LFE
    const std::map<juce::String, int> want { { "h91", 10 }, { "h101", 11 }, { "h111", 12 }, { "h131", 14 }, { "c714", 12 }, { "c916", 16 }, { "n222", 24 } };
    EXPECT ((int) speakerSets().size() == 7, "7 named speaker sets");
    for (auto& set : speakerSets())
    {
        EXPECT (want.count (set.id) && want.at (set.id) == set.count, "%s has %d channels", set.id, set.count);
        EXPECT (set.numLfe() == (juce::String (set.id) == "n222" ? 2 : 1), "%s: LFE count %d", set.id, set.numLfe());
        juce::StringArray labels; bool sym = true;
        for (int i = 0; i < set.count; ++i)
        {
            labels.addIfNotAlreadyThere (set.spk[i].label);
            const auto& a = set.spk[i]; if (a.lfe || std::abs (a.az) < 0.1f || std::abs (std::abs (a.az) - 180.0f) < 0.1f) continue;
            bool mirror = false; for (int j = 0; j < set.count; ++j) if (! set.spk[j].lfe && std::abs (set.spk[j].az + a.az) < 0.1f && std::abs (set.spk[j].el - a.el) < 0.1f) mirror = true;
            sym = sym && mirror;
        }
        EXPECT (labels.size() == set.count, "%s: every channel has its own label", set.id);
        EXPECT (sym, "%s: left / right symmetric", set.id);
        SpatialRenderer r; r.prepareSet (set, 48000.0);
        bool peaks = true, angles = true; double maxErr = 0;
        for (int i = 0; i < set.count; ++i)
        {
            if (set.spk[i].lfe) { EXPECT (r.channelIsLfe (i), "%s: %s is the LFE", set.id, set.spk[i].label); continue; }
            std::array<float, SpatialRenderer::maxCh> g {}; r.sourceGains (set.spk[i].az, set.spk[i].el, 0.0f, g);
            int best = 0; double sum = 0; for (int c = 0; c < set.count; ++c) { sum += g[(size_t) c] * g[(size_t) c]; if (g[(size_t) c] > g[(size_t) best]) best = c; }
            peaks = peaks && best == i && std::abs (sum - 1.0) < 1e-3;
            float az = 0, el = 0; r.speakerAngles (i, az, el);
            if (std::abs (set.spk[i].el) < 89.0f) { double e = std::abs (az - set.spk[i].az); if (e > 180) e = 360 - e; maxErr = std::max (maxErr, e); }
            maxErr = std::max (maxErr, (double) std::abs (el - set.spk[i].el));
            angles = angles && r.channelLabel (i) == set.spk[i].label;
        }
        EXPECT (peaks, "%s: a sound at each speaker's angle plays loudest on that speaker (energy 1)", set.id);
        EXPECT (angles && maxErr < 0.05, "%s: the renderer uses the set's angles and labels (max error %.3f deg)", set.id, maxErr);
    }
    {
        auto* n = findSpeakerSet ("n222"); auto lab = [n] (const char* l) { for (int i = 0; i < n->count; ++i) if (juce::String (n->spk[i].label) == l) return n->spk[i]; return SpeakerDef { "", 999, 999, false }; };
        EXPECT (lab ("FL").az == -60 && lab ("FLc").az == -30 && lab ("BC").az == 180 && lab ("SiR").az == 90 && lab ("TpC").el == 90 && lab ("BtFC").el == -30 && lab ("TpBL").az == -135 && lab ("TpBL").el == 30,
                "22.2: BS.2051 System H angles (FL -60, FLc -30, BC 180, top centre overhead, bottom layer -30)");
        EXPECT (juce::String (n->spk[3].label) == "LFE1" && juce::String (n->spk[9].label) == "LFE2" && juce::String (n->spk[15].label) == "TpC", "22.2: standard channel order");
        auto* c = findSpeakerSet ("c714"); juce::String order; for (int i = 0; i < c->count; ++i) order << c->spk[i].label << " ";
        EXPECT (order.trim() == "L R C LFE Lss Rss Lrs Rrs Ltf Rtf Ltr Rtr", "7.1.4 bed in the usual channel order (%s)", order.toRawUTF8());
        for (auto id : { "h101", "h111", "h131" }) { auto* h = findSpeakerSet (id); bool top = false; for (int i = 0; i < h->count; ++i) top = top || (juce::String (h->spk[i].label) == "T" && h->spk[i].el == 90); EXPECT (top, "%s has a top speaker straight overhead", id); }
        // both LFEs of 22.2 get the low end (each its own filter)
        SpatialRenderer r; r.prepareSet (*n, 48000.0);
        juce::AudioBuffer<float> out (24, 4800); std::vector<float> l (4800), rr (4800);
        for (int i = 0; i < 4800; ++i) l[(size_t) i] = rr[(size_t) i] = 0.5f * std::sin (2.0 * juce::MathConstants<double>::pi * 50.0 * i / 48000.0);
        r.render (l.data(), rr.data(), out, 4800, 0, 0, 1, 1.0f);
        const double e1 = chanEnergy (out, 3, 2400, 2400), e2 = chanEnergy (out, 9, 2400, 2400);
        EXPECT (e1 > 10 && std::abs (e1 - e2) / e1 < 0.01, "22.2: LFE1 and LFE2 carry the same low end (%.1f / %.1f)", e1, e2);
    }

    // ---- one track's capture: in step with the timeline, a jump ends it
    juce::TemporaryFile tmp; const auto dir = tmp.getFile(); dir.createDirectory();
    const double fs = 48000.0;
    auto sine = [fs] (double hz, int n, juce::int64 from) { std::vector<float> v ((size_t) n); for (int i = 0; i < n; ++i) v[(size_t) i] = 0.4f * (float) std::sin (2.0 * juce::MathConstants<double>::pi * hz * (double) (from + i) / fs); return v; };
    {
        SolutionAtmos::Capture cap;
        EXPECT (cap.arm (dir.getChildFile ("cap.wav"), fs) && cap.getState() == SolutionAtmos::Capture::armed, "capture armed");
        cap.push (nullptr, nullptr, 0, false, 0, 0, 0, 2, 1, false);
        EXPECT (cap.getState() == SolutionAtmos::Capture::armed, "nothing happens until the DAW plays");
        const juce::int64 start = 96000;
        for (int b = 0; b < 94; ++b) { auto v = sine (440, 512, start + b * 512); cap.push (v.data(), v.data(), 512, true, start + b * 512, -45.0f + b, 10, 3, 0.5f, false); }
        cap.push (nullptr, nullptr, 0, false, 0, 0, 0, 2, 1, false);
        EXPECT (cap.getState() == SolutionAtmos::Capture::done, "the DAW stopping ends the recording");
        const auto r = cap.finish();
        const auto b = readWavAll (r.file);
        EXPECT (b.getNumChannels() == 2 && b.getNumSamples() == 94 * 512 && std::abs (r.startSec - 2.0) < 1e-9, "capture: 2 ch, every sample, starts at its timeline spot (%d samples, %.3f s)", b.getNumSamples(), r.startSec);
        EXPECT ((int) r.points.size() == (int) std::ceil (94 * 512 / 4800.0) && std::abs (r.points[1].t - 0.1) < 1e-9 && std::abs (r.points.back().az - r.points.front().az) > 5.0f,
                "capture: the stage position 10 times a second, moving with the track (%d points)", (int) r.points.size());
        auto v = sine (440, 512, start + 10 * 512);
        EXPECT (std::abs (b.getSample (0, 10 * 512 + 7) - v[7]) < 1e-6f, "capture is bit-exact (32-bit float)");
        SolutionAtmos::Capture c2; c2.arm (dir.getChildFile ("cap2.wav"), fs);
        auto w = sine (440, 512, 0); c2.push (w.data(), w.data(), 512, true, 0, 0, 0, 2, 1, false); c2.push (w.data(), w.data(), 512, true, 100000, 0, 0, 2, 1, false);
        EXPECT (c2.getState() == SolutionAtmos::Capture::done && std::abs (c2.recordedSeconds() - 512 / fs) < 1e-9, "a jump on the timeline (loop / locate) ends the recording");
        c2.finish();
    }

    // ---- the export: two tracks -> 4 objects (ADM BWF), a bed, JSON / CSV / ADM XML
    auto makeSource = [&] (const juce::String& name, double hz, double startSec, double secs, float az, float el)
    {
        const int n = (int) (secs * fs); juce::AudioBuffer<float> b (2, n); auto v = sine (hz, n, 0);
        for (int c = 0; c < 2; ++c) b.copyFrom (c, 0, v.data(), n);
        const auto f = dir.getChildFile (name + ".wav"); f.deleteFile();
        { juce::WavAudioFormat w; std::unique_ptr<juce::AudioFormatWriter> wr (w.createWriterFor (new juce::FileOutputStream (f), fs, 2, 32, {}, 0)); wr->writeFromAudioSampleBuffer (b, 0, n); }
        SolutionAtmos::Source s; s.name = name; s.wav = f; s.startSec = startSec;
        for (int i = 0; i <= (int) (secs * 10); ++i) s.points.push_back ({ i * 0.1, az, el, 2.0f, 0.0f });
        return s;
    };
    for (auto bedId : { "c714", "n222" })
    {
        std::vector<SolutionAtmos::Source> src { makeSource ("Front", 440, 10.0, 1.0, 0, 0), makeSource ("Sky", 1000, 11.5, 1.0, 0, 90) };
        SolutionAtmos::Options opt; opt.bed = findSpeakerSet (bedId); opt.title = juce::String ("Test ") + bedId;
        std::atomic<float> prog { 0 };
        const auto out = dir.getChildFile (bedId);
        const auto rep = SolutionAtmos::exportSession (src, out, opt, &prog);
        EXPECT (rep.error.isEmpty() && rep.tracks == 2 && rep.objects == 4 && rep.stereoObjects && std::abs (rep.seconds - 2.5) < 1e-3 && prog.load() == 1.0f,
                "export %s: 2 tracks -> 4 objects, 2.5 s (%s)", bedId, rep.error.toRawUTF8());
        const auto obj = readWavAll (rep.objectsWav), bed = readWavAll (rep.bedWav);
        EXPECT (obj.getNumChannels() == 4 && obj.getNumSamples() == (int) (2.5 * fs), "objects WAV: 4 channels, 2.5 s");
        EXPECT (bed.getNumChannels() == findSpeakerSet (bedId)->count, "bed WAV: %d channels", bed.getNumChannels());
        // alignment: "Sky" (objects 3 / 4, sorted by name) is silent before 1.5 s, "Front" after 1.0 s
        EXPECT (chanEnergy (obj, 2, 0, (int) (1.4 * fs)) < 1e-6 && chanEnergy (obj, 2, (int) (1.6 * fs), 4800) > 10 && chanEnergy (obj, 0, (int) (1.1 * fs), 4800) < 1e-6,
                "objects are placed on the timeline (each track where it played)");
        juce::MemoryBlock raw; rep.objectsWav.loadFileAsData (raw);
        bool hasAxml = false, hasChna = false;
        for (size_t i = 0; i + 4 <= raw.getSize(); ++i) { auto* p = static_cast<const char*> (raw.getData()) + i; if (! hasAxml && std::memcmp (p, "axml", 4) == 0) hasAxml = true; if (! hasChna && std::memcmp (p, "chna", 4) == 0) hasChna = true; }
        const auto adm = rep.adm.loadFileAsString();
        EXPECT (hasAxml && hasChna && adm.contains ("audioObjectName=\"Front L\"") && adm.contains ("audioObjectName=\"Sky R\"") && adm.contains ("typeDefinition=\"Objects\""),
                "objects WAV carries ADM (axml) + the channel map (chna); objects named per track half");
        int nObj = 0; for (int i = 0; (i = adm.indexOf (i, "<audioObject ")) >= 0; ++i) ++nObj;
        EXPECT (nObj == 4, "ADM lists 4 objects (%d)", nObj);
        EXPECT (adm.contains ("<position coordinate=\"elevation\">90.00</position>"), "ADM has the overhead track's elevation");
        // the bed: the centre track plays on the front centre, the overhead one on the top speakers
        const auto& set = *findSpeakerSet (bedId);
        double cE = 0, allA = 0, topE = 0, allB = 0; int topCentre = -1;
        for (int c = 0; c < set.count; ++c)
        {
            const double a = chanEnergy (bed, c, (int) (0.2 * fs), (int) (0.6 * fs)), bb = chanEnergy (bed, c, (int) (1.7 * fs), (int) (0.6 * fs));
            allA += a; allB += bb;
            if (juce::String (set.spk[c].label) == (juce::String (bedId) == "n222" ? "FC" : "C")) cE = a;
            if (set.spk[c].el > 20) topE += bb;
            if (set.spk[c].el > 89) topCentre = c;
        }
        EXPECT (allA > 0 && cE / allA > 0.9, "bed %s: the front track plays on the centre (%.0f%%)", bedId, 100 * cE / std::max (1e-9, allA));
        EXPECT (allB > 0 && topE / allB > 0.9, "bed %s: the overhead track plays on the top speakers (%.0f%%)", bedId, 100 * topE / std::max (1e-9, allB));
        if (topCentre >= 0) EXPECT (chanEnergy (bed, topCentre, (int) (1.7 * fs), (int) (0.6 * fs)) / allB > 0.8, "22.2: straight overhead = the top centre speaker");
        const auto js = juce::JSON::parse (rep.json);
        EXPECT (js["objects"].size() == 4 && js["objects"][2]["name"].toString() == "Sky L" && js["bed"].size() == set.count && std::abs ((double) js["timelineStart"] - 10.0) < 1e-9,
                "JSON sidecar: objects, bed channel order, timeline start");
        const double firstSky = js["objects"][2]["points"][0][0];
        EXPECT (std::abs (firstSky - 1.5) < 0.21, "JSON: the late track's path starts where it played (%.2f s)", firstSky);
        const auto csv = juce::StringArray::fromLines (rep.csv.loadFileAsString());
        EXPECT (csv[0] == "time_s,object,channel,azimuth_deg,elevation_deg,distance_m,width" && csv.size() > 4 && csv[1].contains ("Front L"), "CSV sidecar with a header and a row per point");
        EXPECT (rep.readme.loadFileAsString().contains ("not objects") && rep.readme.loadFileAsString().contains ("ADM"), "Read me explains what is in each file");
    }
    {   // many tracks: one mono object each, so the object limit holds
        std::vector<SolutionAtmos::Source> src; for (int i = 0; i < 3; ++i) src.push_back (makeSource ("T" + juce::String (i), 300 + 100 * i, 0, 0.3, -60.0f + 60 * i, 0));
        SolutionAtmos::Options opt; opt.maxObjects = 4; opt.title = "Mono";
        const auto rep = SolutionAtmos::exportSession (src, dir.getChildFile ("mono"), opt);
        EXPECT (! rep.stereoObjects && rep.objects == 3 && readWavAll (rep.objectsWav).getNumChannels() == 3, "past the object limit each track is one mono object");
        EXPECT (SolutionAtmos::exportSession ({}, dir.getChildFile ("none"), opt).error.isNotEmpty(), "nothing recorded = a clear message, no files");
    }

    // ---- through the plug-in: one click arms the other track, both record while the DAW plays, the files appear
    SolutionTime::Roster::folderOverride() = dir;
    {
        SolutionAudioProcessor a ("TheStage"), b ("TheStage");
        for (auto* p : { &a, &b }) p->prepareToPlay (fs, 512);
        a.apvts.getParameter ("stage_azimuth")->setValueNotifyingHost (a.apvts.getParameter ("stage_azimuth")->convertTo0to1 (-90.0f));
        { juce::AudioProcessor::TrackProperties tp; tp.name = juce::String ("A lead"); a.updateTrackProperties (tp); tp.name = juce::String ("B pad"); b.updateTrackProperties (tp); }
        a.tsPublish(); b.tsPublish();
        juce::DynamicObject::Ptr st = new juce::DynamicObject(); st->setProperty ("what", "start");
        const auto r = a.atmosCmd (juce::var (st.get()));
        EXPECT (r.startsWith ("OK:") && r.contains ("1 other"), "Send to Atmos arms this track + the other one (%s)", r.toRawUTF8());
        b.tsPollInbox();
        EXPECT (b.atmosCaptureState() == SolutionAtmos::Capture::armed, "the other track is armed through the session roster");
        FakePlayHead ph; ph.t = 4.0; a.setPlayHead (&ph); b.setPlayHead (&ph);
        juce::AudioBuffer<float> buf (2, 512); juce::MidiBuffer midi;
        for (int k = 0; k < 120; ++k)
        {
            for (auto* p : { &a, &b }) { auto v = sine (p == &a ? 220 : 660, 512, k * 512); buf.copyFrom (0, 0, v.data(), 512); buf.copyFrom (1, 0, v.data(), 512); p->processBlock (buf, midi); }
            ph.t += 512 / fs;
        }
        EXPECT (a.atmosCaptureState() == SolutionAtmos::Capture::recording && (double) a.atmosState()["seconds"] > 1.2, "both record while the DAW plays");
        ph.playing = false; for (auto* p : { &a, &b }) p->processBlock (buf, midi);
        juce::DynamicObject::Ptr sp = new juce::DynamicObject(); sp->setProperty ("what", "stop");
        EXPECT (a.atmosCmd (juce::var (sp.get())).startsWith ("OK:"), "stop");
        b.tsPollInbox();
        const bool done = pumpUntil ([&] { a.atmosTick(); return a.atmosState()["phase"].toString() == "done" || a.atmosState()["phase"].toString() == "error"; }, 60000.0);
        const auto s2 = a.atmosState();
        EXPECT (done && s2["phase"].toString() == "done" && (int) s2["tracks"] == 2 && (int) s2["objects"] == 4 && s2["files"].size() == 6,
                "the files are written: 2 tracks, 4 objects, 6 files (%s)", s2["msg"].toString().toRawUTF8());
        const auto js = juce::JSON::parse (juce::File (s2["files"][2].toString()));
        float azA = 0, azB = 999; if (auto* objs = js["objects"].getArray()) for (auto& o : *objs) { if (o["name"].toString() == "A lead L") azA = (float) (double) o["points"][0][1]; if (o["name"].toString() == "B pad R") azB = (float) (double) o["points"][0][1]; }
        EXPECT (std::abs (azA - (-90.0f - SolutionAtmos::halfSpread (1.0f))) < 0.6f && std::abs (azB - SolutionAtmos::halfSpread (1.0f)) < 0.6f,
                "each track's stage position (and its stereo spread) is in the sidecar, by track name (%.1f / %.1f)", azA, azB);
        EXPECT (! juce::File (s2["folder"].toString()).getChildFile ("capture").exists(), "the temporary recordings are cleaned up");
        a.setPlayHead (nullptr); b.setPlayHead (nullptr);
        // speaker set on a discrete output
        EXPECT (a.spatialSetCmd ("h131").contains ("14 channels"), "a speaker set that doesn't fit the output is kept and says when it plays");
        EXPECT (a.spatialSetCmd ("nope") == "Unknown speaker set" && a.spatialSetCmd ({}).startsWith ("OK:"), "unknown set refused; empty = the host's layout");
    }
    {   // a 14-channel output with Height 13.1 picked: the track plays on the set's speakers
        SolutionAudioProcessor p ("TheStage");
        auto layout = p.getBusesLayout(); layout.outputBuses.getReference (0) = juce::AudioChannelSet::discreteChannels (14);
        EXPECT (p.setBusesLayout (layout), "14-channel output accepted");
        p.setUiProperty ("speakerSet", "h131"); p.prepareToPlay (fs, 512);
        EXPECT (p.spatialSetId() == "h131", "Height 13.1 is used on a 14-channel output");
        p.apvts.getParameter ("stage_elevation")->setValueNotifyingHost (p.apvts.getParameter ("stage_elevation")->convertTo0to1 (90.0f));
        p.apvts.getParameter ("stage_width")->setValueNotifyingHost (p.apvts.getParameter ("stage_width")->convertTo0to1 (0.0f));
        juce::AudioBuffer<float> buf (14, 512); juce::MidiBuffer midi; double top = 0, all = 0;
        for (int k = 0; k < 40; ++k)
        {
            buf.clear(); auto v = sine (500, 512, k * 512); buf.copyFrom (0, 0, v.data(), 512); buf.copyFrom (1, 0, v.data(), 512);
            p.processBlock (buf, midi);
            if (k > 20) for (int c = 0; c < 14; ++c) { const double e = chanEnergy (buf, c, 0, 512); all += e; if (c == 13) top += e; }
        }
        EXPECT (all > 0 && top / all > 0.5, "straight up plays on the top speaker (T) of Height 13.1 (%.0f%%)", 100 * top / std::max (1e-9, all));
        EXPECT (p.spatialChannelLabel (13) == "T" && p.spatialChannelLabel (3) == "LFE", "the speaker map shows the set's labels");
    }
    SolutionTime::Roster::folderOverride() = juce::File();
    dir.deleteRecursively();
}

// A tiny local web server for the update / crash report tests: answers every request with `reply`, keeps what it was sent.
struct TinyHttp : juce::Thread
{
    juce::StreamingSocket listener; int port = 0; juce::String reply, lastRequest; int status = 200; std::atomic<int> hits { 0 };
    TinyHttp() : juce::Thread ("tiny http") { for (int p = 47810; p < 47860 && port == 0; ++p) if (listener.createListener (p, "127.0.0.1")) port = p; startThread(); }
    ~TinyHttp() override { signalThreadShouldExit(); listener.close(); stopThread (3000); }
    void run() override
    {
        while (! threadShouldExit())
        {
            std::unique_ptr<juce::StreamingSocket> c (listener.waitForNextConnection()); if (c == nullptr) break;
            juce::MemoryBlock in; char buf[4096]; int want = -1, headEnd = -1;
            for (int tries = 0; tries < 400; ++tries)
            {
                if (c->waitUntilReady (true, 20) <= 0) { if (headEnd >= 0 && (int) in.getSize() >= headEnd + std::max (0, want)) break; continue; }
                const int n = c->read (buf, sizeof (buf), false); if (n <= 0) break; in.append (buf, (size_t) n);
                const auto t = in.toString(); headEnd = t.indexOf ("\r\n\r\n"); if (headEnd >= 0) { headEnd += 4; want = 0;
                    while (t.substring (headEnd, headEnd + 2) == "\r\n") headEnd += 2;   // JUCE's Linux socket fallback (no curl) sends one extra blank line before a POST body
                    for (auto& l : juce::StringArray::fromLines (t.substring (0, headEnd))) if (l.startsWithIgnoreCase ("Content-Length:")) want = l.fromFirstOccurrenceOf (":", false, false).trim().getIntValue();
                    if ((int) in.getSize() >= headEnd + want) break; }
            }
            lastRequest = in.toString(); ++hits;
            juce::String r; r << "HTTP/1.1 " << status << " OK\r\nContent-Type: application/json\r\nContent-Length: " << (int) reply.getNumBytesAsUTF8() << "\r\nConnection: close\r\n\r\n" << reply;
            c->write (r.toRawUTF8(), (int) r.getNumBytesAsUTF8());
        }
    }
};

// Licence keys (signature check), trial, update checker, crash reports - built, tested, switched off by default
static void testBusiness()
{
    std::printf ("Licence, update checker, crash reports (all off by default)...\n");
    using namespace SolutionBiz;
    juce::TemporaryFile tmp; const auto dir = tmp.getFile(); dir.createDirectory();
    Settings::fileOverride() = dir.getChildFile ("business.json"); Crash::folderOverride() = dir.getChildFile ("Logs");
    {   // defaults: everything off
        const auto s = Settings::load();
        EXPECT (! s.updateCheck && ! s.crashReports && ! s.licensing && s.updateUrl.isEmpty() && s.crashUrl.isEmpty(), "every business setting starts OFF");
        EXPECT (! licensingBuilt(), "the licence activation screen isn't built by default (SOLUTION_LICENSING=OFF)");
        EXPECT (juce::String (publicKey).isEmpty(), "no licence key pair is in the repo yet (Fast Ray makes his own)");
        Settings t; t.updateCheck = true; t.updateUrl = "https://example.invalid/u.json"; t.crashUrl = "http://x.invalid/c"; t.save();
        const auto r = Settings::load(); EXPECT (r.updateCheck && r.updateUrl == t.updateUrl && r.crashUrl == t.crashUrl && ! r.crashReports, "settings round trip");
        Settings().save();
    }
    // ---- versions
    EXPECT (compareVersions ("1.10.0", "1.9.3") > 0 && compareVersions ("v1.2", "1.2.0") == 0 && compareVersions ("1.4.0-beta2", "1.4.0") < 0 && compareVersions ("1.4.0-beta10", "1.4.0-beta2") > 0
            && compareVersions ("0.2.0", "0.2.1") < 0 && compareVersions ("2", "1.99.99") > 0 && compareVersions ("1.0.0+build7", "1.0.0") == 0, "version compare (1.10 > 1.9, v-prefix, pre-releases, build tags)");
    {
        const auto a = parseUpdate ("{\"latest\":\"0.3.0\",\"url\":\"https://billet.example/dl\",\"notes\":\"New stuff\"}", "0.2.0");
        EXPECT (a.ok && a.newer && a.latest == "0.3.0" && a.url == "https://billet.example/dl" && a.notes == "New stuff", "update JSON: a newer version is found");
        EXPECT (parseUpdate ("{\"latest\":\"0.2.0\"}", "0.2.0").ok && ! parseUpdate ("{\"latest\":\"0.2.0\"}", "0.2.0").newer && ! parseUpdate ("{\"latest\":\"0.1.9\"}", "0.2.0").newer, "same or older = no notice");
        EXPECT (! parseUpdate ("{\"latest\":\"0.3.0\"}", "0.2.0", "0.3.0").newer, "a skipped version isn't shown again");
        EXPECT (! parseUpdate ("<html>", "0.2.0").ok && ! parseUpdate ("{\"latest\":\"\"}", "0.2.0").ok, "junk answers are refused");
        EXPECT (parseUpdate ("{\"latest\":\"9\",\"url\":\"javascript:alert(1)\"}", "0.2.0").url.isEmpty(), "only http / https download links are kept");
        const auto q = updateQuery ("https://billet.example/u.json", "0.2.0").toString (true);
        EXPECT (q.contains ("product=The") && q.contains ("version=0.2.0") && q.indexOf ("&") == q.lastIndexOf ("&"), "the check sends the product and version, nothing else (%s)", q.toRawUTF8());
        EXPECT (fetchUpdate ("", "0.2.0").error.isNotEmpty() && fetchUpdate ("ftp://x", "0.2.0").error.isNotEmpty(), "no address = no request");
        TinyHttp srv; srv.reply = "{\"latest\":\"1.0.0\",\"url\":\"https://billet.example/dl\"}";
        const auto f = fetchUpdate ("http://127.0.0.1:" + juce::String (srv.port) + "/latest.json", "0.2.0");
        EXPECT (srv.port > 0 && f.ok && f.newer && f.latest == "1.0.0", "update check over HTTP finds 1.0.0 (%s)", f.error.toRawUTF8());
        EXPECT (srv.lastRequest.startsWith ("GET /latest.json?product=The") && srv.lastRequest.contains ("version=0.2.0"), "it asked with product + version only");
        srv.status = 500; EXPECT (! fetchUpdate ("http://127.0.0.1:" + juce::String (srv.port) + "/latest.json", "0.2.0").ok, "a server error is reported, not a fake update");
        const auto dead = fetchUpdate ("http://127.0.0.1:1/latest.json", "0.2.0", {}, 1500);
        EXPECT (! dead.ok && dead.error.isNotEmpty(), "unreachable address = a clear message");
    }
    // ---- licence keys: a throw-away key pair made here (no private key is stored anywhere)
    {
        juce::RSAKey pub, priv; juce::RSAKey::createKeyPair (pub, priv, 1024);
        const auto P = pub.toString(), Q = priv.toString();
        const juce::String payload = "v=1\nproduct=The Solution\nlicensee=Test Studio\nid=T-77\nedition=full\nissued=2026-12-04\nexpires=\n";
        const auto key = signKey (payload, Q);
        const auto L = verifyKey (key, P, "2026-12-04");
        EXPECT (key.startsWith ("BAW1-") && L.valid && L.licensee == "Test Studio" && L.id == "T-77" && L.edition == "full", "a signed key checks out (%s)", L.error.toRawUTF8());
        EXPECT (verifyKey (key.substring (0, 40) + "\n  " + key.substring (40), P, "2026-12-04").valid, "spaces / line breaks from copying don't matter");
        juce::MemoryBlock pl; unb64url (key.substring (5).upToLastOccurrenceOf (".", false, false), pl);
        auto forged = pl.toString().replace ("Test Studio", "Someone Else");
        const auto tampered = "BAW1-" + b64url (forged.toRawUTF8(), forged.getNumBytesAsUTF8()) + "." + key.fromLastOccurrenceOf (".", false, false);
        EXPECT (! verifyKey (tampered, P, "2026-12-04").valid, "a changed licensee breaks the signature");
        juce::RSAKey pub2, priv2; juce::RSAKey::createKeyPair (pub2, priv2, 1024);
        EXPECT (! verifyKey (signKey (payload, priv2.toString()), P, "2026-12-04").valid, "a key signed with another private key is refused");
        EXPECT (! verifyKey (signKey (payload.replace ("The Solution", "Other Plug-in"), Q), P, "2026-12-04").valid, "a key for another product is refused");
        const auto exp = signKey (payload.replace ("expires=", "expires=2026-12-01"), Q);
        EXPECT (! verifyKey (exp, P, "2026-12-04").valid && verifyKey (exp, P, "2026-11-30").valid, "an expiry date is honoured");
        EXPECT (! verifyKey ("BAW1-@@@.###", P, "2026-12-04").valid && ! verifyKey ("hello", P, "2026-12-04").valid && verifyKey (key, "", "2026-12-04").error.isNotEmpty(),
                "damaged keys and a build without a public key are refused with a reason");
        // trial mode
        const juce::int64 day = 24LL * 3600 * 1000, t0 = juce::Time (2026, 11, 1, 12, 0).toMilliseconds();
        EXPECT (evaluate (false, key, P, t0, 0, t0).mode == State::off, "licensing switched off = nothing is checked or limited");
        auto s = evaluate (true, {}, P, t0, 0, t0 + 3 * day + 5);
        EXPECT (s.mode == State::trial && s.daysLeft == 11, "trial: day 3 of 14 -> 11 days left (%d)", s.daysLeft);
        EXPECT (evaluate (true, {}, P, t0, 0, t0 + 14 * day + 5).mode == State::trialEnded, "trial ends after 14 days");
        s = evaluate (true, {}, P, t0, t0 + 20 * day, t0 + 2 * day);
        EXPECT (s.clockBack && s.mode == State::trialEnded, "turning the clock back doesn't restart the trial");
        s = evaluate (true, key, P, t0, 0, t0 + 40 * day);
        EXPECT (s.mode == State::licensed && s.licensee == "Test Studio", "a valid key = licensed, also after the trial");
        s = evaluate (true, tampered, P, t0, 0, t0 + 1 * day);
        EXPECT (s.mode == State::trial && s.keyError.isNotEmpty(), "a bad key falls back to the trial and says why");
    }
    {   // the Python tool Fast Ray uses makes keys the plug-in accepts (skipped if this machine has no python3)
        juce::ChildProcess py;
        const auto tool = juce::File (__FILE__).getParentDirectory().getParentDirectory().getChildFile ("packaging/licence/licence_tool.py");
        if (tool.existsAsFile() && py.start (juce::StringArray { "python3", "-I", tool.getFullPathName(), "selftest-json" }))
        {
            const auto out = py.readAllProcessOutput(); const auto j = juce::JSON::parse (out);
            if (j.isObject()) EXPECT (verifyKey (j["key"].toString(), j["public"].toString(), "2026-12-04").valid, "a key from packaging/licence/licence_tool.py checks out in the plug-in");
            else std::printf ("  (python3 licence tool not run: %s)\n", out.substring (0, 80).toRawUTF8());
        }
        else std::printf ("  (no python3: licence tool cross-check skipped)\n");
    }
    // ---- crash reports
    {
        const auto scrubbed = Crash::scrub ("Access violation in C:\\Users\\" + juce::SystemStats::getLogonName() + "\\Music\\My Song.wav at /home/" + juce::SystemStats::getLogonName()
                                            + "/beats/secret.wav\n3: C:\\Program Files\\Common Files\\VST3\\The Stage.vst3!processBlock + 0x1a\nmail me@example.com");
        EXPECT (! scrubbed.contains ("Music") && ! scrubbed.contains ("secret.wav") && ! scrubbed.contains ("me@example.com") && ! scrubbed.contains ("Program Files")
                && scrubbed.contains ("Stage.vst3!processBlock") && (juce::SystemStats::getLogonName().length() <= 2 || ! scrubbed.contains (juce::SystemStats::getLogonName())),
                "crash text keeps the code location, drops folders, file names, the user name and e-mail (%s)", scrubbed.toRawUTF8());
        const auto rep = Crash::report ("crashed", "The Stage", "C:\\Users\\x\\DAW\\Host.exe", 12.4, "0: a\n1: b");
        EXPECT (rep["version"].toString() == productVersion() && rep["module"].toString() == "The Stage" && rep["host"].toString() == "[path]/Host.exe" && rep["stack"].toString().contains ("1: b"),
                "a report has version, module, host program (no folders) and the stack");
        const auto js = juce::JSON::toString (rep);
        EXPECT (! js.containsIgnoreCase ("audio\":") && ! js.contains ("Users"), "no audio and no folders in the report");
        // markers: a clean close leaves nothing; one left behind (not touched for a while) becomes a report
        Crash::markRunning ("live-1", "The Loft", "DAW"); Crash::markRunning ("dead-1", "The Void", "DAW");
        EXPECT (Crash::collectLeftovers() == 0 && Crash::pending().isEmpty(), "running plug-ins are not reported");
        Crash::marker ("dead-1").setLastModificationTime (juce::Time::getCurrentTime() - juce::RelativeTime::minutes (10));
        EXPECT (Crash::collectLeftovers() == 1 && Crash::pending().size() == 1 && ! Crash::marker ("dead-1").exists() && Crash::marker ("live-1").exists(), "a plug-in that didn't close cleanly = one report");
        const auto pend = juce::JSON::parse (Crash::pending()[0]);
        EXPECT (pend["module"].toString() == "The Void" && pend["kind"].toString() == "closed unexpectedly", "the report names the module and what happened");
        Crash::markClosed ("live-1"); EXPECT (! Crash::marker ("live-1").exists(), "closing cleanly removes the marker");
        TinyHttp srv; srv.reply = "{}"; juce::String err;
        EXPECT (! Crash::send (Crash::pending()[0], "", err) && err.isNotEmpty(), "no address = nothing sent");
        EXPECT (Crash::send (Crash::pending()[0], "http://127.0.0.1:" + juce::String (srv.port) + "/crash", err), "a report is sent when asked (%s)", err.toRawUTF8());
        const auto body = srv.lastRequest.fromFirstOccurrenceOf ("\r\n\r\n", false, false).trimCharactersAtStart ("\r\n");
        EXPECT (srv.lastRequest.startsWith ("POST /crash") && juce::JSON::parse (body)["module"].toString() == "The Void" && body == Crash::pending()[0].loadFileAsString(),
                "exactly the report file is POSTed, as JSON");
        // through the plug-in: off by default (no marker); on = a marker while open, gone when it closes cleanly
        Crash::pending()[0].deleteFile();
        {
            SolutionAudioProcessor p ("TheStage");
            EXPECT (! p.bizCrashOn() && Crash::runningFolder().getNumberOfChildFiles (juce::File::findFiles, "*.txt") == 0, "crash reports off: the plug-in leaves no files");
        }
        Settings on; on.crashReports = true; on.save();
        {
            SolutionAudioProcessor p ("TheStage");
            EXPECT (p.bizCrashOn() && Crash::marker (p.tsUid()).existsAsFile(), "crash reports on: a running marker while the plug-in is open");
        }
        EXPECT (Crash::runningFolder().getNumberOfChildFiles (juce::File::findFiles, "*.txt") == 0 && Crash::pending().isEmpty(), "closing cleanly: no marker, no report");
    }
    Settings::fileOverride() = juce::File(); Crash::folderOverride() = juce::File();
    dir.deleteRecursively();
}

static void testDiagnostics()
{
    std::printf ("Diagnostics: real counters + real system readings\n");
    const double fs = 48000.0;
    {
        SolutionAudioProcessor proc; proc.prepareToPlay (fs, 512);
        juce::MidiBuffer midi; juce::AudioBuffer<float> b (2, 512);
        for (int k = 0; k < 10; ++k) { fillSine (b, fs, 440.0, 0.2f, 0.0, k * 512); proc.processBlock (b, midi); }
        EXPECT (proc.diag.inputClips.load() == 0 && proc.diag.badSamples.load() == 0 && proc.diag.phaseEvents.load() == 0,
                "a clean sine must log no events (clips %u, bad %u, phase %u)", proc.diag.inputClips.load(), proc.diag.badSamples.load(), proc.diag.phaseEvents.load());
        fillSine (b, fs, 440.0, 1.2f, 0.0, 0); proc.processBlock (b, midi);
        EXPECT (proc.diag.inputClips.load() == 1, "input over 0 dBFS must be counted once per block (%u)", proc.diag.inputClips.load());
        fillSine (b, fs, 440.0, 0.2f, 0.0, 0); b.setSample (0, 100, std::numeric_limits<float>::quiet_NaN()); proc.processBlock (b, midi);
        bool finite = true; for (int ch = 0; ch < 2; ++ch) for (int i = 0; i < 512; ++i) finite = finite && std::isfinite (b.getSample (ch, i));
        EXPECT (proc.diag.badSamples.load() == 1 && finite, "NaN input must be counted and never reach the output");
        for (int k = 0; k < 120; ++k)       // ~1.3 s of left = -right
        {
            fillSine (b, fs, 300.0, 0.3f, 0.0, k * 512);
            b.copyFrom (1, 0, b, 0, 0, 512); b.applyGain (1, 0, 512, -1.0f);
            proc.processBlock (b, midi);
        }
        EXPECT (proc.diag.phaseEvents.load() >= 1, "sustained out-of-phase audio must be logged (%u)", proc.diag.phaseEvents.load());
    }
    {
        SolutionDiag::SystemMonitor monitor;
        auto s = monitor.getSnapshot();
        for (int waited = 0; waited < 5000 && (s.historyCpuPct.empty() || (int) s.coreLoadPct.size() != s.logicalCores); waited += 100)
        {
            juce::Thread::sleep (100);                 // first readings need two polls; a busy machine can be slow
            s = monitor.getSnapshot();
        }
        EXPECT (s.logicalCores > 0 && (int) s.coreLoadPct.size() == s.logicalCores, "per-core loads: %d of %d cores", (int) s.coreLoadPct.size(), s.logicalCores);
        bool inRange = true; for (auto v : s.coreLoadPct) inRange = inRange && v >= 0.0f && v <= 100.0f;
        EXPECT (inRange && std::isfinite (s.cpuTotalPct), "core loads must be real percentages");
        EXPECT (std::isfinite (s.ramUsedMb) && s.ramUsedMb > 0 && s.ramUsedMb <= s.ramTotalMb, "RAM used %.0f of %.0f MB", s.ramUsedMb, s.ramTotalMb);
        EXPECT (s.historyCpuPct.size() >= 1, "history must fill once a second");
        const auto csv = SolutionDiag::makeCsvReport (s, {}, {});
        const auto xml = juce::parseXML (SolutionDiag::makeXmlReport (s, {}, {}));
        EXPECT (csv.contains ("Core 1,") && xml != nullptr && xml->getChildByName ("System") != nullptr, "CSV/XML reports must be well-formed");
        std::printf ("  %s, %d cores, CPU %.0f%%, temp %s, RAM %.0f/%.0f MB, %d GPU(s)\n", s.cpuModel.toRawUTF8(), s.logicalCores, s.cpuTotalPct,
                     std::isfinite (s.cpuTempC) ? juce::String (s.cpuTempC, 1).toRawUTF8() : "n/a", s.ramUsedMb, s.ramTotalMb, (int) s.gpus.size());
    }
    std::printf ("  done\n");
}


//==============================================================================
// Headset over Wi-Fi (4 Dec 2026): position mapping, controls a headset may write, short code, token routes, moves and
// control changes from the page through the remote server into the right track.
static float realParam (SolutionAudioProcessor& p, const char* id) { auto* q = p.apvts.getParameter (id); return q->convertFrom0to1 (q->getValue()); }
static void runBlocks (SolutionAudioProcessor& p, float amp, int blocks)
{
    juce::MidiBuffer midi;
    static int phase = 0;
    for (int k = 0; k < blocks; ++k)
    {
        juce::AudioBuffer<float> b (2, 512);
        for (int i = 0; i < 512; ++i) { const float v = amp * std::sin ((float) (phase + i) * 2.0f * juce::MathConstants<float>::pi * 220.0f / 48000.0f); b.setSample (0, i, v); b.setSample (1, i, v); }
        phase += 512;
        p.processBlock (b, midi);
    }
}

static void testXrLink()
{
    std::printf ("== Headset over Wi-Fi (VR page on the local network)\n");
    namespace X = SolutionDSP::XrLink;
    {   // where a track sits around the listener, in metres (x right, y up, -z ahead), and back
        auto near = [] (X::Vec3 v, float x, float y, float z) { return std::abs (v.x - x) < 1e-3f && std::abs (v.y - y) < 1e-3f && std::abs (v.z - z) < 1e-3f; };
        EXPECT (near (X::toXyz (0, 0, 2), 0, 0, -2), "front, 2 m = straight ahead");
        EXPECT (near (X::toXyz (90, 0, 3), 3, 0, 0) && near (X::toXyz (-90, 0, 3), -3, 0, 0), "+90 = right, -90 = left");
        EXPECT (near (X::toXyz (180, 0, 1), 0, 0, 1), "180 = behind");
        EXPECT (near (X::toXyz (0, 90, 4), 0, 4, 0), "elevation 90 = straight up");
        EXPECT (near (X::toXyz (0, 0, 0.1f), 0, 0, -0.5f) && near (X::toXyz (0, 0, 99.0f), 0, 0, -40.0f), "distance clamped to the parameter's 0.5-40 m");
        int bad = 0;
        for (float az = -175.0f; az <= 180.0f; az += 25.0f)
            for (float el = -80.0f; el <= 80.0f; el += 20.0f)
                for (float d : { 0.5f, 1.3f, 2.0f, 7.5f, 40.0f })
                {
                    const auto v = X::toXyz (az, el, d); const auto p = X::toPolar (v.x, v.y, v.z);
                    float da = std::abs (p.az - az); da = std::min (da, 360.0f - da);
                    if (da > 0.01f || std::abs (p.el - el) > 0.01f || std::abs (p.dist - d) > 1e-3f) ++bad;
                }
        EXPECT (bad == 0, "round trip az / el / dist -> metres -> back (%d off)", bad);
        const auto up = X::toPolar (0, 3, 0);
        EXPECT (up.az == 0.0f && std::abs (up.el - 90.0f) < 1e-3f && std::abs (up.dist - 3.0f) < 1e-4f, "straight up keeps az 0");
        const auto p0 = X::toPolar (0, 0, 0), pf = X::toPolar (100, 0, 0), pn = X::toPolar (std::nanf (""), 0, 0);
        EXPECT (p0.dist == 0.5f && pf.dist == 40.0f && std::abs (pf.az - 90.0f) < 1e-3f && pn.dist == 2.0f && pn.az == 0.0f, "hand at the head / far away / NaN clamp safely");
    }
    {   // what a headset may write: the module's main controls + position, nothing else (no transport, presets, monitoring)
        EXPECT (X::allowed (ModuleId::Bunker, "bunker_sub") && X::allowed (ModuleId::Crate, "crate_beat_level") && X::allowed (ModuleId::PitWall, "pw_trim"), "main controls allowed");
        EXPECT (X::allowed (ModuleId::Void, "stage_azimuth") && X::allowed (ModuleId::Void, "stage_distance") && X::allowed (ModuleId::Void, "stage_width"), "position allowed on every module");
        EXPECT (! X::allowed (ModuleId::Bunker, "crate_beat_level") && ! X::allowed (ModuleId::Stage, "motion_on") && ! X::allowed (ModuleId::Crate, "safe_bounce")
                && ! X::allowed (ModuleId::Crate, "binaural_mode") && ! X::allowed (ModuleId::Stage, ""), "anything else refused");
        int missing = 0;
        for (const auto& [name, id] : modules)
        {
            SolutionAudioProcessor p (name);
            for (const auto& c : X::mainControls (id)) if (p.apvts.getParameter (c) == nullptr) { ++missing; std::printf ("  no parameter %s in %s\n", c.toRawUTF8(), name); }
            for (const auto& c : X::positionControls()) if (p.apvts.getParameter (c) == nullptr) ++missing;
        }
        EXPECT (missing == 0, "every main control on the headset panel is a real parameter (%d missing)", missing);
    }
    {   // the short code
        const auto c1 = X::makeShortCode(), c2 = X::makeShortCode();
        EXPECT (c1.length() == 8 && c1.containsOnly ("ABCDEFGHJKMNPQRSTUVWXYZ23456789") && c1 != c2, "8 characters, no look-alikes, random");
        EXPECT (X::normaliseCode ("ab2c-d3ef ") == "AB2CD3EF" && X::prettyCode ("AB2CD3EF") == "AB2C-D3EF", "typed code normalised (case, dash, spaces)");
        EXPECT (X::sameSecret ("ABC", "ABC") && ! X::sameSecret ("ABC", "ABD") && ! X::sameSecret ("", "") && ! X::sameSecret ("AB", "ABC"), "secret compare");
    }

    // Three tracks in one session; the first serves the headset page.
    SolutionAudioProcessor a ("TheStage"), b ("TheBunker"), c ("TheVoid");
    for (auto* p : { &a, &b, &c }) p->prepareToPlay (48000.0, 512);
    auto& bus = a.getRackBus();
    bus.slots[(size_t) a.getRackSlot()].trackName = "Lead Vocal"; bus.slots[(size_t) b.getRackSlot()].trackName = "808";
    a.remoteExecutor = [] (std::function<void()> fn) { fn(); };
    setParam (b, "stage_azimuth", 90.0f); setParam (b, "stage_distance", 3.0f); setParam (b, "stage_elevation", 0.0f);
    setParam (b, "bunker_sub", 4.0f);
    runBlocks (a, 0.0f, 2); runBlocks (b, 0.5f, 100); runBlocks (c, 0.0f, 100);     // ~1 s: b loud, c silent

    // Off by default: the phone remote can run without any headset route
    EXPECT (! a.xrLinkOn() && bus.xrServing.load() == 0, "headset link is off by default");
    EXPECT (a.startRemote ("127.0.0.1"), "remote started");
    {
        const int port0 = a.getRemote()->getPort();
        EXPECT (http (port0, "GET", "/vr").status == 404 && http (port0, "GET", "/x/0123456789abcdef0123456789abcdef/state").status == 404, "link off: /vr and /x/ answer 404");
        a.stopRemote();
    }

    EXPECT (a.xrLink (true, "127.0.0.1").startsWith ("OK:"), "headset link on");
    EXPECT (bus.xrServing.load() == 1, "the session knows a copy serves a headset");
    const int port = a.getRemote()->getPort();
    EXPECT (port == SolutionAudioProcessor::xrPort, "the headset port is the fixed one (%d) so the one-time browser setting keeps working", port);
    auto st = a.xrLinkState();
    const auto url = st["url"].toString(), tok = url.fromFirstOccurrenceOf ("/x/", false, false).upToFirstOccurrenceOf ("/", false, false);
    const auto path = "/x/" + tok + "/";
    EXPECT ((bool) st["on"] && tok.length() == 32 && st["shortUrl"].toString().endsWith (":" + juce::String (port) + "/vr"), "full link with a 128-bit token + short address");
    EXPECT (st["code"].toString().length() == 9 && st["code"].toString()[4] == '-' && st["origin"].toString() == "http://" + SolutionDSP::RemoteServer::findLanAddress() + ":" + juce::String (port), "code shown as XXXX-XXXX, origin for the browser setting");
    EXPECT (st["qr"].size() >= 21, "QR code for the link");

    EXPECT (http (port, "GET", "/x/0123456789abcdef0123456789abcdef/state").status == 404 && http (port, "GET", "/x/" + tok.substring (1) + "/state").status == 404, "wrong token = 404");
    EXPECT (http (port, "GET", "/x/" + tok).status == 302 && http (port, "GET", path).status == 200, "page served (redirect to the slash)");
    EXPECT (http (port, "GET", "/api/state", {}, tok).status == 401, "the headset token doesn't open the paired remote API");
    EXPECT (http (port, "POST", path + "cmd", R"({"cmd":"play"})").status == 404 && http (port, "POST", path + "transport", R"({"cmd":"play"})").status == 403, "no command route; play / stop refused while it's off (the default)");

    for (int i = 0; i < 4; ++i) { a.xrTick(); b.xrTick(); c.xrTick(); }       // every copy publishes its main controls
    a.xrScene();
    {
        const auto r = http (port, "GET", path + "state");
        const auto j = juce::JSON::parse (r.body);
        juce::var tb, ta, tc;
        if (auto* arr = j["tracks"].getArray()) for (auto& t : *arr) { const int sl = t["slot"]; if (sl == b.getRackSlot()) tb = t; if (sl == a.getRackSlot()) ta = t; if (sl == c.getRackSlot()) tc = t; }
        EXPECT (r.status == 200 && j["tracks"].size() == 3 && ! (bool) j["audio"], "scene lists the session's 3 tracks, no audio");
        EXPECT ((bool) ta["self"] && ta["name"].toString() == "Lead Vocal" && tb["name"].toString() == "808" && tb["module"].toString() == "The Bunker", "names, modules, which one serves");
        EXPECT (std::abs ((float) tb["x"] - 3.0f) < 0.01f && std::abs ((float) tb["z"]) < 0.01f && std::abs ((float) tb["az"] - 90.0f) < 0.1f, "real position: 3 m to the right (x %.3f z %.3f)", (float) tb["x"], (float) tb["z"]);
        EXPECT ((float) tb["lufs"] > -20.0f && (float) tc["lufs"] < -60.0f, "live levels: loud %.1f, silent %.1f LUFS", (float) tb["lufs"], (float) tc["lufs"]);
        bool sub = false;
        if (auto* arr = tb["controls"].getArray()) for (auto& k : *arr) if (k["id"].toString() == "bunker_sub" && std::abs ((float) k["value"] - 4.0f) < 0.05f && k["name"].toString().isNotEmpty()) sub = true;
        EXPECT (sub && tb["controls"].size() == X::mainControls (ModuleId::Bunker).size(), "the other track's main controls with their values");
        EXPECT (a.getRemote()->getXrClients() == 1, "one headset / browser counted");
    }

    // Grab and move another track: metres from the page -> that track's azimuth / elevation / distance
    const auto bs = juce::String (b.getRackSlot());
    EXPECT (http (port, "POST", path + "move", "{\"slot\":" + bs + ",\"x\":0,\"y\":0,\"z\":-5}").status == 200, "move accepted");
    b.pollSessionRequests();
    EXPECT (std::abs (realParam (b, "stage_azimuth")) < 0.2f && std::abs (realParam (b, "stage_distance") - 5.0f) < 0.05f && std::abs (realParam (b, "stage_elevation")) < 0.2f,
            "moved to 5 m straight ahead (az %.1f d %.2f)", realParam (b, "stage_azimuth"), realParam (b, "stage_distance"));
    http (port, "POST", path + "move", "{\"slot\":" + bs + ",\"x\":-2,\"y\":2,\"z\":0,\"end\":true}");
    b.pollSessionRequests();
    EXPECT (std::abs (realParam (b, "stage_azimuth") + 90.0f) < 0.2f && std::abs (realParam (b, "stage_elevation") - 45.0f) < 0.2f && std::abs (realParam (b, "stage_distance") - 2.83f) < 0.05f,
            "moved up-left (az %.1f el %.1f d %.2f)", realParam (b, "stage_azimuth"), realParam (b, "stage_elevation"), realParam (b, "stage_distance"));
    http (port, "POST", path + "move", "{\"slot\":" + juce::String (a.getRackSlot()) + ",\"x\":1,\"y\":0,\"z\":-1}");
    EXPECT (std::abs (realParam (a, "stage_azimuth") - 45.0f) < 0.2f && std::abs (realParam (a, "stage_distance") - 1.414f) < 0.02f, "the serving track itself moves too");
    http (port, "POST", path + "move", "{\"slot\":" + bs + ",\"x\":0,\"y\":0,\"z\":-500}");
    b.pollSessionRequests();
    EXPECT (std::abs (realParam (b, "stage_distance") - 40.0f) < 0.05f, "a throw past 40 m stops at 40 m");
    EXPECT (http (port, "POST", path + "move", "{\"slot\":" + bs + ",\"x\":1}").status == 400 && http (port, "POST", path + "move", R"({"x":1,"y":0,"z":1})").status == 400, "move without x / z or slot refused");
    {   int free = -1; for (int i = 0; i < SolutionDSP::RackLinkBus::maxSlots; ++i) if (! bus.slots[(size_t) i].active.load()) { free = i; break; }
        EXPECT (free >= 0 && http (port, "POST", path + "move", "{\"slot\":" + juce::String (free) + ",\"x\":1,\"y\":0,\"z\":1}").status == 404, "moving a track that isn't there = 404"); }

    // A full request queue on that track: the move waits, then goes through (newest position wins)
    for (int i = 0; i < SolutionDSP::RackSlot::maxRequests; ++i) a.requestParamOnSlot (b.getRackSlot(), "stage_width", 1.0f);
    http (port, "POST", path + "move", "{\"slot\":" + bs + ",\"x\":0,\"y\":0,\"z\":-1}");
    http (port, "POST", path + "move", "{\"slot\":" + bs + ",\"x\":0,\"y\":0,\"z\":-7}");
    a.xrScene();
    {   bool waiting = false; const auto j = juce::JSON::parse (http (port, "GET", path + "state").body);
        if (auto* arr = j["tracks"].getArray()) for (auto& t : *arr) if ((int) t["slot"] == b.getRackSlot()) waiting = (bool) t["pending"];
        EXPECT (waiting, "scene shows the move waiting"); }
    b.pollSessionRequests(); a.xrTick(); b.pollSessionRequests();
    EXPECT (std::abs (realParam (b, "stage_distance") - 7.0f) < 0.05f, "the waiting move arrives once there's room (d %.2f)", realParam (b, "stage_distance"));

    // The floating panel: main controls through the same path; anything else refused
    EXPECT (http (port, "POST", path + "param", "{\"slot\":" + bs + ",\"id\":\"bunker_sub\",\"value\":7.5}").status == 200, "control change accepted");
    b.pollSessionRequests();
    EXPECT (std::abs (realParam (b, "bunker_sub") - 7.5f) < 0.05f, "the other track's main control changed (%.2f)", realParam (b, "bunker_sub"));
    EXPECT (http (port, "POST", path + "param", "{\"slot\":" + bs + ",\"id\":\"motion_on\",\"value\":1}").status == 403
            && http (port, "POST", path + "param", "{\"slot\":" + bs + ",\"id\":\"crate_beat_level\",\"value\":0}").status == 403, "not a main control of that track = 403");
    EXPECT (http (port, "POST", path + "param", "{\"slot\":" + bs + ",\"id\":\"bunker_sub\"}").status == 400, "no value = 400");
    b.pollSessionRequests();
    EXPECT (realParam (b, "motion_on") < 0.5f, "refused change didn't happen");
    EXPECT (http (port, "POST", "/x/0123456789abcdef0123456789abcdef/param", "{\"slot\":" + bs + ",\"id\":\"bunker_sub\",\"value\":1}").status == 404, "wrong token can't write");

    // Short address + code
    EXPECT (http (port, "GET", "/vr").status == 200 && http (port, "GET", "/vr").body.contains ("HEADSET LINK"), "short address page");
    const auto code = st["code"].toString();
    const auto good = http (port, "POST", "/vr/code", "{\"code\":\"" + code.toLowerCase().removeCharacters ("-") + "\"}");
    EXPECT (good.status == 200 && juce::JSON::parse (good.body)["link"].toString() == path, "right code (any case, no dash) gives the link");
    for (int i = 0; i < 5; ++i) http (port, "POST", "/vr/code", R"({"code":"AAAA-AAAA"})");
    EXPECT (http (port, "POST", "/vr/code", "{\"code\":\"" + code + "\"}").status == 429, "5 wrong codes lock the form");
    EXPECT (a.xrNewCode().startsWith ("OK:"), "new code");
    const auto st2 = a.xrLinkState(); const auto tok2 = st2["url"].toString().fromFirstOccurrenceOf ("/x/", false, false).upToFirstOccurrenceOf ("/", false, false);
    EXPECT (tok2 != tok && http (port, "GET", path + "state").status == 404 && http (port, "GET", "/x/" + tok2 + "/state").status == 200, "new code: old link dead, new one works");
    EXPECT (http (port, "POST", "/vr/code", "{\"code\":\"" + st2["code"].toString() + "\"}").status == 200, "new code accepted (lock cleared)");

    // Off: the server it started stops, the session forgets
    EXPECT (a.xrLink (false).startsWith ("OK:") && ! a.xrLinkOn() && bus.xrServing.load() == 0, "headset link off");
    EXPECT (http (port, "GET", "/vr").status == 0, "server stopped with the link");

    {   // The Crate's phone link and the headset share one server: turning the phone link off keeps the headset working
        SolutionAudioProcessor d ("TheCrate"); d.prepareToPlay (48000.0, 512);
        EXPECT (d.cratePhoneLink (true).startsWith ("OK:"), "phone link on");
        EXPECT (d.xrLink (true).startsWith ("OK:"), "headset link on the same server");
        const auto u = d.xrLinkState()["url"].toString(); const int pd = d.getRemote()->getPort();
        d.xrScene();
        d.cratePhoneLink (false);
        EXPECT (d.getRemote()->isRunning() && http (pd, "GET", u.fromFirstOccurrenceOf (":" + juce::String (pd), false, false) + "state").status == 200, "phone link off, headset still served");
        d.xrLink (false);
        EXPECT (! d.getRemote()->isRunning(), "both off: the server they started stops");
    }
    std::printf ("  done\n");
}

//==============================================================================
// Headset play / stop (5 Dec 2026): the order (ARA playback controller -> The Crate's own clock -> Space if switched on),
// token + switch + rate limit on the server, requests across plug-in files through the process-wide board, and the state
// read back for the page's button.
struct FakeTransportTarget : SolutionDSP::XrLink::TransportTarget
{
    int slot = 0; bool ara = false, crate = false, crateLocate = true; void* window = nullptr;
    SolutionDSP::XrLink::TransportState host, own;
    std::vector<std::pair<int, double>> araCalls, crateCalls;
    int rackSlot() const override { return slot; }
    juce::String label() const override { return "fake " + juce::String (slot); }
    bool araPlayback() const override { return ara; }
    bool araDo (Op op, double s) override { araCalls.push_back ({ (int) op, s }); return true; }
    bool crateOwnClock() const override { return crate; }
    bool crateCanLocate() const override { return crateLocate; }
    bool crateDo (Op op, double v) override { crateCalls.push_back ({ (int) op, v }); return true; }
    SolutionDSP::XrLink::TransportState hostState() const override { return host; }
    SolutionDSP::XrLink::TransportState ownState() const override { return own; }
    void* hostWindow() const override { return window; }
};

struct BarPlayHead : juce::AudioPlayHead
{
    double ppq = 0, bpm = 120; bool playing = false;
    juce::Optional<PositionInfo> getPosition() const override
    {
        PositionInfo p; p.setIsPlaying (playing); p.setPpqPosition (ppq); p.setBpm (bpm); p.setTimeInSeconds (ppq * 60.0 / bpm);
        p.setTimeSignature (juce::AudioPlayHead::TimeSignature { 4, 4 }); return p;
    }
};

static void testXrTransport()
{
    std::printf ("== Headset play / stop\n");
    namespace X = SolutionDSP::XrLink;
    using Op = X::TransportTarget::Op;
    {   // commands, bars, the rate limit
        EXPECT (X::parseTransport ("play") == X::TransportCmd::play && X::parseTransport ("start") == X::TransportCmd::toStart && X::parseTransport ("PLAY") == X::TransportCmd::none
                && X::parseTransport ("record") == X::TransportCmd::none, "commands: play / stop / toggle / start / barBack / barForward only (no record)");
        EXPECT (X::barOf (0, 4) == 1 && X::barOf (17, 4) == 5 && X::beatOf (17, 4) == 2 && X::barOf (15.9999999, 4) == 5 && X::barOf (6, 3) == 3, "bar / beat from the play head");
        EXPECT (std::abs (X::barToSeconds (6, 4, 120) - 10.0) < 1e-9 && X::barToSeconds (1, 4, 90) == 0.0, "bar 6 at 120 BPM 4/4 = 10 s");
        X::TransportState st; st.hasBar = true; st.ppq = 17;
        EXPECT (X::locateBar (X::TransportCmd::barForward, st) == 6 && X::locateBar (X::TransportCmd::barBack, st) == 4 && X::locateBar (X::TransportCmd::toStart, st) == 1, "locate: bar +- 1, start = bar 1");
        st.ppq = 1; EXPECT (X::locateBar (X::TransportCmd::barBack, st) == 1, "never before bar 1");
        X::RateLimit rl; int ok = 0;
        for (juce::uint32 t = 1000; t < 3000; t += 50) ok += rl.allow (t) ? 1 : 0;     // a stuck button: 40 tries in 2 s
        EXPECT (ok == 10, "a stuck button: at most 5 a second (%d of 40 in 2 s)", ok);
        X::RateLimit r2; EXPECT (r2.allow (100) && ! r2.allow (200) && r2.allow (260), "150 ms between presses");
    }
    {   // the order
        FakeTransportTarget a, b, c; a.slot = 1; b.slot = 2; c.slot = 3;
        auto pick = [&] (int focus, bool space, bool supported) { return X::plan ({ &a, &b, &c }, focus, space, supported); };
        EXPECT (pick (-1, true, true).route == X::Route::none && pick (-1, false, true).why.contains ("ARA slot"), "nothing can play: says why, plainly");
        c.crate = true;
        EXPECT (pick (-1, true, true).route == X::Route::crate && pick (-1, true, true).target == &c, "The Crate's own clock before Space");
        b.ara = true;
        auto p = pick (-1, true, true);
        EXPECT (p.route == X::Route::ara && p.target == &b && p.text.contains ("ARA"), "ARA's playback controller first");
        a.ara = true;
        EXPECT (pick (-1, false, false).target == &a && pick (2, false, false).target == &b, "the track in front of the headset first");
        a.ara = b.ara = false; c.crate = false;
        EXPECT (pick (-1, true, false).why.contains ("Windows only") && pick (-1, true, true).why.contains ("window once"), "Space: Windows only, and needs the DAW's window");
        int dummy = 0; b.window = &dummy;
        EXPECT (pick (-1, true, true).route == X::Route::space && pick (-1, true, true).target == &b, "Space when switched on and the DAW's window is known");
        EXPECT (pick (-1, false, true).route == X::Route::none, "Space never without its switch (off by default)");

        // carrying it out
        int presses = 0; void* pressedIn = nullptr;
        auto press = [&] (void* w, juce::String&) { ++presses; pressedIn = w; return true; };
        bool ok = false;
        X::TransportState stopped; stopped.known = true; stopped.hasBar = true; stopped.ppq = 17; stopped.bpm = 120; stopped.beatsPerBar = 4;
        X::TransportState playing = stopped; playing.playing = true;
        auto sp = pick (-1, true, true);
        EXPECT (X::run (sp, X::TransportCmd::play, stopped, press, ok).contains ("Pressed Space") && ok && presses == 1 && pressedIn == &dummy, "Space: play when stopped presses once, in the DAW's window");
        X::run (sp, X::TransportCmd::play, playing, press, ok);
        EXPECT (presses == 1 && ok, "play while it plays: no press (Space would stop it)");
        X::run (sp, X::TransportCmd::stop, X::TransportState {}, press, ok);
        EXPECT (presses == 1, "stop while we can't see the play head: no press (it would start a stopped DAW)");
        X::run (sp, X::TransportCmd::toggle, playing, press, ok);
        EXPECT (presses == 2, "toggle while playing presses (stop)");
        EXPECT (X::run (sp, X::TransportCmd::toStart, playing, press, ok).contains ("Space can only play / stop") && ! ok && presses == 2, "Space can't go back to the start: says so");
        b.window = nullptr; b.ara = true;
        auto ap = pick (-1, false, false);
        X::run (ap, X::TransportCmd::toggle, stopped, press, ok);
        X::run (ap, X::TransportCmd::toggle, playing, press, ok);
        X::run (ap, X::TransportCmd::barForward, stopped, press, ok);
        X::run (ap, X::TransportCmd::toStart, stopped, press, ok);
        EXPECT (b.araCalls.size() == 4 && b.araCalls[0].first == (int) Op::start && b.araCalls[1].first == (int) Op::stop
                && b.araCalls[2].first == (int) Op::locate && std::abs (b.araCalls[2].second - 10.0) < 1e-9 && b.araCalls[3].second == 0.0,
                "ARA: toggle by the real state, bar 5 -> 6 = 10 s, start = 0 s");
        b.ara = false; c.crate = true; c.crateLocate = false;
        auto cp = pick (-1, false, false);
        EXPECT (X::run (cp, X::TransportCmd::toStart, stopped, press, ok).contains ("CUE") && c.crateCalls.empty(), "DJ decks: no locate from the headset, says why");
        c.crateLocate = true; X::run (cp, X::TransportCmd::barBack, stopped, press, ok);
        EXPECT (c.crateCalls.size() == 1 && c.crateCalls[0].first == (int) Op::locate && std::abs (c.crateCalls[0].second - 12.0) < 1e-9, "The Crate: bar 5 -> 4 = beat 12");
    }

    // Through the plug-ins: The Stage serves the headset, The Crate runs on its own clock
    SolutionAudioProcessor a ("TheStage"), c ("TheCrate");
    for (auto* p : { &a, &c }) p->prepareToPlay (48000.0, 512);
    a.remoteExecutor = [] (std::function<void()> fn) { fn(); };
    BarPlayHead ph; a.setPlayHead (&ph);
    auto tick = [&] { for (auto* p : { &a, &c }) p->xrTick(); };
    EXPECT (! a.xrTransportOn() && ! a.xrSpaceOn(), "headset play / stop and Space are off by default");
    EXPECT (a.xrLink (true, "127.0.0.1").startsWith ("OK:"), "headset link on");
    const int port = a.getRemote()->getPort();
    const auto path = a.xrLinkState()["url"].toString().fromFirstOccurrenceOf (":" + juce::String (port), false, false);
    auto tp = [&] (const juce::String& cmd) { juce::Thread::sleep (210); return http (port, "POST", path + "transport", "{\"cmd\":\"" + cmd + "\"}"); };
    auto state = [&] { a.xrScene(); return juce::JSON::parse (http (port, "GET", path + "state").body)["transport"]; };
    EXPECT (tp ("play").status == 403 && ! (bool) state()["on"] && state()["route"].toString() == "off", "link on, play / stop still off: 403");
    EXPECT (a.xrTransportSet (true).startsWith ("OK:"), "HEADSET PLAY / STOP on");
    EXPECT (http (port, "POST", "/x/0123456789abcdef0123456789abcdef/transport", R"({"cmd":"play"})").status == 404, "wrong token can't play");
    EXPECT (tp ("record").status == 400 && tp ("").status == 400, "unknown command = 400");
    runBlocks (a, 0.0f, 2); tick();
    EXPECT (tp ("play").status == 202, "accepted");
    EXPECT (http (port, "POST", path + "transport", R"({"cmd":"play"})").status == 429, "a second press 0 ms later = 429");
    auto st = state();
    EXPECT (st["route"].toString() == "none" && st["why"].toString().contains ("ARA slot") && st["last"].toString().contains ("Nothing here can start"), "no way to play yet: the page says why (%s)", st["last"].toString().toRawUTF8());

    // the host's play head is the truth the button shows
    // "known" means the DAW ran audio through us in the last 1.5 s, so read the page right after a block (a slow test machine
    // can take longer than that over the ticks in between - in a DAW blocks never stop while it plays)
    ph.playing = true; ph.ppq = 17.0; tick();
    for (int tries = 0; tries < 5; ++tries) { runBlocks (a, 0.0f, 1); st = state(); if ((bool) st["known"]) break; }
    EXPECT ((bool) st["known"] && (bool) st["playing"] && (int) st["bar"] == 5 && (int) st["beat"] == 2 && st["source"].toString() == "daw", "playing, bar 5 beat 2 - from the host's play head (%s)", juce::JSON::toString (st, true).toRawUTF8());
    ph.playing = false; tick(); runBlocks (a, 0.0f, 1);
    EXPECT (! (bool) state()["playing"], "stopped: the button follows the DAW");

    // The Crate on its own clock (A/B lock, DAW stopped): STOP holds it, PLAY runs it, START goes back - through the board
    auto lock = std::make_unique<juce::DynamicObject>(); lock->setProperty ("bars", 4); lock->setProperty ("startBar", 3);
    EXPECT (c.crateLoopSet (SolutionAudioProcessor::crateLoopLock, juce::var (lock.release())).startsWith ("OK:"), "Crate: A/B lock on bars 3-6");
    runBlocks (c, 0.0f, 4); tick();
    st = state();
    EXPECT (st["route"].toString() == "crate" && st["via"].toString().contains ("The Crate") && (bool) st["playing"] && (bool) st["locate"], "route: The Crate's own clock, running");
    const double ppq0 = c.crateOwnPpq.load();
    EXPECT (ppq0 >= 8.0 && ppq0 < 24.0, "its clock runs in the locked bars (ppq %.2f)", ppq0);
    EXPECT (tp ("stop").status == 202, "stop accepted");
    EXPECT (! c.crateClockHeld.load(), "nothing happens in The Crate until it picks the request up on its own timer");
    tick();
    EXPECT (c.crateClockHeld.load(), "The Crate picked it up: held");
    const double ppq1 = c.crateOwnPpq.load(); runBlocks (c, 0.0f, 20);
    EXPECT (std::abs (c.crateOwnPpq.load() - ppq1) < 1e-9, "held: its clock doesn't move");
    tick(); st = state();
    EXPECT (! (bool) st["playing"] && st["source"].toString() == "crate" && (int) st["bar"] >= 3, "the button shows STOPPED, from The Crate's own clock (bar %d)", (int) st["bar"]);
    EXPECT (tp ("play").status == 202, "play accepted"); tick();
    runBlocks (c, 0.0f, 20);
    EXPECT (! c.crateClockHeld.load() && c.crateOwnPpq.load() > ppq1 + 0.3, "playing again: the clock moves (%.2f -> %.2f)", ppq1, c.crateOwnPpq.load());
    EXPECT (tp ("start").status == 202, "start accepted"); tick(); runBlocks (c, 0.0f, 1);
    EXPECT (c.crateOwnPpq.load() < 8.0 + 0.3, "back to the start of the locked bars (ppq %.2f)", c.crateOwnPpq.load());
    c.crateLoopSet (SolutionAudioProcessor::crateLoopOff, {}); runBlocks (c, 0.0f, 1); tick();

    // ARA in another plug-in file: a board entry from another rack (another .vst3 in the same DAW) with ARA playback
    auto* board = SolutionDSP::XrBoard::board();
    EXPECT (board != nullptr, "the process-wide board is there");
    if (board != nullptr)
    {
        auto* e = SolutionDSP::XrBoard::claim (*board, 0x5eed1234ull);
        EXPECT (e != nullptr, "a place on the board");
        if (e != nullptr)
        {
            e->bus.store (0xabcdefull); e->slot.store (0); e->caps.store (SolutionDSP::XrBoard::capAra); SolutionDSP::XrBoard::setLabel (*e, "The Pit Wall on Lead Vocal");
            e->beatMs.store (juce::Time::getMillisecondCounter());
            ph.ppq = 17.0; runBlocks (a, 0.0f, 1); tick();
            st = state();
            EXPECT (st["route"].toString() == "ara" && st["via"].toString().contains ("The Pit Wall on Lead Vocal"), "route: ARA in the other plug-in file (%s)", st["via"].toString().toRawUTF8());
            const int s0 = e->reqSeq.load();
            tp ("play");
            EXPECT (e->reqSeq.load() == s0 + 1 && e->reqRoute.load() == 1 && e->reqOp.load() == 0, "play went to that plug-in's mailbox: requestStartPlayback");
            tp ("barForward");
            EXPECT (e->reqOp.load() == 2 && std::abs (e->reqValue.load() - 10.0) < 1e-6, "bar 5 -> 6: requestSetPlaybackPosition (10 s at 120 BPM, %.3f)", e->reqValue.load());
            e->beatMs.store (juce::Time::getMillisecondCounter() - 5000u);
            EXPECT (state()["route"].toString() == "none", "a plug-in that stopped answering (unloaded / crashed) is dropped after 2 s");
            SolutionDSP::XrBoard::release (e, 0x5eed1234ull);
        }
    }

    // Space in the DAW (Windows, off by default) - driven with a fake key press here
    int presses = 0; void* pressedIn = nullptr; int win = 0;
    a.xrPressSpace = [&] (void* w, juce::String&) { ++presses; pressedIn = w; return true; };
    a.xrSpaceSupported = true;
    EXPECT (a.xrSpaceSet (true).startsWith ("OK:") && state()["why"].toString().contains ("window once"), "Space on, no DAW window known yet: says to open a plug-in window once");
    a.xrNoteHostWindow (&win); tick();
    EXPECT (state()["route"].toString() == "space" && ! (bool) state()["locate"], "route: Space in the DAW's window (no locate)");
    ph.playing = false; runBlocks (a, 0.0f, 1); tp ("play");
    EXPECT (presses == 1 && pressedIn == &win, "play while stopped: one Space in the DAW's window");
    ph.playing = true; runBlocks (a, 0.0f, 1); tp ("play");
    EXPECT (presses == 1 && state()["last"].toString().contains ("Already playing"), "play while playing: nothing pressed");
    tp ("stop");
    EXPECT (presses == 2, "stop while playing: Space");
    juce::Thread::sleep (1600);
    EXPECT (! (bool) state()["known"] && ! (bool) state()["playing"], "no audio through the plug-in for 1.5 s: the play head is unknown, never guessed");
    tp ("stop");
    EXPECT (presses == 2, "stop with an unknown play head: nothing pressed");
    a.xrSpaceSet (false); tick();
    EXPECT (state()["route"].toString() == "none", "Space off again: gone");

    a.xrTransportSet (false);
    EXPECT (tp ("play").status == 403, "switched off: 403");
    a.xrLink (false);
    a.setPlayHead (nullptr);
    std::printf ("  done\n");
}

// SUITE_XR_SERVE=<seconds>: serve the headset page from three live tracks for the headless browser test (tests/ui_xr_page.py).
// The page comes from SOLUTION_UI_DIR (the repo's UI folder). Prints "XR_PATH <path> PORT <port> SLOTS a b c".
static int serveXr (int seconds)
{
    SolutionAudioProcessor a ("TheStage"), b ("TheBunker"), c ("TheCrate");
    for (auto* p : { &a, &b, &c }) p->prepareToPlay (48000.0, 512);
    auto& bus = a.getRackBus();
    bus.slots[(size_t) a.getRackSlot()].trackName = "Lead Vocal"; bus.slots[(size_t) b.getRackSlot()].trackName = "808 Bass"; bus.slots[(size_t) c.getRackSlot()].trackName = "Beat";
    setParam (a, "stage_azimuth", -30.0f); setParam (a, "stage_distance", 2.0f);
    setParam (b, "stage_azimuth", 60.0f); setParam (b, "stage_elevation", 10.0f); setParam (b, "stage_distance", 3.0f);
    setParam (c, "stage_azimuth", -100.0f); setParam (c, "stage_distance", 4.0f);
    std::mutex m; std::vector<std::function<void()>> q;
    a.remoteExecutor = [&] (std::function<void()> fn) { const std::lock_guard<std::mutex> l (m); q.push_back (std::move (fn)); };
    // SUITE_XR_ALL=1 listens on every interface too, so the test can also open the page from the LAN address (not a secure page)
    if (! a.xrLink (true, std::getenv ("SUITE_XR_ALL") != nullptr ? juce::String() : juce::String ("127.0.0.1")).startsWith ("OK:")) { std::printf ("XR_FAIL\n"); return 1; }
    const auto url = a.xrLinkState()["url"].toString();
    std::printf ("XR_PATH /x/%s PORT %d SLOTS %d %d %d CODE %s ORIGIN %s\n", url.fromFirstOccurrenceOf ("/x/", false, false).toRawUTF8(), a.getRemote()->getPort(),
                 a.getRackSlot(), b.getRackSlot(), c.getRackSlot(), a.xrLinkState()["code"].toString().toRawUTF8(), a.xrLinkState()["origin"].toString().toRawUTF8());
    std::fflush (stdout);
    const auto until = juce::Time::getMillisecondCounter() + (juce::uint32) seconds * 1000u;
    while (juce::Time::getMillisecondCounter() < until)
    {
        std::vector<std::function<void()>> now; { const std::lock_guard<std::mutex> l (m); now.swap (q); }
        for (auto& fn : now) fn();
        if (auto* ctl = std::getenv ("SUITE_XR_CTL"))
        {   // the browser test switches things on mid-run: "transport" = HEADSET PLAY / STOP on, "lock" = The Crate's A/B lock (own clock)
            const juce::File f (juce::String::fromUTF8 (ctl));
            if (f.existsAsFile())
            {
                const auto what = f.loadFileAsString(); f.deleteFile();
                if (what.contains ("transport")) a.xrTransportSet (true);
                if (what.contains ("lock")) { auto o = std::make_unique<juce::DynamicObject>(); o->setProperty ("bars", 4); o->setProperty ("startBar", 3); c.crateLoopSet (SolutionAudioProcessor::crateLoopLock, juce::var (o.release())); }
            }
        }
        runBlocks (a, 0.1f, 2); runBlocks (b, 0.5f, 2); runBlocks (c, 0.02f, 2);
        for (auto* p : { &a, &b, &c }) { p->pollSessionRequests(); p->xrTick(); }
        juce::Thread::sleep (20);
    }
    a.xrLink (false);
    return 0;
}

int main()
{
    juce::ScopedJuceInitialiser_GUI juceInit;
    if (auto* xs = std::getenv ("SUITE_XR_SERVE")) return serveXr (std::atoi (xs));
    if (std::getenv ("SUITE_ONLY_XR") != nullptr)        // quick run of the headset checks only
    {
        testXrLink(); testXrTransport();
        std::printf ("\n%d checks, %d failed\n", checks, failures);
        return failures == 0 ? 0 : 1;
    }
    testEngines();
    testProcessorState();
    testPresets();
    testMetering();
    testLatencyAndCeiling();
    testRackLink();
    testRoomCorrection();
    testBinaural();
    testMixAssistant();
    testStemFocus();
    testNeuralCharacter();
    testRemote();
    testModeNotchSwitch();
    testProTricks();
    testListeningRooms();
    testUnmask();
    testAutoAlign();
    testSafeBounce();
    testStageEngine();
    testDqs();
    testInfraLift();
    testLookaheadAndLearn();
    testDcGuard();
    testDialogueAndTransients();
    testVoiceParser();
    testHeadTracking();
    testNetworkOffload();
    testEditHistory();
    testAutoSafe();
    testBunkerCore();
    testAnchorCore();
    testAetherCore();
    testMosaicCore();
    testVoidCore();
    testOrbitCore();
    testMatrix();
    testLandCore();
    testBridgeHosting();
    testSidechainLink();
    testSkinStore();
    testFoley();
    testSpatialOutput();
    testToneAnalyzer();
    testAiAnalyzeCinema();
    testDiagnostics();
    testCrate();
    testCrateLibrary();
    testCrateStems();
    testCrateAIStems();
    testUnit3D();
    testPitWallPlates();
    testSleepAndLoad();
    testCrateStructure();
    testCrateVersions();
    testCrateClipAudio();
    testCrateDj();
    testCrateLive();
    testCrateLivePlugin();
    testCrateSession();
    testCrateAlign();
    testPitWallCore();
    testPitWallFiles();
    testPitWallPlugin();
    testAraClips();
    testClipTools();
    testTimeSavers();
    testLoftCore();
    testInnerspaceCore();
    testSpeakerSetsAndAtmos();
    testBusiness();
    testXrLink();
    testXrTransport();
    std::printf ("\n%d checks, %d failed\n", checks, failures);
    return failures == 0 ? 0 : 1;
}
