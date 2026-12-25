// Task 5. The auto has stopped at a crossing. Turn to aim, keep the hostel out, and the real photo goes to Sam.
import * as THREE from 'three';
import { box, cyl, group, live, bake, still, newWorld, look, camera, toScreen, snap, ball, glow, sign } from '../stage.js';
import { building, tree, clouds, vehicle, lamp } from '../props.js';
import { G, suspect, spend, getCaught } from '../state.js';
import { say, sayPhoto, openPhone, closePhone, wait } from '../phone.js';
import { axis, onPress, showPad } from '../input.js';
import { RULES } from '../data.js';
import { lalit } from '../people.js';
import { sfx, dur } from '../audio.js';
import { buzz } from '../haptics.js';
import { tr } from '../lang.js';
// a = direction in degrees, w = width. "good" proves he is near the ground, "bad" gives him away.
const PLACES = [
  { a: -72, w: 6.4, h: 6.6, t: "BOYS' HOSTEL", c: 0xc9583c, b: '#7d2417', bad: 1 }, { a: -40, w: 5, h: 5, t: 'TEA CORNER', c: 0xe2b36a, b: '#8a5a2b', aw: 0xe5892a }, { a: -10, w: 5.4, h: 6.6, t: 'MOBILE SHOP', c: 0x9cbcd0, b: '#24508a', aw: 0x2463b0 },
  { a: 20, w: 5, h: 5.2, t: 'SPORTS SHOP', c: 0x8fb0a8, b: '#1f6b3f', aw: 0x2c8a55 }, { a: 53, w: 8, h: 0, t: 'CRICKET GROUND', b: '#1f6b3f', good: 1 }, { a: 88, w: 6, h: 5.4, t: 'HOSTEL MESS', c: 0xc9583c, b: '#7d2417', bad: 1 } ];
