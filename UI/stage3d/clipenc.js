// The Solution - promo clips faster than real time. Every frame is drawn as fast as the computer can and encoded with the
// browser's own encoders (WebCodecs: H.264 video, AAC or Opus sound), then packed into a standard MP4 by the small writer
// below (no outside code). A 60 s clip no longer takes 60 s. If WebCodecs or H.264 isn't there, the page falls back to
// the old real-time recorder.

const enc = new TextEncoder();
const u8 = (...a) => new Uint8Array(a);
const u16 = (v) => u8((v >>> 8) & 255, v & 255);
const u32 = (v) => u8((v >>> 24) & 255, (v >>> 16) & 255, (v >>> 8) & 255, v & 255);
const str = (s) => enc.encode(s);
function cat(parts) {
  let n = 0; for (const p of parts) n += p.length;
  const out = new Uint8Array(n); let o = 0; for (const p of parts) { out.set(p, o); o += p.length; } return out;
}
const box = (type, ...parts) => { const body = cat(parts); return cat([u32(8 + body.length), str(type), body]); };
const full = (type, ver, flags, ...parts) => box(type, u8(ver, (flags >>> 16) & 255, (flags >>> 8) & 255, flags & 255), ...parts);
const MATRIX = cat([u32(0x00010000), u32(0), u32(0), u32(0), u32(0x00010000), u32(0), u32(0), u32(0), u32(0x40000000)]);
const zeros = (n) => new Uint8Array(n);

// run-length (count, value) pairs
function runs(vals) { const r = []; for (const v of vals) { const l = r[r.length - 1]; if (l && l[1] === v) l[0]++; else r.push([1, v]); } return r; }

function trak(t, id, movieTs, offsets) {
  const durMovie = Math.round(t.duration / t.timescale * movieTs);
  const isV = t.kind === 'video';
  const tkhd = full('tkhd', 0, 3, u32(0), u32(0), u32(id), u32(0), u32(durMovie), zeros(8), u16(0), u16(0), u16(isV ? 0 : 0x0100), u16(0), MATRIX,
                    u32(isV ? t.width << 16 : 0), u32(isV ? t.height << 16 : 0));
  const mdhd = full('mdhd', 0, 0, u32(0), u32(0), u32(t.timescale), u32(t.duration), u16(0x55c4), u16(0));
  const hdlr = full('hdlr', 0, 0, u32(0), str(isV ? 'vide' : 'soun'), zeros(12), str(isV ? 'VideoHandler\0' : 'SoundHandler\0'));
  const xmhd = isV ? full('vmhd', 0, 1, zeros(8)) : full('smhd', 0, 0, zeros(4));
  const dinf = box('dinf', full('dref', 0, 0, u32(1), full('url ', 0, 1)));
  let entry;
  if (isV) {
    entry = box('avc1', zeros(6), u16(1), zeros(16), u16(t.width), u16(t.height), u32(0x00480000), u32(0x00480000), u32(0), u16(1), zeros(32), u16(0x0018), u16(0xffff),
                box('avcC', t.description));
  } else if (t.codec === 'aac') {
    const asc = t.description, dsi = cat([u8(0x05, asc.length), asc]);
    const dcd = cat([u8(0x04, 13 + dsi.length, 0x40, 0x15, 0, 0, 0), u32(t.bitrate), u32(t.bitrate), dsi]);
    const es = cat([u8(0x03, 3 + dcd.length + 3, 0, 1, 0), dcd, u8(0x06, 1, 0x02)]);
    entry = box('mp4a', zeros(6), u16(1), zeros(8), u16(t.channels), u16(16), u16(0), u16(0), u32(t.sampleRate * 65536 >>> 0), full('esds', 0, 0, es));
  } else {   // Opus in MP4 (dOps)
    entry = box('Opus', zeros(6), u16(1), zeros(8), u16(t.channels), u16(16), u16(0), u16(0), u32(48000 * 65536 >>> 0),
                box('dOps', u8(0, t.channels), u16(t.preSkip), u32(t.sampleRate), u16(0), u8(0)));
  }
  const stsd = full('stsd', 0, 0, u32(1), entry);
  const dts = runs(t.samples.map((s) => s.dur));
  const stts = full('stts', 0, 0, u32(dts.length), ...dts.map(([c, d]) => cat([u32(c), u32(d)])));
  const parts = [stsd, stts];
  if (isV) {
    let dt = 0; const offs = t.samples.map((s) => { const o = s.cts - dt; dt += s.dur; return o; });
    if (offs.some((o) => o !== 0)) { const r = runs(offs); parts.push(full('ctts', 1, 0, u32(r.length), ...r.map(([c, o]) => cat([u32(c), u32(o >>> 0)])))); }
    const keys = []; t.samples.forEach((s, i) => { if (s.key) keys.push(i + 1); });
    parts.push(full('stss', 0, 0, u32(keys.length), ...keys.map(u32)));
  }
  parts.push(full('stsc', 0, 0, u32(1), u32(1), u32(1), u32(1)));
  parts.push(full('stsz', 0, 0, u32(0), u32(t.samples.length), ...t.samples.map((s) => u32(s.data.length))));
  parts.push(full('stco', 0, 0, u32(offsets.length), ...offsets.map(u32)));
  return box('trak', tkhd, box('mdia', mdhd, hdlr, box('minf', xmhd, dinf, box('stbl', ...parts))));
}

