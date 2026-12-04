#pragma once
// "Send to Atmos" (4 Dec 2026): one click arms every Solution track in the session; while the DAW plays (or bounces),
// each track records what it sends out (its stereo signal before the speaker placement) together with where it sits
// on the 3D stage (azimuth / elevation / distance / width, ten times a second, exactly in step with the audio).
// When the playback stops, the track you clicked collects every recording and writes, into one folder:
//   - "<name> - objects (ADM BWF).wav": one mono object per channel (each track = a left and a right object at the
//     stage position, spread by its width), with ITU-R BS.2076 ADM object metadata (axml) + the channel map (chna),
//   - "<name> - bed <set>.wav": the same mix rendered onto a speaker bed (7.1.4 by default, any SpeakerSets.h set),
//   - "<name> - objects.json" / ".csv": every object's position over time (a sidecar for tools that can't read ADM),
//   - "<name> - objects.adm.xml": the ADM on its own, and "Read me.txt" (channel order, what is in each file).
// This is not the proprietary master-file format of any one renderer: it is the open ADM BWF + a channel bed.
#include "SpatialRenderer.h"
#include "MetadataExport.h"
#include <juce_audio_formats/juce_audio_formats.h>
#include <atomic>
#include <vector>

namespace SolutionAtmos
{
    struct PosPoint { double t; float az, el, dist, width; };       // t = seconds from the start of this track's recording

    //==========================================================================================
    // One track's recording. arm() / finish() on the message thread; push() on the audio thread (no allocation, no locks).
    class Capture
    {
    public:
        static constexpr double posRate = 10.0;                       // stage positions per second of audio
        static constexpr int maxPoints = 7 * 3600 * 10;               // 7 hours

        ~Capture() { finish(); }

        bool arm (const juce::File& wav, double sampleRate)
        {
            finish();
            wav.getParentDirectory().createDirectory();
            auto os = std::make_unique<juce::FileOutputStream> (wav);
            if (! os->openedOk()) return false;
            os->setPosition (0); os->truncate();
            juce::WavAudioFormat fmt;
            auto* w = fmt.createWriterFor (os.get(), sampleRate, 2, 32, {}, 0);      // 32-bit float: nothing clips, nothing is lost
            if (w == nullptr) return false;
            os.release();
            if (! thread.isThreadRunning()) thread.startThread();
            writer = std::make_unique<juce::AudioFormatWriter::ThreadedWriter> (w, thread, (int) (sampleRate * 8.0));
            points.assign ((size_t) maxPoints, {});
            file = wav; fs = sampleRate;
            nPoints.store (0); samples.store (0); startSample.store (-1); dropped.store (0); state.store (armed);
            return true;
        }

        // The track's output for this block. `pos` is the host's timeline position in samples (-1 = unknown).
        // A jump (loop, locate) or the transport stopping ends the recording; it is kept until finish().
        void push (const float* l, const float* r, int n, bool playing, juce::int64 pos, float az, float el, float dist, float width, bool offline)
        {
            struct InPush { std::atomic<int>& c; InPush (std::atomic<int>& x) : c (x) { c.fetch_add (1, std::memory_order_acq_rel); } ~InPush() { c.fetch_sub (1, std::memory_order_acq_rel); } } guard (inPush);
            const int st = state.load (std::memory_order_acquire);
            if (st != armed && st != recording) return;
            if (! playing) { if (st == recording) state.store (done, std::memory_order_release); return; }
            if (st == armed) { startSample.store (pos); nextPos = pos; state.store (recording, std::memory_order_release); }
            else if (pos >= 0 && nextPos >= 0 && std::llabs (pos - nextPos) > 2) { state.store (done, std::memory_order_release); return; }
            const float* ch[2] = { l, r };
            bool ok = writer->write (ch, n);
            for (int tries = 0; ! ok && offline && tries < 2000; ++tries) { juce::Thread::sleep (2); ok = writer->write (ch, n); }   // a bounce may wait
            if (! ok) dropped.fetch_add (n, std::memory_order_relaxed);
            const auto before = samples.load (std::memory_order_relaxed), after = before + n;
            const auto every = (juce::int64) std::max (1.0, fs / posRate);
            for (juce::int64 k = (before + every - 1) / every; k * every < after; ++k)
            {
                const int i = nPoints.load (std::memory_order_relaxed);
                if (i >= (int) points.size()) break;
                points[(size_t) i] = { (double) (k * every) / fs, az, el, dist, width };
                nPoints.store (i + 1, std::memory_order_release);
            }
            samples.store (after, std::memory_order_release);
            nextPos = pos >= 0 ? pos + n : -1;
        }

