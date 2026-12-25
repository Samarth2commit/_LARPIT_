// Vibration: on the controller if the player is using one, otherwise on the phone. Does nothing, silently, where it is not supported (iPhones have no web vibration).
// buzz(kind) = one short hit. rumble(level) = a motor that keeps running: call it every frame with 0 to 1, it stops by itself when the calls stop.
import { padInUse } from './gamepad.js';
import { G, later } from './state.js';
import { identify } from './glyphs.js';
// phone: milliseconds on, off, on… Below about 25 ms most phone motors do not even start. pad: [milliseconds, strong motor, weak motor], and beats = more hits after so many milliseconds
const KINDS = {
  step: { phone: 40, pad: [55, .15, .5] }, jump: { phone: 55, pad: [80, .35, .65] }, pick: { phone: [50, 40, 70], pad: [110, .4, .85] }, equip: { phone: [80, 45, 130], pad: [190, .75, .95] },
  hit: { phone: [190, 40, 240], pad: [360, 1, 1] }, scene: { phone: 60, pad: [90, .4, .55] }, hello: { phone: 90, pad: [360, .7, .9] },
  // a phone on the table: two long buzzes for a call, two short ones for a message
  ring: { phone: [420, 160, 420], pad: [400, .85, 1], beats: [560] }, msg: { phone: [90, 60, 140], pad: [110, .5, .9], beats: [190] },
};
const stop = []; let quiet = 0;                                                               // the running motor waits until this moment, so a hit is felt on its own
const now = () => performance.now();
// Says whether this controller can vibrate at all. PlayStation motors start more slowly and feel softer than Xbox ones, so they get longer and stronger hits.
function pad(p, duration, strong, weak) {
  if (identify(p.id).family === 'playstation') { duration = Math.max(75, duration); strong = Math.min(1, strong * 1.25); weak = Math.min(1, weak * 1.2 + .08); }
  const a = p.vibrationActuator; if (a?.playEffect) { a.playEffect('dual-rumble', { startDelay: 0, duration, strongMagnitude: strong, weakMagnitude: weak })?.catch?.(() => {}); return true; }
  const h = p.hapticActuators?.[0]; if (h?.pulse) { h.pulse(Math.max(strong, weak), duration)?.catch?.(() => {}); return true; } return false;      // Firefox has the older kind
}
function phone(pattern) { if (navigator.userActivation?.hasBeenActive !== false) navigator.vibrate?.(pattern); }      // before the first tap Chrome refuses and writes a console error
export function buzz(kind) {
  const k = KINDS[kind], p = padInUse(), beats = k.beats || []; stop.splice(0).forEach(f => f());
  try {
    if (p && pad(p, ...k.pad)) { beats.forEach(ms => stop.push(later(ms, () => { try { pad(p, ...k.pad); } catch { /* unplugged */ } }))); quiet = now() + (beats.at(-1) || 0) + k.pad[0] + 30; }
    else { phone(k.phone); quiet = now() + [].concat(k.phone).reduce((a, b) => a + b, 0) + 40; }      // a controller without motors on a phone: the phone itself shakes
  } catch { /* not supported here */ }
}
// A phone motor is only on or off, so its strength is how much of each short beat it is on. A controller gets real strengths.
const BEAT = 180; let level = 0, fresh = false, next = 0, running = false;
export function rumble(k) { level = Math.max(fresh ? level : 0, Math.min(1, k)); fresh = true; }
export function rumbleTick() {
  if (!fresh || G.paused) level = 0; fresh = false; const t = now();
  if (level < .04) { if (running) { running = false; next = 0; try { const p = padInUse(); if (t > quiet) p ? p.vibrationActuator?.reset?.()?.catch?.(() => {}) : phone(0); } catch { /* fine */ } } return; }
  if (t < next || t < quiet) return; next = t + BEAT; running = true;
  try { const p = padInUse(), k = Math.min(1, level * 1.25); if (!p || !pad(p, BEAT + 60, k * k * .9, .2 + k * .8)) { const on = Math.round(20 + k * 64), off = Math.round(BEAT / 2 - on); phone(off > 8 ? [on, off, on] : BEAT); } } catch { /* not supported here */ }
}