const R = 17, rad = d => d * Math.PI / 180;
export default function (ctx) {
  newWorld(); lalit.root.visible = false; clouds(-70); let yaw = -38, drag = null, t = 0, sent = false, bus = -130, sway = 0;
  still(() => {
    cyl(60, 60, .1, 0xa9c77a, 0, -.12, 0, undefined, 48); cyl(13, 13, .1, 0x59646f, 0, -.05, 0, undefined, 48); cyl(15.4, 15.4, .1, 0xd9c9a3, 0, -.09, 0, undefined, 48);
    for (let i = 0; i < 36; i++) { const a = rad(i * 10); box(.14, .02, 1.1, 0xffffff, Math.sin(a) * 9.4, .01, -Math.cos(a) * 9.4).rotation.y = -a + Math.PI / 2; }
  });
  still(g => PLACES.forEach(p => {
    const a = rad(p.a), h = group(g); h.position.set(Math.sin(a) * R, 0, -Math.cos(a) * R); h.rotation.y = -a;
    if (p.good) {
      box(8, 2.4, .3, 0xf2efe6, 0, 1.2, 0, h); box(8.2, .3, .4, 0x1f6b3f, 0, 2.5, 0, h); box(2.4, 2.5, .34, 0x74b552, 0, 1.2, .03, h); for (const x of [-1.4, 1.4]) box(.5, 4.2, .6, 0xe5a52a, x, 2.1, .1, h); box(8, 1.3, .3, 0x1f6b3f, 0, 4.2, .1, h); sign(p.t, 7.8, 1.15, p.b, 0, 4.2, .27, h);
      for (const x of [-5, 5]) { cyl(.13, .2, 9, 0x8d979e, x, 4.5, -2, h, 8); box(2, 1.3, .25, 0x4a5764, x, 9.2, -2, h); for (let i = 0; i < 6; i++) ball(.22, glow(0xfffbe0), x - .6 + (i % 3) * .6, 8.95 + Math.floor(i / 3) * .55, -1.8, h, 1, 1, .4); } for (const x of [-.16, 0, .16]) cyl(.04, .04, 1, 0xf8e8bb, x, .5, .5, h, 8);
    } else h.add(building(0, 0, p.w, p.h, 4, p.c, { name: p.t, board: p.b, awning: p.aw }));
  }));
  still(() => { for (const a of [-57, -25, 5, 36, 71, 104, -88]) tree(Math.sin(rad(a)) * 16.4, -Math.cos(rad(a)) * 16.4, .95); for (const a of [-50, 12, 66]) lamp(Math.sin(rad(a)) * 14, -Math.cos(rad(a)) * 14); });
  const shuttle = live(group()), b = vehicle('bus', shuttle); b.g.position.set(0, 0, -10.6); sign("BOYS' HOSTEL SHUTTLE", 4.4, .62, '#7d2417', -.3, 1.25, -9.86, shuttle);
  const ride = live(group()), a = vehicle('auto', ride); a.g.position.set(0, 0, -8); a.g.rotation.y = Math.PI;
  // edges of our own auto, fixed to the camera
  const cab = live(group(camera)); box(9, .6, .1, 0xf7c81e, 0, 1.38, -2.4, cab); for (let i = 0; i < 30; i++) ball(.05, i % 2 ? 0xd8402f : 0xffffff, -2.9 + i * .2, 1.05, -2.35, cab); bake(cab);
  const L = ctx.layer; L.innerHTML = '<div class="finder"><i></i><small></small></div><button class="edge l" aria-label="Turn left">‹</button><button class="edge r" aria-label="Turn right">›</button><button id="shutter"></button>'; L.lastChild.textContent = tr('📸 Send photo'); const box2 = L.firstChild, btn = L.lastChild, tip = box2.lastChild; let edge = 0;
  L.querySelectorAll('.edge').forEach(b => { const d = b.classList.contains('l') ? -1 : 1; b.onpointerdown = e => { e.stopPropagation(); b.setPointerCapture(e.pointerId); edge = d; }; b.onpointerup = b.onpointercancel = b.onlostpointercapture = () => (edge = 0); });
  const W = L.clientWidth, H = L.clientHeight, fw = Math.min(H * .62, W * .82), fh = fw * .64, fx = (W - fw) / 2, fy = H * .47 - fh / 2; Object.assign(box2.style, { left: fx + 'px', top: fy + 'px', width: fw + 'px', height: fh + 'px' });
  const v = new THREE.Vector3();
  // How much of the frame, or of the object, is filled by something w wide at direction a
  const seen = (deg, w, r) => { const q = rad(deg), near = Math.abs(((deg - yaw + 540) % 360) - 180) > 75; if (near) return 0; const e = [-1, 1].map(s => toScreen(v.set(Math.sin(q) * r + Math.cos(q) * s * w / 2, 2.4, -Math.cos(q) * r + Math.sin(q) * s * w / 2))[0]); return Math.max(0, Math.min(e[1], fx + fw) - Math.max(e[0], fx)) / Math.min(e[1] - e[0], fw); };
  const check = () => ({ bad: PLACES.some(p => p.bad && seen(p.a, p.w, R - 2) > .12) || seen(bus, 5, 10) > .12, good: PLACES.some(p => p.good && seen(p.a, p.w, R) > .7) });
  const shoot = async () => {
    if (ctx.blocked || sent) return; sent = true; sfx('camera'); buzz('equip'); box2.classList.remove('flash'); void box2.offsetWidth; box2.classList.add('flash');
    const { bad, good } = check(), src = snap({ x: fx, y: fy, w: fw, h: fh }), kind = G.known ? 'k' : bad ? 'c' : good ? 'p' : 'r';
    // show exactly what is being sent, then Sam's answer to it
    const card = document.createElement('div'); card.className = 'print'; card.innerHTML = '<figure><img alt="The photo you took"><figcaption></figcaption></figure>'; card.querySelector('figcaption').textContent = tr('Sending to Sam…'); card.querySelector('img').src = src; L.append(card); const was = G.running; G.running = false; ctx.pause = true;
    await wait(1100); if (ctx.over) return; card.querySelector('figcaption').textContent = tr('Sent ✓✓'); sfx('send'); await wait(450); if (ctx.over) return; card.remove(); sayPhoto(src); openPhone(true); await wait(500);
    const line = { k: 'Good. A real one for once.', c: 'Bro. It says HOSTEL in the photo.', p: 'Oh, you really are near. Hurry!', r: 'That could be anywhere…' }[kind]; say(line); await wait(dur(line) * 1000 + 700); if (ctx.over) return; closePhone(); G.running = was; ctx.pause = false;
    if (kind === 'c') { suspect(RULES.critical.sus); G.cut = Math.max(G.cut, RULES.critical.cut); spend(RULES.critical.cost, 'bad photo'); if (G.over) return; if (G.sus < 100) { sent = false; return; } getCaught(); }
    if (kind === 'p') { suspect(RULES.perfect.sus); ctx.float('Perfect photo', 'good'); }
    if (kind === 'r') { suspect(RULES.risky.sus); G.cut = Math.max(G.cut, RULES.risky.cut); ctx.float('Risky: next task is 15% shorter', 'warn'); if (G.sus >= 100) getCaught(); }
    if (!G.over) ctx.done();
  };
  btn.onclick = shoot; const off = onPress(c => c === 'Space' && document.activeElement !== btn && shoot());
  const turn = d => { const was = Math.round(yaw / 9); yaw = Math.max(-95, Math.min(108, yaw + d)); if (Math.round(yaw / 9) !== was) buzz('step'); };      // clicks like a dial
  L.onpointerdown = e => { if (e.target.closest('button') || sent) return; drag = e.clientX; L.setPointerCapture(e.pointerId); };
  L.onpointermove = e => { if (drag === null || ctx.blocked || sent) return; turn((drag - e.clientX) * .16 * Math.max(1, 700 / W)); drag = e.clientX; };
  L.onpointerup = L.onpointercancel = () => (drag = null); showPad([]);
  return {
    free: true,
    update(dt) {
      t += dt; sway = Math.sin(t * 1.7) * 1.7; if (!ctx.blocked && !sent) { const [ax] = axis(); if (ax || edge) turn((ax || edge) * 62 * dt); }
      bus += dt * 30; if (bus > 180) bus -= 360; shuttle.rotation.y = -rad(bus); b.roll(dt * 5); ride.rotation.y = rad(t * 38 + 60); a.roll(dt * 5);
      const y = rad(yaw + sway), up = 1.75 + Math.sin(t * 13) * .012; look(0, up, 0, Math.sin(y) * 10, up + .85, -Math.cos(y) * 10); camera.updateMatrixWorld(true);
      const c = check(), k = c.bad ? 'bad' : c.good ? 'good' : ''; if (box2.dataset.k !== k) { if (k === 'good') buzz('pick'); box2.dataset.k = k; box2.classList.toggle('bad', k === 'bad'); box2.classList.toggle('good', k === 'good'); tip.textContent = tr(G.known ? 'Any real photo is fine' : { bad: 'HOSTEL is in the photo!', good: 'Cricket ground. Send it!', '': 'Turn to find the cricket ground' }[k]); }
    }, destroy() { ctx.over = true; off(); closePhone(); L.onpointerdown = L.onpointermove = L.onpointerup = L.onpointercancel = null; },
  };
}