        // Stops it, flushes the file and returns what was recorded (message thread).
        struct Result { juce::File file; double sampleRate = 0, startSec = 0, seconds = 0; juce::int64 dropped = 0; std::vector<PosPoint> points; };
        Result finish()
        {
            Result res;
            if (writer == nullptr) { state.store (idle); return res; }
            state.store (idle, std::memory_order_release);
            while (inPush.load (std::memory_order_acquire) > 0) juce::Thread::yield();   // a block that was already writing finishes first
            writer.reset();                                                // flushes the FIFO and closes the file
            res.file = file; res.sampleRate = fs; res.dropped = dropped.load();
            res.seconds = (double) samples.load() / fs;
            res.startSec = startSample.load() >= 0 ? (double) startSample.load() / fs : 0.0;
            res.points.assign (points.begin(), points.begin() + nPoints.load());
            points.clear(); points.shrink_to_fit();
            return res;
        }

        enum State { idle, armed, recording, done };
        int getState() const { return state.load(); }
        double recordedSeconds() const { return fs > 0 ? (double) samples.load() / fs : 0.0; }

    private:
        juce::TimeSliceThread thread { "Send to Atmos writer" };
        std::unique_ptr<juce::AudioFormatWriter::ThreadedWriter> writer;
        std::vector<PosPoint> points;
        std::atomic<int> nPoints { 0 }, state { idle }, inPush { 0 };
        std::atomic<juce::int64> samples { 0 }, startSample { -1 }, dropped { 0 };
        juce::int64 nextPos = -1;
        juce::File file; double fs = 48000.0;
    };

    //==========================================================================================
    // What one track hands over (also as a small JSON manifest, so tracks in other plug-in files take part).
    struct Source
    {
        juce::String name;          // track name (or module name)
        juce::File wav;             // its 2-channel recording
        double startSec = 0;        // where on the timeline it started
        double lfe = 0;             // its LFE send (0..1), used for the bed
        std::vector<PosPoint> points;

        juce::var toVar() const
        {
            auto* o = new juce::DynamicObject();
            o->setProperty ("name", name); o->setProperty ("wav", wav.getFileName()); o->setProperty ("start", startSec); o->setProperty ("lfe", lfe);
            juce::Array<juce::var> pts; for (auto& p : points) pts.add (juce::Array<juce::var> { p.t, p.az, p.el, p.dist, p.width });
            o->setProperty ("points", pts);
            return juce::var (o);
        }
        static Source fromVar (const juce::var& v, const juce::File& folder)
        {
            Source s; s.name = v["name"].toString(); s.wav = folder.getChildFile (v["wav"].toString()); s.startSec = v["start"]; s.lfe = v["lfe"];
            if (auto* a = v["points"].getArray()) for (auto& p : *a) if (p.size() >= 5) s.points.push_back ({ (double) p[0], (float) p[1], (float) p[2], (float) p[3], (float) p[4] });
            return s;
        }
        PosPoint at (double t) const                                 // the position at t seconds into the recording (held between points)
        {
            if (points.empty()) return { t, 0, 0, 2, 1 };
            auto it = std::upper_bound (points.begin(), points.end(), t, [] (double x, const PosPoint& p) { return x < p.t; });
            return it == points.begin() ? points.front() : *std::prev (it);
        }
    };

    // Where each half of a stereo track goes as an object: the same spread the speaker renderer uses (+-30 deg x width).
    inline float halfSpread (float width) { return 30.0f * juce::jlimit (0.0f, 2.0f, width); }

    struct Options
    {
        const SolutionDSP::SpeakerSet* bed = nullptr;   // nullptr = Cinema 7.1.4
        int maxObjects = 118;                           // the usual object limit of an object renderer; more = one mono object per track
        juce::String title = "Session";
    };
    struct Report
    {
        juce::String error, note;
        juce::File folder, objectsWav, bedWav, json, csv, adm, readme;
        int objects = 0, bedChannels = 0, tracks = 0; bool stereoObjects = true, bedFloat = false; double seconds = 0, bedPeak = 0;
        juce::StringArray objectNames;
    };

    inline juce::String csvField (const juce::String& s) { return s.containsAnyOf (",\"\n") ? "\"" + s.replace ("\"", "\"\"") + "\"" : s; }

