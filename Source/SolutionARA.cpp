#include "SolutionARA.h"

#if JucePlugin_Enable_ARA
namespace SolutionARA
{
using namespace SolutionDSP;

// JUCE's look-ahead reader fetches whole 32k-sample chunks, so the clip's last chunk asks for samples past its end. The ARA rules
// say a read must stay inside the audio source, and a strict DAW refuses the whole request - the end of every clip then played
// as silence or leftover junk. This sits in between: only the part that exists is asked for, the rest is silence.
class ClampedReader final : public juce::AudioFormatReader
{
public:
    explicit ClampedReader (std::unique_ptr<juce::AudioFormatReader> r) : juce::AudioFormatReader (nullptr, r->getFormatName()), src (std::move (r))
    {
        sampleRate = src->sampleRate; bitsPerSample = src->bitsPerSample; lengthInSamples = src->lengthInSamples;
        numChannels = src->numChannels; usesFloatingPointData = src->usesFloatingPointData;
    }
    bool readSamples (int* const* dest, int numDestChannels, int destOffset, juce::int64 start, int n) override
    {
        clearSamplesBeyondAvailableLength (dest, numDestChannels, destOffset, start, n, lengthInSamples);
        const juce::int64 a = juce::jmax ((juce::int64) 0, start), e = juce::jmin (lengthInSamples, start + n);
        if (a > start) for (int c = 0; c < numDestChannels; ++c) if (dest[c] != nullptr) juce::zeromem (dest[c] + destOffset, sizeof (int) * (size_t) juce::jmin ((juce::int64) n, a - start));
        if (e <= a) return true;                                             // nothing of the clip in this range: silence is right
        return src->readSamples (dest, numDestChannels, destOffset + (int) (a - start), a, (int) (e - a));
    }
private:
    std::unique_ptr<juce::AudioFormatReader> src;
};

static juce::String nameOf (const juce::ARAPlaybackRegion* r)
{
    if (const char* n = r->getName()) if (*n) return juce::String::fromUTF8 (n);
    const auto* src = r->getAudioModification()->getAudioSource();
    if (const char* n = src->getName()) if (*n) return juce::String::fromUTF8 (n);
    return "Clip";
}

// ================================================================ playback
void PlaybackRenderer::prepareToPlay (double sampleRate, int maximumSamplesPerBlock, int numChannels, juce::AudioProcessor::ProcessingPrecision,
                                      AlwaysNonRealtime alwaysNonRealtime)
{
    fs = sampleRate; maxBlock = juce::jmax (16, maximumSamplesPerBlock); chans = juce::jmax (1, numChannels);
    buffered = alwaysNonRealtime == AlwaysNonRealtime::no;
    tmp.setSize (2, maxBlock);
    readers.clear();
    for (auto* r : getPlaybackRegions())
    {
        auto* src = r->getAudioModification()->getAudioSource();
        if (readers.count (src)) continue;
        auto rd = std::make_unique<juce::ARAAudioSourceReader> (src);
        if (buffered) readers[src] = std::make_unique<juce::BufferingAudioReader> (new ClampedReader (std::move (rd)), *readThread, juce::jmax (4 * maxBlock, (int) (2.0 * fs)));
        else readers[src] = std::move (rd);
    }
    const auto& rs = getPlaybackRegions();
    regs.assign (rs.size(), {}); regReader.assign (rs.size(), nullptr); glides.assign (rs.size(), {});
}

void PlaybackRenderer::releaseResources() { readers.clear(); }

bool PlaybackRenderer::processBlock (juce::AudioBuffer<float>& buffer, juce::AudioProcessor::Realtime realtime, const juce::AudioPlayHead::PositionInfo& pos) noexcept
{
    const int n = buffer.getNumSamples(), outCh = juce::jmin (chans, buffer.getNumChannels());
    const juce::ScopedTryReadLock lock (spec.processLock);
    if (! lock.isLocked() || ! pos.getIsPlaying() || n > tmp.getNumSamples())
    {   // the host is editing the document / stopped: silence (the clips are what this track plays)
        for (int c = 0; c < buffer.getNumChannels(); ++c) juce::FloatVectorOperations::clear (buffer.getWritePointer (c), n);
        return true;
    }
    const auto& rs = getPlaybackRegions<Region>();
    const size_t count = juce::jmin (rs.size(), regs.size());
    const bool gainOn = applyGain.load (std::memory_order_relaxed);
    int skipped = 0;
    for (size_t i = 0; i < count; ++i)
    {
        auto* r = rs[i]; auto* src = r->getAudioModification()->getAudioSource();
        const auto song = r->getSampleRange (fs, juce::ARAPlaybackRegion::IncludeHeadAndTail::no);
        auto& g = regs[i];
        g.songStart = song.getStart(); g.songEnd = song.getEnd();
        g.srcStart = r->getStartInAudioModificationSamples();
        g.songEnd = juce::jmin (g.songEnd, g.songStart + (r->getEndInAudioModificationSamples() - g.srcStart));   // no stretching: same length
        g.channels = (int) src->getChannelCount();
        const auto it = readers.find (src);
        regReader[i] = it != readers.end() ? it->second.get() : nullptr;
        g.playable = regReader[i] != nullptr && std::abs (src->getSampleRate() - fs) < 0.5;
        g.gain = gainOn && r->state.load (std::memory_order_relaxed) == 1 ? juce::Decibels::decibelsToGain (r->gainDb.load (std::memory_order_relaxed)) : 1.0f;
        if (! g.playable) ++skipped;
        // live: never wait (the reading thread stays ~2 s ahead). Bounce / offline: wait for the audio - that thread naps up to 100 ms
        // when its buffer is full, so a 100 ms wait could lose the race and drop a piece of the clip from the bounce (10 s cap: never hangs)
        if (auto* b = dynamic_cast<juce::BufferingAudioReader*> (regReader[i])) b->setReadTimeout (realtime == juce::AudioProcessor::Realtime::no ? 10000 : 0);
    }
    unplayable.store (skipped, std::memory_order_relaxed);
    for (size_t i = count; i < regs.size(); ++i) { regs[i].songStart = regs[i].songEnd = 0; regReader[i] = nullptr; }   // fewer clips than prepared for
    const juce::int64 t0 = pos.getTimeInSamples().orFallback (0);
    const auto read = [this] (int k, juce::AudioBuffer<float>& dest, int at, int cnt, juce::int64 srcPos)
    { auto* rd = regReader[(size_t) k]; return rd != nullptr && rd->read (&dest, at, cnt, srcPos, true, true); };
    for (int c = outCh; c < buffer.getNumChannels(); ++c) juce::FloatVectorOperations::clear (buffer.getWritePointer (c), n);
    return AraClips::renderBlock (buffer, outCh, t0, n, regs, read, glides, tmp);   // regs was sized in prepare: no allocation here
}

void EditorView::doNotifySelection (const ARA::PlugIn::ViewSelection* sel) noexcept
{
    juce::ARAEditorView::doNotifySelection (sel);
    std::set<const juce::ARAPlaybackRegion*> s;
    if (sel != nullptr) for (auto* r : sel->getEffectivePlaybackRegions()) s.insert (static_cast<const juce::ARAPlaybackRegion*> (r));
    spec.setSelection (std::move (s));
}

// ================================================================ document controller
DocumentController::DocumentController (const ARA::PlugIn::PlugInEntry* entry, const ARA::ARADocumentControllerHostInstance* instance)
    : juce::ARADocumentControllerSpecialisation (entry, instance)
{
    startTimerHz (10);
}

DocumentController::~DocumentController()
{
    stopTimer(); token.reset();
    pool.removeAllJobs (true, 10000);
    const std::lock_guard<std::mutex> g (resM); results.clear();      // readers die here, on the message thread
}

juce::ARAPlaybackRegion* DocumentController::doCreatePlaybackRegion (juce::ARAAudioModification* m, ARA::ARAPlaybackRegionHostRef h) noexcept
{
    auto* r = new Region (m, h); alive.insert (r); dirty = true; return r;
}

void DocumentController::doUpdateAudioSourceContent (juce::ARAAudioSource* s, juce::ARAContentUpdateScopes scope)
{
    if (scope.affectSamples()) { ++sourceGen[s]; dirty = true; ++editGen; }
}

void DocumentController::didEnableAudioSourceSamplesAccess (juce::ARAAudioSource* s, bool enable)
{   // a clip that couldn't be read before access was given gets measured now
    if (! enable) return;
    for (auto* cr : alive) if (cr->getAudioModification()->getAudioSource() == s) { auto* r = const_cast<Region*> (static_cast<const Region*> (cr)); if (r->state.load() < 0) r->measuredKey = 0; }
    dirty = true;
}

juce::uint64 DocumentController::clipKey (const juce::ARAPlaybackRegion* r, const DocumentController& dc)
{
    const auto* src = r->getAudioModification()->getAudioSource();
    const auto it = dc.sourceGen.find (src);
    juce::uint64 h = 1469598103934665603ull;
    auto mix = [&h] (juce::uint64 v) { h ^= v + 0x9e3779b97f4a7c15ull + (h << 6) + (h >> 2); };
    mix ((juce::uint64) (juce::pointer_sized_uint) src); mix ((juce::uint64) (it != dc.sourceGen.end() ? it->second : 0));
    mix ((juce::uint64) r->getStartInAudioModificationSamples()); mix ((juce::uint64) r->getEndInAudioModificationSamples());
    mix ((juce::uint64) src->getSampleCount()); mix ((juce::uint64) src->getChannelCount()); mix ((juce::uint64) std::llround (src->getSampleRate()));
    return h;
}

void DocumentController::setPitParams (const PitWallCore::Params& p)
{
    wantsGains = true;
    juce::uint64 h = 0;
    for (float v : { p.targetDb, p.ceilingDb, p.gateDb, p.trimDb }) h = h * 1000003ull + (juce::uint64) std::llround ((double) v * 100.0 + 100000.0);
    if (h != pitHash) { pitHash = h; pitParams = p; dirty = true; }
}

void DocumentController::measureDirty()
{
    if (! wantsGains) return;
    for (auto* cr : alive)
    {
        auto* r = const_cast<Region*> (static_cast<const Region*> (cr));
        const juce::uint64 key = clipKey (r, *this) ^ (pitHash * 0x100000001b3ull);
        if (key == r->measuredKey || key == r->pendingKey) continue;
        auto* src = r->getAudioModification()->getAudioSource();
        const juce::int64 a = r->getStartInAudioModificationSamples(), e = r->getEndInAudioModificationSamples();
        const double rate = src->getSampleRate(); const int ch = (int) src->getChannelCount();
        if (e - a > (juce::int64) (rate * 1200.0)) { r->state = -1; r->note = "over 20 minutes"; r->measuredKey = key; continue; }
        r->pendingKey = key;
        auto reader = std::make_shared<juce::ARAAudioSourceReader> (src);      // made here (message thread), read on the pool thread
        const auto p = pitParams;
        pool.addJob ([this, r, key, reader, a, e, rate, ch, p, alivePtr = std::weak_ptr<int> (token)] () mutable
        {
            if (alivePtr.expired()) return;
            Result res; res.region = r; res.key = key;
            juce::AudioBuffer<float> clip;
            const AraClips::ReadFn read = [&reader] (juce::AudioBuffer<float>& d, int at, int n, juce::int64 pos) { return reader->isValid() && reader->read (&d, at, n, pos, true, true); };
            if (AraClips::readClip (read, a, e - a, ch, rate, clip)) { res.gainDb = AraClips::clipGainDb (clip, rate, p); res.state = 1; }
            else { res.state = -1; res.note = "can't read it yet"; }
            res.keep = std::move (reader);                                        // the reader is let go on the message thread
            post (std::move (res));
        });
    }
}

void DocumentController::readClip (juce::ARAPlaybackRegion* r, VocalDone done)
{
    auto* src = r->getAudioModification()->getAudioSource();
    const juce::int64 a = r->getStartInAudioModificationSamples(), e = r->getEndInAudioModificationSamples();
    const double rate = src->getSampleRate(); const int ch = (int) src->getChannelCount();
    const double startSec = r->getStartInPlaybackTime();
    const auto name = nameOf (r);
    auto reader = std::make_shared<juce::ARAAudioSourceReader> (src);
    pool.addJob ([this, reader, a, e, rate, ch, startSec, name, done, alivePtr = std::weak_ptr<int> (token)] () mutable
    {
        if (alivePtr.expired()) return;
        Result res; res.done = done; res.fs = rate; res.startSec = startSec; res.name = name;
        juce::AudioBuffer<float> clip;
        const AraClips::ReadFn read = [&reader] (juce::AudioBuffer<float>& d, int at, int n, juce::int64 pos) { return reader->isValid() && reader->read (&d, at, n, pos, true, true); };
        if (AraClips::readClip (read, a, e - a, ch, rate, clip)) res.mono = AraClips::monoOf (clip);
        else res.note = e - a > (juce::int64) (rate * 1200.0) ? "That clip is over 20 minutes" : "The host didn't let The Crate read that clip yet";
        res.keep = std::move (reader);
        post (std::move (res));
    });
}

void DocumentController::timerCallback()
{
    if (dirty) { dirty = false; measureDirty(); }
    std::vector<Result> got;
    { const std::lock_guard<std::mutex> g (resM); got.swap (results); }
    for (auto& res : got)
    {
        if (res.done) { res.done (std::move (res.mono), res.fs, res.startSec, res.name, res.note); continue; }
        if (res.region == nullptr || ! alive.count (res.region) || res.region->pendingKey != res.key) continue;   // gone or changed since
        res.region->gainDb.store (res.gainDb); res.region->state.store (res.state); res.region->note = res.note;
        res.region->measuredKey = res.key; res.region->pendingKey = 0;
    }
}

std::vector<AraClips::Clip> DocumentController::clipsOf (const std::vector<juce::ARAPlaybackRegion*>& regions, const DocumentController& dc)
{
    std::vector<AraClips::Clip> v;
    for (auto* r : regions)
    {
        AraClips::Clip c; const auto* src = r->getAudioModification()->getAudioSource();
        c.name = nameOf (r); c.songStartSec = r->getStartInPlaybackTime(); c.songLengthSec = r->getDurationInPlaybackTime();
        c.srcStart = r->getStartInAudioModificationSamples(); c.srcEnd = r->getEndInAudioModificationSamples();
        c.fileRate = src->getSampleRate(); c.channels = (int) src->getChannelCount(); c.selected = dc.isSelected (r);
        v.push_back (c);
    }
    return v;
}

juce::var DocumentController::clipsJson (const std::vector<juce::ARAPlaybackRegion*>& regions)
{
    juce::Array<juce::var> a;
    for (auto* rr : regions)
    {
        auto* r = static_cast<Region*> (rr); auto* o = new juce::DynamicObject();
        o->setProperty ("name", nameOf (r));
        o->setProperty ("start", std::round (r->getStartInPlaybackTime() * 100.0) / 100.0);
        o->setProperty ("len", std::round (r->getDurationInPlaybackTime() * 100.0) / 100.0);
        o->setProperty ("gain", std::round (r->gainDb.load() * 10.0f) / 10.0f);
        o->setProperty ("state", r->state.load()); o->setProperty ("note", r->note);
        a.add (juce::var (o));
    }
    return a;
}

// Nothing of ours to keep per clip: every gain is measured again from the clip's own audio and the Pit Wall's settings
// (saved with the plug-in's session state). The archive holds a version number so later versions can add to it.
bool DocumentController::doStoreObjectsToStream (juce::ARAOutputStream& output, const juce::ARAStoreObjectsFilter*) noexcept
{
    return output.writeInt64 (1);
}

bool DocumentController::doRestoreObjectsFromStream (juce::ARAInputStream& input, const juce::ARARestoreObjectsFilter*) noexcept
{
    input.readInt64(); dirty = true;
    return ! input.failed();
}
}

const ARA::ARAFactory* JUCE_CALLTYPE createARAFactory()
{
    return juce::ARADocumentControllerSpecialisation::createARAFactory<SolutionARA::DocumentController>();
}
#endif
