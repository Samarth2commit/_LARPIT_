// Controller support. Turns a standard gamepad (Xbox, PlayStation, Nintendo, Steam and others) into the same key events the keyboard sends, so no task needs its own controller code.
// In a menu, a card or the phone it moves the focus instead. A task can say: free (the stick moves in any direction, through axis()) or cursor (the stick moves a pointer).
import { G, float } from './state.js';
import { held, stick } from './input.js';
import { tr } from './lang.js';
import { identify, useGlyphs } from './glyphs.js';
const DEAD = .15, FLICK = .5;                                                // walking and aiming start at DEAD. Single steps need FLICK, or the stick springing back would count as a step the other way
const $ = id => document.getElementById(id), DIRS = ['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'];
const KEYS = { 0: 'Space', 1: 'Escape', 2: 'KeyR', 3: 'KeyC', 4: 'KeyQ', 5: 'KeyE', 9: 'KeyP' };          // A, B, X, Y, LB, RB, Start
const pads = () => { try { return [...navigator.getGamepads()].filter(p => p?.connected && p.mapping === 'standard'); } catch { return []; } };      // not every browser has it, and some block it
export const padOn = () => pads().length > 0;
export const padInUse = () => (used ? pads().find(p => p.index === last) || pads()[0] : undefined);
const down = new Map(), keys = new Set(); let used = false, last = 0, shown = -1, dirs = [], uiDir = '', cur = null, press = false;
const key = (type, code) => dispatchEvent(new KeyboardEvent(type, { code, cancelable: true }));
const hold = c => { keys.add(c); key('keydown', c); }, drop = c => { if (keys.delete(c)) key('keyup', c); };
const listeners = new Set(); export const onPadChange = f => listeners.add(f);       // told when the player changes between controller and keys, so what is on the screen can be drawn again
const use = on => { const was = used; used = on; document.body.classList.toggle('pad', on); if (useGlyphs(on, padInUse()?.id) || was !== on) listeners.forEach(f => f(on)); };
// The notice at the top: which controller, and its main buttons, as consoles do
let gone; function toast(id, connected) {
  const { family, name } = identify(id), t = $('padToast'); clearTimeout(gone); t.className = family + (connected ? '' : ' off'); t.innerHTML = `<svg viewBox="0 0 64 44" aria-hidden="true"><path d="M18 6h28c9 0 14 9 16 22 1 9-2 13-7 13-6 0-8-10-14-10H23c-6 0-8 10-14 10-5 0-8-4-7-13C4 15 9 6 18 6z"/><circle cx="20" cy="18" r="5"/><circle cx="45" cy="13" r="2.4"/><circle cx="45" cy="23" r="2.4"/><circle cx="40" cy="18" r="2.4"/><circle cx="50" cy="18" r="2.4"/></svg><div><b></b><span></span></div>`;
  t.querySelector('b').textContent = name; t.querySelector('span').textContent = tr(connected ? 'Controller connected' : 'Controller disconnected'); t.hidden = false; gone = setTimeout(() => (t.hidden = true), 3600);
}
for (const n of ['keydown', 'pointerdown']) addEventListener(n, e => e.isTrusted && use(false), true);

// The buttons the player can choose from now, or null when the game itself has the controls
function choices() {
  const box = !$('menu').hidden ? $('menu') : !$('card').hidden ? $('card') : !$('phone').classList.contains('open') ? null : !$('call').hidden ? $('call') : !$('app').hidden ? $('app') : $('replies');
  return box && [...box.querySelectorAll('button')].filter(b => !b.disabled && !b.closest('form') && b.getClientRects().length);
}
const focus = b => b?.focus({ preventScroll: true });
function navigate(list, dir) {
  let i = list.indexOf(document.activeElement);
  if (i < 0) { if (used) focus(list.find(b => !b.dataset.lang)); }
  else if (dir && dir !== uiDir) focus(list[(i + (/Up|Left/.test(dir) ? -1 : 1) + list.length) % list.length]);
  uiDir = dir;
}
// A pointer for the task that needs one (the shoes)
function point(type) {
  const b = $('taskLayer').getBoundingClientRect(), o = { bubbles: true, cancelable: true, pointerId: 999, clientX: b.left + cur.x, clientY: b.top + cur.y };
  $('taskLayer').dispatchEvent(new PointerEvent(type, o));
}
function endCursor() { if (!cur) return; if (press) point('pointerup'); press = false; cur.el.remove(); cur = null; }
function cursor(x, y, a, dt) {
  const L = $('taskLayer'), W = L.clientWidth, H = L.clientHeight;
  if (!cur) { if (!used) return; const el = document.createElement('i'); el.className = 'cursor'; L.append(el); cur = { x: W / 2, y: H / 2, el }; }
  cur.el.hidden = !used; const s = Math.min(W, H) * 1.1 * dt;
  if (x || y) { cur.x = Math.max(0, Math.min(W, cur.x + x * s)); cur.y = Math.max(0, Math.min(H, cur.y + y * s)); point('pointermove'); }
  cur.el.style.left = cur.x + 'px'; cur.el.style.top = cur.y + 'px'; cur.el.classList.toggle('on', a);
  if (a !== press) { press = a; point(a ? 'pointerdown' : 'pointerup'); }
}
function release() { for (const c of [...keys]) drop(c); down.clear(); dirs = []; uiDir = ''; stick.fill(0); endCursor(); }

