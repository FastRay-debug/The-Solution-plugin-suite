#pragma once
// Headset play / stop across plug-in files (5 Dec 2026).
// Every Solution plug-in file (The Stage.vst3, The Crate.vst3, ...) is its own library with its own statics, so the rack bus
// (a SharedResourcePointer) is only shared by copies of the same file. The headset's play / stop has to reach whichever
// plug-in can do it - for example the headset link served by The Stage, ARA in The Crate - so this is one small board for
// the whole DAW process: plain memory from the operating system (not any one library's heap, so it outlives a plug-in file
// being unloaded), found through a process environment variable that carries the process id (a child process that inherits
// the variable sees another id and makes its own). Lock-free atomics only; a layout / version check keeps an older plug-in
// file from reading it wrongly. Message thread writes requests; the owner of an entry carries them out on its own timer.
#include <juce_core/juce_core.h>
#include <atomic>
#include <cstring>

namespace SolutionDSP::XrBoard
{
    static_assert (std::atomic<double>::is_always_lock_free && std::atomic<juce::uint64>::is_always_lock_free, "lock-free atomics needed");

    enum Caps { capAra = 1, capCrateClock = 2, capCrateLocate = 4 };

    struct Entry
    {
        std::atomic<juce::uint64> id;            // 0 = free; random per plug-in copy
        std::atomic<juce::uint64> bus;           // which plug-in file's rack it is on (its slot numbers mean something there only)
        std::atomic<int> slot;
        std::atomic<juce::uint32> beatMs;        // heartbeat: older than 2 s = gone (a crash, a plug-in file unloaded)
        std::atomic<int> caps;
        std::atomic<juce::uint64> window;        // the DAW's main window (Windows), once the plug-in's window was opened
        std::atomic<int> hostKnown, hostPlaying, ownKnown, ownPlaying, ownHasBar;
        std::atomic<double> hostPpq, hostBpb, hostBpm, ownPpq, ownBpb, ownBpm;
        std::atomic<int> reqSeq, reqOp;          // request: op 0 start, 1 stop, 2 locate (value: seconds for ARA, ppq for The Crate)
        std::atomic<double> reqValue;
        std::atomic<int> reqRoute;               // 1 = ARA, 2 = The Crate's own clock
        std::atomic<int> ackSeq, ackOk;
        std::atomic<int> labelGen;               // odd while the label is being written
        char label[72];
    };

    struct Board
    {
        static constexpr juce::uint32 magicValue = 0x53584231u;   // "SXB1"
        static constexpr int maxEntries = 64;
        std::atomic<juce::uint32> magic;
        std::atomic<int> layout;                  // sizeof (Board): a different build's layout is never read
        Entry entries[maxEntries];
    };

    juce::uint64 processId();
    // The board of this process (nullptr only if the system refused 20 KB). Call on the message thread.
    // Defined in RemoteControl.cpp (built into every target that has the engine), so no system headers leak in here.
    Board* board();

    inline bool alive (const Entry& e, juce::uint32 nowMs) { return e.id.load() != 0 && nowMs - e.beatMs.load() < 2000u; }

    inline Entry* claim (Board& b, juce::uint64 id)
    {
        const auto now = juce::Time::getMillisecondCounter();
        for (auto& e : b.entries)
        {
            auto cur = e.id.load();
            if (cur != 0 && alive (e, now)) continue;
            if (e.id.compare_exchange_strong (cur, id))
            {
                e.beatMs.store (now); e.caps.store (0); e.window.store (0); e.reqSeq.store (0); e.ackSeq.store (0); e.ackOk.store (0);
                e.hostKnown.store (0); e.ownKnown.store (0);
                return &e;
            }
        }
        return nullptr;
    }
    inline void release (Entry* e, juce::uint64 id) { if (e != nullptr) { auto cur = id; e->id.compare_exchange_strong (cur, (juce::uint64) 0); } }

    inline void setLabel (Entry& e, const juce::String& s)
    {
        e.labelGen.fetch_add (1);
        std::memset (e.label, 0, sizeof (e.label));
        s.copyToUTF8 (e.label, sizeof (e.label) - 1);
        e.labelGen.fetch_add (1);
    }
    inline juce::String label (const Entry& e)
    {
        for (int tries = 0; tries < 4; ++tries)
        {
            const int g = e.labelGen.load();
            if (g & 1) continue;
            char copy[sizeof (e.label)]; std::memcpy (copy, e.label, sizeof (copy)); copy[sizeof (copy) - 1] = 0;
            if (e.labelGen.load() == g) return juce::String::fromUTF8 (copy);
        }
        return "a Solution plug-in";
    }

    // Ask the entry's owner to do something; it answers on its own timer (ackSeq / ackOk).
    inline int post (Entry& e, int route, int op, double value)
    {
        e.reqRoute.store (route); e.reqOp.store (op); e.reqValue.store (value);
        return e.reqSeq.fetch_add (1) + 1;
    }
}
