// Effects are made in code. Speech comes from public/audio/v (Sarvam), music from public/audio/m. A missing file is only silence, never an error.
import HINGLISH from './voices.json';
import ENGLISH from './voices-en.json';
import { getLang } from './lang.js';
const voice = t => (getLang() === 'en' ? ENGLISH : HINGLISH)[t];
let ac = null, master = null, muted = false, musicBus = null, voiceBus = null, talking = null, song = null, wanted = '', street = 0, nextNoise = 0; const clips = {}, SONGS = { chai: .5, home: .34, road: .42, run: .5 };
try { muted = localStorage.getItem('larpit-muted') === '1'; } catch { /* storage blocked: start with sound on */ }

export function startAudio() {
  if (ac) { ac.resume?.(); return; } const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
  ac = new AC(); master = ac.createGain(); master.gain.value = muted ? 0 : .5; master.connect(ac.destination);
  musicBus = ac.createGain(); musicBus.connect(master); voiceBus = ac.createGain(); voiceBus.gain.value = 1.9; voiceBus.connect(master); if (wanted) { const w = wanted; wanted = ''; music(w); }
}
const load = url => (clips[url] ??= fetch(url).then(async r => (r.ok && !r.headers.get('content-type')?.includes('html') ? ac.decodeAudioData(await r.arrayBuffer()) : null)).catch(() => null));

// ---------- speech ----------
export const dur = text => voice(text)?.[1] ?? Math.max(1.3, text.length * .05);          // seconds, also when muted, so scenes keep their timing
export function preload(texts) { if (ac) texts.forEach(t => voice(t) && load(`audio/v/${voice(t)[0]}.mp3`)); }
export function hush() { try { talking?.stop(); } catch { /* already over */ } talking = null; }
let turn = 0;
export async function speak(text) {
  const v = voice(text); if (!ac || !v) return; const mine = ++turn; hush(); const b = await load(`audio/v/${v[0]}.mp3`); if (!b || mine !== turn) return;
  const s = ac.createBufferSource(); s.buffer = b; s.connect(voiceBus); s.start(); talking = s; const g = musicBus.gain, t = ac.currentTime;
  g.cancelScheduledValues(t); g.setTargetAtTime(.35, t, .08); g.setTargetAtTime(1, t + b.duration, .4);                                       // music steps back while someone talks
}

