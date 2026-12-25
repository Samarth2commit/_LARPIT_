// The evening, task 1: getting ready. Three parts in one: find the navy shirt, iron it, then perfume.
import * as THREE from 'three';
import { box, ball, cyl, ext, ring, glow, group, live, bake, still, newWorld, look, camera, aim, pointer, toScreen, puff, shake } from '../stage.js';
import { bedroom, shirt } from '../bedroom.js';
import { lalit } from '../people.js';
import { onPress, showPad, held, axis } from '../input.js';
import { SPOTS } from './room.js';
import { sfx, speak } from '../audio.js';
import { buzz } from '../haptics.js';
import { later, award } from '../state.js';
import { tr, setText } from '../lang.js';
const NAVY = 0x1b3358, left = c => /ArrowLeft|KeyA/.test(c), right = c => /ArrowRight|KeyD/.test(c), hint = t => setText(document.getElementById('hint'), t);

// 1. Not in the wardrobe of course. Look through six places, he runs there himself.
function find(ctx, next) {
  const P = bedroom(true), r = lalit.root, L = ctx.layer, tall = camera.aspect < 1, v = new THREE.Vector3(); lalit.wear('kit'); lalit.face('cross'); r.position.set(3.2, 0, .9);
  const spots = SPOTS.filter(s => !/Pizza|Roommate/.test(s.n)).map(s => ({ ...s, k: 0 })).sort((a, b) => a.x - b.x), prize = Math.floor(Math.random() * spots.length);
  L.innerHTML = '<div class="tag"></div>'; const tag = L.firstChild; let at = 3, path = [], want = false, busy = 0, t = 0, wrong = 0, cam = 1, done = false, on = null;
  showPad([['←', 'ArrowLeft'], ['Search', 'Space'], ['→', 'ArrowRight']]); ctx.float('Not in the wardrobe!', 'warn');
  const go = i => { at = i; const s = spots[i], p = r.position; path = [[p.x, .9], [s.x, .9], [s.x, s.z]]; if (Math.abs(p.x - s.x) < .05 && Math.abs(p.z - s.z) < .05) path = []; sfx('pop'); }; go(at);
  const step = d => { if (busy > 0 || done) return; want = false; let i = at; do i = (i + d + spots.length) % spots.length; while (spots[i].seen); go(i); };
  const off = onPress(c => { if (left(c)) step(-1); if (right(c)) step(1); if (c === 'Space' && busy <= 0 && !done && !spots[at].seen) want = true; });
  L.onpointerup = e => { if (busy > 0 || done) return; const [x, y] = pointer(e); let best = -1, d = 80; spots.forEach((s, i) => { if (s.seen) return; const p = toScreen(v.set(s.fx, s.y, s.fz)), q = Math.hypot(p[0] - x, p[1] - y); if (q < d) { d = q; best = i; } }); if (best >= 0) { if (best !== at) go(best); want = true; } };
  const reveal = s => {
    s.seen = true;
    if (spots.indexOf(s) === prize) { done = true; const g = shirt(NAVY, '', lalit.rig.J.hr); g.rotation.x = Math.PI; lalit.play('show'); lalit.face('happy'); sfx('pick'); buzz('equip'); speak('Mil gayi! Par itni crumpled?'); puff(r.position.x, 2, r.position.z, { c: 0xffd257, n: 14, size: .07, up: 2, speed: 2 }); award('outfit', Math.max(4, 10 - wrong * 2)); later(1300, () => { g.removeFromParent(); next(); }); }
    else { wrong++; lalit.play('idle'); lalit.face('sad'); sfx('bad'); ctx.float('Not here', 'warn'); puff(s.fx, 1, s.fz, { n: 7, size: .1 }); }
  };
  return {
    update(dt) {
      t += dt; const s = spots[at];
      if (busy > 0) { busy -= dt; if (busy <= 0) { on = null; reveal(s); } }
      else if (path.length && !done) { const [x, z] = path[0], dx = x - r.position.x, dz = z - r.position.z, d = Math.hypot(dx, dz), m = 7.5 * dt; if (d <= m) { r.position.set(x, 0, z); path.shift(); } else { r.position.x += dx / d * m; r.position.z += dz / d * m; r.rotation.y = Math.atan2(dx, dz); lalit.play('run'); } }
      else if (!done && !s.seen) { r.rotation.y = Math.atan2(s.fx - r.position.x, s.fz - r.position.z); if (want) { want = false; busy = .65; on = s; lalit.play('search'); sfx('drag'); } else lalit.play('idle'); }
      spots.forEach((q, i) => { q.k += ((q === on ? 1 : 0) - q.k) * Math.min(1, dt * 9); const peek = i === prize && !q.seen && t % 2.4 < .5 ? Math.sin((t % 2.4) / .5 * Math.PI) * .13 : 0; q.open(P, Math.max(q.k, peek), t); });          // the right place twitches now and then
      cam += (r.position.x * (tall ? .95 : .55) - cam) * Math.min(1, dt * 4); look(cam, tall ? 7.4 : 5.5, tall ? 8 : 7.5, cam, .75, -.4); camera.updateMatrixWorld(true);
      const p = toScreen(v.set(s.fx, s.y + .55, s.fz)); tag.hidden = done; tag.style.left = p[0] + 'px'; tag.style.top = Math.max(150, p[1]) + 'px'; const h = s.seen ? tr('Not here') : `<kbd>Space</kbd>${tr('Search')}: ${tr(s.n)}`; if (tag.dataset.h !== h) tag.innerHTML = tag.dataset.h = h;
    }, destroy() { off(); L.onpointerup = null; },
  };
}