// tracks: [{ kind, timescale, duration, samples: [{ data, dur, cts, key }], ... }] -> MP4 bytes (moov first, so it plays while loading)
export function muxMp4(tracks) {
  const movieTs = 1000;
  const ftyp = box('ftyp', str('isom'), u32(512), str('isom'), str('iso2'), str('avc1'), str('mp41'));
  // interleave the samples by time so players don't seek back and forth
  const order = [];
  tracks.forEach((t, ti) => { let tt = 0; t.samples.forEach((s, si) => { order.push({ ti, si, time: tt / t.timescale }); tt += s.dur; }); });
  order.sort((a, b) => a.time - b.time || a.ti - b.ti);
  const build = (base) => {
    const offs = tracks.map(() => []); let o = base;
    for (const e of order) { offs[e.ti][e.si] = o; o += tracks[e.ti].samples[e.si].data.length; }
    const dur = Math.max(...tracks.map((t) => Math.round(t.duration / t.timescale * movieTs)));
    const mvhd = full('mvhd', 0, 0, u32(0), u32(0), u32(movieTs), u32(dur), u32(0x00010000), u16(0x0100), zeros(10), MATRIX, zeros(24), u32(tracks.length + 1));
    return box('moov', mvhd, ...tracks.map((t, i) => trak(t, i + 1, movieTs, offs[i])));
  };
  let mdatSize = 8; for (const t of tracks) for (const s of t.samples) mdatSize += s.data.length;
  let moov = build(0); moov = build(ftyp.length + moov.length + 8);          // offsets depend on the moov's own size (fixed by now)
  const out = new Uint8Array(ftyp.length + moov.length + mdatSize); let o = 0;
  out.set(ftyp, o); o += ftyp.length; out.set(moov, o); o += moov.length;
  out.set(u32(mdatSize), o); out.set(str('mdat'), o + 4); o += 8;
  for (const e of order) { const d = tracks[e.ti].samples[e.si].data; out.set(d, o); o += d.length; }
  return out;
}

// What this computer can do: { ok, video, audio } (H.264 and AAC, or Opus for the sound)
export async function supported(W = 1080, H = 1920) {
  if (!window.VideoEncoder || !window.AudioEncoder || !window.VideoFrame || !window.AudioData) return { ok: false, why: 'no WebCodecs' };
  const vcfg = { codec: 'avc1.640028', width: W, height: H, bitrate: 8e6, framerate: 30, avc: { format: 'avc' } };
  let v = null, hw = 'no-preference';
  for (const h of ['prefer-hardware', 'no-preference'])                     // the graphics card's encoder first (much faster), then software
    for (const c of ['avc1.640028', 'avc1.4D0028', 'avc1.42E028']) {
      if (v) break;
      try { if ((await VideoEncoder.isConfigSupported({ ...vcfg, codec: c, hardwareAcceleration: h })).supported) { v = c; hw = h; } } catch (_) {}
    }
  if (!v) return { ok: false, why: 'no H.264 encoder' };
  let a = null;
  for (const c of ['mp4a.40.2', 'opus']) { try { if ((await AudioEncoder.isConfigSupported({ codec: c, sampleRate: 48000, numberOfChannels: 2, bitrate: 192000 })).supported) { a = c; break; } } catch (_) {} }
  if (!a) return { ok: false, why: 'no AAC / Opus encoder' };
  return { ok: true, video: v, audio: a, hw };
}

