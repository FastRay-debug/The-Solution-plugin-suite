#pragma once

#include <juce_core/juce_core.h>
#include <atomic>
#include <functional>
#include <random>
#include <map>
#include "XrLink.h"

// Phone / tablet remote: a tiny HTTP server on the local network. Off by default.
// The phone opens http://<computer-ip>:<port>/, enters the 6-digit code shown in the plugin,
// and gets a 128-bit token; every API call needs that token.
namespace SolutionDSP
{
    class RemoteServer : private juce::Thread
    {
    public:
        struct Host
        {
            std::function<juce::String()> getPage;                               // mobile HTML
            std::function<juce::var()> getState;                                 // any thread
            std::function<void (const juce::String&, float)> setParam;           // called on the message thread
            std::function<void (const juce::String&)> loadPreset;                // called on the message thread
            std::function<void (float, float)> setHead;                          // head yaw/pitch in degrees (any thread)
            std::function<void (const juce::String&, const juce::MemoryBlock&, const juce::String&, const juce::String&)> saveSkin;   // message thread
            std::function<void (std::function<void()>)> runOnMessageThread;
            std::function<void (const juce::String&, const juce::var&)> command;   // module commands (The Crate: keep / skip / next ...), message thread
            // The Crate's phone preview link (no pairing code: the link itself carries a 128-bit token). Any thread.
            std::function<juce::var()> previewInfo;
            std::function<bool (juce::MemoryBlock&)> previewAudio;
            // The Crate's artist cue monitor: 16-bit stereo PCM from sample `from` (-1 = start now); next index + rate back
            std::function<bool (juce::int64, juce::MemoryBlock&, juce::int64&, int&)> cueAudio;
            // Headset over Wi-Fi (/x/<token>/): the 3D page + its script, the scene (any thread, cached by the plug-in),
            // which controls a track lets a headset write (any thread), and moves / control changes (message thread).
            std::function<juce::String()> xrPage;
            std::function<bool (juce::MemoryBlock&)> xrScript;
            std::function<juce::String()> xrState;
            std::function<bool (int, const juce::String&)> xrAllowed;
            std::function<void (int, float, float, float, bool)> xrMove;          // slot, x, y, z (metres, listener-relative), released
            std::function<void (int, const juce::String&, float)> xrParam;       // slot, control id, real value
            std::function<bool()> xrTransportAllowed;                            // headset play / stop switched on (any thread)
            std::function<void (const juce::String&, int)> xrTransport;          // command, focused slot (message thread)
        };

        explicit RemoteServer (Host h) : juce::Thread ("Solution Remote"), host (std::move (h)) {}
        ~RemoteServer() override { stop(); }

        // Returns false if no port in the range could be opened.
        bool start (int firstPort = 47800, int numPorts = 100, const juce::String& bindAddress = {});
        void stop();
        bool isRunning() const { return isThreadRunning() && port > 0; }
        int getPort() const { return port; }
        juce::String getPairingCode() const { return code; }
        juce::String getUrl() const;            // http://192.168.x.x:port/
        int getConnectedDevices() const { return pairedCount.load(); }

        static juce::String findLanAddress();

        // Phone preview link: http://<lan-ip>:<port>/p/<token>/ - a page that plays The Crate's current beat.
        // Empty token = the link is off (every /p/ request gets 404).
        void setPreviewToken (const juce::String& t) { const juce::ScopedLock sl (previewLock); previewToken = t; }
        juce::String getPreviewUrl() const { const juce::ScopedLock sl (previewLock); return previewToken.isEmpty() || port == 0 ? juce::String() : getUrl() + "p/" + previewToken + "/"; }
        static juce::String makeToken();
        static juce::String previewPage();
        // Artist cue monitor: http://<lan-ip>:<port>/c/<token>/ (empty token = off, 404)
        void setCueToken (const juce::String& t) { const juce::ScopedLock sl (previewLock); cueToken = t; }
        juce::String getCueUrl() const { const juce::ScopedLock sl (previewLock); return cueToken.isEmpty() || port == 0 ? juce::String() : getUrl() + "c/" + cueToken + "/"; }
        static juce::String cuePage();
        // Headset over Wi-Fi: http://<lan-ip>:<port>/x/<token>/ (QR / full link) and http://<lan-ip>:<port>/vr + an
        // 8-character code (easy to type on a headset). Empty token = off: /x/ and /vr answer 404.
        void setXrToken (const juce::String& t, const juce::String& shortCode)
        { const juce::ScopedLock sl (previewLock); xrToken = t; xrCode = shortCode; xrFailed = 0; xrLockedUntilMs = 0; xrRate.reset(); }
        juce::String getXrUrl() const { const juce::ScopedLock sl (previewLock); return xrToken.isEmpty() || port == 0 ? juce::String() : getUrl() + "x/" + xrToken + "/"; }
        juce::String getXrShortUrl() const { const juce::ScopedLock sl (previewLock); return xrToken.isEmpty() || port == 0 ? juce::String() : getUrl() + "vr"; }
        juce::String getOrigin() const { return port == 0 ? juce::String() : "http://" + findLanAddress() + ":" + juce::String (port); }
        int getXrClients() const { return xrClientCount.load(); }      // headsets / browsers that asked for the scene in the last 4 s
        static juce::String xrCodePage();

    private:
        void run() override;
        void handle (juce::StreamingSocket& client);
        void respond (juce::StreamingSocket& s, int status, const juce::String& contentType, const juce::String& body);
        void respondBytes (juce::StreamingSocket& s, const juce::String& contentType, const juce::MemoryBlock& data, const juce::String& rangeHeader);

        Host host;
        juce::StreamingSocket listener;
        int port = 0;
        juce::String code;
        juce::StringArray tokens;               // server thread only
        std::atomic<int> pairedCount { 0 };
        int failedAttempts = 0;
        juce::uint32 lockedUntilMs = 0;
        juce::CriticalSection previewLock; juce::String previewToken, cueToken, xrToken, xrCode;
        int xrFailed = 0; juce::uint32 xrLockedUntilMs = 0;                  // under previewLock
        XrLink::RateLimit xrRate;                                            // headset play / stop, under previewLock
        std::map<juce::String, juce::uint32> xrSeen;                        // server thread only: peer address -> last scene request
        std::atomic<int> xrClientCount { 0 };
        void handleXr (juce::StreamingSocket& s, const juce::String& method, const juce::String& path, const juce::String& body, const juce::String& requestLine);
    };
}
