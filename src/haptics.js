// Short vibrations: on the controller if the player is using one, otherwise on the phone. Does nothing, silently, where it is not supported.
import { padInUse } from './gamepad.js';
// [milliseconds, strong motor, weak motor]
const KINDS = { step: [15, 0, .25], jump: [20, 0, .35], pick: [35, .15, .5], equip: [70, .35, .6], hit: [160, .9, .6], scene: [45, .2, .3] };
export function buzz(kind) {
  const [duration, strongMagnitude, weakMagnitude] = KINDS[kind];
  try {
    const pad = padInUse();
    if (pad) pad.vibrationActuator?.playEffect?.('dual-rumble', { startDelay: 0, duration, strongMagnitude, weakMagnitude })?.catch?.(() => {});
    else if (navigator.userActivation?.hasBeenActive !== false) navigator.vibrate?.(duration);      // before the first tap Chrome refuses and writes a console error
  } catch { /* not supported here */ }
}
