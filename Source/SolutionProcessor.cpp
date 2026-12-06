#include "SolutionProcessor.h"
#include "Vendor.h"
#include "SkinStore.h"
#if ! SOLUTION_HEADLESS
 #include "HostTransport.h"
#endif
#if ! SOLUTION_HEADLESS
 #include "SolutionEditor.h"
 #include "BinaryData.h"
#endif
#include <cmath>
#include <algorithm>

SolutionAudioProcessor::SolutionAudioProcessor (const juce::String& moduleOverride, bool measurementCopy)
    : AudioProcessor ([&] {
          auto b = BusesProperties().withInput  ("Input",  juce::AudioChannelSet::stereo(), true)
                                    .withOutput ("Output", juce::AudioChannelSet::stereo(), true);
          // The Crate: a second stereo output for the artist's headphone mix (off until the host turns it on)
          if ((moduleOverride.isNotEmpty() ? moduleOverride : juce::String (SOLUTION_MODULE_ID)) == "TheCrate") b = b.withOutput ("Artist cue", juce::AudioChannelSet::stereo(), false);
          return b; }()),
      apvts (*this, &undoManager, "SolutionState", createParameterLayout()),
      isMeasurementCopy (measurementCopy),
      moduleKey (moduleOverride.isNotEmpty() ? moduleOverride : juce::String (SOLUTION_MODULE_ID))
{
    if (! isMeasurementCopy)
    {
        rackLinkBus->activeInstances.fetch_add (1, std::memory_order_relaxed);
        rackSlot = rackLinkBus->claimSlot (static_cast<int> (moduleId));
    }
    for (auto& slot : ccToParamIndex)
        slot.store (-1, std::memory_order_relaxed);

    for (auto* p : getParameters())
        if (auto* ranged = dynamic_cast<juce::RangedAudioParameter*> (p))
            apvts.addParameterListener (ranged->getParameterID(), this);

    for (int i = 0; i < pwMaxBars; ++i) { pwBarIn[(size_t) i] = -120.0f; pwBarOut[(size_t) i] = -120.0f; pwFreezeBar[(size_t) i] = false; }
    buildModIndex();
    if (! isMeasurementCopy)
    {
        startTimerHz (5);     // picks up alignment requests from other instances
        if (moduleId == SolutionDSP::ModuleId::PitWall) { pitClock.tick = [this] { pitTick(); }; pitClock.startTimerHz (20); }   // LEVEL ALL + automation write
       #if ! SOLUTION_HEADLESS
        xrPressSpace = [] (void* w, juce::String& err) { return SolutionVoice::postSpaceToWindow (w, err); };   // only if switched on
       #endif
        if (auto* board = SolutionDSP::XrBoard::board())     // headset play / stop: every copy is on the process-wide board
        {
            juce::Random r; xrEntryId = ((juce::uint64) r.nextInt64() | 1u);
            xrEntry = SolutionDSP::XrBoard::claim (*board, xrEntryId);
        }
        cueClock.tick = [this] { runCues(); tsScenesTick(); tsPlaybackTick(); xrTick(); };
        cueClock.startTimerHz (30);
        bizCrashSet (SolutionBiz::Settings::load().crashReports);             // off unless switched on in Updates & crash reports
    }

    learnableParamIds = {
        "stage_azimuth", "stage_elevation", "stage_depth", "stage_haas_itd",
        "stage_width", "stage_anchor_hz", "stage_ms_mid", "stage_ms_side",
        "room_match_mix", "global_mix", "ultra_wide", "cv_mod_depth",
        "glue_amount", "link_duck_depth", "infra_lift_db"
    };
    // MIDI Learn works on every control: append everything else after the classic set.
    for (auto* p : getParameters())
        if (auto* ranged = dynamic_cast<juce::RangedAudioParameter*> (p))
            if (std::find (learnableParamIds.begin(), learnableParamIds.end(), ranged->getParameterID()) == learnableParamIds.end()
                && ranged->getParameterID() != "pw_fader")                 // The Pit Wall writes this one itself (automation)
                learnableParamIds.push_back (ranged->getParameterID());
}

SolutionAudioProcessor::~SolutionAudioProcessor()
{
    stopTimer();
    atmosCancel->store (true); if (atmosThread != nullptr && atmosThread->joinable()) atmosThread->join();   // Send to Atmos still writing
    atmosCap.finish();
    if (crashOn) SolutionBiz::Crash::markClosed (tsUidStr);              // closed cleanly: no crash report
    if (xrOn) { xrOn = false; rackLinkBus->xrServing.fetch_sub (1); }
    SolutionDSP::XrBoard::release (xrEntry, xrEntryId); xrEntry = nullptr;
    remote.reset();      // stop serving before anything it reads goes away
    crateVerCancel.store (true); crateAlive.reset();
    crateVocLib.reset();
    crateLib.reset();    // waits for any Crate render / decode job before the members it uses go away
    { const juce::SpinLock::ScopedLockType sl (crateWriterLock); crateWriter.reset(); }
    { const juce::SpinLock::ScopedLockType sl (crateDjWriterLock); crateDjWriter.reset(); }
    for (auto* p : getParameters())
        if (auto* ranged = dynamic_cast<juce::RangedAudioParameter*> (p))
            apvts.removeParameterListener (ranged->getParameterID(), this);
    cueClock.stopTimer();
    pitClock.stopTimer();
    if (toneJob != nullptr && toneJob->worker.joinable()) toneJob->worker.join();
    if (moduleId == SolutionDSP::ModuleId::Matrix && rackSlot >= 0 && rackLinkBus->mod.owner.load() == rackSlot) rackLinkBus->mod.routeCount = 0;   // the Matrix left: its routes go with it
    if (curveJob != nullptr && curveJob->worker.joinable()) curveJob->worker.join();
    if (! isMeasurementCopy)
    {
        SolutionTime::Roster::remove (tsRosterFolder(), tsUidStr);
        rackLinkBus->releaseSlot (rackSlot);
        rackLinkBus->activeInstances.fetch_sub (1, std::memory_order_relaxed);
    }
}

// ===================== AI Analyze: cues, mood, metadata =====================
static bool isListeningTool (const juce::String& id)
{
    for (auto* m : { "ab_bypass", "delta_listen", "stream_preview", "listen_room", "room_correct_on", "stem_listen", "tape_cal_tone", "inner_on",
                     "cues_on", "mood_follow", "mood_amount", "dialogue_source", "align_role", "unmask_role", "safe_bounce" })
        if (id == m) return true;
    return false;
}

std::map<juce::String, float> SolutionAudioProcessor::cueableValues() const
{
    std::map<juce::String, float> v;
    for (auto& id : learnableParamIds)
        if (! isListeningTool (id)) if (auto* q = apvts.getParameter (id)) v[id] = q->getValue();
    return v;
}

void SolutionAudioProcessor::addCue (const juce::String& name, double timeSec, double fadeSec)
{
    SolutionCinema::Cue c;
    c.timeSec = timeSec < 0 ? hostTimeSec.load() : timeSec;
    c.fadeSec = fadeSec; c.name = name.isNotEmpty() ? name : "Scene " + juce::String ((int) cueList.cues.size() + 1);
    // Only store what differs from the previous scene, so later edits to other controls aren't frozen.
    const auto now = cueableValues();
    const int prev = cueList.activeIndex (c.timeSec - 1e-4);
    for (auto& [id, v] : now)
    {
        const float before = prev >= 0 && cueList.cues[(size_t) prev].values.count (id) ? cueList.cues[(size_t) prev].values.at (id)
                                                                                       : apvts.getParameter (id)->getDefaultValue();
        if (std::abs (before - v) > 1e-4f || prev < 0) c.values[id] = v;
    }
    cueList.add (std::move (c));
    cueList.resetPlayback(); cuesGen++;
}
void SolutionAudioProcessor::removeCue (double timeSec) { cueList.remove (timeSec); cueList.resetPlayback(); cuesGen++; }
void SolutionAudioProcessor::editCue (double timeSec, const juce::String& name, double fadeSec, double newTime)
{
    for (auto& c : cueList.cues)
        if (std::abs (c.timeSec - timeSec) < 0.0005) { if (name.isNotEmpty()) c.name = name; if (fadeSec >= 0) c.fadeSec = fadeSec; if (newTime >= 0) c.timeSec = newTime; }
    cueList.sort(); cueList.resetPlayback(); cuesGen++;
}

void SolutionAudioProcessor::runCues()
{
    if (cueList.cues.empty() || apvts.getRawParameterValue ("cues_on")->load() < 0.5f || ! hostPlaying.load()) { if (! hostPlaying.load()) cueList.resetPlayback(); return; }
    std::map<juce::String, float> out;
    const int active = cueList.evaluate (hostTimeSec.load(), cueFrom, out, cueableValues());
    activeCue = active;
    for (auto& [id, v] : out)
        if (auto* q = apvts.getParameter (id); q != nullptr && std::abs (q->getValue() - v) > 1e-4f) q->setValueNotifyingHost (v);
}

juce::var SolutionAudioProcessor::cuesJson() const
{
    juce::Array<juce::var> list;
    const double fps = hostFps.load();
    for (auto& c : cueList.cues)
    {
        juce::DynamicObject::Ptr o = new juce::DynamicObject();
        o->setProperty ("t", c.timeSec); o->setProperty ("tc", SolutionCinema::smpte (c.timeSec, fps)); o->setProperty ("name", c.name);
        o->setProperty ("fade", c.fadeSec); o->setProperty ("controls", (int) c.values.size());
        list.add (juce::var (o.get()));
    }
    juce::DynamicObject::Ptr r = new juce::DynamicObject();
    r->setProperty ("cues", list); r->setProperty ("active", activeCue); r->setProperty ("now", hostTimeSec.load());
    r->setProperty ("nowTc", SolutionCinema::smpte (hostTimeSec.load(), fps)); r->setProperty ("fps", fps);
    return juce::var (r.get());
}

void SolutionAudioProcessor::pollMood()
{
    const bool follow = apvts.getRawParameterValue ("mood_follow")->load() > 0.5f;
    moodTap.setEnabled (follow || moodWatch);
    if (! moodTap.isEnabled()) { moodDepthOff = 0; moodRoomOff = 0; moodWidthOff = 0; return; }
    const double fs = getSampleRate() > 0 ? getSampleRate() : 48000.0;
    moodTap.drain ([this, fs] (const float* l, const float* r, int n)
    {
        moodMono.resize ((size_t) n);
        for (int i = 0; i < n; ++i) moodMono[(size_t) i] = 0.5f * (l[i] + r[i]);
        mood.push (moodMono.data(), n, fs);
    });
    const float amt = follow ? apvts.getRawParameterValue ("mood_amount")->load() : 0.0f;
    const double a = mood.arousal, v = mood.valence;
    // energetic -> more drive; calm & sad -> more space; happy -> wider. Small, musical ranges.
    moodDepthOff = (float) (amt * 0.25 * (a - 0.5) * 2.0);
    moodRoomOff  = (float) (amt * 0.30 * juce::jlimit (0.0, 1.0, (0.6 - a) * (1.0 - 0.5 * (v + 1.0)) * 2.0));
    moodWidthOff = (float) (amt * 0.30 * v);
}

juce::var SolutionAudioProcessor::moodJson() const
{
    juce::DynamicObject::Ptr o = new juce::DynamicObject();
    o->setProperty ("valence", mood.valence); o->setProperty ("arousal", mood.arousal); o->setProperty ("label", mood.label());
    o->setProperty ("loudDb", mood.loudDb); o->setProperty ("centroid", mood.centroid); o->setProperty ("onsets", mood.onsetRate); o->setProperty ("major", mood.majorness);
    o->setProperty ("depthOff", moodDepthOff.load()); o->setProperty ("roomOff", moodRoomOff.load()); o->setProperty ("widthOff", moodWidthOff.load());
    return juce::var (o.get());
}

void SolutionAudioProcessor::recordTrajectory()
{
    if (! hostPlaying.load()) return;
    const bool moving = apvts.getRawParameterValue ("motion_on")->load() > 0.5f;
    SolutionCinema::Pos p;
    p.az = moving ? animAz.load() : apvts.getRawParameterValue ("stage_azimuth")->load();
    p.el = moving ? animEl.load() : apvts.getRawParameterValue ("stage_elevation")->load();
    p.dist = moving ? animDist.load() : apvts.getRawParameterValue ("stage_distance")->load();
    p.width = apvts.getRawParameterValue ("stage_width")->load();
    trajectory.record (hostTimeSec.load(), p);
    trajectoryDirty = true;
    if (rackSlot >= 0 && juce::Time::getMillisecondCounter() - lastTrajPublish > 3000)
    {
        rackLinkBus->slots[(size_t) rackSlot].trajectoryText = trajectory.toString();
        lastTrajPublish = juce::Time::getMillisecondCounter();
    }
}

std::vector<SolutionMeta::Track> SolutionAudioProcessor::metadataTracks (bool wholeRack)
{
    std::vector<SolutionMeta::Track> tracks;
    auto nameOf = [] (const juce::String& track, int moduleIdx) { return track.isNotEmpty() ? track : juce::String (SolutionDSP::moduleDisplayName ((SolutionDSP::ModuleId) moduleIdx)); };
    tracks.push_back ({ nameOf (rackSlot >= 0 ? rackLinkBus->slots[(size_t) rackSlot].trackName : juce::String(), (int) moduleId), trajectory.get() });
    if (wholeRack)
        for (int i = 0; i < SolutionDSP::RackLinkBus::maxSlots; ++i)
        {
            const auto& sl = rackLinkBus->slots[(size_t) i];
            if (i == rackSlot || ! sl.active.load() || sl.trajectoryText.isEmpty()) continue;
            SolutionCinema::Trajectory t; t.fromString (sl.trajectoryText);
            tracks.push_back ({ nameOf (sl.trackName, sl.moduleId.load()), t.get() });
        }
    return tracks;
}

juce::String SolutionAudioProcessor::embedMetadata (const juce::File& wav, bool wholeRack, juce::File& written)
{
    if (trajectory.empty()) return "Nothing recorded yet - play the session (or bounce it) with this plugin running first.";
    const auto tracks = metadataTracks (wholeRack);
    double dur = 0; for (auto& t : tracks) if (! t.points.empty()) dur = std::max (dur, (double) t.points.rbegin()->first / SolutionCinema::Trajectory::rate + 0.2);
    int channels = 2;
    { juce::FileInputStream in (wav); if (in.openedOk()) { juce::WavAudioFormat f; if (std::unique_ptr<juce::AudioFormatReader> r (f.createReaderFor (new juce::FileInputStream (wav), true)); r != nullptr) { channels = (int) r->numChannels; dur = std::max (dur, r->lengthInSamples / r->sampleRate); } } }
    const int perObject = wholeRack ? 0 : channels;              // a stem maps all its channels to this object
    const auto adm = SolutionMeta::buildAdm (tracks, dur, std::max (1, perObject));
    const auto chna = wholeRack ? juce::MemoryBlock() : SolutionMeta::buildChna (channels, channels);
    written = wav.getSiblingFile (wav.getFileNameWithoutExtension() + " (with spatial metadata).wav");
    juce::String err;
    if (! SolutionMeta::embed (wav, written, adm, SolutionMeta::buildIxml (tracks, wav.getFileNameWithoutExtension()), chna, err)) return err;
    return {};
}

juce::String SolutionAudioProcessor::exportMetadataSidecars (const juce::File& base, bool wholeRack)
{
    if (trajectory.empty()) return "Nothing recorded yet - play the session with this plugin running first.";
    const auto tracks = metadataTracks (wholeRack);
    double dur = 0; for (auto& t : tracks) if (! t.points.empty()) dur = std::max (dur, (double) t.points.rbegin()->first / SolutionCinema::Trajectory::rate + 0.2);
    base.withFileExtension ("json").replaceWithText (SolutionMeta::toJson (tracks));
    base.withFileExtension ("adm.xml").replaceWithText (SolutionMeta::buildAdm (tracks, dur, 1));
    return {};
}

juce::var SolutionAudioProcessor::mosaicNodesJson() const
{
    juce::Array<juce::var> nodes;
    for (int i = 0; i < 4; ++i) { juce::Array<juce::var> v; for (auto x : mosaicCore.getNode (i)) v.add (std::round (x * 10.0f) / 10.0f); nodes.add (v); }
    juce::Array<juce::var> live; for (auto x : mosaicCore.liveFingerprint()) live.add (std::round (x * 10.0f) / 10.0f);
    juce::DynamicObject::Ptr o = new juce::DynamicObject(); o->setProperty ("nodes", nodes); o->setProperty ("live", live);
    return juce::var (o.get());
}
void SolutionAudioProcessor::saveMosaicNodes()
{
    juce::StringArray rows;
    for (int i = 0; i < 4; ++i) { juce::StringArray v; for (auto x : mosaicCore.getNode (i)) v.add (juce::String (x, 2)); rows.add (v.joinIntoString (",")); }
    apvts.state.setProperty ("mosaicNodes", rows.joinIntoString (";"), nullptr);
}
void SolutionAudioProcessor::loadMosaicNodes()
{
    const auto rows = juce::StringArray::fromTokens (apvts.state.getProperty ("mosaicNodes").toString(), ";", "");
    for (int i = 0; i < 4; ++i)
    {
        if (i >= rows.size()) { mosaicCore.setNode (i, SolutionDSP::MosaicCore::preset (i)); continue; }
        auto v = juce::StringArray::fromTokens (rows[i], ",", ""); SolutionDSP::MosaicCore::Print p {};
        for (int b = 0; b < SolutionDSP::MosaicCore::numBands && b < v.size(); ++b) p[(size_t) b] = v[b].getFloatValue();
        mosaicCore.setNode (i, v.size() == SolutionDSP::MosaicCore::numBands ? p : SolutionDSP::MosaicCore::preset (i));
    }
}

// ===================== The Void =====================
SolutionDSP::VoidRoom SolutionAudioProcessor::currentVoidRoom() const
{
    SolutionDSP::VoidRoom room = voidRoomShape;
    auto v = [this] (const char* id) { return apvts.getRawParameterValue (id)->load(); };
    float x0 = 1e9f, y0 = 1e9f, x1 = -1e9f, y1 = -1e9f;
    for (auto& p : room.poly) { x0 = std::min (x0, p.x); y0 = std::min (y0, p.y); x1 = std::max (x1, p.x); y1 = std::max (y1, p.y); }
    room.lis = { x0 + (x1 - x0) * v ("void_lx"), y0 + (y1 - y0) * v ("void_ly") };
    room.src = { x0 + (x1 - x0) * v ("void_sx"), y0 + (y1 - y0) * v ("void_sy") };
    room.absorb = v ("void_absorb") / 100.0f; room.warp = v ("void_warp") / 100.0f; room.size = v ("void_size") / 100.0f; room.height = v ("void_height");
    return room;
}
void SolutionAudioProcessor::updateVoidRoom()
{
    if (moduleId != SolutionDSP::ModuleId::Void) return;
    double h = voidRoomShape.toString().hashCode64() * 1e-12; int k = 1;
    for (auto* id : { "void_lx", "void_ly", "void_sx", "void_sy", "void_absorb", "void_warp", "void_size", "void_height" }) h += apvts.getRawParameterValue (id)->load() * (k++ * 7.31);
    if (std::abs (h - voidHash) < 1e-9) return;
    voidHash = h; voidCore.setRoom (currentVoidRoom()); voidGen++;
}
void SolutionAudioProcessor::setVoidShape (const juce::String& s) { voidRoomShape.fromString (s); apvts.state.setProperty ("voidRoom", voidRoomShape.toString(), nullptr); voidHash = -1; updateVoidRoom(); }
juce::var SolutionAudioProcessor::voidJson() const
{
    const auto room = currentVoidRoom();
    juce::DynamicObject::Ptr o = new juce::DynamicObject();
    juce::Array<juce::var> poly; for (auto& p : voidRoomShape.poly) poly.add (juce::Array<juce::var> { p.x, p.y });
    juce::Array<juce::var> taps; for (auto& t : room.taps (40)) taps.add (juce::Array<juce::var> { t.x / room.size, t.y / room.size, t.order, std::round (t.delay * 10.0f) / 10.0f });
    o->setProperty ("poly", poly); o->setProperty ("height", voidRoomShape.height); o->setProperty ("taps", taps);
    o->setProperty ("rt60", room.rt60()); o->setProperty ("volume", room.volume()); o->setProperty ("lis", juce::Array<juce::var> { room.lis.x / room.size, room.lis.y / room.size });
    o->setProperty ("src", juce::Array<juce::var> { room.src.x / room.size, room.src.y / room.size });
    return juce::var (o.get());
}

// ===================== The Matrix =====================
void SolutionAudioProcessor::buildModIndex()
{
    const auto& ps = getParameters();
    modOffset.assign ((size_t) ps.size(), 0.0f); modLo.assign ((size_t) ps.size(), 0.0f); modHi.assign ((size_t) ps.size(), 1.0f);
    for (int i = 0; i < ps.size(); ++i)
        if (auto* q = dynamic_cast<juce::RangedAudioParameter*> (ps[i]))
        {
            modIndexOf[apvts.getRawParameterValue (q->getParameterID())] = i;
            modLo[(size_t) i] = q->getNormalisableRange().start; modHi[(size_t) i] = q->getNormalisableRange().end;
        }
    for (int i = 0; i < 4; ++i)        // The Matrix's own controls, looked up once (no string work on the audio thread)
    {
        const juce::String pre = "mtx_lfo" + juce::String (i + 1);
        mtxP.rate[(size_t) i] = apvts.getRawParameterValue (pre + "_rate"); mtxP.shape[(size_t) i] = apvts.getRawParameterValue (pre + "_shape");
        mtxP.sync[(size_t) i] = apvts.getRawParameterValue (pre + "_sync"); mtxP.macro[(size_t) i] = apvts.getRawParameterValue ("mtx_macro" + juce::String (i + 1));
    }
    for (int k = 0; k < 8; ++k) bridgeKnob[(size_t) k] = apvts.getRawParameterValue ("bridge_k" + juce::String (k + 1));
    mtxP.atk = apvts.getRawParameterValue ("mtx_env_atk"); mtxP.rel = apvts.getRawParameterValue ("mtx_env_rel"); mtxP.group = apvts.getRawParameterValue ("link_group");
}

float SolutionAudioProcessor::pv (const char* id) const
{
    auto* raw = apvts.getRawParameterValue (id);
    const float v = raw->load (std::memory_order_relaxed);
    if (! modActive) return v;
    auto it = modIndexOf.find (raw);
    if (it == modIndexOf.end() || modOffset[(size_t) it->second] == 0.0f) return v;
    const auto i = (size_t) it->second;
    return juce::jlimit (modLo[i], modHi[i], v + modOffset[i]);
}

void SolutionAudioProcessor::applyModRoutes()
{
    for (int k = 0; k < modTouchedCount; ++k) modOffset[(size_t) modTouched[(size_t) k]] = 0.0f;
    modTouchedCount = 0; modActive = false;
    auto& mb = rackLinkBus->mod;
    const int n = std::min (mb.routeCount.load (std::memory_order_acquire), SolutionDSP::Mod::Bus::maxRoutes);
    for (int r = 0; r < n; ++r)
    {
        const auto& route = mb.routes[(size_t) r];
        const int slot = route.slot.load (std::memory_order_relaxed), param = route.param.load (std::memory_order_relaxed);
        if (slot != rackSlot || ! juce::isPositiveAndBelow (param, (int) modOffset.size())) continue;
        const int src = route.src.load (std::memory_order_relaxed);
        const float val = mb.sourceValue (src, route.phase.load (std::memory_order_relaxed));
        const float span = modHi[(size_t) param] - modLo[(size_t) param];
        const bool bipolar = src <= SolutionDSP::Mod::Lfo4 || src == SolutionDSP::Mod::Random;
        const float off = route.depth.load (std::memory_order_relaxed) * val * span * (bipolar ? 0.5f : 1.0f);
        if (modOffset[(size_t) param] == 0.0f && modTouchedCount < (int) modTouched.size()) modTouched[(size_t) modTouchedCount++] = param;
        modOffset[(size_t) param] += off; modActive = true;
    }
}

void SolutionAudioProcessor::runMatrixSources (const juce::AudioBuffer<float>& buffer, int n)
{
    auto& mb = rackLinkBus->mod;
    const double fs = getSampleRate() > 0 ? getSampleRate() : 48000.0;
    double ppq = -1;
    if (auto* ph = getPlayHead()) if (auto pos = ph->getPosition()) if (pos->getIsPlaying()) if (auto q = pos->getPpqPosition()) ppq = *q;
    for (int i = 0; i < 4; ++i)
    {
        const int sync = (int) mtxP.sync[(size_t) i]->load();
        if (sync > 0 && ppq >= 0) lfoPhase[(size_t) i] = ppq / SolutionDSP::Mod::syncBeats (sync);           // locked to the host's bars
        else lfoPhase[(size_t) i] += (sync > 0 ? hostBpm.load() / 60.0 / SolutionDSP::Mod::syncBeats (sync) : mtxP.rate[(size_t) i]->load()) * n / fs;
        mb.lfoShape[(size_t) i].store ((int) mtxP.shape[(size_t) i]->load(), std::memory_order_relaxed);
        mb.lfoPhase[(size_t) i].store (lfoPhase[(size_t) i], std::memory_order_relaxed);
        mb.value[(size_t) i].store (SolutionDSP::Mod::shape (mb.lfoShape[(size_t) i].load(), lfoPhase[(size_t) i]), std::memory_order_relaxed);
    }
    const float pk = std::max (buffer.getMagnitude (0, 0, n), buffer.getMagnitude (1, 0, n));
    const double atk = std::exp (-n / (mtxP.atk->load() * 0.001 * fs)), rel = std::exp (-n / (mtxP.rel->load() * 0.001 * fs));
    matrixEnv = pk > matrixEnv ? pk + (matrixEnv - pk) * atk : pk + (matrixEnv - pk) * rel;
    mb.value[SolutionDSP::Mod::Env1].store ((float) juce::jlimit (0.0, 1.0, matrixEnv * 1.4), std::memory_order_relaxed);
    const int grp = (int) mtxP.group->load();
    mb.value[SolutionDSP::Mod::Env2].store (grp > 0 ? juce::jlimit (0.0f, 1.0f, rackLinkBus->groupKey (grp, rackSlot) * 1.4f) : 0.0f, std::memory_order_relaxed);
    for (int m = 0; m < 4; ++m) mb.value[(size_t) (SolutionDSP::Mod::Macro1 + m)].store (mtxP.macro[(size_t) m]->load(), std::memory_order_relaxed);
    randomClock += n / fs * 4.0;                                    // RANDOM: a new value 4x a second
    if (randomClock >= 1.0) { randomClock -= std::floor (randomClock); randomValue = matrixRng.nextFloat() * 2.0f - 1.0f; }
    mb.value[SolutionDSP::Mod::Random].store (randomValue, std::memory_order_relaxed);
}

// Routes are saved with the Matrix's session by track name (slots can change between sessions).
void SolutionAudioProcessor::setMatrixRoutes (const juce::var& routes)
{
    juce::StringArray rows;
    if (auto* a = routes.getArray())
        for (auto& r : *a)
            rows.add (juce::String ((int) r.getProperty ("slot", -1)) + "|" + r.getProperty ("track", {}).toString().removeCharacters ("|;") + "|" + r.getProperty ("id", {}).toString()
                      + "|" + juce::String ((int) r.getProperty ("src", 0)) + "|" + juce::String ((double) r.getProperty ("depth", 0.0), 4) + "|" + juce::String ((double) r.getProperty ("phase", 0.0), 4));
    apvts.state.setProperty ("matrixRoutes", rows.joinIntoString (";"), nullptr);
    publishMatrixRoutes();
}

juce::var SolutionAudioProcessor::matrixRoutesJson() const
{
    juce::Array<juce::var> out;
    for (auto& row : juce::StringArray::fromTokens (apvts.state.getProperty ("matrixRoutes").toString(), ";", ""))
    {
        auto f = juce::StringArray::fromTokens (row, "|", ""); if (f.size() < 6) continue;
        juce::DynamicObject::Ptr o = new juce::DynamicObject();
        o->setProperty ("slot", f[0].getIntValue()); o->setProperty ("track", f[1]); o->setProperty ("id", f[2]);
        o->setProperty ("src", f[3].getIntValue()); o->setProperty ("depth", f[4].getDoubleValue()); o->setProperty ("phase", f[5].getDoubleValue());
        out.add (juce::var (o.get()));
    }
    return out;
}

void SolutionAudioProcessor::publishMatrixRoutes()
{
    if (moduleId != SolutionDSP::ModuleId::Matrix || rackSlot < 0) return;
    auto& mb = rackLinkBus->mod;
    const auto& ps = getParameters();
    int n = 0;
    mb.routeCount.store (0, std::memory_order_release);              // nothing is read while the table changes
    const auto list = matrixRoutesJson();                             // keep it alive while we read it
    if (auto* a = list.getArray())
        for (auto& r : *a)
        {
            if (n >= SolutionDSP::Mod::Bus::maxRoutes) break;
            int slot = (int) r["slot"]; const auto track = r["track"].toString();
            if (track.isNotEmpty())                                   // find the track by name if its slot moved
                for (int i = 0; i < SolutionDSP::RackLinkBus::maxSlots; ++i)
                    if (rackLinkBus->slots[(size_t) i].active.load() && rackLinkBus->slots[(size_t) i].trackName == track) { slot = i; break; }
            if (slot == -2) slot = rackSlot;                          // "this track"
            int param = -1; for (int i = 0; i < ps.size(); ++i) if (auto* q = dynamic_cast<juce::RangedAudioParameter*> (ps[i]); q && q->getParameterID() == r["id"].toString()) { param = i; break; }
            if (param < 0 || slot < 0) continue;
            auto& route = mb.routes[(size_t) n++];
            route.slot = slot; route.param = param; route.src = (int) r["src"]; route.depth = (float) (double) r["depth"]; route.phase = (float) (double) r["phase"];
        }
    mb.owner = rackSlot;
    mb.routeCount.store (n, std::memory_order_release);
}

// ===================== The Bridge =====================
bool SolutionAudioProcessor::bridgeLoad (int slot, const juce::String& file, juce::String& error)
{
    suspendProcessing (true);
    const bool ok = bridge.load (slot, file, error);
    suspendProcessing (false);
    bridgeChainChanged();
    return ok;
}
void SolutionAudioProcessor::bridgeUnload (int slot) { suspendProcessing (true); bridge.unload (slot); suspendProcessing (false); bridgeChainChanged(); }
void SolutionAudioProcessor::bridgeMove (int from, int to) { suspendProcessing (true); bridge.move (from, to); suspendProcessing (false); bridgeChainChanged(); }
void SolutionAudioProcessor::bridgeChainChanged()
{
    // the chain's latency may have changed: realign the dry path and tell the DAW
    suspendProcessing (true);
    bridgeLatencyNow = bridgeLatency();
    dryDelay.prepare (2, moduleEngine.getLatencySamples() + anchorLatency() + mosaicLatency() + crateLatency() + bridgeLatencyNow);
    suspendProcessing (false);
    updateLatencyNow(); bridgeGen++;
}
juce::var SolutionAudioProcessor::bridgeJson()
{
    juce::DynamicObject::Ptr o = new juce::DynamicObject();
    juce::Array<juce::var> slots;
    for (int i = 0; i < SolutionBridge::Host::maxSlots; ++i)
    {
        juce::DynamicObject::Ptr s = new juce::DynamicObject();
        auto& sl = bridge.slot (i);
        if (sl.inst != nullptr)
        {
            s->setProperty ("name", sl.desc.name); s->setProperty ("vendor", sl.desc.manufacturerName); s->setProperty ("format", sl.desc.pluginFormatName);
            s->setProperty ("latency", sl.inst->getLatencySamples()); s->setProperty ("bypass", sl.bypass.load()); s->setProperty ("mix", sl.mix.load());
            s->setProperty ("params", sl.inst->getParameters().size());
        }
        slots.add (juce::var (s.get()));
    }
    juce::Array<juce::var> knobs; for (int k = 0; k < SolutionBridge::Host::numKnobs; ++k) knobs.add (bridge.knobTarget (k));
    o->setProperty ("slots", slots); o->setProperty ("knobs", knobs); o->setProperty ("learning", bridge.learning());
    o->setProperty ("latency", bridgeLatencyNow); o->setProperty ("missing", bridgeMissing.joinIntoString (", "));
    return juce::var (o.get());
}

// ===================== Test-tone analyser =====================
std::unique_ptr<SolutionAudioProcessor> SolutionAudioProcessor::makeMeasurementCopy()
{
    auto copy = std::make_unique<SolutionAudioProcessor> (moduleKey, true);
    copy->apvts.replaceState (apvts.copyState());
    copy->setCcMapString ({});
    copy->turnOffMonitoring();                    // measure the module, not the listening tools (A/B, delta, rooms, cal tone...)
    copy->setNonRealtime (true);
    copy->prepareToPlay (preparedSampleRate > 0.0 ? preparedSampleRate : 48000.0, 512);
    copy->applyPendingChanges();
    return copy;
}

juce::var SolutionAudioProcessor::measure (SolutionAudioProcessor& copy, float hz, float db, std::atomic<float>& progress)
{
    SolutionAnalyzer::Device dev;
    dev.sampleRate = copy.getSampleRate() > 0.0 ? copy.getSampleRate() : 48000.0;
    dev.latency = copy.getLatencySamples();
    dev.reset = [&copy, sr = dev.sampleRate] { copy.prepareToPlay (sr, 512); };
    dev.process = [&copy] (juce::AudioBuffer<float>& b)
    {
        juce::MidiBuffer midi;
        for (int pos = 0; pos < b.getNumSamples(); pos += 512)
        {
            const int n = std::min (512, b.getNumSamples() - pos);
            juce::AudioBuffer<float> view (b.getArrayOfWritePointers(), 2, pos, n);
            copy.processBlock (view, midi);
        }
    };
    auto curveVar = [] (const SolutionAnalyzer::Curve& c)
    {
        juce::DynamicObject::Ptr o = new juce::DynamicObject();
        juce::Array<juce::var> hz, l, r;
        for (size_t i = 0; i < c.hz.size(); ++i) { hz.add (c.hz[i]); l.add (std::round (c.l[i] * 100.0f) / 100.0f); r.add (std::round (c.r[i] * 100.0f) / 100.0f); }
        o->setProperty ("hz", hz); o->setProperty ("l", l); o->setProperty ("r", r);
        return juce::var (o.get());
    };
    juce::DynamicObject::Ptr out = new juce::DynamicObject();
    SolutionAnalyzer::Curve mag, ph;
    SolutionAnalyzer::response (dev, mag, ph);
    out->setProperty ("magnitude", curveVar (mag)); out->setProperty ("phase", curveVar (ph));
    progress = 0.45f;
    const auto h = SolutionAnalyzer::harmonics (dev, hz, db);
    juce::DynamicObject::Ptr ho = new juce::DynamicObject();
    juce::Array<juce::var> lv; for (auto v : h.levelsDb) lv.add (std::round (v * 10.0f) / 10.0f);
    ho->setProperty ("hz", h.fundamentalHz); ho->setProperty ("fundDb", h.fundamentalDb); ho->setProperty ("levels", lv);
    ho->setProperty ("thd", h.thdPct); ho->setProperty ("thdn", h.thdnPct);
    ho->setProperty ("inSpec", curveVar (h.inSpectrum)); ho->setProperty ("outSpec", curveVar (h.outSpectrum));
    out->setProperty ("harmonics", juce::var (ho.get()));
    progress = 0.8f;
    const auto t = SolutionAnalyzer::transfer (dev, hz);
    juce::DynamicObject::Ptr to = new juce::DynamicObject();
    juce::Array<juce::var> ti, tl, tr;
    for (size_t i = 0; i < t.inDb.size(); ++i) { ti.add (t.inDb[i]); tl.add (std::round (t.outDbL[i] * 100.0f) / 100.0f); tr.add (std::round (t.outDbR[i] * 100.0f) / 100.0f); }
    to->setProperty ("in", ti); to->setProperty ("l", tl); to->setProperty ("r", tr);
    out->setProperty ("transfer", juce::var (to.get()));
    out->setProperty ("latency", dev.latency); out->setProperty ("sampleRate", dev.sampleRate);
    out->setProperty ("toneHz", hz); out->setProperty ("levelDb", db);
    progress = 1.0f;
    return juce::var (out.get());
}

juce::var SolutionAudioProcessor::measureCurve (SolutionAudioProcessor& copy)
{
    SolutionAnalyzer::Device dev;
    dev.sampleRate = copy.getSampleRate() > 0.0 ? copy.getSampleRate() : 48000.0;
    dev.latency = copy.getLatencySamples();
    dev.reset = [&copy, sr = dev.sampleRate] { copy.prepareToPlay (sr, 512); };
    dev.process = [&copy] (juce::AudioBuffer<float>& b)
    {
        juce::MidiBuffer midi;
        for (int pos = 0; pos < b.getNumSamples(); pos += 512)
        { const int n = std::min (512, b.getNumSamples() - pos); juce::AudioBuffer<float> view (b.getArrayOfWritePointers(), 2, pos, n); copy.processBlock (view, midi); }
    };
    SolutionAnalyzer::Curve mag, ph;
    SolutionAnalyzer::response (dev, mag, ph, 64, -18.0f, dev.sampleRate > 100000.0 ? 16 : 15);   // quick: ~0.35 s of audio
    juce::DynamicObject::Ptr o = new juce::DynamicObject();
    juce::Array<juce::var> hz, l, r;
    for (size_t i = 0; i < mag.hz.size(); ++i) { hz.add (std::round (mag.hz[i])); l.add (std::round (mag.l[i] * 10.0f) / 10.0f); r.add (std::round (mag.r[i] * 10.0f) / 10.0f); }
    o->setProperty ("hz", hz); o->setProperty ("l", l); o->setProperty ("r", r);
    return juce::var (o.get());
}

void SolutionAudioProcessor::pollCurve()
{
    if (curveJob != nullptr)
    {
        if (! curveJob->done.load()) return;
        curveJob->worker.join(); curveResult = curveJob->result; curveGen++; curveJob.reset();
    }
    if (! curveWanted || isMeasurementCopy || toneJob != nullptr) return;
    double h = 0; int k = 1;
    for (auto& [id, v] : cueableValues()) h += v * (double) (k++ % 97 + 1) * 1.000173;
    if (std::abs (h - lastCurveHash) < 1e-7 || juce::Time::getMillisecondCounter() - lastCurveStart < 250) return;
    lastCurveHash = h; lastCurveStart = juce::Time::getMillisecondCounter();
    curveJob = std::make_unique<CurveJob>();
    curveJob->copy = makeMeasurementCopy();
    auto* job = curveJob.get();
    job->worker = std::thread ([job] { job->result = measureCurve (*job->copy); job->done = true; });
}

juce::var SolutionAudioProcessor::measureResponseCurveNow()
{
    auto copy = makeMeasurementCopy();
    return measureCurve (*copy);
}

bool SolutionAudioProcessor::startToneAnalysis (float toneHz, float levelDb)
{
    if (toneJob != nullptr || isMeasurementCopy) return false;
    toneJob = std::make_unique<ToneJob>();
    toneJob->copy = makeMeasurementCopy();
    toneJob->hz = toneHz; toneJob->db = levelDb;
    toneProgress = 0.02f;
    auto* job = toneJob.get();
    job->worker = std::thread ([job, this] { job->result = measure (*job->copy, job->hz, job->db, toneProgress); job->done = true; });
    return true;
}

void SolutionAudioProcessor::pollToneJob()
{
    if (toneJob == nullptr || ! toneJob->done.load()) return;
    toneJob->worker.join();
    toneResultReady = toneJob->result;
    toneJob.reset();                                     // the private copy is destroyed on the message thread
}

juce::var SolutionAudioProcessor::takeToneAnalysisResult()
{
    pollToneJob();
    auto r = toneResultReady; toneResultReady = juce::var();
    return r;
}

juce::var SolutionAudioProcessor::runToneAnalysisNow (float toneHz, float levelDb)
{
    auto copy = makeMeasurementCopy();
    std::atomic<float> prog { 0.0f };
    return measure (*copy, toneHz, levelDb, prog);
}

// ===================== Edit history (selective undo) =====================
void SolutionAudioProcessor::markTouched (const juce::String& id)
{
    auto it = learnIndex.find (id);
    if (it != learnIndex.end() && touchFlags != nullptr) touchFlags[(size_t) it->second].store (true, std::memory_order_relaxed);
}

void SolutionAudioProcessor::pollHistory()
{
    if (touchFlags == nullptr)
    {
        touchFlags.reset (new std::atomic<bool>[learnableParamIds.size()]);
        for (size_t i = 0; i < learnableParamIds.size(); ++i) { touchFlags[i] = false; learnIndex[learnableParamIds[i]] = (int) i; }
    }
    std::vector<std::pair<juce::String, float>> values;
    values.reserve (learnableParamIds.size());
    for (auto& id : learnableParamIds)
        if (auto* q = apvts.getParameter (id)) values.emplace_back (id, q->getValue());
    std::vector<char> touched (learnableParamIds.size(), 0);
    for (size_t i = 0; i < learnableParamIds.size(); ++i) touched[i] = touchFlags[i].exchange (false, std::memory_order_relaxed) ? 1 : 0;
    const auto label = historyLabel.isNotEmpty() ? historyLabel : undoManager.getUndoDescription();
    const bool added = history.poll (values, juce::Time::currentTimeMillis(), hostPlaying.load(),
                                     [&] (const juce::String& id) { auto it = learnIndex.find (id); return it != learnIndex.end() && touched[(size_t) it->second]; },
                                     label.startsWith ("Load preset") || historyLabel.isNotEmpty() ? label : juce::String());
    if (added) { historyLabel.clear(); historyGen++; publishHistory(); }
}

void SolutionAudioProcessor::publishHistory()
{
    if (rackSlot >= 0) rackLinkBus->slots[(size_t) rackSlot].historyText = history.toString (40);
}

int SolutionAudioProcessor::applyHistoryValues (const std::map<juce::String, float>& values, const juce::String& label)
{
    if (values.empty()) return 0;
    undoManager.beginNewTransaction (label);
    historyLabel = label;                                  // the history logs this as one entry with that name
    int n = 0;
    for (auto& [id, v] : values)
        if (auto* q = apvts.getParameter (id)) { q->beginChangeGesture(); q->setValueNotifyingHost (v); q->endChangeGesture(); markTouched (id); ++n; }
    return n;
}

int SolutionAudioProcessor::revertHistory (int seq)
{
    const auto* e = history.find (seq);
    if (e == nullptr) return 0;
    const auto label = "Reverted: " + (e->label.isNotEmpty() ? e->label : e->changes.front().id);
    return applyHistoryValues (history.revertOne (seq), label);
}

int SolutionAudioProcessor::restoreHistory (int seq, const juce::StringArray& keepIds)
{
    std::map<juce::String, float> current;
    for (auto& id : learnableParamIds) if (auto* q = apvts.getParameter (id)) current[id] = q->getValue();
    std::set<juce::String> keep; for (auto& k : keepIds) keep.insert (k);
    return applyHistoryValues (history.restoreTo (seq, keep, current), "Went back to step " + juce::String (seq) + (keep.empty() ? juce::String() : " (kept " + juce::String ((int) keep.size()) + ")"));
}

juce::var SolutionAudioProcessor::historyJson() const
{
    juce::Array<juce::var> list;
    for (auto& e : history.getEntries())
    {
        juce::DynamicObject::Ptr o = new juce::DynamicObject();
        o->setProperty ("seq", e.seq); o->setProperty ("time", (double) e.timeMs); o->setProperty ("label", e.label);
        const auto later = history.changedAfter (e.seq);
        juce::Array<juce::var> ch;
        for (auto& c : e.changes)
        {
            juce::DynamicObject::Ptr co = new juce::DynamicObject();
            co->setProperty ("id", c.id);
            if (auto* q = apvts.getParameter (c.id))
            {
                co->setProperty ("name", q->getName (40));
                co->setProperty ("from", q->getText (c.from, 16) + (q->getLabel().isNotEmpty() ? " " + q->getLabel() : juce::String()));
                co->setProperty ("to",   q->getText (c.to,   16) + (q->getLabel().isNotEmpty() ? " " + q->getLabel() : juce::String()));
            }
            co->setProperty ("later", later.count (c.id) > 0);
            ch.add (juce::var (co.get()));
        }
        o->setProperty ("changes", ch);
        list.add (juce::var (o.get()));
    }
    return list;
}

void SolutionAudioProcessor::armMidiLearn (const juce::String& paramId)
{
    for (size_t i = 0; i < learnableParamIds.size(); ++i)
    {
        if (learnableParamIds[i] == paramId)
        {
            learnArmedIndex.store (static_cast<int> (i), std::memory_order_relaxed);
            return;
        }
    }
    // Unknown id: leave MIDI Learn disarmed rather than grabbing some other control.
}

juce::AudioProcessorValueTreeState::ParameterLayout SolutionAudioProcessor::createParameterLayout()
{
    std::vector<std::unique_ptr<juce::RangedAudioParameter>> params;

    params.push_back (std::make_unique<juce::AudioParameterFloat>  (juce::ParameterID { "stage_azimuth", 1 },        "Azimuth",            juce::NormalisableRange<float> (-180.0f, 180.0f, 0.1f), 0.0f));
    params.push_back (std::make_unique<juce::AudioParameterFloat>  (juce::ParameterID { "stage_elevation", 1 },      "Elevation",          juce::NormalisableRange<float> (-90.0f,  90.0f,  0.1f), 0.0f));
    params.push_back (std::make_unique<juce::AudioParameterFloat>  (juce::ParameterID { "stage_depth", 1 },          "Depth / Drive",      juce::NormalisableRange<float> (0.0f,    1.0f,   0.001f), 0.25f));
    params.push_back (std::make_unique<juce::AudioParameterFloat>  (juce::ParameterID { "stage_haas_itd", 1 },       "Haas ITD (ms)",      juce::NormalisableRange<float> (0.0f,    35.0f,  0.1f), 0.0f));
    params.push_back (std::make_unique<juce::AudioParameterFloat>  (juce::ParameterID { "stage_width", 1 },          "Stage Width",        juce::NormalisableRange<float> (0.0f,    2.0f,   0.01f), 1.0f));
    params.push_back (std::make_unique<juce::AudioParameterFloat>  (juce::ParameterID { "stage_anchor_hz", 1 },      "Low-End Anchor",     juce::NormalisableRange<float> (20.0f,   250.0f, 1.0f), 90.0f));
    params.push_back (std::make_unique<juce::AudioParameterFloat>  (juce::ParameterID { "stage_ms_mid", 1 },         "Split-Core Mid",     juce::NormalisableRange<float> (-12.0f,  12.0f,  0.1f), 0.0f));
    params.push_back (std::make_unique<juce::AudioParameterFloat>  (juce::ParameterID { "stage_ms_side", 1 },        "Split-Core Side",    juce::NormalisableRange<float> (-12.0f,  12.0f,  0.1f), 0.0f));
    params.push_back (std::make_unique<juce::AudioParameterFloat>  (juce::ParameterID { "room_match_mix", 1 },       "Room Matcher Mix",   juce::NormalisableRange<float> (0.0f,    1.0f,   0.01f), 0.0f));
    params.push_back (std::make_unique<juce::AudioParameterInt>    (juce::ParameterID { "room_profile", 1 },         "Room Profile",       0, 3, 1));
    params.push_back (std::make_unique<juce::AudioParameterInt>    (juce::ParameterID { "patch_order", 1 },          "Rear Patch Order",   0, 2, 0));
    params.push_back (std::make_unique<juce::AudioParameterFloat>  (juce::ParameterID { "global_mix", 1 },           "Global Wet/Dry",     juce::NormalisableRange<float> (0.0f,    1.0f,   0.01f), 1.0f));
    params.push_back (std::make_unique<juce::AudioParameterBool>   (juce::ParameterID { "stage_ceiling_guard", 1 },  "Sub-Ceiling Guard (-0.5 dBFS)", true));
    params.push_back (std::make_unique<juce::AudioParameterBool>   (juce::ParameterID { "transient_sculpt", 1 },     "Transient Shaper", false));
    params.push_back (std::make_unique<juce::AudioParameterFloat>  (juce::ParameterID { "ultra_wide", 1 },           "Ultra Wide (Haas-Kempf)", 0.0f, 1.0f, 0.0f));
    params.push_back (std::make_unique<juce::AudioParameterBool>   (juce::ParameterID { "tape_cal_tone", 1 },        "Tape Calibration Tone", false));
    params.push_back (std::make_unique<juce::AudioParameterFloat>  (juce::ParameterID { "cv_mod_depth", 1 },         "Matrix CV Mod Depth", 0.0f, 1.0f, 0.0f));
    params.push_back (std::make_unique<juce::AudioParameterInt>    (juce::ParameterID { "clipper_shape", 1 },        "Multiband Clipper Shape", 0, 2, 0));
    params.push_back (std::make_unique<juce::AudioParameterFloat>  (juce::ParameterID { "regen_throttle", 1 },       "Regen Throttle", 0.0f, 1.0f, 0.0f));
    // --- v14: Dynamic Quality Scaling
    params.push_back (std::make_unique<juce::AudioParameterChoice> (juce::ParameterID { "dqs_mode", 14 }, "Quality (DQS)",
                          juce::StringArray { "Auto", "Locked 4x (best)", "Eco (lightest)" }, 0));
    params.push_back (std::make_unique<juce::AudioParameterFloat>  (juce::ParameterID { "dqs_threshold", 14 }, "DQS CPU Threshold (%)", juce::NormalisableRange<float> (50.0f, 95.0f, 1.0f), 80.0f));
    // --- v18: real voice-activated dialogue ducking + transient shaper amounts
    params.push_back (std::make_unique<juce::AudioParameterBool>  (juce::ParameterID { "dialogue_source", 18 }, "This Track Is Dialogue", false));
    // --- v33: The Crate - beat swapper (plays a beat in time and in key with the vocals; nothing changes until a beat is picked)
    params.push_back (std::make_unique<juce::AudioParameterFloat>  (juce::ParameterID { "crate_beat_level", 33 },  "Beat Level (dB)", juce::NormalisableRange<float> (-60.0f, 12.0f, 0.1f), 0.0f));
    params.push_back (std::make_unique<juce::AudioParameterFloat>  (juce::ParameterID { "crate_vocal_level", 33 }, "Vocal Level (dB)", juce::NormalisableRange<float> (-60.0f, 12.0f, 0.1f), 0.0f));
    params.push_back (std::make_unique<juce::AudioParameterChoice> (juce::ParameterID { "crate_key_mode", 33 },    "Key Match", juce::StringArray { "Off", "Move beat", "Move vocals" }, 0));
    {
        juce::StringArray keys { "Auto" };
        for (int k = 0; k < 24; ++k) keys.add (SolutionDSP::Crate::keyName (k));
        params.push_back (std::make_unique<juce::AudioParameterChoice> (juce::ParameterID { "crate_vocal_key", 33 }, "Vocal Key", keys, 0));
    }
    params.push_back (std::make_unique<juce::AudioParameterChoice> (juce::ParameterID { "crate_tempo", 33 },       "Beat Tempo", juce::StringArray { "Auto", "Half time", "Normal", "Double time" }, 0));
    params.push_back (std::make_unique<juce::AudioParameterFloat>  (juce::ParameterID { "crate_offset_beats", 33 }, "Bar 1 Offset (beats)", juce::NormalisableRange<float> (-1024.0f, 1024.0f, 0.25f), 0.0f));
    params.push_back (std::make_unique<juce::AudioParameterBool>   (juce::ParameterID { "crate_loudmatch", 33 },   "Loudness Match Beats", true));
    // The Crate DJ mode: the continuous controls are parameters, so any MIDI controller / automation can drive them
    {
        using PF = juce::AudioParameterFloat; using NR = juce::NormalisableRange<float>;
        params.push_back (std::make_unique<PF> (juce::ParameterID { "dj_xfade", 33 }, "DJ Crossfader", NR (0.0f, 1.0f, 0.001f), 0.5f));
        params.push_back (std::make_unique<juce::AudioParameterChoice> (juce::ParameterID { "dj_xcurve", 33 }, "DJ Crossfader Curve", juce::StringArray { "Smooth", "Cut" }, 0));
        for (auto d : { "a", "b" })
        {
            const juce::String D (d), U = D.toUpperCase();
            params.push_back (std::make_unique<PF> (juce::ParameterID { "dj_" + D + "_vol", 33 }, "DJ Deck " + U + " Volume", NR (0.0f, 1.0f, 0.001f), 0.8f));
            params.push_back (std::make_unique<PF> (juce::ParameterID { "dj_" + D + "_pitch", 33 }, "DJ Deck " + U + " Pitch (%)", NR (-16.0f, 16.0f, 0.01f), 0.0f));
            params.push_back (std::make_unique<PF> (juce::ParameterID { "dj_" + D + "_lo", 33 }, "DJ Deck " + U + " Low (dB)", NR (-26.0f, 6.0f, 0.1f), 0.0f));
            params.push_back (std::make_unique<PF> (juce::ParameterID { "dj_" + D + "_mid", 33 }, "DJ Deck " + U + " Mid (dB)", NR (-26.0f, 6.0f, 0.1f), 0.0f));
            params.push_back (std::make_unique<PF> (juce::ParameterID { "dj_" + D + "_hi", 33 }, "DJ Deck " + U + " High (dB)", NR (-26.0f, 6.0f, 0.1f), 0.0f));
            params.push_back (std::make_unique<PF> (juce::ParameterID { "dj_" + D + "_filter", 33 }, "DJ Deck " + U + " Filter", NR (-1.0f, 1.0f, 0.001f), 0.0f));
        }
        params.push_back (std::make_unique<juce::AudioParameterChoice> (juce::ParameterID { "dj_fx", 33 }, "DJ FX", juce::StringArray { "Echo", "Reverb", "Flanger" }, 0));
        params.push_back (std::make_unique<PF> (juce::ParameterID { "dj_fx_amt", 33 }, "DJ FX Amount", NR (0.0f, 1.0f, 0.001f), 0.0f));
        params.push_back (std::make_unique<juce::AudioParameterChoice> (juce::ParameterID { "dj_fx_beats", 33 }, "DJ FX Time", juce::StringArray { "1/4", "1/2", "3/4", "1", "2" }, 2));
        params.push_back (std::make_unique<PF> (juce::ParameterID { "dj_vocal", 33 }, "DJ Vocal Channel (dB)", NR (-60.0f, 12.0f, 0.1f), 0.0f));
        params.push_back (std::make_unique<PF> (juce::ParameterID { "dj_sampler", 33 }, "DJ Sampler Level", NR (0.0f, 1.0f, 0.001f), 0.8f));
        params.push_back (std::make_unique<PF> (juce::ParameterID { "dj_master", 33 }, "DJ Master (dB)", NR (-60.0f, 6.0f, 0.1f), 0.0f));
        params.push_back (std::make_unique<juce::AudioParameterBool> (juce::ParameterID { "dj_follow_daw", 33 }, "DJ Decks Follow The DAW", true));
    }
    params.push_back (std::make_unique<juce::AudioParameterFloat>  (juce::ParameterID { "crate_pocket", 33 },      "Pocket Lock (%)", juce::NormalisableRange<float> (0.0f, 100.0f, 1.0f), 0.0f));
    params.push_back (std::make_unique<juce::AudioParameterFloat>  (juce::ParameterID { "crate_offset_ms", 33 },   "Beat Nudge (ms)", juce::NormalisableRange<float> (-250.0f, 250.0f, 0.1f), 0.0f));
    params.push_back (std::make_unique<juce::AudioParameterBool>   (juce::ParameterID { "crate_switch_bar", 33 },  "Switch On Next Bar", true));
    params.push_back (std::make_unique<juce::AudioParameterBool>   (juce::ParameterID { "crate_loop", 33 },        "Loop The Beat", true));
    params.push_back (std::make_unique<juce::AudioParameterFloat>  (juce::ParameterID { "crate_lowcut", 33 },      "Beat Low Cut (Hz)", juce::NormalisableRange<float> (20.0f, 400.0f, 1.0f, 0.4f), 20.0f));
    params.push_back (std::make_unique<juce::AudioParameterFloat>  (juce::ParameterID { "crate_xfade", 33 },       "Switch Crossfade (ms)", juce::NormalisableRange<float> (5.0f, 2000.0f, 1.0f, 0.35f), 30.0f));
    // v35: stems - split the playing beat into drums / bass / vocal / music and set each one's level (off by default)
    params.push_back (std::make_unique<juce::AudioParameterBool>   (juce::ParameterID { "crate_stems", 35 },       "Stems On", false));
    params.push_back (std::make_unique<juce::AudioParameterChoice> (juce::ParameterID { "crate_stem_mode", 37 },   "Stems: Fast / Clean", juce::StringArray { "Fast", "Clean (AI)" }, 0));
    params.push_back (std::make_unique<juce::AudioParameterFloat>  (juce::ParameterID { "crate_stem_drums", 35 },  "Stem: Drums (dB)", juce::NormalisableRange<float> (-60.0f, 6.0f, 0.1f), 0.0f));
    params.push_back (std::make_unique<juce::AudioParameterFloat>  (juce::ParameterID { "crate_stem_bass", 35 },   "Stem: Bass (dB)", juce::NormalisableRange<float> (-60.0f, 6.0f, 0.1f), 0.0f));
    params.push_back (std::make_unique<juce::AudioParameterFloat>  (juce::ParameterID { "crate_stem_vocal", 35 },  "Stem: Vocal (dB)", juce::NormalisableRange<float> (-60.0f, 6.0f, 0.1f), 0.0f));
    params.push_back (std::make_unique<juce::AudioParameterFloat>  (juce::ParameterID { "crate_stem_music", 35 },  "Stem: Music (dB)", juce::NormalisableRange<float> (-60.0f, 6.0f, 0.1f), 0.0f));
    params.push_back (std::make_unique<juce::AudioParameterFloat>  (juce::ParameterID { "crate_duck", 33 },        "Duck Beat Under Vocal (%)", juce::NormalisableRange<float> (0.0f, 100.0f, 0.1f), 0.0f));
    params.push_back (std::make_unique<juce::AudioParameterChoice> (juce::ParameterID { "crate_vocal_in", 33 },    "Vocals From", juce::StringArray { "This track", "This + Sidechain A", "This + Sidechain B", "This + Sidechain C", "This + Sidechain D" }, 0));
    // --- v32: surround / Atmos output - LFE send (off by default)
    params.push_back (std::make_unique<juce::AudioParameterFloat> (juce::ParameterID { "spatial_lfe", 32 }, "LFE Send", juce::NormalisableRange<float> (0.0f, 1.0f, 0.001f), 0.0f));
    // --- v31: The Aether - Foley from picture (off by default)
    params.push_back (std::make_unique<juce::AudioParameterFloat> (juce::ParameterID { "aether_foley", 31 }, "Foley From Picture (%)", juce::NormalisableRange<float> (0.0f, 100.0f, 0.1f), 0.0f));
    // --- v30: sidechain over Rack Link (any track sends, The Bridge feeds hosted plugins' sidechain input)
    params.push_back (std::make_unique<juce::AudioParameterChoice> (juce::ParameterID { "sc_send", 30 }, "Sidechain Send", juce::StringArray { "Off", "A", "B", "C", "D" }, 0));
    params.push_back (std::make_unique<juce::AudioParameterChoice> (juce::ParameterID { "bridge_sc", 30 }, "Bridge Sidechain In", juce::StringArray { "Off", "A", "B", "C", "D" }, 0));
    // --- v29: The Bridge CV knobs (each learnable onto a hosted plugin parameter)
    params.push_back (std::make_unique<juce::AudioParameterFloat> (juce::ParameterID { "bridge_k1", 29 }, "Bridge Knob 1", juce::NormalisableRange<float> (0.0f, 1.0f, 0.0001f), 0.5f));
    params.push_back (std::make_unique<juce::AudioParameterFloat> (juce::ParameterID { "bridge_k2", 29 }, "Bridge Knob 2", juce::NormalisableRange<float> (0.0f, 1.0f, 0.0001f), 0.5f));
    params.push_back (std::make_unique<juce::AudioParameterFloat> (juce::ParameterID { "bridge_k3", 29 }, "Bridge Knob 3", juce::NormalisableRange<float> (0.0f, 1.0f, 0.0001f), 0.5f));
    params.push_back (std::make_unique<juce::AudioParameterFloat> (juce::ParameterID { "bridge_k4", 29 }, "Bridge Knob 4", juce::NormalisableRange<float> (0.0f, 1.0f, 0.0001f), 0.5f));
    params.push_back (std::make_unique<juce::AudioParameterFloat> (juce::ParameterID { "bridge_k5", 29 }, "Bridge Knob 5", juce::NormalisableRange<float> (0.0f, 1.0f, 0.0001f), 0.5f));
    params.push_back (std::make_unique<juce::AudioParameterFloat> (juce::ParameterID { "bridge_k6", 29 }, "Bridge Knob 6", juce::NormalisableRange<float> (0.0f, 1.0f, 0.0001f), 0.5f));
    params.push_back (std::make_unique<juce::AudioParameterFloat> (juce::ParameterID { "bridge_k7", 29 }, "Bridge Knob 7", juce::NormalisableRange<float> (0.0f, 1.0f, 0.0001f), 0.5f));
    params.push_back (std::make_unique<juce::AudioParameterFloat> (juce::ParameterID { "bridge_k8", 29 }, "Bridge Knob 8", juce::NormalisableRange<float> (0.0f, 1.0f, 0.0001f), 0.5f));
    // --- v28: The Land outdoor acoustics (off by default)
    params.push_back (std::make_unique<juce::AudioParameterBool> (juce::ParameterID { "land_on", 28 }, "Outdoor Acoustics", false));
    params.push_back (std::make_unique<juce::AudioParameterChoice> (juce::ParameterID { "land_ground", 28 }, "Ground", juce::StringArray { "Grass", "Concrete", "Snow", "Water", "Sand", "Forest floor", "Gravel" }, 0));
    params.push_back (std::make_unique<juce::AudioParameterChoice> (juce::ParameterID { "land_terrain", 28 }, "Terrain", juce::StringArray { "Open field", "Valley", "Canyon", "Urban street" }, 0));
    params.push_back (std::make_unique<juce::AudioParameterFloat> (juce::ParameterID { "land_src_h", 28 }, "Source Height (m)", juce::NormalisableRange<float> (0.0f, 20.0f, 0.01f, 0.5f), 1.5f));
    params.push_back (std::make_unique<juce::AudioParameterFloat> (juce::ParameterID { "land_lis_h", 28 }, "Listener Height (m)", juce::NormalisableRange<float> (0.2f, 10.0f, 0.01f, 0.5f), 1.7f));
    params.push_back (std::make_unique<juce::AudioParameterFloat> (juce::ParameterID { "land_dist", 28 }, "Distance (m)", juce::NormalisableRange<float> (1.0f, 200.0f, 0.1f, 0.35f), 10.0f));
    params.push_back (std::make_unique<juce::AudioParameterFloat> (juce::ParameterID { "land_wind", 28 }, "Wind (%)", juce::NormalisableRange<float> (0.0f, 100.0f, 0.1f), 0.0f));
    params.push_back (std::make_unique<juce::AudioParameterFloat> (juce::ParameterID { "land_mix", 28 }, "Outdoor Mix (%)", juce::NormalisableRange<float> (0.0f, 100.0f, 0.1f), 100.0f));
    params.push_back (std::make_unique<juce::AudioParameterBool> (juce::ParameterID { "land_air", 28 }, "Air Absorption", true));
    // --- v34: The Loft (vertical elevation + silky air). Defaults pass the sound through unchanged.
    params.push_back (std::make_unique<juce::AudioParameterFloat> (juce::ParameterID { "loft_elev", 34 }, "Loft Elevation (deg)", juce::NormalisableRange<float> (-30.0f, 90.0f, 0.1f), 0.0f));
    params.push_back (std::make_unique<juce::AudioParameterFloat> (juce::ParameterID { "loft_ceil_h", 34 }, "Ceiling Height (m)", juce::NormalisableRange<float> (2.0f, 20.0f, 0.01f, 0.5f), 4.0f));
    params.push_back (std::make_unique<juce::AudioParameterFloat> (juce::ParameterID { "loft_ceiling", 34 }, "Ceiling Reflections (%)", juce::NormalisableRange<float> (0.0f, 100.0f, 0.1f), 0.0f));
    params.push_back (std::make_unique<juce::AudioParameterFloat> (juce::ParameterID { "loft_tail", 34 }, "Ceiling Tail (%)", juce::NormalisableRange<float> (0.0f, 100.0f, 0.1f), 0.0f));
    params.push_back (std::make_unique<juce::AudioParameterFloat> (juce::ParameterID { "loft_air", 34 }, "Air Tubes (%)", juce::NormalisableRange<float> (0.0f, 100.0f, 0.1f), 0.0f));
    params.push_back (std::make_unique<juce::AudioParameterFloat> (juce::ParameterID { "loft_air_hz", 34 }, "Air Freq (Hz)", juce::NormalisableRange<float> (6000.0f, 20000.0f, 1.0f, 0.5f), 12000.0f));
    params.push_back (std::make_unique<juce::AudioParameterFloat> (juce::ParameterID { "loft_smooth", 34 }, "Loft Smooth (%)", juce::NormalisableRange<float> (0.0f, 100.0f, 0.1f), 0.0f));
    params.push_back (std::make_unique<juce::AudioParameterFloat> (juce::ParameterID { "loft_spread", 34 }, "Loft Spread (%)", juce::NormalisableRange<float> (0.0f, 200.0f, 0.1f), 100.0f));
    params.push_back (std::make_unique<juce::AudioParameterFloat> (juce::ParameterID { "loft_mix", 34 }, "Loft Mix (%)", juce::NormalisableRange<float> (0.0f, 100.0f, 0.1f), 100.0f));
    // --- v34: Innerspace (virtual monitors on headphones; a monitoring tool, off by default, Safe Bounce bypasses it)
    params.push_back (std::make_unique<juce::AudioParameterBool> (juce::ParameterID { "inner_on", 34 }, "Innerspace Monitors", false));
    {
        juce::StringArray rooms { "No room (speakers only)" };
        for (const auto& room : SolutionDSP::listeningRooms()) rooms.add (room.name);
        params.push_back (std::make_unique<juce::AudioParameterChoice> (juce::ParameterID { "inner_room", 34 }, "Innerspace Room", rooms, 1));
    }
    params.push_back (std::make_unique<juce::AudioParameterFloat> (juce::ParameterID { "inner_room_amt", 34 }, "Room Amount (%)", juce::NormalisableRange<float> (0.0f, 100.0f, 0.1f), 100.0f));
    params.push_back (std::make_unique<juce::AudioParameterFloat> (juce::ParameterID { "inner_angle", 34 }, "Speaker Angle (deg)", juce::NormalisableRange<float> (10.0f, 60.0f, 0.1f), 30.0f));
    params.push_back (std::make_unique<juce::AudioParameterFloat> (juce::ParameterID { "inner_dist", 34 }, "Speaker Distance (m)", juce::NormalisableRange<float> (0.5f, 5.0f, 0.01f, 0.6f), 1.5f));
    params.push_back (std::make_unique<juce::AudioParameterFloat> (juce::ParameterID { "inner_turn", 34 }, "Head Turn (deg)", juce::NormalisableRange<float> (-180.0f, 180.0f, 0.1f), 0.0f));
    params.push_back (std::make_unique<juce::AudioParameterFloat> (juce::ParameterID { "inner_tilt", 34 }, "Head Tilt (deg)", juce::NormalisableRange<float> (-45.0f, 45.0f, 0.1f), 0.0f));
    params.push_back (std::make_unique<juce::AudioParameterFloat> (juce::ParameterID { "inner_head", 34 }, "Head Size (cm)", juce::NormalisableRange<float> (14.0f, 22.0f, 0.1f), 17.5f));
    params.push_back (std::make_unique<juce::AudioParameterFloat> (juce::ParameterID { "inner_track", 34 }, "Head Tracking (%)", juce::NormalisableRange<float> (0.0f, 100.0f, 0.1f), 100.0f));
    params.push_back (std::make_unique<juce::AudioParameterFloat> (juce::ParameterID { "inner_mix", 34 }, "Innerspace Mix (%)", juce::NormalisableRange<float> (0.0f, 100.0f, 0.1f), 100.0f));
    // --- v27: The Matrix modulation sources (routes live in the session state)
    params.push_back (std::make_unique<juce::AudioParameterFloat> (juce::ParameterID { "mtx_lfo1_rate", 27 }, "LFO 1 Rate (Hz)", juce::NormalisableRange<float> (0.01f, 20.0f, 0.001f, 0.3f), 0.5f));
    params.push_back (std::make_unique<juce::AudioParameterChoice> (juce::ParameterID { "mtx_lfo1_shape", 27 }, "LFO 1 Shape", juce::StringArray { "Sine", "Triangle", "Saw Up", "Saw Down", "Square", "S&H", "Smooth Random" }, 0));
    params.push_back (std::make_unique<juce::AudioParameterChoice> (juce::ParameterID { "mtx_lfo1_sync", 27 }, "LFO 1 Sync", juce::StringArray { "Free", "1/16", "1/8", "1/4", "1/2", "1 Bar", "2 Bars", "4 Bars" }, 0));
    params.push_back (std::make_unique<juce::AudioParameterFloat> (juce::ParameterID { "mtx_lfo2_rate", 27 }, "LFO 2 Rate (Hz)", juce::NormalisableRange<float> (0.01f, 20.0f, 0.001f, 0.3f), 1.0f));
    params.push_back (std::make_unique<juce::AudioParameterChoice> (juce::ParameterID { "mtx_lfo2_shape", 27 }, "LFO 2 Shape", juce::StringArray { "Sine", "Triangle", "Saw Up", "Saw Down", "Square", "S&H", "Smooth Random" }, 1));
    params.push_back (std::make_unique<juce::AudioParameterChoice> (juce::ParameterID { "mtx_lfo2_sync", 27 }, "LFO 2 Sync", juce::StringArray { "Free", "1/16", "1/8", "1/4", "1/2", "1 Bar", "2 Bars", "4 Bars" }, 0));
    params.push_back (std::make_unique<juce::AudioParameterFloat> (juce::ParameterID { "mtx_lfo3_rate", 27 }, "LFO 3 Rate (Hz)", juce::NormalisableRange<float> (0.01f, 20.0f, 0.001f, 0.3f), 0.25f));
    params.push_back (std::make_unique<juce::AudioParameterChoice> (juce::ParameterID { "mtx_lfo3_shape", 27 }, "LFO 3 Shape", juce::StringArray { "Sine", "Triangle", "Saw Up", "Saw Down", "Square", "S&H", "Smooth Random" }, 5));
    params.push_back (std::make_unique<juce::AudioParameterChoice> (juce::ParameterID { "mtx_lfo3_sync", 27 }, "LFO 3 Sync", juce::StringArray { "Free", "1/16", "1/8", "1/4", "1/2", "1 Bar", "2 Bars", "4 Bars" }, 0));
    params.push_back (std::make_unique<juce::AudioParameterFloat> (juce::ParameterID { "mtx_lfo4_rate", 27 }, "LFO 4 Rate (Hz)", juce::NormalisableRange<float> (0.01f, 20.0f, 0.001f, 0.3f), 2.0f));
    params.push_back (std::make_unique<juce::AudioParameterChoice> (juce::ParameterID { "mtx_lfo4_shape", 27 }, "LFO 4 Shape", juce::StringArray { "Sine", "Triangle", "Saw Up", "Saw Down", "Square", "S&H", "Smooth Random" }, 6));
    params.push_back (std::make_unique<juce::AudioParameterChoice> (juce::ParameterID { "mtx_lfo4_sync", 27 }, "LFO 4 Sync", juce::StringArray { "Free", "1/16", "1/8", "1/4", "1/2", "1 Bar", "2 Bars", "4 Bars" }, 0));
    params.push_back (std::make_unique<juce::AudioParameterFloat> (juce::ParameterID { "mtx_env_atk", 27 }, "ENV Attack (ms)", juce::NormalisableRange<float> (1.0f, 500.0f, 0.1f, 0.4f), 10.0f));
    params.push_back (std::make_unique<juce::AudioParameterFloat> (juce::ParameterID { "mtx_env_rel", 27 }, "ENV Release (ms)", juce::NormalisableRange<float> (10.0f, 2000.0f, 1.0f, 0.4f), 250.0f));
    params.push_back (std::make_unique<juce::AudioParameterFloat> (juce::ParameterID { "mtx_macro1", 27 }, "Macro 1", juce::NormalisableRange<float> (0.0f, 1.0f, 0.001f), 0.0f));
    params.push_back (std::make_unique<juce::AudioParameterFloat> (juce::ParameterID { "mtx_macro2", 27 }, "Macro 2", juce::NormalisableRange<float> (0.0f, 1.0f, 0.001f), 0.0f));
    params.push_back (std::make_unique<juce::AudioParameterFloat> (juce::ParameterID { "mtx_macro3", 27 }, "Macro 3", juce::NormalisableRange<float> (0.0f, 1.0f, 0.001f), 0.0f));
    params.push_back (std::make_unique<juce::AudioParameterFloat> (juce::ParameterID { "mtx_macro4", 27 }, "Macro 4", juce::NormalisableRange<float> (0.0f, 1.0f, 0.001f), 0.0f));
    // --- v26: The Orbit - tube stage (true bypass when off) + Regen Throttle clocked loop (mix 0 by default)
    params.push_back (std::make_unique<juce::AudioParameterBool> (juce::ParameterID { "orbit_tube_on", 26 }, "Tube Stage", false));
    params.push_back (std::make_unique<juce::AudioParameterFloat> (juce::ParameterID { "orbit_tube_drive", 26 }, "Tube Drive (%)", juce::NormalisableRange<float> (0.0f, 100.0f, 0.1f), 40.00f));
    params.push_back (std::make_unique<juce::AudioParameterFloat> (juce::ParameterID { "orbit_tube_bias", 26 }, "Tube Bias", juce::NormalisableRange<float> (-1.0f, 1.0f, 0.01f), 0.00f));
    params.push_back (std::make_unique<juce::AudioParameterFloat> (juce::ParameterID { "orbit_tube_mix", 26 }, "Tube Mix (%)", juce::NormalisableRange<float> (0.0f, 100.0f, 0.1f), 100.00f));
    params.push_back (std::make_unique<juce::AudioParameterFloat> (juce::ParameterID { "orbit_regen_mix", 26 }, "Regen Loop Mix (%)", juce::NormalisableRange<float> (0.0f, 100.0f, 0.1f), 0.00f));
    params.push_back (std::make_unique<juce::AudioParameterFloat> (juce::ParameterID { "orbit_regen_clock", 26 }, "Regen Clock (Hz)", juce::NormalisableRange<float> (2000.0f, 48000.0f, 1.0f), 12000.00f));
    params.push_back (std::make_unique<juce::AudioParameterChoice> (juce::ParameterID { "orbit_regen_time", 26 }, "Regen Time", juce::StringArray { "1/16", "1/8", "1/8 D", "1/4", "1/4 D", "1/2", "1 Bar", "Free" }, 3));
    params.push_back (std::make_unique<juce::AudioParameterFloat> (juce::ParameterID { "orbit_regen_ms", 26 }, "Regen Free (ms)", juce::NormalisableRange<float> (20.0f, 2000.0f, 1.0f), 375.00f));
    // --- v25: The Void acoustic modeller (off by default)
    params.push_back (std::make_unique<juce::AudioParameterBool> (juce::ParameterID { "void_on", 25 }, "Acoustic Modeller", false));
    params.push_back (std::make_unique<juce::AudioParameterFloat> (juce::ParameterID { "void_mix", 25 }, "Room Mix (%)", juce::NormalisableRange<float> (0.0f, 100.0f, 0.1f), 35.00f));
    params.push_back (std::make_unique<juce::AudioParameterFloat> (juce::ParameterID { "void_lx", 25 }, "Listener X", juce::NormalisableRange<float> (0.0f, 1.0f, 0.001f), 0.70f));
    params.push_back (std::make_unique<juce::AudioParameterFloat> (juce::ParameterID { "void_ly", 25 }, "Listener Y", juce::NormalisableRange<float> (0.0f, 1.0f, 0.001f), 0.50f));
    params.push_back (std::make_unique<juce::AudioParameterFloat> (juce::ParameterID { "void_sx", 25 }, "Source X", juce::NormalisableRange<float> (0.0f, 1.0f, 0.001f), 0.30f));
    params.push_back (std::make_unique<juce::AudioParameterFloat> (juce::ParameterID { "void_sy", 25 }, "Source Y", juce::NormalisableRange<float> (0.0f, 1.0f, 0.001f), 0.50f));
    params.push_back (std::make_unique<juce::AudioParameterFloat> (juce::ParameterID { "void_absorb", 25 }, "Wall Absorption (%)", juce::NormalisableRange<float> (0.0f, 100.0f, 0.1f), 30.00f));
    params.push_back (std::make_unique<juce::AudioParameterFloat> (juce::ParameterID { "void_warp", 25 }, "Space Warp (%)", juce::NormalisableRange<float> (-50.0f, 50.0f, 0.1f), 0.00f));
    params.push_back (std::make_unique<juce::AudioParameterFloat> (juce::ParameterID { "void_scramble", 25 }, "Phase Scramble (%)", juce::NormalisableRange<float> (0.0f, 100.0f, 0.1f), 0.00f));
    params.push_back (std::make_unique<juce::AudioParameterFloat> (juce::ParameterID { "void_size", 25 }, "Room Scale (%)", juce::NormalisableRange<float> (25.0f, 400.0f, 0.1f), 100.00f));
    params.push_back (std::make_unique<juce::AudioParameterFloat> (juce::ParameterID { "void_height", 25 }, "Ceiling (m)", juce::NormalisableRange<float> (1.5f, 30.0f, 0.01f), 3.00f));
    // --- v24: The Mosaic spectral morph (off by default; adds 4096 samples of latency only while on)
    params.push_back (std::make_unique<juce::AudioParameterBool>   (juce::ParameterID { "mosaic_on", 24 },       "Spectral Morph", false));
    params.push_back (std::make_unique<juce::AudioParameterFloat>  (juce::ParameterID { "mosaic_morph", 24 },    "Morph (%)", juce::NormalisableRange<float> (0.0f, 100.0f, 0.1f), 60.0f));
    params.push_back (std::make_unique<juce::AudioParameterFloat>  (juce::ParameterID { "mosaic_x", 24 },        "Morph X", juce::NormalisableRange<float> (0.0f, 1.0f, 0.001f), 0.5f));
    params.push_back (std::make_unique<juce::AudioParameterFloat>  (juce::ParameterID { "mosaic_y", 24 },        "Morph Y", juce::NormalisableRange<float> (0.0f, 1.0f, 0.001f), 0.5f));
    params.push_back (std::make_unique<juce::AudioParameterFloat>  (juce::ParameterID { "mosaic_preserve", 24 }, "Transient Preserve (%)", juce::NormalisableRange<float> (0.0f, 100.0f, 0.1f), 60.0f));
    params.push_back (std::make_unique<juce::AudioParameterChoice> (juce::ParameterID { "mosaic_fft", 24 },      "Morph FFT Size", juce::StringArray { "1024", "2048", "4096" }, 1));
    // --- v23: The Aether - particle cloud + delay (both mixes 0 by default: the original Aether sound)
    params.push_back (std::make_unique<juce::AudioParameterFloat> (juce::ParameterID { "aether_cloud", 23 }, "Particle Cloud (%)", juce::NormalisableRange<float> (0.0f, 100.0f, 0.1f), 0.0f));
    params.push_back (std::make_unique<juce::AudioParameterFloat> (juce::ParameterID { "aether_x", 23 }, "Cloud Texture", juce::NormalisableRange<float> (0.0f, 1.0f, 0.001f), 0.5f));
    params.push_back (std::make_unique<juce::AudioParameterFloat> (juce::ParameterID { "aether_y", 23 }, "Cloud Density", juce::NormalisableRange<float> (0.0f, 1.0f, 0.001f), 0.5f));
    params.push_back (std::make_unique<juce::AudioParameterFloat> (juce::ParameterID { "aether_scatter", 23 }, "Cloud Scatter (%)", juce::NormalisableRange<float> (0.0f, 100.0f, 0.1f), 60.0f));
    params.push_back (std::make_unique<juce::AudioParameterFloat> (juce::ParameterID { "aether_spread", 23 }, "Cloud Spread (%)", juce::NormalisableRange<float> (0.0f, 100.0f, 0.1f), 70.0f));
    params.push_back (std::make_unique<juce::AudioParameterChoice> (juce::ParameterID { "aether_pitch", 23 }, "Cloud Pitch", juce::StringArray { "Unison", "Octave Up", "Octave Down", "Fifth", "Shimmer" }, 0));
    params.push_back (std::make_unique<juce::AudioParameterBool> (juce::ParameterID { "aether_freeze", 23 }, "Cloud Freeze", false));
    params.push_back (std::make_unique<juce::AudioParameterFloat> (juce::ParameterID { "aether_dly_mix", 23 }, "Delay Mix (%)", juce::NormalisableRange<float> (0.0f, 100.0f, 0.1f), 0.0f));
    params.push_back (std::make_unique<juce::AudioParameterChoice> (juce::ParameterID { "aether_dly_time", 23 }, "Delay Time", juce::StringArray { "1/16", "1/8", "1/8 D", "1/4", "1/4 D", "1/2", "1 Bar", "Free" }, 2));
    params.push_back (std::make_unique<juce::AudioParameterFloat> (juce::ParameterID { "aether_dly_ms", 23 }, "Delay Free (ms)", juce::NormalisableRange<float> (10.0f, 2000.0f, 1.0f), 375.0f));
    params.push_back (std::make_unique<juce::AudioParameterFloat> (juce::ParameterID { "aether_dly_fb", 23 }, "Delay Feedback (%)", juce::NormalisableRange<float> (0.0f, 95.0f, 0.1f), 35.0f));
    params.push_back (std::make_unique<juce::AudioParameterFloat> (juce::ParameterID { "aether_dly_focus", 23 }, "Delay Focus (%)", juce::NormalisableRange<float> (0.0f, 100.0f, 0.1f), 0.0f));
    params.push_back (std::make_unique<juce::AudioParameterFloat> (juce::ParameterID { "aether_dly_soften", 23 }, "Delay Soften (%)", juce::NormalisableRange<float> (0.0f, 100.0f, 0.1f), 0.0f));
    params.push_back (std::make_unique<juce::AudioParameterFloat> (juce::ParameterID { "aether_dly_duck", 23 }, "Delay Duck (%)", juce::NormalisableRange<float> (0.0f, 100.0f, 0.1f), 0.0f));
    params.push_back (std::make_unique<juce::AudioParameterFloat> (juce::ParameterID { "aether_dly_tape", 23 }, "Delay Tape (%)", juce::NormalisableRange<float> (0.0f, 100.0f, 0.1f), 0.0f));
    params.push_back (std::make_unique<juce::AudioParameterBool> (juce::ParameterID { "aether_pingpong", 23 }, "Delay Ping-Pong", false));
    // --- v22: The Anchor clipper suite (off by default: the original Anchor sound, time-aligned)
    params.push_back (std::make_unique<juce::AudioParameterBool>   (juce::ParameterID { "anchor_on", 22 },      "Clipper Suite", false));
    params.push_back (std::make_unique<juce::AudioParameterFloat>  (juce::ParameterID { "anchor_drive", 22 },   "Clip Drive (dB)",  juce::NormalisableRange<float> (0.0f, 24.0f, 0.1f), 0.0f));
    params.push_back (std::make_unique<juce::AudioParameterChoice> (juce::ParameterID { "anchor_curve", 22 },   "Clip Curve", juce::StringArray { "Soft", "Gold", "Tube", "Hard", "Arctan", "Sine Fold" }, 1));
    params.push_back (std::make_unique<juce::AudioParameterFloat>  (juce::ParameterID { "anchor_knee", 22 },    "Clip Knee (%)",    juce::NormalisableRange<float> (0.0f, 100.0f, 0.1f), 50.0f));
    params.push_back (std::make_unique<juce::AudioParameterFloat>  (juce::ParameterID { "anchor_ceiling", 22 }, "Clip Ceiling (dB)", juce::NormalisableRange<float> (-12.0f, 0.0f, 0.1f), -0.3f));
    params.push_back (std::make_unique<juce::AudioParameterFloat>  (juce::ParameterID { "anchor_out", 22 },     "Clip Output (dB)",  juce::NormalisableRange<float> (-24.0f, 12.0f, 0.1f), 0.0f));
    params.push_back (std::make_unique<juce::AudioParameterFloat>  (juce::ParameterID { "anchor_blend", 22 },   "Clip Blend (%)",    juce::NormalisableRange<float> (0.0f, 100.0f, 0.1f), 100.0f));
    params.push_back (std::make_unique<juce::AudioParameterChoice> (juce::ParameterID { "anchor_os", 22 },      "Clip Oversampling", juce::StringArray { "1x", "2x", "4x", "8x", "16x" }, 2));
    params.push_back (std::make_unique<juce::AudioParameterBool>   (juce::ParameterID { "anchor_bands", 22 },   "4-Band Clipping", false));
    params.push_back (std::make_unique<juce::AudioParameterBool>   (juce::ParameterID { "anchor_dyn", 22 },     "Dynamic Multiband", false));
    params.push_back (std::make_unique<juce::AudioParameterBool>   (juce::ParameterID { "anchor_limit", 22 },   "Transparent Limiter Mode", false));
    params.push_back (std::make_unique<juce::AudioParameterBool>   (juce::ParameterID { "anchor_pam", 22 },     "PAM Phase Alignment", true));
    // --- v21: The Bunker low-end core (all neutral by default: the original Bunker sound is unchanged)
    params.push_back (std::make_unique<juce::AudioParameterFloat> (juce::ParameterID { "bunker_sub", 21 },    "Sub Harmonics (%)",     juce::NormalisableRange<float> (0.0f, 100.0f, 0.1f), 0.0f));
    params.push_back (std::make_unique<juce::AudioParameterFloat> (juce::ParameterID { "bunker_sub_hz", 21 }, "Sub Tracking (Hz)",     juce::NormalisableRange<float> (50.0f, 160.0f, 1.0f), 110.0f));
    params.push_back (std::make_unique<juce::AudioParameterFloat> (juce::ParameterID { "bunker_dyn", 21 },    "Dynamic Low Tamer (%)", juce::NormalisableRange<float> (0.0f, 100.0f, 0.1f), 0.0f));
    params.push_back (std::make_unique<juce::AudioParameterFloat> (juce::ParameterID { "bunker_w_low", 21 },  "Core Low Width (%)",    juce::NormalisableRange<float> (0.0f, 200.0f, 0.1f), 100.0f));
    params.push_back (std::make_unique<juce::AudioParameterFloat> (juce::ParameterID { "bunker_w_mid", 21 },  "Core Mid Width (%)",    juce::NormalisableRange<float> (0.0f, 200.0f, 0.1f), 100.0f));
    params.push_back (std::make_unique<juce::AudioParameterFloat> (juce::ParameterID { "bunker_w_high", 21 }, "Core High Width (%)",   juce::NormalisableRange<float> (0.0f, 200.0f, 0.1f), 100.0f));
    params.push_back (std::make_unique<juce::AudioParameterFloat> (juce::ParameterID { "bunker_x1", 21 },     "Core Low/Mid (Hz)",     juce::NormalisableRange<float> (60.0f, 300.0f, 1.0f, 0.5f), 120.0f));
    params.push_back (std::make_unique<juce::AudioParameterFloat> (juce::ParameterID { "bunker_x2", 21 },     "Core Mid/High (Hz)",    juce::NormalisableRange<float> (800.0f, 6000.0f, 1.0f, 0.5f), 2500.0f));
    // --- v20: Auto Safe Mode (beginner guard, off by default)
    params.push_back (std::make_unique<juce::AudioParameterBool>  (juce::ParameterID { "auto_safe", 20 }, "Auto Safe Mode", false));
    // --- v19: AI Analyze - cinematic cues (on), emotional resonance mapping (off)
    params.push_back (std::make_unique<juce::AudioParameterBool>  (juce::ParameterID { "cues_on", 19 },     "Cinematic Cues", true));
    params.push_back (std::make_unique<juce::AudioParameterBool>  (juce::ParameterID { "mood_follow", 19 }, "Emotional Resonance", false));
    params.push_back (std::make_unique<juce::AudioParameterFloat> (juce::ParameterID { "mood_amount", 19 }, "Emotional Resonance Amount",
                          juce::NormalisableRange<float> (0.0f, 1.0f, 0.01f), 0.5f));
    params.push_back (std::make_unique<juce::AudioParameterFloat> (juce::ParameterID { "dialogue_duck_db", 18 }, "Dialogue Duck Depth (dB)",
                          juce::NormalisableRange<float> (-12.0f, 0.0f, 0.1f), -6.0f));
    params.push_back (std::make_unique<juce::AudioParameterFloat> (juce::ParameterID { "transient_attack", 18 }, "Transient Attack (%)",
                          juce::NormalisableRange<float> (-100.0f, 100.0f, 1.0f), 40.0f));
    params.push_back (std::make_unique<juce::AudioParameterFloat> (juce::ParameterID { "transient_sustain", 18 }, "Transient Sustain (%)",
                          juce::NormalisableRange<float> (-100.0f, 100.0f, 1.0f), 0.0f));
    // --- v17: DC Guard (on by default): ~1 Hz DC blocker on the input and right before the limiter
    params.push_back (std::make_unique<juce::AudioParameterBool> (juce::ParameterID { "dc_guard", 17 }, "DC Guard", true));
    // --- v17: Lookahead limiter (5 ms instead of 1.5 ms: smoother on fast transients, +3.5 ms latency)
    params.push_back (std::make_unique<juce::AudioParameterBool> (juce::ParameterID { "limiter_lookahead", 17 }, "Lookahead Limiter", false));
    // The Bunker: let the Infrasonic Lift's skirt also fill 15-30 Hz (off = true infrasonics only)
    params.push_back (std::make_unique<juce::AudioParameterBool> (juce::ParameterID { "infra_lift_wide", 17 }, "Infrasonic Lift Wide (15-30 Hz)", false));
    // --- v16: The Bunker - Infrasonic Lift (boost centred on 7.63 Hz instead of cutting below 18 Hz)
    params.push_back (std::make_unique<juce::AudioParameterBool>  (juce::ParameterID { "infra_lift", 16 }, "Infrasonic Lift", false));
    params.push_back (std::make_unique<juce::AudioParameterFloat> (juce::ParameterID { "infra_lift_db", 16 }, "Infrasonic Lift (dB)",
                          juce::NormalisableRange<float> (0.0f, 12.0f, 0.01f), 6.0f));
    // --- v15: the creature that represents this track in the 3D world
    params.push_back (std::make_unique<juce::AudioParameterChoice> (juce::ParameterID { "stage_creature", 15 }, "Stage Creature",
                          juce::StringArray { "Auto", "Manta ray", "Phoenix", "Jellyfish", "Serpent", "Firefly swarm", "Orb guardian",
                                              "Whale", "Dragon", "Owl", "Butterfly", "Octopus", "Koi fish", "Comet", "Crystal" }, 0));   // new ones appended: saved picks keep their creature
    // --- v13: 3D stage - distance and motion paths
    {
        juce::NormalisableRange<float> range (0.5f, 40.0f, 0.01f);
        range.setSkewForCentre (4.0f);
        params.push_back (std::make_unique<juce::AudioParameterFloat> (juce::ParameterID { "stage_distance", 13 }, "Distance (m)", range, 2.0f));
    }
    params.push_back (std::make_unique<juce::AudioParameterBool>   (juce::ParameterID { "motion_on", 13 }, "Motion Path", false));
    params.push_back (std::make_unique<juce::AudioParameterChoice> (juce::ParameterID { "motion_rate", 13 }, "Motion Rate",
                          juce::StringArray { "1/4 bar", "1/2 bar", "1 bar", "2 bars", "4 bars", "8 bars", "16 bars" }, 4));
    // --- v12: Safe Bounce - monitoring tools switch themselves off during offline bounces
    params.push_back (std::make_unique<juce::AudioParameterBool>   (juce::ParameterID { "safe_bounce", 12 }, "Safe Bounce (auto-bypass monitoring tools)", true));
    // v36: sleep when silent. Neutral by design: it only skips the DSP once input and output have both been silent for 1 s.
    params.push_back (std::make_unique<juce::AudioParameterBool>   (juce::ParameterID { "idle_sleep", 36 }, "Sleep When Silent", true));
    // --- v38: The Pit Wall - automatic gain staging (only runs in The Pit Wall; SET does nothing until LEVEL IT, so it passes through)
    {
        juce::StringArray speeds; for (const auto& sp : SolutionDSP::PitWallCore::speeds()) speeds.add (sp.name);
        params.push_back (std::make_unique<juce::AudioParameterBool>   (juce::ParameterID { "pw_on", 38 },     "Pit Wall On", true));
        params.push_back (std::make_unique<juce::AudioParameterChoice> (juce::ParameterID { "pw_mode", 38 },   "Pit Wall Mode", juce::StringArray { "SET", "RIDE" }, 0));
        params.push_back (std::make_unique<juce::AudioParameterFloat>  (juce::ParameterID { "pw_target", 38 }, "Target Level (dBFS RMS)", juce::NormalisableRange<float> (-30.0f, -6.0f, 0.1f), -18.0f));
        params.push_back (std::make_unique<juce::AudioParameterFloat>  (juce::ParameterID { "pw_ceiling", 38 }, "Peak Ceiling (dBFS)", juce::NormalisableRange<float> (-20.0f, 0.0f, 0.1f), -6.0f));
        params.push_back (std::make_unique<juce::AudioParameterFloat>  (juce::ParameterID { "pw_gate", 38 },   "Gate (dBFS)", juce::NormalisableRange<float> (-80.0f, -20.0f, 0.1f), -50.0f));
        params.push_back (std::make_unique<juce::AudioParameterChoice> (juce::ParameterID { "pw_speed", 38 },  "Speed Preset", speeds, 0));
        params.push_back (std::make_unique<juce::AudioParameterFloat>  (juce::ParameterID { "pw_custom_speed", 38 }, "Custom Speed (dB/s)", juce::NormalisableRange<float> (0.2f, 24.0f, 0.01f, 0.5f), 3.0f));
        params.push_back (std::make_unique<juce::AudioParameterFloat>  (juce::ParameterID { "pw_look", 38 },   "Custom Look (s)", juce::NormalisableRange<float> (0.3f, 5.0f, 0.01f, 0.6f), 1.5f));
        params.push_back (std::make_unique<juce::AudioParameterFloat>  (juce::ParameterID { "pw_range", 38 },  "Range (dB)", juce::NormalisableRange<float> (3.0f, 36.0f, 0.1f), 24.0f));
        params.push_back (std::make_unique<juce::AudioParameterFloat>  (juce::ParameterID { "pw_trim", 38 },   "Pit Wall Trim (dB)", juce::NormalisableRange<float> (-12.0f, 12.0f, 0.1f), 0.0f));
        params.push_back (std::make_unique<juce::AudioParameterBool>   (juce::ParameterID { "pw_freeze", 38 }, "Freeze Fader", false));
        params.push_back (std::make_unique<juce::AudioParameterBool>   (juce::ParameterID { "pw_learn", 38 },  "LEVEL IT (listening)", false));
        params.push_back (std::make_unique<juce::AudioParameterFloat>  (juce::ParameterID { "pw_fader", 38 },  "Pit Wall Fader (dB)", juce::NormalisableRange<float> (-36.0f, 36.0f, 0.01f), 0.0f));
        params.push_back (std::make_unique<juce::AudioParameterChoice> (juce::ParameterID { "pw_write", 38 },  "Fader Moves", juce::StringArray { "Live", "Write automation", "Read automation" }, 0));
        params.push_back (std::make_unique<juce::AudioParameterChoice> (juce::ParameterID { "pw_group", 38 },  "Pit Wall Link Group", juce::StringArray { "Off", "A", "B", "C", "D" }, 0));
        params.push_back (std::make_unique<juce::AudioParameterBool>   (juce::ParameterID { "pw_scope", 38 },  "Send Readings To The Scope", false));
    }
    // --- v11: Auto-Align (time + polarity between mics on the same source)
    params.push_back (std::make_unique<juce::AudioParameterChoice> (juce::ParameterID { "align_role", 11 }, "Auto-Align Role",
                          juce::StringArray { "Off", "Reference", "Align to reference" }, 0));
    params.push_back (std::make_unique<juce::AudioParameterFloat>  (juce::ParameterID { "align_delay_ms", 11 }, "Align Delay (ms)", juce::NormalisableRange<float> (0.0f, 20.0f, 0.001f), 0.0f));
    params.push_back (std::make_unique<juce::AudioParameterBool>   (juce::ParameterID { "align_invert", 11 }, "Align Polarity Invert", false));
    // --- v10: Unmask (frequency-specific make-room via Rack Link)
    params.push_back (std::make_unique<juce::AudioParameterChoice> (juce::ParameterID { "unmask_role", 10 }, "Unmask Role",
                          juce::StringArray { "Off", "Priority (vocal / kick)", "Make room" }, 0));
    params.push_back (std::make_unique<juce::AudioParameterFloat>  (juce::ParameterID { "unmask_depth", 10 }, "Unmask Depth (dB)", juce::NormalisableRange<float> (0.0f, 12.0f, 0.1f), 6.0f));
    // --- v9: listening room library (monitoring)
    {
        juce::StringArray rooms { "Off" };
        for (const auto& room : SolutionDSP::listeningRooms()) rooms.add (room.name);
        params.push_back (std::make_unique<juce::AudioParameterChoice> (juce::ParameterID { "listen_room", 9 }, "Listening Room", rooms, 0));
    }
    // --- v8: Pro Tricks
    params.push_back (std::make_unique<juce::AudioParameterFloat>  (juce::ParameterID { "trim_in_db", 8 },     "Input Trim (dB)",  juce::NormalisableRange<float> (-24.0f, 24.0f, 0.1f), 0.0f));
    params.push_back (std::make_unique<juce::AudioParameterFloat>  (juce::ParameterID { "trim_out_db", 8 },    "Output Trim (dB)", juce::NormalisableRange<float> (-24.0f, 24.0f, 0.1f), 0.0f));
    params.push_back (std::make_unique<juce::AudioParameterBool>   (juce::ParameterID { "ab_bypass", 8 },      "A/B: Original (Loudness Matched)", false));
    params.push_back (std::make_unique<juce::AudioParameterBool>   (juce::ParameterID { "delta_listen", 8 },   "Delta: Hear What Changed", false));
    params.push_back (std::make_unique<juce::AudioParameterFloat>  (juce::ParameterID { "mono_lows_hz", 8 },   "Mono The Lows Below (Hz, 0 = off)", juce::NormalisableRange<float> (0.0f, 300.0f, 1.0f), 0.0f));
    params.push_back (std::make_unique<juce::AudioParameterBool>   (juce::ParameterID { "phase_guard", 8 },    "Phase Guard (Mono-Safe Width)", false));
    {
        juce::StringArray services { "Off" };
        for (const auto& svc : SolutionDSP::streamingServices()) services.add (svc.name);
        params.push_back (std::make_unique<juce::AudioParameterChoice> (juce::ParameterID { "stream_preview", 8 }, "Streaming Preview", services, 0));
    }
    params.push_back (std::make_unique<juce::AudioParameterFloat>  (juce::ParameterID { "smooth_amount", 8 },  "Smooth (Harshness)", juce::NormalisableRange<float> (0.0f, 1.0f, 0.01f), 0.0f));
    params.push_back (std::make_unique<juce::AudioParameterFloat>  (juce::ParameterID { "phone_bass", 8 },     "Phone Bass", juce::NormalisableRange<float> (0.0f, 1.0f, 0.01f), 0.0f));
    // --- v7: fixed 115 Hz mode notch - Off / On (original, always) / Auto (only when 115 Hz builds up)
    params.push_back (std::make_unique<juce::AudioParameterChoice> (juce::ParameterID { "mode_notch", 7 },      "115 Hz Mode Notch",
                          juce::StringArray { "Off", "On", "Auto" }, 2));
    // --- v6: neural character
    params.push_back (std::make_unique<juce::AudioParameterFloat>  (juce::ParameterID { "char_amount", 6 },     "Character Amount", juce::NormalisableRange<float> (0.0f, 1.0f, 0.01f), 1.0f));
    params.push_back (std::make_unique<juce::AudioParameterFloat>  (juce::ParameterID { "char_drive", 6 },      "Character Drive (dB)", juce::NormalisableRange<float> (-12.0f, 18.0f, 0.1f), 0.0f));
    // --- v5: stem focus
    params.push_back (std::make_unique<juce::AudioParameterChoice> (juce::ParameterID { "stem_focus", 5 },      "Stem Focus",
                          juce::StringArray { "Off (whole mix)", "Drums / hits", "Tonal / sustained", "Vocal / centre" }, 0));
    params.push_back (std::make_unique<juce::AudioParameterBool>   (juce::ParameterID { "stem_listen", 5 },     "Stem Focus Listen", false));
    // --- v4: binaural headphone rendering
    params.push_back (std::make_unique<juce::AudioParameterBool>   (juce::ParameterID { "binaural_mode", 4 },     "Binaural Headphone Mode", false));
    // --- v3: measured room correction
    params.push_back (std::make_unique<juce::AudioParameterBool>   (juce::ParameterID { "room_correct_on", 3 },     "Room Correction", false));
    params.push_back (std::make_unique<juce::AudioParameterFloat>  (juce::ParameterID { "room_correct_amount", 3 }, "Room Correction Amount", juce::NormalisableRange<float> (0.0f, 1.0f, 0.01f), 1.0f));
    // --- v2: Rack Link + Glue
    params.push_back (std::make_unique<juce::AudioParameterInt>    (juce::ParameterID { "link_group", 2 },        "Rack Link Group", 0, 4, 0,
                          juce::AudioParameterIntAttributes().withStringFromValueFunction ([] (int v, int) { return v == 0 ? juce::String ("Off") : juce::String::charToString ((juce::juce_wchar) ('A' + v - 1)); })));
    params.push_back (std::make_unique<juce::AudioParameterBool>   (juce::ParameterID { "link_duck_send", 2 },    "Duck Others In Group", false));
    params.push_back (std::make_unique<juce::AudioParameterFloat>  (juce::ParameterID { "link_duck_depth", 2 },   "Link Duck Depth (dB)", juce::NormalisableRange<float> (0.0f, 18.0f, 0.1f), 6.0f));
    params.push_back (std::make_unique<juce::AudioParameterFloat>  (juce::ParameterID { "glue_amount", 2 },       "Glue", juce::NormalisableRange<float> (0.0f, 1.0f, 0.01f), 0.0f));
    params.push_back (std::make_unique<juce::AudioParameterBool>   (juce::ParameterID { "glue_follow_suite", 2 }, "Follow Suite Glue", false));
    params.push_back (std::make_unique<juce::AudioParameterBool>   (juce::ParameterID { "dialogue_duck", 1 },        "Duck Under Dialogue", false));

    return { params.begin(), params.end() };
}

juce::String SolutionAudioProcessor::getCcMapString() const
{
    juce::StringArray parts;
    for (int cc = 0; cc < 128; ++cc)
    {
        const int idx = ccToParamIndex[(size_t) cc].load (std::memory_order_relaxed);
        if (idx >= 0 && idx < (int) learnableParamIds.size()) parts.add (juce::String (cc) + "=" + learnableParamIds[(size_t) idx]);
    }
    return parts.joinIntoString (";");
}

void SolutionAudioProcessor::setCcMapString (const juce::String& map)
{
    for (auto& slot : ccToParamIndex) slot.store (-1, std::memory_order_relaxed);
    for (auto& part : juce::StringArray::fromTokens (map, ";", ""))
        setCcMapping (part.upToFirstOccurrenceOf ("=", false, false).getIntValue(), part.fromFirstOccurrenceOf ("=", false, false));
}

bool SolutionAudioProcessor::setCcMapping (int cc, const juce::String& paramId)
{
    if (cc < 0 || cc > 127) return false;
    if (paramId.isEmpty()) { ccToParamIndex[(size_t) cc].store (-1); return true; }
    for (size_t i = 0; i < learnableParamIds.size(); ++i)
        if (learnableParamIds[i] == paramId) { ccToParamIndex[(size_t) cc].store ((int) i); return true; }
    return false;
}

void SolutionAudioProcessor::panicReset()
{
    // suspendProcessing() waits for the audio thread to leave processBlock and makes the host output
    // silence, so re-preparing every DSP stage here is safe and nothing glitches mid-block.
    if (preparedSampleRate <= 0.0 || preparedBlockSize <= 0) return;
    suspendProcessing (true);
    prepareToPlay (preparedSampleRate, preparedBlockSize);
    loudness.requestReset();
    panicFadeRemaining.store ((int) (0.1 * preparedSampleRate));
    panicCount.fetch_add (1);
    suspendProcessing (false);
}

void SolutionAudioProcessor::panicResetEverywhere()
{
    for (size_t i = 0; i < rackLinkBus->slots.size(); ++i)
        if (rackLinkBus->slots[i].active.load() && (int) i != rackSlot)
            rackLinkBus->slots[i].panicRequest = true;      // each instance resets itself on its own timer
    panicReset();
}

void SolutionAudioProcessor::prepareToPlay (double sampleRate, int samplesPerBlock)
{
    preparedSampleRate = sampleRate;
    preparedBlockSize = samplesPerBlock;
    infraLift.prepare (sampleRate);
    bunkerCore.prepare (sampleRate, juce::jmax (16, samplesPerBlock));
    spatial.prepare (getChannelLayoutOfBus (false, 0), sampleRate);
    {   // a named speaker set for a discrete output (saved with the session)
        int want = -1; const auto id = getUiProperty ("speakerSet");
        for (size_t i = 0; i < SolutionDSP::speakerSets().size(); ++i) if (id == SolutionDSP::speakerSets()[i].id) want = (int) i;
        spatialSetWant.store (want); spatialSetSeen.store (want); spatialSetHave.store (-1);
        const auto out = getChannelLayoutOfBus (false, 0);
        if (want >= 0 && out.getAmbisonicOrder() < 0 && out.size() == SolutionDSP::speakerSets()[(size_t) want].count)
        { spatial.prepareSet (SolutionDSP::speakerSets()[(size_t) want], sampleRate); spatialSetHave.store (want); }
    }
    stereoBus.setSize (2, juce::jmax (16, samplesPerBlock));
    anchorCore.prepare (sampleRate, juce::jmax (16, samplesPerBlock));
    if (moduleId == SolutionDSP::ModuleId::Aether) { aetherCore.prepare (sampleRate, juce::jmax (16, samplesPerBlock)); foley.prepare (sampleRate); }
    if (moduleId == SolutionDSP::ModuleId::Mosaic) mosaicCore.prepare (sampleRate, juce::jmax (16, samplesPerBlock));
    if (moduleId == SolutionDSP::ModuleId::Bridge) { bridge.prepare (sampleRate, juce::jmax (16, samplesPerBlock)); scBuf.setSize (2, juce::jmax (16, samplesPerBlock) * 2); }
    if (isCrate())
    {   // session tools: cue mix buffers, the rolling take buffer, the cue monitor ring
        const int mb = juce::jmax (16, samplesPerBlock);
        crateCueBuf.setSize (2, mb); crateCueVoc.setSize (2, mb); crateCueTap.setSize (2, mb); crateCueBuf.clear(); crateCueValid.store (0);
        crateCueReverb.setSampleRate (sampleRate); juce::Reverb::Parameters rp; rp.roomSize = 0.7f; rp.damping = 0.45f; rp.wetLevel = 1.0f; rp.dryLevel = 0.0f; rp.width = 1.0f; crateCueReverb.setParameters (rp); crateCueReverb.reset();
        crateCueDecim = juce::jmax (1, (int) std::lround (sampleRate / 24000.0));
        crateCueRing.assign ((size_t) (sampleRate / crateCueDecim * 4.0) * 2, 0); crateCueWrite.store (0); crateCueAccN = 0; crateCueAccL = crateCueAccR = 0;
        crateRescueRing.prepare (crateRescueMin, sampleRate, mb);
        crateHumFs = sampleRate;
        crateMidiApply();
    }
    if (isCrate()) { crateDj.prepare (sampleRate, juce::jmax (16, samplesPerBlock)); crateCore.prepare (sampleRate, juce::jmax (16, samplesPerBlock)); scBuf.setSize (2, juce::jmax (16, samplesPerBlock) * 2); crateVocalLatOn = crateWantsVocalLatency(); if (crateNow != nullptr) crateCore.requestBeat (crateNow.get(), true); }
    bridgeLatencyNow = bridgeLatency();
    if (moduleId == SolutionDSP::ModuleId::Land) landCore.prepare (sampleRate, juce::jmax (16, samplesPerBlock));
    if (moduleId == SolutionDSP::ModuleId::Loft) loftCore.prepare (sampleRate, juce::jmax (16, samplesPerBlock));
    if (moduleId == SolutionDSP::ModuleId::PitWall) { pitWallCore.prepare (sampleRate); pwApplyLock.store (true); pwPrevLearn = false; pwLastBar = -1; pwVuIn = pwVuOut = 0.0; }   // the locked SET gain comes back
    if (moduleId == SolutionDSP::ModuleId::Innerspace) innerspaceCore.prepare (sampleRate, juce::jmax (16, samplesPerBlock));
    if (moduleId == SolutionDSP::ModuleId::Orbit) orbitCore.prepare (sampleRate, juce::jmax (16, samplesPerBlock));
    if (moduleId == SolutionDSP::ModuleId::Void) { voidCore.prepare (sampleRate, juce::jmax (16, samplesPerBlock)); voidHash = -1; updateVoidRoom(); }
    mosaicLatencyOn = mosaicActive();
    dcGuardIn.prepare (sampleRate);
    voiceDetector.prepare (sampleRate);
    dialogueDucker.prepare (sampleRate);
    transientShaper.prepare (sampleRate);
    dcGuardOut.prepare (sampleRate);
   #if ! SOLUTION_HEADLESS
    diagBridge->sampleRate = sampleRate;
   #endif
    juce::dsp::ProcessSpec spec { sampleRate, static_cast<juce::uint32> (samplesPerBlock), 2 };
    moduleEngine.prepare (spec);
    dryCopy.setSize (2, samplesPerBlock, false, true, true);
    dryDelay.prepare (2, moduleEngine.getLatencySamples() + anchorLatency() + mosaicLatency() + crateLatency() + bridgeLatencyNow);
    ceilingLimiter.prepare (sampleRate, limiterLookaheadMs());
    glue.prepare (sampleRate);
    roomCorrector.prepare (sampleRate);
    binaural.prepare (sampleRate);
    monoLows.prepare (sampleRate, samplesPerBlock);
    listeningRoom.prepare (sampleRate);
    unmask.prepare (sampleRate);
    distanceStage.prepare (sampleRate);
    alignDelayLine.prepare ({ sampleRate, (juce::uint32) samplesPerBlock, 2 });
    alignDelayLine.setMaximumDelayInSamples ((int) std::ceil (0.021 * sampleRate) + 8);
    alignDelayLine.reset();
    smoother.prepare (sampleRate);
    phoneBass.prepare (sampleRate);
    abMatcher.prepare (sampleRate);
    for (auto* g : { &trimInGain, &trimOutGain, &previewGain }) g->reset (sampleRate, 0.05);
    measureOut.setSize (2, samplesPerBlock, false, true, true);
    duckKey.prepare (sampleRate);
    ducker.prepare (sampleRate);
    loudness.prepare (sampleRate);
    stemSplitter.prepare (sampleRate, samplesPerBlock);
    stemRest.setSize (2, samplesPerBlock, false, true, true);
    restDelay.prepare (2, moduleEngine.getLatencySamples());
    lastStemMode = static_cast<int> (apvts.getRawParameterValue ("stem_focus")->load());
    stemActive = lastStemMode != 0;
    updateLatencyNow();
   #if JucePlugin_Enable_ARA
    prepareToPlayForARA (sampleRate, samplesPerBlock, getMainBusNumOutputChannels(), getProcessingPrecision());
   #endif
}

void SolutionAudioProcessor::releaseResources()
{
   #if JucePlugin_Enable_ARA
    releaseResourcesForARA();
   #endif
    moduleEngine.reset();
    dryDelay.reset();
    ceilingLimiter.reset();
}

bool SolutionAudioProcessor::isBusesLayoutSupported (const BusesLayout& layouts) const
{
    // Stereo as always, plus surround / Dolby Atmos beds / ambisonics on the output (the module processes in
    // stereo and the Spatial Renderer places it at the 3D stage position). Input: mono, stereo or the same layout.
    // Every layout the host offers: mono .. 64 channels (any surround / Atmos / speaker array), ambisonics up to 7th order.
    using CS = juce::AudioChannelSet;
    const auto out = layouts.getMainOutputChannelSet(), in = layouts.getMainInputChannelSet();
    const bool outOk = ! out.isDisabled() && out.size() >= 1 && out.size() <= SolutionDSP::SpatialRenderer::maxCh && out.getAmbisonicOrder() <= 7;
    const bool inOk = in == CS::stereo() || in == CS::mono() || in == out;
    for (int i = 1; i < layouts.outputBuses.size(); ++i)          // The Crate's artist cue output: off, mono or stereo
    { const auto aux = layouts.outputBuses.getReference (i); if (! aux.isDisabled() && aux != CS::stereo() && aux != CS::mono()) return false; }
    if (layouts.inputBuses.size() > 1) return false;
    return outOk && inOk;
}

void SolutionAudioProcessor::processBlock (juce::AudioBuffer<float>& buffer, juce::MidiBuffer& midiMessages)
{
    if (auto* ph = getPlayHead())                    // the host's transport, on every block of every module (even asleep):
        if (auto pos = ph->getPosition())            // headset play / stop shows it and decides what Space would do
        {
            hostPlaying.store (pos->getIsPlaying(), std::memory_order_relaxed);
            if (auto bpm = pos->getBpm()) hostBpm.store (*bpm, std::memory_order_relaxed);
            if (auto q = pos->getPpqPosition()) hostPpq.store (*q, std::memory_order_relaxed);
            if (auto ts = pos->getTimeSignature()) hostBeatsPerBar.store (ts->numerator * 4.0 / std::max (1, ts->denominator), std::memory_order_relaxed);
            hostPosMs.store (juce::Time::getMillisecondCounter() | 1u, std::memory_order_relaxed);
        }
   #if JucePlugin_Enable_ARA
    if (isPlaybackRenderer())
    {   // ARA: the host gives no audio - the clips on this track are played here (The Pit Wall: each at its CLIP GAIN), then
        // everything else runs on them exactly as it would on the track's input
        const int mainCh = juce::jmin (buffer.getNumChannels(), juce::jmax (1, getMainBusNumOutputChannels()));
        juce::AudioBuffer<float> mainView (buffer.getArrayOfWritePointers(), mainCh, buffer.getNumSamples());
        juce::AudioPlayHead::PositionInfo pos;
        if (auto* ph = getPlayHead()) if (auto p = ph->getPosition()) pos = *p;
        processBlockForARA (mainView, isNonRealtime() ? juce::AudioProcessor::Realtime::no : juce::AudioProcessor::Realtime::yes, pos);
    }
   #endif
    auto* aux = getBusCount (false) > 1 ? getBus (false, 1) : nullptr;
    if (aux == nullptr || ! aux->isEnabled() || aux->getNumberOfChannels() == 0) { crateCueValid.store (0, std::memory_order_relaxed); processMain (buffer, midiMessages); return; }
    // The Crate with its "Artist cue" output on: the main bus is processed as always, then the cue mix goes out on the second pair
    const int len = buffer.getNumSamples(), first = aux->getChannelIndexInProcessBlockBuffer (0), cueCh = aux->getNumberOfChannels();
    const int mainCh = juce::jmax (getMainBusNumInputChannels(), getMainBusNumOutputChannels());
    crateCueValid.store (0, std::memory_order_relaxed);
    {
        juce::AudioBuffer<float> mainView (buffer.getArrayOfWritePointers(), juce::jmin (mainCh, buffer.getNumChannels()), len);
        processMain (mainView, midiMessages);
    }
    const int valid = crateCueValid.load (std::memory_order_relaxed);
    for (int c = 0; c < cueCh && first + c < buffer.getNumChannels(); ++c)
    {
        float* o = buffer.getWritePointer (first + c);
        if (valid >= len && crateCueBuf.getNumSamples() >= len)
        {
            if (cueCh == 1) for (int i = 0; i < len; ++i) o[i] = 0.5f * (crateCueBuf.getSample (0, i) + crateCueBuf.getSample (1, i));
            else juce::FloatVectorOperations::copy (o, crateCueBuf.getReadPointer (juce::jmin (c, 1)), len);
        }
        else juce::FloatVectorOperations::clear (o, len);
    }
}

void SolutionAudioProcessor::processMain (juce::AudioBuffer<float>& buffer, juce::MidiBuffer& midiMessages)
{
    const int outCh = getMainBusNumOutputChannels(), inCh = getMainBusNumInputChannels(), len = buffer.getNumSamples();
    if (outCh == 2 && inCh == 2) { processStereoCore (buffer, midiMessages); atmosPush (buffer, len); return; }
    if (outCh == 2 && inCh == 1) { if (buffer.getNumChannels() > 1) buffer.copyFrom (1, 0, buffer, 0, 0, len); processStereoCore (buffer, midiMessages); atmosPush (buffer, len); return; }
    if (const int want = spatialSetWant.load (std::memory_order_relaxed); want != spatialSetSeen.load (std::memory_order_relaxed))
    {   // the speaker set was changed in the speaker map (no allocation)
        const auto out = getChannelLayoutOfBus (false, 0);
        const bool fits = want >= 0 && out.getAmbisonicOrder() < 0 && out.size() == SolutionDSP::speakerSets()[(size_t) want].count;
        if (fits) spatial.prepareSet (SolutionDSP::speakerSets()[(size_t) want], preparedSampleRate); else spatial.prepare (out, preparedSampleRate);
        spatialSetHave.store (fits ? want : -1, std::memory_order_relaxed); spatialSetSeen.store (want, std::memory_order_relaxed);
    }
    // Surround / Atmos / ambisonics: fold the input to stereo, process, then place it on the speakers.
    if (stereoBus.getNumSamples() < len) stereoBus.setSize (2, len, false, false, true);     // only if the host exceeds its announced block size
    const auto inSet = getChannelLayoutOfBus (true, 0);
    SolutionDSP::SpatialRenderer::downmix (buffer, inSet, stereoBus, len);
    juce::AudioBuffer<float> st (stereoBus.getArrayOfWritePointers(), 2, len);
    processStereoCore (st, midiMessages);
    atmosPush (st, len);
    if (sleeping.load (std::memory_order_relaxed))                                       // asleep: silence on every speaker
    { for (int ch = 0; ch < buffer.getNumChannels(); ++ch) juce::FloatVectorOperations::clear (buffer.getWritePointer (ch), len); return; }
    const bool moving = pv ("motion_on") > 0.5f;
    const float az = moving ? animAz.load() : pv ("stage_azimuth"), el = moving ? animEl.load() : pv ("stage_elevation");
    spatial.render (st.getReadPointer (0), st.getReadPointer (1), buffer, len, az, el, pv ("stage_width"), pv ("spatial_lfe"));
}

bool SolutionAudioProcessor::canSleep (const juce::MidiBuffer& midi)
{
    using M = SolutionDSP::ModuleId;
    if (pv ("idle_sleep") < 0.5f || isNonRealtime() || ! midi.isEmpty()) return false;     // bounces always run the full chain
    if (moduleId == M::Crate || moduleId == M::Bridge || moduleId == M::Matrix) return false;   // they can play without input
    if (pv ("sc_send") > 0.5f || isRoomCapturing() || offloadActive.load()) return false;    // others read our sidechain; a sweep plays
    if (const int as = atmosCap.getState(); as == SolutionAtmos::Capture::armed || as == SolutionAtmos::Capture::recording) return false;   // Send to Atmos is recording
    if (apvts.getRawParameterValue ("tape_cal_tone")->load() > 0.5f) return false;          // the calibration tone plays by itself
    if (auto* f = apvts.getRawParameterValue ("aether_foley")) if (f->load() > 0.0f) return false;   // foley from picture
    return true;
}

void SolutionAudioProcessor::processStereoCore (juce::AudioBuffer<float>& buffer, juce::MidiBuffer& midiMessages)
{
    constexpr float quiet = 1.0e-7f;                                   // -140 dBFS
    const int n = buffer.getNumSamples();
    auto peak = [&buffer, n]
    {
        float m = 0.0f;
        for (int ch = 0; ch < juce::jmin (2, buffer.getNumChannels()); ++ch) m = juce::jmax (m, buffer.getMagnitude (ch, 0, n));
        return m;
    };
    const float inPeak = peak();
    const bool may = canSleep (midiMessages);
    // 10 s of silence in and out: longer than any echo the suite can make (a 1-bar delay at 30 BPM is 8 s)
    if (may && inPeak < quiet && quietSamples >= (juce::int64) (preparedSampleRate * 10.0))
    {
        // zero the samples themselves: AudioBuffer::clear() only sets a flag on a buffer already marked clear, and the
        // write pointers below drop that flag, which would let old memory through
        for (int ch = 0; ch < buffer.getNumChannels(); ++ch) juce::FloatVectorOperations::clear (buffer.getWritePointer (ch), n);
        sleeping.store (true, std::memory_order_relaxed);
        stageAct[0].store (0.0f, std::memory_order_relaxed);
        loudness.process (buffer.getWritePointer (0), buffer.getWritePointer (1), n);   // meters fall as they would
        ownLoadSmoothed *= 0.9f; dqsOwnLoad.store (ownLoadSmoothed, std::memory_order_relaxed);
        if (rackSlot >= 0) rackLinkBus->slots[(size_t) rackSlot].cpuLoad.store (ownLoadSmoothed, std::memory_order_relaxed);
        return;
    }
    sleeping.store (false, std::memory_order_relaxed);
    processStereoCoreAwake (buffer, midiMessages);
    quietSamples = (may && inPeak < quiet && peak() < quiet) ? quietSamples + n : 0;
}

void SolutionAudioProcessor::processStereoCoreAwake (juce::AudioBuffer<float>& buffer, juce::MidiBuffer& midiMessages)
{
    juce::ScopedNoDenormals noDenormals;
    stageAct[0].store (juce::jmax (buffer.getRMSLevel (0, 0, buffer.getNumSamples()), buffer.getNumChannels() > 1 ? buffer.getRMSLevel (1, 0, buffer.getNumSamples()) : 0.0f), std::memory_order_relaxed);
    if (offloadActive.load (std::memory_order_acquire))
    {
        // LAN / local DSP offload: the node does the processing; we play what it sent back.
        if (! offload->hasFailed())
        {
            offload->process (buffer.getWritePointer (0), buffer.getWritePointer (1), buffer.getNumSamples());
            loudness.process (buffer.getWritePointer (0), buffer.getWritePointer (1), buffer.getNumSamples());
            return;
        }
        offloadFellBack = true;                // the timer reconnects us to local processing
    }
    const auto blockStartTicks = juce::Time::getHighResolutionTicks();
    {
        // DQS: decide this block's oversampling from the suite's real-time load.
        float summed = 0.0f; int active = 0;
        for (const auto& sl : rackLinkBus->slots)
            if (sl.active.load (std::memory_order_relaxed)) { summed += sl.cpuLoad.load (std::memory_order_relaxed); ++active; }
        const float suite = SolutionDSP::DqsController::suiteLoad (summed, active, juce::SystemStats::getNumCpus());
        dqsSuiteLoad.store (suite, std::memory_order_relaxed);
        const int level = dqs.update (static_cast<int> (pv ("dqs_mode")), isNonRealtime(), suite,
                                      pv ("dqs_threshold") / 100.0f,
                                      buffer.getNumSamples() / std::max (1.0, preparedSampleRate));
        moduleEngine.setQualityLevel (level);
        dqsLevel.store (moduleEngine.getQualityLevel(), std::memory_order_relaxed);
    }
    {
        // Diagnostics: input clipping and broken samples (NaN/Inf would blow up every filter after us).
        bool clipped = false, bad = false;
        for (int ch = 0; ch < getTotalNumInputChannels() && ch < buffer.getNumChannels(); ++ch)
        {
            const float* d = buffer.getReadPointer (ch);
            for (int i = 0; i < buffer.getNumSamples(); ++i)
            {
                const float v = d[i];
                if (! std::isfinite (v)) bad = true;
                else if (std::abs (v) >= 1.0f) clipped = true;
            }
        }
        if (bad)     { diag.badSamples.fetch_add (1, std::memory_order_relaxed); buffer.clear(); }
        if (clipped) diag.inputClips.fetch_add (1, std::memory_order_relaxed);
    }

    // Handle MIDI CC Learn & hardware controller automation
    for (const auto meta : midiMessages)
    {
        const auto msg = meta.getMessage();
        if (msg.isController())
        {
            const int cc = msg.getControllerNumber();
            const float norm = static_cast<float> (msg.getControllerValue()) / 127.0f;
            const int armed = learnArmedIndex.exchange (-1, std::memory_order_relaxed);
            if (armed >= 0 && cc >= 0 && cc < 128)
            {
                ccToParamIndex[static_cast<size_t> (cc)].store (armed, std::memory_order_relaxed);
                lastLearnedCc.store (cc, std::memory_order_relaxed);
                learnSeq.fetch_add (1, std::memory_order_relaxed);
            }
            const int mappedIdx = (cc >= 0 && cc < 128) ? ccToParamIndex[static_cast<size_t> (cc)].load (std::memory_order_relaxed) : -1;
            if (mappedIdx >= 0 && mappedIdx < static_cast<int> (learnableParamIds.size()))
            {
                if (auto* param = apvts.getParameter (learnableParamIds[static_cast<size_t> (mappedIdx)]))
                {
                    param->setValueNotifyingHost (norm);
                    if (touchFlags != nullptr) touchFlags[(size_t) mappedIdx].store (true, std::memory_order_relaxed);   // a hand on a controller, not automation
                }
            }
        }
    }

    const int numSamples = buffer.getNumSamples();
    if (buffer.getNumChannels() < 2 || numSamples == 0)
        return;
    if (moduleId == SolutionDSP::ModuleId::Matrix) runMatrixSources (buffer, numSamples);
    {   // timeline position for the Rack Link sidechain (host position while playing, own counter otherwise)
        long long pos = -1;
        if (auto* ph = getPlayHead()) if (auto p = ph->getPosition()) if (p->getIsPlaying()) if (auto t = p->getTimeInSamples()) pos = *t;
        scPos = pos >= 0 ? pos : scFree; scFree += numSamples;
        const int send = (int) pv ("sc_send");
        if (send > 0) rackLinkBus->mod.sidechain[(size_t) (send - 1)].write (buffer.getReadPointer (0), buffer.getReadPointer (1), numSamples, scPos);
    }
    applyModRoutes();

    if (dryCopy.getNumSamples() < numSamples)
        dryCopy.setSize (2, numSamples, false, false, true);

    // Safe Bounce: during an offline render the monitoring tools step aside (settings are kept).
    const bool bouncing = isNonRealtime() && pv ("safe_bounce") > 0.5f;
    auto monitorOn = [&] (const char* id) { return apvts.getRawParameterValue (id)->load() > 0.5f; };
    {
        int mask = 0;
        if (monitorOn ("ab_bypass"))       mask |= monAB;
        if (monitorOn ("delta_listen"))    mask |= monDelta;
        if (monitorOn ("stream_preview"))  mask |= monStream;
        if (monitorOn ("listen_room"))     mask |= monRoom;
        if (monitorOn ("room_correct_on")) mask |= monCorrection;
        if (monitorOn ("stem_listen") && pv ("stem_focus") > 0.5f) mask |= monStemSolo;
        if (monitorOn ("tape_cal_tone"))   mask |= monCalTone;
        if (monitorOn ("binaural_mode") || (moduleId == SolutionDSP::ModuleId::Innerspace && monitorOn ("inner_on"))) mask |= monBinaural;
        monitorMask.store (mask, std::memory_order_relaxed);
        if (rackSlot >= 0) rackLinkBus->slots[(size_t) rackSlot].monitorMask.store (mask, std::memory_order_relaxed);
    }

    // Auto-Align: share the raw input (timeline-stamped) and apply this track's alignment.
    {
        const int alignRole = static_cast<int> (pv ("align_role"));
        if (rackSlot >= 0 && alignRole != 0)
        {
            long long t = ownTimeline;
            bool valid = true;
            if (auto* ph = getPlayHead())
            {
                valid = false;
                if (auto pos = ph->getPosition())
                    if (pos->getIsPlaying())
                        if (auto ts = pos->getTimeInSamples()) { t = *ts; valid = true; }
            }
            auto& slot = rackLinkBus->slots[(size_t) rackSlot];
            slot.alignRole.store (alignRole, std::memory_order_relaxed);
            if (valid)
            {
                const auto* l = buffer.getReadPointer (0); const auto* r = buffer.getReadPointer (1);
                constexpr int N = SolutionDSP::RackSlot::alignRingSize;
                for (int i = 0; i < numSamples; ++i) slot.alignRing[(size_t) (((t + i) % N + N) % N)] = 0.5f * (l[i] + r[i]);
                slot.alignRingEnd.store (t + numSamples, std::memory_order_release);
            }
        }
        else if (rackSlot >= 0)
            rackLinkBus->slots[(size_t) rackSlot].alignRole.store (0, std::memory_order_relaxed);
        ownTimeline += numSamples;

        const float delaySamples = pv ("align_delay_ms") * 0.001f * (float) preparedSampleRate;
        const bool invert = pv ("align_invert") > 0.5f;
        if (delaySamples > 0.001f || invert)
        {
            alignDelayLine.setDelay (delaySamples);
            const float sign = invert ? -1.0f : 1.0f;
            for (int ch = 0; ch < 2; ++ch)
            {
                auto* d = buffer.getWritePointer (ch);
                for (int i = 0; i < numSamples; ++i) { alignDelayLine.pushSample (ch, d[i]); d[i] = sign * alignDelayLine.popSample (ch); }
            }
        }
    }

    // Auto gain staging: listen to the raw input, then the message thread sets the trims.
    if (autoStageState.load (std::memory_order_relaxed) == 1)
    {
        for (int ch = 0; ch < 2; ++ch)
        {
            const auto* d = buffer.getReadPointer (ch);
            for (int i = 0; i < numSamples; ++i) autoStageSum += (double) d[i] * d[i];
        }
        autoStageCount += numSamples;
        if (autoStageCount >= (long long) (3.0 * preparedSampleRate))
        {
            autoStageResultDb.store ((float) (10.0 * std::log10 (autoStageSum / (2.0 * (double) autoStageCount) + 1e-20)));
            autoStageState.store (2, std::memory_order_release);
        }
    }

    // DC Guard (input): remove any DC offset before it can push the saturators off-centre.
    const bool dcGuardOn = pv ("dc_guard") > 0.5f;
    if (dcGuardOn)
    {
        dcGuardIn.process (buffer.getWritePointer (0), buffer.getWritePointer (1), numSamples);
        const double dc = std::abs (dcGuardIn.removedDc());
        if (! inputDcFlag && dc > 0.001) { inputDcFlag = true; diag.dcEvents.fetch_add (1, std::memory_order_relaxed); }   // > -60 dBFS
        else if (inputDcFlag && dc < 0.0005) inputDcFlag = false;
    }
    else { dcGuardIn.reset(); inputDcFlag = false; }

    // Input trim (gain staging into the module).
    trimInGain.setTargetValue (juce::Decibels::decibelsToGain (pv ("trim_in_db")));
    if (trimInGain.isSmoothing() || trimInGain.getTargetValue() != 1.0f)
        for (int i = 0; i < numSamples; ++i)
        {
            const float g = trimInGain.getNextValue();
            buffer.getWritePointer (0)[i] *= g; buffer.getWritePointer (1)[i] *= g;
        }

    // Dialogue source: detect speech on this track and tell the music tracks (Rack Link).
    {
        const bool isDialogue = pv ("dialogue_source") > 0.5f;
        if (isDialogue) voiceDetector.process (buffer.getReadPointer (0), buffer.getReadPointer (1), numSamples);
        else            voiceDetector.reset();
        voiceConfidence.store (isDialogue ? voiceDetector.getConfidence() : 0.0f, std::memory_order_relaxed);
        if (rackSlot >= 0)
        {
            auto& me = rackLinkBus->slots[(size_t) rackSlot];
            me.dialogueSource.store (isDialogue, std::memory_order_relaxed);
            me.voice.store (voiceConfidence.load (std::memory_order_relaxed), std::memory_order_relaxed);
        }
    }

    for (int ch = 0; ch < 2; ++ch)
        dryCopy.copyFrom (ch, 0, buffer, ch, 0, numSamples);

    // Room measurement: record the raw input (mic) and prepare the sweep for the output.
    const bool measuring = isRoomCapturing() && measureOut.getNumSamples() >= numSamples;
    if (measuring)
        measurement.process (dryCopy.getReadPointer (0), dryCopy.getReadPointer (1),
                             measureOut.getWritePointer (0), measureOut.getWritePointer (1), numSamples);

    // Rack Link: publish this instance's group / duck key (taken from its input).
    const int linkGroup   = static_cast<int> (pv ("link_group"));
    const bool duckSender = pv ("link_duck_send") > 0.5f;
    const float keyLevel  = duckKey.process (dryCopy.getReadPointer (0), dryCopy.getReadPointer (1), numSamples);
    if (rackSlot >= 0)
    {
        auto& slot = rackLinkBus->slots[(size_t) rackSlot];
        slot.group.store (linkGroup, std::memory_order_relaxed);
        slot.duckSource.store (duckSender && linkGroup > 0, std::memory_order_relaxed);
        slot.keyLevel.store (duckSender ? keyLevel : 0.0f, std::memory_order_relaxed);
        slot.heartbeat.fetch_add (1, std::memory_order_relaxed);

        // Unmask: a priority track publishes its band levels (from its input).
        const int role = static_cast<int> (pv ("unmask_role"));
        slot.unmaskRole.store (role, std::memory_order_relaxed);
        {   // every track publishes its band levels: Unmask uses the priority's, the 3D stage colours and clash detection use all
            std::array<float, SolutionDSP::Unmask::numBands> levels;
            unmask.measure (dryCopy.getReadPointer (0), dryCopy.getReadPointer (1), numSamples, levels);
            double wsum = 0.0, psum = 0.0;
            for (size_t b = 0; b < levels.size(); ++b)
            {
                slot.bandDb[b].store (levels[b], std::memory_order_relaxed);
                const double pw = std::pow (10.0, levels[b] / 10.0);
                wsum += pw * std::log2 (SolutionDSP::Unmask::centres[b]); psum += pw;
            }
            if (psum > 1e-9) slot.toneHz.store ((float) std::pow (2.0, wsum / psum), std::memory_order_relaxed);
        }
    }

    // Stem Focus: split the input; the module processes only the focus stem, the rest passes through.
    const int stemMode = static_cast<int> (pv ("stem_focus"));
    if (stemMode != lastStemMode)
    {
        if ((stemMode != 0) != (lastStemMode != 0)) { stemSplitter.reset(); restDelay.reset(); stemActive = stemMode != 0; triggerAsyncUpdate(); }
        lastStemMode = stemMode;
    }
    const bool stemOn = stemMode != 0 && stemRest.getNumSamples() >= numSamples;
    const bool stemListen = stemOn && monitorOn ("stem_listen") && ! bouncing;
    if (stemOn)
    {
        stemSplitter.process (buffer.getWritePointer (0), buffer.getWritePointer (1),
                              stemRest.getWritePointer (0), stemRest.getWritePointer (1), numSamples,
                              static_cast<SolutionDSP::StemSplitter::Mode> (stemMode));
        for (int ch = 0; ch < 2; ++ch)          // dry = focus + rest = the input, delayed like the wet path
        {
            dryCopy.copyFrom (ch, 0, buffer, ch, 0, numSamples);
            dryCopy.addFrom (ch, 0, stemRest, ch, 0, numSamples);
        }
        juce::AudioBuffer<float> restView (stemRest.getArrayOfWritePointers(), 2, numSamples);
        restDelay.process (restView, numSamples);
    }

    dryDelay.process (dryCopy, numSamples);

    SolutionDSP::ProcessParams p;
    p.azimuthDeg      = pv ("stage_azimuth");
    p.elevationDeg    = pv ("stage_elevation");
    p.depth           = pv ("stage_depth");
    p.haasMs          = pv ("stage_haas_itd");
    p.width           = pv ("stage_width");
    p.anchorHz        = pv ("stage_anchor_hz");
    p.midDb           = pv ("stage_ms_mid");
    p.sideDb          = pv ("stage_ms_side");
    p.roomMix         = pv ("room_match_mix");
    p.roomProfile     = static_cast<int> (pv ("room_profile"));
    p.patchOrder      = static_cast<int> (pv ("patch_order"));
    p.wetMix          = pv ("global_mix");
    p.ultraWide       = pv ("ultra_wide");
    p.tapeCalTone     = monitorOn ("tape_cal_tone") && ! bouncing;
    p.cvModDepth      = pv ("cv_mod_depth");
    p.clipperShape    = static_cast<int> (pv ("clipper_shape"));
    p.regenThrottle   = pv ("regen_throttle");
    p.modeNotch       = static_cast<int> (pv ("mode_notch"));
    const bool infraOn = moduleId == SolutionDSP::ModuleId::Bunker && pv ("infra_lift") > 0.5f;
    p.infraLift       = infraOn;

    // 3D stage: distance, and the motion path (locked to the host's bars when it's playing).
    if (auto* ph = getPlayHead())                    // the host's transport state (voice control won't press "play" twice)
        if (auto pos = ph->getPosition())
        {
            hostPlaying.store (pos->getIsPlaying(), std::memory_order_relaxed); hostRecording.store (pos->getIsRecording(), std::memory_order_relaxed);
            if (auto ts = pos->getTimeInSeconds()) hostTimeSec.store (*ts, std::memory_order_relaxed);
            if (auto fr = pos->getFrameRate()) hostFps.store (fr->getEffectiveRate(), std::memory_order_relaxed);
            if (auto bpm = pos->getBpm()) hostBpm.store (*bpm, std::memory_order_relaxed);
            if (auto q = pos->getPpqPosition()) hostPpq.store (*q, std::memory_order_relaxed);
            if (auto ts = pos->getTimeSignature()) hostBeatsPerBar.store (ts->numerator * 4.0 / std::max (1, ts->denominator), std::memory_order_relaxed);
        }
    if (moodTap.isEnabled()) moodTap.push (dryCopy.getReadPointer (0), dryCopy.getReadPointer (1), numSamples);
    if (smartTap.isEnabled()) smartTap.push (dryCopy.getReadPointer (0), dryCopy.getReadPointer (1), numSamples);   // smart start listens to the input
    {   // Emotional resonance mapping: gentle offsets on drive, space and width (set by the mood analyser)
        p.depth   = juce::jlimit (0.0f, 1.0f, p.depth   + moodDepthOff.load (std::memory_order_relaxed));
        p.roomMix = juce::jlimit (0.0f, 1.0f, p.roomMix + moodRoomOff.load (std::memory_order_relaxed));
        p.width   = juce::jlimit (0.0f, 2.0f, p.width   + moodWidthOff.load (std::memory_order_relaxed));
    }

    float stageDistance = pv ("stage_distance");
    if (pv ("motion_on") > 0.5f)
    {
        bool playing = false; double ppq = 0.0, beatsPerBar = 4.0;
        if (auto* ph = getPlayHead())
            if (auto pos = ph->getPosition())
            {
                playing = pos->getIsPlaying();
                if (auto q = pos->getPpqPosition()) ppq = *q; else playing = false;
                if (auto ts = pos->getTimeSignature()) beatsPerBar = ts->numerator * 4.0 / std::max (1, ts->denominator);
            }
        const int rate = static_cast<int> (pv ("motion_rate"));
        const double bars = SolutionDSP::MotionPlayer::rateBars[(size_t) juce::jlimit (0, 6, rate)];
        SolutionDSP::MotionPoint mp;
        if (motion.evaluate (SolutionDSP::MotionPlayer::phaseFor (playing, ppq, beatsPerBar, bars, motionFreeSeconds), mp))
        {
            p.azimuthDeg = mp.az; p.elevationDeg = juce::jlimit (-90.0f, 90.0f, mp.el); stageDistance = mp.dist;
        }
        motionFreeSeconds += numSamples / std::max (1.0, preparedSampleRate);
    }
    animAz.store (p.azimuthDeg, std::memory_order_relaxed);
    animEl.store (p.elevationDeg, std::memory_order_relaxed);
    animDist.store (stageDistance, std::memory_order_relaxed);
    if (rackSlot >= 0)
    {
        auto& slot = rackLinkBus->slots[(size_t) rackSlot];
        slot.posAz.store (p.azimuthDeg, std::memory_order_relaxed); slot.posEl.store (p.elevationDeg, std::memory_order_relaxed);
        slot.posDist.store (stageDistance, std::memory_order_relaxed); slot.posWidth.store (p.width, std::memory_order_relaxed);
        slot.creature.store ((int) pv ("stage_creature"), std::memory_order_relaxed);
    }

    // Binaural mode places the sound around the head itself, so the engine's pan/Haas steps aside.
    const bool binauralOn = pv ("binaural_mode") > 0.5f;
    float binauralAz = p.azimuthDeg, binauralEl = p.elevationDeg;
    const float binauralWidth = p.width;
    if (headTracker->enabled.load (std::memory_order_relaxed) && headTracker->isFresh())
    {
        // Turn your head right and the mix stays put: sources move left relative to you.
        binauralAz -= headTracker->yaw();
        while (binauralAz > 180.0f) binauralAz -= 360.0f;
        while (binauralAz < -180.0f) binauralAz += 360.0f;
        binauralEl = juce::jlimit (-90.0f, 90.0f, binauralEl - headTracker->pitch());
    }
    if (binauralOn) { p.azimuthDeg = 0.0f; p.haasMs = 0.0f; }

    if (stemListen)
        p.wetMix = 1.0f;         // listen mode: hear exactly what's being targeted, unprocessed
    else
    {
        // Auto Safe Mode: extreme drive, character and transient settings are eased back, and if the output
        // keeps slamming the ceiling the drive backs off further until it doesn't.
        const bool safeOn = pv ("auto_safe") > 0.5f;
        float tAtk = pv ("transient_attack") / 100.0f, tSus = pv ("transient_sustain") / 100.0f;
        if (safeOn)
        {
            const float hit = limiterGainReductionDb.load (std::memory_order_relaxed);          // last block's ceiling reduction (negative dB)
            const float target = juce::jlimit (0.0f, 0.35f, (-hit - 1.0f) * 0.07f);             // > 1 dB of limiting: start easing off
            const float blk = (float) numSamples / (float) juce::jmax (1.0, getSampleRate());
            autoSafeBackoff += (target - autoSafeBackoff) * juce::jmin (1.0f, blk / (target > autoSafeBackoff ? 0.3f : 2.0f));
            auto ease = [] (float v, float knee) { return v <= knee ? v : knee + (v - knee) * 0.2f; };
            const float d0 = p.depth;
            p.depth = juce::jmax (0.0f, ease (p.depth, 0.45f) - autoSafeBackoff);
            tAtk = juce::jlimit (-0.6f, 0.6f, tAtk); tSus = juce::jlimit (-0.6f, 0.6f, tSus);
            autoSafeHolding.store (juce::jmax (0.0f, d0 - p.depth), std::memory_order_relaxed);
            // Hot input into the saturators: pad it going in and make it up coming out, so the clean ceiling
            // limiter catches the peaks instead of harsh clipping (same loudness, far less grit).
            const float rmsDb = juce::Decibels::gainToDecibels (juce::jmax (buffer.getRMSLevel (0, 0, numSamples), buffer.getRMSLevel (1, 0, numSamples)), -100.0f);
            const float padTarget = juce::jlimit (0.0f, 12.0f, rmsDb + 18.0f);                 // keep the drive stage near -18 dBFS RMS
            autoSafePadDb += (padTarget - autoSafePadDb) * juce::jmin (1.0f, blk / 0.15f);
            buffer.applyGainRamp (0, numSamples, autoSafeLastPad, juce::Decibels::decibelsToGain (-autoSafePadDb));
            autoSafeLastPad = juce::Decibels::decibelsToGain (-autoSafePadDb);
        }
        else { autoSafeBackoff = 0.0f; autoSafePadDb = 0.0f; autoSafeLastPad = 1.0f; autoSafeHolding.store (0.0f, std::memory_order_relaxed); }
        if (pv ("transient_sculpt") > 0.5f)      // before the saturators, so they see the shaped hits
            transientShaper.process (buffer.getWritePointer (0), buffer.getWritePointer (1), numSamples, tAtk, tSus);
        else
            transientShaper.reset();
        moduleEngine.process (moduleId, buffer, p, *rackLinkBus);
        if (moduleId == SolutionDSP::ModuleId::Crate)
        {
            if (crateDjOn.load (std::memory_order_relaxed) && ! midiMessages.isEmpty()) crateMidiIn (midiMessages, numSamples);
            else if (crateDjOn.load (std::memory_order_relaxed)) crateMidiIn ({}, numSamples);
            // vocals: this track, plus any Solution track sending on a Rack Link sidechain
            const int vin = (int) pv ("crate_vocal_in");
            if (vin > 0 && scBuf.getNumSamples() >= numSamples)
            {
                rackLinkBus->mod.sidechain[(size_t) (vin - 1)].read (scBuf.getWritePointer (0), scBuf.getWritePointer (1), numSamples, scPos, numSamples);
                buffer.addFrom (0, 0, scBuf, 0, 0, numSamples); buffer.addFrom (1, 0, scBuf, 1, 0, numSamples);
            }
            SolutionDSP::Crate::CrateCore::Transport ct;
            bool hostPlay = false;
            if (auto* ph = getPlayHead())
                if (auto pos = ph->getPosition())
                {
                    hostPlay = pos->getIsPlaying();
                    if (auto q = pos->getPpqPosition()) ct.ppq = *q; else hostPlay = false;
                    if (auto b = pos->getBpm()) ct.bpm = *b;
                    if (auto ts = pos->getTimeSignature()) ct.beatsPerBar = ts->numerator * 4.0 / std::max (1, ts->denominator);
                }
            // live tools: a song loop on our own clock (hook check, A/B lock, practice)
            SolutionDSP::Crate::SongLoop loop;
            const int loopMode = crateLoopMode.load (std::memory_order_relaxed);
            double loopSpeed = 1.0;
            if (loopMode != crateLoopOff)
            {
                loop.startPpq = crateLoopStart.load (std::memory_order_relaxed); loop.lenPpq = crateLoopLen.load (std::memory_order_relaxed);
                loop.countInBeats = crateLoopCountIn.load (std::memory_order_relaxed); loop.countEveryTake = crateLoopEvery.load (std::memory_order_relaxed);
                if (loopMode == crateLoopPractice) loopSpeed = juce::jlimit (0.5, 1.0, crateLoopSpeed.load (std::memory_order_relaxed));
            }
            crateHostPlayingA.store (hostPlay, std::memory_order_relaxed);
            if (hostPlay) { ct.playing = true; cratePreviewPpq = ct.ppq; crateLoopCounting.store (false, std::memory_order_relaxed); crateClockHeld.store (false, std::memory_order_relaxed); }
            else if ((cratePreview.load() || loop.active()) && ! crateClockHeld.load (std::memory_order_relaxed))
            {   // DAW stopped (or the Standalone app): run from our own clock so you can still audition beats (the headset's STOP holds it)
                ct.playing = true; ct.bpm = (hostBpm.load() > 1.0 ? hostBpm.load() : 120.0) * loopSpeed;
                if (const double lq = crateLocateReq.exchange (-1.0, std::memory_order_acq_rel); lq >= 0.0) cratePreviewPpq = lq;   // the headset's TO START / bar
                if (loop.active())
                {
                    if (crateLoopRestart.exchange (false, std::memory_order_acq_rel)) cratePreviewPpq = loop.begin();
                    else if (cratePreviewPpq < loop.begin() || cratePreviewPpq >= loop.startPpq + loop.lenPpq) cratePreviewPpq = loop.begin();
                    ct.loop = &loop;
                }
                ct.ppq = cratePreviewPpq;
                int takes = 0;
                cratePreviewPpq = loop.advance (cratePreviewPpq, numSamples / preparedSampleRate * ct.bpm / 60.0, takes);
                crateOwnPpq.store (cratePreviewPpq, std::memory_order_relaxed);
                if (takes > 0) crateLoopTakes.fetch_add (takes, std::memory_order_relaxed);
                crateLoopCounting.store (loop.counting (ct.ppq), std::memory_order_relaxed);
            }
            SolutionDSP::Crate::CrateCore::Params cp;
            cp.beatGain = juce::Decibels::decibelsToGain (pv ("crate_beat_level"), -59.9f);
            cp.vocalGain = juce::Decibels::decibelsToGain (pv ("crate_vocal_level"), -59.9f);
            if (crateDjOn.load (std::memory_order_relaxed)) cp.vocalGain = 1.0f;
            cp.keyMode = (int) pv ("crate_key_mode");
            const int manualKey = (int) pv ("crate_vocal_key") - 1;
            cp.vocalKey = manualKey >= 0 ? manualKey : crateVocalKey.load (std::memory_order_relaxed);
            cp.vocalCents = manualKey >= 0 ? 0.0 : crateVocalCents.load (std::memory_order_relaxed);
            cp.tempoMult = (int) pv ("crate_tempo");
            cp.offsetBeats = pv ("crate_offset_beats"); cp.offsetMs = pv ("crate_offset_ms");
            cp.altBeat = crateAltBeat.load (std::memory_order_acquire); cp.altOffsetBeats = crateAltBeats.load (std::memory_order_relaxed); cp.altOffsetMs = crateAltMs.load (std::memory_order_relaxed);
            cp.switchOnBar = pv ("crate_switch_bar") > 0.5f; cp.loop = pv ("crate_loop") > 0.5f;
            cp.lowCutHz = pv ("crate_lowcut"); cp.xfadeMs = pv ("crate_xfade"); cp.loudMatch = pv ("crate_loudmatch") > 0.5f;
            crateStemParams (cp);
            cp.tagMuteOn = crateTagMuteFlag.load (std::memory_order_relaxed);
            // duck the beat while the vocal is singing (smooth, up to -12 dB)
            const float duck = pv ("crate_duck") / 100.0f;
            {   // pocket lock: the beat's swing follows the singer's
                const float pk = pv ("crate_pocket") / 100.0f;
                if (pk > 0.0f) if (auto* nb = crateCore.playingBeat()) cp.pocket = (crateVocalSwingA.load (std::memory_order_relaxed) - nb->a.swing) * pk;
            }
            {   // auto-arrange map (message thread swaps it; we acknowledge which one we read)
                const int m = crateMapActive.load (std::memory_order_acquire); crateMapSeen.store (m, std::memory_order_release);
                if (crateMapLen[(size_t) m] > 0) { cp.barMap = crateMaps[(size_t) m].data(); cp.barMapLen = crateMapLen[(size_t) m]; }
            }
            if (duck > 0.0f) cp.beatGain *= juce::Decibels::decibelsToGain (-12.0f * duck * juce::jlimit (0.0f, 1.0f, crateCore.vocalActivity() * 8.0f));
            if (crateCapArmed.load (std::memory_order_relaxed) && hostPlay)
            {   // capture the vocal take (before the beat is added) - the writer thread does the disk work
                const juce::SpinLock::ScopedTryLockType tl (crateWriterLock);
                if (tl.isLocked() && crateWriter != nullptr)
                {
                    if (! crateCapStarted.load()) { crateCapStartPpq.store (ct.ppq); crateCapBpm.store (ct.bpm); crateCapBar.store (ct.beatsPerBar); crateCapStarted.store (true); }
                    const float* ch[2] = { buffer.getReadPointer (0), buffer.getReadPointer (1) };
                    if (crateWriter->write (ch, numSamples)) crateCapSamples.fetch_add (numSamples);
                }
            }
            // never miss a take: the input (your live vocal) always goes into the rolling buffer, with the song position
            crateRescueRing.push (buffer.getReadPointer (0), buffer.getReadPointer (1), numSamples, ct.ppq, ct.bpm, ct.beatsPerBar, ct.playing);
            if (crateHumArmed.load (std::memory_order_acquire))
            {   // hum / beatbox search: a few seconds of the input, mono
                const int fill = crateHumFill.load (std::memory_order_relaxed), len = crateHumLen.load (std::memory_order_relaxed);
                const int take = juce::jmin (numSamples, len - fill);
                for (int i = 0; i < take; ++i) crateHumBuf[(size_t) (fill + i)] = 0.5f * (buffer.getSample (0, i) + buffer.getSample (1, i));
                crateHumFill.store (fill + juce::jmax (0, take), std::memory_order_release);
                if (fill + take >= len) crateHumArmed.store (false, std::memory_order_release);
            }
            if (ct.playing && crateTakeOn.load (std::memory_order_relaxed) && loopSpeed == 1.0)     // practice slowed down: the guide vocal rests
                if (const auto* tk = crateTakePlay.load (std::memory_order_acquire))
                {   // the loaded vocal, read at the song position (constant tempo), resampled to the session rate
                    const double start = crateTakePpq.load (std::memory_order_relaxed), bpm = juce::jmax (1.0, ct.bpm);
                    const int chs = tk->audio.getNumChannels(), len = tk->audio.getNumSamples();
                    int noTakes = 0;
                    for (int i = 0; i < numSamples; ++i)
                    {
                        const double q = ct.loop != nullptr ? loop.advance (ct.ppq, i / preparedSampleRate * bpm / 60.0, noTakes) : ct.ppq + i / preparedSampleRate * bpm / 60.0;
                        if (ct.loop != nullptr && loop.counting (q)) continue;
                        const double pos = (q - start) * 60.0 / bpm * tk->sampleRate;
                        if (pos < 0.0 || pos >= len - 1) continue;
                        const int k = (int) pos; const float fr = (float) (pos - k);
                        for (int c = 0; c < 2; ++c)
                        {
                            const float* x = tk->audio.getReadPointer (juce::jmin (c, chs - 1));
                            buffer.addSample (c, i, x[k] + (x[k + 1] - x[k]) * fr);
                        }
                    }
                }
            const bool cueNow = crateCueOn.load (std::memory_order_relaxed) && crateCueBuf.getNumSamples() >= numSamples;
            if (cueNow)
            {   // the artist cue mix needs the vocal and the beat apart
                crateCueVoc.copyFrom (0, 0, buffer, 0, 0, numSamples); crateCueVoc.copyFrom (1, 0, buffer, 1, 0, numSamples);
                crateCueTap.clear (0, numSamples); crateCore.setBeatTap (crateCueTap.getWritePointer (0), crateCueTap.getWritePointer (1));
            }
            else crateCore.setBeatTap (nullptr, nullptr);
            crateCore.process (buffer.getWritePointer (0), buffer.getWritePointer (1), numSamples, ct, cp, crateVocalLatOn ? crateCore.vocalShiftLatency() : 0);
            crateCore.setBeatTap (nullptr, nullptr);
            if (cueNow) crateCueRender (crateCueVoc, numSamples, ct.ppq, ct.bpm, ct.beatsPerBar, ct.playing);
            if (ct.loop != nullptr && loop.countInBeats > 0.0)
            {   // count-in clicks (the beat is silent until the section starts)
                int noTakes = 0;
                for (int i = 0; i < numSamples; ++i)
                {
                    const double q = loop.advance (ct.ppq, i / preparedSampleRate * ct.bpm / 60.0, noTakes);
                    const float c = SolutionDSP::Crate::countInClick (loop, q, ct.bpm, ct.beatsPerBar);
                    if (c != 0.0f) { buffer.addSample (0, i, c); buffer.addSample (1, i, c); }
                }
            }
            crateHostPpq.store (ct.ppq); crateHostBpm.store (ct.bpm / loopSpeed); crateHostBar.store (ct.beatsPerBar); crateRunning.store (ct.playing);
            if (crateDjOn.load (std::memory_order_relaxed))
            {
                SolutionDSP::Crate::DjEngine::Mix m;
                m.xfade = pv ("dj_xfade"); m.cutCurve = pv ("dj_xcurve") > 0.5f;
                const char* ids[2][6] = { { "dj_a_vol", "dj_a_pitch", "dj_a_lo", "dj_a_mid", "dj_a_hi", "dj_a_filter" }, { "dj_b_vol", "dj_b_pitch", "dj_b_lo", "dj_b_mid", "dj_b_hi", "dj_b_filter" } };
                for (int k = 0; k < 2; ++k)
                {
                    m.vol[k] = pv (ids[k][0]); m.pitch[k] = pv (ids[k][1]) / 100.0f;
                    m.eq[k][0] = pv (ids[k][2]); m.eq[k][1] = pv (ids[k][3]); m.eq[k][2] = pv (ids[k][4]); m.filter[k] = pv (ids[k][5]);
                }
                static const float fxBeats[] = { 0.25f, 0.5f, 0.75f, 1.0f, 2.0f };
                m.fx = (int) pv ("dj_fx"); m.fxAmt = pv ("dj_fx_amt"); m.fxBeats = fxBeats[juce::jlimit (0, 4, (int) pv ("dj_fx_beats"))];
                m.vocal = juce::Decibels::decibelsToGain (pv ("dj_vocal"), -59.9f); m.sampler = pv ("dj_sampler"); m.master = juce::Decibels::decibelsToGain (pv ("dj_master"), -59.9f);
                SolutionDSP::Crate::DjEngine::Clock clk; clk.dawPlaying = hostPlay && pv ("dj_follow_daw") > 0.5f; clk.dawPpq = ct.ppq; clk.dawBpm = ct.bpm;
                crateDj.process (buffer.getWritePointer (0), buffer.getWritePointer (1), numSamples, m, clk);
                const juce::SpinLock::ScopedTryLockType tl (crateDjWriterLock);     // REC: the DJ mix to a WAV
                if (tl.isLocked() && crateDjWriter != nullptr)
                {
                    const float* ch[2] = { buffer.getReadPointer (0), buffer.getReadPointer (1) };
                    if (crateDjWriter->write (ch, numSamples)) crateDjRecSamples.fetch_add (numSamples);
                }
            }
        }
        if (moduleId == SolutionDSP::ModuleId::Anchor)
        {
            SolutionDSP::AnchorCore::Params ap;
            ap.on = pv ("anchor_on") > 0.5f;
            ap.driveDb = pv ("anchor_drive");
            ap.curve = (int) pv ("anchor_curve");
            ap.knee = pv ("anchor_knee") / 100.0f;
            ap.ceilingDb = pv ("anchor_ceiling");
            ap.outDb = pv ("anchor_out");
            ap.blend = pv ("anchor_blend") / 100.0f;
            ap.osIndex = (int) pv ("anchor_os");
            ap.multiband = pv ("anchor_bands") > 0.5f;
            ap.dynamic = pv ("anchor_dyn") > 0.5f;
            ap.limitMode = pv ("anchor_limit") > 0.5f;
            ap.pam = pv ("anchor_pam") > 0.5f;
            if (safeOn) ap.driveDb = std::min (ap.driveDb, 6.0f);             // Auto Safe Mode
            anchorCore.process (buffer.getWritePointer (0), buffer.getWritePointer (1), numSamples, ap);
            anchorDistPct.store (anchorCore.getDistortionPct(), std::memory_order_relaxed);
            anchorCrestLost.store (anchorCore.getCrestLostDb(), std::memory_order_relaxed);
            anchorVerdict.store (ap.on ? anchorCore.verdict() : -1, std::memory_order_relaxed);
        }
        if (moduleId == SolutionDSP::ModuleId::Bridge)
        {
            float knobs[SolutionBridge::Host::numKnobs];
            for (int k = 0; k < SolutionBridge::Host::numKnobs; ++k) knobs[k] = bridgeKnob[(size_t) k] != nullptr ? bridgeKnobValue (k) : 0.5f;
            const int scIn = (int) pv ("bridge_sc");
            if (scIn > 0 && scBuf.getNumSamples() >= numSamples)
            {
                rackLinkBus->mod.sidechain[(size_t) (scIn - 1)].read (scBuf.getWritePointer (0), scBuf.getWritePointer (1), numSamples, scPos, numSamples);
                bridge.process (buffer, midiMessages, getPlayHead(), knobs, scBuf.getReadPointer (0), scBuf.getReadPointer (1));
            }
            else bridge.process (buffer, midiMessages, getPlayHead(), knobs);
        }
        if (moduleId == SolutionDSP::ModuleId::Land && pv ("land_on") > 0.5f)
        {
            SolutionDSP::LandCore::Params lp;
            lp.ground = (int) pv ("land_ground"); lp.terrain = (int) pv ("land_terrain"); lp.srcH = pv ("land_src_h"); lp.lisH = pv ("land_lis_h");
            lp.dist = pv ("land_dist"); lp.wind = pv ("land_wind") / 100.0f; lp.mix = pv ("land_mix") / 100.0f; lp.air = pv ("land_air") > 0.5f;
            landCore.process (buffer.getWritePointer (0), buffer.getWritePointer (1), numSamples, lp);
        }
        if (moduleId == SolutionDSP::ModuleId::Loft)
        {
            SolutionDSP::LoftCore::Params fp;
            fp.elevDeg = pv ("loft_elev"); fp.ceilingH = pv ("loft_ceil_h"); fp.ceilingMix = pv ("loft_ceiling") / 100.0f; fp.tail = pv ("loft_tail") / 100.0f;
            fp.air = pv ("loft_air") / 100.0f; fp.airHz = pv ("loft_air_hz"); fp.smooth = pv ("loft_smooth") / 100.0f;
            fp.spread = pv ("loft_spread") / 100.0f; fp.mix = pv ("loft_mix") / 100.0f;
            loftCore.process (buffer.getWritePointer (0), buffer.getWritePointer (1), numSamples, fp);
            loftSmoothRed.store (loftCore.smoothReduction(), std::memory_order_relaxed);
        }
        if (moduleId == SolutionDSP::ModuleId::Orbit)
        {
            SolutionDSP::OrbitCore::Params op;
            auto v = [this] (const char* id) { return pv (id); };
            op.tubeOn = v ("orbit_tube_on") > 0.5f; op.drive = v ("orbit_tube_drive") / 100.0f; op.bias = v ("orbit_tube_bias"); op.tubeMix = v ("orbit_tube_mix") / 100.0f;
            if (safeOn) op.drive = std::min (op.drive, 0.5f);
            op.regenMix = v ("orbit_regen_mix") / 100.0f; op.regen = v ("regen_throttle"); op.clockHz = v ("orbit_regen_clock");
            const int div = (int) v ("orbit_regen_time");
            op.regenMs = div >= 7 ? v ("orbit_regen_ms") : (float) SolutionDSP::AetherCore::tempoMs (div, hostBpm.load());
            orbitCore.process (buffer.getWritePointer (0), buffer.getWritePointer (1), numSamples, op);
        }
        if (moduleId == SolutionDSP::ModuleId::Void && pv ("void_on") > 0.5f)
            voidCore.process (buffer.getWritePointer (0), buffer.getWritePointer (1), numSamples,
                              pv ("void_mix") / 100.0f, pv ("void_scramble") / 100.0f);
        if (moduleId == SolutionDSP::ModuleId::Mosaic && mosaicLatencyOn)
        {
            SolutionDSP::MosaicCore::Params mp;
            mp.morph = pv ("mosaic_morph") / 100.0f;
            mp.x = pv ("mosaic_x"); mp.y = pv ("mosaic_y");
            mp.preserve = pv ("mosaic_preserve") / 100.0f;
            mp.sizeIndex = (int) pv ("mosaic_fft");
            mosaicCore.process (buffer.getWritePointer (0), buffer.getWritePointer (1), numSamples, mp);
            mosaicTransient.store (mosaicCore.lastTransient(), std::memory_order_relaxed);
        }
        if (moduleId == SolutionDSP::ModuleId::Aether)
        {
            SolutionDSP::AetherCore::Params ap;
            auto v = [this] (const char* id) { return pv (id); };
            ap.cloudMix = v ("aether_cloud") / 100.0f; ap.x = v ("aether_x"); ap.y = v ("aether_y");
            ap.scatter = v ("aether_scatter") / 100.0f; ap.spread = v ("aether_spread") / 100.0f; ap.pitch = (int) v ("aether_pitch"); ap.freeze = v ("aether_freeze") > 0.5f;
            ap.dlyMix = v ("aether_dly_mix") / 100.0f; ap.fb = v ("aether_dly_fb") / 100.0f; ap.focus = v ("aether_dly_focus") / 100.0f;
            ap.soften = v ("aether_dly_soften") / 100.0f; ap.duck = v ("aether_dly_duck") / 100.0f; ap.tape = v ("aether_dly_tape") / 100.0f; ap.pingPong = v ("aether_pingpong") > 0.5f;
            const int div = (int) v ("aether_dly_time");
            ap.dlyMs = div >= 7 ? v ("aether_dly_ms") : (float) SolutionDSP::AetherCore::tempoMs (div, hostBpm.load());
            const int grp = (int) v ("link_group");
            ap.sidechain = grp > 0 ? rackLinkBus->groupKey (grp, rackSlot) : 0.0f;          // Rack Link sidechain
            aetherCore.process (buffer.getWritePointer (0), buffer.getWritePointer (1), numSamples, ap);
            aetherGrains.store (aetherCore.activeGrains(), std::memory_order_relaxed);
            if (const float fm = pv ("aether_foley") / 100.0f; fm > 0.0f) foley.process (buffer.getWritePointer (0), buffer.getWritePointer (1), numSamples, fm);
            aetherDuck.store (aetherCore.duckGain(), std::memory_order_relaxed);
        }
        if (moduleId == SolutionDSP::ModuleId::Bunker)
        {
            SolutionDSP::BunkerCore::Params bp;
            bp.subAmount = pv ("bunker_sub") / 100.0f;
            bp.subTrackHz = pv ("bunker_sub_hz");
            bp.dynLow = pv ("bunker_dyn") / 100.0f;
            bp.wLow = pv ("bunker_w_low") / 100.0f;
            bp.wMid = pv ("bunker_w_mid") / 100.0f;
            bp.wHigh = pv ("bunker_w_high") / 100.0f;
            bp.x1 = pv ("bunker_x1"); bp.x2 = pv ("bunker_x2");
            {   // exploded view: card bypass / solo (solo is monitoring only - never in an offline bounce)
                const int byp = stageBypassMask.load (std::memory_order_relaxed), so = isNonRealtime() ? -1 : stageSolo.load (std::memory_order_relaxed);
                bp.bypSub = (byp >> 1) & 1; bp.bypShelf = (byp >> 2) & 1; bp.bypMs = (byp >> 3) & 1;
                bp.solo = (so >= 2 && so <= 4) ? so : 0;
                if (so == 0) { /* input card: hear the track as it comes in */ bp.subAmount = 0; bp.dynLow = 0; bp.wLow = bp.wMid = bp.wHigh = 1.0f; bp.solo = 0; }
            }
            bunkerCore.process (buffer.getWritePointer (0), buffer.getWritePointer (1), numSamples, bp);
            bunkerShelfDb.store (bunkerCore.getShelfDb(), std::memory_order_relaxed);
            const auto a = bunkerCore.activity();
            stageAct[1].store (a.sub, std::memory_order_relaxed); stageAct[2].store (-a.shelfDb, std::memory_order_relaxed); stageAct[3].store (a.side, std::memory_order_relaxed);
        }
        if (safeOn && autoSafeLastPad < 0.999f) buffer.applyGain (1.0f / autoSafeLastPad);          // Auto Safe make-up
        if (moduleId == SolutionDSP::ModuleId::PitWall) runPitWall (buffer, numSamples);           // The Pit Wall: one plain fader
        if (! p.tapeCalTone)      // neural Character (only does anything once a model is chosen)
        {
            character.process (buffer.getWritePointer (0), buffer.getWritePointer (1), numSamples,
                               safeOn ? juce::jmin (pv ("char_drive"), 6.0f) : pv ("char_drive"),
                               pv ("char_amount"));
            smoother.process (buffer.getWritePointer (0), buffer.getWritePointer (1), numSamples, pv ("smooth_amount"));
            smoothDb.store (smoother.getReductionDb(), std::memory_order_relaxed);
            phoneBass.process (buffer.getWritePointer (0), buffer.getWritePointer (1), numSamples, pv ("phone_bass"));
            distanceStage.process (buffer.getWritePointer (0), buffer.getWritePointer (1), numSamples, stageDistance);   // real distance
        }
    }
    if (stemOn && ! stemListen)
        for (int ch = 0; ch < 2; ++ch)
            buffer.addFrom (ch, 0, stemRest, ch, 0, numSamples);   // processed focus + untouched rest

    const bool ceilingOn   = pv ("stage_ceiling_guard") > 0.5f;
    const float ceilingLin = juce::Decibels::decibelsToGain ((float) SOLUTION_CEILING_DBFS);

    auto* left  = buffer.getWritePointer (0);
    auto* right = buffer.getWritePointer (1);
    const auto* dryL = dryCopy.getReadPointer (0);
    const auto* dryR = dryCopy.getReadPointer (1);

    // DC Guard (output side): remove DC the processing created (asymmetric saturation does) from the
    // processed signal only - the dry signal is already clean, so a 0% mix still changes nothing.
    if (dcGuardOn && ! p.tapeCalTone) dcGuardOut.process (left, right, numSamples); else dcGuardOut.reset();

    if (! p.tapeCalTone)
        for (int i = 0; i < numSamples; ++i)
        {
            left[i]  = dryL[i] * (1.0f - p.wetMix) + left[i]  * p.wetMix;
            right[i] = dryR[i] * (1.0f - p.wetMix) + right[i] * p.wetMix;
        }

    // Mono the lows + Phase Guard.
    if (! p.tapeCalTone)
    {
        monoLows.process (left, right, numSamples, pv ("mono_lows_hz"),
                          pv ("phase_guard") > 0.5f);
        guardDb.store (monoLows.getGuardReductionDb(), std::memory_order_relaxed);
    }

    // Rack Link ducking: dip when another source in my group is playing (no routing needed).
    if (! p.tapeCalTone)
    {
        // Unmask: make room only where the group's priority track is loud right now.
        if (linkGroup > 0 && static_cast<int> (pv ("unmask_role")) == 2)
        {
            std::array<float, SolutionDSP::Unmask::numBands> priority;
            rackLinkBus->groupPriorityBands (linkGroup, rackSlot, priority);
            unmask.apply (left, right, numSamples, priority, pv ("unmask_depth"));
        }
        for (size_t b = 0; b < unmaskDipDb.size(); ++b) unmaskDipDb[b].store (unmask.getDipsDb()[b], std::memory_order_relaxed);

        const float key = (linkGroup > 0 && ! duckSender) ? rackLinkBus->groupKey (linkGroup, rackSlot) : 0.0f;
        ducker.process (left, right, numSamples, key, pv ("link_duck_depth"));
        duckGainReductionDb.store (ducker.getGainReductionDb(), std::memory_order_relaxed);

        // Duck under dialogue: follow the loudest voice among the session's dialogue tracks.
        if (pv ("dialogue_duck") > 0.5f)
        {
            float voice = 0.0f; int sources = 0;
            double pres = 0.0, presW = 0.0;              // where the dialogue's intelligibility energy sits (1.1 - 5.4 kHz)
            for (size_t i = 0; i < rackLinkBus->slots.size(); ++i)
            {
                const auto& sl = rackLinkBus->slots[i];
                if ((int) i == rackSlot || ! sl.active.load (std::memory_order_relaxed) || ! sl.dialogueSource.load (std::memory_order_relaxed)) continue;
                const float v = sl.voice.load (std::memory_order_relaxed);
                voice = std::max (voice, v); ++sources;
                for (size_t b = 6; b <= 10; ++b)
                {
                    const double pw = std::pow (10.0, sl.bandDb[b].load (std::memory_order_relaxed) / 10.0) * (0.25 + v);
                    pres += pw * std::log2 (SolutionDSP::Unmask::centres[b]); presW += pw;
                }
            }
            dialogueSources.store (sources, std::memory_order_relaxed);
            const float carveHz = presW > 1e-12 ? (float) std::pow (2.0, pres / presW) : 2200.0f;
            dialogueDucker.process (left, right, numSamples, voice, pv ("dialogue_duck_db"), carveHz);
            dialogueCarveHz.store (dialogueDucker.getCarveHz(), std::memory_order_relaxed);
            dialogueDuckDb.store (dialogueDucker.getReductionDb(), std::memory_order_relaxed);
        }
        else { dialogueDucker.reset(); dialogueDuckDb.store (0.0f, std::memory_order_relaxed); }

        // Glue: The Scope sets the suite-wide amount; other modules can follow it.
        const float localGlue = pv ("glue_amount");
        if (moduleId == SolutionDSP::ModuleId::Scope)
            rackLinkBus->suiteGlue.store (localGlue, std::memory_order_relaxed);
        const bool followSuite = pv ("glue_follow_suite") > 0.5f;
        glue.process (left, right, numSamples, followSuite ? rackLinkBus->suiteGlue.load (std::memory_order_relaxed) : localGlue);
        glueGainReductionDb.store (glue.getGainReductionDb(), std::memory_order_relaxed);
    }

    // The Bunker - Infrasonic Lift. After every saturator, clipper, ducker and the glue compressor
    // (so the boosted 7 Hz energy never drives distortion or pumping), before the true-peak limiter
    // (so the ceiling still holds).
    if (infraOn)
        infraLift.process (left, right, numSamples, pv ("infra_lift_db"),
                           pv ("infra_lift_wide") > 0.5f);
    else
        infraLift.reset();

    // A/B (loudness-matched original) and Delta (only what changed). Monitoring aids.
    abMatcher.measure (left, right, dryL, dryR, numSamples);
    const float matchDb = abMatcher.update (numSamples);
    abMatchDb.store (matchDb, std::memory_order_relaxed);
    const bool deltaOn = monitorOn ("delta_listen") && ! p.tapeCalTone && ! bouncing;
    const bool abOn = monitorOn ("ab_bypass") && ! p.tapeCalTone && ! bouncing;
    if (deltaOn)
        for (int i = 0; i < numSamples; ++i) { left[i] -= dryL[i]; right[i] -= dryR[i]; }
    else if (abOn)
    {
        const float g = juce::Decibels::decibelsToGain (matchDb);
        for (int i = 0; i < numSamples; ++i) { left[i] = dryL[i] * g; right[i] = dryR[i] * g; }
    }

    // Monitoring stages (after A/B and Delta so both sides are heard the same way).
    if (! p.tapeCalTone)
        listeningRoom.process (left, right, numSamples, bouncing ? -1 : static_cast<int> (pv ("listen_room")) - 1);
    if (binauralOn && ! p.tapeCalTone)
        binaural.process (left, right, numSamples, binauralAz, binauralEl, binauralWidth);
    if (moduleId == SolutionDSP::ModuleId::Innerspace)
    {   // Innerspace: virtual monitors in a listening room, on headphones (monitoring only: off in Safe Bounce renders)
        SolutionDSP::InnerspaceCore::Params ip;
        ip.on = pv ("inner_on") > 0.5f && ! bouncing && ! p.tapeCalTone && ! binauralOn;
        ip.room = (int) pv ("inner_room") - 1; ip.roomAmount = pv ("inner_room_amt") / 100.0f;
        ip.angleDeg = pv ("inner_angle"); ip.distM = pv ("inner_dist"); ip.headCm = pv ("inner_head"); ip.mix = pv ("inner_mix") / 100.0f;
        float yaw = pv ("inner_turn"), pitch = pv ("inner_tilt");
        if (headTracker->isFresh()) { const float t = pv ("inner_track") / 100.0f; yaw += t * headTracker->yaw(); pitch += t * headTracker->pitch(); }
        ip.yawDeg = yaw; ip.pitchDeg = juce::jlimit (-90.0f, 90.0f, pitch);
        innerspaceCore.process (left, right, numSamples, ip);
    }

    // Measured room correction (for your monitoring chain).
    roomCorrector.process (left, right, numSamples,
                           pv ("room_correct_amount"),
                           monitorOn ("room_correct_on") && ! p.tapeCalTone && ! bouncing);

    // Output trim.
    trimOutGain.setTargetValue (juce::Decibels::decibelsToGain (pv ("trim_out_db")));
    if (trimOutGain.isSmoothing() || trimOutGain.getTargetValue() != 1.0f)
        for (int i = 0; i < numSamples; ++i) { const float g = trimOutGain.getNextValue(); left[i] *= g; right[i] *= g; }

    // True-peak ceiling guard (look-ahead limiter; always in the path so latency never changes).
    ceilingLimiter.process (buffer, numSamples, ceilingLin, ceilingOn && ! deltaOn);
    limiterGainReductionDb.store (ceilingLimiter.getGainReductionDb(), std::memory_order_relaxed);
    stageAct[4].store (-ceilingLimiter.getGainReductionDb(), std::memory_order_relaxed);
    loudness.process (left, right, numSamples);

    double sumL2 = 0.0, sumR2 = 0.0, sumLR = 0.0;
    if (const int fade = panicFadeRemaining.load (std::memory_order_relaxed); fade > 0)
    {
        // After a panic reset, come back in over ~100 ms instead of with a click.
        const int total = std::max (1, (int) (0.1 * preparedSampleRate));
        const int n = std::min (fade, numSamples);
        const float g0 = 1.0f - (float) fade / (float) total, g1 = 1.0f - (float) (fade - n) / (float) total;
        for (int ch = 0; ch < buffer.getNumChannels(); ++ch)
        {
            buffer.applyGainRamp (ch, 0, n, std::max (0.0f, g0), std::max (0.0f, g1));
        }
        panicFadeRemaining.store (fade - n, std::memory_order_relaxed);
    }

    float maxPeak = 0.0f;
    for (int i = 0; i < numSamples; ++i)
    {
        const float outL = left[i], outR = right[i];
        sumL2 += static_cast<double> (outL) * outL;
        sumR2 += static_cast<double> (outR) * outR;
        sumLR += static_cast<double> (outL) * outR;
        maxPeak = std::max (maxPeak, std::max (std::abs (outL), std::abs (outR)));
    }

    if (measuring)    // during a measurement the speakers get only the sweep
        for (int ch = 0; ch < 2; ++ch)
            buffer.copyFrom (ch, 0, measureOut, ch, 0, numSamples);
    else
    {
        assistant.tap.push (left, right, numSamples);     // Mix Assistant listens to the final output
        scopeTap.push (left, right, numSamples);          // real scopes in the UI

        // Streaming preview: play it back the way a service's loudness normalisation would.
        const int service = bouncing ? 0 : static_cast<int> (pv ("stream_preview"));
        float previewDb = 0.0f;
        if (service > 0)
            previewDb = SolutionDSP::streamingGainDb (SolutionDSP::streamingServices()[(size_t) (service - 1)],
                                                      loudness.integrated.load (std::memory_order_relaxed), loudness.truePeakDb.load (std::memory_order_relaxed));
        streamGainDb.store (previewDb, std::memory_order_relaxed);
        previewGain.setTargetValue (juce::Decibels::decibelsToGain (previewDb));
        if (previewGain.isSmoothing() || previewGain.getTargetValue() != 1.0f)
            for (int i = 0; i < numSamples; ++i) { const float g = previewGain.getNextValue(); left[i] *= g; right[i] *= g; }
    }

    const float rmsL = static_cast<float> (std::sqrt (sumL2 / numSamples));
    const float rmsR = static_cast<float> (std::sqrt (sumR2 / numSamples));
    const double denom = std::sqrt (sumL2 * sumR2) + 1e-12;
    const float corr = static_cast<float> (std::clamp (sumLR / denom, -1.0, 1.0));
    const float peakDbVal = juce::Decibels::gainToDecibels (maxPeak, -60.0f);
    const float lufsVal = loudness.momentary.load (std::memory_order_relaxed);

    rmsLeft.store (rmsL, std::memory_order_relaxed);
    rmsRight.store (rmsR, std::memory_order_relaxed);
    phaseCorrelation.store (corr, std::memory_order_relaxed);
    peakDb.store (peakDbVal, std::memory_order_relaxed);
    lufsMomentary.store (lufsVal, std::memory_order_relaxed);

    rackLinkBus->masterSubRms.store (0.5f * (rmsL + rmsR), std::memory_order_relaxed);
    rackLinkBus->masterPhase.store (corr, std::memory_order_relaxed);
    rackLinkBus->lufsMomentary.store (lufsVal, std::memory_order_relaxed);
    rackLinkBus->truePeakDb.store (loudness.truePeakDb.load (std::memory_order_relaxed), std::memory_order_relaxed);
    {
        // How much of this block's real-time budget we used (smoothed).
        const double used = juce::Time::highResolutionTicksToSeconds (juce::Time::getHighResolutionTicks() - blockStartTicks);
        const double budget = numSamples / std::max (1.0, preparedSampleRate);
        const float a = (float) std::exp (-budget / 0.5);
        ownLoadSmoothed = a * ownLoadSmoothed + (1.0f - a) * (float) (used / budget);
        diag.lastBlockLoad.store ((float) (used / budget), std::memory_order_relaxed);
        if (used > budget && ! isNonRealtime()) diag.overloads.fetch_add (1, std::memory_order_relaxed);
        const bool cancelling = corr < -0.3f && 0.5f * (rmsL + rmsR) > 0.01f;
        const float before = phaseBadSeconds;
        phaseBadSeconds = cancelling ? phaseBadSeconds + (float) budget : 0.0f;
        if (before < 0.5f && phaseBadSeconds >= 0.5f) diag.phaseEvents.fetch_add (1, std::memory_order_relaxed);
        dqsOwnLoad.store (ownLoadSmoothed, std::memory_order_relaxed);
        if (rackSlot >= 0)
        {
            auto& sl = rackLinkBus->slots[(size_t) rackSlot];
            sl.cpuLoad.store (ownLoadSmoothed, std::memory_order_relaxed);
            sl.overloads.store (diag.overloads.load (std::memory_order_relaxed), std::memory_order_relaxed);
            sl.errors.store (diag.inputClips.load (std::memory_order_relaxed) + diag.badSamples.load (std::memory_order_relaxed)
                             + diag.phaseEvents.load (std::memory_order_relaxed), std::memory_order_relaxed);
            sl.latency.store (getLatencySamples(), std::memory_order_relaxed);
            sl.dqsLevel.store (dqsLevel.load (std::memory_order_relaxed), std::memory_order_relaxed);
        }
    }
    if (rackSlot >= 0)
    {
        auto& slot = rackLinkBus->slots[(size_t) rackSlot];
        slot.lufsShort.store (loudness.shortTerm.load (std::memory_order_relaxed), std::memory_order_relaxed);
        slot.truePeak.store (loudness.truePeakDb.load (std::memory_order_relaxed), std::memory_order_relaxed);
        slot.lufsMom.store (loudness.momentary.load (std::memory_order_relaxed), std::memory_order_relaxed);
        slot.gainReduct.store (limiterGainReductionDb.load (std::memory_order_relaxed)
                               + glueGainReductionDb.load (std::memory_order_relaxed)
                               + duckGainReductionDb.load (std::memory_order_relaxed), std::memory_order_relaxed);
    }
}

juce::AudioProcessorEditor* SolutionAudioProcessor::createEditor()
{
   #if SOLUTION_HEADLESS
    return nullptr;     // test builds have no UI
   #else
    return new SolutionAudioProcessorEditor (*this);
   #endif
}

juce::var SolutionAudioProcessor::getRemoteState() const
{
    juce::Array<juce::var> params;
    for (auto* p : getParameters())
    {
        auto* ranged = dynamic_cast<juce::RangedAudioParameter*> (p);
        if (ranged == nullptr) continue;
        juce::DynamicObject::Ptr o = new juce::DynamicObject();
        o->setProperty ("id", ranged->getParameterID());
        o->setProperty ("name", ranged->getName (40));
        o->setProperty ("value", ranged->convertFrom0to1 (ranged->getValue()));
        if (auto* choice = dynamic_cast<juce::AudioParameterChoice*> (ranged))
        {
            o->setProperty ("type", "choice");
            juce::Array<juce::var> names; for (const auto& c : choice->choices) names.add (c);
            o->setProperty ("choices", names);
        }
        else if (dynamic_cast<juce::AudioParameterBool*> (ranged) != nullptr)
            o->setProperty ("type", "bool");
        else
        {
            const auto& range = ranged->getNormalisableRange();
            o->setProperty ("type", "float");
            o->setProperty ("min", range.start); o->setProperty ("max", range.end); o->setProperty ("step", range.interval);
        }
        params.add (juce::var (o.get()));
    }
    juce::DynamicObject::Ptr state = new juce::DynamicObject();
    state->setProperty ("module", juce::String (SolutionDSP::moduleDisplayName (moduleId)));
    state->setProperty ("params", params);
    state->setProperty ("lufs", loudness.shortTerm.load());
    state->setProperty ("truePeak", loudness.truePeakDb.load());
    state->setProperty ("gr", limiterGainReductionDb.load() + glueGainReductionDb.load() + duckGainReductionDb.load());
    juce::Array<juce::var> presetNames;
    {
        const juce::ScopedLock sl (remotePresetLock);
        for (const auto& n : remotePresetNames) presetNames.add (n);
    }
    state->setProperty ("presets", presetNames);
    if (isCrate()) state->setProperty ("crate", crateStatus());
    return juce::var (state.get());
}

bool SolutionAudioProcessor::startRemote (const juce::String& bindAddress, int preferredPort)
{
    {
        const juce::ScopedLock sl (remotePresetLock);
        remotePresetNames.clear();
        for (const auto& info : presets.getAllPresets()) remotePresetNames.add (info.name);
    }
    SolutionDSP::RemoteServer::Host host;
    host.getPage = []
    {
       #if SOLUTION_HEADLESS
        return juce::String ("<!doctype html><title>The Solution Remote</title>");
       #else
        return juce::String::fromUTF8 (BinaryData::remote_html, BinaryData::remote_htmlSize);
       #endif
    };
    host.getState = [this] { return getRemoteState(); };
    host.setParam = [this] (const juce::String& id, float value)
    {
        if (auto* param = apvts.getParameter (id))
        {
            const auto& range = param->getNormalisableRange();
            param->beginChangeGesture();
            param->setValueNotifyingHost (param->convertTo0to1 (juce::jlimit (range.start, range.end, value)));
            param->endChangeGesture();
        }
    };
    host.loadPreset = [this] (const juce::String& name) { presets.loadPreset (name); };
    host.setHead = [this] (float yaw, float pitch) { headTracker->setPose (yaw, pitch, 2); };   // phone page sensors (any thread)
    host.saveSkin = [this] (const juce::String& name, const juce::MemoryBlock& jpeg, const juce::String& accent, const juce::String& accent2)
    {
        // Skin Studio: the photo becomes custom_<name>.jpg in your skins folder; every plugin picks it up.
        const auto key = SolutionSkins::save (SolutionSkins::userDir(), name, jpeg.getData(), jpeg.getSize(), accent, accent2);
        if (key.isNotEmpty()) pendingSkin = key;              // this plugin switches to it right away
    };
    host.runOnMessageThread = [this] (std::function<void()> fn)
    {
        if (remoteExecutor) { remoteExecutor (std::move (fn)); return; }
        juce::MessageManager::callAsync ([fn = std::move (fn), alive = std::weak_ptr<bool> (aliveFlag)] { if (! alive.expired()) fn(); });
    };
    host.command = [this] (const juce::String& cmd, const juce::var& args) { crateRemoteCommand (cmd, args); };
    host.previewInfo = [this] { return cratePreviewInfo(); };
    host.previewAudio = [this] (juce::MemoryBlock& mb) { return cratePreviewAudio (mb); };
    host.cueAudio = [this] (juce::int64 from, juce::MemoryBlock& mb, juce::int64& next, int& rate) { return crateCuePcm (from, mb, next, rate); };
    host.xrPage = [] { return xrFile ("xr.html"); };
    host.xrScript = [] (juce::MemoryBlock& mb)
    {
        const auto t = xrFile ("xr.bundle.js");
        if (t.isEmpty()) return false;
        mb.replaceAll (t.toRawUTF8(), t.getNumBytesAsUTF8()); return true;
    };
    host.xrState = [this] { const juce::ScopedLock sl (xrSceneLock); return xrSceneJson.isNotEmpty() ? xrSceneJson : juce::String ("{\"tracks\":[]}"); };
    host.xrAllowed = [this] (int slot, const juce::String& id) { return xrAllowedOnSlot (slot, id); };
    host.xrMove = [this] (int slot, float x, float y, float z, bool released) { xrMoveTrack (slot, x, y, z, released); };
    host.xrParam = [this] (int slot, const juce::String& id, float value) { xrSetControl (slot, id, value); };
    host.xrTransportAllowed = [this] { return xrOn && xrTransportEnabled.load(); };
    host.xrTransport = [this] (const juce::String& cmd, int focus) { xrTransport (cmd, focus); };
    remote = std::make_unique<SolutionDSP::RemoteServer> (std::move (host));
    if (cratePhoneOn) remote->setPreviewToken (cratePhoneToken);
    if (crateCueToken.isNotEmpty()) remote->setCueToken (crateCueToken);
    if (xrOn) remote->setXrToken (xrToken, xrCode);
    if (preferredPort > 0 && remote->start (preferredPort, 10, bindAddress)) return true;
    const int firstPort = 47800 + std::max (0, rackSlot) % 64;
    return remote->start (firstPort, 100, bindAddress);
}

juce::String SolutionAudioProcessor::setCharacterModel (const juce::String& modelName)
{
    character.housekeeping();
    apvts.state.setProperty ("charModel", modelName, nullptr);
    if (modelName.isEmpty()) { character.setModel (nullptr); return {}; }

    juce::String error;
    auto model = SolutionDSP::NeuralCharacter::load (SolutionDSP::NeuralCharacter::getModelsFolder().getChildFile (modelName + ".json"), error);
    if (model == nullptr)
        return error.isNotEmpty() ? error : "Couldn't load " + modelName;
    character.setModel (std::move (model));
    return {};
}

void SolutionAudioProcessor::setParamReal (const juce::String& id, float value)
{
    if (auto* q = apvts.getParameter (id))
    {
        q->beginChangeGesture();
        q->setValueNotifyingHost (q->convertTo0to1 (juce::jlimit (q->getNormalisableRange().start, q->getNormalisableRange().end, value)));
        q->endChangeGesture();
        markTouched (id);
    }
}

bool SolutionAudioProcessor::requestParamOnSlot (int slot, const juce::String& id, float value)
{
    if (slot == rackSlot || slot < 0) { setParamReal (id, value); return true; }
    if (slot >= SolutionDSP::RackLinkBus::maxSlots || ! rackLinkBus->slots[(size_t) slot].active.load()) return false;
    const auto& params = getParameters();
    for (int i = 0; i < params.size(); ++i)
        if (auto* ranged = dynamic_cast<juce::RangedAudioParameter*> (params[i]); ranged != nullptr && ranged->getParameterID() == id)
            return rackLinkBus->slots[(size_t) slot].pushRequest (i, value);
    return false;
}

void SolutionAudioProcessor::setMotionPath (const std::vector<SolutionDSP::MotionPoint>& points, bool saveToState)
{
    motion.setPath (points);
    if (! saveToState) return;
    apvts.state.removeChild (apvts.state.getChildWithName ("MOTION"), nullptr);
    juce::ValueTree m ("MOTION");
    for (const auto& pt : points)
        m.appendChild (juce::ValueTree ("P", { { "az", pt.az }, { "el", pt.el }, { "d", pt.dist } }), nullptr);
    apvts.state.appendChild (m, nullptr);
}

std::vector<SolutionDSP::MotionPoint> SolutionAudioProcessor::getMotionPath() const
{
    std::vector<SolutionDSP::MotionPoint> pts;
    for (const auto& c : apvts.state.getChildWithName ("MOTION"))
        pts.push_back ({ (float) c.getProperty ("az"), (float) c.getProperty ("el"), (float) c.getProperty ("d") });
    return pts;
}

int SolutionAudioProcessor::getSessionMonitorCount() const
{
    int count = 0;
    for (int i = 0; i < SolutionDSP::RackLinkBus::maxSlots; ++i)
        if (i != rackSlot && rackLinkBus->slots[(size_t) i].active.load() && (rackLinkBus->slots[(size_t) i].monitorMask.load() & monitorAutoBypassMask) != 0)
            ++count;
    return count;
}

void SolutionAudioProcessor::turnOffMonitoring()
{
    for (const char* id : { "ab_bypass", "delta_listen", "stream_preview", "listen_room", "room_correct_on", "stem_listen", "tape_cal_tone", "inner_on" })
        if (auto* q = apvts.getParameter (id); q != nullptr && q->getValue() != 0.0f)
        {
            q->beginChangeGesture(); q->setValueNotifyingHost (0.0f); q->endChangeGesture();
        }
}

void SolutionAudioProcessor::turnOffMonitoringEverywhere()
{
    for (int i = 0; i < SolutionDSP::RackLinkBus::maxSlots; ++i)
        if (i != rackSlot && rackLinkBus->slots[(size_t) i].active.load())
            rackLinkBus->slots[(size_t) i].monitorOffRequest = true;     // each picks it up on its own timer
    turnOffMonitoring();
}

juce::String SolutionAudioProcessor::alignNow()
{
    if (rackSlot < 0) return "Rack Link isn't available in this host session";
    auto& bus = *rackLinkBus;
    auto& me = bus.slots[(size_t) rackSlot];
    const int group = me.group.load();
    if (group <= 0) return "Put this track and the reference in the same Rack Link group (A-D) first";
    if (me.alignRole.load() != 2) return "Set this track to 'Align to reference' first";

    int refSlot = -1;
    for (int i = 0; i < SolutionDSP::RackLinkBus::maxSlots; ++i)
        if (i != rackSlot && bus.slots[(size_t) i].active.load() && bus.slots[(size_t) i].alignRole.load() == 1 && bus.slots[(size_t) i].group.load() == group)
            refSlot = i;
    if (refSlot < 0) return "No reference track found in this group - set one track to 'Reference'";

    auto& ref = bus.slots[(size_t) refSlot];
    const auto r = SolutionDSP::computeAlignment (ref.alignRing.data(), ref.alignRingEnd.load (std::memory_order_acquire),
                                                  me.alignRing.data(), me.alignRingEnd.load (std::memory_order_acquire),
                                                  SolutionDSP::RackSlot::alignRingSize, preparedSampleRate);
    if (! r.found) return r.message;

    // We can only delay, so delay whichever mic hears the sound first.
    auto setParam = [this] (const char* id, float v) { auto* q = apvts.getParameter (id); q->beginChangeGesture(); q->setValueNotifyingHost (q->convertTo0to1 (v)); q->endChangeGesture(); };
    const double ms = std::abs (r.lagSamples) / preparedSampleRate * 1000.0;
    setParam ("align_invert", r.invert ? 1.0f : 0.0f);
    juce::String what;
    if (r.lagSamples < 0)      // this track is earlier -> delay it; the reference needs none
    {
        setParam ("align_delay_ms", (float) ms);
        ref.alignRequestDelaySamples = 0.0f; ref.alignRequestInvert = false; ref.alignRequest = true;
        what = "Delayed this track by " + juce::String (ms, 2) + " ms";
    }
    else                       // the reference is earlier -> ask it to delay itself
    {
        setParam ("align_delay_ms", 0.0f);
        ref.alignRequestDelaySamples = (float) r.lagSamples; ref.alignRequestInvert = false; ref.alignRequest = true;
        what = "Delayed the reference track by " + juce::String (ms, 2) + " ms";
    }
    if (r.invert) what << ", flipped this track's polarity";
    return what + " (match " + juce::String (juce::roundToInt (r.confidence * 100.0)) + "%)";
}

void SolutionAudioProcessor::pollAlignRequests()
{
    if (rackSlot < 0) return;
    auto& me = rackLinkBus->slots[(size_t) rackSlot];
    if (! me.alignRequest.exchange (false)) return;
    const float ms = me.alignRequestDelaySamples.load() / (float) std::max (1.0, preparedSampleRate) * 1000.0f;
    for (auto [id, v] : { std::pair<const char*, float> { "align_delay_ms", ms }, { "align_invert", me.alignRequestInvert.load() ? 1.0f : 0.0f } })
    {
        auto* q = apvts.getParameter (id); q->beginChangeGesture(); q->setValueNotifyingHost (q->convertTo0to1 (v)); q->endChangeGesture();
    }
}

void SolutionAudioProcessor::startAutoGainStage()
{
    autoStageSum = 0.0; autoStageCount = 0;     // audio thread doesn't touch these until state becomes 1
    autoStageState.store (1, std::memory_order_release);
}

bool SolutionAudioProcessor::pollAutoGainStage()
{
    if (autoStageState.load (std::memory_order_acquire) != 2)
        return false;
    autoStageState.store (0);
    const float rmsDb = autoStageResultDb.load();
    if (rmsDb < -70.0f)
        return false;                            // silence: leave the trims alone
    // Sweet spot for analog-style saturation: about -18 dBFS average. Output trim restores the level.
    const float trim = juce::jlimit (-24.0f, 24.0f, -18.0f - rmsDb);
    for (auto [id, v] : { std::pair<const char*, float> { "trim_in_db", trim }, { "trim_out_db", -trim } })
    {
        auto* param = apvts.getParameter (id);
        param->beginChangeGesture(); param->setValueNotifyingHost (param->convertTo0to1 (v)); param->endChangeGesture();
    }
    return true;
}

void SolutionAudioProcessor::updateLatencyNow()
{
    setLatencySamples (getBaseLatency() + (stemActive.load() ? SolutionDSP::StemSplitter::latency : 0)
                       + (offloadActive.load() && offload != nullptr ? offload->getLatency() : 0));
}

bool SolutionAudioProcessor::connectOffload (const juce::String& host, int port, int latencyBudget, juce::String& error)
{
    disconnectOffload();
    auto client = std::make_unique<SolutionNet::OffloadClient>();
    if (! client->connect (host, port, moduleKey, preparedSampleRate > 0 ? preparedSampleRate : 48000.0, std::max (preparedBlockSize, 512), latencyBudget, error))
        return false;
    juce::MemoryBlock st; getStateInformation (st); client->sendState (st);
    suspendProcessing (true);                  // swap while the audio thread is out of processBlock
    offload = std::move (client);
    offloadActive = true;
    suspendProcessing (false);
    updateLatencyNow();
    return true;
}

void SolutionAudioProcessor::disconnectOffload()
{
    if (offload == nullptr) return;
    suspendProcessing (true);
    offloadActive = false;
    auto old = std::move (offload);
    suspendProcessing (false);
    old.reset();                               // closes the connection off the audio thread
    updateLatencyNow();
}

void SolutionAudioProcessor::updateTrackProperties (const TrackProperties& properties)
{
    if (rackSlot >= 0 && properties.name.has_value())
        rackLinkBus->slots[(size_t) rackSlot].trackName = *properties.name;   // message thread
}

void SolutionAudioProcessor::triggerRoomSweep (float seconds)
{
    if (isRoomCapturing() || analysisBusy.load() || preparedSampleRate <= 0.0)
        return;
    measurement.arm (preparedSampleRate, seconds);
}

bool SolutionAudioProcessor::pollRoomAnalysis()
{
    using State = SolutionDSP::RoomMeasurement::State;
    if (measurement.getState() == State::finished && ! analysisBusy.exchange (true))
    {
        analysisPool.addJob ([this, mic = micProfile]
        {
            auto result = std::make_unique<SolutionDSP::RoomAnalysis> (measurement.analyse (mic));
            const juce::ScopedLock sl (analysisLock);
            finishedAnalysis = std::move (result);
        });
    }

    std::unique_ptr<SolutionDSP::RoomAnalysis> done;
    {
        const juce::ScopedLock sl (analysisLock);
        done = std::move (finishedAnalysis);
    }
    if (done == nullptr)
        return false;

    measurement.markConsumed();
    analysisBusy = false;
    if (done->valid)
        applyRoomAnalysis (*done, true);
    else
        roomAnalysis.message = done->message;
    return true;
}

void SolutionAudioProcessor::applyRoomAnalysis (const SolutionDSP::RoomAnalysis& analysis, bool saveToState)
{
    roomAnalysis = analysis;
    roomCorrector.setBands (analysis.bands);
    if (! saveToState)
        return;

    // Save bands + curves with the session so correction survives reloads.
    apvts.state.removeChild (apvts.state.getChildWithName ("ROOMCORRECTION"), nullptr);
    juce::ValueTree rc ("ROOMCORRECTION");
    for (const auto& b : analysis.bands)
        rc.appendChild (juce::ValueTree ("BAND", { { "freq", b.freq }, { "gain", b.gainDb }, { "q", b.q } }), nullptr);
    auto join = [] (const auto& arr) { juce::StringArray sa; for (float v : arr) sa.add (juce::String (v, 2)); return sa.joinIntoString (","); };
    rc.setProperty ("raw", join (analysis.rawDb), nullptr);   // refit on load with the saved mic
    rc.setProperty ("message", analysis.message, nullptr);
    apvts.state.appendChild (rc, nullptr);
}

void SolutionAudioProcessor::saveMicToState()
{
    apvts.state.setProperty ("micProfile", micProfile.id, nullptr);
    if (micProfile.id == "calfile")
    {
        juce::StringArray pts;
        for (const auto& [f, db] : micProfile.response) pts.add (juce::String (f, 2) + ":" + juce::String (db, 2));
        apvts.state.setProperty ("micCalName", micProfile.name.fromFirstOccurrenceOf ("Calibrated: ", false, false), nullptr);
        apvts.state.setProperty ("micCal", pts.joinIntoString (","), nullptr);
    }
}

void SolutionAudioProcessor::refitForCurrentMic()
{
    if (! roomAnalysis.valid)
        return;
    auto updated = roomAnalysis;
    SolutionDSP::refitRoomAnalysis (updated, micProfile, preparedSampleRate > 0.0 ? preparedSampleRate : 48000.0);
    applyRoomAnalysis (updated, true);
}

void SolutionAudioProcessor::setMicProfile (const juce::String& builtInId)
{
    micProfile = SolutionDSP::findMicProfile (builtInId);
    saveMicToState();
    refitForCurrentMic();
}

bool SolutionAudioProcessor::loadMicCalibration (const juce::File& file)
{
    auto points = SolutionDSP::parseCalibrationFile (file.loadFileAsString());
    if (points.empty())
        return false;
    micProfile = SolutionDSP::makeCalibratedProfile (file.getFileNameWithoutExtension(), std::move (points));
    saveMicToState();
    refitForCurrentMic();
    return true;
}

//==============================================================================
SolutionDSP::CurrentSettings SolutionAudioProcessor::currentSettingsForAssistant() const
{
    using M = SolutionDSP::ModuleId;
    SolutionDSP::CurrentSettings now;
    now.elevation = apvts.getRawParameterValue ("stage_elevation")->load();
    now.width     = apvts.getRawParameterValue ("stage_width")->load();
    now.glue      = apvts.getRawParameterValue ("glue_amount")->load();
    now.hasAirControl = moduleId == M::Loft || moduleId == M::Aether || moduleId == M::Mosaic || moduleId == M::Stage || moduleId == M::Land
                     || moduleId == M::Orbit || moduleId == M::Void || moduleId == M::Crown || moduleId == M::Chimera;
    now.moduleName = SolutionDSP::moduleDisplayName (moduleId);
    return now;
}

void SolutionAudioProcessor::assistantStartListening()
{
    assistant.live = std::make_unique<SolutionDSP::MixAnalyser> (preparedSampleRate > 0.0 ? preparedSampleRate : 48000.0);
    assistant.comparison = {};
    assistant.tap.setEnabled (true);
}

void SolutionAudioProcessor::assistantPoll()
{
    if (assistant.live != nullptr && assistant.tap.isEnabled())
        assistant.tap.drain ([this] (const float* l, const float* r, int n) { assistant.live->addStereo (l, r, n); });
    if (assistant.live != nullptr && assistant.reference.valid && assistant.live->getSecondsAnalysed() > 3.0)
    {
        const auto mix = assistant.live->finish ("Your mix");
        if (mix.valid)
            assistant.comparison = SolutionDSP::compareMixes (mix, assistant.reference, currentSettingsForAssistant());
    }
}

void SolutionAudioProcessor::assistantLoadReference (const juce::File& file)
{
    if (assistant.loadingReference.exchange (true))
        return;
    analysisPool.addJob ([this, file]
    {
        juce::String error;
        auto profile = SolutionDSP::analyseReferenceFile (file, error);
        juce::MessageManager::callAsync ([this, profile, error, alive = std::weak_ptr<bool> (aliveFlag)]
        {
            if (alive.expired()) return;
            assistant.referenceError = error;
            if (profile.valid) assistant.reference = profile;
            assistant.loadingReference = false;
        });
    });
}

void SolutionAudioProcessor::assistantUseGenre (const juce::String& genre)
{
    assistant.reference = SolutionDSP::genreTarget (genre);
    assistant.referenceError = {};
}

bool SolutionAudioProcessor::assistantApply (int index)
{
    const auto& list = assistant.comparison.suggestions;
    bool applied = false;
    undoManager.beginNewTransaction ("Mix Assistant");
    for (int i = 0; i < (int) list.size(); ++i)
    {
        if ((index >= 0 && i != index) || list[(size_t) i].paramId.isEmpty())
            continue;
        if (auto* param = apvts.getParameter (list[(size_t) i].paramId))
        {
            param->beginChangeGesture();
            param->setValueNotifyingHost (param->convertTo0to1 (list[(size_t) i].newValue));
            param->endChangeGesture();
            applied = true;
        }
    }
    if (applied && assistant.live != nullptr)
        assistantStartListening();   // listen again to hear the result
    return applied;
}

void SolutionAudioProcessor::setCurrentProgram (int index)
{
    if (presets.loadFactoryPreset (index))
        currentProgram = index;
}

void SolutionAudioProcessor::getStateInformation (juce::MemoryBlock& destData)
{
    auto state = apvts.copyState();
    state.setProperty ("stateVersion", stateVersion, nullptr);
   #ifdef JucePlugin_VersionString
    state.setProperty ("pluginVersion", JucePlugin_VersionString, nullptr);
   #endif
    state.setProperty ("module", moduleKey, nullptr);
    state.setProperty ("midimap", getCcMapString(), nullptr);          // MIDI Learn survives reopening the session
    state.setProperty ("history", history.toString(), nullptr);        // edit history survives reopening too
    state.setProperty ("cues", cueList.toString(), nullptr);
    state.setProperty ("traj", trajectory.toString(), nullptr);
    if (moduleId == SolutionDSP::ModuleId::Bridge) { if (auto x = bridge.toXml()) state.setProperty ("bridge", x->toString (juce::XmlElement::TextFormat().singleLine()), nullptr); }
    if (moduleId == SolutionDSP::ModuleId::PitWall)
    {   // the locked SET gain, the painted freeze spots and the per-bar levels travel with the session
        state.setProperty ("pwLocked", pwLockedA.load(), nullptr);
        state.setProperty ("pwGain", (double) pwLockedDbA.load(), nullptr);
        state.setProperty ("pwFreeze", pwFreezeText, nullptr);
        juce::StringArray bars;
        for (int i = 0; i < juce::jmin (pwMaxBars, pwBarsUsed.load()); ++i)
            if (pwBarIn[(size_t) i].load() > -119.0f)
                bars.add (juce::String (i) + ":" + juce::String (pwBarIn[(size_t) i].load(), 1) + ":" + juce::String (pwBarOut[(size_t) i].load(), 1));
        state.setProperty ("pwBars", bars.joinIntoString (","), nullptr);
    }
    state.setProperty ("preset", presets.getCurrentPresetName(), nullptr);
    std::unique_ptr<juce::XmlElement> xml (state.createXml());
    copyXmlToBinary (*xml, destData);
}

void SolutionAudioProcessor::migrateState (juce::ValueTree& state, int fromVersion)
{
    // Version 0 = sessions saved before versioning existed (same layout as v1).
    // Future example:  if (fromVersion < 2) rename "old_id" -> "new_id" in the PARAM children.
    juce::ignoreUnused (state, fromVersion);
}

void SolutionAudioProcessor::setStateInformation (const void* data, int sizeInBytes)
{
    if (data == nullptr || sizeInBytes <= 0)
        return;
   #if ! SOLUTION_HEADLESS
    // Safe / Vanilla Load: Ctrl+Shift held while the session loads -> start from defaults, but keep the
    // saved settings so one click restores them (nothing is lost unless you save the session).
    const auto mods = juce::ModifierKeys::getCurrentModifiersRealtime();
    if (! restoringSkipped && mods.isCtrlDown() && mods.isShiftDown())
    {
        skippedState.replaceAll (data, (size_t) sizeInBytes);
        vanillaLoaded = true;
        return;
    }
   #endif
    std::unique_ptr<juce::XmlElement> xmlState (getXmlFromBinary (data, sizeInBytes));
    if (xmlState == nullptr || ! xmlState->hasTagName (apvts.state.getType()))
        return;

    auto tree = juce::ValueTree::fromXml (*xmlState);
    const int savedVersion = tree.getProperty ("stateVersion", 0);
    if (savedVersion > stateVersion)
        DBG ("Session was saved by a newer version of The Solution - loading what we understand");
    migrateState (tree, savedVersion);
    apvts.replaceState (tree);
    setCcMapString (apvts.state.getProperty ("midimap").toString());
    pwAraApply.store ((bool) apvts.state.getProperty ("pwAraApply", false)); crateAraFollow = (bool) apvts.state.getProperty ("crateAraFollow", false);   // ARA switches
    crateAraStatus = apvts.state.getProperty ("crateAraStatus").toString();
    cueList.fromString (apvts.state.getProperty ("cues").toString());
    loadMosaicNodes(); mosaicChanged = true; crateChanged = true; triggerAsyncUpdate();
    if (isCrate())
    {   // the auto-arrange map travels with the session
        std::vector<int> mp; for (auto& t : juce::StringArray::fromTokens (apvts.state.getProperty ("crateMap").toString(), ",", "")) if (t.isNotEmpty()) mp.push_back (t.getIntValue());
        crateMapSeen.store (crateMapActive.load()); crateSetMap (mp);
    }
    if (isCrate()) crateOffsetsPath = apvts.state.getProperty ("crateBeat").toString();     // the restored offsets belong to that beat
    if (isCrate()) crateTagMuteFlag.store ((bool) apvts.state.getProperty ("crateTagMute", false));
    if (isCrate())
    {   // session tools that travel with the session: controller map, rolling take length, cue mix settings
        const auto mv = juce::JSON::parse (apvts.state.getProperty ("crateDjMidi").toString());
        if (mv.isObject()) { crateMidiMap = SolutionDSP::Crate::DjMidiMap::fromVar (mv); crateMidiApply(); }
        crateMidiOn.store ((bool) apvts.state.getProperty ("crateDjMidiOn", false));
        const double rm = (double) apvts.state.getProperty ("crateRescueMin", 0.0);
        if (rm != crateRescueMin) { crateRescueMin = rm; if (preparedSampleRate > 0) { suspendProcessing (true); crateRescueRing.prepare (rm, preparedSampleRate, getBlockSize()); suspendProcessing (false); } }
        const auto cv = juce::JSON::parse (apvts.state.getProperty ("crateCue").toString());
        if (cv.isObject()) { crateCueBeat.store ((float) (double) cv.getProperty ("beat", 1.0)); crateCueVocal.store ((float) (double) cv.getProperty ("vocal", 1.0));
                             crateCueClick.store ((float) (double) cv.getProperty ("click", 0.0)); crateCueVerb.store ((float) (double) cv.getProperty ("reverb", 0.0)); crateCueOn.store ((bool) cv.getProperty ("on", false)); }
    }
    if (isCrate())
    {   // the loaded vocal comes back with the session, where it was, on or off
        const juce::File vf (apvts.state.getProperty ("crateVocalFile").toString());
        const double vp = (double) apvts.state.getProperty ("crateVocalPpq", 0.0); const bool von = (bool) apvts.state.getProperty ("crateVocalOn", false);
        if (vf.existsAsFile())
            juce::MessageManager::callAsync ([this, vf, vp, von, alive = std::weak_ptr<bool> (crateAlive)]
            { if (! alive.lock()) return; crateLoadVocalFile (vf, "ppq:" + juce::String (vp, 6), von ? 1 : 0); crateTakeOn.store (von); crateTakePpq.store (vp); crateTakeSave(); });
    }
    if (isCrate()) { const auto bp = apvts.state.getProperty ("crateBeat").toString(); if (bp.isNotEmpty()) juce::MessageManager::callAsync ([this, bp, alive = std::weak_ptr<bool> (crateAlive)] { if (alive.lock()) cratePlay (bp, true); }); }
    if (moduleId == SolutionDSP::ModuleId::PitWall)
    {   // wakes up locked and asleep, exactly where it was
        pitSetLockedGain ((bool) apvts.state.getProperty ("pwLocked", false), (float) (double) apvts.state.getProperty ("pwGain", 0.0));
        pitSetFreezeSpots (apvts.state.getProperty ("pwFreeze").toString());
        pitClearBars();
        int used = 0;
        for (auto& t : juce::StringArray::fromTokens (apvts.state.getProperty ("pwBars").toString(), ",", ""))
        {
            auto f = juce::StringArray::fromTokens (t, ":", ""); if (f.size() != 3) continue;
            const int i = f[0].getIntValue(); if (! juce::isPositiveAndBelow (i, pwMaxBars)) continue;
            pwBarIn[(size_t) i] = f[1].getFloatValue(); pwBarOut[(size_t) i] = f[2].getFloatValue(); used = juce::jmax (used, i + 1);
        }
        pwBarsUsed = used;
    }
    publishMatrixRoutes();
    if (moduleId == SolutionDSP::ModuleId::Bridge)
    {
        auto restore = [this, xml = apvts.state.getProperty ("bridge").toString()]
        {
            suspendProcessing (true);
            auto x = juce::parseXML (xml);
            bridgeMissing = bridge.fromXml (x.get());
            suspendProcessing (false);
            bridgeChainChanged();
        };
        if (juce::MessageManager::getInstanceWithoutCreating() != nullptr && juce::MessageManager::getInstance()->isThisTheMessageThread()) restore();
        else juce::MessageManager::callAsync (restore);       // hosted plugins are created on the message thread
    }
    voidRoomShape = {}; voidRoomShape.fromString (apvts.state.getProperty ("voidRoom").toString()); voidHash = -1;
    tsScenes.fromString (apvts.state.getProperty ("tsScenes").toString()); tsSceneLast.clear();          // time-savers travel with the session
    if (rackSlot >= 0) rackLinkBus->slots[(size_t) rackSlot].tsGroup.store (juce::jlimit (0, 4, (int) apvts.state.getProperty ("tsGroup", 0)));
    stageBypassMask.store (getUiProperty ("stageBypass").getIntValue()); stageSolo.store (-1);
    trajectory.fromString (apvts.state.getProperty ("traj").toString()); trajectoryDirty = true;
    if (apvts.state.hasProperty ("history")) history.fromString (apvts.state.getProperty ("history").toString());
    else history.rebaseline();                                          // a loaded session is not an edit
    historyGen++; publishHistory();

    // Restore the measuring mic, then the saved room measurement (refitted for that mic).
    const auto micId = apvts.state.getProperty ("micProfile", "generic").toString();
    if (micId == "calfile")
    {
        std::vector<std::pair<float, float>> pts;
        for (const auto& p : juce::StringArray::fromTokens (apvts.state.getProperty ("micCal").toString(), ",", {}))
            pts.emplace_back (p.upToFirstOccurrenceOf (":", false, false).getFloatValue(), p.fromFirstOccurrenceOf (":", false, false).getFloatValue());
        micProfile = SolutionDSP::makeCalibratedProfile (apvts.state.getProperty ("micCalName").toString(), std::move (pts));
    }
    else
        micProfile = SolutionDSP::findMicProfile (micId);

    SolutionDSP::RoomAnalysis restored;
    const auto rc = apvts.state.getChildWithName ("ROOMCORRECTION");
    if (rc.isValid())
    {
        juce::StringArray raw; raw.addTokens (rc.getProperty ("raw").toString(), ",", {});
        if (raw.size() == SolutionDSP::RoomAnalysis::numPoints)
        {
            for (int i = 0; i < SolutionDSP::RoomAnalysis::numPoints; ++i)
            {
                restored.freqs[(size_t) i] = SolutionDSP::RoomAnalysis::pointFreq (i);
                restored.rawDb[(size_t) i] = raw[i].getFloatValue();
            }
            SolutionDSP::refitRoomAnalysis (restored, micProfile, preparedSampleRate > 0.0 ? preparedSampleRate : 48000.0);
            restored.valid = true;
        }
    }
    applyRoomAnalysis (restored, false);

    // 3D stage motion path.
    setMotionPath (getMotionPath(), false);

    // Neural Character model (if the file is still there).
    const auto charModel = apvts.state.getProperty ("charModel").toString();
    if (charModel.isNotEmpty() || character.getModelName().isNotEmpty())
        setCharacterModel (charModel);
    markParamsChanged();
}

juce::AudioProcessor* JUCE_CALLTYPE createPluginFilter()
{
    return new SolutionAudioProcessor();
}


//==============================================================================
// The Crate
void SolutionAudioProcessor::cratePlay (const juce::String& path, bool immediate, std::function<void (juce::String)> done)
{
    if (! isCrate()) { if (done) done ("This isn't The Crate"); return; }
    if (crateLib == nullptr) crateLib = std::make_unique<SolutionDSP::Crate::Library>();
    juce::File f (path);
    if (! f.existsAsFile())
    {   // moved? find it by name + size in the crate
        SolutionDSP::Crate::Entry e; const auto rel = crateLib->relink (path, crateLib->find (path, e) ? e.size : 0);
        if (rel.isEmpty()) { crateError = "Can't find " + f.getFileName(); if (done) done (crateError); return; }
        f = juce::File (rel);
    }
    const int serial = ++crateLoadSerial;
    std::weak_ptr<bool> alive = crateAlive;
    crateLib->loadAsync (f, [this, alive, serial, immediate, done] (SolutionDSP::Crate::BeatPtr b, juce::String err)
    {
        if (alive.expired()) return;
        if (serial != crateLoadSerial) return;                          // a newer click won
        if (b == nullptr) { crateError = err; if (done) done (err); return; }
        crateError = {};
        if (b->path != crateOffsetsPath)
        {   // every beat keeps its own nudge: the one going out keeps its offsets until the switch, the new one gets its own
            crateRememberOffsets();
            crateAltBeats.store (pv ("crate_offset_beats")); crateAltMs.store (pv ("crate_offset_ms"));
            crateAltBeat.store (crateNow != nullptr ? (const void*) crateNow.get() : nullptr, std::memory_order_release);
            crateOffsetsPath = b->path;
            crateAlignApplied = crateRecallOffsets (b->path);
            if (! crateAlignApplied && crateAutoAlignOn())
            {
                crateNow = b;                                   // auto-align measures against this beat
                crateAutoAlignNow();
            }
        }
        crateKeep.push_back (b); crateNow = b;
        if (wrapperType == wrapperType_Standalone) crateSetPreview (true);
        {   // producer-tag regions saved for this beat (found earlier or marked by hand)
            SolutionDSP::Crate::Entry te;
            if (crateLib->find (b->path, te) && te.tagMute.isNotEmpty() && te.tagMute != "none" && b->tagMute.load() == nullptr)
                crateTagPublish (*b, SolutionDSP::Crate::TagFinder::fromString (te.tagMute));
        }
        const int lm = crateLoopMode.load();
        const bool restartSpot = (lm == crateLoopHook || lm == crateLoopLock) && ! crateRunningHost();
        if (restartSpot) crateLoopRestart.store (true);              // hook check / A/B lock: every beat plays the same bars from the top
        crateCore.requestBeat (b.get(), immediate || restartSpot);
        apvts.state.setProperty ("crateBeat", b->path, nullptr);
        if (! crateBattle.active()) crateDigAdd (b->path, b->name);     // a blind battle leaves no names in the dig history
        if (crateLib != nullptr) crateLib->notePlayed (b->path);
        if (done) done ({});
    });
}

// The Crate's sound as it is set now, for offline renders (versions pack, promo clips)
SolutionDSP::Crate::CrateCore::Params SolutionAudioProcessor::crateOfflineParams()
{
    SolutionDSP::Crate::CrateCore::Params cp;
    cp.beatGain = juce::Decibels::decibelsToGain (pv ("crate_beat_level"), -59.9f); cp.vocalGain = juce::Decibels::decibelsToGain (pv ("crate_vocal_level"), -59.9f);
    cp.keyMode = (int) pv ("crate_key_mode");
    const int manualKey = (int) pv ("crate_vocal_key") - 1;
    cp.vocalKey = manualKey >= 0 ? manualKey : crateVocalKey.load(); cp.vocalCents = manualKey >= 0 ? 0.0 : crateVocalCents.load();
    cp.tempoMult = (int) pv ("crate_tempo"); cp.offsetBeats = pv ("crate_offset_beats"); cp.offsetMs = pv ("crate_offset_ms");
    cp.loop = pv ("crate_loop") > 0.5f; cp.lowCutHz = pv ("crate_lowcut"); cp.loudMatch = pv ("crate_loudmatch") > 0.5f;
    crateStemParams (cp);
    return cp;
}

// ---- promo clips: the song window [startPpq, + seconds] as The Crate plays it (beat + your loaded vocal), with your tag
juce::File SolutionAudioProcessor::crateClipFolder() { return juce::File::getSpecialLocation (juce::File::tempDirectory).getChildFile ("BilletCrateClips"); }
juce::File SolutionAudioProcessor::crateClipSettingsFile() { return SolutionVendor::userFolder ("Crate").getChildFile ("clip_settings.json"); }

juce::String SolutionAudioProcessor::crateRenderClip (double startPpq, double seconds, bool withVocal, float tagGain, double bpmWanted, std::function<void (juce::String, juce::String, juce::var)> done,
                                                    ClipOpts opts)
{
    if (crateNow == nullptr && opts.beatPath.isEmpty()) return "Play a beat first - the clip uses the beat that's playing";
    if (crateLib == nullptr) return "The Crate isn't ready yet";
    if (crateClipBusy.exchange (true)) return "A clip is already being made";
    seconds = juce::jlimit (3.0, 600.0, seconds);
    SolutionDSP::Crate::BeatPtr beat = crateNow;
    if (opts.beatPath.isNotEmpty() && (beat == nullptr || beat->path != opts.beatPath)) beat = nullptr;      // decoded on the worker below
    const bool sharedBeat = beat != nullptr;          // the playing beat: its stems are split on the player's side (S), not here
    std::shared_ptr<VocalTake> take = withVocal && crateTakeOn.load() ? crateTake : nullptr;
    const double takePpq = crateTakePpq.load();
    const double bpm = bpmWanted > 1.0 ? bpmWanted : crateHostBpm.load() > 1.0 ? crateHostBpm.load() : (beat->a.bpm > 1.0 ? beat->a.bpm : 120.0);
    const double bpb = bpmWanted > 1.0 ? 4.0 : juce::jmax (1.0, crateHostBar.load());
    const auto cp = crateOfflineParams();
    const juce::File tagFile (juce::JSON::parse (crateClipSettingsFile()).getProperty ("tag", "").toString());
    std::weak_ptr<bool> alive = crateAlive;
    auto* lib = crateLib.get();
    const int stemMode = crateStemModeWanted();
    crateLib->runJob ([this, alive, lib, beat, take, takePpq, bpm, bpb, cp, startPpq, seconds, tagFile, tagGain, done, opts, stemMode, sharedBeat] () mutable
    {
        const double sr = 48000.0;
        if (beat == nullptr)
        {   // a beat battle clip: the other beat, straight from its file
            juce::String derr; beat = lib->decode (juce::File (opts.beatPath), derr);
            if (beat == nullptr) { crateClipBusy.store (false); juce::MessageManager::callAsync ([alive, done, derr] { if (! alive.expired() && done) done ("Couldn't open that beat: " + derr, {}, {}); }); return; }
        }
        auto out = SolutionDSP::Crate::renderClipAudio (*beat, take != nullptr ? &take->audio : nullptr, take != nullptr ? take->sampleRate : 0.0, takePpq,
                                                        startPpq, seconds, bpm, bpb, cp, tagFile, tagGain, sr, [alive] { return alive.expired(); });
        if (alive.expired()) return;                       // the plugin is closing (it waits for this job before it goes)
        // what the picture is cut and timed to (Source/ClipTools.h)
        juce::DynamicObject::Ptr an = new juce::DynamicObject();
        {
            namespace CT = SolutionDSP::ClipTools;
            const double fps = 30.0, beatSec = 60.0 / bpm;
            const double firstBeat = (std::ceil (startPpq - 1e-9) - startPpq) * beatSec;                       // first beat of the grid in the clip
            const double firstBar = (std::ceil (startPpq / bpb - 1e-9) * bpb - startPpq) * beatSec;          // first downbeat
            auto arr = [] (const std::vector<double>& v) { juce::Array<juce::var> a; for (double x : v) a.add (std::round (x * 1000.0) / 1000.0); return a; };
            auto env = [] (const std::vector<float>& v) { juce::Array<juce::var> a; for (float x : v) a.add (std::round (x * 10000.0f) / 10000.0f); return a; };
            const auto hits = CT::hitPoints (out, sr), dr = CT::drops (out, sr, bpm, firstBar, bpb);
            an->setProperty ("fps", fps); an->setProperty ("bpm", bpm); an->setProperty ("firstBeat", firstBeat); an->setProperty ("firstBar", firstBar);
            an->setProperty ("env", env (CT::envelope (out, sr, fps))); an->setProperty ("hits", arr (hits)); an->setProperty ("drops", arr (dr));
            if (opts.cutBeats > 0.0) an->setProperty ("cuts", arr (CT::cuts (seconds, bpm, firstBeat, opts.cutBeats, dr)));
            if (opts.stemsViz)
            {   // each stem on its own through the same render (no tag, no vocal), its level per frame
                const SolutionDSP::Crate::StemSet* ss = beat->stems.load();
                std::shared_ptr<SolutionDSP::Crate::StemSet> fresh;
                if (ss == nullptr && ! sharedBeat) { int used = 0; juce::String note; fresh = SolutionDSP::Crate::AIStems::make (beat->path, beat->audio, beat->sampleRate, stemMode, nullptr, [alive] { return alive.expired(); }, used, note);
                                     if (fresh != nullptr) { beat->stemsKeep = fresh; beat->stems.store (fresh.get(), std::memory_order_release); } }
                if (alive.expired()) return;
                if (beat->stems.load() != nullptr)
                {
                    juce::DynamicObject::Ptr st = new juce::DynamicObject();
                    const char* names[] = { "drums", "bass", "vocal", "music" };
                    for (int k = 0; k < 4; ++k)
                    {
                        auto c1 = cp; c1.stemsOn = true; c1.stemGain = { 0.0f, 0.0f, 0.0f, 0.0f }; c1.stemGain[(size_t) k] = 1.0f;
                        auto one = SolutionDSP::Crate::renderClipAudio (*beat, nullptr, 0.0, takePpq, startPpq, seconds, bpm, bpb, c1, {}, 0.0f, sr, [alive] { return alive.expired(); });
                        if (alive.expired()) return;
                        st->setProperty (names[k], env (CT::envelope (one, sr, fps)));
                    }
                    an->setProperty ("stems", juce::var (st.get()));
                }
                else an->setProperty ("stemsNote", "Split the beat's stems first (S) - then the drums, bass, vocal and music drive the picture");
            }
        }
        const int total = out.getNumSamples();
        const auto dir = crateClipFolder(); dir.createDirectory();
        for (auto& old : dir.findChildFiles (juce::File::findFiles, false, "*.wav")) if (old.getLastModificationTime() < juce::Time::getCurrentTime() - juce::RelativeTime::hours (2)) old.deleteFile();
        const auto name = "clip" + juce::String (juce::Time::currentTimeMillis()) + juce::String (juce::Random::getSystemRandom().nextInt (1000000));
        const auto f = dir.getChildFile (name + ".wav");
        juce::String err;
        {
            std::unique_ptr<juce::OutputStream> os (f.createOutputStream());
            juce::WavAudioFormat wav;
            std::unique_ptr<juce::AudioFormatWriter> w (os != nullptr ? wav.createWriterFor (os.get(), sr, 2, 16, {}, 0) : nullptr);
            if (w == nullptr) err = "Couldn't write the clip's sound";
            else { os.release(); w->writeFromAudioSampleBuffer (out, 0, total); }
        }
        crateClipBusy.store (false);
        const juce::var analysis (an.get());
        juce::MessageManager::callAsync ([alive, done, name, err, analysis] { if (! alive.expired() && done) done (err, err.isEmpty() ? name : juce::String(), analysis); });
    });
    return {};
}

// ---- export pack: one folder to hand to the artist - the beat, its stems, the vocal, a rough mix and a sheet
juce::String SolutionAudioProcessor::crateExportPack (std::function<void (juce::String, juce::File)> done) { return crateExportPack (std::move (done), false); }

juce::String SolutionAudioProcessor::crateExportPack (std::function<void (juce::String, juce::File)> done, bool syncPitch)
{
    if (crateBattle.active()) return "The pack waits until the blind battle ends - its folder and sheet would give the beat away";
    if (crateNow == nullptr) return "Play a beat first - the pack is made from the beat that's playing";
    if (crateLib == nullptr) return "The Crate isn't ready yet";
    if (crateClipBusy.exchange (true)) return "A clip or pack is already being made";
    SolutionDSP::Crate::BeatPtr beat = crateNow;
    std::shared_ptr<VocalTake> take = crateTake;
    const double takePpq = crateTakePpq.load();
    const double bpm = crateHostBpm.load() > 1.0 ? crateHostBpm.load() : (beat->a.bpm > 1.0 ? beat->a.bpm : 120.0);
    const double bpb = juce::jmax (1.0, crateHostBar.load());
    const auto cp = crateOfflineParams();
    SolutionDSP::Crate::Entry info; crateLib->find (beat->path, info);
    const juce::String songName = take != nullptr ? take->name : juce::String();
    std::weak_ptr<bool> alive = crateAlive;
    const int stemMode = crateStemModeWanted();
    const juce::File tagFile (juce::JSON::parse (crateClipSettingsFile()).getProperty ("tag", "").toString());
    crateLib->runJob ([this, alive, beat, take, takePpq, bpm, bpb, cp, info, songName, done, stemMode, syncPitch, tagFile]
    {
        const auto base = juce::File::getSpecialLocation (juce::File::userDocumentsDirectory).getChildFile (SolutionVendor::name).getChildFile (syncPitch ? "Sync Pitch Packs" : "Crate Packs");
        auto folder = base.getChildFile (juce::File::createLegalFileName ((songName.isNotEmpty() ? songName + " - " : juce::String()) + beat->name)).getNonexistentSibling (false);
        folder.createDirectory();
        juce::StringArray sheet, made, problems;
        auto writeWav = [&] (const juce::File& f, const juce::AudioBuffer<float>& b, double sr, int bits)
        {
            std::unique_ptr<juce::OutputStream> os (f.createOutputStream()); juce::WavAudioFormat wav;
            std::unique_ptr<juce::AudioFormatWriter> w (os != nullptr ? wav.createWriterFor (os.get(), sr, (unsigned) b.getNumChannels(), bits, {}, 0) : nullptr);
            if (w == nullptr) { problems.add ("couldn't write " + f.getFileName()); return; }
            os.release(); w->writeFromAudioSampleBuffer (b, 0, b.getNumSamples()); made.add (f.getFileName());
        };
        // 1. the beat file itself
        const juce::File src (beat->path);
        if (src.existsAsFile() && src.copyFileTo (folder.getChildFile ("Beat - " + src.getFileName()))) made.add ("Beat - " + src.getFileName()); else problems.add ("couldn't copy the beat file");
        // 2. its stems (the split that's ready, or one made now)
        const SolutionDSP::Crate::StemSet* ss = beat->stems.load();
        std::shared_ptr<SolutionDSP::Crate::StemSet> fresh;
        if (ss == nullptr) { int used = 0; juce::String note;
                             fresh = SolutionDSP::Crate::AIStems::make (beat->path, beat->audio, beat->sampleRate, stemMode, nullptr, [alive] { return alive.expired(); }, used, note); ss = fresh.get();
                             if (note.isNotEmpty()) problems.add ("stems: " + note); }
        if (alive.expired()) return;
        if (ss != nullptr)
        {
            const char* names[] = { "Drums", "Bass", "Vocal", "Music" };
            for (int st = 0; st < 4; ++st)
            {
                juce::AudioBuffer<float> b (ss->channels, (int) ss->length);
                for (int c = 0; c < ss->channels; ++c)
                    for (int i = 0; i < (int) ss->length; ++i)
                        b.setSample (c, i, st < 3 ? ss->get (st, c, i) : beat->audio.getSample (juce::jmin (c, beat->audio.getNumChannels() - 1), i) - ss->get (0, c, i) - ss->get (1, c, i) - ss->get (2, c, i));
                writeWav (folder.getChildFile ("Stem - " + juce::String (names[st]) + ".wav"), b, beat->sampleRate, 24);
            }
        }
        // 3. the vocal and 4. a rough mix of the vocal over the beat as The Crate plays it (or 60 s of the beat with no vocal)
        double seconds = 60.0, startPpq = 0.0;
        if (take != nullptr)
        {
            writeWav (folder.getChildFile ("Vocal - " + juce::File::createLegalFileName (take->name) + ".wav"), take->audio, take->sampleRate, 24);
            startPpq = juce::jmax (0.0, takePpq); seconds = juce::jlimit (5.0, 600.0, take->audio.getNumSamples() / take->sampleRate + juce::jmax (0.0, takePpq) * 60.0 / bpm - startPpq * 60.0 / bpm + 2.0);
        }
        auto mix = SolutionDSP::Crate::renderClipAudio (*beat, take != nullptr ? &take->audio : nullptr, take != nullptr ? take->sampleRate : 0.0, takePpq,
                                                        startPpq, seconds, bpm, bpb, cp, {}, 0.0f, 48000.0, [alive] { return alive.expired(); });
        if (alive.expired()) return;
        writeWav (folder.getChildFile (take != nullptr ? "Rough mix.wav" : "Beat as played.wav"), mix, 48000.0, 24);
        // 5. the sheet
        sheet.add ("THE CRATE - PACK: " + (songName.isNotEmpty() ? songName + " over " : juce::String()) + beat->name);
        sheet.add ("Beat: " + beat->name + "  ·  " + juce::String (beat->a.bpm, 1) + " BPM  ·  key " + SolutionDSP::Crate::keyName (beat->a.key) + " (" + SolutionDSP::Crate::camelot (beat->a.key) + ")");
        sheet.add ("Played at " + juce::String (bpm, 1) + " BPM" + (cp.keyMode == 1 ? "  ·  beat moved to the vocal's key" : cp.keyMode == 2 ? "  ·  vocal moved to the beat's key" : juce::String())
                   + "  ·  nudge " + juce::String (cp.offsetBeats, 2) + " beats " + juce::String (-cp.offsetMs, 1) + " ms");
        if (info.producer.isNotEmpty() || info.lease.isNotEmpty()) sheet.add ("Producer: " + info.producer + "   Licence: " + info.lease);
        if (info.tags.isNotEmpty()) sheet.add ("Tags: " + info.tags);
        if (info.notes.isNotEmpty()) sheet.add ("Notes: " + info.notes);
        sheet.add (juce::String());
        sheet.add ("In this folder:"); for (auto& m : made) sheet.add ("  " + m);
        if (! problems.isEmpty()) { sheet.add ("Problems:"); for (auto& p : problems) sheet.add ("  " + p); }
        if (syncPitch && ! alive.expired())
        {   // a sync pitch pack: the beat at its own tempo, 30 s and 60 s edits from the first drop, and a sheet a music supervisor can use
            namespace CT = SolutionDSP::ClipTools;
            const double obpm = beat->a.bpm > 1.0 ? beat->a.bpm : bpm, beatSec = 60.0 / obpm;
            const auto hits = CT::hitPoints (beat->audio, beat->sampleRate, 32);
            const auto dr = CT::drops (beat->audio, beat->sampleRate, obpm, beat->a.downbeatSec, 4.0);
            auto pc = cp; pc.keyMode = 0; pc.offsetBeats = 0.0f; pc.offsetMs = 0.0f;           // the beat as written, not moved to a vocal
            const double from = dr.empty() ? 0.0 : juce::jmax (0.0, dr.front() - 4 * 4 * beatSec);   // 4 bars before the first drop
            const double fromPpq = from / beatSec;
            for (int len : { 30, 60 })
            {
                if (beat->a.lengthSec < len * 0.6) continue;
                auto ed = SolutionDSP::Crate::renderClipAudio (*beat, nullptr, 0.0, 0.0, fromPpq, (double) len, obpm, 4.0, pc, tagFile, 0.7f, 48000.0, [alive] { return alive.expired(); });
                if (alive.expired()) return;
                writeWav (folder.getChildFile ("Edit " + juce::String (len) + " s.wav"), ed, 48000.0, 24);
            }
            juce::StringArray ss;
            ss.add ("SYNC PITCH SHEET - " + beat->name);
            ss.add (juce::String());
            ss.add ("Title:        " + beat->name);
            ss.add ("Producer:     " + (info.producer.isNotEmpty() ? info.producer : juce::String ("(add your producer name in the beat's notes)")));
            ss.add ("Licence:      " + (info.lease.isNotEmpty() ? info.lease : juce::String ("(add the licence / who owns the master and the publishing)")));
            ss.add ("Tempo:        " + juce::String (obpm, 1) + " BPM");
            ss.add ("Key:          " + SolutionDSP::Crate::keyName (beat->a.key) + " (" + SolutionDSP::Crate::camelot (beat->a.key) + ")");
            ss.add ("Length:       " + CT::timecode (beat->a.lengthSec) + "  (" + juce::String (beat->a.bars) + " bars)");
            ss.add ("Loudness:     " + juce::String (beat->a.lufs, 1) + " LUFS integrated");
            if (info.tags.isNotEmpty()) ss.add ("Mood / tags:  " + info.tags);
            ss.add ("Vocals:       none (instrumental) - stems included: drums, bass, vocal (empty or chops), music");
            ss.add (juce::String());
            ss.add ("Drops (the beat comes back in hard) - good cut points:");
            if (dr.empty()) ss.add ("  none found"); for (double d : dr) ss.add ("  " + CT::timecode (d));
            ss.add ("Hit points (the strongest hits) - good for picture accents:");
            if (hits.empty()) ss.add ("  none found"); for (double h : hits) ss.add ("  " + CT::timecode (h));
            ss.add (juce::String());
            ss.add ("Edits in this folder start " + CT::timecode (from) + " into the beat (4 bars before the first drop) and fade out at the end.");
            ss.add ("Fill in before sending: contact, splits, PRO / publisher, one-stop (yes / no).");
            folder.getChildFile ("Sync sheet.txt").replaceWithText (ss.joinIntoString ("\n"));
            made.add ("Sync sheet.txt");
            juce::String csv = "type,time,seconds\n";
            for (double d : dr) csv << "drop," << CT::timecode (d) << "," << juce::String (d, 3) << "\n";
            for (double h : hits) csv << "hit," << CT::timecode (h) << "," << juce::String (h, 3) << "\n";
            folder.getChildFile ("Cue points.csv").replaceWithText (csv); made.add ("Cue points.csv");
        }
        folder.getChildFile ("Read me.txt").replaceWithText (sheet.joinIntoString ("\n"));
        crateClipBusy.store (false);
        const auto err = problems.isEmpty() ? juce::String() : problems.joinIntoString ("; ");
        juce::MessageManager::callAsync ([alive, done, err, folder] { if (! alive.expired() && done) done (err, folder); });
    });
    return {};
}

// ---- stems (Crate stage 7)
void SolutionAudioProcessor::crateStemParams (SolutionDSP::Crate::CrateCore::Params& cp)
{
    cp.stemsOn = pv ("crate_stems") > 0.5f;
    auto g = [this] (const char* id) { const float db = pv (id); return db <= -59.9f ? 0.0f : juce::Decibels::decibelsToGain (db); };
    cp.stemGain = { g ("crate_stem_drums"), g ("crate_stem_bass"), g ("crate_stem_vocal"), g ("crate_stem_music") };
}

int SolutionAudioProcessor::crateStemModeWanted() const
{
    return pv ("crate_stem_mode") > 0.5f ? SolutionDSP::Crate::AIStems::clean : SolutionDSP::Crate::AIStems::fast;
}

juce::String SolutionAudioProcessor::crateStemCacheInfo() const
{
    const auto n = SolutionDSP::Crate::AIStems::cacheCount();
    return juce::String (n) + (n == 1 ? " beat" : " beats") + " · " + juce::File::descriptionOfSizeInBytes (SolutionDSP::Crate::AIStems::cacheBytes());
}

int SolutionAudioProcessor::crateStemCacheClear() { return SolutionDSP::Crate::AIStems::clearCache(); }

// The one-click setup that ships with the installer (the optional "AI stems" part), or none.
juce::File SolutionAudioProcessor::crateAiSetupFile()
{
    for (auto base : { juce::File::getSpecialLocation (juce::File::commonApplicationDataDirectory).getChildFile ("Billet Audio Works").getChildFile ("The Solution").getChildFile ("AI Stems"),
                       SolutionDSP::Crate::AIStems::vendorDataFolder().getChildFile ("AI Stems") })
        if (base.getChildFile ("Set up AI stems.bat").existsAsFile()) return base.getChildFile ("Set up AI stems.bat");
    return {};
}

void SolutionAudioProcessor::crateStemsTick()
{
    // splits that were swapped out: free them once the audio thread can't still be reading them
    const double now = juce::Time::getMillisecondCounterHiRes();
    crateStemGrave.erase (std::remove_if (crateStemGrave.begin(), crateStemGrave.end(), [now] (const auto& g) { return now - g.first > 2000.0; }), crateStemGrave.end());
    if (crateAiCheckTicks-- <= 0) { crateAiCheckTicks = 300; crateAiHelper.store (SolutionDSP::Crate::AIStems::findHelper().ok()); crateAiSetupThere.store (crateAiSetupFile().existsAsFile()); }   // every ~10 s: picks up a fresh setup
    const int mode = crateStemModeWanted();
    const bool wantStems = pv ("crate_stems") > 0.5f || crateTagMuteFlag.load();     // tag mute needs the vocal stem too
    if (crateStemBusy.load())
    {   // the beat changed (or stems went off, or FAST/CLEAN flipped) while splitting: stop that split, the new one starts next tick
        if (! wantStems || crateNow == nullptr || crateNow->path != crateStemPath || crateNow->stemsAsked != mode) crateStemGen.fetch_add (1);
        return;
    }
    if (! wantStems || crateNow == nullptr || crateLib == nullptr) return;
    SolutionDSP::Crate::BeatPtr b = crateNow;
    if (b->stems.load() != nullptr && b->stemsAsked == mode) return;
    crateStemBusy.store (true); crateStemProgress.store (0.0f); crateStemPath = b->path; b->stemsAsked = mode; crateStemNote = {};
    std::weak_ptr<bool> alive = crateAlive;
    const int gen = crateStemGen.load();
    crateLib->runJob ([this, alive, b, gen, mode]
    {
        int used = mode; juce::String note;
        auto ss = SolutionDSP::Crate::AIStems::make (b->path, b->audio, b->sampleRate, mode, &crateStemProgress,
                                                     [alive, this, gen] { return alive.expired() || crateStemGen.load() != gen; }, used, note);
        juce::MessageManager::callAsync ([this, alive, b, ss, used, note, gen]
        {
            if (alive.expired()) return;
            if (ss != nullptr && crateStemGen.load() == gen)
            {
                if (b->stemsKeep != nullptr) crateStemGrave.push_back ({ juce::Time::getMillisecondCounterHiRes(), b->stemsKeep });
                b->stems.store (ss.get(), std::memory_order_release); b->stemsKeep = ss; b->stemsUsed = used;
                crateStemNote = note;
            }
            else if (ss == nullptr) b->stemsAsked = -1;      // cancelled: ask again next tick
            crateStemBusy.store (false);
        });
    });
}

void SolutionAudioProcessor::crateStop()
{
    crateCore.requestBeat (nullptr, true); crateNow = nullptr; cratePreview.store (false);
    apvts.state.setProperty ("crateBeat", juce::String(), nullptr);
}

void SolutionAudioProcessor::crateTick()
{
    if (crateLib == nullptr) crateLib = std::make_unique<SolutionDSP::Crate::Library>();
    // free beats the audio thread no longer uses
    crateKeep.erase (std::remove_if (crateKeep.begin(), crateKeep.end(), [this] (const SolutionDSP::Crate::BeatPtr& b)
                     { return b != crateNow && ! crateCore.isUsing (b.get()); }), crateKeep.end());
    crateDjKeep.erase (std::remove_if (crateDjKeep.begin(), crateDjKeep.end(), [this] (const SolutionDSP::Crate::BeatPtr& b)
                       { for (auto& k : crateDj.ctl) if (k.beat.load() == b.get()) return false;
                         for (auto& p : crateDj.pads) if (p.load() == b.get()) return false;
                         return true; }), crateDjKeep.end());
    crateLearn();
    crateMidiTick();
    crateAutomixTick();
    crateHumTick();
    crateBattleTick();
    crateStemsTick();
    crateTagTick();
    cratePhoneTick();
    crateDropMatchTick();
    crateRememberOffsets();
    if (++crateAlignTicks % 60 == 0 && crateNow != nullptr)
    {   // auto-check: where the vocals sit against the grid now, and how far the beat is from that
        crateVocalPhase = SolutionDSP::Crate::Align::vocalPhase (crateOnsetFrac);
        const auto& a = crateNow->a;
        const double eff = a.bpm * SolutionDSP::Crate::CrateCore::tempoFold (a.bpm, crateHostBpm.load(), (int) pv ("crate_tempo"));
        if (crateVocalPhase.confidence > 0.35 && eff > 0)
        {
            const double want = SolutionDSP::Crate::Align::nudgeMsForPhase (crateVocalPhase.beats, eff);
            crateDriftMs = (pv ("crate_offset_ms") - want) * eff / juce::jmax (1.0, crateHostBpm.load());   // file ms -> heard ms
            if (crateAutoAlignOn() && ! crateAlignApplied) crateAutoAlignNow();
        }
        else crateDriftMs = 0.0;
    }
    if (crateCapStarted.load() && ! crateRunning.load()) crateFinishCapture();     // transport stopped: the take is done
    // the vocal's key, from the last 30 s of singing (every ~3 s while there's voice)
    if (++crateTicks % 15 == 0 && crateCore.vocalActivity() > 0.003f && preparedSampleRate > 0)
    {
        std::vector<float> v; crateCore.snapshotVocal (v);
        SolutionDSP::Crate::Analysis a; SolutionDSP::Crate::Analyzer::key (v, crateCore.vocalFs(), a);
        if (a.key >= 0 && a.keyConfidence > 0.15) { crateVocalKey.store (a.key); crateVocalCents.store (a.tuningCents); }
    }
}

juce::var SolutionAudioProcessor::crateStatus() const
{
    auto* o = new juce::DynamicObject();
    if (auto* b = crateCore.playingBeat())
    {
        o->setProperty ("path", b->path); o->setProperty ("name", b->name);
        o->setProperty ("bpm", std::round (b->a.bpm * 10.0) / 10.0); o->setProperty ("key", SolutionDSP::Crate::keyName (b->a.key));
        o->setProperty ("camelot", SolutionDSP::Crate::camelot (b->a.key)); o->setProperty ("cents", std::round (b->a.tuningCents));
        o->setProperty ("len", b->a.lengthSec);
    }
    else if (crateNow != nullptr) o->setProperty ("loading", crateNow->name);
    o->setProperty ("pos", std::round (crateCore.positionSec() * 100.0) / 100.0);
    o->setProperty ("barsToSwitch", std::round (crateCore.barsToSwitch() * 100.0) / 100.0);
    o->setProperty ("shift", std::round (crateCore.shiftSemis() * 100.0f) / 100.0f);
    o->setProperty ("rate", std::round (crateCore.playRate() * 1000.0) / 1000.0);
    o->setProperty ("beatLevel", crateCore.beatLevel());
    const int vk = crateVocalKey.load();
    o->setProperty ("vocalKey", SolutionDSP::Crate::keyName (vk)); o->setProperty ("vocalKeyIndex", vk);
    o->setProperty ("vocalCents", std::round (crateVocalCents.load()));
    o->setProperty ("preview", cratePreview.load());
    o->setProperty ("songBars", (int) crateSong.size()); o->setProperty ("vocalHook", crateVocalHook); o->setProperty ("vocalSwing", std::round (crateVocalSwing * 1000.0) / 1000.0);
    o->setProperty ("arranged", crateMapLen[(size_t) crateMapActive.load()] > 0);
    o->setProperty ("autoAlign", crateAutoAlignOn());
    o->setProperty ("alignConf", std::round (crateVocalPhase.confidence * 100.0) / 100.0);
    o->setProperty ("alignMs", std::round (crateVocalPhase.beats * 60000.0 / juce::jmax (1.0, crateHostBpm.load())));
    o->setProperty ("driftMs", std::round (crateDriftMs));
    o->setProperty ("songSource", crateSongSource);
    if (crateTake != nullptr)
    {
        o->setProperty ("takeName", crateTake->name); o->setProperty ("takeOn", crateTakeOn.load()); o->setProperty ("takePath", crateTake->path);
        o->setProperty ("takeBar", std::round ((crateTakePpq.load() / juce::jmax (1.0, crateHostBar.load()) + 1.0) * 10.0) / 10.0);
        o->setProperty ("takeSec", std::round (crateTake->audio.getNumSamples() / crateTake->sampleRate * 1000.0) / 1000.0);
        o->setProperty ("takePpq", crateTakePpq.load());
    }
    o->setProperty ("dropPending", crateDropPending); o->setProperty ("dropName", crateDropName);
    o->setProperty ("liveSec", crateDropPending ? (double) crateDropLive.size() / juce::jmax (1.0, crateCore.vocalFs()) : 0.0);
    if (auto* b = crateCore.playingBeat()) { o->setProperty ("beatHook", b->a.hookBar); o->setProperty ("beatSwing", std::round (b->a.swing * 1000.0) / 1000.0); o->setProperty ("beatBars", b->a.bars); }
    {
        juce::Array<juce::var> sl; for (auto& t : juce::StringArray::fromTokens (getUiProperty ("crateShortList"), "\n", "")) if (t.isNotEmpty()) sl.add (t);
        o->setProperty ("short", sl);
        const auto take = SolutionDSP::Crate::Take::fromString (apvts.state.getProperty ("crateTake").toString());
        o->setProperty ("capArmed", crateCapArmed.load()); o->setProperty ("capturing", crateCapStarted.load());
        o->setProperty ("capSec", preparedSampleRate > 0 ? (double) crateCapSamples.load() / preparedSampleRate : 0.0);
        o->setProperty ("take", take.valid() ? take.file.getFileNameWithoutExtension() : juce::String());
        o->setProperty ("verDone", crateVerDone.load()); o->setProperty ("verTotal", crateVerTotal.load()); o->setProperty ("verProgress", crateVerProgress.load());
        o->setProperty ("verFolder", crateLastVersions.getFullPathName());
        o->setProperty ("dig", apvts.state.getProperty ("crateDig").toString());
    }
    o->setProperty ("dj", crateDjStatus());
    {   // session tools (4 Dec 2026, part 2)
        auto* ss = new juce::DynamicObject();
        ss->setProperty ("automix", crateAutomixState()); ss->setProperty ("hum", crateHumState()); ss->setProperty ("rescue", crateRescueState());
        ss->setProperty ("battle", crateBattleState()); ss->setProperty ("cue", crateCueState());
        auto* mi = new juce::DynamicObject(); mi->setProperty ("on", crateMidiOn.load()); mi->setProperty ("name", crateMidiMap.name); mi->setProperty ("learning", crateMidiLearnFor);
        const int last = crateMidiLastMsg.load(); mi->setProperty ("last", last < 0 ? juce::String() : juce::String ((last >> 16) & 1 ? "note " : "CC ") + juce::String (last & 0xff) + " ch " + juce::String ((last >> 8) & 0xff));
        ss->setProperty ("midi", juce::var (mi));
        o->setProperty ("sess", juce::var (ss));
    }
    if (crateBattle.active())
    {   // blind battle: nothing on screen may give the beat away
        const auto L = crateBattleLetter >= 0 ? SolutionDSP::Crate::Battle::letter (crateBattleLetter) : juce::String ("?");
        o->setProperty ("name", "Beat " + L); o->setProperty ("path", "battle:" + L);
        for (auto* k : { "bpm", "key", "camelot", "cents", "len", "loading", "beatHook", "beatSwing", "beatBars" }) o->removeProperty (k);
    }
    o->setProperty ("ppq", crateHostPpq.load()); o->setProperty ("bpmHost", crateHostBpm.load()); o->setProperty ("beatsPerBar", crateHostBar.load()); o->setProperty ("running", crateRunning.load());
    o->setProperty ("error", crateError);
    {   // live tools
        const double bpb = juce::jmax (1.0, crateHostBar.load());
        o->setProperty ("loopMode", crateLoopMode.load());
        o->setProperty ("loopStartBar", std::round (crateLoopStart.load() / bpb * 100.0) / 100.0 + 1.0);
        o->setProperty ("loopBars", std::round (crateLoopLen.load() / bpb * 100.0) / 100.0);
        o->setProperty ("loopTakes", crateLoopTakes.load()); o->setProperty ("loopCounting", crateLoopCounting.load());
        o->setProperty ("loopSpeed", crateLoopSpeed.load()); o->setProperty ("loopCountIn", std::round (crateLoopCountIn.load() / bpb));
        o->setProperty ("loopEvery", crateLoopEvery.load());
        o->setProperty ("hostPlaying", crateRunningHost());
        o->setProperty ("sentPath", crateSentFile.getFullPathName()); o->setProperty ("sentName", crateSentFile.getFileName());
        o->setProperty ("sendBusy", crateSendBusy.load()); o->setProperty ("sendProgress", std::round (crateSendProgress.load() * 100.0f));
        o->setProperty ("phone", cratePhoneState());
        o->setProperty ("flipBusy", crateFlipBusy.load());
        o->setProperty ("tagMute", crateTagMuteFlag.load()); o->setProperty ("tagNote", crateTagNote);
        int tagN = 0; juce::Array<juce::var> tagR;
        if (crateNow != nullptr) if (auto* tm = crateNow->tagMute.load()) for (auto& [a, b] : tm->r) { ++tagN; tagR.add (std::round ((double) a / crateNow->sampleRate * 100.0) / 100.0); tagR.add (std::round ((double) b / crateNow->sampleRate * 100.0) / 100.0); }
        o->setProperty ("tagRegions", tagN); o->setProperty ("tagSpans", tagR);
        o->setProperty ("swapBusy", crateSwapBusy.load()); o->setProperty ("swapProgress", std::round (crateSwapProgress.load() * 100.0f)); o->setProperty ("swapNote", crateSwapNote);
    }
    o->setProperty ("stemsReady", crateNow != nullptr && crateNow->stems.load() != nullptr);
    o->setProperty ("stemsBusy", crateStemBusy.load()); o->setProperty ("stemsProgress", std::round (crateStemProgress.load() * 100.0f));
    o->setProperty ("stemsUsed", crateNow != nullptr && crateNow->stems.load() != nullptr ? crateNow->stemsUsed : -1);
    o->setProperty ("stemsNote", crateStemNote);
    o->setProperty ("aiStems", crateAiHelper.load());
    o->setProperty ("aiSetup", crateAiSetupThere.load());
    o->setProperty ("stemsMono", crateNow != nullptr && crateNow->audio.getNumChannels() < 2);
    if (crateVocLib != nullptr) { o->setProperty ("vScanning", crateVocLib->isScanning()); o->setProperty ("vScanDone", crateVocLib->scanDone()); o->setProperty ("vScanTotal", crateVocLib->scanTotal()); o->setProperty ("vScanPaused", crateVocLib->isPaused()); }
    if (crateLib != nullptr) { o->setProperty ("scanning", crateLib->isScanning()); o->setProperty ("scanDone", crateLib->scanDone()); o->setProperty ("scanTotal", crateLib->scanTotal()); o->setProperty ("scanPaused", crateLib->isPaused()); }
    return juce::var (o);
}

// ---- The Crate: learning the song from the vocal as the DAW plays it
void SolutionAudioProcessor::crateLearnChunk (int bar)
{
    if (crateLearnBuf.size() < 1024 || bar < 0) { crateLearnBuf.clear(); return; }
    const int order = 11, K = 1 << order;
    juce::dsp::FFT fft (order);
    std::vector<float> buf (2 * K, 0.0f);
    const size_t n = std::min ((size_t) K, crateLearnBuf.size());
    for (size_t i = 0; i < n; ++i) buf[i] = crateLearnBuf[i] * (0.5f - 0.5f * std::cos (juce::MathConstants<float>::twoPi * (float) i / (float) n));
    fft.performFrequencyOnlyForwardTransform (buf.data(), true);
    auto& sb = crateSong[bar];
    const double fs = crateCore.vocalFs(), cents = crateVocalCents.load();
    for (int k = 2; k < K / 2; ++k)
    {
        const double f = k * fs / K; if (f < 80 || f > 2000) continue;
        const int pc = (((int) std::lround (12.0 * std::log2 (f / 440.0) - cents / 100.0) + 9) % 12 + 12) % 12;
        sb.chroma[(size_t) pc] += buf[(size_t) k] * buf[(size_t) k];
    }
    crateLearnBuf.clear();
}

void SolutionAudioProcessor::crateLearn()
{
    std::vector<float> x; std::vector<double> q;
    crateLearnIdx = crateCore.readVocalSince (crateLearnIdx, x, q);
    if (x.empty()) return;
    bool any = false; for (double v : q) if (v >= 0) { any = true; break; }
    if (any && crateSongSource.isEmpty()) crateSongSource = "live";
    crateLearnSamples (x, q);
}

// x: mono vocal at the vocal-tap rate; q: the song position (ppq) of each sample (-1 = DAW stopped)
void SolutionAudioProcessor::crateLearnSamples (const std::vector<float>& x, const std::vector<double>& q)
{
    const double bpb = juce::jmax (1.0, crateHostBar.load());
    const int frameLen = juce::jmax (8, (int) (0.005 * crateCore.vocalFs()));
    bool changed = false;
    for (size_t i = 0; i < x.size(); ++i)
    {
        if (q[i] < 0) { crateLearnChunk (crateLearnBar); crateLearnBar = -1; continue; }
        const int bar = (int) std::floor (q[i] / bpb);
        if (bar != crateLearnBar) { crateLearnChunk (crateLearnBar); crateLearnBar = bar; }
        crateLearnBuf.push_back (x[i]);
        if ((int) crateLearnBuf.size() >= 2048) crateLearnChunk (bar);
        auto& sb = crateSong[bar]; sb.energy += x[i] * x[i]; sb.samples++; changed = true;
        // onsets (for the singer's swing and the auto-align grid): energy jumps of more than 6 dB in 5 ms frames
        crateLearnFrameE += x[i] * x[i];
        if (++crateLearnFrame >= frameLen)
        {
            const float e = (float) (crateLearnFrameE / frameLen);
            if (e > 4.0f * crateLearnPrevE && e > 1e-5f) { const double beat = q[i]; crateOnsetFrac.push_back (beat - std::floor (beat)); if (crateOnsetFrac.size() > 4000) crateOnsetFrac.erase (crateOnsetFrac.begin(), crateOnsetFrac.begin() + 1000); }
            crateLearnPrevE = e; crateLearnFrame = 0; crateLearnFrameE = 0;
        }
    }
    if (changed) crateLearnStructure();
}

void SolutionAudioProcessor::crateLearnStructure()
{
    if (crateSong.size() < 8) return;
    // structure: chroma + energy per bar, from the first to the last bar heard
    const int first = crateSong.begin()->first, last = crateSong.rbegin()->first;
    if (last - first > SolutionDSP::Crate::CrateCore::maxBars) return;
    std::vector<std::array<float, 12>> ch ((size_t) (last - first + 1)); std::vector<float> en (ch.size(), 0.0f);
    for (auto& [b, sb] : crateSong) { ch[(size_t) (b - first)] = sb.chroma; en[(size_t) (b - first)] = sb.samples > 0 ? (float) std::sqrt (sb.energy / sb.samples) : 0.0f; }
    std::vector<std::uint8_t> ph;
    const int h = SolutionDSP::Crate::Structure::findHook (ch, en, ph);
    crateVocalHook = h >= 0 ? h + first : -1;
    crateVocalPhrases = ph;
    {   // swing, measured against where the on-beat syllables land
        std::vector<double> fr = crateOnsetFrac, on;
        for (double g : fr) { const double w = g > 0.5 ? g - 1.0 : g; if (std::abs (w) < 0.15) on.push_back (w); }
        if (on.size() >= 8) { std::nth_element (on.begin(), on.begin() + (ptrdiff_t) on.size() / 2, on.end()); const double d = on[on.size() / 2]; for (auto& g : fr) { g -= d; g -= std::floor (g); } }
        crateVocalSwing = SolutionDSP::Crate::Structure::swingFrom (fr);
        crateVocalSwingA.store (crateVocalSwing);
    }
}

// ---- The Crate: every beat keeps its own nudge (saved in the session)
void SolutionAudioProcessor::crateRememberOffsets()
{
    if (crateOffsetsPath.isEmpty()) return;
    const double b = pv ("crate_offset_beats"), ms = pv ("crate_offset_ms");
    auto all = juce::JSON::parse (apvts.state.getProperty ("crateOffsets").toString());
    if (! all.isObject()) all = juce::var (new juce::DynamicObject());
    const auto cur = all.getProperty (crateOffsetsPath, {});
    const bool same = cur.isArray() && cur.size() == 2 && std::abs ((double) cur[0] - b) < 1e-6 && std::abs ((double) cur[1] - ms) < 1e-4;
    if (same) return;
    if (! cur.isArray() && std::abs (b) < 1e-9 && std::abs (ms) < 1e-6) return;    // nothing to remember yet
    juce::Array<juce::var> v { b, ms };
    all.getDynamicObject()->setProperty (crateOffsetsPath, v);
    apvts.state.setProperty ("crateOffsets", juce::JSON::toString (all, true), nullptr);
    crateAlignApplied = true;      // a nudge by hand (or auto-align) wins over auto-align from now on
}

bool SolutionAudioProcessor::crateRecallOffsets (const juce::String& path)
{
    const auto v = juce::JSON::parse (apvts.state.getProperty ("crateOffsets").toString()).getProperty (path, {});
    if (! v.isArray() || v.size() != 2) return false;
    crateSetOffsets ((double) v[0], (double) v[1]);
    return true;
}

void SolutionAudioProcessor::crateSetOffsets (double beats, double ms)
{
    auto set = [this] (const char* id, double val)
    {
        if (auto* prm = apvts.getParameter (id)) { prm->beginChangeGesture(); prm->setValueNotifyingHost (prm->convertTo0to1 ((float) val)); prm->endChangeGesture(); }
    };
    set ("crate_offset_beats", juce::jlimit (-1024.0, 1024.0, beats));
    set ("crate_offset_ms", juce::jlimit (-250.0, 250.0, ms));
}

// ---- The Crate: auto-align (the beat's grid onto where your vocals really sit; its hook under your hook)
juce::String SolutionAudioProcessor::crateAutoAlignNow()
{
    const auto b = crateNow;
    if (b == nullptr) return "Play a beat first";
    crateVocalPhase = SolutionDSP::Crate::Align::vocalPhase (crateOnsetFrac);
    const double bpb = juce::jmax (1.0, crateHostBar.load());
    const double eff = b->a.bpm * SolutionDSP::Crate::CrateCore::tempoFold (b->a.bpm, crateHostBpm.load(), (int) pv ("crate_tempo"));
    double beats = pv ("crate_offset_beats"), ms = pv ("crate_offset_ms");
    juce::StringArray did;
    if (crateVocalHook >= 0 && b->a.hookBar >= 0) { beats = (crateVocalHook - b->a.hookBar) * bpb; did.add ("hook on your hook"); }
    const bool grid = crateVocalPhase.confidence > 0.35 && eff > 0;
    if (grid)
    {
        ms = SolutionDSP::Crate::Align::nudgeMsForPhase (crateVocalPhase.beats, eff);
        did.add ("grid on your vocals (" + juce::String (crateVocalPhase.beats * 60000.0 / juce::jmax (1.0, crateHostBpm.load()), 0) + " ms)");
    }
    if (did.isEmpty()) return "Play a bit more of your song (or drop your vocal file on the Crate) so The Crate can hear where you sit";
    crateSetOffsets (beats, ms);
    crateAlignApplied = grid; crateAlignAppliedMs = ms; crateDriftMs = 0.0;
    crateRememberOffsets();
    return "OK:Auto-aligned: " + did.joinIntoString (" · ");
}

// ---- The Crate: learn the song from a vocal file instead of playing it through
juce::String SolutionAudioProcessor::crateLoadVocalFile (const juce::File& f, const juce::String& placeAt, int play)
{
    juce::AudioFormatManager fm; fm.registerBasicFormats();
    std::unique_ptr<juce::AudioFormatReader> r (fm.createReaderFor (f));
    if (r == nullptr) return "Can't read " + f.getFileName();
    if (r->lengthInSamples > (juce::int64) (r->sampleRate * 60 * 20)) return "That file is over 20 minutes - load just the vocal";
    auto tk = std::make_shared<VocalTake>();
    tk->audio.setSize ((int) juce::jmin (2u, r->numChannels), (int) r->lengthInSamples);
    r->read (&tk->audio, 0, tk->audio.getNumSamples(), 0, true, tk->audio.getNumChannels() > 1);
    tk->sampleRate = r->sampleRate; tk->name = f.getFileNameWithoutExtension(); tk->path = f.getFullPathName();
    std::vector<float> mono ((size_t) tk->audio.getNumSamples());
    for (int i = 0; i < tk->audio.getNumSamples(); ++i) { float m = 0; for (int c = 0; c < tk->audio.getNumChannels(); ++c) m += tk->audio.getSample (c, i); mono[(size_t) i] = m / (float) tk->audio.getNumChannels(); }
    {   // a picture of the take for sliding it on the Crate screen: 600 peaks
        const int np = 600, n = (int) mono.size(); tk->peaks.assign ((size_t) np, 0.0f);
        for (int i = 0; i < n; ++i) { auto& pk = tk->peaks[(size_t) juce::jmin (np - 1, (int) ((juce::int64) i * np / juce::jmax (1, n)))]; pk = juce::jmax (pk, std::abs (mono[(size_t) i])); }
    }
    const double bwf = SolutionDSP::Crate::Align::bwfSeconds (r->metadataValues, r->sampleRate);
    // play it? auto: yes, unless your vocal is already playing in this track (then it only teaches The Crate the song)
    const bool on = play > 0 || (play < 0 && crateSongSource != "live");
    const double bpm = crateHostBpm.load() > 1.0 ? crateHostBpm.load() : 120.0;
    double startPpq = 0.0;                                         // bar 1, unless the file says where it was bounced from
    if (placeAt.startsWith ("ppq:")) startPpq = placeAt.fromFirstOccurrenceOf ("ppq:", false, false).getDoubleValue();
    else if (placeAt == "playhead") startPpq = crateHostPpq.load();
    else if (bwf >= 0.0) startPpq = bwf * bpm / 60.0;
    crateTake = tk; crateTakeKeep.push_back (tk); if (crateTakeKeep.size() > 3) crateTakeKeep.erase (crateTakeKeep.begin());
    crateTakePpq.store (startPpq); crateTakePlay.store (tk.get(), std::memory_order_release); crateTakeOn.store (on);
    crateTakeSave();
    // a vocal that plays: learn it at the same place. Learn-only: as asked (time stamp / playhead / match it live).
    auto res = crateLoadVocalData (std::move (mono), r->sampleRate, bwf, tk->name, on ? "ppq:" + juce::String (startPpq, 6) : placeAt);
    if (on && res.startsWith ("OK:"))
        res = "OK:" + tk->name + " loaded - it plays from bar " + juce::String (startPpq / juce::jmax (1.0, crateHostBar.load()) + 1.0, 1) + (bwf >= 0 ? " (its time stamp)" : "") + ". ⇤ moves it to the playhead.";
    return res;
}

void SolutionAudioProcessor::crateTakeSave()
{
    apvts.state.setProperty ("crateVocalFile", crateTake != nullptr ? crateTake->path : juce::String(), nullptr);
    apvts.state.setProperty ("crateVocalPpq", crateTakePpq.load(), nullptr);
    apvts.state.setProperty ("crateVocalOn", crateTakeOn.load(), nullptr);
}

void SolutionAudioProcessor::crateTakeToPlayhead()
{
    if (crateTake == nullptr) return;
    crateTakePpq.store (crateHostPpq.load());
    crateTakeSave();
}

void SolutionAudioProcessor::crateTakeSetPpq (double ppq)
{
    if (crateTake == nullptr) return;
    const double lenQ = crateTake->audio.getNumSamples() / crateTake->sampleRate * juce::jmax (1.0, crateHostBpm.load()) / 60.0;
    crateTakePpq.store (juce::jlimit (-lenQ, 100000.0, ppq));
    crateTakeSave();
}

juce::var SolutionAudioProcessor::crateTakePeaks() const
{
    auto* o = new juce::DynamicObject();
    juce::Array<juce::var> pk;
    if (crateTake != nullptr) { for (auto v : crateTake->peaks) pk.add (std::round (v * 1000.0f) / 1000.0f); o->setProperty ("path", crateTake->path); }
    o->setProperty ("peaks", pk);
    return juce::var (o);
}

void SolutionAudioProcessor::crateTakeUnload()
{
    crateTakeOn.store (false); crateTakePlay.store (nullptr, std::memory_order_release);
    crateTake = nullptr;          // stays alive in crateTakeKeep until the audio thread can't be reading it
    crateTakeSave();
}

juce::String SolutionAudioProcessor::crateLoadVocalData (std::vector<float>&& mono, double fs, double bwfSec, const juce::String& name, const juce::String& placeAt)
{
    if (mono.size() < (size_t) (fs * 4)) return "That vocal is too short (needs a few seconds at least)";
    // to the vocal tap's rate (simple box filter + linear interpolation is plenty for envelopes and chroma up to 2 kHz)
    const double to = crateCore.vocalFs();
    const int box = juce::jmax (1, (int) std::floor (fs / to));
    std::vector<float> sm (mono.size());
    { double acc = 0; for (size_t i = 0; i < mono.size(); ++i) { acc += mono[i]; if (i >= (size_t) box) acc -= mono[i - (size_t) box]; sm[i] = (float) (acc / box); } }
    const size_t n = (size_t) std::floor ((double) mono.size() * to / fs);
    crateDropMono.assign (n, 0.0f);
    for (size_t i = 0; i < n; ++i)
    {
        const double p = i * fs / to; const size_t k = (size_t) p; const double fr = p - (double) k;
        crateDropMono[i] = k + 1 < sm.size() ? (float) (sm[k] * (1 - fr) + sm[k + 1] * fr) : sm[juce::jmin (k, sm.size() - 1)];
    }
    crateDropFs = to; crateDropName = name;
    crateDropEnv = SolutionDSP::Crate::Align::envelope (crateDropMono.data(), crateDropMono.size(), to);
    const double bpm = crateHostBpm.load() > 1.0 ? crateHostBpm.load() : 120.0;
    if (placeAt.startsWith ("ppq:")) { crateDropPlace (placeAt.fromFirstOccurrenceOf ("ppq:", false, false).getDoubleValue()); return "OK:Learned " + name; }
    if (placeAt == "playhead") { crateDropPlace (crateHostPpq.load()); return "OK:Learned " + name + " from the playhead"; }
    if (placeAt != "match" && bwfSec >= 0.0) { crateDropPlace (bwfSec * bpm / 60.0); return "OK:Learned " + name + " at its time stamp (" + juce::String (bwfSec, 2) + " s)"; }
    crateDropPending = true; crateDropLive.clear(); crateDropLivePpq0 = -1.0; crateDropLiveLastPpq = -1.0;
    crateDropIdx = crateCore.vocalWriteIndex();       // only what plays from now on
    return "OK:Got " + name + " - press play anywhere in your song: The Crate finds where it sits in a few seconds";
}

void SolutionAudioProcessor::crateDropPlace (double startPpq)
{
    if (crateDropMono.empty()) return;
    crateForgetSong();
    const double bpm = crateHostBpm.load() > 1.0 ? crateHostBpm.load() : 120.0;
    std::vector<double> q (crateDropMono.size());
    for (size_t i = 0; i < q.size(); ++i) q[i] = startPpq + (double) i / crateDropFs * bpm / 60.0;
    for (auto& v : q) if (v < 0) v = 0;      // a vocal that starts before the session does: clamp, it's a pickup
    crateLearnBar = -1; crateLearnBuf.clear(); crateLearnPrevE = 0; crateLearnFrame = 0; crateLearnFrameE = 0;
    crateLearnSamples (crateDropMono, q);
    crateLearnChunk (crateLearnBar); crateLearnBar = -1;
    crateLearnStructure();
    crateSongSource = "file: " + crateDropName;
    crateDropPending = false; crateDropMono.clear(); crateDropMono.shrink_to_fit(); crateDropLive.clear();
    if (crateAutoAlignOn()) { crateAlignApplied = false; crateAutoAlignNow(); }
}

// While a dropped vocal waits for a place: collect the live vocal as the DAW plays, then find it in the file.
void SolutionAudioProcessor::crateDropMatchTick()
{
    if (! crateDropPending) return;
    std::vector<float> x; std::vector<double> q;
    crateDropIdx = crateCore.readVocalSince (crateDropIdx, x, q);
    const double fs = crateCore.vocalFs(), bpm = crateHostBpm.load() > 1.0 ? crateHostBpm.load() : 120.0;
    for (size_t i = 0; i < x.size(); ++i)
    {
        const double expect = crateDropLiveLastPpq + 1.0 / fs * bpm / 60.0;
        if (q[i] < 0 || (crateDropLiveLastPpq >= 0 && std::abs (q[i] - expect) > 0.05)) { crateDropLive.clear(); crateDropLivePpq0 = -1.0; }   // stopped / jumped: start over
        if (q[i] < 0) { crateDropLiveLastPpq = -1.0; continue; }
        if (crateDropLive.empty()) crateDropLivePpq0 = q[i];
        crateDropLive.push_back (x[i]); crateDropLiveLastPpq = q[i];
    }
    if (crateDropLive.size() < (size_t) (fs * 8) || crateDropFs <= 0) return;
    const auto live = SolutionDSP::Crate::Align::envelope (crateDropLive.data(), crateDropLive.size(), fs);
    const auto lag = SolutionDSP::Crate::Align::bestLag (crateDropEnv, live);
    if (lag.frames >= 0 && lag.score > 0.05)
    {
        const double hop = std::round (crateDropFs * 0.01) / crateDropFs;            // seconds per envelope frame
        crateDropPlace (crateDropLivePpq0 - lag.frames * hop * bpm / 60.0);
        return;
    }
    if (crateDropLive.size() > (size_t) (fs * 30))       // nothing clear yet: keep the last 15 s and keep listening
    {
        const size_t drop = crateDropLive.size() - (size_t) (fs * 15);
        crateDropLive.erase (crateDropLive.begin(), crateDropLive.begin() + (ptrdiff_t) drop);
        crateDropLivePpq0 += drop / fs * bpm / 60.0;
    }
}

void SolutionAudioProcessor::crateForgetSong()
{
    crateSong.clear(); crateOnsetFrac.clear(); crateLearnBuf.clear(); crateLearnBar = -1;
    crateVocalHook = -1; crateVocalSwing = 0.0; crateVocalSwingA.store (0.0); crateVocalPhrases.clear();
    crateLearnPrevE = 0; crateLearnFrame = 0; crateLearnFrameE = 0;
    crateSongSource = {}; crateVocalPhase = {}; crateDriftMs = 0.0;
}

juce::String SolutionAudioProcessor::crateAlignHook()
{
    auto* b = crateCore.playingBeat();
    if (b == nullptr) return "Play a beat first";
    if (crateVocalHook < 0) return "Play your song through once so The Crate can hear where your hook is";
    if (b->a.hookBar < 0) return "Couldn't find a repeating hook in this beat";
    const double bpb = juce::jmax (1.0, crateHostBar.load());
    const float off = (float) ((crateVocalHook - b->a.hookBar) * bpb);
    if (auto* prm = apvts.getParameter ("crate_offset_beats")) { prm->beginChangeGesture(); prm->setValueNotifyingHost (prm->convertTo0to1 (off)); prm->endChangeGesture(); }
    return {};
}

bool SolutionAudioProcessor::crateSetMap (const std::vector<int>& map)
{
    const int active = crateMapActive.load();
    if (crateMapSeen.load() != active && preparedSampleRate > 0 && crateRunning.load()) return false;   // audio is still reading the other one
    const int next = 1 - active;
    const int n = (int) std::min (map.size(), (size_t) SolutionDSP::Crate::CrateCore::maxBars);
    for (int i = 0; i < n; ++i) crateMaps[(size_t) next][(size_t) i] = (std::int16_t) juce::jlimit (-1, 32767, map[(size_t) i]);
    crateMapLen[(size_t) next] = n;
    crateMapActive.store (next, std::memory_order_release);
    juce::StringArray sa; for (int i = 0; i < n; ++i) sa.add (juce::String (map[(size_t) i]));
    apvts.state.setProperty ("crateMap", sa.joinIntoString (","), nullptr);
    return true;
}

void SolutionAudioProcessor::crateClearArrange() { crateSetMap ({}); }

juce::String SolutionAudioProcessor::crateArrange()
{
    auto* b = crateCore.playingBeat();
    if (b == nullptr) return "Play a beat first";
    if (crateSong.size() < 16 || crateVocalPhrases.empty()) return "Play your song through once so The Crate can learn its verses and hooks";
    std::vector<int> hooks, verses;
    for (int ph = 0; ph < (int) b->a.phraseHook.size(); ++ph) (b->a.phraseHook[(size_t) ph] ? hooks : verses).push_back (ph);
    if (hooks.empty()) return "Couldn't find a repeating hook in this beat";
    if (verses.size() > 1) verses.erase (verses.begin());                     // phrase 0 is the beat's intro
    if (verses.empty()) verses = hooks;
    // the song's bars from bar 0 (offset reset): before the vocals start = the beat's intro, then verse/hook phrases
    const int first = crateSong.begin()->first, last = crateSong.rbegin()->first;
    std::vector<int> map ((size_t) juce::jmin (SolutionDSP::Crate::CrateCore::maxBars, last + 9), -1);
    size_t hi = 0, vi = 0;
    for (int bar = 0; bar < (int) map.size(); ++bar)
    {
        if (bar < first) { map[(size_t) bar] = bar % 4 + (bar / 4 % juce::jmax (1, hooks.front())) * 4; continue; }   // intro
        const int ph = (bar - first) / 4, within = (bar - first) % 4;
        const bool isHook = ph < (int) crateVocalPhrases.size() && crateVocalPhrases[(size_t) ph] != 0;
        if (within == 0) { if (isHook) ++hi; else ++vi; }
        const int beatPhrase = isHook ? hooks[(hi - 1) % hooks.size()] : verses[(vi > 0 ? vi - 1 : 0) % verses.size()];
        map[(size_t) bar] = beatPhrase * 4 + within;
    }
    if (auto* prm = apvts.getParameter ("crate_offset_beats")) { prm->beginChangeGesture(); prm->setValueNotifyingHost (prm->convertTo0to1 (0.0f)); prm->endChangeGesture(); }
    if (! crateSetMap (map)) return "Busy - try again";
    return {};
}

// ---- The Crate: capture, versions pack, dig history, phone commands
void SolutionAudioProcessor::crateArmCapture (bool on)
{
    if (! on)
    {
        crateCapArmed.store (false);
        if (crateCapStarted.load()) crateFinishCapture();
        else { const juce::SpinLock::ScopedLockType sl (crateWriterLock); crateWriter.reset(); crateCapFile.deleteFile(); }
        return;
    }
    if (preparedSampleRate <= 0) return;
    auto dir = SolutionVendor::userFolder ("Crate").getChildFile ("Takes");
    dir.createDirectory();
    crateCapFile = dir.getChildFile ("Take " + juce::Time::getCurrentTime().formatted ("%Y-%m-%d %H-%M-%S") + ".wav");
    std::unique_ptr<juce::OutputStream> os (crateCapFile.createOutputStream());
    if (os == nullptr) { crateError = "Couldn't create " + crateCapFile.getFullPathName(); return; }
    juce::WavAudioFormat wav;
    std::unique_ptr<juce::AudioFormatWriter> w (wav.createWriterFor (os.get(), preparedSampleRate, 2, 24, {}, 0));
    if (w == nullptr) { crateError = "Couldn't create the take file"; return; }
    os.release();
    if (! crateWriterThread.isThreadRunning()) crateWriterThread.startThread();
    {
        const juce::SpinLock::ScopedLockType sl (crateWriterLock);
        crateWriter = std::make_unique<juce::AudioFormatWriter::ThreadedWriter> (w.release(), crateWriterThread, 1 << 17);
    }
    crateCapSamples.store (0); crateCapStarted.store (false); crateCapArmed.store (true);
}

void SolutionAudioProcessor::crateFinishCapture()
{
    crateCapArmed.store (false);
    { const juce::SpinLock::ScopedLockType sl (crateWriterLock); crateWriter.reset(); }     // flushes and closes the file
    if (crateCapStarted.exchange (false) && crateCapSamples.load() > preparedSampleRate * 2)
    {
        SolutionDSP::Crate::Take t; t.file = crateCapFile; t.startPpq = crateCapStartPpq.load(); t.bpm = crateCapBpm.load(); t.beatsPerBar = crateCapBar.load();
        // a new take replaces the last one
        const auto old = SolutionDSP::Crate::Take::fromString (apvts.state.getProperty ("crateTake").toString());
        if (old.file.existsAsFile() && old.file != t.file) old.file.deleteFile();
        apvts.state.setProperty ("crateTake", t.toString(), nullptr);
    }
    else crateCapFile.deleteFile();
}

juce::String SolutionAudioProcessor::crateVersionsPack (const juce::StringArray& paths, const juce::String& songName)
{
    if (crateLib == nullptr) return "The Crate isn't ready yet";
    const auto take = SolutionDSP::Crate::Take::fromString (apvts.state.getProperty ("crateTake").toString());
    if (! take.valid()) return "Capture your song first: ● CAPTURE, then play it through once";
    if (paths.isEmpty()) return "Keep some beats first (K) - the pack renders your shortlist";
    if (crateVerTotal.load() > 0 && crateVerDone.load() < crateVerTotal.load()) return "A versions pack is already rendering";
    // the sound as you have it set now
    const auto cp = crateOfflineParams();
    const bool splitEach = cp.stemsOn && ! SolutionDSP::Crate::StemSeparator::neutral (cp.stemGain);   // the pack sounds like what you hear
    const bool moveVocals = cp.keyMode == SolutionDSP::Crate::CrateCore::keyMoveVocals;
    auto name = songName.trim().isNotEmpty() ? songName.trim() : take.file.getFileNameWithoutExtension();
    name = juce::File::createLegalFileName (name);
    auto folder = juce::File::getSpecialLocation (juce::File::userDocumentsDirectory).getChildFile (SolutionVendor::name).getChildFile ("Crate Versions").getChildFile (name);
    folder = folder.getNonexistentSibling (false);
    crateLastVersions = folder;
    crateVerDone.store (0); crateVerTotal.store (paths.size()); crateVerProgress.store (0.0f); crateVerCancel.store (false);
    std::weak_ptr<bool> alive = crateAlive;
    auto* lib = crateLib.get();
    const int stemMode = crateStemModeWanted();
    lib->runJob ([this, alive, lib, paths, take, cp, moveVocals, folder, name, splitEach, stemMode]
    {
        juce::StringArray sheet;
        sheet.add ("THE CRATE - VERSIONS PACK: " + name);
        sheet.add ("Take: " + take.file.getFileName() + "  ·  session " + juce::String (take.bpm, 1) + " BPM");
        sheet.add (juce::String());
        int i = 0;
        for (auto& p : paths)
        {
            if (alive.expired() || crateVerCancel.load()) break;
            ++i; juce::String err; auto beat = lib->decode (juce::File (p), err);
            if (beat == nullptr) { sheet.add (juce::String (i) + ". " + juce::File (p).getFileName() + " - " + err); crateVerDone.fetch_add (1); continue; }
            if (splitEach)
            {
                int used = 0; juce::String note;
                if (auto ss = SolutionDSP::Crate::AIStems::make (beat->path, beat->audio, beat->sampleRate, stemMode, nullptr, [this] { return crateVerCancel.load(); }, used, note))
                { beat->stemsKeep = ss; beat->stems.store (ss.get(), std::memory_order_release); }
                if (note.isNotEmpty()) sheet.add ("   (stems: " + note + ")");
            }
            auto out = folder.getChildFile (juce::File::createLegalFileName (juce::String (i).paddedLeft ('0', 2) + " " + name + " - " + beat->name + ".wav"));
            const auto r = SolutionDSP::Crate::renderVersion (take, *beat, cp, moveVocals, out, &crateVerProgress, [this] { return crateVerCancel.load(); });
            SolutionDSP::Crate::Entry e; lib->find (p, e);
            const int shift = cp.keyMode == 1 ? SolutionDSP::Crate::keyShift (beat->a.key, cp.vocalKey) : cp.keyMode == 2 ? SolutionDSP::Crate::keyShift (cp.vocalKey, beat->a.key) : 0;
            sheet.add (juce::String (i) + ". " + beat->name + (r.isEmpty() ? juce::String() : "  [" + r + "]"));
            sheet.add ("   " + juce::String (beat->a.bpm, 1) + " BPM -> " + juce::String (take.bpm, 1) + " · key " + SolutionDSP::Crate::keyName (beat->a.key)
                       + " (" + SolutionDSP::Crate::camelot (beat->a.key) + ")" + (cp.keyMode ? " · " + juce::String (cp.keyMode == 1 ? "beat " : "vocals ") + (shift > 0 ? "+" : "") + juce::String (shift) + " st" : juce::String()));
            if (e.producer.isNotEmpty() || e.lease.isNotEmpty()) sheet.add ("   Producer: " + e.producer + "   Licence: " + e.lease);
            if (e.notes.isNotEmpty()) sheet.add ("   Notes: " + e.notes);
            sheet.add ("   File: " + out.getFileName());
            sheet.add (juce::String());
            crateVerDone.fetch_add (1);
        }
        folder.createDirectory();
        folder.getChildFile ("Contact sheet.txt").replaceWithText (sheet.joinIntoString ("\n"));
        crateVerDone.store (crateVerTotal.load());
    });
    return {};
}

void SolutionAudioProcessor::crateDigAdd (const juce::String& path, const juce::String& name)
{
    auto arr = juce::JSON::parse (apvts.state.getProperty ("crateDig").toString());
    juce::Array<juce::var> list; if (auto* a = arr.getArray()) list = *a;
    auto* o = new juce::DynamicObject();
    o->setProperty ("p", path); o->setProperty ("n", name); o->setProperty ("t", juce::Time::currentTimeMillis());
    list.add (juce::var (o));
    while (list.size() > 200) list.remove (0);
    apvts.state.setProperty ("crateDig", juce::JSON::toString (juce::var (list), true), nullptr);
}

void SolutionAudioProcessor::crateRemoteCommand (const juce::String& cmd, const juce::var& args)
{
    if (! isCrate()) return;
    juce::StringArray sl = juce::StringArray::fromTokens (getUiProperty ("crateShortList"), "\n", ""); sl.removeEmptyStrings();
    if (cmd == "keep" && crateNow != nullptr) { sl.addIfNotAlreadyThere (crateNow->path); setUiProperty ("crateShortList", sl.joinIntoString ("\n")); }
    else if (cmd == "next" || cmd == "skip") { if (crateNextUp.isNotEmpty() && (crateNow == nullptr || crateNextUp != crateNow->path)) cratePlay (crateNextUp, false); }
    else if (cmd == "stop") crateStop();
    else if (cmd == "stars" && crateNow != nullptr && crateLib != nullptr) crateLib->setStars (crateNow->path, (int) args.getProperty ("stars", 0));
    else if (cmd == "play") { const auto p = args.getProperty ("path", {}).toString(); if (p.isNotEmpty()) cratePlay (p, false); }
}

// ---- The Crate: DJ mode
void SolutionAudioProcessor::crateDjCommand (const juce::var& d)
{
    if (! isCrate()) return;
    if (crateLib == nullptr) crateLib = std::make_unique<SolutionDSP::Crate::Library>();
    const auto cmd = d.getProperty ("cmd", {}).toString();
    const int deck = juce::jlimit (0, 1, (int) d.getProperty ("deck", 0));
    auto& c = crateDj.ctl[(size_t) deck];
    if (cmd == "mode")
    {
        const bool on = (bool) d.getProperty ("on", false);
        if (on == crateDjOn.load()) return;
        if (on) { crateDjBeforePath = crateNow != nullptr ? crateNow->path : juce::String(); crateCore.requestBeat (nullptr, true); crateNow = nullptr; }
        crateDjOn.store (on);
        if (! on) { for (auto& k : crateDj.ctl) k.playing.store (false); if (crateDjBeforePath.isNotEmpty()) cratePlay (crateDjBeforePath, true); }
        return;
    }
    if (cmd == "load" || cmd == "pad")
    {
        const auto path = d.getProperty ("path", {}).toString(); const int slot = (int) d.getProperty ("slot", 0);
        std::weak_ptr<bool> alive = crateAlive;
        crateLib->loadAsync (juce::File (path), [this, alive, cmd, deck, slot] (SolutionDSP::Crate::BeatPtr b, juce::String err)
        {
            if (alive.expired()) return;
            if (b == nullptr) { crateError = err; return; }
            crateDjKeep.push_back (b);
            if (cmd == "load")
            {
                auto& k = crateDj.ctl[(size_t) deck];
                k.playing.store (false); k.beat.store (b.get()); k.loadSerial.fetch_add (1);
                crateDjDeck[(size_t) deck] = b; crateDigAdd (b->path, b->name); crateLib->notePlayed (b->path);
                crateDjHotFrom (deck);
            }
            else if (slot >= 0 && slot < SolutionDSP::Crate::DjEngine::numPads) { crateDj.pads[slot].store (b.get()); crateDjPad[(size_t) slot] = b; }
        });
        return;
    }
    if (cmd == "stems") { const auto err = crateDjStems (deck, d); if (err.isNotEmpty()) crateError = err; return; }
        if (cmd == "play") c.playing.store ((bool) d.getProperty ("on", ! c.playing.load()));
    else if (cmd == "seek") c.seekTo.store (juce::jmax (0.0, (double) d.getProperty ("sec", 0.0)));
    else if (cmd == "bend") c.bend.store (juce::jlimit (-1, 1, (int) d.getProperty ("dir", 0)));
    else if (cmd == "scratch") { c.scratchPos.store ((double) d.getProperty ("sec", c.pos.load())); c.scratching.store ((bool) d.getProperty ("on", false)); }
    else if (cmd == "loop") { c.loopBeats.store (juce::jlimit (0.0, 64.0, (double) d.getProperty ("beats", 0.0))); c.loopSerial.fetch_add (1); }
    else if (cmd == "keylock") c.keyLock.store ((bool) d.getProperty ("on", true));
    else if (cmd == "sync") { c.sync.store ((bool) d.getProperty ("on", ! c.sync.load())); if (c.sync.load() && crateDj.master.load() == deck) crateDj.master.store (1 - deck); }
    else if (cmd == "fx") c.fxOn.store ((bool) d.getProperty ("on", ! c.fxOn.load()));
    else if (cmd == "master") crateDj.master.store (juce::jlimit (-1, 1, (int) d.getProperty ("deck", -1)));
    else if (cmd == "fire") { const int p = (int) d.getProperty ("slot", 0); if (p >= 0 && p < SolutionDSP::Crate::DjEngine::numPads) crateDj.padFire[p].store (true); }
    else if (cmd == "quantize") crateDj.quantize.store ((bool) d.getProperty ("on", true));
    else if (cmd == "import")
    {
        const juce::File f (d.getProperty ("path", {}).toString());
        crateError = crateImport (f);
    }
    else if (cmd == "rec")
    {
        const bool on = (bool) d.getProperty ("on", false);
        if (! on) { const juce::SpinLock::ScopedLockType sl (crateDjWriterLock); crateDjWriter.reset(); return; }
        if (preparedSampleRate <= 0) return;
        auto dir = juce::File::getSpecialLocation (juce::File::userDocumentsDirectory).getChildFile (SolutionVendor::name).getChildFile ("Crate Mixes"); dir.createDirectory();
        crateDjRecFile = dir.getChildFile ("Mix " + juce::Time::getCurrentTime().formatted ("%Y-%m-%d %H-%M-%S") + ".wav");
        std::unique_ptr<juce::OutputStream> os (crateDjRecFile.createOutputStream()); if (os == nullptr) return;
        juce::WavAudioFormat wav; std::unique_ptr<juce::AudioFormatWriter> w (wav.createWriterFor (os.get(), preparedSampleRate, 2, 24, {}, 0)); if (w == nullptr) return; os.release();
        if (! crateWriterThread.isThreadRunning()) crateWriterThread.startThread();
        crateDjRecSamples.store (0);
        const juce::SpinLock::ScopedLockType sl (crateDjWriterLock);
        crateDjWriter = std::make_unique<juce::AudioFormatWriter::ThreadedWriter> (w.release(), crateWriterThread, 1 << 17);
    }
    else if (cmd == "openMixes") { if (crateDjRecFile.getParentDirectory().isDirectory()) crateDjRecFile.getParentDirectory().revealToUser(); }
}

juce::var SolutionAudioProcessor::crateDjStatus() const
{
    auto* o = new juce::DynamicObject();
    o->setProperty ("on", crateDjOn.load());
    juce::Array<juce::var> decks;
    for (int k = 0; k < 2; ++k)
    {
        auto& c = crateDj.ctl[(size_t) k]; auto* d = new juce::DynamicObject();
        if (auto& b = crateDjDeck[(size_t) k]) { d->setProperty ("path", b->path); d->setProperty ("name", b->name); d->setProperty ("bpm", b->a.bpm); d->setProperty ("k", b->a.key); d->setProperty ("len", b->a.lengthSec); d->setProperty ("db", b->a.downbeatSec); }
        d->setProperty ("pos", std::round (c.pos.load() * 1000.0) / 1000.0); d->setProperty ("tempo", std::round (c.tempo.load() * 100.0) / 100.0);
        d->setProperty ("level", c.level.load()); d->setProperty ("playing", c.playing.load()); d->setProperty ("looping", c.looping.load()); d->setProperty ("loopBeats", c.loopBeats.load());
        d->setProperty ("keylock", c.keyLock.load()); d->setProperty ("sync", c.sync.load()); d->setProperty ("fx", c.fxOn.load());
        {   // stems on the deck
            juce::Array<juce::var> sg; for (int s = 0; s < 4; ++s) sg.add (std::round (c.stemG[s].load() * 1000.0f) / 1000.0f);
            d->setProperty ("stemsOn", c.stemsOn.load()); d->setProperty ("stemG", sg); d->setProperty ("stemsBusy", crateDjStemBusy[(size_t) k].load());
            d->setProperty ("stemsReady", crateDjDeck[(size_t) k] != nullptr && crateDjDeck[(size_t) k]->stems.load() != nullptr);
        }
        decks.add (juce::var (d));
    }
    o->setProperty ("decks", decks);
    juce::Array<juce::var> pads; for (int p = 0; p < SolutionDSP::Crate::DjEngine::numPads; ++p) pads.add (crateDjPad[(size_t) p] != nullptr ? crateDjPad[(size_t) p]->name : juce::String());
    o->setProperty ("pads", pads); o->setProperty ("master", crateDj.master.load()); o->setProperty ("quantize", crateDj.quantize.load());
    o->setProperty ("rec", crateDjWriter != nullptr); o->setProperty ("recSec", preparedSampleRate > 0 ? (double) crateDjRecSamples.load() / preparedSampleRate : 0.0);
    o->setProperty ("out", crateDj.outLevel.load());
    return juce::var (o);
}

// ===================== The Crate: live tools (4 Dec 2026) =====================
// Song loops: hook check, A/B lock on a spot, practice mode (The Crate's own clock; the DAW's playhead can't be moved by a plug-in)
juce::String SolutionAudioProcessor::crateLoopSet (int mode, const juce::var& args)
{
    if (! isCrate()) return "This isn't The Crate";
    const double bpb = juce::jmax (1.0, crateHostBar.load());
    if (mode == crateLoopOff)
    {
        const int was = crateLoopMode.exchange (crateLoopOff);
        crateLoopLen.store (0.0); crateLoopCounting.store (false);
        return was == crateLoopPractice ? "OK:Practice over - " + juce::String (crateLoopTakes.load()) + " take" + (crateLoopTakes.load() == 1 ? "" : "s") : "OK:Loop off";
    }
    auto num = [&] (const char* k, double def) { return args.hasProperty (k) ? (double) args.getProperty (k, def) : def; };
    if (mode == crateLoopPractice && crateLoopMode.load() == crateLoopPractice && (bool) args.getProperty ("keep", false))
    {   // practice settings changed while it runs: no restart, the take count stays
        crateLoopSpeed.store (juce::jlimit (0.5, 1.0, num ("speed", crateLoopSpeed.load())));
        crateLoopCountIn.store (juce::jlimit (0, 2, (int) num ("countIn", crateLoopCountIn.load() / bpb)) * bpb);
        crateLoopEvery.store ((bool) args.getProperty ("every", crateLoopEvery.load()));
        return {};
    }
    const int curBar = juce::jmax (0, (int) std::floor (crateHostPpq.load() / bpb + 1e-6));
    int startBar = curBar, bars = 4, countIn = 0; double speed = 1.0; bool every = false;
    int hookStart = -1, hookBars = 0;
    const bool hookKnown = ! crateSong.empty() && SolutionDSP::Crate::hookRange (crateVocalHook, crateSong.begin()->first, crateVocalPhrases, hookStart, hookBars);
    juce::String msg;
    if (mode == crateLoopHook)
    {
        if (! hookKnown) return "The Crate hasn't found your hook yet - play your song through once, or load your vocal (V) so it can learn it";
        startBar = hookStart; bars = hookBars;
        msg = "Hook check: bars " + juce::String (startBar + 1) + "-" + juce::String (startBar + bars) + " loop - every beat you pick plays under your hook";
    }
    else if (mode == crateLoopLock)
    {
        bars = juce::jlimit (1, 64, (int) num ("bars", 4));
        if (args.hasProperty ("startBar")) startBar = (int) num ("startBar", 1) - 1;
        msg = "A/B lock: bars " + juce::String (juce::jmax (0, startBar) + 1) + "-" + juce::String (juce::jmax (0, startBar) + bars) + " - every beat you switch to plays these bars";
    }
    else if (mode == crateLoopPractice)
    {
        bars = juce::jlimit (1, 64, (int) num ("bars", 8));
        startBar = args.hasProperty ("startBar") ? (int) num ("startBar", 1) - 1 : hookKnown ? hookStart : curBar;
        countIn = juce::jlimit (0, 2, (int) num ("countIn", 1));
        speed = juce::jlimit (0.5, 1.0, num ("speed", 1.0));
        every = (bool) args.getProperty ("every", false);
        msg = "Practice: bars " + juce::String (juce::jmax (0, startBar) + 1) + "-" + juce::String (juce::jmax (0, startBar) + bars)
              + (countIn > 0 ? ", " + juce::String (countIn) + " bar count-in" : juce::String()) + (speed < 1.0 ? ", " + juce::String (juce::roundToInt (speed * 100)) + "% speed" : juce::String());
    }
    else return "Unknown loop";
    startBar = juce::jmax (0, startBar);
    crateLoopStart.store (startBar * bpb); crateLoopLen.store (bars * bpb);
    crateLoopCountIn.store (countIn * bpb); crateLoopSpeed.store (speed); crateLoopEvery.store (every);
    crateLoopTakes.store (0); crateLoopRestart.store (true); crateLoopMode.store (mode); crateClockHeld.store (false);
    if (crateRunningHost()) msg += " (your DAW is playing: the loop runs on The Crate's own clock - stop the DAW to hear it, or loop the same bars in your DAW)";
    return "OK:" + msg;
}

// Send to DAW: the beat exactly as you hear it, from bar 1, long enough for your song
juce::File SolutionAudioProcessor::crateSentFolder()
{
    return juce::File::getSpecialLocation (juce::File::userDocumentsDirectory).getChildFile (SolutionVendor::name).getChildFile ("Sent from The Crate");
}

juce::String SolutionAudioProcessor::crateSendToDaw (std::function<void (juce::String, juce::File)> done)
{
    if (crateNow == nullptr) return "Play a beat first - Send to DAW renders the beat that's playing";
    if (crateLib == nullptr) return "The Crate isn't ready yet";
    if (crateSendBusy.exchange (true)) return "Already sending a beat - one moment";
    SolutionDSP::Crate::BeatPtr beat = crateNow;
    const double bpm = crateHostBpm.load() > 1.0 ? crateHostBpm.load() : (beat->a.bpm > 1.0 ? beat->a.bpm : 120.0);
    const double bpb = juce::jmax (1.0, crateHostBar.load());
    auto cp = crateOfflineParams(); cp.tagMuteOn = crateTagMuteFlag.load();
    // long enough for the beat once through at the session tempo, the song you've played and the arrangement (8 bars at least)
    const double eff = beat->a.bpm > 0 ? beat->a.bpm * SolutionDSP::Crate::CrateCore::tempoFold (beat->a.bpm, bpm, (int) pv ("crate_tempo")) : bpm;
    int bars = (int) std::ceil (juce::jmax (0.0, beat->a.lengthSec - beat->a.downbeatSec) * eff / 60.0 / bpb);
    if (! crateSong.empty()) bars = juce::jmax (bars, crateSong.rbegin()->first + 1);
    bars = juce::jmax (bars, crateMapLen[(size_t) crateMapActive.load()]);
    bars = juce::jlimit (8, 400, bars);
    const int vk = (int) pv ("crate_vocal_key") - 1 >= 0 ? (int) pv ("crate_vocal_key") - 1 : crateVocalKey.load();
    const int heardKey = cp.keyMode == SolutionDSP::Crate::CrateCore::keyMoveBeat && vk >= 0 ? vk : beat->a.key;
    const auto name = crateBattle.active() ? juce::File::createLegalFileName ("Blind battle - " + crateBattle.hiddenName (beat->path))     // no name, tempo or key while a battle runs
                                           : juce::File::createLegalFileName (beat->name + " - " + juce::String (bpm, std::abs (bpm - std::round (bpm)) < 0.05 ? 0 : 1) + " BPM"
                                                       + (heardKey >= 0 ? " " + SolutionDSP::Crate::keyName (heardKey) : juce::String()));
    const double sr = preparedSampleRate > 0 ? preparedSampleRate : 48000.0;
    crateSendProgress.store (0.0f);
    std::weak_ptr<bool> alive = crateAlive;
    crateLib->runJob ([this, alive, beat, cp, bpm, bpb, bars, sr, name, done]
    {
        if (alive.expired()) return;
        auto buf = SolutionDSP::Crate::renderBeat (*beat, cp, bpm, bpb, bars, sr, &crateSendProgress, [alive] { return alive.expired(); });
        const auto f = crateSentFolder().getChildFile (name + ".wav").getNonexistentSibling (false);
        const bool ok = SolutionDSP::Crate::writeWav (f, buf, sr, 24);
        juce::MessageManager::callAsync ([this, alive, f, ok, done]
        {
            if (alive.expired()) return;
            crateSendBusy.store (false);
            if (ok) crateSentFile = f;
            if (done) done (ok ? juce::String() : "Couldn't write " + f.getFullPathName(), f);
        });
    });
    return {};
}

// ---- phone preview link (LAN only)
juce::String SolutionAudioProcessor::cratePhoneLink (bool on)
{
    if (! isCrate()) return "This isn't The Crate";
    if (! on)
    {
        cratePhoneOn = false; cratePhoneToken = {}; cratePhoneSig = {};
        if (remote != nullptr) remote->setPreviewToken ({});
        if (cratePhoneStartedRemote && remote != nullptr)
        {   // the last link using the server stops it (the headset link / cue monitor take it over if they're still on)
            if (xrOn) xrStartedRemote = true; else if (crateCueToken.isNotEmpty()) crateCueStartedRemote = true; else remote->stop();
        }
        cratePhoneStartedRemote = false;
        { const juce::ScopedLock sl (cratePhoneLock); cratePhoneWav.reset(); }
        return "OK:Phone link off - the old link doesn't work any more";
    }
    if (remote == nullptr || ! remote->isRunning())
    {
        if (! startRemote()) return "Couldn't open a network port for the phone link (a firewall?)";
        cratePhoneStartedRemote = true;
    }
    cratePhoneToken = SolutionDSP::RemoteServer::makeToken();
    remote->setPreviewToken (cratePhoneToken);
    cratePhoneOn = true; cratePhoneSig = {};
    return "OK:Phone link on - scan the code with a phone on the same Wi-Fi";
}

juce::var SolutionAudioProcessor::cratePhoneState() const
{
    auto* o = new juce::DynamicObject();
    const auto url = cratePhoneOn && remote != nullptr ? remote->getPreviewUrl() : juce::String();
    o->setProperty ("on", cratePhoneOn && url.isNotEmpty()); o->setProperty ("url", url);
    if (url != cratePhoneQrFor)
    {   // the QR code is worked out once per link
        cratePhoneQrFor = url; cratePhoneQr = juce::var();
        SolutionDSP::QrCode qr;
        if (url.isNotEmpty() && qr.encode (url)) { juce::Array<juce::var> rows; for (auto& r : qr.rows()) rows.add (r); cratePhoneQr = rows; }
    }
    o->setProperty ("qr", cratePhoneQr);
    { const juce::ScopedLock sl (cratePhoneLock); o->setProperty ("ready", cratePhoneWav != nullptr); }
    o->setProperty ("busy", cratePhoneBusy.load());
    o->setProperty ("lan", url.contains ("://127.") ? false : true);
    return juce::var (o);
}

bool SolutionAudioProcessor::cratePreviewAudio (juce::MemoryBlock& out) const
{
    std::shared_ptr<const juce::MemoryBlock> w;
    { const juce::ScopedLock sl (cratePhoneLock); w = cratePhoneWav; }
    if (w == nullptr) return false;
    out = *w; return true;
}

juce::var SolutionAudioProcessor::cratePreviewInfo() const
{
    auto* o = new juce::DynamicObject();
    const juce::ScopedLock sl (cratePhoneLock);
    if (crateBattle.active())
    {   // blind battle: the phone page shows the letter only (no name, tempo or key) - same as the plug-in's screen
        o->setProperty ("name", "Beat " + (crateBattleLetter >= 0 ? SolutionDSP::Crate::Battle::letter (crateBattleLetter) : juce::String ("?")));
        o->setProperty ("battle", true);
    }
    else { o->setProperty ("name", cratePhoneName); o->setProperty ("bpm", std::round (cratePhoneBpm * 10.0) / 10.0); o->setProperty ("key", cratePhoneKey); }
    o->setProperty ("seconds", cratePhoneSec); o->setProperty ("serial", cratePhoneSerial); o->setProperty ("ready", cratePhoneWav != nullptr);
    return juce::var (o);
}

// Renders the phone preview again whenever what you hear changes (beat, key, nudge, stems, tag mute, loaded vocal, tempo)
void SolutionAudioProcessor::cratePhoneTick()
{
    if (! cratePhoneOn || cratePhoneBusy.load() || ++cratePhoneTicks % 3 != 0) return;      // crateTick runs 5 times a second
    const auto beat = crateNow;
    const auto cp = crateOfflineParams();
    const double bpm = crateHostBpm.load() > 1.0 ? crateHostBpm.load() : 120.0, bpb = juce::jmax (1.0, crateHostBar.load());
    juce::String sig;
    sig << (beat != nullptr ? beat->path : juce::String()) << "|" << cp.keyMode << cp.vocalKey << "|" << cp.offsetBeats << "|" << juce::roundToInt (cp.offsetMs * 10) << "|" << (int) cp.tempoMult
        << "|" << (cp.stemsOn ? 1 : 0) << juce::roundToInt (cp.stemGain[0] * 100) << juce::roundToInt (cp.stemGain[1] * 100) << juce::roundToInt (cp.stemGain[2] * 100) << juce::roundToInt (cp.stemGain[3] * 100)
        << "|" << (crateTagMuteFlag.load() ? 1 : 0) << (beat != nullptr && beat->tagMute.load() != nullptr ? (int) beat->tagMute.load()->r.size() : -1)
        << "|" << (beat != nullptr && beat->stems.load() != nullptr ? 1 : 0) << "|" << juce::roundToInt (bpm * 10) << "|" << juce::roundToInt (cp.beatGain * 100)
        << "|" << (crateTake != nullptr && crateTakeOn.load() ? crateTake->path + juce::String (crateTakePpq.load(), 2) : juce::String());
    if (sig == cratePhoneSig) return;
    cratePhoneSig = sig;
    if (beat == nullptr || crateLib == nullptr)
    {
        const juce::ScopedLock sl (cratePhoneLock); cratePhoneWav.reset(); cratePhoneName = {}; ++cratePhoneSerial; return;
    }
    std::shared_ptr<VocalTake> take = crateTakeOn.load() ? crateTake : nullptr;
    const double takePpq = crateTakePpq.load();
    int hs = -1, hb = 0;
    const double startPpq = ! crateSong.empty() && SolutionDSP::Crate::hookRange (crateVocalHook, crateSong.begin()->first, crateVocalPhrases, hs, hb) ? hs * bpb : 0.0;
    auto rcp = cp; rcp.tagMuteOn = crateTagMuteFlag.load();
    const int vk = cp.vocalKey;
    const int heardKey = cp.keyMode == SolutionDSP::Crate::CrateCore::keyMoveBeat && vk >= 0 ? vk : beat->a.key;
    cratePhoneBusy.store (true);
    std::weak_ptr<bool> alive = crateAlive;
    crateLib->runJob ([this, alive, beat, take, takePpq, startPpq, bpm, bpb, rcp, heardKey]
    {
        if (alive.expired()) return;
        const double sr = 44100.0, secs = 45.0;
        auto buf = SolutionDSP::Crate::renderClipAudio (*beat, take != nullptr ? &take->audio : nullptr, take != nullptr ? take->sampleRate : 0.0, takePpq,
                                                        startPpq, secs, bpm, bpb, rcp, juce::File(), 0.0f, sr, [alive] { return alive.expired(); });
        auto mb = std::make_shared<juce::MemoryBlock>();
        {
            auto* mos = new juce::MemoryOutputStream (*mb, false);
            juce::WavAudioFormat wav;
            std::unique_ptr<juce::AudioFormatWriter> w (wav.createWriterFor (mos, sr, 2, 16, {}, 0));
            if (w != nullptr) w->writeFromAudioSampleBuffer (buf, 0, buf.getNumSamples()); else delete mos;
        }
        juce::MessageManager::callAsync ([this, alive, beat, mb, bpm, heardKey, secs]
        {
            if (alive.expired()) return;
            cratePhoneBusy.store (false);
            if (! cratePhoneOn) return;
            const juce::ScopedLock sl (cratePhoneLock);
            cratePhoneWav = mb; cratePhoneName = beat->name; cratePhoneBpm = bpm; cratePhoneKey = SolutionDSP::Crate::keyName (heardKey); cratePhoneSec = secs; ++cratePhoneSerial;
        });
    });
}

// ---- Flip: a new audio file in the crate, tagged as a flip of the original
juce::String SolutionAudioProcessor::crateFlip (int kind, std::function<void (juce::String, juce::File)> done)
{
    if (crateNow == nullptr) return "Play a beat first - Flip makes a new version of the beat that's playing";
    if (crateLib == nullptr) return "The Crate isn't ready yet";
    if (crateBattle.active()) return "Flip waits until the blind battle ends - its file and note would give the beat away";
    if (crateFlipBusy.exchange (true)) return "Already making a flip - one moment";
    SolutionDSP::Crate::BeatPtr beat = crateNow;
    kind = juce::jlimit (0, (int) SolutionDSP::Crate::Flip::numKinds - 1, kind);
    auto* lib = crateLib.get();
    std::weak_ptr<bool> alive = crateAlive;
    lib->runJob ([this, alive, lib, beat, kind, done]
    {
        if (alive.expired()) return;
        juce::String err; juce::File f;
        auto buf = SolutionDSP::Crate::Flip::make (*beat, kind, err);
        if (err.isEmpty())
        {
            using F = SolutionDSP::Crate::Flip;
            f = juce::File::getSpecialLocation (juce::File::userDocumentsDirectory).getChildFile (SolutionVendor::name).getChildFile ("Crate Flips")
                    .getChildFile (juce::File::createLegalFileName (beat->name + " (" + F::kindName (kind) + " flip).wav")).getNonexistentSibling (false);
            if (! SolutionDSP::Crate::writeWav (f, buf, beat->sampleRate, 24)) err = "Couldn't write " + f.getFullPathName();
            else lib->addMade (f, SolutionDSP::Crate::Analyzer::analyse (buf, beat->sampleRate), "flip," + F::kindName (kind).toLowerCase(),
                               "Flip of " + beat->name + ": " + F::describe (kind) + ". Original: " + beat->path);
        }
        juce::MessageManager::callAsync ([this, alive, err, f, done]
        {
            if (alive.expired()) return;
            crateFlipBusy.store (false);
            if (done) done (err, f);
        });
    });
    return {};
}

// ---- producer-tag mute
void SolutionAudioProcessor::crateTagPublish (const SolutionDSP::Crate::Beat& b, const std::vector<SolutionDSP::Crate::TagRegion>& r)
{
    auto tm = SolutionDSP::Crate::TagMute::make (r, b.sampleRate);
    if (b.tagMuteKeep != nullptr) crateTagGrave.push_back ({ juce::Time::getMillisecondCounterHiRes(), b.tagMuteKeep });
    b.tagMute.store (tm.get(), std::memory_order_release); b.tagMuteKeep = tm;
}

juce::String SolutionAudioProcessor::crateTagMute (const juce::String& what, const juce::var& args)
{
    if (! isCrate()) return "This isn't The Crate";
    auto setOn = [this] (bool on) { crateTagMuteFlag.store (on); apvts.state.setProperty ("crateTagMute", on, nullptr); };
    if (what == "on" || what == "off")
    {
        setOn (what == "on"); crateTagChecked = {};
        return what == "on" ? "OK:Tag mute on - The Crate splits the beat, finds the producer tag and takes it out (it stays in the file)" : "OK:Tag mute off";
    }
    const auto b = crateNow;
    if (b == nullptr || crateLib == nullptr) return "Play a beat first";
    SolutionDSP::Crate::Entry e; crateLib->find (b->path, e);
    auto regions = e.tagMute == "none" ? std::vector<SolutionDSP::Crate::TagRegion>() : SolutionDSP::Crate::TagFinder::fromString (e.tagMute);
    // where the beat is now, inside the file (the beat loops on whole bars)
    double pos = args.hasProperty ("sec") ? (double) args.getProperty ("sec", 0.0) : crateCore.positionSec();
    if (b->a.bpm > 0 && b->a.lengthSec > 0)
    {
        const double barSec = 4.0 * 60.0 / b->a.bpm, start = b->a.downbeatSec, bars = std::floor ((b->a.lengthSec - start) / barSec);
        if (bars >= 1 && pos >= start + bars * barSec) pos = start + std::fmod (pos - start, bars * barSec);
    }
    juce::String msg;
    if (what == "find") { crateLib->setTagMute (b->path, {}); crateTagPublish (*b, {}); crateTagChecked = {}; setOn (true); return "OK:Looking for the producer tag again..."; }
    else if (what == "mark")
    {
        const double len = juce::jlimit (0.2, 8.0, (double) args.getProperty ("len", 2.0));
        const double at = args.hasProperty ("sec") ? pos : juce::jmax (0.0, pos - 0.25);
        SolutionDSP::Crate::TagFinder::mark (regions, at, len);
        msg = "OK:Tag marked at " + juce::String (at, 1) + " s - it's muted while tag mute is on (Alt+Shift+T on the same spot unmarks it)";
        setOn (true);
    }
    else if (what == "unmark")
    {
        if (! SolutionDSP::Crate::TagFinder::unmark (regions, pos)) return "No tag marked at this spot (" + juce::String (pos, 1) + " s)";
        msg = "OK:Tag unmarked";
    }
    else if (what == "clear") { regions.clear(); msg = "OK:Tag marks cleared for this beat"; }
    else return "Unknown tag command";
    crateLib->setTagMute (b->path, regions.empty() ? juce::String ("none") : SolutionDSP::Crate::TagFinder::toString (regions));
    crateTagPublish (*b, regions); crateTagChecked = b->path;
    crateTagNote = regions.empty() ? "no tag marked" : juce::String ((int) regions.size()) + " tag spot" + (regions.size() == 1 ? "" : "s");
    return msg;
}

void SolutionAudioProcessor::crateTagTick()
{
    const double now = juce::Time::getMillisecondCounterHiRes();
    crateTagGrave.erase (std::remove_if (crateTagGrave.begin(), crateTagGrave.end(), [now] (const auto& g) { return now - g.first > 2000.0; }), crateTagGrave.end());
    // DJ decks with stems on: split their tracks (cache first)
    for (int k = 0; k < 2; ++k)
    {
        auto b = crateDjDeck[(size_t) k];
        if (b == nullptr || ! crateDj.ctl[(size_t) k].stemsOn.load() || b->stems.load() != nullptr || crateDjStemBusy[(size_t) k].load() || crateLib == nullptr) continue;
        crateDjStemBusy[(size_t) k].store (true);
        std::weak_ptr<bool> alive = crateAlive; const int mode = crateStemModeWanted();
        crateLib->runJob ([this, alive, b, k, mode]
        {
            int used = mode; juce::String note;
            auto ss = SolutionDSP::Crate::AIStems::make (b->path, b->audio, b->sampleRate, mode, nullptr, [alive] { return alive.expired(); }, used, note);
            juce::MessageManager::callAsync ([this, alive, b, ss, used, k]
            {
                if (alive.expired()) return;
                if (ss != nullptr && b->stems.load() == nullptr) { b->stemsKeep = ss; b->stems.store (ss.get(), std::memory_order_release); b->stemsUsed = used; }
                crateDjStemBusy[(size_t) k].store (false);
            });
        });
    }
    if (! crateTagMuteFlag.load() || crateNow == nullptr || crateLib == nullptr) { if (! crateTagMuteFlag.load()) crateTagNote = {}; return; }
    const auto b = crateNow;
    if (crateTagChecked == b->path) return;
    SolutionDSP::Crate::Entry e; crateLib->find (b->path, e);
    if (e.tagMute.isNotEmpty())
    {   // known (found before or marked by hand)
        crateTagChecked = b->path;
        const auto r = e.tagMute == "none" ? std::vector<SolutionDSP::Crate::TagRegion>() : SolutionDSP::Crate::TagFinder::fromString (e.tagMute);
        crateTagPublish (*b, r);
        crateTagNote = r.empty() ? "no tag in this beat (mark one by hand)" : juce::String ((int) r.size()) + " tag spot" + (r.size() == 1 ? "" : "s");
        return;
    }
    if (b->stems.load() == nullptr) { crateTagNote = "splitting the beat to find the tag..."; return; }
    crateTagChecked = b->path; crateTagNote = "looking for the tag...";
    std::weak_ptr<bool> alive = crateAlive; auto* lib = crateLib.get();
    auto keep = b->stemsKeep;
    lib->runJob ([this, alive, lib, b, keep]
    {
        if (alive.expired() || keep == nullptr) return;
        juce::String why;
        const auto r = SolutionDSP::Crate::TagFinder::find (*b, *keep, &why);
        juce::MessageManager::callAsync ([this, alive, lib, b, r, why]
        {
            if (alive.expired()) return;
            lib->setTagMute (b->path, r.empty() ? juce::String ("none") : SolutionDSP::Crate::TagFinder::toString (r));
            crateTagPublish (*b, r);
            crateTagNote = r.empty() ? "no tag found: " + why : "found " + juce::String ((int) r.size()) + " tag spot" + (r.size() == 1 ? "" : "s");
        });
    });
}

// ---- beat swap from a full song: split it, keep its vocal (fitted to the session tempo), play it as your vocal
juce::String SolutionAudioProcessor::crateSwapFromSong (const juce::File& f, std::function<void (juce::String)> done)
{
    if (! isCrate()) return "This isn't The Crate";
    if (! f.existsAsFile()) return "Can't find " + f.getFileName();
    if (crateLib == nullptr) crateLib = std::make_unique<SolutionDSP::Crate::Library>();
    if (crateSwapBusy.exchange (true)) return "Already splitting a song - one moment";
    const double session = crateHostBpm.load() > 1.0 ? crateHostBpm.load() : 120.0;
    const int tempoMode = (int) pv ("crate_tempo"), mode = crateStemModeWanted();
    auto* lib = crateLib.get();
    std::weak_ptr<bool> alive = crateAlive;
    crateSwapProgress.store (0.0f); crateSwapNote = "splitting " + f.getFileNameWithoutExtension() + "...";
    lib->runJob ([this, alive, lib, f, session, tempoMode, mode, done]
    {
        auto finish = [this, alive, done] (juce::String msg, juce::File vocal, double startPpq, int key, double cents)
        {
            juce::MessageManager::callAsync ([this, alive, done, msg, vocal, startPpq, key, cents]
            {
                if (alive.expired()) return;
                crateSwapBusy.store (false); crateSwapNote = {};
                juce::String res = msg;
                if (vocal.existsAsFile())
                {
                    res = crateLoadVocalFile (vocal, "ppq:" + juce::String (startPpq, 6), 1);
                    if (res.startsWith ("OK:"))
                    {
                        if (key >= 0) { crateVocalKey.store (key); crateVocalCents.store (cents); }
                        if ((int) pv ("crate_key_mode") == SolutionDSP::Crate::CrateCore::keyOff)
                            if (auto* prm = apvts.getParameter ("crate_key_mode")) { prm->beginChangeGesture(); prm->setValueNotifyingHost (prm->convertTo0to1 (1.0f)); prm->endChangeGesture(); }
                        res = msg;
                    }
                }
                if (done) done (res);
            });
        };
        if (alive.expired()) return;
        juce::String err; auto song = lib->decode (f, err);
        if (song == nullptr) return finish (err, {}, 0, -1, 0);
        int used = mode; juce::String note;
        auto ss = SolutionDSP::Crate::AIStems::make (song->path, song->audio, song->sampleRate, mode, &crateSwapProgress, [alive] { return alive.expired(); }, used, note);
        if (alive.expired()) return;
        if (ss == nullptr) return finish ("Couldn't split " + f.getFileName() + (note.isNotEmpty() ? " (" + note + ")" : juce::String()), {}, 0, -1, 0);
        if (song->audio.getNumChannels() < 2 && used == SolutionDSP::Crate::AIStems::fast)
            return finish ("That song is mono: the FAST split can't find a vocal in a mono file - switch stems to CLEAN (Shift+S) and try again", {}, 0, -1, 0);
        const int n = (int) juce::jmin ((juce::int64) song->audio.getNumSamples(), ss->length), chs = ss->channels;
        juce::AudioBuffer<float> voc (2, juce::jmax (1, n));
        double e = 0;
        for (int c = 0; c < 2; ++c) for (int k = 0; k < n; ++k) { const float v = ss->get (SolutionDSP::Crate::StemSet::vocal, juce::jmin (c, chs - 1), k); voc.setSample (c, k, v); e += v * v; }
        if (n <= 0 || std::sqrt (e / (2.0 * juce::jmax (1, n))) < 1e-4) return finish ("No vocal found in " + f.getFileName() + " - is it an instrumental?", {}, 0, -1, 0);
        // fit the vocal to the session tempo (no pitch change) so it sits on the grid; the song's first downbeat lands on bar 1
        const auto& a = song->a;
        const double eff = a.bpm > 0 ? a.bpm * SolutionDSP::Crate::CrateCore::tempoFold (a.bpm, session, tempoMode) : session;
        const double factor = eff / session;
        if (std::abs (factor - 1.0) > 0.002) voc = SolutionDSP::Crate::stretch (voc, song->sampleRate, factor);
        const double startPpq = -(a.downbeatSec * factor) * session / 60.0;
        const auto out = juce::File::getSpecialLocation (juce::File::userDocumentsDirectory).getChildFile (SolutionVendor::name).getChildFile ("Crate Vocals From Songs")
                             .getChildFile (juce::File::createLegalFileName (song->name + " - vocal (" + juce::String (session, 0) + " BPM).wav"));
        if (! SolutionDSP::Crate::writeWav (out, voc, song->sampleRate, 24)) return finish ("Couldn't write " + out.getFullPathName(), {}, 0, -1, 0);
        juce::String msg = "OK:" + song->name + ": its vocal now plays over your beats";
        if (a.bpm > 0 && std::abs (factor - 1.0) > 0.002) msg += " (fitted from " + juce::String (eff, 1) + " to " + juce::String (session, 1) + " BPM, same key)";
        if (a.key >= 0) msg += " · song key " + SolutionDSP::Crate::keyName (a.key) + " - key match moves each beat to it";
        if (note.isNotEmpty()) msg += " · " + note;
        finish (msg, out, startPpq, a.keyConfidence > 0.1 ? a.key : -1, a.tuningCents);
    });
    return {};
}

// ---- DJ decks: stems per deck
juce::String SolutionAudioProcessor::crateDjStems (int deck, const juce::var& args)
{
    deck = juce::jlimit (0, 1, deck);
    auto& c = crateDj.ctl[(size_t) deck];
    if (crateDjDeck[(size_t) deck] == nullptr) return juce::String ("Load a track on deck ") + (deck == 0 ? "A" : "B") + " first";
    const auto what = args.getProperty ("what", "mute").toString();
    const int s = juce::jlimit (0, 3, (int) args.getProperty ("stem", 0));
    std::array<float, 4> g; for (int i = 0; i < 4; ++i) g[(size_t) i] = c.stemG[i].load();
    if (what == "mute") g[(size_t) s] = g[(size_t) s] > 0.001f ? 0.0f : 1.0f;
    else if (what == "solo")
    {
        bool soloed = g[(size_t) s] > 0.001f; for (int i = 0; i < 4; ++i) if (i != s && g[(size_t) i] > 0.001f) soloed = false;
        for (int i = 0; i < 4; ++i) g[(size_t) i] = soloed || i == s ? 1.0f : 0.0f;
    }
    else if (what == "level") g[(size_t) s] = juce::Decibels::decibelsToGain ((float) (double) args.getProperty ("db", 0.0), -59.9f);
    else if (what == "reset") g = { 1, 1, 1, 1 };
    else if (what == "off") { c.stemsOn.store (false); return {}; }
    for (int i = 0; i < 4; ++i) c.stemG[i].store (g[(size_t) i]);
    c.stemsOn.store (true);          // the split starts on the next tick if this track hasn't been split yet
    return {};
}

// ===================== The Pit Wall: automatic gain staging =====================
void SolutionAudioProcessor::runPitWall (juce::AudioBuffer<float>& buffer, int numSamples)
{
    using PW = SolutionDSP::PitWallCore;
    if (pwApplyLock.exchange (false, std::memory_order_acquire))          // restored session / prepare: wake up locked
    {
        if (pwLockedA.load()) pitWallCore.setLockedGain (pwLockedDbA.load()); else pitWallCore.release();
    }
    if (pwClearReq.exchange (false)) { pwLastBar = -1; pwBarInSum.fill (0.0); pwBarOutSum.fill (0.0); pwBarCount.fill (0.0); }

    PW::Params p;
    p.on = pv ("pw_on") > 0.5f;
    p.mode = pv ("pw_mode") > 0.5f ? PW::Mode::Ride : PW::Mode::Set;
    p.targetDb = pv ("pw_target"); p.ceilingDb = pv ("pw_ceiling"); p.gateDb = pv ("pw_gate");
    const auto& sp = PW::speeds();
    const int si = juce::jlimit (0, (int) sp.size() - 1, (int) pv ("pw_speed"));
    if (si == (int) sp.size() - 1) { p.dbPerSec = pv ("pw_custom_speed"); p.lookSec = pv ("pw_look"); }    // Custom
    else { p.dbPerSec = sp[(size_t) si].dbPerSec; p.lookSec = sp[(size_t) si].lookSec; }
    p.rangeDb = pv ("pw_range"); p.trimDb = pv ("pw_trim");
    p.learn = pv ("pw_learn") > 0.5f;
    if ((int) p.mode != pwPrevMode)
    {   // back to SET: the locked gain (or a flat fader if nothing was learned yet), never a leftover RIDE position
        if (p.mode == PW::Mode::Set && pwPrevMode >= 0) { if (pwLockedA.load()) pitWallCore.setLockedGain (pwLockedDbA.load()); else pitWallCore.release(); }
        pwPrevMode = (int) p.mode;
    }

    // Where we are in the song (bars from the host's PPQ and time signature): per-section levels + freeze spots.
    int bar = -1;
    if (auto* ph = getPlayHead())
        if (auto pos = ph->getPosition())
            if (pos->getIsPlaying())
                if (auto q = pos->getPpqPosition())
                {
                    double beatsPerBar = 4.0;
                    if (auto ts = pos->getTimeSignature()) beatsPerBar = ts->numerator * 4.0 / std::max (1, ts->denominator);
                    if (*q >= 0.0) bar = (int) std::floor (*q / std::max (0.25, beatsPerBar) + 1e-9);
                }
    const bool inSpot = juce::isPositiveAndBelow (bar, pwMaxBars) && pwFreezeBar[(size_t) bar].load (std::memory_order_relaxed);
    p.freeze = pv ("pw_freeze") > 0.5f || inSpot;
    pwFrozenNow.store (p.freeze, std::memory_order_relaxed); pwBarNow.store (bar, std::memory_order_relaxed);

    // Link group: level from the whole group (sum of mean squares, loudest peak), so the kit keeps its balance.
    const int group = (int) pv ("pw_group");
    if (rackSlot >= 0 && group > 0)
    {
        double ms = 0.0; float pk = 0.0f;
        if (rackLinkBus->pitGroupLevel (group, rackSlot, ms, pk) > 0) { p.grouped = true; p.groupOtherMs = ms; p.groupOtherPeak = pk; }
    }

    float* L = buffer.getWritePointer (0);
    float* R = buffer.getNumChannels() > 1 ? buffer.getWritePointer (1) : nullptr;      // mono: one channel
    auto blockMs = [&]
    {
        double s = 0.0;
        for (int i = 0; i < numSamples; ++i) { s += (double) L[i] * L[i]; if (R != nullptr) s += (double) R[i] * R[i]; }
        return s / ((double) numSamples * (R != nullptr ? 2.0 : 1.0));
    };
    const double inMs = blockMs();
    if (p.on && (int) pv ("pw_write") == 2)
    {   // Read automation: the fader follows the "Pit Wall Fader (dB)" lane you wrote / edited in the DAW (glides, no zipper)
        const float target = juce::jlimit (-36.0f, 36.0f, pv ("pw_fader"));
        const float step = 24.0f / (float) std::max (1.0, preparedSampleRate);      // up to 24 dB per second
        for (int i = 0; i < numSamples; ++i)
        {
            pwReadDb += juce::jlimit (-step, step, target - pwReadDb);
            const float g = juce::Decibels::decibelsToGain (pwReadDb);
            L[i] *= g; if (R != nullptr) R[i] *= g;
        }
    }
    else
    {
        pitWallCore.process (L, R, numSamples, p);
        pwReadDb = pitWallCore.getGainDb();                                      // switching to Read starts from where the fader is
    }
    const double outMs = blockMs();

    // LEVEL IT released: lock what it learned (a too-short listen keeps the previous lock).
    if (pwPrevLearn && ! p.learn)
    {
        if (pitWallCore.finishLearning()) { pwLockedDbA.store (pitWallCore.getLearnedDb()); pwLockedA.store (true); pwLearnShort.store (false); }
        else { pwLearnShort.store (true); if (pwLockedA.load()) pitWallCore.setLockedGain (pwLockedDbA.load()); else if (p.mode == PW::Mode::Set) pitWallCore.release(); }
    }
    if (p.learn && ! pwPrevLearn) pwLearnShort.store (false);
    pwPrevLearn = p.learn;

    // VU-style meters (300 ms) that keep running while the unit sleeps.
    const double a = std::exp (-(double) numSamples / (0.3 * std::max (1.0, preparedSampleRate)));
    pwVuIn = a * pwVuIn + (1.0 - a) * inMs; pwVuOut = a * pwVuOut + (1.0 - a) * outMs;
    pwInNow.store (PW::rmsToDb (pwVuIn), std::memory_order_relaxed); pwOutNow.store (PW::rmsToDb (pwVuOut), std::memory_order_relaxed);
    pwGainNow.store (p.on ? ((int) pv ("pw_write") == 2 ? pwReadDb : pitWallCore.getGainDb()) : 0.0f, std::memory_order_relaxed);
    pwPeakNow.store (pitWallCore.getPeakDb(), std::memory_order_relaxed);
    pwAsleepNow.store (pitWallCore.isAsleep(), std::memory_order_relaxed);

    // Per-section view: in / out RMS of every bar (playing a bar again records it again).
    if (juce::isPositiveAndBelow (bar, pwMaxBars))
    {
        const auto b = (size_t) bar;
        if (bar != pwLastBar) { pwBarInSum[b] = pwBarOutSum[b] = pwBarCount[b] = 0.0; pwLastBar = bar; }
        pwBarInSum[b] += inMs * numSamples; pwBarOutSum[b] += outMs * numSamples; pwBarCount[b] += numSamples;
        pwBarIn[b].store (PW::rmsToDb (pwBarInSum[b] / pwBarCount[b]), std::memory_order_relaxed);
        pwBarOut[b].store (PW::rmsToDb (pwBarOutSum[b] / pwBarCount[b]), std::memory_order_relaxed);
        if (bar + 1 > pwBarsUsed.load (std::memory_order_relaxed)) pwBarsUsed.store (bar + 1, std::memory_order_relaxed);
    }
    else pwLastBar = -1;

    if (rackSlot >= 0)
    {
        auto& me = rackLinkBus->slots[(size_t) rackSlot];
        me.pwOn.store (p.on, std::memory_order_relaxed); me.pwGroup.store (group, std::memory_order_relaxed);
        me.pwMs.store (pitWallCore.getLongMs(), std::memory_order_relaxed); me.pwPeak.store (pitWallCore.getGuardPeak(), std::memory_order_relaxed);
        me.pwGainDb.store (pwGainNow.load (std::memory_order_relaxed), std::memory_order_relaxed);
        me.pwRmsDb.store (pwInNow.load (std::memory_order_relaxed), std::memory_order_relaxed);
        me.pwOutRmsDb.store (pwOutNow.load (std::memory_order_relaxed), std::memory_order_relaxed);
        me.pwLocked.store (pitWallCore.isLocked(), std::memory_order_relaxed);
        me.pwLearning.store (p.on && p.learn && p.mode == PW::Mode::Set, std::memory_order_relaxed);
        me.pwRide.store (p.mode == PW::Mode::Ride, std::memory_order_relaxed);
        me.pwScope.store (pv ("pw_scope") > 0.5f, std::memory_order_relaxed);
    }
}

void SolutionAudioProcessor::pitTick()
{
    if (rackSlot >= 0)
    {   // LEVEL ALL from the brain (the first Pit Wall in the session)
        const int r = rackLinkBus->slots[(size_t) rackSlot].pwLevelRequest.exchange (0);
        if (r == 1) setParamReal ("pw_learn", 1.0f);
        else if (r == 2) setParamReal ("pw_learn", 0.0f);
    }
    // Write automation: while the host plays, the fader moves go into "Pit Wall Fader (dB)" with a touch gesture
    // held open, so the DAW records them as automation. Stopping (or Live) lets go of the gesture.
    auto* fader = apvts.getParameter ("pw_fader");
    if (fader == nullptr) return;
    const bool write = (int) apvts.getRawParameterValue ("pw_write")->load() == 1 && hostPlaying.load (std::memory_order_relaxed);
    if (write)
    {
        const float norm = fader->convertTo0to1 (juce::jlimit (-36.0f, 36.0f, pwGainNow.load()));
        if (! pwWriting) { fader->beginChangeGesture(); pwWriting = true; }
        if (std::abs (norm - fader->getValue()) > 1.0e-5f) fader->setValueNotifyingHost (norm);
    }
    else if (pwWriting) { fader->endChangeGesture(); pwWriting = false; }
}

void SolutionAudioProcessor::pitLevelAll()
{
    auto& bus = *rackLinkBus;
    bool anyListening = false;
    for (auto& s : bus.slots)
        if (s.active.load() && s.moduleId.load() == (int) SolutionDSP::ModuleId::PitWall && s.pwLearning.load()) anyListening = true;
    const int req = anyListening ? 2 : 1;                       // first press: everyone listens; second press: everyone locks
    for (auto& s : bus.slots)
        if (s.active.load() && s.moduleId.load() == (int) SolutionDSP::ModuleId::PitWall) s.pwLevelRequest.store (req);
    pitTick();                                                  // this instance answers straight away
}

void SolutionAudioProcessor::pitSetFreezeSpots (const juce::String& ranges)
{
    std::array<bool, pwMaxBars> on {};
    juce::StringArray clean;
    for (auto& t : juce::StringArray::fromTokens (ranges, ",", ""))
    {
        const int a = t.upToFirstOccurrenceOf ("-", false, false).trim().getIntValue();
        const int b = t.containsChar ('-') ? t.fromFirstOccurrenceOf ("-", false, false).trim().getIntValue() : a;
        const int lo = juce::jlimit (1, pwMaxBars, juce::jmin (a, b)), hi = juce::jlimit (1, pwMaxBars, juce::jmax (a, b));
        if (a <= 0 && b <= 0) continue;
        for (int i = lo; i <= hi; ++i) on[(size_t) (i - 1)] = true;
    }
    for (int i = 0; i < pwMaxBars; ++i)                          // store as tidy merged ranges
    {
        pwFreezeBar[(size_t) i].store (on[(size_t) i]);
        if (on[(size_t) i] && (i == 0 || ! on[(size_t) (i - 1)]))
        {
            int j = i; while (j + 1 < pwMaxBars && on[(size_t) (j + 1)]) ++j;
            clean.add (juce::String (i + 1) + "-" + juce::String (j + 1));
        }
    }
    pwFreezeText = clean.joinIntoString (",");
}

void SolutionAudioProcessor::pitClearBars()
{
    for (int i = 0; i < pwMaxBars; ++i) { pwBarIn[(size_t) i] = -120.0f; pwBarOut[(size_t) i] = -120.0f; }
    pwBarsUsed = 0; pwClearReq = true;
}

juce::var SolutionAudioProcessor::pitWallJson (bool withBars) const
{
    auto r1 = [] (float v) { return std::round (v * 10.0f) / 10.0f; };
    auto* o = new juce::DynamicObject();
    o->setProperty ("gain", r1 (pwGainNow.load())); o->setProperty ("in", r1 (pwInNow.load())); o->setProperty ("out", r1 (pwOutNow.load()));
    o->setProperty ("peak", r1 (pwPeakNow.load()));
    o->setProperty ("locked", pwLockedA.load()); o->setProperty ("lockedDb", r1 (pwLockedDbA.load()));
    o->setProperty ("asleep", pwAsleepNow.load()); o->setProperty ("frozen", pwFrozenNow.load()); o->setProperty ("short", pwLearnShort.load());
    o->setProperty ("bar", pwBarNow.load()); o->setProperty ("writing", pwWriting);
    o->setProperty ("slot", rackSlot);
    const int brain = rackLinkBus->firstPitWallSlot();
    o->setProperty ("brain", brain >= 0 && brain == rackSlot);
    if (brain >= 0 && brain == rackSlot)
    {   // the session table: every Pit Wall track
        juce::Array<juce::var> rows; bool anyListening = false;
        for (int i = 0; i < SolutionDSP::RackLinkBus::maxSlots; ++i)
        {
            const auto& s = rackLinkBus->slots[(size_t) i];
            if (! s.active.load() || s.moduleId.load() != (int) SolutionDSP::ModuleId::PitWall) continue;
            auto* r = new juce::DynamicObject();
            r->setProperty ("slot", i); r->setProperty ("name", s.trackName.isNotEmpty() ? s.trackName : juce::String ("Pit Wall ") + juce::String (i + 1));
            r->setProperty ("in", r1 (s.pwRmsDb.load())); r->setProperty ("out", r1 (s.pwOutRmsDb.load())); r->setProperty ("gain", r1 (s.pwGainDb.load()));
            r->setProperty ("on", s.pwOn.load()); r->setProperty ("locked", s.pwLocked.load()); r->setProperty ("learning", s.pwLearning.load());
            r->setProperty ("ride", s.pwRide.load()); r->setProperty ("group", s.pwGroup.load()); r->setProperty ("me", i == rackSlot);
            anyListening = anyListening || s.pwLearning.load();
            rows.add (juce::var (r));
        }
        o->setProperty ("table", rows); o->setProperty ("allListening", anyListening);
    }
    if (withBars)
    {
        juce::Array<juce::var> bi, bo;
        const int used = juce::jmin (pwMaxBars, pwBarsUsed.load());
        for (int i = 0; i < used; ++i) { bi.add (r1 (pwBarIn[(size_t) i].load())); bo.add (r1 (pwBarOut[(size_t) i].load())); }
        o->setProperty ("barsIn", bi); o->setProperty ("barsOut", bo); o->setProperty ("freeze", pwFreezeText);
    }
    return juce::var (o);
}

juce::var SolutionAudioProcessor::pitScopeJson() const
{
    juce::Array<juce::var> rows;
    auto r1 = [] (float v) { return std::round (v * 10.0f) / 10.0f; };
    for (int i = 0; i < SolutionDSP::RackLinkBus::maxSlots; ++i)
    {
        const auto& s = rackLinkBus->slots[(size_t) i];
        if (! s.active.load() || s.moduleId.load() != (int) SolutionDSP::ModuleId::PitWall || ! s.pwScope.load()) continue;
        auto* r = new juce::DynamicObject();
        r->setProperty ("name", s.trackName.isNotEmpty() ? s.trackName : juce::String ("Pit Wall ") + juce::String (i + 1));
        r->setProperty ("in", r1 (s.pwRmsDb.load())); r->setProperty ("out", r1 (s.pwOutRmsDb.load())); r->setProperty ("gain", r1 (s.pwGainDb.load()));
        r->setProperty ("locked", s.pwLocked.load()); r->setProperty ("ride", s.pwRide.load());
        rows.add (juce::var (r));
    }
    return rows;
}

// ===================== Time-savers (4 Dec 2026) =====================
juce::String SolutionAudioProcessor::tsShortKey() const { return PresetManager::moduleKeyFor (moduleKey); }

juce::String SolutionAudioProcessor::tsDisplayName() const
{
    juce::String out;
    for (int i = 0; i < moduleKey.length(); ++i)
    {
        const auto c = moduleKey[i];
        if (i > 0 && juce::CharacterFunctions::isUpperCase (c)) out << ' ';
        out << c;
    }
    return out;
}

bool SolutionAudioProcessor::tsSkipped (const juce::String& id)
{
    for (auto* m : { "ab_bypass", "delta_listen", "stream_preview", "listen_room", "room_correct_on", "stem_listen", "tape_cal_tone", "safe_bounce",
                     "dialogue_source", "align_role", "unmask_role", "pw_fader", "pw_learn" })
        if (id == m) return true;
    return false;
}

juce::var SolutionAudioProcessor::tsSettingsJson (bool nonDefaultOnly) const
{
    juce::DynamicObject::Ptr vals = new juce::DynamicObject();
    juce::Array<juce::var> rows;
    for (auto* p : getParameters())
        if (auto* q = dynamic_cast<juce::RangedAudioParameter*> (p))
        {
            const auto id = q->getParameterID();
            if (tsSkipped (id)) continue;
            const bool changed = std::abs (q->getValue() - q->getDefaultValue()) > 1e-4f;
            if (nonDefaultOnly && ! changed) continue;
            vals->setProperty (id, (double) q->convertFrom0to1 (q->getValue()));
            if (changed)
            {
                const auto unit = q->getLabel().isNotEmpty() ? " " + q->getLabel() : juce::String();
                juce::DynamicObject::Ptr r = new juce::DynamicObject();
                r->setProperty ("id", id); r->setProperty ("name", q->getName (64));
                r->setProperty ("value", q->getCurrentValueAsText() + unit); r->setProperty ("def", q->getText (q->getDefaultValue(), 32) + unit);
                rows.add (juce::var (r.get()));
            }
        }
    juce::DynamicObject::Ptr o = new juce::DynamicObject();
    o->setProperty ("module", moduleKey); o->setProperty ("name", tsDisplayName());
    o->setProperty ("track", rackSlot >= 0 ? rackLinkBus->slots[(size_t) rackSlot].trackName : juce::String());
    o->setProperty ("values", juce::var (vals.get())); o->setProperty ("rows", rows);
    return juce::var (o.get());
}

static const char* tsClipHeader = "BilletAudioWorks/TheSolution/Settings 1";

juce::String SolutionAudioProcessor::tsCopyText() const { return juce::String (tsClipHeader) + "\n" + juce::JSON::toString (tsSettingsJson (false), true); }

int SolutionAudioProcessor::tsApplySettings (const juce::var& values, const juce::String& label)
{
    std::map<juce::String, float> real;
    if (auto* o = values.getDynamicObject())
        for (auto& p : o->getProperties())
            if (! tsSkipped (p.name.toString()) && apvts.getParameter (p.name.toString()) != nullptr) real[p.name.toString()] = (float) (double) p.value;
    if (real.empty()) return 0;
    applyLabelledValues (real, label);
    return (int) real.size();
}

int SolutionAudioProcessor::tsPasteText (const juce::String& text, juce::String& error)
{
    if (! text.trimStart().startsWith (tsClipHeader)) { error = "The clipboard doesn't hold Solution settings - press Copy settings in a Solution plug-in first."; return 0; }
    const auto v = juce::JSON::parse (text.fromFirstOccurrenceOf ("\n", false, false));
    const auto mod = v.getProperty ("module", {}).toString();
    if (mod != moduleKey) { error = "Those settings are from " + v.getProperty ("name", mod).toString() + " - paste them into " + v.getProperty ("name", mod).toString() + "."; return 0; }
    const int n = tsApplySettings (v.getProperty ("values", {}), "Paste settings");
    if (n == 0) error = "Nothing to paste.";
    return n;
}

juce::var SolutionAudioProcessor::tsPeers() const
{
    juce::Array<juce::var> list;
    for (int i = 0; i < SolutionDSP::RackLinkBus::maxSlots; ++i)
    {
        const auto& sl = rackLinkBus->slots[(size_t) i];
        if (i == rackSlot || ! sl.active.load() || sl.moduleId.load() != (int) moduleId) continue;
        juce::DynamicObject::Ptr o = new juce::DynamicObject();
        o->setProperty ("slot", i); o->setProperty ("name", sl.trackName.isNotEmpty() ? sl.trackName : tsDisplayName() + " " + juce::String (i + 1));
        o->setProperty ("group", sl.tsGroup.load());
        list.add (juce::var (o.get()));
    }
    return list;
}

int SolutionAudioProcessor::tsSendTo (const juce::Array<int>& slots)
{
    const auto json = juce::JSON::toString (tsSettingsJson (false), true);
    const auto me = rackSlot >= 0 ? rackLinkBus->slots[(size_t) rackSlot].trackName : juce::String();
    int n = 0;
    for (int s : slots)
    {
        if (s == rackSlot || ! juce::isPositiveAndBelow (s, SolutionDSP::RackLinkBus::maxSlots)) continue;
        auto& sl = rackLinkBus->slots[(size_t) s];
        if (! sl.active.load() || sl.moduleId.load() != (int) moduleId) continue;
        sl.tsSettingsInbox = json; sl.tsSettingsFrom = me.isNotEmpty() ? me : tsDisplayName();
        ++n;
    }
    return n;
}

void SolutionAudioProcessor::tsSetGroup (int g)
{
    g = juce::jlimit (0, 4, g);
    if (rackSlot >= 0) rackLinkBus->slots[(size_t) rackSlot].tsGroup.store (g);
    apvts.state.setProperty ("tsGroup", g, nullptr);
}

void SolutionAudioProcessor::tsPersonMoved (const juce::String& id, float fromNorm, float toNorm)
{
    if (std::abs (toNorm - fromNorm) < 1e-7f) return;
    tsRec.note (id, fromNorm, toNorm, juce::Time::getMillisecondCounterHiRes());
    const int g = tsGetGroup();
    if (g <= 0 || tsSkipped (id)) return;
    for (int i = 0; i < SolutionDSP::RackLinkBus::maxSlots; ++i)
    {
        auto& sl = rackLinkBus->slots[(size_t) i];
        if (i != rackSlot && sl.active.load() && sl.moduleId.load() == (int) moduleId && sl.tsGroup.load() == g)
            sl.tsRelInbox.emplace_back (id, toNorm - fromNorm);
    }
}

void SolutionAudioProcessor::tsRecStart() { tsRec.start (juce::Time::getMillisecondCounterHiRes()); }

juce::File SolutionAudioProcessor::tsActionsFolder()
{
    const auto& o = SolutionTime::Roster::folderOverride();            // tests keep everything in one temp folder
    return o != juce::File() ? o.getChildFile ("Actions") : SolutionVendor::userFolder ("Actions");
}

juce::var SolutionAudioProcessor::tsRecStop (const juce::String& name)
{
    tsRec.stop();
    if (tsRec.steps.empty()) return {};
    auto nm = juce::File::createLegalFileName (name.trim()).substring (0, 60);
    if (nm.isEmpty()) nm = "Action " + juce::Time::getCurrentTime().formatted ("%Y-%m-%d %H.%M.%S");
    auto v = SolutionTime::ActionRecorder::toVar (tsRec.steps, nm, moduleKey);
    tsActionsFolder().createDirectory();
    tsActionsFolder().getChildFile (nm + ".json").replaceWithText (juce::JSON::toString (v, true));
    return v;
}

juce::var SolutionAudioProcessor::tsActionsList() const
{
    juce::Array<juce::var> list;
    for (auto& f : tsActionsFolder().findChildFiles (juce::File::findFiles, false, "*.json"))
    {
        auto v = juce::JSON::parse (f); if (! v.isObject()) continue;
        juce::DynamicObject::Ptr o = new juce::DynamicObject();
        o->setProperty ("name", v.getProperty ("name", f.getFileNameWithoutExtension())); o->setProperty ("module", v.getProperty ("module", {}));
        o->setProperty ("same", v.getProperty ("module", {}).toString() == moduleKey);
        o->setProperty ("steps", v.getProperty ("steps", {}).size());
        list.add (juce::var (o.get()));
    }
    return list;
}

int SolutionAudioProcessor::tsPlayAction (const juce::var& action, bool relative, bool inTime)
{
    auto steps = SolutionTime::ActionRecorder::fromVar (action);
    steps.erase (std::remove_if (steps.begin(), steps.end(), [this] (const SolutionTime::ActionStep& s) { return apvts.getParameter (s.id) == nullptr; }), steps.end());
    if (steps.empty()) return 0;
    if (inTime) { tsPlay = { steps, 0, juce::Time::getMillisecondCounterHiRes(), relative }; return (int) steps.size(); }
    std::map<juce::String, float> cur;
    for (auto& s : steps) if (auto* q = apvts.getParameter (s.id)) cur[s.id] = q->getValue();
    const auto out = SolutionTime::ActionRecorder::result (steps, cur, relative);
    applyHistoryValues (out, "Action: " + action.getProperty ("name", "replay").toString());
    return (int) out.size();
}

void SolutionAudioProcessor::tsPlaybackTick()
{
    const double now = juce::Time::getMillisecondCounterHiRes();
    while (tsPlay.next < tsPlay.steps.size() && now - tsPlay.t0 >= tsPlay.steps[tsPlay.next].tMs)
    {
        const auto& s = tsPlay.steps[tsPlay.next++];
        if (auto* q = apvts.getParameter (s.id))
        {
            const float v = tsPlay.relative ? juce::jlimit (0.0f, 1.0f, q->getValue() + (s.to - s.from)) : s.to;
            q->beginChangeGesture(); q->setValueNotifyingHost (v); q->endChangeGesture();
        }
    }
}

juce::StringArray SolutionAudioProcessor::tsTodo() const
{
    juce::StringArray out;
    const auto v = juce::JSON::parse (apvts.state.getProperty ("tsTodo").toString());
    if (auto* a = v.getArray())
        for (auto& x : *a) out.add (x.toString());
    return out;
}

void SolutionAudioProcessor::tsSetTodo (const juce::StringArray& items, bool shareWithSession)
{
    juce::Array<juce::var> arr; for (auto& x : items) if (x.trim().isNotEmpty()) arr.add (x.trim().substring (0, 300));
    apvts.state.setProperty ("tsTodo", juce::JSON::toString (juce::var (arr), true), nullptr);
    tsPublish (true);
    if (! shareWithSession) return;
    juce::DynamicObject::Ptr m = new juce::DynamicObject(); m->setProperty ("type", "todo"); m->setProperty ("items", arr);
    for (auto& v : SolutionTime::Roster::live (tsRosterFolder()))
        if (v.getProperty ("uid", {}).toString() != tsUidStr) SolutionTime::Roster::post (tsRosterFolder(), v.getProperty ("uid", {}).toString(), juce::var (m.get()));
}

juce::File SolutionAudioProcessor::tsRosterFolder()
{
    const auto& o = SolutionTime::Roster::folderOverride();
    return o != juce::File() ? o.getChildFile ("Live") : SolutionVendor::userFolder ("Settings").getChildFile ("Live");
}

void SolutionAudioProcessor::tsPublish (bool)
{
    if (isMeasurementCopy) return;
    auto v = tsSettingsJson (false);
    auto* o = v.getDynamicObject();
    o->setProperty ("uid", tsUidStr);
    o->setProperty ("host", juce::File::getSpecialLocation (juce::File::currentExecutableFile).getFileNameWithoutExtension());
    o->setProperty ("notes", tsNotes());
    juce::Array<juce::var> todo; for (auto& x : tsTodo()) todo.add (x); o->setProperty ("todo", todo);
    SolutionTime::Roster::publish (tsRosterFolder(), tsUidStr, juce::JSON::toString (v, true), tsLastPublished);
}

void SolutionAudioProcessor::tsPollInbox()
{
    if (isMeasurementCopy) return;
    for (auto& m : SolutionTime::Roster::take (tsRosterFolder(), tsUidStr))
    {
        const auto type = m.getProperty ("type", {}).toString();
        if (type == "todo") { juce::StringArray items; if (auto* a = m.getProperty ("items", {}).getArray()) for (auto& x : *a) items.add (x.toString()); tsSetTodo (items, false); }
        else if (type == "apply") tsApplySettings (m.getProperty ("values", {}), m.getProperty ("label", "Session template").toString());
        else if (type == "atmos")
        {   // Send to Atmos from another track: record while the DAW plays / hand the recording over / drop it
            const auto cmd = m.getProperty ("cmd", {}).toString();
            if (cmd == "arm" && atmosPhase == 0) atmosMember = atmosArmHere (juce::File (m.getProperty ("folder", {}).toString()));
            else if ((cmd == "stop" || cmd == "cancel") && atmosMember) { atmosFinishHere (cmd == "stop"); atmosMember = false; }
        }
    }
}

std::vector<SolutionTime::RecallEntry> SolutionAudioProcessor::tsRecallEntries()
{
    tsPublish (true);
    auto live = SolutionTime::Roster::live (tsRosterFolder());
    bool haveMe = false; for (auto& v : live) if (v.getProperty ("uid", {}).toString() == tsUidStr) haveMe = true;
    if (! haveMe) { auto me = tsSettingsJson (false); me.getDynamicObject()->setProperty ("uid", tsUidStr); me.getDynamicObject()->setProperty ("notes", tsNotes());
                    juce::Array<juce::var> todo; for (auto& x : tsTodo()) todo.add (x); me.getDynamicObject()->setProperty ("todo", todo); live.add (me); }
    std::vector<SolutionTime::RecallEntry> out;
    for (auto& v : live)
    {
        SolutionTime::RecallEntry e;
        e.module = v.getProperty ("name", v.getProperty ("module", {})).toString(); e.track = v.getProperty ("track", {}).toString();
        e.host = v.getProperty ("host", {}).toString(); e.notes = v.getProperty ("notes", {}).toString();
        if (auto* rows = v.getProperty ("rows", {}).getArray())
            for (auto& r : *rows) e.rows.push_back ({ r.getProperty ("name", {}).toString(), r.getProperty ("value", {}).toString(), r.getProperty ("def", {}).toString() });
        if (auto* t = v.getProperty ("todo", {}).getArray()) for (auto& x : *t) e.todo.add (x.toString());
        out.push_back (std::move (e));
    }
    std::sort (out.begin(), out.end(), [] (const SolutionTime::RecallEntry& a, const SolutionTime::RecallEntry& b)
               { return a.track.compareNatural (b.track) < 0 || (a.track == b.track && a.module < b.module); });
    return out;
}

juce::File SolutionAudioProcessor::tsRecallFolder()
{
    return juce::File::getSpecialLocation (juce::File::userDocumentsDirectory).getChildFile (SolutionVendor::name).getChildFile ("Recall Sheets");
}

juce::File SolutionAudioProcessor::tsExportRecall (juce::File folder)
{
    if (folder == juce::File()) folder = tsRecallFolder();
    const auto entries = tsRecallEntries(); const auto now = juce::Time::getCurrentTime();
    const juce::String title = "Session " + now.formatted ("%d %b %Y");
    folder.createDirectory();
    const auto html = folder.getNonexistentChildFile ("Recall sheet " + now.formatted ("%Y-%m-%d %H.%M"), ".html");
    if (! html.replaceWithText (SolutionTime::recallHtml (entries, title, now))) return {};
    html.withFileExtension ("txt").replaceWithText (SolutionTime::recallText (entries, title, now));
    return html;
}

juce::File SolutionAudioProcessor::tsTemplatesFolder()
{
    const auto& o = SolutionTime::Roster::folderOverride();
    return o != juce::File() ? o.getChildFile ("Session Templates") : SolutionVendor::userFolder ("Session Templates");
}

juce::StringArray SolutionAudioProcessor::tsTemplateList() const
{
    juce::StringArray out;
    for (auto& f : tsTemplatesFolder().findChildFiles (juce::File::findFiles, false, "*.json")) out.add (f.getFileNameWithoutExtension());
    out.sortNatural();
    return out;
}

juce::File SolutionAudioProcessor::tsSaveTemplate (const juce::String& name)
{
    auto nm = juce::File::createLegalFileName (name.trim()).substring (0, 60);
    if (nm.isEmpty()) return {};
    tsPublish (true);
    auto live = SolutionTime::Roster::live (tsRosterFolder());
    bool haveMe = false; for (auto& v : live) if (v.getProperty ("uid", {}).toString() == tsUidStr) haveMe = true;
    if (! haveMe) live.add (tsSettingsJson (false));
    juce::Array<juce::var> inst;
    for (auto& v : live)
    {
        juce::DynamicObject::Ptr o = new juce::DynamicObject();
        for (auto* k : { "module", "name", "track", "values" }) o->setProperty (k, v.getProperty (k, {}));
        inst.add (juce::var (o.get()));
    }
    juce::DynamicObject::Ptr t = new juce::DynamicObject();
    t->setProperty ("name", nm); t->setProperty ("saved", juce::Time::getCurrentTime().toISO8601 (true)); t->setProperty ("instances", inst);
    tsTemplatesFolder().createDirectory();
    const auto f = tsTemplatesFolder().getChildFile (nm + ".json");
    return f.replaceWithText (juce::JSON::toString (juce::var (t.get()), true)) ? f : juce::File();
}

int SolutionAudioProcessor::tsLoadTemplate (const juce::String& name, juce::StringArray& missed)
{
    const auto t = juce::JSON::parse (tsTemplatesFolder().getChildFile (juce::File::createLegalFileName (name) + ".json"));
    auto* inst = t.getProperty ("instances", {}).getArray(); if (inst == nullptr) return 0;
    tsPublish (true);
    auto live = SolutionTime::Roster::live (tsRosterFolder());
    bool haveMe = false; for (auto& v : live) if (v.getProperty ("uid", {}).toString() == tsUidStr) haveMe = true;
    if (! haveMe) { auto me = tsSettingsJson (false); me.getDynamicObject()->setProperty ("uid", tsUidStr); live.add (me); }
    const auto pick = SolutionTime::matchTemplate (*inst, live);
    std::vector<bool> used ((size_t) inst->size(), false);
    int n = 0;
    const auto label = "Template: " + t.getProperty ("name", name).toString();
    for (int i = 0; i < live.size(); ++i)
    {
        const int j = pick[(size_t) i]; if (j < 0) continue;
        used[(size_t) j] = true; ++n;
        const auto uid = live[i].getProperty ("uid", {}).toString();
        if (uid == tsUidStr) tsApplySettings ((*inst)[j].getProperty ("values", {}), label);
        else
        {
            juce::DynamicObject::Ptr m = new juce::DynamicObject(); m->setProperty ("type", "apply"); m->setProperty ("label", label);
            m->setProperty ("values", (*inst)[j].getProperty ("values", {}));
            SolutionTime::Roster::post (tsRosterFolder(), uid, juce::var (m.get()));
        }
    }
    for (int j = 0; j < inst->size(); ++j)
        if (! used[(size_t) j]) missed.add ((*inst)[j].getProperty ("track", "(unnamed)").toString() + " (" + (*inst)[j].getProperty ("name", {}).toString() + ")");
    return n;
}

void SolutionAudioProcessor::tsSmartStart (double seconds)
{
    smartWant = juce::jlimit (2.0, 15.0, seconds);
    smartL.clear(); smartR.clear(); smartSug = {}; smartFeat = {};
    smartState = 1; smartStarted = juce::Time::getMillisecondCounter();
    smartTap.setEnabled (true);
}

void SolutionAudioProcessor::tsSmartAnalyseNow()
{
    if (smartState != 1) return;                                       // already done (or never started)
    const double fs = getSampleRate() > 0 ? getSampleRate() : 48000.0;
    smartTap.drain ([this] (const float* l, const float* r, int n)
    {
        double e = 0; for (int i = 0; i < n; ++i) e += 0.5 * ((double) l[i] * l[i] + (double) r[i] * r[i]);
        if (n > 0 && 10.0 * std::log10 (e / n + 1e-20) < -70.0) return;          // only the part where the track plays counts
        smartL.insert (smartL.end(), l, l + n); smartR.insert (smartR.end(), r, r + n);
    });
    if (smartL.size() < (size_t) (fs * 0.5)) { smartTap.setEnabled (false); smartState = 3; return; }
    smartTap.setEnabled (false);
    smartFeat = SolutionTime::analyse (smartL.data(), smartR.data(), (int) smartL.size(), fs);
    smartSug = SolutionTime::suggest (tsShortKey(), smartFeat);
    smartState = 2;
    smartL.clear(); smartL.shrink_to_fit(); smartR.clear(); smartR.shrink_to_fit();
}

void SolutionAudioProcessor::tsSmartPoll()
{
    if (smartState != 1) return;
    const double fs = getSampleRate() > 0 ? getSampleRate() : 48000.0;
    smartTap.drain ([this] (const float* l, const float* r, int n)
    {
        double e = 0; for (int i = 0; i < n; ++i) e += 0.5 * ((double) l[i] * l[i] + (double) r[i] * r[i]);
        if (n > 0 && 10.0 * std::log10 (e / n + 1e-20) < -70.0) return;
        smartL.insert (smartL.end(), l, l + n); smartR.insert (smartR.end(), r, r + n);
    });
    const bool enough = smartL.size() >= (size_t) (smartWant * fs);
    const bool timedOut = juce::Time::getMillisecondCounter() - smartStarted > (juce::uint32) ((smartWant + 30.0) * 1000.0);
    if (enough || timedOut) tsSmartAnalyseNow();
}

juce::var SolutionAudioProcessor::tsSmartJson() const
{
    juce::DynamicObject::Ptr o = new juce::DynamicObject();
    const double fs = getSampleRate() > 0 ? getSampleRate() : 48000.0;
    o->setProperty ("state", smartState);
    o->setProperty ("progress", smartState == 1 ? juce::jlimit (0.0, 1.0, smartL.size() / (smartWant * fs)) : (smartState == 2 ? 1.0 : 0.0));
    if (smartState == 2)
    {
        o->setProperty ("heard", smartSug.heard); o->setProperty ("preset", smartSug.preset);
        juce::Array<juce::var> why; for (auto& w : smartSug.why) why.add (w); o->setProperty ("why", why);
        juce::DynamicObject::Ptr v = new juce::DynamicObject(); for (auto& [id, x] : smartSug.values) v->setProperty (id, x); o->setProperty ("values", juce::var (v.get()));
        o->setProperty ("rms", smartFeat.rmsDb); o->setProperty ("crest", smartFeat.crestDb); o->setProperty ("low", smartFeat.lowShare); o->setProperty ("high", smartFeat.highShare);
        o->setProperty ("width", smartFeat.width); o->setProperty ("dyn", smartFeat.dynamicsDb);
    }
    return juce::var (o.get());
}

int SolutionAudioProcessor::tsSmartAccept()
{
    if (smartState != 2) return 0;
    auto vals = PresetManager::factoryValues (smartSug.preset);
    for (auto& [id, v] : smartSug.values) vals[id] = v;
    std::map<juce::String, float> use;
    for (auto& [id, v] : vals) if (apvts.getParameter (id) != nullptr) use[id] = v;
    smartState = 0;
    if (use.empty()) return 0;
    applyLabelledValues (use, "Smart start" + (smartSug.preset.isNotEmpty() ? ": " + smartSug.preset : juce::String()));
    return (int) use.size();
}

std::map<juce::String, float> SolutionAudioProcessor::tsSceneValues() const
{
    std::map<juce::String, float> v;
    for (auto& [id, x] : cueableValues())
        if (! tsSkipped (id)) if (auto* q = apvts.getParameter (id); q != nullptr && std::abs (x - q->getDefaultValue()) > 1e-4f) v[id] = x;
    return v;
}

int SolutionAudioProcessor::tsAddScene (const juce::String& name, int startBar, int endBar)
{
    SolutionTime::Scene s; s.startBar = std::max (1, startBar); s.endBar = std::max (s.startBar, endBar);
    s.name = name.trim().isNotEmpty() ? name.trim().substring (0, 40) : "Section " + juce::String ((int) tsScenes.scenes.size() + 1);
    s.values = tsSceneValues();
    const int start = s.startBar;
    const bool first = tsScenes.scenes.empty();
    tsScenes.add (std::move (s)); tsSaveScenes(); tsSceneLast.clear();
    if (first) tsSetScenesOn (true);                 // the first scene you add switches scenes on
    return tsScenes.indexAtBar (start);
}

void SolutionAudioProcessor::tsRemoveScene (int i) { tsScenes.removeAt (i); tsSaveScenes(); tsSceneLast.clear(); }

void SolutionAudioProcessor::tsUpdateScene (int i)
{
    if (! juce::isPositiveAndBelow (i, (int) tsScenes.scenes.size())) return;
    tsScenes.scenes[(size_t) i].values = tsSceneValues(); tsScenes.resetPlayback(); tsSaveScenes(); tsSceneLast.clear();
}

juce::var SolutionAudioProcessor::tsScenesJson() const
{
    juce::Array<juce::var> list;
    for (auto& s : tsScenes.scenes)
    {
        juce::DynamicObject::Ptr o = new juce::DynamicObject();
        o->setProperty ("start", s.startBar); o->setProperty ("end", s.endBar); o->setProperty ("name", s.name); o->setProperty ("controls", (int) s.values.size());
        list.add (juce::var (o.get()));
    }
    juce::DynamicObject::Ptr r = new juce::DynamicObject();
    const int bar = SolutionTime::SceneList::barAt (hostPpq.load(), hostBeatsPerBar.load());
    r->setProperty ("scenes", list); r->setProperty ("on", tsScenesOn()); r->setProperty ("glide", tsGlide());
    r->setProperty ("bar", bar); r->setProperty ("active", tsScenes.indexAtBar (bar)); r->setProperty ("playing", hostPlaying.load());
    return juce::var (r.get());
}

void SolutionAudioProcessor::tsScenesTick()
{
    if (! tsScenesOn() || tsScenes.scenes.empty() || ! hostPlaying.load()) { if (! hostPlaying.load()) { tsScenes.resetPlayback(); tsSceneLast.clear(); } return; }
    std::map<juce::String, float> current, defaults, out;
    for (auto& [id, x] : cueableValues()) if (! tsSkipped (id)) { current[id] = x; defaults[id] = apvts.getParameter (id)->getDefaultValue(); }
    if (tsScenes.evaluate (hostPpq.load(), hostBeatsPerBar.load(), tsGlide(), current, defaults, out) < 0) return;
    for (auto& [id, v] : out)
    {
        auto last = tsSceneLast.find (id);
        if (last != tsSceneLast.end() && std::abs (last->second - v) < 1e-6f) continue;     // nothing new: your own tweaks inside a section stay
        tsSceneLast[id] = v;
        if (auto* q = apvts.getParameter (id); q != nullptr && std::abs (q->getValue() - v) > 1e-5f) q->setValueNotifyingHost (v);
    }
}

juce::var SolutionAudioProcessor::tsStateJson()
{
    juce::DynamicObject::Ptr o = new juce::DynamicObject();
    o->setProperty ("module", moduleKey); o->setProperty ("name", tsDisplayName());
    o->setProperty ("group", tsGetGroup()); o->setProperty ("peers", tsPeers());
    o->setProperty ("recording", tsRec.recording); o->setProperty ("recSteps", (int) tsRec.steps.size());
    o->setProperty ("playing", tsPlay.next < tsPlay.steps.size());
    o->setProperty ("notes", tsNotes());
    juce::Array<juce::var> todo; for (auto& x : tsTodo()) todo.add (x); o->setProperty ("todo", todo);
    o->setProperty ("actions", tsActionsList());
    juce::Array<juce::var> tl; for (auto& x : tsTemplateList()) tl.add (x); o->setProperty ("templates", tl);
    o->setProperty ("scenes", tsScenesJson()); o->setProperty ("smart", tsSmartJson());
    o->setProperty ("sessionCount", SolutionTime::Roster::live (tsRosterFolder()).size());
    o->setProperty ("recallFolder", tsRecallFolder().getFullPathName());
    return juce::var (o.get());
}

//==============================================================================
// The Crate session tools (4 Dec 2026, part 2): automix, DJ controller mapping, library import, hum search,
// never miss a take, blind beat battle, artist cue mix, lyrics.

// ---- DJ automix
juce::String SolutionAudioProcessor::crateAutomix (const juce::var& args)
{
    if (! isCrate()) return "This isn't The Crate";
    auto& am = crateDj.automix;
    if (args.hasProperty ("bars")) am.bars.store (juce::jlimit (1, 32, (int) args.getProperty ("bars", 8)));
    if (args.hasProperty ("playBars")) am.playBars.store (juce::jlimit (8, 256, (int) args.getProperty ("playBars", 32)));
    if (auto* q = args.getProperty ("queue", {}).getArray())
    {
        crateAutoQueue.clear(); for (auto& p : *q) if (p.toString().isNotEmpty()) crateAutoQueue.add (p.toString());
        crateAutoIdx = 0;
        if (am.on.load()) for (int k = 0; k < 2; ++k) if (crateDjDeck[(size_t) k] != nullptr && crateAutoQueue.contains (crateDjDeck[(size_t) k]->path)) crateAutoIdx = juce::jmax (crateAutoIdx, crateAutoQueue.indexOf (crateDjDeck[(size_t) k]->path) + 1);
    }
    if (! args.hasProperty ("on")) return am.on.load() ? "OK:Automix updated" : juce::String();
    const bool on = (bool) args.getProperty ("on", false);
    if (on == am.on.load()) return {};
    if (on)
    {
        if (! crateDjOn.load()) return "Automix runs on the DJ decks - switch to the DJ view first (Tab)";
        const bool anyDeck = crateDjDeck[0] != nullptr || crateDjDeck[1] != nullptr;
        if (crateAutoQueue.isEmpty() && ! anyDeck) return "Automix needs beats: pick a queue (your shortlist, or the beats in the list)";
        if (crateLib == nullptr) crateLib = std::make_unique<SolutionDSP::Crate::Library>();
        for (int k = 0; k < 2; ++k) if (crateDjDeck[(size_t) k] != nullptr && crateAutoQueue.contains (crateDjDeck[(size_t) k]->path)) crateAutoIdx = juce::jmax (crateAutoIdx, crateAutoQueue.indexOf (crateDjDeck[(size_t) k]->path) + 1);
        crateAutoLoading = false;
        am.on.store (true);
        return "OK:Automix on - " + juce::String (crateAutoQueue.size()) + " beats in the queue, " + juce::String (am.bars.load()) + "-bar blends on the phrase";
    }
    // off: hand the mixer back exactly where automix left it (no jumps)
    auto setReal = [this] (const char* id, float v) { if (auto* q = apvts.getParameter (id)) { q->beginChangeGesture(); q->setValueNotifyingHost (q->convertTo0to1 (juce::jlimit (q->getNormalisableRange().start, q->getNormalisableRange().end, v))); q->endChangeGesture(); } };
    setReal ("dj_xfade", am.xf.load());
    setReal ("dj_a_lo", am.lo[0].load()); setReal ("dj_b_lo", am.lo[1].load());
    setReal ("dj_a_filter", am.filt[0].load()); setReal ("dj_b_filter", am.filt[1].load());
    const int live = am.live.load();
    if (live >= 0 && crateDjDeck[(size_t) live] != nullptr && crateDjDeck[(size_t) live]->a.bpm > 0)
        setReal (live == 0 ? "dj_a_pitch" : "dj_b_pitch", (float) ((am.bpm.load() / crateDjDeck[(size_t) live]->a.bpm - 1.0) * 100.0));
    am.on.store (false);
    return "OK:Automix off - the decks and the mixer are yours (nothing jumped)";
}

void SolutionAudioProcessor::crateAutomixTick()
{
    auto& am = crateDj.automix;
    if (! am.on.load() || ! crateDjOn.load()) return;
    const int live = am.live.load();
    int free = live >= 0 ? 1 - live : (crateDjDeck[0] == nullptr ? 0 : crateDjDeck[1] == nullptr ? 1 : 0);
    if (crateAutoLoading)
    {   // waiting for the decode: done once the deck's serial moved (or give up after ~20 s)
        if (crateDj.ctl[0].loadSerial.load() != crateAutoSerial[0] || crateDj.ctl[1].loadSerial.load() != crateAutoSerial[1] || ++crateAutoWait > 100) crateAutoLoading = false;
        return;
    }
    if (! am.needNext.load() && live >= 0) return;
    if (live < 0 && crateDj.ctl[(size_t) free].beat.load() != nullptr && crateDj.ctl[(size_t) free].playing.load()) return;
    if (crateAutoIdx >= crateAutoQueue.size()) return;                 // queue done: the last track plays out
    const auto path = crateAutoQueue[crateAutoIdx++];
    if (! juce::File (path).existsAsFile()) return;
    crateAutoSerial = { crateDj.ctl[0].loadSerial.load(), crateDj.ctl[1].loadSerial.load() };
    crateAutoLoading = true; crateAutoWait = 0;
    juce::DynamicObject::Ptr a = new juce::DynamicObject(); a->setProperty ("cmd", "load"); a->setProperty ("deck", free); a->setProperty ("path", path);
    crateDjCommand (juce::var (a.get()));
}

juce::var SolutionAudioProcessor::crateAutomixState() const
{
    const auto& am = crateDj.automix;
    auto* o = new juce::DynamicObject();
    o->setProperty ("on", am.on.load()); o->setProperty ("bars", am.bars.load()); o->setProperty ("playBars", am.playBars.load());
    o->setProperty ("live", am.live.load()); o->setProperty ("progress", am.progress.load()); o->setProperty ("transitions", am.transitions.load());
    o->setProperty ("startBar", std::floor (am.startBeat.load() / 4.0) + 1); o->setProperty ("liveBar", std::floor (am.liveBeat.load() / 4.0) + 1);
    o->setProperty ("bpm", std::round (am.bpm.load() * 10.0) / 10.0);
    o->setProperty ("queued", crateAutoQueue.size()); o->setProperty ("next", crateAutoIdx);
    o->setProperty ("nextName", crateAutoIdx < crateAutoQueue.size() ? juce::File (crateAutoQueue[crateAutoIdx]).getFileNameWithoutExtension() : juce::String());
    return juce::var (o);
}

// ---- DJ controller mapping
juce::File SolutionAudioProcessor::crateControllerFolder() { return SolutionVendor::userFolder ("Crate").getChildFile ("Controllers"); }

void SolutionAudioProcessor::crateMidiApply()
{
    const int next = 1 - crateMidiActive.load();
    crateMidiTables[(size_t) next] = crateMidiMap.build();
    crateMidiActive.store (next, std::memory_order_release);
    apvts.state.setProperty ("crateDjMidi", juce::JSON::toString (crateMidiMap.toVar(), true), nullptr);
}

void SolutionAudioProcessor::crateDjHotFrom (int deck)
{
    SolutionDSP::Crate::Entry e;
    const auto b = crateDjDeck[(size_t) deck];
    const bool ok = b != nullptr && crateLib != nullptr && crateLib->find (b->path, e);
    for (int i = 0; i < 4; ++i) crateDjHot[(size_t) deck][(size_t) i].store (ok ? e.cues[(size_t) i] : -1.0f);
}

// audio thread: MIDI from a DJ controller -> the decks / mixer (no allocation; load + automix go to the message thread)
void SolutionAudioProcessor::crateMidiIn (const juce::MidiBuffer& midi, int numSamples)
{
    using M = SolutionDSP::Crate::DjMidiMap;
    for (int k = 0; k < 2; ++k)
        if (crateJogHold[(size_t) k] > 0 && (crateJogHold[(size_t) k] -= numSamples) <= 0) { crateJogHold[(size_t) k] = 0; crateDj.ctl[(size_t) k].bend.store (0); }
    if (midi.isEmpty()) return;
    const auto& tb = crateMidiTables[(size_t) crateMidiActive.load (std::memory_order_acquire)];
    const auto& T = M::targets();
    for (const auto meta : midi)
    {
        const auto msg = meta.getMessage();
        int kind = -1, num = 0, val = 0;
        if (msg.isController()) { kind = 0; num = msg.getControllerNumber(); val = msg.getControllerValue(); }
        else if (msg.isNoteOn()) { kind = 1; num = msg.getNoteNumber(); val = msg.getVelocity(); }
        else if (msg.isNoteOff()) { kind = 1; num = msg.getNoteNumber(); val = 0; }
        else continue;
        const int ch = msg.getChannel(), packed = (kind << 16) | (ch << 8) | num;
        if (kind == 0 || val > 0) { crateMidiLastMsg.store (packed); crateMidiSeenCount.fetch_add (1); }
        if (crateMidiLearnTarget.load() >= 0 && (kind == 0 || val > 0)) { crateMidiLearned.store (packed); crateMidiLearnTarget.store (-1); continue; }
        if (! crateMidiOn.load (std::memory_order_relaxed)) continue;
        const int ti = M::lookup (tb, kind, ch, num);
        if (ti < 0 || ti >= (int) T.size()) continue;
        const auto& t = T[(size_t) ti];
        const bool press = kind == 1 ? val > 0 : val >= 64;
        if (t.kind == M::absolute)
        {
            if (auto* prm = apvts.getParameter (t.param)) prm->setValueNotifyingHost (M::toNorm (val, prm->getDefaultValue()));
            continue;
        }
        if (ti < 38)
        {   // a deck control
            const int k = ti / 19, li = ti % 19; auto& c = crateDj.ctl[(size_t) k];
            if (li == 12)
            {   // jog: playing = bend while it turns, stopped = move through the track
                const int steps = M::relSteps (val); if (steps == 0) continue;
                if (c.playing.load()) { c.bend.store (steps > 0 ? 1 : -1); crateJogHold[(size_t) k] = (int) (0.08 * juce::jmax (1.0, preparedSampleRate)); }
                else c.seekTo.store (juce::jmax (0.0, c.pos.load() + steps * 0.02));
                continue;
            }
            if (li == 10 || li == 11) { c.bend.store (press ? (li == 10 ? -1 : 1) : 0); continue; }
            if (! press) continue;
            switch (li)
            {
                case 0: c.playing.store (! c.playing.load()); break;
                case 1: { c.playing.store (false); const auto* b = c.beat.load(); c.seekTo.store (b != nullptr ? juce::jmax (0.0, b->a.downbeatSec) : 0.0); break; }
                case 2: { const bool on = ! c.sync.load(); c.sync.store (on); if (on && crateDj.master.load() == k) crateDj.master.store (1 - k); break; }
                case 3: c.loopBeats.store (c.looping.load() ? 0.0 : 4.0); c.loopSerial.fetch_add (1); break;
                case 5: c.fxOn.store (! c.fxOn.load()); break;
                case 6: case 7: case 8: case 9: { const float q = crateDjHot[(size_t) k][(size_t) (li - 6)].load(); if (q >= 0.0f) c.seekTo.store (q); break; }
                default: { int s1, n1, s2, n2; crateMidiFifo.prepareToWrite (1, s1, n1, s2, n2); if (n1 > 0) { crateMidiQ[(size_t) s1] = { ti, val }; crateMidiFifo.finishedWrite (1); } break; }
            }
            continue;
        }
        if (! press) continue;
        if (ti >= 41 && ti <= 48) { crateDj.padFire[ti - 41].store (true); continue; }
        int s1, n1, s2, n2; crateMidiFifo.prepareToWrite (1, s1, n1, s2, n2);
        if (n1 > 0) { crateMidiQ[(size_t) s1] = { ti, val }; crateMidiFifo.finishedWrite (1); }
    }
}

void SolutionAudioProcessor::crateMidiTick()
{
    using M = SolutionDSP::Crate::DjMidiMap;
    const int learned = crateMidiLearned.exchange (-1);
    if (learned >= 0 && crateMidiLearnFor.isNotEmpty())
    {
        crateMidiMap.bind ((learned >> 16) & 1, (learned >> 8) & 0xff, learned & 0xff, crateMidiLearnFor);
        if (crateMidiMap.name.isEmpty() || ! crateMidiMap.name.endsWith ("(edited)")) crateMidiMap.name = (crateMidiMap.name.isNotEmpty() ? crateMidiMap.name : juce::String ("My controller")) + " (edited)";
        crateMidiApply(); crateMidiOn.store (true); apvts.state.setProperty ("crateDjMidiOn", true, nullptr);
        crateError = "OK:Learned: " + crateMidiLearnFor + " = " + ((learned >> 16) & 1 ? "note " : "CC ") + juce::String (learned & 0xff) + " on channel " + juce::String ((learned >> 8) & 0xff);
        crateMidiLearnFor = {};
    }
    int s1, n1, s2, n2; crateMidiFifo.prepareToRead (crateMidiFifo.getNumReady(), s1, n1, s2, n2);
    std::vector<std::pair<int, int>> got;
    for (int i = 0; i < n1; ++i) got.push_back (crateMidiQ[(size_t) (s1 + i)]);
    for (int i = 0; i < n2; ++i) got.push_back (crateMidiQ[(size_t) (s2 + i)]);
    crateMidiFifo.finishedRead (n1 + n2);
    for (auto [ti, val] : got)
    {
        juce::ignoreUnused (val);
        const juce::String id (M::targets()[(size_t) ti].id);
        if (id.endsWith (".load"))
        {
            const int deck = id.startsWith ("a.") ? 0 : 1;
            if (crateNextUp.isEmpty()) { crateError = "Pick a beat first (it loads the beat marked next up)"; continue; }
            juce::DynamicObject::Ptr a = new juce::DynamicObject(); a->setProperty ("cmd", "load"); a->setProperty ("deck", deck); a->setProperty ("path", crateNextUp);
            crateDjCommand (juce::var (a.get()));
        }
        else if (id == "automix")
        {
            juce::DynamicObject::Ptr a = new juce::DynamicObject(); a->setProperty ("on", ! crateDj.automix.on.load());
            const auto r = crateAutomix (juce::var (a.get())); if (r.isNotEmpty()) crateError = r;
        }
    }
}

juce::String SolutionAudioProcessor::crateDjMidi (const juce::var& args)
{
    using M = SolutionDSP::Crate::DjMidiMap;
    if (! isCrate()) return "This isn't The Crate";
    const auto what = args.getProperty ("what", {}).toString();
    auto setOn = [this] (bool on) { crateMidiOn.store (on); apvts.state.setProperty ("crateDjMidiOn", on, nullptr); };
    if (what == "on" || what == "off")
    {
        if (what == "on" && crateMidiMap.bindings.empty()) { crateMidiMap = M::preset (0); crateMidiApply(); }
        setOn (what == "on");
        return what == "on" ? "OK:Controller on: " + crateMidiMap.name + " - route your controller's MIDI to this track (Standalone: Options > MIDI inputs)" : juce::String ("OK:Controller off");
    }
    if (what == "preset")
    {
        const int i = (int) args.getProperty ("index", 0);
        if (i < 0 || i >= M::presetNames().size()) return "No such layout";
        crateMidiMap = M::preset (i); crateMidiApply(); setOn (true);
        return "OK:Controller layout: " + crateMidiMap.name + " - if a control doesn't answer, MIDI-learn it";
    }
    if (what == "learn")
    {
        const auto t = args.getProperty ("target", {}).toString(); const int ti = M::targetIndex (t);
        if (ti < 0) return "Pick a DJ control to learn";
        crateMidiLearnFor = t; crateMidiLearned.store (-1); crateMidiLearnTarget.store (ti);
        return "OK:Move a knob, fader or button on your controller for: " + juce::String (M::targets()[(size_t) ti].name);
    }
    if (what == "cancelLearn") { crateMidiLearnTarget.store (-1); crateMidiLearnFor = {}; return "OK:MIDI learn cancelled"; }
    if (what == "unbind") { crateMidiMap.unbind (args.getProperty ("target", {}).toString()); crateMidiApply(); return "OK:Unmapped"; }
    if (what == "clear") { crateMidiMap = {}; crateMidiMap.name = "My controller"; crateMidiApply(); return "OK:Mapping cleared - MIDI-learn the controls you want"; }
    if (what == "save")
    {
        auto name = args.getProperty ("name", crateMidiMap.name).toString().replace ("(edited)", "").trim();
        if (name.isEmpty()) name = "My controller";
        crateMidiMap.name = name;
        const auto f = args.hasProperty ("path") ? juce::File (args.getProperty ("path", {}).toString()) : crateControllerFolder().getChildFile (juce::File::createLegalFileName (name) + ".json");
        if (! crateMidiMap.save (f)) return "Couldn't save " + f.getFullPathName();
        crateMidiApply();
        return "OK:Saved: " + f.getFileName() + " (Crate / Controllers)";
    }
    if (what == "load")
    {
        juce::File f (args.getProperty ("path", {}).toString());
        if (! f.existsAsFile()) f = crateControllerFolder().getChildFile (args.getProperty ("name", {}).toString() + ".json");
        M m; if (! M::load (f, m)) return "That isn't a controller mapping file";
        crateMidiMap = m; crateMidiApply(); setOn (true);
        return "OK:Controller mapping loaded: " + m.name + " (" + juce::String ((int) m.bindings.size()) + " controls)";
    }
    return "Unknown controller command";
}

juce::var SolutionAudioProcessor::crateDjMidiState() const
{
    using M = SolutionDSP::Crate::DjMidiMap;
    auto* o = new juce::DynamicObject();
    o->setProperty ("on", crateMidiOn.load()); o->setProperty ("name", crateMidiMap.name);
    o->setProperty ("learning", crateMidiLearnFor);
    const int last = crateMidiLastMsg.load();
    o->setProperty ("last", last < 0 ? juce::String() : juce::String ((last >> 16) & 1 ? "note " : "CC ") + juce::String (last & 0xff) + " ch " + juce::String ((last >> 8) & 0xff));
    o->setProperty ("seen", crateMidiSeenCount.load());
    juce::Array<juce::var> pre; for (auto& n : M::presetNames()) pre.add (n); o->setProperty ("presets", pre);
    juce::Array<juce::var> files; for (const auto& it : juce::RangedDirectoryIterator (crateControllerFolder(), false, "*.json")) files.add (it.getFile().getFileNameWithoutExtension()); o->setProperty ("files", files);
    juce::Array<juce::var> tg;
    for (auto& t : M::targets())
    {
        auto* x = new juce::DynamicObject(); x->setProperty ("id", t.id); x->setProperty ("name", t.name);
        juce::String b; for (auto& bd : crateMidiMap.bindings) if (bd.target == t.id) b = (bd.kind ? "note " : "CC ") + juce::String (bd.num) + (bd.ch ? " ch " + juce::String (bd.ch) : juce::String (" any ch"));
        x->setProperty ("bind", b); tg.add (juce::var (x));
    }
    o->setProperty ("targets", tg);
    return juce::var (o);
}

// ---- library import
juce::String SolutionAudioProcessor::crateImport (const juce::File& f)
{
    if (! isCrate()) return "This isn't The Crate";
    if (crateLib == nullptr) crateLib = std::make_unique<SolutionDSP::Crate::Library>();
    if (! f.exists()) return "That file isn't there";
    const auto r = crateLib->importPlaylist (f);
    if (r.found == 0) return "Couldn't find any of its tracks on this computer" + (r.missing > 0 ? " (" + juce::String (r.missing) + " listed, none found)" : juce::String()) + " - " + f.getFileName();
    juce::String m; m << "OK:Imported " << r.found << " track" << (r.found == 1 ? "" : "s") << " from " << f.getFileName() << " (" << r.format << ")";
    if (r.rated > 0) m << " · " << r.rated << " rated";
    if (r.cued > 0) m << " · " << r.cued << " with hot cues";
    if (r.missing > 0) m << " · " << r.missing << " not on this computer";
    if (r.crates > 0) m << " · filter by #pl-";
    return m;
}

// ---- hum / beatbox search
juce::String SolutionAudioProcessor::crateHum (const juce::var& args)
{
    if (! isCrate()) return "This isn't The Crate";
    const auto what = args.getProperty ("what", "record").toString();
    if (what == "cancel") { crateHumArmed.store (false); crateHumLen.store (0); crateHumFill.store (0); return "OK:Search recording cancelled"; }
    if (crateHumBusy.load()) return "Still searching - one moment";
    if (preparedSampleRate <= 0) return "The audio isn't running yet";
    const double sec = juce::jlimit (2.0, 15.0, (double) args.getProperty ("sec", 6.0));
    crateHumArmed.store (false);
    crateHumBuf.assign ((size_t) (sec * preparedSampleRate), 0.0f); crateHumFs = preparedSampleRate;
    crateHumFill.store (0); crateHumLen.store ((int) crateHumBuf.size()); crateHumResults = juce::var(); crateHumNote = {};
    crateHumArmed.store (true, std::memory_order_release);
    return "OK:Listening for " + juce::String ((int) sec) + " s - hum the melody or beatbox the drums into your mic";
}

void SolutionAudioProcessor::crateHumTick()
{
    if (crateHumArmed.load (std::memory_order_acquire) || crateHumBusy.load()) return;
    const int len = crateHumLen.load(); if (len <= 0 || crateHumFill.load (std::memory_order_acquire) < len) return;
    crateHumLen.store (0);
    if (crateLib == nullptr) return;
    auto x = std::make_shared<std::vector<float>> (crateHumBuf); const double fs = crateHumFs;
    crateHumBusy.store (true); crateHumProgress.store (0.0f);
    auto* lib = crateLib.get(); std::weak_ptr<bool> alive = crateAlive;
    lib->runJob ([this, lib, x, fs, alive]
    {
        using H = SolutionDSP::Crate::Hum;
        double peak = 0; for (auto v : *x) peak = juce::jmax (peak, (double) std::abs (v));
        const auto q = H::analyse (x->data(), (int) x->size(), fs);
        struct R { juce::String p, n; H::Score s; };
        std::vector<R> rs; juce::String note;
        if (peak < 0.003) note = "Nothing heard - is the mic on this track? Hum louder, or beatbox closer.";
        else
        {
            auto all = lib->entries(); int i = 0;
            for (auto& e : all)
            {
                if (alive.expired()) return;
                crateHumProgress.store ((float) ++i / (float) juce::jmax ((size_t) 1, all.size()));
                if (! e.analysed || e.a.bpm <= 0) continue;
                auto pr = H::fromString (e.humPrint);
                if (! pr.ok)
                {   // first search: fingerprint the beat once (kept in the index)
                    juce::String err; auto b = lib->decode (juce::File (e.path), err); if (b == nullptr) continue;
                    pr = H::fingerprint (b->audio, b->sampleRate, b->a.bpm, b->a.downbeatSec);
                    lib->setHumPrint (e.path, H::toString (pr), false);
                }
                rs.push_back ({ e.path, e.name, H::score (q, pr, e.a.bpm) });
            }
            lib->flush();
            std::sort (rs.begin(), rs.end(), [] (const R& a, const R& b) { return a.s.total > b.s.total; });
            note = q.melodic() ? "Matched on melody and rhythm (" + juce::String (q.notes) + " notes, " + juce::String (q.bpm, 0) + " BPM)"
                               : "Matched on rhythm (beatbox / no clear melody heard, " + juce::String (q.bpm, 0) + " BPM)";
        }
        juce::Array<juce::var> out;
        for (size_t k = 0; k < rs.size() && k < 20; ++k)
        {
            auto* o = new juce::DynamicObject(); o->setProperty ("p", rs[k].p); o->setProperty ("n", rs[k].n);
            o->setProperty ("score", std::round (rs[k].s.total * 100.0f)); o->setProperty ("rhythm", std::round (rs[k].s.rhythm * 100.0f));
            o->setProperty ("melody", std::round (rs[k].s.melody * 100.0f)); o->setProperty ("tempo", std::round (rs[k].s.tempo * 100.0f));
            out.add (juce::var (o));
        }
        juce::MessageManager::callAsync ([this, alive, out, note]
        {
            if (alive.expired()) return;
            crateHumResults = out; crateHumNote = note; crateHumBusy.store (false);
        });
    });
}

juce::var SolutionAudioProcessor::crateHumState() const
{
    auto* o = new juce::DynamicObject();
    const int len = crateHumLen.load();
    o->setProperty ("listening", crateHumArmed.load()); o->setProperty ("heard", len > 0 ? (double) crateHumFill.load() / juce::jmax (1.0, crateHumFs) : 0.0);
    o->setProperty ("sec", len > 0 ? len / juce::jmax (1.0, crateHumFs) : 0.0);
    o->setProperty ("busy", crateHumBusy.load()); o->setProperty ("progress", std::round (crateHumProgress.load() * 100.0f));
    o->setProperty ("results", crateHumResults); o->setProperty ("note", crateHumNote);
    return juce::var (o);
}

// ---- never miss a take
juce::File SolutionAudioProcessor::crateRescueFolder() { return juce::File::getSpecialLocation (juce::File::userDocumentsDirectory).getChildFile (SolutionVendor::name).getChildFile ("Crate Rescued Takes"); }

juce::String SolutionAudioProcessor::crateRescue (const juce::var& args)
{
    if (! isCrate()) return "This isn't The Crate";
    const auto what = args.getProperty ("what", {}).toString();
    if (what == "set")
    {
        const double m = juce::jlimit (0.0, 10.0, (double) args.getProperty ("minutes", 0.0));
        crateRescueMin = m; apvts.state.setProperty ("crateRescueMin", m, nullptr);
        if (preparedSampleRate > 0) { suspendProcessing (true); crateRescueRing.prepare (m, preparedSampleRate, juce::jmax (16, getBlockSize())); suspendProcessing (false); }
        return m > 0 ? "OK:Never miss a take: the last " + juce::String (m, m < 1 ? 1 : 0) + " min of your mic are always kept (" + juce::String ((int) (m * 60 * juce::jmax (44100.0, preparedSampleRate) * 4 / 1048576)) + " MB)"
                     : juce::String ("OK:Never miss a take is off");
    }
    if (what == "reveal") { auto d = crateRescueFolder(); d.createDirectory(); (crateRescueFile.existsAsFile() ? crateRescueFile : d).revealToUser(); return {}; }
    if (what != "save") return "Unknown command";
    if (! crateRescueRing.active()) return "Turn Never miss a take on first (it can only save what it kept)";
    const double sec = (double) args.getProperty ("sec", 0.0);
    juce::int64 a = 0, b = 0;
    if (sec > 0) { b = crateRescueRing.written(); a = juce::jmax (crateRescueRing.oldest(), b - (juce::int64) (sec * crateRescueRing.sampleRate())); }
    else if (! crateRescueRing.lastTake (a, b)) return "Nothing sung in the last " + juce::String (crateRescueRing.seconds() / 60.0, 1) + " min";
    if (b - a < (juce::int64) (0.2 * crateRescueRing.sampleRate())) return "Nothing to save yet";
    const auto mark = crateRescueRing.markAt (sec > 0 ? a : juce::jmin (b, a + (juce::int64) (0.5 * crateRescueRing.sampleRate())));   // the bar the singing starts on
    const auto* beat = crateCore.playingBeat();
    const auto f = crateRescueFolder().getChildFile (SolutionDSP::Crate::RollingTake::fileName (beat != nullptr ? crateShownName (beat->path, beat->name) : juce::String(), mark, juce::Time::getCurrentTime()));
    const auto audio = crateRescueRing.read (a, b);
    f.getParentDirectory().createDirectory(); f.deleteFile();
    std::unique_ptr<juce::OutputStream> os (f.createOutputStream()); if (os == nullptr) return "Couldn't write " + f.getFullPathName();
    juce::WavAudioFormat wav;
    juce::StringPairArray meta;
    if (mark.playing && mark.bpm > 0)   // BWF time reference: DAWs that read it drop the take where it was sung
        meta = juce::WavAudioFormat::createBWAVMetadata ("Rescued take from The Crate", SolutionVendor::name, "", juce::Time::getCurrentTime(),
                                                         (juce::int64) std::llround (juce::jmax (0.0, mark.ppq - (sec > 0 ? 0.0 : 0.5 * mark.bpm / 60.0)) * 60.0 / mark.bpm * crateRescueRing.sampleRate()), "");
    std::unique_ptr<juce::AudioFormatWriter> w (wav.createWriterFor (os.get(), crateRescueRing.sampleRate(), 2, 24, meta, 0));
    if (w == nullptr) return "Couldn't write " + f.getFullPathName();
    os.release();
    w->writeFromAudioSampleBuffer (audio, 0, audio.getNumSamples()); w.reset();
    crateRescueFile = f;
    return "OK:Saved " + juce::String (audio.getNumSamples() / crateRescueRing.sampleRate(), 1) + " s: " + f.getFileName() + " (Documents / Crate Rescued Takes)";
}

juce::var SolutionAudioProcessor::crateRescueState() const
{
    auto* o = new juce::DynamicObject();
    o->setProperty ("minutes", crateRescueMin); o->setProperty ("on", crateRescueRing.active());
    o->setProperty ("kept", crateRescueRing.active() ? juce::jmin ((double) crateRescueRing.written(), crateRescueRing.seconds() * crateRescueRing.sampleRate()) / crateRescueRing.sampleRate() : 0.0);
    o->setProperty ("last", crateRescueFile.getFileName());
    return juce::var (o);
}

// ---- blind beat battle
juce::File SolutionAudioProcessor::crateBattleFolder() { return juce::File::getSpecialLocation (juce::File::userDocumentsDirectory).getChildFile (SolutionVendor::name).getChildFile ("Crate Battles"); }

juce::String SolutionAudioProcessor::crateBattleCmd (const juce::var& args)
{
    if (! isCrate()) return "This isn't The Crate";
    if (crateLib == nullptr) crateLib = std::make_unique<SolutionDSP::Crate::Library>();
    const auto what = args.getProperty ("what", {}).toString();
    auto playLetter = [this] (int l)
    {
        crateBattleLetter = l; const auto p = crateBattle.pathOf (l);
        if (p.isNotEmpty()) cratePlay (p, ! crateRunning.load());
        crateBattleNextPpq = -1.0;
    };
    if (what == "start")
    {
        juce::StringArray paths, names;
        if (auto* a = args.getProperty ("paths", {}).getArray()) for (auto& p : *a) if (juce::File (p.toString()).existsAsFile()) paths.addIfNotAlreadyThere (p.toString());
        for (auto& p : paths) { SolutionDSP::Crate::Entry e; names.add (crateLib->find (p, e) ? e.name : juce::File (p).getFileNameWithoutExtension()); }
        const auto err = crateBattle.start (paths, names, (int) args.getProperty ("rounds", 3), (unsigned) (int) args.getProperty ("seed", juce::Random::getSystemRandom().nextInt()));
        if (err.isNotEmpty()) return err;
        crateBattle.barsEach = juce::jlimit (2, 32, (int) args.getProperty ("bars", 8));
        crateBattleAuto = (bool) args.getProperty ("auto", true);
        crateBattleBefore = crateCore.playingBeat() != nullptr ? crateCore.playingBeat()->path : juce::String(); crateBattleSaved = juce::File();
        playLetter (0);
        return "OK:Battle on: " + juce::String (paths.size()) + " beats as A-" + SolutionDSP::Crate::Battle::letter (paths.size() - 1) + " in a hidden order - play your song and vote";
    }
    if (what == "play") { if (! crateBattle.active()) return "No battle running"; playLetter (juce::jlimit (0, crateBattle.size() - 1, (int) args.getProperty ("letter", 0))); crateBattleAuto = false; return {}; }
    if (what == "auto") { crateBattleAuto = (bool) args.getProperty ("on", true); crateBattleNextPpq = -1.0; return {}; }
    if (what == "vote")
    {
        const int l = (int) args.getProperty ("letter", -1);
        if (! crateBattle.vote (l)) return "No battle running";
        if (crateBattle.finished)
        {   // reveal: the scoreboard is saved and the winner plays
            const auto song = crateSongSource.isNotEmpty() ? crateSongSource : juce::String();
            const auto base = crateBattleFolder().getChildFile ("Battle " + juce::Time::getCurrentTime().formatted ("%Y-%m-%d %H-%M-%S"));
            base.getParentDirectory().createDirectory();
            base.withFileExtension ("json").replaceWithText (juce::JSON::toString (crateBattle.toVar (song), false));
            base.withFileExtension ("txt").replaceWithText (crateBattle.toText (song));
            crateBattleSaved = base.withFileExtension ("txt");
            const auto sb = crateBattle.scoreboard();
            cratePlay (sb[0].path, ! crateRunning.load());
            return crateBattle.tie() ? juce::String ("OK:It's a tie at the top - scoreboard saved (Documents / Crate Battles)")
                                     : "OK:Winner: " + sb[0].name + " (" + juce::String (sb[0].votes) + " votes) - scoreboard saved";
        }
        playLetter (0);
        return "OK:Vote counted - round " + juce::String (crateBattle.round + 1) + " of " + juce::String (crateBattle.rounds) + ", new hidden order";
    }
    if (what == "reveal") { if (crateBattleSaved.existsAsFile()) crateBattleSaved.revealToUser(); else { crateBattleFolder().createDirectory(); crateBattleFolder().revealToUser(); } return {}; }
    if (what == "stop")
    {
        const bool was = crateBattle.active();
        crateBattle = {}; crateBattleLetter = -1;
        if (was && crateBattleBefore.isNotEmpty()) cratePlay (crateBattleBefore, false);
        return was ? "OK:Battle stopped (no result saved)" : juce::String ("OK:Battle closed");
    }
    return "Unknown battle command";
}

void SolutionAudioProcessor::crateBattleTick()
{
    if (! crateBattle.active() || ! crateBattleAuto || ! crateRunning.load()) return;
    const double bpb = juce::jmax (1.0, crateHostBar.load()), ppq = crateHostPpq.load();
    if (crateBattleNextPpq < 0 || ppq < crateBattleNextPpq - crateBattle.barsEach * bpb * 2) { crateBattleNextPpq = (std::floor (ppq / bpb + 1e-6) + crateBattle.barsEach) * bpb; return; }
    if (ppq >= crateBattleNextPpq - 0.5 * juce::jmin (bpb, 2.0))
    {   // the next letter takes over on the bar
        crateBattleLetter = (crateBattleLetter + 1) % crateBattle.size();
        const auto p = crateBattle.pathOf (crateBattleLetter); if (p.isNotEmpty()) cratePlay (p, false);
        crateBattleNextPpq += crateBattle.barsEach * bpb;
    }
}

juce::var SolutionAudioProcessor::crateBattleState() const
{
    auto* o = new juce::DynamicObject();
    o->setProperty ("active", crateBattle.active()); o->setProperty ("finished", crateBattle.finished);
    o->setProperty ("n", crateBattle.size()); o->setProperty ("letter", crateBattleLetter);
    o->setProperty ("round", crateBattle.round); o->setProperty ("rounds", crateBattle.rounds); o->setProperty ("bars", crateBattle.barsEach); o->setProperty ("auto", crateBattleAuto);
    if (crateBattle.finished)
    {
        juce::Array<juce::var> sb; for (auto& r : crateBattle.scoreboard()) { auto* x = new juce::DynamicObject(); x->setProperty ("name", r.name); x->setProperty ("path", r.path); x->setProperty ("votes", r.votes); sb.add (juce::var (x)); }
        o->setProperty ("scoreboard", sb); o->setProperty ("tie", crateBattle.tie()); o->setProperty ("file", crateBattleSaved.getFileName());
    }
    return juce::var (o);
}

// ---- artist cue mix
bool SolutionAudioProcessor::crateCueAuxOn() const
{
    auto* aux = getBusCount (false) > 1 ? getBus (false, 1) : nullptr;
    return aux != nullptr && aux->isEnabled() && aux->getNumberOfChannels() > 0;
}

juce::String SolutionAudioProcessor::crateCue (const juce::var& args)
{
    if (! isCrate()) return "This isn't The Crate";
    auto db = [] (const juce::var& v) { return juce::Decibels::decibelsToGain ((float) (double) v, -59.9f); };
    if (args.hasProperty ("beat")) crateCueBeat.store (db (args.getProperty ("beat", 0.0)));
    if (args.hasProperty ("vocal")) crateCueVocal.store (db (args.getProperty ("vocal", 0.0)));
    if (args.hasProperty ("click")) crateCueClick.store ((double) args.getProperty ("click", -60.0) <= -59.0 ? 0.0f : db (args.getProperty ("click", 0.0)));
    if (args.hasProperty ("reverb")) crateCueVerb.store (juce::jlimit (0.0f, 1.0f, (float) (double) args.getProperty ("reverb", 0.0)));
    juce::String msg;
    if (args.hasProperty ("on"))
    {
        const bool on = (bool) args.getProperty ("on", false); crateCueOn.store (on);
        if (! on && crateCuePhone.load()) { juce::DynamicObject::Ptr p = new juce::DynamicObject(); p->setProperty ("phone", false); crateCue (juce::var (p.get())); }
        msg = on ? (crateCueAuxOn() ? juce::String ("OK:Artist cue mix on - out of The Crate's \"Artist cue\" output")
                                    : juce::String ("OK:Artist cue mix on - your DAW hasn't given The Crate its second output (Artist cue). Turn that output on and route it to the headphones, or use 📱 PHONE MONITOR"))
                 : juce::String ("OK:Artist cue mix off");
    }
    if (args.hasProperty ("phone"))
    {
        const bool on = (bool) args.getProperty ("phone", false);
        if (on)
        {
            if (remote == nullptr || ! remote->isRunning()) { if (! startRemote()) return "Couldn't open a network port for the phone monitor (a firewall?)"; crateCueStartedRemote = true; }
            crateCueToken = SolutionDSP::RemoteServer::makeToken(); remote->setCueToken (crateCueToken);
            crateCuePhone.store (true); crateCueOn.store (true);
            msg = "OK:Phone monitor on - the artist opens the link on a phone on the same Wi-Fi (about a third of a second late: for rehearsing, not tight timing)";
        }
        else
        {
            crateCuePhone.store (false); crateCueToken = {};
            if (remote != nullptr) remote->setCueToken ({});
            if (crateCueStartedRemote && remote != nullptr)
            {
                if (xrOn) xrStartedRemote = true; else if (cratePhoneOn) cratePhoneStartedRemote = true; else remote->stop();
            }
            crateCueStartedRemote = false;
            msg = "OK:Phone monitor off - the link doesn't work any more";
        }
    }
    auto* o = new juce::DynamicObject();
    o->setProperty ("on", crateCueOn.load()); o->setProperty ("beat", crateCueBeat.load()); o->setProperty ("vocal", crateCueVocal.load()); o->setProperty ("click", crateCueClick.load()); o->setProperty ("reverb", crateCueVerb.load());
    apvts.state.setProperty ("crateCue", juce::JSON::toString (juce::var (o), true), nullptr);
    return msg.isNotEmpty() ? msg : juce::String ("OK:Cue mix updated");
}

void SolutionAudioProcessor::crateCueRender (const juce::AudioBuffer<float>& voc, int n, double ppq, double bpm, double bpb, bool playing)
{
    const float gb = crateCueBeat.load (std::memory_order_relaxed), gv = crateCueVocal.load (std::memory_order_relaxed);
    const float gc = crateCueClick.load (std::memory_order_relaxed), rv = crateCueVerb.load (std::memory_order_relaxed);
    float* L = crateCueBuf.getWritePointer (0); float* R = crateCueBuf.getWritePointer (1);
    const float* bl = crateCueTap.getReadPointer (0); const float* br = crateCueTap.getReadPointer (1);
    const float* vl = voc.getReadPointer (0); const float* vr = voc.getReadPointer (1);
    for (int i = 0; i < n; ++i) { L[i] = bl[i] * gb + vl[i] * gv; R[i] = br[i] * gb + vr[i] * gv; }
    if (rv > 0.001f)
    {   // extra reverb on the artist's voice only (their headphones, not the record)
        float* wl = crateCueVoc.getWritePointer (0); float* wr = crateCueVoc.getWritePointer (1);
        if (wl != vl) { juce::FloatVectorOperations::copy (wl, vl, n); juce::FloatVectorOperations::copy (wr, vr, n); }
        crateCueReverb.processStereo (wl, wr, n);
        for (int i = 0; i < n; ++i) { L[i] += wl[i] * rv * gv * 0.5f; R[i] += wr[i] * rv * gv * 0.5f; }
    }
    if (gc > 0.0f && playing && bpm > 0)
        for (int i = 0; i < n; ++i) { const float c = SolutionDSP::Crate::cueClick (ppq + i / preparedSampleRate * bpm / 60.0, bpm, bpb) * gc; L[i] += c; R[i] += c; }
    crateCueValid.store (n, std::memory_order_relaxed);
    if (crateCuePhone.load (std::memory_order_relaxed) && ! crateCueRing.empty())
    {   // the phone monitor: ~24 kHz, 16-bit (simple averaging down-sampler)
        const juce::int64 cap = (juce::int64) crateCueRing.size() / 2; juce::int64 w = crateCueWrite.load (std::memory_order_relaxed);
        for (int i = 0; i < n; ++i)
        {
            crateCueAccL += L[i]; crateCueAccR += R[i];
            if (++crateCueAccN >= crateCueDecim)
            {
                const size_t k = (size_t) (w % cap) * 2;
                crateCueRing[k] = (std::int16_t) juce::jlimit (-32767.0, 32767.0, crateCueAccL / crateCueAccN * 32767.0);
                crateCueRing[k + 1] = (std::int16_t) juce::jlimit (-32767.0, 32767.0, crateCueAccR / crateCueAccN * 32767.0);
                ++w; crateCueAccL = crateCueAccR = 0; crateCueAccN = 0;
            }
        }
        crateCueWrite.store (w, std::memory_order_release);
    }
}

bool SolutionAudioProcessor::crateCuePcm (juce::int64 from, juce::MemoryBlock& out, juce::int64& next, int& rate) const
{
    if (! crateCuePhone.load() || crateCueRing.empty() || preparedSampleRate <= 0) return false;
    rate = (int) std::lround (preparedSampleRate / crateCueDecim);
    const juce::int64 cap = (juce::int64) crateCueRing.size() / 2, w = crateCueWrite.load (std::memory_order_acquire);
    if (from < 0 || from > w || from < w - cap + rate / 4) from = juce::jmax ((juce::int64) 0, w - rate / 4);   // start (or catch up) a quarter second behind
    const juce::int64 to = juce::jmin (w, from + rate);
    out.setSize ((size_t) (to - from) * 4);
    auto* d = static_cast<std::int16_t*> (out.getData());
    for (juce::int64 i = from; i < to; ++i) { const size_t k = (size_t) (i % cap) * 2; d[(i - from) * 2] = crateCueRing[k]; d[(i - from) * 2 + 1] = crateCueRing[k + 1]; }
    next = to;
    return true;
}

juce::var SolutionAudioProcessor::crateCueState() const
{
    auto* o = new juce::DynamicObject();
    auto db = [] (float g) { return std::round (juce::Decibels::gainToDecibels (g, -60.0f) * 10.0f) / 10.0f; };
    o->setProperty ("on", crateCueOn.load()); o->setProperty ("beat", db (crateCueBeat.load())); o->setProperty ("vocal", db (crateCueVocal.load()));
    o->setProperty ("click", db (crateCueClick.load())); o->setProperty ("reverb", crateCueVerb.load());
    o->setProperty ("aux", crateCueAuxOn()); o->setProperty ("auxExists", getBusCount (false) > 1);
    o->setProperty ("phone", crateCuePhone.load());
    o->setProperty ("url", crateCuePhone.load() && remote != nullptr ? remote->getCueUrl() : juce::String());
    return juce::var (o);
}

// ---- lyrics
juce::String SolutionAudioProcessor::crateLyricsSet (const juce::String& key, const juce::String& text)
{
    if (! isCrate()) return "This isn't The Crate";
    if (key.isEmpty()) return "Which lyrics pad?";
    auto v = juce::JSON::parse (apvts.state.getProperty ("crateLyrics").toString());
    juce::DynamicObject::Ptr o = v.getDynamicObject() != nullptr ? v.getDynamicObject() : new juce::DynamicObject();
    if (text.trim().isEmpty()) o->removeProperty (key); else o->setProperty (key, text);
    apvts.state.setProperty ("crateLyrics", juce::JSON::toString (juce::var (o.get()), true), nullptr);
    if (key != "song" && crateLib != nullptr) crateLib->setLyrics (key, text);
    return {};
}

juce::var SolutionAudioProcessor::crateLyricsState (const juce::String& keyIn) const
{
    using LY = SolutionDSP::Crate::Lyrics;
    const auto key = keyIn.isNotEmpty() ? keyIn : juce::String ("song");
    auto v = juce::JSON::parse (apvts.state.getProperty ("crateLyrics").toString());
    juce::String text = v.getProperty (key, {}).toString();
    if (text.isEmpty() && key != "song" && crateLib != nullptr) { SolutionDSP::Crate::Entry e; if (crateLib->find (key, e)) text = e.lyrics; }
    const auto secs = crateSong.empty() ? std::vector<LY::Section>() : LY::sections (crateSong.begin()->first, crateVocalPhrases);
    auto* o = new juce::DynamicObject();
    o->setProperty ("key", key); o->setProperty ("text", text);
    juce::Array<juce::var> sa; for (auto& s : secs) { auto* x = new juce::DynamicObject(); x->setProperty ("label", s.label); x->setProperty ("bar", s.startBar + 1); x->setProperty ("bars", s.bars); x->setProperty ("hook", s.hook); sa.add (juce::var (x)); }
    o->setProperty ("sections", sa);
    juce::Array<juce::var> la; for (auto& l : LY::layout (text, secs)) { auto* x = new juce::DynamicObject(); x->setProperty ("t", l.text); x->setProperty ("bar", l.bar + 1); x->setProperty ("m", l.marker); la.add (juce::var (x)); }
    o->setProperty ("lines", la);
    juce::Array<juce::var> keys; if (auto* d = v.getDynamicObject()) for (auto& p : d->getProperties()) keys.add (p.name.toString());
    o->setProperty ("pads", keys);
    return juce::var (o);
}

//==============================================================================
// Send to Atmos (4 Dec 2026): every Solution track records its output + stage position while the DAW plays; the
// track that was clicked writes ADM BWF objects + a speaker bed + sidecars (Source/AtmosExport.h).
juce::File SolutionAudioProcessor::atmosFolder()
{
    const auto& o = SolutionTime::Roster::folderOverride();          // tests keep everything in one temp folder
    return o != juce::File() ? o.getChildFile ("Sent to Atmos")
                             : juce::File::getSpecialLocation (juce::File::userDocumentsDirectory).getChildFile (SolutionVendor::name).getChildFile ("Sent to Atmos");
}

void SolutionAudioProcessor::atmosPush (const juce::AudioBuffer<float>& st, int len)
{
    const int as = atmosCap.getState();
    if (as != SolutionAtmos::Capture::armed && as != SolutionAtmos::Capture::recording) return;
    bool playing = false; juce::int64 pos = -1;
    if (auto* ph = getPlayHead()) if (auto p = ph->getPosition()) { playing = p->getIsPlaying(); if (auto smp = p->getTimeInSamples()) pos = *smp; }
    const bool moving = pv ("motion_on") > 0.5f;
    atmosCap.push (st.getReadPointer (0), st.getReadPointer (st.getNumChannels() > 1 ? 1 : 0), len, playing, pos,
                   moving ? animAz.load() : pv ("stage_azimuth"), moving ? animEl.load() : pv ("stage_elevation"),
                   moving ? animDist.load() : pv ("stage_distance"), pv ("stage_width"), isNonRealtime());
}

bool SolutionAudioProcessor::atmosArmHere (const juce::File& captureDir)
{
    if (preparedSampleRate <= 0) return false;
    atmosMemberDir = captureDir;
    const bool ok = atmosCap.arm (captureDir.getChildFile (tsUidStr + ".wav"), preparedSampleRate);
    if (ok) captureDir.getChildFile (tsUidStr + ".armed").replaceWithText (juce::String (SolutionDSP::moduleDisplayName (moduleId)));
    return ok;
}

void SolutionAudioProcessor::atmosFinishHere (bool keep)
{
    const auto r = atmosCap.finish();
    if (atmosMemberDir == juce::File()) return;
    const auto manifest = atmosMemberDir.getChildFile (tsUidStr + ".json");
    if (! keep) { r.file.deleteFile(); atmosMemberDir.getChildFile (tsUidStr + ".armed").deleteFile(); atmosMemberDir = juce::File(); return; }
    SolutionAtmos::Source src;
    const auto track = rackSlot >= 0 ? rackLinkBus->slots[(size_t) rackSlot].trackName : juce::String();
    src.name = track.isNotEmpty() ? track : juce::String (SolutionDSP::moduleDisplayName (moduleId));
    src.wav = r.file; src.startSec = r.startSec; src.lfe = pv ("spatial_lfe"); src.points = r.points;
    auto v = src.toVar();
    v.getDynamicObject()->setProperty ("seconds", r.seconds); v.getDynamicObject()->setProperty ("dropped", (double) r.dropped);
    if (r.seconds <= 0.0) { r.file.deleteFile(); v.getDynamicObject()->setProperty ("empty", true); }
    manifest.replaceWithText (juce::JSON::toString (v, true));
    atmosMemberDir = juce::File();
}

juce::String SolutionAudioProcessor::atmosCmd (const juce::var& args)
{
    const auto what = args.getProperty ("what", {}).toString();
    if (what == "bed")
    {
        const auto id = args.getProperty ("id", {}).toString();
        if (SolutionDSP::findSpeakerSet (id) == nullptr) return "Unknown speaker set";
        atmosBed = id; setUiProperty ("atmosBed", id);
        return "OK:Bed: " + juce::String (SolutionDSP::findSpeakerSet (id)->name);
    }
    if (what == "reveal") { if (atmosSession.isDirectory()) atmosSession.revealToUser(); else { atmosFolder().createDirectory(); atmosFolder().revealToUser(); } return {}; }
    if (what == "start")
    {
        if (atmosPhase == 1 || atmosPhase == 2 || atmosPhase == 3) return "Send to Atmos is already running";
        if (preparedSampleRate <= 0) return "The track isn't playing audio yet";
        if (const auto b = getUiProperty ("atmosBed"); SolutionDSP::findSpeakerSet (b) != nullptr) atmosBed = b;
        atmosSession = atmosFolder().getNonexistentChildFile ("Session " + juce::Time::getCurrentTime().formatted ("%Y-%m-%d %H-%M-%S"), {}, false);
        atmosCaptureDir = atmosSession.getChildFile ("capture");
        if (! atmosCaptureDir.createDirectory()) return "Couldn't make " + atmosCaptureDir.getFullPathName();
        if (! atmosArmHere (atmosCaptureDir)) return "Couldn't start recording this track";
        int others = 0;
        juce::DynamicObject::Ptr m = new juce::DynamicObject(); m->setProperty ("type", "atmos"); m->setProperty ("cmd", "arm"); m->setProperty ("folder", atmosCaptureDir.getFullPathName());
        for (auto& v : SolutionTime::Roster::live (tsRosterFolder()))
            if (const auto uid = v.getProperty ("uid", {}).toString(); uid.isNotEmpty() && uid != tsUidStr) { SolutionTime::Roster::post (tsRosterFolder(), uid, juce::var (m.get())); ++others; }
        atmosPhase = 1; atmosMember = false; atmosFiles.clear(); atmosProgress.store (0.0f); atmosQuietSince = 0;
        atmosMsg = "Armed this track" + juce::String (others > 0 ? " + " + juce::String (others) + " other Solution track" + (others == 1 ? "" : "s") : juce::String())
                 + " - play the song (or bounce it); when it stops, the files are written";
        return "OK:" + atmosMsg;
    }
    if (what == "stop" || what == "cancel")
    {
        const bool cancel = what == "cancel";
        if (atmosPhase == 3) { if (cancel) atmosCancel->store (true); return cancel ? "OK:Stopping the export" : "Already writing the files"; }
        if (atmosPhase != 1) return "Send to Atmos isn't recording";
        juce::DynamicObject::Ptr m = new juce::DynamicObject(); m->setProperty ("type", "atmos"); m->setProperty ("cmd", cancel ? "cancel" : "stop");
        for (auto& v : SolutionTime::Roster::live (tsRosterFolder()))
            if (const auto uid = v.getProperty ("uid", {}).toString(); uid.isNotEmpty() && uid != tsUidStr) SolutionTime::Roster::post (tsRosterFolder(), uid, juce::var (m.get()));
        atmosFinishHere (! cancel);
        if (cancel) { atmosCaptureDir.deleteRecursively(); atmosSession.deleteRecursively(); atmosPhase = 0; atmosMsg = "Cancelled - nothing was written"; return "OK:" + atmosMsg; }
        atmosPhase = 2; atmosCollectUntil = juce::Time::getMillisecondCounterHiRes() + 6000.0;
        atmosMsg = "Collecting every track's recording…";
        atmosTick();
        return "OK:" + atmosMsg;
    }
    return "Unknown Send to Atmos command";
}

void SolutionAudioProcessor::atmosTick()
{
    if (atmosPhase == 1)
    {   // the leader: one click - the export starts by itself a second after the DAW stops (once something was recorded)
        const int st = atmosCap.getState();
        const bool stopped = st == SolutionAtmos::Capture::done || (st == SolutionAtmos::Capture::recording && ! hostPlaying.load());
        if (stopped && atmosCap.recordedSeconds() > 0.0)
        {
            const double now = juce::Time::getMillisecondCounterHiRes();
            if (atmosQuietSince <= 0) atmosQuietSince = now;
            else if (now - atmosQuietSince > 1000.0) { juce::DynamicObject::Ptr a = new juce::DynamicObject(); a->setProperty ("what", "stop"); atmosCmd (juce::var (a.get())); }
        }
        else atmosQuietSince = 0;
        return;
    }
    if (atmosPhase == 2)
    {
        const int armed = atmosCaptureDir.getNumberOfChildFiles (juce::File::findFiles, "*.armed");
        const int ready = atmosCaptureDir.getNumberOfChildFiles (juce::File::findFiles, "*.json");
        if (ready >= armed || juce::Time::getMillisecondCounterHiRes() > atmosCollectUntil) atmosRender();
        return;
    }
    if (atmosPhase == 4 || atmosPhase == 5)
    {
        if (atmosThread != nullptr && atmosThread->joinable()) atmosThread->join();
        atmosThread.reset();
    }
}

void SolutionAudioProcessor::atmosRender()
{
    std::vector<SolutionAtmos::Source> sources; int skipped = 0;
    for (auto& f : atmosCaptureDir.findChildFiles (juce::File::findFiles, false, "*.json"))
    {
        const auto v = juce::JSON::parse (f);
        if (! v.isObject() || (bool) v.getProperty ("empty", false)) { ++skipped; continue; }
        sources.push_back (SolutionAtmos::Source::fromVar (v, atmosCaptureDir));
    }
    atmosPhase = 3; atmosProgress.store (0.0f); atmosCancel->store (false);
    atmosMsg = "Writing " + juce::String ((int) sources.size()) + " track" + (sources.size() == 1 ? "" : "s") + "…";
    SolutionAtmos::Options opt; opt.bed = SolutionDSP::findSpeakerSet (atmosBed); opt.title = atmosSession.getFileName();
    const auto folder = atmosSession, capture = atmosCaptureDir;
    auto cancel = atmosCancel;
    auto* progress = &atmosProgress;
    atmosThread = std::make_unique<std::thread> ([this, sources, folder, capture, opt, cancel, progress, skipped]
    {
        auto rep = SolutionAtmos::exportSession (sources, folder, opt, progress, [cancel] { return cancel->load(); });
        if (rep.error.isEmpty() || cancel->load()) capture.deleteRecursively();   // the recordings now live in the objects file
        juce::MessageManager::callAsync ([this, rep, cancel, skipped, folder]
        {
            if (cancel->load()) { atmosPhase = 0; atmosMsg = "Stopped - nothing kept"; folder.deleteRecursively(); return; }
            if (rep.error.isNotEmpty()) { atmosPhase = 5; atmosMsg = rep.error; return; }
            atmosPhase = 4; atmosTracks = rep.tracks; atmosObjects = rep.objects; atmosSeconds = rep.seconds;
            atmosFiles.clear();
            for (auto& f : { rep.objectsWav, rep.bedWav, rep.json, rep.csv, rep.adm, rep.readme }) if (f.existsAsFile()) atmosFiles.add (f.getFullPathName());
            atmosMsg = juce::String (rep.tracks) + " track" + (rep.tracks == 1 ? "" : "s") + " -> " + (rep.objectsWav.existsAsFile() ? juce::String (rep.objects) + " objects (ADM BWF) + " : juce::String())
                     + juce::String (rep.bedChannels) + "-channel bed, " + juce::String (rep.seconds, 1) + " s" + (skipped > 0 ? " (" + juce::String (skipped) + " silent / not playing)" : juce::String())
                     + (rep.note.isNotEmpty() ? ". " + rep.note : juce::String());
        });
    });
}

juce::var SolutionAudioProcessor::atmosState() const
{
    auto* o = new juce::DynamicObject();
    static const char* names[] = { "idle", "recording", "collecting", "writing", "done", "error" };
    const int st = atmosCap.getState();
    o->setProperty ("phase", names[juce::jlimit (0, 5, atmosPhase)]);
    o->setProperty ("member", atmosPhase == 0 && (st == SolutionAtmos::Capture::armed || st == SolutionAtmos::Capture::recording));
    o->setProperty ("capture", st == SolutionAtmos::Capture::recording ? "recording" : st == SolutionAtmos::Capture::armed ? "armed" : st == SolutionAtmos::Capture::done ? "stopped" : "off");
    o->setProperty ("seconds", std::round (atmosCap.recordedSeconds() * 10.0) / 10.0);
    o->setProperty ("tracks", atmosPhase == 1 || atmosPhase == 2 ? atmosCaptureDir.getNumberOfChildFiles (juce::File::findFiles, "*.armed") : atmosTracks);
    o->setProperty ("objects", atmosObjects); o->setProperty ("length", atmosSeconds);
    o->setProperty ("progress", std::round (atmosProgress.load() * 100.0f) / 100.0f);
    o->setProperty ("msg", atmosMsg); o->setProperty ("bed", atmosBed);
    juce::Array<juce::var> files; for (auto& f : atmosFiles) files.add (f); o->setProperty ("files", files);
    o->setProperty ("folder", atmosSession.getFullPathName());
    juce::Array<juce::var> sets;
    for (auto& s : SolutionDSP::speakerSets()) { auto* x = new juce::DynamicObject(); x->setProperty ("id", s.id); x->setProperty ("name", s.name); x->setProperty ("ch", s.count); sets.add (juce::var (x)); }
    o->setProperty ("sets", sets);
    return juce::var (o);
}

juce::String SolutionAudioProcessor::spatialSetCmd (const juce::String& id)
{
    int want = -1;
    if (id.isNotEmpty())
    {
        for (size_t i = 0; i < SolutionDSP::speakerSets().size(); ++i) if (id == SolutionDSP::speakerSets()[i].id) want = (int) i;
        if (want < 0) return "Unknown speaker set";
    }
    setUiProperty ("speakerSet", id);
    spatialSetWant.store (want);
    if (want < 0) return "OK:Speakers: the track's own layout";
    const auto& s = SolutionDSP::speakerSets()[(size_t) want];
    const int out = getMainBusNumOutputChannels();
    if (out != s.count) return "OK:" + juce::String (s.name) + " is kept - it plays when this track's output has " + juce::String (s.count) + " channels (it has " + juce::String (out) + ")";
    return "OK:Speakers: " + juce::String (s.name);
}

//==============================================================================
// Crash reports (off by default)
namespace
{
    juce::String& standaloneModuleName() { static juce::String n; return n; }
    void standaloneCrashHandler (void*)
    {   // only installed in the standalone app (a plug-in never takes over its host's crash handling)
        SolutionBiz::Crash::write (SolutionBiz::Crash::report ("crashed", standaloneModuleName(), "standalone",
                                                               juce::Time::getMillisecondCounterHiRes() / 1000.0, juce::SystemStats::getStackBacktrace()));
    }
}

void SolutionAudioProcessor::bizCrashSet (bool on)
{
    if (isMeasurementCopy) return;
    crashOn = on;
    if (! on) { SolutionBiz::Crash::markClosed (tsUidStr); return; }
    SolutionBiz::Crash::collectLeftovers();
    bizTouch();
    if (wrapperType == wrapperType_Standalone)
    {
        standaloneModuleName() = SolutionDSP::moduleDisplayName (moduleId);
        juce::SystemStats::setApplicationCrashHandler (standaloneCrashHandler);
    }
}

void SolutionAudioProcessor::bizTouch()
{
    if (! crashOn || isMeasurementCopy) return;
    SolutionBiz::Crash::markRunning (tsUidStr, SolutionDSP::moduleDisplayName (moduleId),
                                     juce::File::getSpecialLocation (juce::File::hostApplicationPath).getFileNameWithoutExtension());
}

// ===================================================================== ARA (4 Dec 2026)
// Only does anything in plug-ins built with -DSOLUTION_ARA=ON and bound by the host through its ARA slot (Source/SolutionARA.h).
bool SolutionAudioProcessor::araBound() const
{
   #if JucePlugin_Enable_ARA
    return isPlaybackRenderer() || isEditorView();
   #else
    return false;
   #endif
}

juce::var SolutionAudioProcessor::araJson()
{
    auto* o = new juce::DynamicObject();
    o->setProperty ("built", araBuilt()); o->setProperty ("bound", araBound());
    o->setProperty ("apply", pwAraApply.load()); o->setProperty ("follow", crateAraFollow); o->setProperty ("status", crateAraStatus);
   #if JucePlugin_Enable_ARA
    if (auto* r = getPlaybackRenderer<SolutionARA::PlaybackRenderer>())
    {
        o->setProperty ("clips", SolutionARA::DocumentController::clipsJson (r->getPlaybackRegions()));
        o->setProperty ("unplayable", r->unplayable.load());
    }
   #endif
    return juce::var (o);
}

juce::String SolutionAudioProcessor::araCmd (const juce::var& args)
{
    const auto what = args.getProperty ("what", {}).toString();
    if (! araBuilt()) return "ARA isn't in this build of the plug-in (it needs the ARA build: -DSOLUTION_ARA=ON)";
    if (! araBound()) return "Not in ARA mode: put the plug-in in the track's ARA slot (LUNA: the WARP button -> ARA) to use the clips";
    if (what == "clipgain" && isPitWall())
    {
        const bool on = args.hasProperty ("on") ? (bool) args["on"] : ! pwAraApply.load();
        pwAraApply.store (on); apvts.state.setProperty ("pwAraApply", on, nullptr);
        return on ? "CLIP GAIN on: every clip plays at the gain it needs (in the plug-in - the DAW's own clip gain doesn't move)" : "CLIP GAIN off: the clips play as they are";
    }
    if (what == "follow" && isCrate())
    {
        crateAraFollow = args.hasProperty ("on") ? (bool) args["on"] : ! crateAraFollow; apvts.state.setProperty ("crateAraFollow", crateAraFollow, nullptr);
        if (crateAraFollow) crateAraLearnReq = true;    // learn now
        return crateAraFollow ? "Follow the clip: The Crate learns the song again whenever the vocal clip changes" : "Follow the clip: off";
    }
    if (what == "learn" && isCrate()) { crateAraLearnReq = true; araTick(); return crateAraStatus.isNotEmpty() ? crateAraStatus : juce::String ("ARA: looking for the vocal clip"); }
    return {};
}

void SolutionAudioProcessor::araTick()
{
   #if JucePlugin_Enable_ARA
    if (! araBound()) return;
    if (xrSelfTestFile.isEmpty())
        if (const char* f = std::getenv ("SOLUTION_XR_SELFTEST_FILE"))
        {   // the ARA host check only (tests/AraHostCheck.cpp sets this): headset link on the loopback address with play / stop
            // on, its link written to that file, so the check can drive play / stop over HTTP into the host's playback controller
            xrSelfTestFile = juce::String::fromUTF8 (f);
            if (xrLink (true, "127.0.0.1").startsWith ("OK:"))
            {
                xrTransportSet (true);
                juce::File (xrSelfTestFile).replaceWithText (xrLinkState()["url"].toString());
            }
        }
    auto* rend = getPlaybackRenderer<SolutionARA::PlaybackRenderer>();
    if (rend == nullptr) return;
    auto* dc = juce::ARADocumentControllerSpecialisation::getSpecialisedDocumentController<SolutionARA::DocumentController> (rend->getDocumentController());
    if (dc == nullptr) return;
    if (isPitWall())
    {   // measure every clip against the face's target / ceiling / gate / trim (the clip's own audio, like LEVEL IT)
        SolutionDSP::PitWallCore::Params p;
        p.targetDb = pv ("pw_target"); p.ceilingDb = pv ("pw_ceiling"); p.gateDb = pv ("pw_gate"); p.trimDb = pv ("pw_trim");
        dc->setPitParams (p);
        rend->applyGain.store (pwAraApply.load());
    }
    if (isCrate())
    {   // the vocal clip: the one selected in the DAW, else the longest on this track
        const auto& regions = rend->getPlaybackRegions();
        const auto clips = SolutionARA::DocumentController::clipsOf (regions, *dc);
        const int pick = SolutionDSP::AraClips::pickVocal (clips);
        if (pick < 0) { crateAraStatus = "ARA: no clip on this track yet"; return; }
        const juce::uint64 key = SolutionARA::DocumentController::clipKey (regions[(size_t) pick], *dc) ^ (juce::uint64) std::llround (clips[(size_t) pick].songStartSec * 1000.0);
        const bool wanted = crateAraLearnReq || (crateAraFollow && key != crateAraKey);
        if (! wanted || crateAraBusy) return;
        crateAraBusy = true; crateAraKey = key; crateAraLearnReq = false;
        crateAraStatus = "ARA: reading " + clips[(size_t) pick].name + "...";
        std::weak_ptr<int> alive (araToken);
        dc->readClip (regions[(size_t) pick], [this, alive] (std::vector<float>&& mono, double fs, double startSec, const juce::String& name, const juce::String& err)
        {
            if (alive.expired()) return;
            crateAraBusy = false;
            if (err.isNotEmpty() || mono.empty()) { crateAraStatus = "ARA: " + (err.isNotEmpty() ? err : juce::String ("that clip is empty")); return; }   // tried: LEARN again, or a change, retries
            const double bpm = crateHostBpm.load() > 1.0 ? crateHostBpm.load() : 120.0;
            const double startPpq = SolutionDSP::AraClips::secondsToPpq (startSec, bpm);
            const auto r = crateLoadVocalData (std::move (mono), fs, -1.0, name, "ppq:" + juce::String (startPpq, 6));
            crateAraStatus = r.startsWith ("OK:") ? "ARA: learned the song from " + name + " (read from the session, at " + juce::String (startSec, 2) + " s) - "
                                                    + juce::String ((int) crateSong.size()) + " bars" : "ARA: " + r;
            apvts.state.setProperty ("crateAraStatus", crateAraStatus, nullptr);    // the session remembers which clip it learned from
        });
    }
   #endif
}

// ===================== Headset over Wi-Fi (4 Dec 2026) =====================
// Off by default, never saved as on. Serving = this instance's remote server answers /x/<token>/ and /vr; every other
// Solution instance in the session then publishes its main controls into its rack slot so the headset can show them.
juce::String SolutionAudioProcessor::xrFile (const juce::String& name)
{
   #if SOLUTION_HEADLESS
    // Tests: the real page from the source tree when SOLUTION_UI_DIR points at UI/ (the headless browser test), else a stub.
    if (auto* dir = std::getenv ("SOLUTION_UI_DIR"))
    {
        const auto f = juce::File (juce::String::fromUTF8 (dir)).getChildFile (name);
        if (f.existsAsFile()) return f.loadFileAsString();
    }
    return name == "xr.html" ? juce::String ("<!doctype html><title>The Solution - headset</title><script src=\"xr.js\"></script>") : juce::String();
   #else
    if (name == "xr.html") return juce::String::fromUTF8 (BinaryData::xr_html, BinaryData::xr_htmlSize);
    if (name == "xr.bundle.js") return juce::String::fromUTF8 (BinaryData::xr_bundle_js, BinaryData::xr_bundle_jsSize);
    return {};
   #endif
}

juce::String SolutionAudioProcessor::xrLink (bool on, const juce::String& bindAddress)
{
    if (! on)
    {
        if (! xrOn) return "OK:The headset link is off";
        xrOn = false; xrToken = {}; xrCode = {}; xrPending.clear();
        rackLinkBus->xrServing.fetch_sub (1);
        if (remote != nullptr) remote->setXrToken ({}, {});
        if (xrStartedRemote && remote != nullptr)
        {
            if (cratePhoneOn) cratePhoneStartedRemote = true; else if (crateCueToken.isNotEmpty()) crateCueStartedRemote = true; else remote->stop();
        }
        xrStartedRemote = false;
        { const juce::ScopedLock sl (xrSceneLock); xrSceneJson = {}; }
        return "OK:Headset link off - the old link and code don't work any more";
    }
    if (rackSlot < 0) return "This copy isn't on the session's rack (more than 64 Solution plug-ins?)";
    if (remote == nullptr || ! remote->isRunning())
    {
        if (! startRemote (bindAddress, xrPort)) return "Couldn't open a network port for the headset (a firewall?)";
        xrStartedRemote = true;
    }
    if (! xrOn) rackLinkBus->xrServing.fetch_add (1);
    xrOn = true;
    xrToken = SolutionDSP::RemoteServer::makeToken();
    xrCode = SolutionDSP::XrLink::makeShortCode();
    remote->setXrToken (xrToken, xrCode);
    xrPublish(); xrScene();
    return "OK:Headset link on - open the address in the headset's browser and type the code";
}

juce::String SolutionAudioProcessor::xrNewCode()
{
    if (! xrOn || remote == nullptr) return "The headset link is off";
    xrToken = SolutionDSP::RemoteServer::makeToken();
    xrCode = SolutionDSP::XrLink::makeShortCode();
    remote->setXrToken (xrToken, xrCode);
    return "OK:New link and code - the old ones don't work any more";
}

juce::var SolutionAudioProcessor::xrLinkState() const
{
    auto* o = new juce::DynamicObject();
    const auto url = xrOn && remote != nullptr ? remote->getXrUrl() : juce::String();
    o->setProperty ("on", xrOn && url.isNotEmpty());
    o->setProperty ("url", url);
    o->setProperty ("shortUrl", xrOn && remote != nullptr ? remote->getXrShortUrl() : juce::String());
    o->setProperty ("code", xrOn ? SolutionDSP::XrLink::prettyCode (xrCode) : juce::String());
    o->setProperty ("origin", xrOn && remote != nullptr ? remote->getOrigin() : juce::String());
    o->setProperty ("port", xrOn && remote != nullptr ? remote->getPort() : 0);
    o->setProperty ("clients", xrOn && remote != nullptr ? remote->getXrClients() : 0);
    o->setProperty ("lan", url.isNotEmpty() && ! url.contains ("://127."));
    if (url != xrQrFor)
    {   // worked out once per link
        xrQrFor = url; xrQr = juce::var();
        SolutionDSP::QrCode qr;
        if (url.isNotEmpty() && qr.encode (url)) { juce::Array<juce::var> rows; for (auto& r : qr.rows()) rows.add (r); xrQr = rows; }
    }
    o->setProperty ("qr", xrQr);
    o->setProperty ("tracks", rackLinkBus->activeInstances.load());
    o->setProperty ("transport", const_cast<SolutionAudioProcessor*> (this)->xrTransportState());   // message thread
    return juce::var (o);
}

bool SolutionAudioProcessor::xrAllowedOnSlot (int slot, const juce::String& id) const
{
    if (! juce::isPositiveAndBelow (slot, SolutionDSP::RackLinkBus::maxSlots)) return false;
    const auto& s = rackLinkBus->slots[(size_t) slot];
    if (! s.active.load()) return false;
    return SolutionDSP::XrLink::allowed (static_cast<SolutionDSP::ModuleId> (s.moduleId.load()), id);
}

void SolutionAudioProcessor::xrPublish()
{
    if (rackSlot < 0) return;
    juce::Array<juce::var> list;
    for (const auto& id : SolutionDSP::XrLink::mainControls (moduleId))
    {
        auto* q = apvts.getParameter (id);
        if (q == nullptr) continue;
        auto* o = new juce::DynamicObject();
        o->setProperty ("id", id);
        o->setProperty ("name", q->getName (28));
        o->setProperty ("value", q->convertFrom0to1 (q->getValue()));
        o->setProperty ("norm", q->getValue());
        o->setProperty ("text", q->getCurrentValueAsText() + (q->getLabel().isNotEmpty() ? " " + q->getLabel() : juce::String()));
        const auto& r = q->getNormalisableRange();
        o->setProperty ("min", r.start); o->setProperty ("max", r.end); o->setProperty ("step", r.interval);
        if (auto* c = dynamic_cast<juce::AudioParameterChoice*> (q)) { juce::Array<juce::var> n; for (auto& x : c->choices) n.add (x); o->setProperty ("choices", n); }
        else if (dynamic_cast<juce::AudioParameterBool*> (q) != nullptr) o->setProperty ("bool", true);
        list.add (juce::var (o));
    }
    rackLinkBus->slots[(size_t) rackSlot].xrControls = juce::JSON::toString (juce::var (list), true);
}

juce::String SolutionAudioProcessor::xrScene()
{
    juce::Array<juce::var> tracks;
    auto& bus = *rackLinkBus;
    for (int i = 0; i < SolutionDSP::RackLinkBus::maxSlots; ++i)
    {
        const auto& sl = bus.slots[(size_t) i];
        if (! sl.active.load()) continue;
        const auto mod = static_cast<SolutionDSP::ModuleId> (sl.moduleId.load());
        auto* t = new juce::DynamicObject();
        const float az = sl.posAz.load(), el = sl.posEl.load(), d = sl.posDist.load();
        const auto p = SolutionDSP::XrLink::toXyz (az, el, d);
        auto r1 = [] (float v) { return std::round (v * 1000.0f) / 1000.0f; };
        t->setProperty ("slot", i);
        t->setProperty ("self", i == rackSlot);
        t->setProperty ("module", juce::String (SolutionDSP::moduleDisplayName (mod)));
        t->setProperty ("name", sl.trackName.isNotEmpty() ? sl.trackName : juce::String (SolutionDSP::moduleDisplayName (mod)) + " " + juce::String (i + 1));
        t->setProperty ("az", r1 (az)); t->setProperty ("el", r1 (el)); t->setProperty ("dist", r1 (d)); t->setProperty ("width", r1 (sl.posWidth.load()));
        t->setProperty ("x", r1 (p.x)); t->setProperty ("y", r1 (p.y)); t->setProperty ("z", r1 (p.z));
        t->setProperty ("lufs", std::round (sl.lufsMom.load() * 10.0f) / 10.0f);
        t->setProperty ("peak", std::round (sl.truePeak.load() * 10.0f) / 10.0f);
        t->setProperty ("gr", std::round (sl.gainReduct.load() * 10.0f) / 10.0f);
        const auto pending = xrPending.find (i);
        t->setProperty ("pending", pending != xrPending.end());
        t->setProperty ("controls", sl.xrControls.isNotEmpty() ? juce::JSON::parse (sl.xrControls) : juce::var (juce::Array<juce::var>()));
        tracks.add (juce::var (t));
    }
    auto* o = new juce::DynamicObject();
    o->setProperty ("v", 1);
    o->setProperty ("tracks", tracks);
    o->setProperty ("serving", rackSlot);
    o->setProperty ("audio", false);          // said plainly on the page: no sound goes over this link
    o->setProperty ("transport", xrTransportState());
    o->setProperty ("time", juce::Time::currentTimeMillis());
    const auto json = juce::JSON::toString (juce::var (o), true);
    const juce::ScopedLock sl (xrSceneLock);
    xrSceneJson = json;
    return json;
}

void SolutionAudioProcessor::xrMoveTrack (int slot, float x, float y, float z, bool released)
{
    juce::ignoreUnused (released);
    if (! xrOn || ! xrAllowedOnSlot (slot, "stage_azimuth")) return;
    const auto p = SolutionDSP::XrLink::toPolar (x, y, z);
    xrPending[slot] = { p.az, p.el, p.dist };      // the newest wins; sent now, or as soon as that track has room
    xrFlush();
}

bool SolutionAudioProcessor::xrSetControl (int slot, const juce::String& id, float value)
{
    if (! xrOn || ! xrAllowedOnSlot (slot, id)) return false;
    return requestParamOnSlot (slot, id, value);
}

void SolutionAudioProcessor::xrFlush()
{
    for (auto it = xrPending.begin(); it != xrPending.end();)
    {
        const int slot = it->first; const auto v = it->second;
        const bool there = xrAllowedOnSlot (slot, "stage_azimuth");
        const bool ok = there && requestParamOnSlot (slot, "stage_azimuth", v[0]) && requestParamOnSlot (slot, "stage_elevation", v[1])
                              && requestParamOnSlot (slot, "stage_distance", v[2]);
        it = (ok || ! there) ? xrPending.erase (it) : std::next (it);
    }
}

void SolutionAudioProcessor::xrTick()
{
    ++xrTicks;
    // Every instance: while any copy in the session serves a headset, keep this track's main controls on the rack (~7 Hz).
    if (rackLinkBus->xrServing.load() > 0 && xrTicks % 4 == 0) xrPublish();
    xrBoardTick();
    if (! xrOn) return;
    xrFlush();
    if (xrTicks % 2 == 0) xrScene();      // ~15 Hz; the headset polls ~10 Hz
}

// ===================== Headset play / stop (5 Dec 2026) =====================
// Off by default, never saved as on. The headset (with the link's token) asks; SolutionDSP::XrLink::plan picks the way
// (ARA playback controller -> The Crate's own clock -> Space in the DAW if switched on); every Solution plug-in of the
// process - in any plug-in file - is on the board (Source/XrBoard.h) and carries out what's asked of it on its own timer.
juce::String SolutionAudioProcessor::XrTarget::label() const
{
    const auto name = p.rackSlot >= 0 ? p.rackLinkBus->slots[(size_t) p.rackSlot].trackName : juce::String();
    return juce::String (SolutionDSP::moduleDisplayName (p.moduleId)) + (name.isNotEmpty() ? " on " + name : juce::String());
}

SolutionDSP::XrLink::TransportState SolutionAudioProcessor::XrTarget::hostState() const
{
    SolutionDSP::XrLink::TransportState st;
    const auto seen = p.hostPosMs.load();
    // the DAW is running audio through us. Signed age: the audio thread's stamp (time | 1, so never 0) can be 1 ms "ahead" of this
    // thread's clock when both land in the same millisecond - unsigned, that read as 49 days old and a headset press did the wrong thing
    const auto age = (juce::int32) (juce::Time::getMillisecondCounter() - seen);
    st.known = seen != 0 && age < 1500;
    st.playing = st.known && p.hostPlaying.load();
    st.ppq = p.hostPpq.load(); st.beatsPerBar = p.hostBeatsPerBar.load(); st.bpm = p.hostBpm.load(); st.hasBar = st.known;
    return st;
}

SolutionDSP::XrLink::TransportState SolutionAudioProcessor::XrTarget::ownState() const
{
    SolutionDSP::XrLink::TransportState st;
    if (! p.isCrate()) return st;
    st.known = true;
    st.bpm = p.hostBpm.load() > 1.0 ? p.hostBpm.load() : 120.0;
    st.beatsPerBar = juce::jmax (1.0, p.crateHostBar.load());
    if (p.crateDjOn.load())
    {
        for (auto& k : p.crateDj.ctl) if (k.beat.load() != nullptr && k.playing.load()) st.playing = true;
        return st;                                   // the decks have no song bar
    }
    st.playing = (p.cratePreview.load() || p.crateLoopMode.load() != crateLoopOff) && ! p.crateClockHeld.load();
    st.ppq = p.crateOwnPpq.load(); st.hasBar = true;
    return st;
}

bool SolutionAudioProcessor::crateOwnClockRunning() const
{
    if (! isCrate() || crateRunningHost()) return false;          // the DAW is playing: The Crate follows it
    return crateDjOn.load() || cratePreview.load() || crateLoopMode.load() != crateLoopOff;
}

bool SolutionAudioProcessor::XrTarget::crateDo (Op op, double ppq)
{
    if (! p.crateOwnClockRunning()) return false;
    if (p.crateDjOn.load())
    {   // DJ decks: stop = pause the decks that play (remembered); play = those again, else the master / a loaded deck
        if (op == Op::locate) return false;
        auto& ctl = p.crateDj.ctl;
        if (op == Op::stop)
        {
            int mask = 0;
            for (size_t k = 0; k < ctl.size(); ++k) if (ctl[k].playing.load()) { mask |= 1 << k; ctl[k].playing.store (false); }
            if (mask != 0) p.crateDjHeldMask = mask;
            return true;
        }
        int mask = p.crateDjHeldMask; p.crateDjHeldMask = 0;
        if (mask == 0) { const int m = p.crateDj.master.load(); mask = m >= 0 ? 1 << m : 1; }
        bool any = false;
        for (size_t k = 0; k < ctl.size(); ++k) if ((mask >> k) & 1) if (ctl[k].beat.load() != nullptr) { ctl[k].playing.store (true); any = true; }
        return any;
    }
    if (op == Op::locate) { p.crateLocateReq.store (juce::jmax (0.0, ppq)); p.crateLoopRestart.store (ppq <= 0.0 && p.crateLoopMode.load() != crateLoopOff); return true; }
    p.crateClockHeld.store (op == Op::stop);
    return true;
}

bool SolutionAudioProcessor::araHasPlaybackController()
{
   #if JucePlugin_Enable_ARA
    if (! araBound()) return false;
    ARA::PlugIn::DocumentController* dc = nullptr;
    if (auto* r = getPlaybackRenderer()) dc = r->getDocumentController();
    else if (auto* v = getEditorView()) dc = v->getDocumentController();
    return dc != nullptr && dc->getHostPlaybackController() != nullptr;
   #else
    return false;
   #endif
}

bool SolutionAudioProcessor::araPlayback (int op, double seconds)
{
   #if JucePlugin_Enable_ARA
    if (! araBound()) return false;
    ARA::PlugIn::DocumentController* dc = nullptr;
    if (auto* r = getPlaybackRenderer()) dc = r->getDocumentController();
    else if (auto* v = getEditorView()) dc = v->getDocumentController();
    auto* pc = dc != nullptr ? dc->getHostPlaybackController() : nullptr;
    if (pc == nullptr) return false;
    if (op == 0) pc->requestStartPlayback();
    else if (op == 1) pc->requestStopPlayback();
    else pc->requestSetPlaybackPosition (juce::jmax (0.0, seconds));
    return true;                                     // a request: the host decides; the play head shows what it did
   #else
    juce::ignoreUnused (op, seconds);
    return false;
   #endif
}

void SolutionAudioProcessor::xrBoardTick()
{
    auto* e = xrEntry;
    if (e == nullptr) return;
    if (e->id.load() != xrEntryId)
    {   // our place was taken while we weren't ticking (a long stall): take a new one
        xrEntry = nullptr;
        if (auto* board = SolutionDSP::XrBoard::board()) xrEntry = SolutionDSP::XrBoard::claim (*board, xrEntryId);
        xrReqSeen = 0;
        if ((e = xrEntry) == nullptr) return;
    }
    using namespace SolutionDSP::XrBoard;
    e->beatMs.store (juce::Time::getMillisecondCounter());
    e->bus.store ((juce::uint64) (juce::pointer_sized_uint) &rackLinkBus.get()); e->slot.store (rackSlot);
    e->caps.store ((xrTarget.araPlayback() ? capAra : 0) | (xrTarget.crateOwnClock() ? capCrateClock : 0) | (xrTarget.crateCanLocate() ? capCrateLocate : 0));
    e->window.store ((juce::uint64) (juce::pointer_sized_uint) xrHostWindow);
    const auto hs = xrTarget.hostState(), os = xrTarget.ownState();
    e->hostKnown.store (hs.known); e->hostPlaying.store (hs.playing); e->hostPpq.store (hs.ppq); e->hostBpb.store (hs.beatsPerBar); e->hostBpm.store (hs.bpm);
    e->ownKnown.store (os.known); e->ownPlaying.store (os.playing); e->ownHasBar.store (os.hasBar); e->ownPpq.store (os.ppq); e->ownBpb.store (os.beatsPerBar); e->ownBpm.store (os.bpm);
    if (xrLabelTick++ % 30 == 0) setLabel (*e, xrTarget.label());
    const int seq = e->reqSeq.load();
    if (seq != xrReqSeen)
    {   // another copy (perhaps in another plug-in file) asks this one to play / stop / go to a bar
        xrReqSeen = seq;
        const int route = e->reqRoute.load(), op = e->reqOp.load(); const double v = e->reqValue.load();
        using Op = SolutionDSP::XrLink::TransportTarget::Op;
        const auto o = op == 0 ? Op::start : op == 1 ? Op::stop : Op::locate;
        const bool ok = route == 1 ? xrTarget.araDo (o, v) : route == 2 ? xrTarget.crateDo (o, v) : false;
        e->ackOk.store (ok ? 1 : 0); e->ackSeq.store (seq);
    }
}

namespace
{
    // Another Solution plug-in on the board, seen from the copy serving the headset: requests go to its mailbox.
    struct BoardTarget final : SolutionDSP::XrLink::TransportTarget
    {
        BoardTarget (SolutionDSP::XrBoard::Entry& en, juce::uint64 myBus) : e (en), bus (myBus) {}
        int rackSlot() const override { return e.bus.load() == bus ? e.slot.load() : -1000; }
        juce::String label() const override { return SolutionDSP::XrBoard::label (e); }
        bool araPlayback() const override { return (e.caps.load() & SolutionDSP::XrBoard::capAra) != 0; }
        bool araDo (Op op, double s) override { SolutionDSP::XrBoard::post (e, 1, (int) op, s); return true; }
        bool crateOwnClock() const override { return (e.caps.load() & SolutionDSP::XrBoard::capCrateClock) != 0; }
        bool crateCanLocate() const override { return (e.caps.load() & SolutionDSP::XrBoard::capCrateLocate) != 0; }
        bool crateDo (Op op, double ppq) override { SolutionDSP::XrBoard::post (e, 2, (int) op, ppq); return true; }
        SolutionDSP::XrLink::TransportState hostState() const override
        { SolutionDSP::XrLink::TransportState s; s.known = e.hostKnown.load() != 0; s.playing = e.hostPlaying.load() != 0; s.hasBar = s.known; s.ppq = e.hostPpq.load(); s.beatsPerBar = e.hostBpb.load(); s.bpm = e.hostBpm.load(); return s; }
        SolutionDSP::XrLink::TransportState ownState() const override
        { SolutionDSP::XrLink::TransportState s; s.known = e.ownKnown.load() != 0; s.playing = e.ownPlaying.load() != 0; s.hasBar = e.ownHasBar.load() != 0; s.ppq = e.ownPpq.load(); s.beatsPerBar = e.ownBpb.load(); s.bpm = e.ownBpm.load(); return s; }
        void* hostWindow() const override { return (void*) (juce::pointer_sized_uint) e.window.load(); }
        SolutionDSP::XrBoard::Entry& e; juce::uint64 bus;
    };
    // This copy itself, straight (no mailbox round trip)
    struct SelfTarget final : SolutionDSP::XrLink::TransportTarget
    {
        explicit SelfTarget (SolutionDSP::XrLink::TransportTarget& t) : me (t) {}
        int rackSlot() const override { return me.rackSlot(); }
        juce::String label() const override { return me.label(); }
        bool araPlayback() const override { return me.araPlayback(); }
        bool araDo (Op op, double s) override { return me.araDo (op, s); }
        bool crateOwnClock() const override { return me.crateOwnClock(); }
        bool crateCanLocate() const override { return me.crateCanLocate(); }
        bool crateDo (Op op, double v) override { return me.crateDo (op, v); }
        SolutionDSP::XrLink::TransportState hostState() const override { return me.hostState(); }
        SolutionDSP::XrLink::TransportState ownState() const override { return me.ownState(); }
        void* hostWindow() const override { return me.hostWindow(); }
        SolutionDSP::XrLink::TransportTarget& me;
    };
}

std::vector<std::unique_ptr<SolutionDSP::XrLink::TransportTarget>> SolutionAudioProcessor::xrBoardTargets()
{
    std::vector<std::unique_ptr<SolutionDSP::XrLink::TransportTarget>> list;
    list.push_back (std::make_unique<SelfTarget> (xrTarget));
    if (auto* board = SolutionDSP::XrBoard::board())
    {
        const auto now = juce::Time::getMillisecondCounter(); const auto myBus = (juce::uint64) (juce::pointer_sized_uint) &rackLinkBus.get();
        for (auto& e : board->entries)
            if (&e != xrEntry && SolutionDSP::XrBoard::alive (e, now)) list.push_back (std::make_unique<BoardTarget> (e, myBus));
    }
    return list;
}

juce::String SolutionAudioProcessor::xrTransportSet (bool on)
{
    xrTransportEnabled.store (on);
    xrTransportLast = {}; xrTransportLastOk = false;
    return on ? "OK:Headset play / stop on - the headset can start and stop the DAW (it still gets no sound)"
              : "OK:Headset play / stop off - the headset can't touch the transport";
}

juce::String SolutionAudioProcessor::xrSpaceSet (bool on)
{
    xrSpaceEnabled = on;
    if (on && ! xrSpaceSupported) return "Pressing Space in the DAW works on Windows only";
    return on ? "OK:Headset play / stop may press Space in the DAW's window (only when ARA or The Crate can't do it)"
              : "OK:Headset play / stop won't press Space in the DAW";
}

juce::String SolutionAudioProcessor::xrTransport (const juce::String& cmdText, int focusSlot)
{
    namespace X = SolutionDSP::XrLink;
    if (! xrOn || ! xrTransportEnabled.load()) return "Headset play / stop is off";
    const auto cmd = X::parseTransport (cmdText);
    auto owned = xrBoardTargets();
    std::vector<X::TransportTarget*> targets; for (auto& t : owned) targets.push_back (t.get());
    const auto plan = X::plan (targets, focusSlot, xrSpaceEnabled, xrSpaceSupported);
    X::TransportState st = plan.route == X::Route::crate && plan.target != nullptr ? plan.target->ownState() : xrTarget.hostState();
    if (plan.route != X::Route::crate && ! st.known)
        for (auto* t : targets) if (const auto h = t->hostState(); h.known) { st = h; break; }
    bool ok = false;
    xrTransportLast = X::run (plan, cmd, st, xrPressSpace, ok);
    xrTransportLastOk = ok; xrTransportLastMs = juce::Time::currentTimeMillis();
    return (ok ? "OK:" : "") + xrTransportLast;
}

juce::var SolutionAudioProcessor::xrTransportState()
{
    namespace X = SolutionDSP::XrLink;
    auto* o = new juce::DynamicObject();
    const bool on = xrTransportEnabled.load();
    o->setProperty ("on", on);
    o->setProperty ("space", xrSpaceEnabled);
    o->setProperty ("keys", "A / X = play / stop, B / Y = back to the start");
    X::Plan plan; X::TransportState st = xrTarget.hostState();
    auto owned = xrBoardTargets();
    std::vector<X::TransportTarget*> targets; for (auto& t : owned) targets.push_back (t.get());
    plan = X::plan (targets, -1, xrSpaceEnabled, xrSpaceSupported);
    if (plan.route == X::Route::crate && plan.target != nullptr) st = plan.target->ownState();
    else if (! st.known) for (auto* t : targets) if (const auto h = t->hostState(); h.known) { st = h; break; }
    o->setProperty ("route", on ? juce::String (X::routeId (plan.route)) : juce::String ("off"));
    o->setProperty ("via", plan.text);
    o->setProperty ("why", plan.why);
    o->setProperty ("locate", plan.route == X::Route::ara || (plan.route == X::Route::crate && plan.target != nullptr && plan.target->crateCanLocate()));
    o->setProperty ("known", st.known);
    o->setProperty ("playing", st.known && st.playing);
    o->setProperty ("source", plan.route == X::Route::crate ? "crate" : "daw");
    if (st.known && st.hasBar) { o->setProperty ("bar", X::barOf (st.ppq, st.beatsPerBar)); o->setProperty ("beat", X::beatOf (st.ppq, st.beatsPerBar)); }
    o->setProperty ("bpm", std::round (st.bpm * 10.0) / 10.0);
    const bool recent = juce::Time::currentTimeMillis() - xrTransportLastMs < 8000;
    o->setProperty ("last", recent ? xrTransportLast : juce::String());
    o->setProperty ("lastOk", recent && xrTransportLastOk);
    return juce::var (o);
}