// render({ W, H, fps, sec, audio: AudioBuffer, draw: async (t) => canvas, progress: (done, total) => {}, cancelled: () => bool })
//   -> Blob (video/mp4). Frames are drawn and encoded one after another as fast as the encoder takes them.
export async function render(o) {
  const caps = await supported(o.W, o.H); if (!caps.ok) throw new Error(caps.why);
  const fps = o.fps || 30, nFrames = Math.max(1, Math.round(o.sec * fps)), ts = 90000, fdur = ts / fps;
  const vt = { kind: 'video', timescale: ts, duration: nFrames * fdur, width: o.W, height: o.H, samples: [], description: null };
  const sr = 48000, ch = 2;
  const at = { kind: 'audio', timescale: sr, duration: 0, channels: ch, sampleRate: sr, bitrate: 192000, samples: [], description: null,
               codec: caps.audio === 'opus' ? 'opus' : 'aac', preSkip: 312 };
  let err = null;
  const ve = new VideoEncoder({
    output: (chunk, meta) => {
      if (meta && meta.decoderConfig && meta.decoderConfig.description && !vt.description) vt.description = new Uint8Array(meta.decoderConfig.description.slice ? meta.decoderConfig.description.slice(0) : meta.decoderConfig.description);
      const d = new Uint8Array(chunk.byteLength); chunk.copyTo(d);
      vt.samples.push({ data: d, dur: fdur, cts: Math.round(chunk.timestamp / 1e6 * ts), key: chunk.type === 'key' });
    }, error: (e) => { err = e; } });
  ve.configure({ codec: caps.video, width: o.W, height: o.H, bitrate: 8e6, framerate: fps, avc: { format: 'avc' }, latencyMode: 'quality', hardwareAcceleration: caps.hw });
  const ae = new AudioEncoder({
    output: (chunk, meta) => {
      if (meta && meta.decoderConfig && meta.decoderConfig.description && !at.description) {
        const desc = new Uint8Array(meta.decoderConfig.description.slice ? meta.decoderConfig.description.slice(0) : meta.decoderConfig.description);
        at.description = desc;
        if (at.codec === 'opus' && desc.length >= 12 && String.fromCharCode(...desc.slice(0, 8)) === 'OpusHead') at.preSkip = desc[10] | (desc[11] << 8);
      }
      const d = new Uint8Array(chunk.byteLength); chunk.copyTo(d);
      at.samples.push({ data: d, dur: Math.round((chunk.duration || 0) / 1e6 * sr), ts: chunk.timestamp });
    }, error: (e) => { err = e; } });
  ae.configure({ codec: caps.audio, sampleRate: sr, numberOfChannels: ch, bitrate: 192000 });

  // sound first (it's quick): the clip's rendered audio in 1024-frame pieces
  const ab = o.audio, len = Math.min(ab.length, Math.round(o.sec * sr)), L = ab.getChannelData(0), R = ab.getChannelData(Math.min(1, ab.numberOfChannels - 1));
  for (let i = 0; i < len; i += 1024) {
    const n = Math.min(1024, len - i), buf = new Float32Array(n * 2); buf.set(L.subarray(i, i + n), 0); buf.set(R.subarray(i, i + n), n);
    const ad = new AudioData({ format: 'f32-planar', sampleRate: sr, numberOfFrames: n, numberOfChannels: 2, timestamp: Math.round(i / sr * 1e6), data: buf });
    ae.encode(ad); ad.close();
    if (ae.encodeQueueSize > 64) await new Promise((r) => setTimeout(r, 0));
  }
  const aDone = ae.flush();

  for (let f = 0; f < nFrames; f++) {
    if (err) throw err;
    if (o.cancelled && o.cancelled()) { try { ve.close(); ae.close(); } catch (_) {} throw new Error('cancelled'); }
    const cv = await o.draw(f / fps);
    const frame = new VideoFrame(cv, { timestamp: Math.round(f / fps * 1e6), duration: Math.round(1e6 / fps) });
    ve.encode(frame, { keyFrame: f % (fps * 2) === 0 }); frame.close();
    while (ve.encodeQueueSize > 6) await new Promise((r) => setTimeout(r, 1));
    if (o.progress && f % 5 === 0) o.progress(f, nFrames);
  }
  await ve.flush(); await aDone; ve.close(); ae.close();
  if (err) throw err;
  if (!vt.description) throw new Error('the video encoder gave no H.264 header');
  // AAC needs its AudioSpecificConfig; build the usual one (LC, 48 kHz, stereo) if the encoder didn't hand it over
  if (at.codec === 'aac' && !at.description) at.description = u8(0x11, 0x90);
  // samples stay in decode order (the order the encoder gave them); ctts covers any reordering
  at.samples.forEach((s) => { if (!s.dur) s.dur = at.codec === 'aac' ? 1024 : 960; });
  at.duration = at.samples.reduce((n, s) => n + s.dur, 0);
  const bytes = muxMp4(at.samples.length ? [vt, at] : [vt]);
  if (o.progress) o.progress(nFrames, nFrames);
  return new Blob([bytes], { type: 'video/mp4' });
}

window.clipEnc = { supported, render, muxMp4 };
