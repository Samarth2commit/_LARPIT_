// Physical keys (event.code) so it works on every keyboard layout. On-screen buttons feed the same set.
import { G } from './state.js';
import { tr } from './lang.js';
export const held = new Set(); const subs = new Set();
const NAMES = { ' ': 'Space', Spacebar: 'Space', Left: 'ArrowLeft', Right: 'ArrowRight', Up: 'ArrowUp', Down: 'ArrowDown' };
const codeOf = e => e.code || NAMES[e.key] || (/^[a-z]$/i.test(e.key) ? 'Key' + e.key.toUpperCase() : e.key);   // some keyboards and remote desktops send no code
const press = c => { if (G.paused) return; held.add(c); subs.forEach(f => f(c)); };
const typing = e => /INPUT|TEXTAREA/.test(e.target.tagName);
addEventListener('keydown', e => {
  if (typing(e) || G.paused) return;                                                     // typing to Sam must not move Lalit
  const c = codeOf(e); if (/^(Arrow|Space)/.test(c) && e.target.tagName !== 'BUTTON') e.preventDefault();
  held.add(c);                                                               // repeats count too, so a held key survives a scene change
  if (!e.repeat && !(c === 'Space' && e.target.tagName === 'BUTTON')) press(c);
});
addEventListener('keyup', e => held.delete(codeOf(e)));
const drop = () => held.clear(); addEventListener('blur', drop); document.addEventListener('visibilitychange', drop);
// A clicked button keeps the focus and then swallows Space, so give the focus back to the game.
document.addEventListener('click', e => { if (e.detail && e.target.closest?.('#stage button')) document.activeElement?.blur(); });
export const onPress = f => { subs.add(f); return () => subs.delete(f); };
export const isHeld = (...c) => c.some(k => held.has(k));
// -1 to 1 on both axes, from arrows, WASD, the on-screen buttons or a controller's stick (only in tasks that are free, see gamepad.js)
export const stick = [0, 0];
const touchStick = [0, 0]; let touchActive = false, joyCode = '';
export const axis = () => touchActive ? [...touchStick] : stick[0] || stick[1] ? [...stick] : [(isHeld('ArrowRight', 'KeyD') ? 1 : 0) - (isHeld('ArrowLeft', 'KeyA') ? 1 : 0), (isHeld('ArrowUp', 'KeyW') ? 1 : 0) - (isHeld('ArrowDown', 'KeyS') ? 1 : 0)];

const pad = document.getElementById('pad');
export function showPad(buttons, joystick = false) {
  if (joyCode) held.delete(joyCode); joyCode = ''; touchActive = false; touchStick.fill(0); held.clear();
  pad.classList.toggle('joystick', joystick);
  const button = ([label, code]) => {
    const b = document.createElement('button'); b.textContent = tr(label); b.setAttribute('aria-label', code); b.tabIndex = -1;
    b.onpointerdown = e => { e.preventDefault(); b.setPointerCapture?.(e.pointerId); press(code); };
    b.onpointerup = b.onpointercancel = b.onlostpointercapture = () => held.delete(code); b.oncontextmenu = e => e.preventDefault();
    return b;
  };
  const controls = buttons.map(button);
  if (joystick) {
    const joy = document.createElement('div'); joy.className = 'joy'; joy.setAttribute('aria-label', 'Movement joystick');
    const thumb = document.createElement('i'); joy.append(thumb); let pointerId = null;
    const move = e => {
      const b = joy.getBoundingClientRect(), radius = b.width / 2, x = (e.clientX - b.left - radius) / radius, y = (e.clientY - b.top - radius) / radius, distance = Math.hypot(x, y), size = Math.max(1, distance);
      touchStick[0] = distance < .15 ? 0 : x / size; touchStick[1] = distance < .15 ? 0 : -y / size;
      thumb.style.transform = `translate(${touchStick[0] * radius * .42}px, ${-touchStick[1] * radius * .42}px)`;
      const code = Math.max(Math.abs(touchStick[0]), Math.abs(touchStick[1])) < .35 ? '' : Math.abs(touchStick[0]) > Math.abs(touchStick[1]) ? (touchStick[0] < 0 ? 'ArrowLeft' : 'ArrowRight') : (touchStick[1] > 0 ? 'ArrowUp' : 'ArrowDown');
      if (code !== joyCode) { if (joyCode) held.delete(joyCode); joyCode = code; if (code) press(code); }
    };
    const release = e => { if (e.pointerId !== pointerId) return; pointerId = null; touchActive = false; touchStick.fill(0); thumb.style.transform = ''; if (joyCode) held.delete(joyCode); joyCode = ''; };
    joy.onpointerdown = e => { if (pointerId !== null) return; e.preventDefault(); pointerId = e.pointerId; touchActive = true; joy.setPointerCapture(e.pointerId); move(e); };
    joy.onpointermove = e => { if (e.pointerId === pointerId) move(e); };
    joy.onpointerup = joy.onpointercancel = joy.onlostpointercapture = release;
    controls.push(joy);
    const action = buttons.find(([, code]) => code === 'Space'); if (action) { const b = button(action); b.classList.add('joy-action'); controls.push(b); }
  }
  pad.replaceChildren(...controls);
}
