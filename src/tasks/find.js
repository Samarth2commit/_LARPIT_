// The evening, task 5: Ria sits somewhere in the cafe, and everyone hides behind the menu. He walks to a table, asks, the menu comes down: Ria, or not Ria.
import * as THREE from 'three';
import { ring, glow, group, live, sign, lookO, look, camera, shiftable, view, aim, pointer, toScreen, puff, followSun } from '../stage.js';
import { cafeRoom, guests, serve, THINGS, CLUES } from '../cafe.js';
import { caption } from '../scenes.js';
import { lalit } from '../people.js';
import { onPress, showPad, axis, isHeld } from '../input.js';
import { nearest, gap, towards } from '../reach.js';
import { sfx, speak, dur, preload } from '../audio.js';
import { buzz } from '../haptics.js';
import { G, later, award } from '../state.js';
import { tr, setText } from '../lang.js';
import { useKey } from '../glyphs.js';
const HOME = 'Move: arrows or click · Space: ask at a table · Drag: look around', hint = t => setText(document.getElementById('hint'), t), ease = k => k * k * (3 - 2 * k), turnTo = (a, b, k) => { const d = b - a; return a + Math.atan2(Math.sin(d), Math.cos(d)) * k; };
const SAY = { cakes: 'Cheesecake ₹420?! Phool saste the.', books: '"Time pe kaise pahunche". Yeh book toh meri hai.', guitar: 'Bhai, ek romantic gaana. Ria ke liye!' };
export const hideRia = () => { const ok = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10]; G.date.table = ok[Math.floor(Math.random() * ok.length)]; };      // never right next to the door
export default function (ctx) {
  if (G.date.table === undefined) hideRia(); const C = cafeRoom(), F = guests(C, G.date.table), r = lalit.root, L = ctx.layer, tall = camera.aspect < 1, v = new THREE.Vector3(), eye = new THREE.Vector3(), aimAt = new THREE.Vector3(), from = new THREE.Vector3(), fromAt = new THREE.Vector3();
  preload([...F.seats.filter(s => !s.ria).map(s => s.line), ...Object.values(CLUES), ...Object.values(SAY)]);
  lalit.wear('date'); lalit.face('cross'); r.position.set(-1, 0, 5.5); r.rotation.y = Math.PI; shiftable(true, false, 99); hint(HOME);
  L.innerHTML = '<div class="gauge"><span></span></div><div class="tag" hidden></div>'; const text = L.querySelector('.gauge span'), tag = L.lastChild, pads = () => showPad([['←', 'ArrowLeft'], ['↑', 'ArrowUp'], ['↓', 'ArrowDown'], ['→', 'ArrowRight'], ['Ask', 'Space']], true); pads();
  const mark = live(group()); ring(.34, .035, glow(0xffd257), 0, .05, 0, mark).rotation.x = Math.PI / 2; mark.visible = false;
  // a question mark over every table that he has not checked. Afterwards a small cross
  const flags = F.seats.map(s => { const g = live(group()); g.position.set(s.x, 2, s.z); const a = sign('?', .34, .34, '#ffd257', 0, 0, 0, g, '#1d2733'), b = sign('✕', .24, .24, '#8f2417', 0, 0, 0, g); b.visible = false; return { g, a, b }; });
  // the way to a clicked place: a flood over squares of 30 cm, around every table. Gives the corners to walk to
  const S = .3, NX = 58, NZ = 42, cell = (x, z) => [Math.round(x / S) + NX / 2, Math.round(z / S) + NZ / 2], pos = (i, j) => [(i - NX / 2) * S, (j - NZ / 2) * S];
  const route = (x, z, end) => {
    const [ci, cj] = cell(r.position.x, r.position.z), from = new Map(), open = []; let best = null, bd = 1e9; for (let i = ci - 1; i <= ci + 1; i++) for (let j = cj - 1; j <= cj + 1; j++) if (!C.blocked(...pos(i, j))) { from.set(i * 100 + j, null); open.push([i, j]); }
    for (let n = 0; n < open.length; n++) { const [i, j] = open[n], p = pos(i, j), d = end ? gap(end, ...p) : Math.hypot(p[0] - x, p[1] - z); if (d < bd - .01) { bd = d; best = open[n]; } if (bd < (end ? .4 : .22)) break; for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]]) { const q = [i + a, j + b], id = q[0] * 100 + q[1]; if (from.has(id) || C.blocked(...pos(...q)) || (a && b && (C.blocked(...pos(i + a, j)) || C.blocked(...pos(i, j + b))))) continue; from.set(id, open[n]); open.push(q); } }
    const way = []; for (let q = best; q; q = from.get(q[0] * 100 + q[1])) way.unshift(pos(...q)); return way;
  };
  let face = Math.PI, goal = null, stuck = 0, step = 0, t = 0, over = false, wrong = 0, asked = 0, clue = '', cam = [-1, tall ? 1.8 : 3.2], at = null, k = 0, back = 0, talk = 0, block = 0; const things = THINGS.map(s => ({ ...s, thing: true }));
  const status = () => (text.textContent = `${tr('Tables')}: ${asked}/${C.tables.length}` + (clue ? ` · ${tr({ window: 'Clue: by the window', counter: 'Clue: near the counter', books: 'Clue: by the books', middle: 'Clue: in the middle', door: 'Clue: near the door' }[clue])}` : '')); status();
  const places = () => [...F.seats.filter(s => !s.seen), ...things], near = () => nearest(places(), r.position.x, r.position.z, face, s => (s.thing ? .25 : 0));
  const use = s => {
    goal = null; if (at || over || talk > 0) return; face = towards(s, r.position.x, r.position.z); lalit.play('idle');
    if (s.thing) {
      buzz('pick'); const [line, who, rig] = s.id === 'barista' ? [CLUES[C.tables[G.date.table].zone], 'Barista', F.barista] : [SAY[s.id], 'lalit', lalit]; talk = Math.max(1.5, dur(line) + .2); caption(line, who); speak(line); rig.talk(dur(line));
      if (s.id === 'barista') { clue = C.tables[G.date.table].zone; F.barista.play('point'); sfx('bell'); status(); later(talk * 1000, () => F.barista.play('chat')); } if (s.id === 'guitar') { sfx('strum'); later(420, () => sfx('strum')); puff(7.5, 2, -5.2, { c: 0xff5f8a, n: 10, size: .08, up: 1.5, speed: .9, life: 1.4 }); lalit.play('cheer'); } if (s.id === 'cakes') lalit.play('point'); later(talk * 1000, () => caption('')); return;
    }
    // the picture goes to his eyes, on the side where he stands. If he is too close, a step back
    at = s; k = back = 0; s.done = false; lalit.play('point'); buzz('step'); sfx('pop'); showPad([]); from.copy(camera.position); fromAt.set(cam[0], .9, cam[1] - .2); const p = s.p.root.position; let dx = r.position.x - p.x, dz = r.position.z - p.z, d = Math.hypot(dx, dz) || 1; dx /= d; dz /= d; d = Math.max(tall ? 1.75 : 1.4, Math.min(2, d)); eye.set(p.x + dx * d, 1.42, p.z + dz * d); aimAt.set(p.x, 1.08, p.z); s.to = Math.atan2(dx, dz); if (s.pal && Math.hypot(s.pal.root.position.x - eye.x, s.pal.root.position.z - eye.z) < 1) s.pal.root.visible = false;
  };
  const reveal = s => {
    s.done = true; s.seen = true; asked++; const f = flags[s.i];
    if (s.ria) { over = true; f.g.visible = false; s.p.play('coy'); s.p.face(G.date.left?.length === 0 ? 'cross' : 'tease'); award('find', Math.max(2, 10 - 2 * Math.max(0, wrong - 1))); ctx.float('You found Ria!', 'good'); sfx('win'); buzz('equip'); puff(s.p.root.position.x, 1.5, s.p.root.position.z, { c: 0xff5f8a, n: 14, size: .06, up: 1.3, speed: .9, life: 1.4 }); later(500, () => s.p.wink()); later(1700, ctx.done); return; }
    wrong++; s.p.play(s.clip); s.p.face(s.mood); caption(s.line, s.name); speak(s.line); s.p.talk(dur(s.line)); ctx.float('Not Ria!', 'warn'); sfx('bad'); buzz('hit'); f.a.visible = false; f.b.visible = true; back = Math.max(1.5, dur(s.line) + .25); status();
  };
  const leave = () => { if (!at) return; const s = at; at = null; if (s.pal) s.pal.root.visible = true; r.visible = true; lalit.play('idle'); lalit.face(wrong > 3 ? 'sad' : 'cross'); caption(''); from.copy(eye); fromAt.copy(aimAt); pads(); };
  const off = onPress(c => { if (c !== 'Space') return; if (at) { if (at.done && !over && k > 1.5) leave(); return; } const s = near(); if (s) use(s); });
  const floor = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0), hit = new THREE.Vector3();
  L.onpointerup = e => {                                                      // a click walks there, a drag turns the camera
    if (view.moved > 9 || over) return; if (at) { if (at.done && k > 1.5) leave(); return; } const [x, y] = pointer(e); let best = null, d = 62; for (const s of places()) { const p = toScreen(v.set(s.at ? s.at[0] : s.x, s.at ? 1.2 : 1, s.at ? s.at[1] : s.z)), q = Math.hypot(p[0] - x, p[1] - y); if (p[2] && q < d) { d = q; best = s; } }
    if (best) goal = { x: best.at ? best.at[0] : best.x, z: best.at ? best.at[1] : best.z, s: best }; else if (aim(e).ray.intersectPlane(floor, hit)) goal = { x: hit.x, z: hit.z }; if (goal) goal.way = route(goal.x, goal.z, goal.s); stuck = 0;
  };
  return {
    free: true, get peek() { const s = near(); return { x: r.position.x, z: r.position.z, near: s && (s.id ?? s.i), looking: at ? at.i : -1, done: !!at?.done, ria: G.date.table, asked, wrong, clue, goal: !!goal, seen: F.seats.map(s => s.seen), blocked: C.blocked }; },
    update(dt) {
      t += dt; talk -= dt; block -= dt; if (isHeld('KeyQ')) view.yaw -= dt * 2; if (isHeld('KeyE')) view.yaw += dt * 2; const free = !at && !over && talk <= 0;
      if (serve(F.waiter, dt, r.position) && block <= 0) { block = 5; ctx.float('Excuse me, sir!', 'warn'); buzz('step'); }
      if (free) {
        let [ax, ay] = axis(), dx = 0, dz = 0; const c = Math.cos(view.yaw), s = Math.sin(view.yaw);
        if (ax || ay) { goal = null; const l = Math.max(1, Math.hypot(ax, ay)); dx = (ax * c - ay * s) / l; dz = (-ax * s - ay * c) / l; }
        else if (goal) { while (goal.way.length && Math.hypot(goal.way[0][0] - r.position.x, goal.way[0][1] - r.position.z) < .12) goal.way.shift(); const w = goal.way[0]; if (!w || stuck > .5) { const g = goal; goal = null; if (g.s && gap(g.s, r.position.x, r.position.z) < 1) use(g.s); } else { dx = w[0] - r.position.x; dz = w[1] - r.position.z; const l = Math.hypot(dx, dz); dx /= l; dz /= l; } }
        if (dx || dz) {
          const sp = 4.3 * dt, ox = r.position.x, oz = r.position.z; if (!C.blocked(ox + dx * sp, oz)) r.position.x += dx * sp; if (!C.blocked(r.position.x, oz + dz * sp)) r.position.z += dz * sp;
          const m = Math.hypot(r.position.x - ox, r.position.z - oz);
          stuck = m < sp * .35 ? stuck + dt : Math.max(0, stuck - dt); face = Math.atan2(dx, dz); lalit.play('walk', 1.5); if ((step += m) > .95) { step = 0; sfx('step'); buzz('step'); }
        } else lalit.play('idle');
      }
      r.rotation.y = turnTo(r.rotation.y, face, Math.min(1, dt * 12));
      for (const f of F.seats) if (f.card) { const me = f === at && k > .55; f.down += ((me || f.seen ? 1 : 0) - f.down) * Math.min(1, dt * 7); f.card.position.set(0, 1.4 - f.down * .5, .43 + f.down * .08); f.card.rotation.x = -.1 - f.down * 1.25; f.p.root.rotation.y = turnTo(f.p.root.rotation.y, f === at ? f.to : f.turn, Math.min(1, dt * 6)); }
      flags.forEach((f, i) => { const s = F.seats[i], hot = clue && C.tables[i].zone === clue; f.g.rotation.y = view.yaw; f.g.position.y = 2 + (s.seen ? -.15 : Math.sin(t * 3 + i) * .07); f.g.scale.setScalar(at ? .001 : s.seen ? 1 : clue ? (hot ? 1.3 + Math.sin(t * 6) * .12 : .6) : 1); });
      cam[0] += (r.position.x - cam[0]) * Math.min(1, dt * 5); cam[1] += (Math.min(r.position.z, tall ? 1.8 : 3.2) - cam[1]) * Math.min(1, dt * 5); followSun(0, 0); lookO(cam[0], tall ? 6.9 : 5, cam[1] + (tall ? 6.4 : 5.7), cam[0], .9, cam[1] - .2);
      if (at) {                                                                // to her table and, after her answer, back to him
        k += dt; const q = ease(Math.min(1, k / .55)); v.copy(from).lerp(eye, q); hit.copy(fromAt).lerp(aimAt, q); look(v.x, v.y + Math.sin(t * 2) * .006, v.z, hit.x, hit.y, hit.z); if (k > .4) r.visible = false; if (k > .95 && !at.done) reveal(at); if (at.done && !over && (back -= dt) <= 0) leave();
      }
      C.see(); camera.updateMatrixWorld(true); const s = free ? near() : null; L.firstChild.style.visibility = at || talk > 0 ? 'hidden' : ''; mark.visible = !!goal; if (goal) mark.position.set(goal.x, .04, goal.z); tag.hidden = !s;
      if (s) { const p = toScreen(v.set(s.at ? s.at[0] : s.x, s.h || 1.45, s.at ? s.at[1] : s.z)), h = useKey() + tr(s.thing ? s.n : 'Is that Ria?'); if (tag.dataset.h !== h) tag.innerHTML = tag.dataset.h = h; const half = tag.offsetWidth / 2 + 6; tag.style.left = Math.max(half, Math.min(L.clientWidth - half, p[0])) + 'px'; tag.style.top = Math.max(150, p[1]) + 'px'; }
    }, destroy() { off(); L.onpointerup = null; shiftable(false); caption(''); r.visible = true; },
  };
}