// 2. Move the iron over every crease. Stand still and it burns.
function iron(ctx, next) {
  newWorld({ top: '#26345e', low: '#4a5a8e', fog: false }); lalit.root.visible = false; const L = ctx.layer, tall = camera.aspect < 1;
  still(() => { box(16, .1, 10, 0x8a5a34, 0, -1.2, 0); box(16, 8, .2, 0x4f9a94, 0, 2, -4.5); box(4.3, .16, 2.9, 0xdfeceb, 0, -.1, 0); box(4.1, .06, 2.7, 0x7fb3c9, 0, 0, 0); for (let i = -4; i < 5; i++) box(.05, .07, 2.7, 0xa9d0de, i * .45, .001, 0); for (const s of [-1, 1]) box(.14, 1.7, .14, 0x8d979e, s * .8, -.75, 0).rotation.z = s * .7; });
  const cloth = shirt(NAVY, ''); cloth.scale.setScalar(3.5); cloth.rotation.x = -Math.PI / 2; cloth.position.set(0, .16, -1.33); cloth.scale.z = 1.4;
  const folds = []; for (let i = 0; i < 4; i++) for (let k = 0; k < 3; k++) { const g = live(group()); g.position.set(-.57 + i * .38, .24, -.72 + k * .66); g.rotation.y = (i * 7 + k * 5) % 6; for (let n = 0; n < 3; n++) box(.26 - n * .04, .04, .035, n % 2 ? 0x6f8fc4 : 0x4f6fa6, (n % 2) * .05, 0, -.08 + n * .08, g).rotation.y = n % 2 ? .35 : -.35; folds.push({ g: bake(g), hp: 1 }); }
  const tool = live(group()); ext([[-.36, 0], [-.36, .2], [-.1, .3], [.2, .2], [.46, 0]], .44, 0xd8402f, 0, .06, 0, tool, .06, x => 1 - .75 * Math.max(0, (x + .05) / .5) ** 1.4); box(.8, .05, .4, 0xc9d3d8, .02, .03, 0, tool); box(.5, .09, .12, 0x20262e, -.05, .5, 0, tool); for (const x of [-.26, .16]) box(.08, .22, .1, 0x20262e, x, .39, 0, tool); bake(tool); tool.position.set(1.55, .2, .9); tool.rotation.y = 2.6;
  L.innerHTML = '<div class="gauge"><span></span><div class="meter"><i></i></div></div>'; const [text, meter] = L.firstChild.children, bar = meter.firstChild, plane = new THREE.Plane(new THREE.Vector3(0, 1, 0), -.2), hit = new THREE.Vector3();
  showPad([['←', 'ArrowLeft'], ['↑', 'ArrowUp'], ['↓', 'ArrowDown'], ['→', 'ArrowRight']], true); hint('Arrows or drag: iron every crease, never stand still'); let drag = false, to = null, heat = 0, burns = 0, over = false, t = 0, hiss = 0;
  const aimAt = e => { if (aim(e).ray.intersectPlane(plane, hit)) to = [hit.x, hit.z]; }; L.onpointerdown = e => { drag = true; aimAt(e); }; L.onpointermove = e => drag && aimAt(e); L.onpointerup = L.onpointercancel = () => { drag = false; to = null; };
  look(0, tall ? 5.4 : 3.7, tall ? 3.9 : 2.7, 0, 0, tall ? .1 : .15);
  return {
    free: true,
    update(dt) {
      t += dt; const p = tool.position, ox = p.x, oz = p.z; let [ax, ay] = axis();
      if (!over) { if (to) { const dx = to[0] - p.x, dz = to[1] - p.z, d = Math.hypot(dx, dz), m = Math.min(d, 6 * dt); if (d > .02) { p.x += dx / d * m; p.z += dz / d * m; } } else if (ax || ay) { const l = Math.max(1, Math.hypot(ax, ay)); p.x += ax / l * 2.7 * dt; p.z -= ay / l * 2.7 * dt; } p.x = Math.max(-1.8, Math.min(1.8, p.x)); p.z = Math.max(-1.2, Math.min(1.25, p.z)); }
      const m = Math.hypot(p.x - ox, p.z - oz), speed = m / Math.max(dt, .001), cloth = Math.abs(p.x) < 1 && p.z > -1.15 && p.z < 1.1; if (m > .002) { let d = Math.atan2(-(p.z - oz), p.x - ox) - tool.rotation.y; d = Math.atan2(Math.sin(d), Math.cos(d)); tool.rotation.y += d * Math.min(1, dt * 9); }
      if (cloth && speed > .3 && !over) { heat = Math.max(0, heat - dt * 3); for (const f of folds) if (f.hp > 0 && Math.hypot(f.g.position.x - p.x, f.g.position.z - p.z) < .36) { f.hp -= dt * 5; f.g.scale.set(1, Math.max(.05, f.hp), 1); if (f.hp <= 0) { f.g.visible = false; sfx('pick'); buzz('pick'); } } if ((hiss -= dt) < 0) { hiss = .16; sfx('brush'); puff(p.x, .5, p.z, { c: 0xffffff, n: 2, size: .07, up: 1.4, speed: .5 }); } }
      else if (cloth && !over) { heat += dt; if (heat > .55 && Math.floor(t * 12) % 2) puff(p.x, .4, p.z, { c: 0x5d6670, n: 1, size: .1, up: 1.8, speed: .3 }); if (heat > 1.25) { heat = 0; burns++; ctx.float('It burns! Keep moving', 'bad'); sfx('bad'); buzz('hit'); shake(.15); box(.3, .02, .2, 0x3a2418, p.x, .235, p.z).rotation.y = tool.rotation.y; } } else heat = 0;
      const n = folds.filter(f => f.hp > 0).length; text.textContent = heat > .55 ? tr('Move!') : `${tr('Creases')}: ${n}`; bar.style.width = (1 - n / folds.length) * 100 + '%'; bar.style.background = heat > .55 ? '#ff5a47' : '';
      if (!n && !over) { over = true; award('iron', Math.max(3, 15 - burns * 4)); sfx('good'); later(1000, next); }
    }, destroy() { L.onpointerdown = L.onpointermove = L.onpointerup = L.onpointercancel = null; },
  };
}

