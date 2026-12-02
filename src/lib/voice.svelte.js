// Voice calls: the microphone is encoded to Opus with WebCodecs and sent through the Pi, which passes it to
// everyone else in the room; incoming Opus is decoded and played with a small jitter buffer. Only sound
// above a quiet threshold is sent, which keeps the HTTPS fallback light.
import { api } from './account.svelte.js';
import { sendAudio, chat } from './chat.svelte.js';
import { toast } from './state.svelte.js';

export const voice = $state({
  channel: null,
  server: null,
  joining: false,
  muted: false,
  deaf: false,
  speaking: {},
  volume: JSON.parse(localStorage.getItem('shroud:voice-volume') || '{}'),
  level: 0,
  error: '',
});

const RATE = 48000;
let ctx = null;
let stream = null;
let encoder = null;
let reader = null;
let capture = null;
let master = null;
const peers = new Map();
let myId = '';

export const supported = () => typeof AudioEncoder !== 'undefined' && typeof AudioDecoder !== 'undefined';

function rms(data) {
  let s = 0;
  for (let i = 0; i < data.length; i += 4) s += data[i] * data[i];
  return Math.sqrt(s / (data.length / 4));
}

function markSpeaking(uid, on) {
  if (!!voice.speaking[uid] === on) return;
  if (on) voice.speaking[uid] = true;
  else delete voice.speaking[uid];
}
// Someone talking: lit until a short quiet after their last sound, so it doesn't flicker between words.
const quietTimers = new Map();
export function heard(uid, hold = 450) {
  markSpeaking(uid, true);
  clearTimeout(quietTimers.get(uid));
  quietTimers.set(uid, setTimeout(() => markSpeaking(uid, false), hold));
}

/* ---------- sending ---------- */

let hangover = 0;
async function startCapture() {
  stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true, channelCount: 1 } });
  const track = stream.getAudioTracks()[0];
  let configured = 0;
  encoder = new AudioEncoder({
    output: (chunk) => {
      const b = new Uint8Array(chunk.byteLength);
      chunk.copyTo(b);
      sendAudio(b);
    },
    error: (e) => (voice.error = e.message),
  });
  const handle = (audio) => {
    try {
      if (configured !== audio.sampleRate) {
        configured = audio.sampleRate;
        encoder.configure({ codec: 'opus', sampleRate: audio.sampleRate, numberOfChannels: 1, bitrate: 28000, opus: { frameDuration: 20000, application: 'voip' } });
      }
      const pcm = new Float32Array(audio.numberOfFrames);
      audio.copyTo(pcm, { planeIndex: 0, format: 'f32-planar' });
      const level = rms(pcm);
      voice.level = voice.level * 0.7 + level * 0.3;
      // Quiet laptop microphones (with noise suppression) rarely pass 0.01, so the gate sits lower.
      const loud = level > 0.006;
      if (loud) hangover = 18;
      const talking = !voice.muted && (loud || hangover-- > 0);
      markSpeaking(myId, talking);
      if (talking && encoder.state === 'configured') encoder.encode(audio);
    } finally {
      audio.close();
    }
  };
  if (typeof MediaStreamTrackProcessor !== 'undefined') {
    const proc = new MediaStreamTrackProcessor({ track });
    reader = proc.readable.getReader();
    (async () => {
      for (;;) {
        const { value, done } = await reader.read().catch(() => ({ done: true }));
        if (done) break;
        handle(value);
      }
    })();
  } else {
    // Older browsers: tap the stream with a script processor and wrap each block as AudioData.
    const src = ctx.createMediaStreamSource(stream);
    capture = ctx.createScriptProcessor(1024, 1, 1);
    let ts = 0;
    capture.onaudioprocess = (e) => {
      const data = new Float32Array(e.inputBuffer.getChannelData(0));
      handle(new AudioData({ format: 'f32-planar', sampleRate: ctx.sampleRate, numberOfFrames: data.length, numberOfChannels: 1, timestamp: ts, data }));
      ts += (data.length / ctx.sampleRate) * 1e6;
    };
    src.connect(capture);
    capture.connect(ctx.destination);
  }
}

/* ---------- receiving ---------- */