    // Writes everything into `folder`. Runs on any background thread. progress: 0..1.
    inline Report exportSession (std::vector<Source> sources, const juce::File& folder, const Options& opt, std::atomic<float>* progress = nullptr,
                                 std::function<bool()> cancelled = {})
    {
        Report rep; rep.folder = folder;
        juce::WavAudioFormat fmt;
        struct Track { Source src; std::unique_ptr<juce::AudioFormatReader> rd; juce::int64 offset = 0; };
        std::vector<Track> tracks;
        double sr = 0, t0 = 1e18, t1 = 0;
        for (auto& s : sources)
        {
            std::unique_ptr<juce::AudioFormatReader> r (fmt.createReaderFor (new juce::FileInputStream (s.wav), true));
            if (r == nullptr || r->lengthInSamples <= 0 || r->numChannels < 1) continue;
            if (sr == 0) sr = r->sampleRate;
            if (std::abs (r->sampleRate - sr) > 0.5) continue;                       // one sample rate per session
            t0 = std::min (t0, s.startSec); t1 = std::max (t1, s.startSec + (double) r->lengthInSamples / sr);
            tracks.push_back ({ std::move (s), std::move (r), 0 });
        }
        if (tracks.empty()) { rep.error = "Nothing was recorded - press Send to Atmos, play the song, then stop"; return rep; }
        std::stable_sort (tracks.begin(), tracks.end(), [] (const Track& a, const Track& b) { return a.src.name.compareNatural (b.src.name) < 0; });
        for (auto& t : tracks) t.offset = (juce::int64) std::llround ((t.src.startSec - t0) * sr);
        {   // tracks with the same name (hosts that don't tell plug-ins the track name) get numbers: "The Stage 1", "The Stage 2"
            std::map<juce::String, int> count, seen; for (auto& t : tracks) ++count[t.src.name];
            for (auto& t : tracks) if (count[t.src.name] > 1) { const auto n = t.src.name; t.src.name = n + " " + juce::String (++seen[n]); }
        }
        const juce::int64 total = (juce::int64) std::llround ((t1 - t0) * sr);
        rep.tracks = (int) tracks.size(); rep.seconds = (double) total / sr;
        rep.stereoObjects = (int) tracks.size() * 2 <= opt.maxObjects;
        const int perTrack = rep.stereoObjects ? 2 : 1;
        rep.objects = (int) tracks.size() * perTrack;
        const auto& bedSet = opt.bed != nullptr ? *opt.bed : *SolutionDSP::findSpeakerSet ("c714");
        rep.bedChannels = bedSet.count;
        folder.createDirectory();
        const auto base = juce::File::createLegalFileName (opt.title);
        rep.objectsWav = folder.getChildFile (base + " - objects (ADM BWF).wav");
        rep.bedWav = folder.getChildFile (base + " - bed " + juce::String (bedSet.id) + ".wav");
        rep.json = folder.getChildFile (base + " - objects.json"); rep.csv = folder.getChildFile (base + " - objects.csv");
        rep.adm = folder.getChildFile (base + " - objects.adm.xml"); rep.readme = folder.getChildFile ("Read me.txt");

        // ---- pass 1: objects WAV (24-bit, one mono object per channel) + the bed (float, so nothing clips)
        const auto objTmp = folder.getChildFile (base + " - objects (no metadata yet).wav");
        const juce::int64 objBytes = total * rep.objects * 3;
        const bool objFits = objBytes + 1024 * 1024 < 0xFFFFFFFFLL;               // a plain WAV stops at 4 GB (RF64 isn't written)
        std::unique_ptr<juce::AudioFormatWriter> objW, bedW;
        if (objFits)
        {
            auto os = std::make_unique<juce::FileOutputStream> (objTmp); os->setPosition (0); os->truncate();
            objW.reset (fmt.createWriterFor (os.get(), sr, juce::AudioChannelSet::discreteChannels (rep.objects), 24, {}, 0)); if (objW) os.release();
        }
        {
            auto os = std::make_unique<juce::FileOutputStream> (rep.bedWav); os->setPosition (0); os->truncate();
            bedW.reset (fmt.createWriterFor (os.get(), sr, juce::AudioChannelSet::discreteChannels (bedSet.count), 32, {}, 0)); if (bedW) os.release();
        }
        if (bedW == nullptr) { rep.error = "Couldn't write " + rep.bedWav.getFullPathName(); return rep; }
        std::vector<SolutionDSP::SpatialRenderer> rend (tracks.size());
        for (auto& r : rend) r.prepareSet (bedSet, sr);
        const int block = 1024;
        juce::AudioBuffer<float> in (2, block), obj (std::max (1, rep.objects), block), bed (bedSet.count, block), one (bedSet.count, block);
        for (juce::int64 pos = 0; pos < total; pos += block)
        {
            if (cancelled && cancelled()) { rep.error = "Stopped"; return rep; }
            const int n = (int) std::min<juce::int64> (block, total - pos);
            obj.clear(); bed.clear();
            for (size_t k = 0; k < tracks.size(); ++k)
            {
                auto& t = tracks[k];
                in.clear();
                const juce::int64 from = pos - t.offset;
                if (from + n > 0 && from < t.rd->lengthInSamples)
                {
                    const juce::int64 s0 = std::max<juce::int64> (0, from); const int skip = (int) (s0 - from);
                    const int cnt = (int) std::min<juce::int64> (n - skip, t.rd->lengthInSamples - s0);
                    if (cnt > 0)
                    {
                        float* d[2] = { in.getWritePointer (0, skip), in.getWritePointer (1, skip) };
                        t.rd->read (d, t.rd->numChannels > 1 ? 2 : 1, s0, cnt);
                        if (t.rd->numChannels == 1) in.copyFrom (1, skip, in, 0, skip, cnt);
                    }
                }
                const auto p = t.src.at ((double) std::max<juce::int64> (0, from) / sr);
                if (rep.stereoObjects) { obj.copyFrom ((int) k * 2, 0, in, 0, 0, n); obj.copyFrom ((int) k * 2 + 1, 0, in, 1, 0, n); }
                else { obj.copyFrom ((int) k, 0, in.getReadPointer (0), n, 0.5f); obj.addFrom ((int) k, 0, in, 1, 0, n, 0.5f); }
                rend[k].render (in.getReadPointer (0), in.getReadPointer (1), one, n, p.az, p.el, p.width, (float) t.src.lfe);
                for (int c = 0; c < bedSet.count; ++c) bed.addFrom (c, 0, one, c, 0, n);
            }
            if (objW != nullptr) objW->writeFromAudioSampleBuffer (obj, 0, n);
            bedW->writeFromAudioSampleBuffer (bed, 0, n);
            for (int c = 0; c < bedSet.count; ++c) rep.bedPeak = std::max (rep.bedPeak, (double) bed.getMagnitude (c, 0, n));
            if (progress != nullptr) progress->store ((float) ((double) pos / (double) std::max<juce::int64> (1, total)) * 0.9f);
        }
        objW.reset(); bedW.reset();
        rep.bedFloat = true;

        // ---- metadata: every object's path (left / right halves keep the stereo spread), times from the file start
        std::vector<SolutionMeta::Track> meta;
        for (auto& t : tracks)
            for (int h = 0; h < perTrack; ++h)
            {
                SolutionMeta::Track m; m.name = t.src.name + (perTrack == 2 ? (h == 0 ? " L" : " R") : juce::String());
                for (auto& p : t.src.points)
                {
                    const double tt = p.t + (double) t.offset / sr;
                    SolutionCinema::Pos q; q.az = perTrack == 2 ? p.az + (h == 0 ? -1.0f : 1.0f) * halfSpread (p.width) : p.az; q.el = p.el; q.dist = p.dist;
                    q.width = perTrack == 2 ? std::min (1.0f, p.width * 0.5f) : p.width;
                    while (q.az > 180.0f) q.az -= 360.0f; while (q.az < -180.0f) q.az += 360.0f;
                    m.points[(long long) std::llround (tt * SolutionCinema::Trajectory::rate)] = q;
                }
                if (m.points.empty()) m.points[0] = {};
                rep.objectNames.add (m.name);
                meta.push_back (std::move (m));
            }
        const auto admXml = SolutionMeta::buildAdm (meta, rep.seconds, 1);
        rep.adm.replaceWithText (admXml);
        if (objFits)
        {
            juce::String err;
            if (! SolutionMeta::embed (objTmp, rep.objectsWav, admXml, SolutionMeta::buildIxml (meta, opt.title), SolutionMeta::buildChna (rep.objects, 1), err))
                { rep.note = "Objects WAV without metadata (" + err + ")"; objTmp.moveFileTo (rep.objectsWav); }
            objTmp.deleteFile();
        }
        else { rep.objectsWav = juce::File(); rep.note = "The objects file would pass 4 GB (a plain WAV can't): use the bed + the JSON / CSV / ADM XML sidecars, or send a shorter part"; }

        // ---- sidecars: JSON + CSV (seconds from the file start, the suite's angles: + azimuth = right; ADM's are + left)
        {
            juce::Array<juce::var> objs;
            for (size_t i = 0; i < meta.size(); ++i)
            {
                auto* o = new juce::DynamicObject(); o->setProperty ("name", meta[i].name); o->setProperty ("channel", (int) i + 1);
                juce::Array<juce::var> pts;
                for (auto& [k, p] : meta[i].points) pts.add (juce::Array<juce::var> { (double) k / SolutionCinema::Trajectory::rate, p.az, p.el, p.dist, p.width });
                o->setProperty ("points", pts); objs.add (juce::var (o));
            }
            juce::Array<juce::var> bedCh; for (int c = 0; c < bedSet.count; ++c)
            { auto* b = new juce::DynamicObject(); b->setProperty ("channel", c + 1); b->setProperty ("label", bedSet.spk[c].label); b->setProperty ("az", bedSet.spk[c].az);
              b->setProperty ("el", bedSet.spk[c].el); b->setProperty ("lfe", bedSet.spk[c].lfe); bedCh.add (juce::var (b)); }
            auto* root = new juce::DynamicObject();
            root->setProperty ("format", "Billet Audio Works - The Solution object export 1");
            root->setProperty ("title", opt.title); root->setProperty ("sampleRate", sr); root->setProperty ("seconds", rep.seconds);
            root->setProperty ("timelineStart", t0);
            root->setProperty ("angles", "degrees; azimuth + = right, elevation + = up; distance in metres (stage units); width 0..2");
            root->setProperty ("objectsFile", rep.objectsWav.getFileName()); root->setProperty ("bedFile", rep.bedWav.getFileName());
            root->setProperty ("bedLayout", bedSet.name); root->setProperty ("bed", bedCh); root->setProperty ("objects", objs);
            rep.json.replaceWithText (juce::JSON::toString (juce::var (root)));
            juce::String csv = "time_s,object,channel,azimuth_deg,elevation_deg,distance_m,width\n";
            for (size_t i = 0; i < meta.size(); ++i)
                for (auto& [k, p] : meta[i].points)
                    csv << juce::String ((double) k / SolutionCinema::Trajectory::rate, 2) << "," << csvField (meta[i].name) << "," << (int) i + 1 << ","
                        << juce::String (p.az, 2) << "," << juce::String (p.el, 2) << "," << juce::String (p.dist, 3) << "," << juce::String (p.width, 3) << "\n";
            rep.csv.replaceWithText (csv);
        }
        {
            juce::String t;
            t << "Send to Atmos - " << opt.title << "\n" << juce::String (rep.tracks) << " tracks, " << juce::String (rep.seconds, 1) << " s at " << juce::String (sr, 0) << " Hz"
              << " (timeline start " << juce::String (t0, 3) << " s)\n\n";
            if (rep.objectsWav != juce::File())
                t << rep.objectsWav.getFileName() << "\n  " << rep.objects << " mono objects, 24-bit, ADM object metadata (ITU-R BS.2076, axml + chna). "
                  << (rep.stereoObjects ? "Each track is two objects (L / R) at its stage position." : "Each track is one mono object (more than " + juce::String (opt.maxObjects / 2) + " tracks).")
                  << "\n  Import it in a DAW or renderer that reads ADM BWF objects. Channel order:\n";
            for (int i = 0; i < rep.objectNames.size(); ++i) t << "    " << (i + 1) << ". " << rep.objectNames[i] << "\n";
            t << "\n" << rep.bedWav.getFileName() << "\n  " << bedSet.name << ", " << bedSet.count << " channels, 32-bit float (peak " << juce::String (juce::Decibels::gainToDecibels (rep.bedPeak, -120.0), 1)
              << " dBFS). Speaker channel audio, not objects - put it on a bed / multichannel track. Channel order:\n    ";
            for (int c = 0; c < bedSet.count; ++c) t << (c + 1) << " " << bedSet.spk[c].label << (c + 1 < bedSet.count ? ", " : "\n");
            t << "\n" << rep.json.getFileName() << " / " << rep.csv.getFileName() << "\n  Every object's position over time (seconds from the file start; azimuth + = right).\n"
              << rep.adm.getFileName() << "\n  The same ADM metadata on its own.\n";
            if (rep.note.isNotEmpty()) t << "\nNote: " << rep.note << "\n";
            rep.readme.replaceWithText (t);
        }
        if (progress != nullptr) progress->store (1.0f);
        return rep;
    }
}
