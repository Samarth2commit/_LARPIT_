// Vibration: on the controller if the player is using one, otherwise on the phone. Does nothing, silently, where it is not supported (iPhones have no web vibration).
// buzz(kind) = one short hit. rumble(level) = a motor that keeps running: call it every frame with 0 to 1, it stops by itself when the calls stop.
import { padInUse } from './gamepad.js';
import { G } from './state.js';
// phone: milliseconds on, off, on… Below about 25 ms most phone motors do not even start. pad: [milliseconds, strong motor, weak motor]
const KINDS = {
  step: { phone: 25, pad: [30, 0, .3] }, jump: { phone: 35, pad: [45, .15, .45] }, pick: { phone: [30, 40, 45], pad: [70, .2, .6] }, equip: { phone: [45, 45, 80], pad: [130, .5, .7] },
  hit: { phone: [120, 40, 160], pad: [260, 1, .7] }, scene: { phone: 40, pad: [60, .25, .35] }, hello: { phone: 60, pad: [320, .5, .8] },
};
let quiet = 0;                                                               // the running motor waits until this moment, so a hit is felt on its own
const now = () => performance.now();
function pad(p, duration, strongMagnitude, weakMagnitude) { p.vibrationActuator?.playEffect?.('dual-rumble', { startDelay: 0, duration, strongMagnitude, weakMagnitude })?.catch?.(() => {}); }
function phone(pattern) { if (navigator.userActivation?.hasBeenActive !== false) navigator.vibrate?.(pattern); }      // before the first tap Chrome refuses and writes a console error
export function buzz(kind) {
  const k = KINDS[kind], p = padInUse();
  try { if (p) { pad(p, ...k.pad); quiet = now() + k.pad[0] + 30; } else { phone(k.phone); quiet = now() + [].concat(k.phone).reduce((a, b) => a + b, 0) + 40; } } catch { /* not supported here */ }
}
// A phone motor is only on or off, so its strength is how much of each short beat it is on. A controller gets real strengths.
const BEAT = 180; let level = 0, fresh = false, next = 0, running = false;
export function rumble(k) { level = Math.max(fresh ? level : 0, Math.min(1, k)); fresh = true; }
export function rumbleTick() {
  if (!fresh || G.paused) level = 0; fresh = false; const t = now();
  if (level < .04) { if (running) { running = false; next = 0; try { const p = padInUse(); if (t > quiet) p ? p.vibrationActuator?.reset?.()?.catch?.(() => {}) : phone(0); } catch { /* fine */ } } return; }
  if (t < next || t < quiet) return; next = t + BEAT; running = true;
  try { const p = padInUse(); if (p) pad(p, BEAT + 60, level * level * .8, .12 + level * .75); else { const on = Math.round(14 + level * 62), off = Math.round(BEAT / 2 - on); phone(off > 8 ? [on, off, on] : BEAT); } } catch { /* not supported here */ }
}