// 3. Perfume: hold, and let go in the green.
function perfume(ctx, next) {
  bedroom(true); const L = ctx.layer, r = lalit.root, tall = camera.aspect < 1; lalit.wear('date'); r.position.set(.2, 0, .6); lalit.play('mirror'); lalit.face('happy');
  const flask = live(group(lalit.rig.J.hr)); box(.12, .16, .07, 0x8fe0ff, 0, -.08, .04, flask); cyl(.03, .03, .05, 0xf2c230, 0, .03, .04, flask, 10); bake(flask);
  L.innerHTML = '<div class="gauge"><span></span><div class="meter"><u></u><em></em></div></div>'; const [text, meter] = L.firstChild.children, needle = meter.lastChild; text.textContent = tr('Perfume'); hint('Hold Space, let go in the green'); showPad([['Hold to spray', 'Space']]);
  let k = 0, down = false, armed = false, over = false, t = 0, spray = 0; L.onpointerdown = () => (down = true); L.onpointerup = L.onpointercancel = () => (down = false); const hand = new THREE.Vector3();
  const stop = () => { over = true; const ok = k >= .62 && k <= .82; award('perfume', ok ? 10 : k > .82 ? 3 : 5); ctx.float(ok ? 'Smells perfect' : k > .82 ? 'Too much! Achoo!' : 'Can anyone smell that?', ok ? 'good' : 'warn'); sfx(ok ? 'good' : 'bad'); lalit.rig.reach = null; flask.visible = false; lalit.play(ok ? 'cheer' : 'idle'); lalit.face(ok ? 'happy' : 'shock'); speak('Ready! Kya lag raha hoon!'); later(1500, next); };
  return {
    update(dt) {
      t += dt; const p = held.has('Space') || down; if (!p) armed = true;
      if (!over && p && armed) { k = Math.min(1, k + dt * .7); if ((spray -= dt) < 0) { spray = .09; sfx('brush'); puff(.05, 1.25, .95, { c: 0xcdf2ff, n: 4, size: .035, speed: .7, up: .5, life: .6 }); } if (k >= 1) stop(); } else if (!over && k > .04) stop();
      if (!over) { hand.set(-.16, 1.2, 1.0); lalit.rig.reach = hand; } needle.style.left = k * 97 + '%'; look(.2 + Math.sin(t * .6) * .05, 1.5, tall ? 3.4 : 2.9, .2, 1.2, .6);
    }, destroy() { lalit.rig.reach = null; flask.removeFromParent(); L.onpointerdown = L.onpointerup = L.onpointercancel = null; },
  };
}

export default function (ctx) {
  const parts = [find, iron, perfume]; let i = -1, part = null, dead = false;
  const next = () => { if (dead) return; part?.destroy(); part = null; if (++i === parts.length) return ctx.done(); part = parts[i](ctx, next); }; next();
  return { get free() { return !!part?.free; }, get peek() { return i; }, update(dt) { part?.update(dt); }, destroy() { dead = true; part?.destroy(); part = null; } };
}