// Which way, as arrow keys: the D-pad as it is, the stick as the one nearest direction
function direction(cross, x, y) {
  const m = Math.hypot(x, y); if (cross.includes(true)) return DIRS.filter((_, i) => cross[i]);
  if (m < (dirs.length ? FLICK * .7 : FLICK)) return [];
  return [Math.abs(x) >= Math.abs(y) ? DIRS[x < 0 ? 2 : 3] : DIRS[y < 0 ? 0 : 1]];
}
// Called once a frame, also while the game is paused. task: the running task, if there is one.
export function pollPad(dt, task) {
  const all = pads(); if (!all.length) return;
  const on = i => all.some(p => p.buttons[i]?.pressed), cross = [12, 13, 14, 15].map(on); let x = 0, y = 0;
  for (const p of all) { const [a = 0, b = 0] = p.axes; if (Math.hypot(a, b) > Math.hypot(x, y)) { x = a; y = b; } }
  if (Math.hypot(x, y) < DEAD) x = y = 0;
  for (const p of all) if (p.buttons.some(b => b.pressed) || Math.hypot(p.axes[0], p.axes[1]) >= DEAD) last = p.index;
  if (x || y || cross.includes(true) || Object.keys(KEYS).some(on)) { if (!used || shown !== last) { shown = last; use(true); } }
  const list = choices(), pointing = !list && task?.cursor, free = !list && task?.free, dir = free ? direction(cross, 0, 0) : direction(cross, x, y), before = document.activeElement;
  stick[0] = free ? x : 0; stick[1] = free ? -y : 0;
  if (list) navigate(list, dir[0] || ''); else uiDir = '';
  const want = list || pointing ? [] : dir; for (const c of DIRS) if (want.includes(c) !== dirs.includes(c)) want.includes(c) ? hold(c) : drop(c); dirs = want;
  // A button keeps the meaning it had when it was pressed, so the A that closes a card does not also act in the game.
  for (const i in KEYS) {
    if (on(i) === down.has(i)) continue;
    if (!on(i)) { drop(down.get(i)); down.delete(i); continue; }
    let c = KEYS[i]; if (i === '1' && task?.slide && !list) c = 'ArrowDown';
    if (i === '0' && pointing) c = 'point';
    if (i === '0' && list) { c = ''; if (list.includes(before) || list.length === 1) (list.includes(before) ? document.activeElement : list[0]).click(); }      // the first press only shows what is chosen
    down.set(i, c); if (c && c !== 'point') hold(c);
  }
  if (pointing) cursor(x || cross[3] - cross[2], y || cross[1] - cross[0], down.get('0') === 'point', dt); else endCursor();
  if (!G.paused && !list) keys.forEach(c => held.add(c));                    // like a key that repeats: still held after a scene change
}
// onLost: what the game does when the controller in use disappears
export function watchPads(onLost, hello = () => {}) {
  addEventListener('gamepadconnected', e => { if (e.gamepad.mapping !== 'standard') return float('This controller is not supported by your browser', 'warn'); last = e.gamepad.index; shown = last; use(true); toast(e.gamepad.id, true); hello(); });
  addEventListener('gamepaddisconnected', e => { if (e.gamepad.mapping !== 'standard') return; release(); toast(e.gamepad.id, false); if (used && !padOn()) { use(false); onLost(); } });
}
