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
export const axis = () => stick[0] || stick[1] ? [...stick] : [(isHeld('ArrowRight', 'KeyD') ? 1 : 0) - (isHeld('ArrowLeft', 'KeyA') ? 1 : 0), (isHeld('ArrowUp', 'KeyW') ? 1 : 0) - (isHeld('ArrowDown', 'KeyS') ? 1 : 0)];

const pad = document.getElementById('pad');
export function showPad(buttons) {
  held.clear();
  pad.replaceChildren(...buttons.map(([label, code]) => {
    const b = document.createElement('button'); b.textContent = tr(label); b.setAttribute('aria-label', code); b.tabIndex = -1;
    b.onpointerdown = e => { e.preventDefault(); b.setPointerCapture?.(e.pointerId); press(code); };
    b.onpointerup = b.onpointercancel = b.onlostpointercapture = () => held.delete(code); b.oncontextmenu = e => e.preventDefault();
    return b;
  }));
}