function peer(uid) {
  let p = peers.get(uid);
  if (p) return p;
  const gain = ctx.createGain();
  gain.gain.value = voice.volume[uid] ?? 1;
  gain.connect(master);
  p = { gain, at: 0, ts: 0, quiet: null };
  p.decoder = new AudioDecoder({
    output: (audio) => {
      try {
        if (voice.deaf) return;
        const n = audio.numberOfFrames;
        const buf = ctx.createBuffer(1, n, audio.sampleRate);
        const pcm = new Float32Array(n);
        audio.copyTo(pcm, { planeIndex: 0, format: 'f32-planar' });
        buf.copyToChannel(pcm, 0);
        const now = ctx.currentTime;
        // A little delay absorbs uneven arrival: more when audio comes over HTTPS in batches.
        const lead = chat.link === 'ws' ? 0.08 : 0.35;
        if (p.at < now + 0.01 || p.at > now + lead + 0.6) p.at = now + lead;
        const node = ctx.createBufferSource();
        node.buffer = buf;
        node.connect(gain);
        node.start(p.at);
        p.at += buf.duration;
        // Lit while it plays, not when it arrives (it's buffered a little).
        if (rms(pcm) > 0.004) setTimeout(() => heard(uid, 300), Math.max(0, (p.at - buf.duration - now) * 1000));
      } finally {
        audio.close();
      }
    },
    error: () => {},
  });
  p.decoder.configure({ codec: 'opus', sampleRate: RATE, numberOfChannels: 1 });
  peers.set(uid, p);
  return p;
}

export function voiceAudio(uid, frames) {
  if (!ctx || !voice.channel || uid === myId) return;
  const p = peer(uid);
  for (const f of frames) {
    if (p.decoder.state !== 'configured') return;
    p.decoder.decode(new EncodedAudioChunk({ type: 'key', timestamp: (p.ts += 20000), data: f }));
  }
}

export function voiceEvent(d) {
  if (d.channel !== voice.channel) return;
  const here = new Set(d.users.map((u) => u.id));
  for (const [uid, p] of peers) {
    if (!here.has(uid)) {
      try {
        p.decoder.close();
      } catch {}
      p.gain.disconnect();
      peers.delete(uid);
      markSpeaking(uid, false);
    }
  }
}

/* ---------- joining ---------- */

function chime(up) {
  if (!ctx) return;
  const o = ctx.createOscillator();
  const g = ctx.createGain();
  const t = ctx.currentTime;
  o.frequency.setValueAtTime(up ? 520 : 780, t);
  o.frequency.exponentialRampToValueAtTime(up ? 780 : 520, t + 0.12);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(0.12, t + 0.02);
  g.gain.exponentialRampToValueAtTime(0.0001, t + 0.25);
  o.connect(g).connect(ctx.destination);
  o.start(t);
  o.stop(t + 0.3);
}

export async function joinVoice(channel, server, uid) {
  if (!supported()) return toast('This browser can’t do voice calls.', { icon: 'alert' });
  if (voice.channel === channel) return;
  await leaveVoice(true);
  voice.joining = true;
  voice.error = '';
  myId = uid;
  try {
    ctx = new AudioContext({ sampleRate: RATE, latencyHint: 'interactive' });
    master = ctx.createGain();
    master.connect(ctx.destination);
    await startCapture();
    const r = await api('POST', '/chat/voice/join', { channel, muted: voice.muted, deaf: voice.deaf });
    for (const [id, u] of Object.entries(r.people ?? {})) chat.users[id] = u;
    chat.voice[channel] = r.users;
    voice.channel = channel;
    voice.server = server;
    chime(true);
  } catch (e) {
    voice.error = e.name === 'NotAllowedError' ? 'Microphone access was blocked.' : e.message;
    toast(voice.error, { icon: 'alert' });
    await teardown();
  } finally {
    voice.joining = false;
  }
}

async function teardown() {
  try {
    await reader?.cancel();
  } catch {}
  reader = null;
  capture?.disconnect();
  capture = null;
  stream?.getTracks().forEach((t) => t.stop());
  stream = null;
  try {
    if (encoder?.state !== 'closed') encoder?.close();
  } catch {}
  encoder = null;
  for (const p of peers.values()) {
    try {
      p.decoder.close();
    } catch {}
  }
  peers.clear();
  voice.speaking = {};
  const c = ctx;
  ctx = null;
  setTimeout(() => c?.close().catch(() => {}), 400);
}

export async function leaveVoice(quiet = false) {
  if (!voice.channel) return;
  const ch = voice.channel;
  if (!quiet) chime(false);
  voice.channel = null;
  voice.server = null;
  await teardown();
  api('POST', '/chat/voice/leave').catch(() => {});
  if (chat.voice[ch]) chat.voice[ch] = chat.voice[ch].filter((u) => u.id !== myId);
}

export function setMuted(v) {
  voice.muted = v;
  if (v) markSpeaking(myId, false);
  if (voice.channel) api('POST', '/chat/voice/state', { muted: v }).catch(() => {});
}
export function setDeaf(v) {
  voice.deaf = v;
  if (v && !voice.muted) setMuted(true);
  if (master) master.gain.value = v ? 0 : 1;
  if (voice.channel) api('POST', '/chat/voice/state', { deaf: v }).catch(() => {});
}
export function setVolume(uid, v) {
  voice.volume[uid] = v;
  localStorage.setItem('shroud:voice-volume', JSON.stringify(voice.volume));
  const p = peers.get(uid);
  if (p) p.gain.gain.value = v;
}