// ---------- music and street noise ----------
export async function music(name) {
  if (wanted === name) return; wanted = name; if (!ac) return; const old = song; song = null; if (old) { old.g.gain.setTargetAtTime(0, ac.currentTime, .5); old.s.stop(ac.currentTime + 3); }
  if (!name) return; const b = await load(`audio/m/${name}.mp3`); if (!b || wanted !== name) return;
  const s = ac.createBufferSource(), g = ac.createGain(); s.buffer = b; s.loop = true; g.gain.value = 0; g.gain.setTargetAtTime(SONGS[name], ac.currentTime, .8); s.connect(g).connect(musicBus); s.start(); song = { s, g };
}
export function hurry(k) { if (song) song.s.playbackRate.setTargetAtTime(1 + k * .1, ac.currentTime, .6); }                                 // 0 = calm, 1 = out of time: the music speeds up
export function ambience(level) { street = level; }
export function audioTick(dt) {                                                                                                            // far horns, bells and engines
  if (!ac || muted || !street || (nextNoise -= dt) > 0) return; nextNoise = (.5 + Math.random() * 1.6) / street; const r = Math.random();
  if (r < .45) { const f = [330, 392, 440, 523][Math.floor(Math.random() * 4)], n = Math.random() < .4 ? 2 : 1; for (let i = 0; i < n; i++) for (const k of [1, 1.26]) tone(f * k, f * k, .12 + Math.random() * .2, { type: 'square', vol: .018 * street, wait: i * .22 }); }
  else if (r < .8) hiss(1.3, 160 + Math.random() * 200, { vol: .13 * street, q: .7 }); else { tone(2100, 2050, .12, { vol: .02 }); tone(2100, 2050, .12, { vol: .02, wait: .16 }); }
}
function tone(f, to, len, { type = 'sine', vol = .3, wait = 0 } = {}) {
  const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + wait; o.type = type; o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(Math.max(20, to), t + len);
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + .008); g.gain.exponentialRampToValueAtTime(.001, t + len); o.connect(g).connect(master); o.start(t); o.stop(t + len + .02);
}
function hiss(len, freq, { vol = .25, wait = 0, q = 1 } = {}) {
  const n = Math.floor(ac.sampleRate * len), b = ac.createBuffer(1, n, ac.sampleRate), d = b.getChannelData(0); for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / n);
  const s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = b; f.type = 'bandpass'; f.frequency.value = freq; f.Q.value = q; g.gain.value = vol; s.connect(f).connect(g).connect(master); s.start(ac.currentTime + wait);
}
const FX = {
  buzz() { for (const w of [0, .22, .44]) tone(150, 140, .16, { type: 'square', vol: .1, wait: w }); }, msg() { tone(620, 940, .11, { vol: .2 }); }, send() { tone(420, 760, .09, { vol: .16 }); },
  ring() { for (const w of [0, .45]) for (let i = 0; i < 6; i++) tone(i % 2 ? 880 : 1100, i % 2 ? 880 : 1100, .06, { type: 'triangle', vol: .2, wait: w + i * .06 }); }, door() { tone(180, 90, .28, { type: 'sawtooth', vol: .08 }); hiss(.12, 500, { vol: .4, wait: .24 }); }, water() { hiss(.7, 2400, { vol: .22, q: .4 }); }, whoosh() { hiss(.3, 900, { vol: .4, q: .6 }); }, hanger() { tone(1900, 1500, .05, { type: 'triangle', vol: .12 }); hiss(.07, 3000, { vol: .12 }); }, sip() { hiss(.35, 2600, { vol: .12, q: 3 }); },
  logo() { [262, 330, 392, 523, 659].forEach((f, i) => tone(f, f, .5, { type: 'triangle', vol: .2, wait: i * .07 })); tone(65, 45, .7, { vol: .6 }); hiss(.5, 700, { vol: .3 }); },
  slap() { hiss(.05, 2600, { vol: 1.5, q: .5 }); hiss(.12, 900, { vol: 1.1, q: .6 }); tone(190, 60, .14, { vol: .6 }); }, bell() { tone(1568, 1560, .5, { vol: .12 }); tone(2093, 2085, .6, { vol: .1, wait: .09 }); }, strum() { [196, 247, 294, 392, 494].forEach((f, i) => tone(f, f * .995, .8, { type: 'triangle', vol: .13, wait: i * .035 })); },
  brush() { hiss(.09, 3200, { vol: .3 }); }, splash() { hiss(.35, 1300, { vol: .5 }); }, pick() { tone(520, 1050, .14, { type: 'triangle' }); tone(1050, 1400, .12, { type: 'triangle', wait: .09 }); }, pop() { tone(300, 900, .07, { vol: .25 }); },
  drag() { hiss(.16, 600, { vol: .3 }); }, snore() { tone(95, 60, .5, { type: 'sawtooth', vol: .14 }); tone(130, 220, .35, { type: 'sawtooth', vol: .06, wait: .5 }); }, step() { hiss(.05, 420, { vol: .3 }); },
  horn() { for (const f of [392, 494]) tone(f, f, .34, { type: 'square', vol: .12 }); }, moo() { tone(170, 105, .9, { type: 'sawtooth', vol: .16 }); }, camera() { hiss(.05, 4200, { vol: .5 }); hiss(.07, 2400, { vol: .4, wait: .09 }); },
  jump() { tone(260, 620, .2, { type: 'triangle' }); }, trip() { tone(420, 90, .32, { type: 'square', vol: .12 }); }, thud() { tone(130, 38, .3, { vol: .7 }); hiss(.2, 300, { vol: .4 }); }, pant() { for (const w of [0, .3, .6]) hiss(.18, 1100, { vol: .22, wait: w }); },
  tick() { tone(1250, 1200, .03, { type: 'square', vol: .1 }); }, bad() { tone(300, 200, .22, { type: 'sawtooth', vol: .13 }); tone(210, 110, .35, { type: 'sawtooth', vol: .13, wait: .2 }); }, good() { [523, 659, 784].forEach((f, i) => tone(f, f, .13, { type: 'triangle', vol: .22, wait: i * .08 })); },
  win() { [523, 659, 784, 1047, 784, 1047].forEach((f, i) => tone(f, f, .2, { type: 'triangle', vol: .26, wait: i * .13 })); }, lose() { [392, 370, 349, 330].forEach((f, i) => tone(f, f * .97, .34, { type: 'sawtooth', vol: .11, wait: i * .32 })); }, engine() { tone(62, 105, 1.3, { type: 'sawtooth', vol: .15 }); }, cheer() { hiss(1.4, 1500, { vol: .35, q: .5 }); },
};
export function freeze(on) { if (ac) on ? ac.suspend() : ac.resume(); }                                                                     // pause: every sound stops where it is
export function sfx(name) { if (ac && !muted && ac.state === 'running') FX[name]?.(); }
const btn = document.getElementById('mute');
const draw = () => { btn.textContent = muted ? '🔇' : '🔊'; btn.setAttribute('aria-label', 'Mute sound'); btn.setAttribute('aria-pressed', String(muted)); };
btn.onclick = e => { e.stopPropagation(); muted = !muted; if (master) master.gain.value = muted ? 0 : .5; try { localStorage.setItem('larpit-muted', muted ? '1' : '0'); } catch { /* fine, just not remembered */ } draw(); btn.blur(); };
draw();
