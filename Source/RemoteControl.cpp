#if defined (_WIN32)
 #ifndef NOMINMAX
  #define NOMINMAX
 #endif
 #include <windows.h>
#else
 #include <sys/mman.h>
 #include <unistd.h>
#endif
#include "RemoteControl.h"
#include "XrLink.h"
#include "XrBoard.h"
#include <cstdlib>
#include <cstring>

namespace SolutionDSP
{
namespace
{
    juce::String statusText (int s)
    {
        switch (s) { case 200: return "OK"; case 202: return "Accepted"; case 400: return "Bad Request"; case 401: return "Unauthorized"; case 403: return "Forbidden";
                     case 404: return "Not Found"; case 413: return "Payload Too Large"; case 429: return "Too Many Requests"; default: return "Error"; }
    }

    // OS-backed randomness (RtlGenRandom on Windows, arc4random / urandom elsewhere) for codes and tokens.
    juce::uint32 secureRandom()
    {
        static std::random_device rd;
        return (juce::uint32) rd();
    }

    juce::String randomHex (int bytes)
    {
        juce::String s;
        for (int i = 0; i < bytes; ++i) s << juce::String::toHexString ((int) (secureRandom() & 0xff)).paddedLeft ('0', 2);
        return s;
    }
}

juce::String RemoteServer::makeToken() { return randomHex (16); }

// Sends `data` (a WAV for the phone preview), honouring a single "Range: bytes=a-b" (phones' media players ask for one).
void RemoteServer::respondBytes (juce::StreamingSocket& s, const juce::String& contentType, const juce::MemoryBlock& data, const juce::String& rangeHeader)
{
    const juce::int64 total = (juce::int64) data.getSize();
    juce::int64 a = 0, b = total - 1; bool partial = false;
    if (rangeHeader.startsWithIgnoreCase ("bytes=") && total > 0)
    {
        const auto spec = rangeHeader.substring (6).upToFirstOccurrenceOf (",", false, false).trim();
        const auto lo = spec.upToFirstOccurrenceOf ("-", false, false).trim(), hi = spec.fromFirstOccurrenceOf ("-", false, false).trim();
        if (lo.isEmpty() && hi.isNotEmpty()) { a = juce::jmax ((juce::int64) 0, total - hi.getLargeIntValue()); }
        else { a = lo.getLargeIntValue(); if (hi.isNotEmpty()) b = juce::jmin (total - 1, hi.getLargeIntValue()); }
        if (a < 0 || a >= total || b < a)
        {
            juce::String head; head << "HTTP/1.1 416 Range Not Satisfiable\r\nContent-Range: bytes */" << total << "\r\nContent-Length: 0\r\nConnection: close\r\n\r\n";
            s.write (head.toRawUTF8(), (int) head.getNumBytesAsUTF8()); return;
        }
        partial = true;
    }
    const juce::int64 len = total > 0 ? b - a + 1 : 0;
    juce::String head;
    head << "HTTP/1.1 " << (partial ? "206 Partial Content" : "200 OK") << "\r\nContent-Type: " << contentType << "\r\nContent-Length: " << len
         << "\r\nAccept-Ranges: bytes\r\n" << (partial ? "Content-Range: bytes " + juce::String (a) + "-" + juce::String (b) + "/" + juce::String (total) + "\r\n" : juce::String())
         << "Cache-Control: no-store\r\nX-Content-Type-Options: nosniff\r\nConnection: close\r\n\r\n";
    s.write (head.toRawUTF8(), (int) head.getNumBytesAsUTF8());
    const auto* p = static_cast<const char*> (data.getData()) + a;
    for (juce::int64 done = 0; done < len; )
    {
        const int n = s.write (p + done, (int) juce::jmin ((juce::int64) 65536, len - done));
        if (n <= 0) break;
        done += n;
    }
}

juce::String RemoteServer::cuePage()
{
    return R"HTML(<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>The Crate - artist cue</title>
<style>body{margin:0;font-family:system-ui,sans-serif;background:#111;color:#eee;display:flex;flex-direction:column;align-items:center;gap:14px;padding:28px 16px;text-align:center}
h1{font-size:15px;letter-spacing:.2em;color:#ff7a1a;margin:0}button{font-size:20px;padding:18px 30px;border-radius:12px;border:0;background:#ff7a1a;color:#111;font-weight:700}
#st{font-size:13px;color:#aaa;max-width:340px}#lv{width:260px;height:10px;background:#333;border-radius:5px;overflow:hidden}#lv i{display:block;height:100%;width:0;background:#4c4}</style></head>
<body><h1>ARTIST CUE MIX</h1><button id="go">&#9654; LISTEN</button><div id="lv"><i id="bar"></i></div><div id="st">Plug in your headphones and tap LISTEN.<br>Phones over Wi-Fi hear the mix a little late (about a third of a second) - fine for rehearsing, not for tight timing.</div>
<script>
let ctx = null, next = -1, at = 0, rate = 24000, running = false, gap = 0;
const st = document.getElementById('st'), bar = document.getElementById('bar');
async function pull() {
  if (!running) return;
  try {
    const r = await fetch('pcm?from=' + next, { cache: 'no-store' });
    if (r.status !== 200) { st.textContent = 'The cue mix is off in The Crate.'; setTimeout(pull, 1000); return; }
    next = +r.headers.get('X-Next'); rate = +r.headers.get('X-Rate') || rate;
    const pcm = new Int16Array(await r.arrayBuffer()), frames = pcm.length / 2;
    if (frames > 0) {
      const b = ctx.createBuffer(2, frames, rate), L = b.getChannelData(0), R = b.getChannelData(1); let pk = 0;
      for (let i = 0; i < frames; i++) { L[i] = pcm[2 * i] / 32767; R[i] = pcm[2 * i + 1] / 32767; pk = Math.max(pk, Math.abs(L[i])); }
      const now = ctx.currentTime; if (at < now + 0.05 || at > now + 1.0) at = now + 0.15;
      const src = ctx.createBufferSource(); src.buffer = b; src.connect(ctx.destination); src.start(at); at += frames / rate;
      bar.style.width = Math.min(100, pk * 140) + '%';
      st.textContent = 'Listening - about ' + Math.round((at - now) * 1000 + 120) + ' ms behind the studio.';
    }
  } catch (e) { st.textContent = 'Lost the connection - same Wi-Fi as the studio computer?'; }
  setTimeout(pull, 80);
}
document.getElementById('go').onclick = () => {
  if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)();
  ctx.resume(); running = !running; next = -1;
  document.getElementById('go').innerHTML = running ? '&#9632; STOP' : '&#9654; LISTEN'; if (running) pull(); else st.textContent = 'Stopped.';
};
</script></body></html>)HTML";
}

juce::String RemoteServer::previewPage()
{
    return R"PAGE(<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>The Crate - beat preview</title>
<style>
 body{margin:0;background:#0b0d10;color:#e5e7eb;font-family:-apple-system,Segoe UI,Roboto,sans-serif;display:flex;min-height:100vh;align-items:center;justify-content:center}
 .card{width:min(92vw,420px);background:#14181e;border:1px solid #2a313b;border-radius:14px;padding:22px;box-sizing:border-box;text-align:center}
 .lab{font-size:11px;letter-spacing:.18em;color:#f59e0b}
 h1{font-size:22px;margin:10px 0 4px;word-wrap:break-word}
 .meta{color:#9ca3af;font-size:14px;min-height:18px}
 audio{width:100%;margin-top:16px}
 .note{color:#6b7280;font-size:12px;margin-top:12px;line-height:1.45}
 .new{display:none;margin-top:12px;background:#f59e0b;color:#111;border:0;border-radius:8px;padding:10px 16px;font-size:15px;font-weight:700}
</style></head><body><div class="card">
 <div class="lab">THE CRATE · BEAT PREVIEW</div>
 <h1 id="n">Loading…</h1><div class="meta" id="m"></div>
 <audio id="a" controls loop preload="auto"></audio>
 <button class="new" id="nb">▶ NEW BEAT - TAP TO LOAD</button>
 <div class="note">The beat as it sounds in the session right now (tempo, key, levels). Same Wi-Fi only; nothing goes online. When the producer swaps the beat, it shows up here.</div>
</div><script>
 const base = location.pathname.replace(/\/$/, '');
 let serial = -1;
 const a = document.getElementById('a'), nb = document.getElementById('nb');
 function load(s){ serial = s; a.src = base + '/beat.wav?v=' + s; nb.style.display = 'none'; }
 nb.onclick = () => { load(+nb.dataset.s); a.play(); };
 async function poll(){
   try {
     const r = await fetch(base + '/info', { cache: 'no-store' });
     if (r.ok) {
       const i = await r.json();
       document.getElementById('n').textContent = i.name || 'No beat playing';
       document.getElementById('m').textContent = i.battle ? 'BLIND BATTLE · names are hidden until the vote is done' : i.ready ? [i.bpm ? i.bpm + ' BPM' : '', i.key || '', i.seconds ? Math.round(i.seconds) + ' s' : ''].filter(Boolean).join(' · ') : (i.name ? 'getting it ready…' : '');
       if (i.ready && i.serial !== serial) { if (serial < 0 || a.paused) load(i.serial); else { nb.dataset.s = i.serial; nb.style.display = 'inline-block'; } }
     } else document.getElementById('m').textContent = 'The link was turned off in The Crate';
   } catch (e) { document.getElementById('m').textContent = 'Can't reach the computer - same Wi-Fi?'; }
   setTimeout(poll, 3000);
 }
 poll();
</script></body></html>)PAGE";
}

juce::String RemoteServer::xrCodePage()
{
    return R"XR(<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>The Solution - headset link</title>
<style>body{margin:0;background:#0b0d10;color:#e5e7eb;font-family:system-ui,sans-serif;display:flex;min-height:100vh;align-items:center;justify-content:center}
.card{width:min(92vw,460px);background:#14181e;border:1px solid #2a313b;border-radius:14px;padding:26px;box-sizing:border-box;text-align:center}
.lab{font-size:12px;letter-spacing:.18em;color:#f59e0b}input{font:700 30px monospace;letter-spacing:.15em;text-transform:uppercase;width:100%;box-sizing:border-box;
padding:14px;margin:18px 0 12px;border-radius:10px;border:1px solid #3a4350;background:#0b0d10;color:#fff;text-align:center}
button{font-size:20px;padding:14px 34px;border-radius:10px;border:0;background:#f59e0b;color:#111;font-weight:700}#m{min-height:20px;margin-top:12px;color:#9ca3af;font-size:14px}</style></head>
<body><div class="card"><div class="lab">THE SOLUTION - HEADSET LINK</div>
<input id="c" maxlength="9" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="XXXX-XXXX">
<button id="go">OPEN</button><div id="m">Type the code shown in the plug-in (Headset over Wi-Fi panel).</div></div>
<script>
const c = document.getElementById('c'), m = document.getElementById('m');
async function go() {
  try {
    const r = await fetch('/vr/code', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ code: c.value }) });
    if (r.ok) { const j = await r.json(); location.href = j.link; return; }
    m.textContent = r.status === 429 ? 'Too many wrong codes - wait a minute.' : r.status === 404 ? 'The headset link is off in the plug-in.' : 'Wrong code - check the plug-in.';
  } catch (e) { m.textContent = 'Can\'t reach the computer - same Wi-Fi?'; }
}
document.getElementById('go').onclick = go; c.onkeydown = (e) => { if (e.key === 'Enter') go(); }; c.focus();
</script></body></html>)XR";
}

void RemoteServer::handleXr (juce::StreamingSocket& s, const juce::String& method, const juce::String& path, const juce::String& body, const juce::String& requestLine)
{
    juce::ignoreUnused (requestLine);
    juce::String want, code;
    { const juce::ScopedLock sl (previewLock); want = xrToken; code = xrCode; }
    if (want.isEmpty()) return respond (s, 404, "text/plain", "not found");

    if ((path == "/vr" || path == "/vr/") && method == "GET") return respond (s, 200, "text/html; charset=utf-8", xrCodePage());
    if (path == "/vr/code" && method == "POST")
    {
        const auto now = juce::Time::getMillisecondCounter();
        { const juce::ScopedLock sl (previewLock); if (now < xrLockedUntilMs) return respond (s, 429, "application/json", "{\"error\":\"Too many wrong codes - wait a minute\"}"); }
        const auto typed = XrLink::normaliseCode (juce::JSON::parse (body).getProperty ("code", {}).toString());
        if (! XrLink::sameSecret (typed, code))
        {
            const juce::ScopedLock sl (previewLock);
            if (++xrFailed >= 5) { xrLockedUntilMs = now + 60000; xrFailed = 0; }
            return respond (s, 403, "application/json", "{\"error\":\"Wrong code\"}");
        }
        { const juce::ScopedLock sl (previewLock); xrFailed = 0; }
        return respond (s, 200, "application/json", "{\"link\":\"/x/" + want + "/\"}");
    }
    if (! path.startsWith ("/x/")) return respond (s, 404, "text/plain", "not found");

    const auto rest = path.substring (3);
    const auto tok = rest.upToFirstOccurrenceOf ("/", false, false), sub = rest.fromFirstOccurrenceOf ("/", false, false);
    if (! XrLink::sameSecret (tok, want)) return respond (s, 404, "text/plain", "not found");
    if (sub.isEmpty() && ! rest.endsWith ("/"))
    {
        juce::String head; head << "HTTP/1.1 302 Found\r\nLocation: /x/" << tok << "/\r\nContent-Length: 0\r\nConnection: close\r\n\r\n";
        s.write (head.toRawUTF8(), (int) head.getNumBytesAsUTF8()); return;
    }
    if (method == "GET" && sub.isEmpty())
        return respond (s, 200, "text/html; charset=utf-8", host.xrPage ? host.xrPage() : juce::String ("<!doctype html><title>The Solution - headset</title>"));
    if (method == "GET" && sub == "xr.js")
    {
        juce::MemoryBlock mb;
        if (! host.xrScript || ! host.xrScript (mb)) return respond (s, 404, "text/plain", "not found");
        return respondBytes (s, "application/javascript; charset=utf-8", mb, {});
    }
    if (method == "GET" && sub == "state")
    {
        const auto now = juce::Time::getMillisecondCounter();
        xrSeen[s.getHostName()] = now;
        for (auto it = xrSeen.begin(); it != xrSeen.end();) it = now - it->second > 4000 ? xrSeen.erase (it) : std::next (it);
        xrClientCount = (int) xrSeen.size();
        return respond (s, 200, "application/json", host.xrState ? host.xrState() : juce::String ("{}"));
    }
    if (method == "POST" && sub == "transport")
    {   // headset play / stop: only with the link's token (checked above), only when switched on in the plug-in, rate-limited
        if (! host.xrTransportAllowed || ! host.xrTransportAllowed())
            return respond (s, 403, "application/json", "{\"error\":\"Headset play / stop is off in the plug-in (Headset over Wi-Fi panel)\"}");
        const auto json = juce::JSON::parse (body);
        const auto cmd = json.getProperty ("cmd", {}).toString().substring (0, 16);
        if (XrLink::parseTransport (cmd) == XrLink::TransportCmd::none) return respond (s, 400, "application/json", "{\"error\":\"cmd: play, stop, toggle, start, barBack or barForward\"}");
        const int focus = json.getProperty ("focus", -1);
        {
            const juce::ScopedLock sl (previewLock);
            if (! xrRate.allow (juce::Time::getMillisecondCounter())) return respond (s, 429, "application/json", "{\"error\":\"Too fast - one press at a time\"}");
        }
        if (host.xrTransport && host.runOnMessageThread)
            host.runOnMessageThread ([fn = host.xrTransport, cmd, focus] { fn (cmd, juce::isPositiveAndBelow (focus, 64) ? focus : -1); });
        return respond (s, 202, "application/json", "{\"ok\":true}");
    }
    if (method == "POST" && (sub == "move" || sub == "param"))
    {
        const auto json = juce::JSON::parse (body);
        const int slot = json.getProperty ("slot", -1);
        if (! juce::isPositiveAndBelow (slot, 64)) return respond (s, 400, "application/json", "{\"error\":\"slot needed\"}");
        if (sub == "move")
        {
            const float x = (float) json.getProperty ("x", 0.0), y = (float) json.getProperty ("y", 0.0), z = (float) json.getProperty ("z", 0.0);
            const bool released = (bool) json.getProperty ("end", false);
            if (! std::isfinite (x) || ! std::isfinite (y) || ! std::isfinite (z) || ! json.hasProperty ("x") || ! json.hasProperty ("z"))
                return respond (s, 400, "application/json", "{\"error\":\"x, y, z needed\"}");
            if (! host.xrAllowed || ! host.xrAllowed (slot, "stage_azimuth")) return respond (s, 404, "application/json", "{\"error\":\"no such track\"}");
            if (host.xrMove && host.runOnMessageThread)
                host.runOnMessageThread ([fn = host.xrMove, slot, x, y, z, released] { fn (slot, x, y, z, released); });
            return respond (s, 200, "application/json", "{\"ok\":true}");
        }
        const auto id = json.getProperty ("id", {}).toString().substring (0, 64);
        const float value = (float) json.getProperty ("value", 0.0);
        if (id.isEmpty() || ! std::isfinite (value) || ! json.hasProperty ("value")) return respond (s, 400, "application/json", "{\"error\":\"id and value needed\"}");
        if (! host.xrAllowed || ! host.xrAllowed (slot, id)) return respond (s, 403, "application/json", "{\"error\":\"a headset can only change the main controls and the position\"}");
        if (host.xrParam && host.runOnMessageThread)
            host.runOnMessageThread ([fn = host.xrParam, slot, id, value] { fn (slot, id, value); });
        return respond (s, 200, "application/json", "{\"ok\":true}");
    }
    respond (s, 404, "text/plain", "not found");
}

juce::String RemoteServer::findLanAddress()
{
    juce::String fallback;
    for (const auto& a : juce::IPAddress::getAllAddresses (false))
    {
        const auto s = a.toString();
        if (s.startsWith ("127.") || s.startsWith ("169.254.")) continue;
        if (s.startsWith ("192.168.") || s.startsWith ("10.") || s.startsWith ("172.")) return s;
        if (fallback.isEmpty()) fallback = s;
    }
    return fallback.isNotEmpty() ? fallback : juce::String ("127.0.0.1");
}

bool RemoteServer::start (int firstPort, int numPorts, const juce::String& bindAddress)
{
    stop();
    for (int p = firstPort; p < firstPort + numPorts; ++p)
        if (listener.createListener (p, bindAddress)) { port = p; break; }
    if (port == 0) return false;

    code = juce::String (100000 + (int) (secureRandom() % 900000u));
    tokens.clear(); pairedCount = 0; failedAttempts = 0; lockedUntilMs = 0;
    startThread();
    return true;
}

void RemoteServer::stop()
{
    signalThreadShouldExit();
    listener.close();                // unblocks waitForNextConnection
    stopThread (2000);
    xrSeen.clear(); xrClientCount = 0;
    port = 0;
    tokens.clear();
    pairedCount = 0;
}

juce::String RemoteServer::getUrl() const
{
    return "http://" + findLanAddress() + ":" + juce::String (port) + "/";
}

void RemoteServer::run()
{
    while (! threadShouldExit())
    {
        std::unique_ptr<juce::StreamingSocket> client (listener.waitForNextConnection());
        if (client == nullptr || threadShouldExit()) continue;
        handle (*client);
        client->close();
    }
}

void RemoteServer::respond (juce::StreamingSocket& s, int status, const juce::String& contentType, const juce::String& body)
{
    const auto bytes = body.toUTF8();
    const auto len = (int) std::strlen (bytes);
    juce::String head;
    head << "HTTP/1.1 " << status << " " << statusText (status) << "\r\n"
         << "Content-Type: " << contentType << "\r\nContent-Length: " << len << "\r\n"
         << "Cache-Control: no-store\r\nX-Content-Type-Options: nosniff\r\nConnection: close\r\n\r\n";
    s.write (head.toRawUTF8(), (int) head.getNumBytesAsUTF8());
    if (len > 0) s.write (bytes, len);
}

// "Lingering close": after refusing a request, swallow what the client is still sending (bounded:
// 64 KB / 300 ms) so closing doesn't reset the connection and throw away our error reply.
static void drainBriefly (juce::StreamingSocket& s)
{
    char buf[4096]; int total = 0;
    const auto until = juce::Time::getMillisecondCounter() + 300;
    while (total < 65536 && juce::Time::getMillisecondCounter() < until && s.waitUntilReady (true, 50) > 0)
    {
        const int n = s.read (buf, sizeof (buf), false);
        if (n <= 0) break;
        total += n;
    }
}

void RemoteServer::handle (juce::StreamingSocket& s)
{
    // Read the request (headers + small body), at most 16 KB, with a short timeout.
    // Skin uploads from the phone's Skin Studio may be up to 3 MB.
    juce::MemoryBlock data;
    char buf[8192];
    int headerEnd = -1, contentLength = 0;
    size_t maxRequest = 16384;
    while (data.getSize() < maxRequest)
    {
        if (s.waitUntilReady (true, 2000) <= 0) break;
        const int n = s.read (buf, sizeof (buf), false);
        if (n <= 0) break;
        data.append (buf, (size_t) n);
        if (headerEnd >= 0) { if ((int) data.getSize() >= headerEnd + 4 + contentLength) break; continue; }   // body: just count bytes
        const auto text = data.toString();
        if ((headerEnd = text.indexOf ("\r\n\r\n")) >= 0)
        {
            const auto lower = text.substring (0, headerEnd).toLowerCase();
            const int cl = lower.indexOf ("content-length:");
            contentLength = cl >= 0 ? lower.substring (cl + 15).upToFirstOccurrenceOf ("\r\n", false, false).trim().getIntValue() : 0;
            const bool skinUpload = text.startsWith ("POST /api/skin ");
            if (skinUpload) maxRequest = (size_t) 3 * 1024 * 1024 + 16384;
            if (contentLength > (skinUpload ? 3 * 1024 * 1024 : 8192)) { respond (s, 413, "text/plain", "too large"); drainBriefly (s); return; }
        }
        if (headerEnd >= 0 && (int) data.getSize() >= headerEnd + 4 + contentLength) break;
    }
    if (data.getSize() >= maxRequest) { respond (s, 413, "text/plain", "too large"); drainBriefly (s); return; }
    const auto text = data.toString();
    if (headerEnd < 0) { respond (s, 400, "text/plain", "bad request"); return; }

    const auto requestLine = text.upToFirstOccurrenceOf ("\r\n", false, false);
    const auto method = requestLine.upToFirstOccurrenceOf (" ", false, false);
    const auto path = requestLine.fromFirstOccurrenceOf (" ", false, false).upToFirstOccurrenceOf (" ", false, false).upToFirstOccurrenceOf ("?", false, false);
    const auto headers = text.substring (0, headerEnd);
    const auto body = text.substring (headerEnd + 4, headerEnd + 4 + contentLength);

    juce::String token;
    for (const auto& line : juce::StringArray::fromLines (headers))
        if (line.startsWithIgnoreCase ("Authorization: Bearer "))
            token = line.fromFirstOccurrenceOf ("Bearer ", false, false).trim();
    const bool authorised = token.length() == 32 && tokens.contains (token);

    // The Crate's artist cue monitor: the token in the link is the key; off = 404
    if (method == "GET" && path.startsWith ("/c/"))
    {
        const auto rest = path.substring (3);
        const auto tok = rest.upToFirstOccurrenceOf ("/", false, false), sub = rest.fromFirstOccurrenceOf ("/", false, false);
        juce::String want; { const juce::ScopedLock sl (previewLock); want = cueToken; }
        if (want.isEmpty() || tok.length() != want.length() || tok != want) return respond (s, 404, "text/plain", "not found");
        if (sub.isEmpty() && ! rest.endsWith ("/"))
        {
            juce::String head; head << "HTTP/1.1 302 Found\r\nLocation: /c/" << tok << "/\r\nContent-Length: 0\r\nConnection: close\r\n\r\n";
            s.write (head.toRawUTF8(), (int) head.getNumBytesAsUTF8()); return;
        }
        if (sub.isEmpty()) return respond (s, 200, "text/html; charset=utf-8", cuePage());
        if (sub == "pcm")
        {
            const auto query = requestLine.fromFirstOccurrenceOf (" ", false, false).upToFirstOccurrenceOf (" ", false, false).fromFirstOccurrenceOf ("?", false, false);
            juce::int64 from = -1;
            for (auto& kv : juce::StringArray::fromTokens (query, "&", "")) if (kv.startsWith ("from=")) from = kv.substring (5).getLargeIntValue();
            juce::MemoryBlock mb; juce::int64 next = 0; int rate = 0;
            if (! host.cueAudio || ! host.cueAudio (from, mb, next, rate)) return respond (s, 404, "text/plain", "cue mix off");
            juce::String head;
            head << "HTTP/1.1 200 OK\r\nContent-Type: application/octet-stream\r\nContent-Length: " << (int) mb.getSize()
                 << "\r\nX-Next: " << next << "\r\nX-Rate: " << rate << "\r\nX-Channels: 2\r\nAccess-Control-Expose-Headers: X-Next, X-Rate, X-Channels"
                 << "\r\nCache-Control: no-store\r\nConnection: close\r\n\r\n";
            s.write (head.toRawUTF8(), (int) head.getNumBytesAsUTF8());
            if (mb.getSize() > 0) s.write (mb.getData(), (int) mb.getSize());
            return;
        }
        return respond (s, 404, "text/plain", "not found");
    }

    // The Crate's phone preview link: the token in the link is the key (no pairing); off = 404
    if (method == "GET" && path.startsWith ("/p/"))
    {
        const auto rest = path.substring (3);
        const auto tok = rest.upToFirstOccurrenceOf ("/", false, false), sub = rest.fromFirstOccurrenceOf ("/", false, false);
        juce::String want; { const juce::ScopedLock sl (previewLock); want = previewToken; }
        if (want.isEmpty() || tok.length() != want.length() || tok != want) return respond (s, 404, "text/plain", "not found");
        if (sub.isEmpty() && ! rest.endsWith ("/"))
        {   // /p/<token> -> /p/<token>/ so the page's relative paths work
            juce::String head; head << "HTTP/1.1 302 Found\r\nLocation: /p/" << tok << "/\r\nContent-Length: 0\r\nConnection: close\r\n\r\n";
            s.write (head.toRawUTF8(), (int) head.getNumBytesAsUTF8()); return;
        }
        if (sub.isEmpty()) return respond (s, 200, "text/html; charset=utf-8", previewPage());
        if (sub == "info") return respond (s, 200, "application/json", juce::JSON::toString (host.previewInfo ? host.previewInfo() : juce::var(), true));
        if (sub == "beat.wav")
        {
            juce::MemoryBlock mb;
            if (! host.previewAudio || ! host.previewAudio (mb) || mb.getSize() == 0) return respond (s, 404, "text/plain", "no beat ready");
            juce::String range;
            for (const auto& line : juce::StringArray::fromLines (text.substring (0, headerEnd)))
                if (line.startsWithIgnoreCase ("Range:")) range = line.fromFirstOccurrenceOf (":", false, false).trim();
            return respondBytes (s, "audio/wav", mb, range);
        }
        return respond (s, 404, "text/plain", "not found");
    }

    // Headset over Wi-Fi: its own token (the link) or the short code form; off = 404. Never the paired remote API.
    if (path == "/vr" || path.startsWith ("/vr/") || path.startsWith ("/x/"))
        return handleXr (s, method, path, body, requestLine);

    if (method == "GET" && (path == "/" || path == "/index.html"))
        return respond (s, 200, "text/html; charset=utf-8", host.getPage ? host.getPage() : juce::String ("<h1>The Solution</h1>"));

    if (method == "POST" && path == "/api/pair")
    {
        const auto now = juce::Time::getMillisecondCounter();
        if (now < lockedUntilMs) return respond (s, 429, "application/json", "{\"error\":\"Too many wrong codes - wait a minute\"}");
        const auto json = juce::JSON::parse (body);
        if (json.getProperty ("code", {}).toString() != code)
        {
            if (++failedAttempts >= 5) { lockedUntilMs = now + 60000; failedAttempts = 0; }
            return respond (s, 403, "application/json", "{\"error\":\"Wrong code\"}");
        }
        failedAttempts = 0;
        const auto newToken = randomHex (16);
        tokens.add (newToken);
        if (tokens.size() > 8) tokens.remove (0);
        pairedCount = tokens.size();
        return respond (s, 200, "application/json", "{\"token\":\"" + newToken + "\"}");
    }

    if (! authorised)
        return respond (s, 401, "application/json", "{\"error\":\"Pair with the code shown in the plugin first\"}");

    if (method == "GET" && path == "/api/state")
        return respond (s, 200, "application/json", juce::JSON::toString (host.getState ? host.getState() : juce::var(), true));

    if (method == "POST" && path == "/api/param")
    {
        const auto json = juce::JSON::parse (body);
        const auto id = json.getProperty ("id", {}).toString();
        const float value = (float) json.getProperty ("value", 0.0);
        if (id.isEmpty() || ! std::isfinite (value)) return respond (s, 400, "application/json", "{\"error\":\"id and value needed\"}");
        if (host.setParam && host.runOnMessageThread)
            host.runOnMessageThread ([fn = host.setParam, id, value] { fn (id, value); });
        return respond (s, 200, "application/json", "{\"ok\":true}");
    }

    if (method == "POST" && path == "/api/cmd")
    {
        const auto json = juce::JSON::parse (body);
        const auto cmd = json.getProperty ("cmd", {}).toString().substring (0, 32);
        if (cmd.isEmpty()) return respond (s, 400, "application/json", "{\"error\":\"cmd needed\"}");
        if (host.command && host.runOnMessageThread)
            host.runOnMessageThread ([fn = host.command, cmd, args = json.getProperty ("args", {})] { fn (cmd, args); });
        return respond (s, 200, "application/json", "{\"ok\":true}");
    }

    if (method == "POST" && path == "/api/head")
    {
        const auto json = juce::JSON::parse (body);
        const float yaw = (float) json.getProperty ("yaw", 0.0), pitch = (float) json.getProperty ("pitch", 0.0);
        if (! std::isfinite (yaw) || ! std::isfinite (pitch)) return respond (s, 400, "application/json", "{\"error\":\"yaw and pitch needed\"}");
        if (host.setHead) host.setHead (yaw, pitch);
        return respond (s, 200, "application/json", "{\"ok\":true}");
    }

    if (method == "POST" && path == "/api/skin")      // Skin Studio: {name, jpeg (base64), accent, accent2}
    {
        const auto json = juce::JSON::parse (body);
        const auto name = json.getProperty ("name", {}).toString().toLowerCase().retainCharacters ("abcdefghijklmnopqrstuvwxyz0123456789_-").substring (0, 32);
        juce::MemoryOutputStream jpeg;
        if (name.isEmpty() || ! juce::Base64::convertFromBase64 (jpeg, json.getProperty ("jpeg", {}).toString()) || jpeg.getDataSize() < 200)
            return respond (s, 400, "application/json", "{\"error\":\"name and photo needed\"}");
        const auto* d = static_cast<const juce::uint8*> (jpeg.getData());
        if (! (d[0] == 0xFF && d[1] == 0xD8)) return respond (s, 400, "application/json", "{\"error\":\"photo must be a JPEG\"}");
        if (host.saveSkin && host.runOnMessageThread)
        {
            auto block = std::make_shared<juce::MemoryBlock> (jpeg.getData(), jpeg.getDataSize());
            const auto accent = json.getProperty ("accent", "#F59E0B").toString(), accent2 = json.getProperty ("accent2", "#38BDF8").toString();
            host.runOnMessageThread ([fn = host.saveSkin, name, block, accent, accent2] { fn (name, *block, accent, accent2); });
        }
        return respond (s, 200, "application/json", "{\"ok\":true,\"skin\":\"custom_" + name + "\"}");
    }

    if (method == "POST" && path == "/api/preset")
    {
        const auto name = juce::JSON::parse (body).getProperty ("name", {}).toString();
        if (name.isNotEmpty() && host.loadPreset && host.runOnMessageThread)
            host.runOnMessageThread ([fn = host.loadPreset, name] { fn (name); });
        return respond (s, 200, "application/json", "{\"ok\":true}");
    }

    respond (s, 404, "text/plain", "not found");
}
}

// ---- the process-wide board for headset play / stop (Source/XrBoard.h)
juce::uint64 SolutionDSP::XrBoard::processId()
{
   #if JUCE_WINDOWS
    return (juce::uint64) GetCurrentProcessId();
   #else
    return (juce::uint64) getpid();
   #endif
}

SolutionDSP::XrBoard::Board* SolutionDSP::XrBoard::board()
{
    static Board* cached = nullptr;              // per plug-in file; the board itself is per process
    if (cached != nullptr) return cached;
    auto parse = [] (const juce::String& v) -> Board*
    {
        if (v.upToFirstOccurrenceOf (":", false, false).getLargeIntValue() != (juce::int64) processId()) return nullptr;
        auto* b = reinterpret_cast<Board*> ((juce::pointer_sized_uint) v.fromFirstOccurrenceOf (":", false, false).getHexValue64());
        return b != nullptr && b->magic.load() == Board::magicValue && b->layout.load() == (int) sizeof (Board) ? b : nullptr;
    };
   #if JUCE_WINDOWS
    wchar_t buf[64] = {};
    const auto n = GetEnvironmentVariableW (L"THE_SOLUTION_XR_BOARD", buf, 63);
    const juce::String existing = n > 0 && n < 63 ? juce::String (buf) : juce::String();
   #else
    const char* ev = std::getenv ("THE_SOLUTION_XR_BOARD");
    const juce::String existing = ev != nullptr ? juce::String (ev) : juce::String();
   #endif
    if (existing.isNotEmpty())
    {
        if (auto* b = parse (existing)) return cached = b;
        if (existing.upToFirstOccurrenceOf (":", false, false).getLargeIntValue() == (juce::int64) processId()) return nullptr;   // another layout in this process: keep out
    }
   #if JUCE_WINDOWS
    void* mem = VirtualAlloc (nullptr, sizeof (Board), MEM_COMMIT | MEM_RESERVE, PAGE_READWRITE);
   #else
    void* mem = mmap (nullptr, sizeof (Board), PROT_READ | PROT_WRITE, MAP_PRIVATE | MAP_ANONYMOUS, -1, 0);
    if (mem == MAP_FAILED) mem = nullptr;
   #endif
    if (mem == nullptr) return nullptr;
    std::memset (mem, 0, sizeof (Board));        // zero bytes = every atomic at 0 (lock-free, plain storage)
    auto* b = static_cast<Board*> (mem);
    b->layout.store ((int) sizeof (Board)); b->magic.store (Board::magicValue);
    const auto value = juce::String ((juce::int64) processId()) + ":" + juce::String::toHexString ((juce::int64) (juce::pointer_sized_uint) b);
   #if JUCE_WINDOWS
    SetEnvironmentVariableW (L"THE_SOLUTION_XR_BOARD", value.toWideCharPointer());
   #else
    setenv ("THE_SOLUTION_XR_BOARD", value.toRawUTF8(), 1);
   #endif
    return cached = b;                           // never freed: other plug-in files may still be using it
}
