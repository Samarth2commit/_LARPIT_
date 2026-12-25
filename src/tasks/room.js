// Task 2. Lalit runs around his real room, searches real places, and picks his jersey from the wardrobe.
import * as THREE from 'three';
import { look, lookO, camera, shiftable, view, aim, toScreen, puff, group, live, box, bake, glow, ball, ring, ext, cyl, sign } from '../stage.js';
import { bedroom, WALLS, SHIRTS } from '../bedroom.js';
import { bat } from '../props.js';
import { lalit } from '../people.js';
import { onPress, showPad, axis, isHeld } from '../input.js';
import { sfx, speak, dur } from '../audio.js';
import { buzz, rumble } from '../haptics.js';
import { later } from '../state.js';
import { tr, setText } from '../lang.js';
import { useKey } from '../glyphs.js';
import { nearest, gap, towards } from '../reach.js';
// box = the space it takes on the floor: he can use it from every side. x, z = where a click sends him. fx, fz = what he looks at. open = how the place moves, k goes from 0 to 1
export const SPOTS = [
  { n: 'Bed', box: WALLS[0], x: -3.5, z: -2.05, fx: -3.6, fz: -3.4, y: .9, open: (P, k) => { P.blanket.position.y = .72 + k * .75; P.blanket.rotation.x = -k * .7; P.pillow.rotation.z = k * .6; } },
  { n: 'Desk drawer', box: WALLS[2], x: .85, z: -2.75, fx: .85, fz: -3.6, y: .8, open: (P, k) => (P.drawer.position.z = -3.62 + k * .42) },
  { n: 'Laundry', box: WALLS[5], x: -4.3, z: -.75, fx: -5.27, fz: -.75, y: .95, open: (P, k, t) => { P.clothes.position.y = .8 + k * (.35 + Math.abs(Math.sin(t * 9)) * .25); P.clothes.rotation.y = k * t * 4; } },
  { n: 'Shoe rack', box: WALLS[6], x: -4.45, z: 3.5, fx: -5.35, fz: 3.5, y: 1, open: (P, k, t) => (P.rack.rotation.z = Math.sin(t * 24) * .05 * k) },
  { n: 'Kit bag', box: WALLS[7], x: 2.38, z: 2.3, fx: 2.38, fz: 3.1, y: .7, open: (P, k) => (P.lid.rotation.x = -k * 1.9) },
  { n: 'Pizza box', box: WALLS[8], x: -1.78, z: 2.3, fx: -1.78, fz: 3.1, y: .5, say: 'Pizza? Kab ka hai yeh?', open: (P, k) => (P.pizza.rotation.x = -k * 1.5) },
  { n: 'Beanbag', box: WALLS[9], x: 1.75, z: -.6, fx: 2.7, fz: -.78, y: .7, open: (P, k) => { P.beanbag.rotation.z = -k * .8; P.beanbag.position.y = k * .22; } },
  { n: 'Roommate', box: WALLS[4], x: 3.7, z: 1.3, fx: 5.1, fz: 1, y: 1, say: 'Sone de yaar…', open: (P, k, t) => { P.mate.position.y = .72 + k * .16 + Math.sin(t * 20) * .03 * k; P.head.position.y = Math.sin(t * 14) * .03 * k; } },
];
const ITEMS = [
  ['🏏', 'Bat mil gaya!', () => bat(null)],
  ['👟', 'Shoes! Itne gande?', () => { const g = live(group(null)); for (const z of [-.13, .13]) { ext([[-.22, .03], [-.22, .2], [-.06, .2], [.06, .11], [.22, .09], [.24, .03]], .17, 0xffffff, 0, 0, z, g, .025); box(.5, .04, .19, 0xd8402f, 0, .02, z, g); for (const x of [-.1, .08]) ball(.05, 0x5b3a1e, x, .12, z + .08, g); } return bake(g); }],
  ['🔑', 'Keys! Finally.', () => { const g = live(group(null)); ring(.12, .03, 0xf2c230, -.12, .05, 0, g); for (const r of [-.35, .15]) { const k = group(g); k.rotation.z = r; box(.3, .06, .04, 0xf7d558, .16, .05, 0, k); box(.05, .12, .04, 0xf7d558, .27, .01, 0, k); } return bake(g); }],
];
const mix = a => a.map(v => [Math.random(), v]).sort((p, q) => p[0] - q[0]).map(v => v[1]), RIGHT = 4;
export default function (ctx) {
  const P = bedroom(), r = lalit.root, tall = camera.aspect < 1; lalit.wear('pyjama'); r.position.set(-4.9, 0, 1.1); let face = Math.PI / 2, step = 0, t = 0, busy = 0, goal = null, cam = [-2, 1], stuck = 0, mode = 'room', open = 0, pick = 0, showT = 0, shown = null, wardrobeDone = false, transitioning = false;
  const collected = new Set();
  shiftable(true, false, .8); speak('Bat kahan hai? Shoes? Keys?!'); lalit.talk(1.6);
  const spots = SPOTS.map(s => ({ ...s, k: 0, item: -1, seen: false })); mix(spots.filter(s => s.n !== 'Pizza box')).slice(0, 3).forEach((s, i) => (s.item = i));
  const closet = { n: 'Wardrobe', box: WALLS[3], x: 3.6, z: -2.95, fx: 3.6, fz: -4, y: 1.7, closet: true };
  const L = ctx.layer; L.innerHTML = `<div class="found">${ITEMS.map(i => `<span>${i[0]}</span>`).join('')}<span>👕</span></div><div class="tag" hidden></div>`; const found = L.firstChild, tag = L.lastChild, v = new THREE.Vector3();
  const mark = live(group()); ring(.34, .035, glow(0xffd257), 0, .05, 0, mark).rotation.x = Math.PI / 2; const pads = () => showPad(mode === 'room' ? [['←', 'ArrowLeft'], ['↑', 'ArrowUp'], ['↓', 'ArrowDown'], ['→', 'ArrowRight'], ['Search', 'Space']] : [['←', 'ArrowLeft'], ['Take it', 'Space'], ['→', 'ArrowRight']], true); pads();
  const near = () => nearest([...spots, closet].filter(s => !s.seen && !(s.closet && wardrobeDone)), r.position.x, r.position.z, face);
  const got = i => { if (collected.has(i)) return; collected.add(i); buzz(i === 3 ? 'equip' : 'pick'); found.children[i].className = 'on'; if (collected.size === 4 && !transitioning) { transitioning = true; lalit.play('cheer'); later(900, ctx.done); busy = 9; } };
  const search = s => {
    goal = null; if (s.closet) { mode = 'closet'; pads(); r.visible = false; sfx('door'); setText(document.getElementById('hint'), '← → to look through · Space to take'); later(250, () => speak('Blue jersey. Number 5. Kahan hai?')); return; }
    busy = 1; s.on = true; face = towards(s, r.position.x, r.position.z); lalit.play('search'); sfx('drag'); s.did = false;
  };
  const reveal = s => {
    s.did = s.seen = true;
    if (s.item >= 0) { const [, line, make] = ITEMS[s.item]; shown = make(); lalit.rig.J.hr.add(shown); if (!s.item) shown.rotation.x = Math.PI; showT = 1.15; lalit.play('show'); lalit.face('happy'); face = view.yaw; sfx('pick'); speak(line); lalit.talk(dur(line)); puff(r.position.x, 2, r.position.z, { c: 0xffd257, n: 12, size: .07, up: 2, speed: 2 }); busy = 1.15; got(s.item); }
    else { const line = s.say || 'Yahan kuch nahi hai.'; speak(line); if (s.n !== 'Roommate') lalit.talk(dur(line)); lalit.play('idle'); lalit.face('sad'); sfx('bad'); busy = .35; puff(s.fx, 1, s.fz, { n: 7, size: .1 }); if (s.n === 'Roommate') ctx.float('Shhh! He is asleep', 'warn'); }
  };
  const take = () => {
    if (open < 1 || busy > 0) return; const s = P.shirts[pick];
    if (pick === RIGHT) { wardrobeDone = true; busy = 1.3; sfx('pick'); speak('Number 5! Mil gayi!'); s.visible = false; mode = 'room'; r.visible = true; r.position.set(3.6, 0, -2.6); face = 0; lalit.wear('kit'); lalit.play('cheer'); lalit.face('happy'); lalit.talk(1.2); puff(3.6, 1.2, -2.6, { c: 0x5b9bea, n: 20, size: .15, speed: 2.4 }); setText(document.getElementById('hint'), 'Move: arrows or click · Search: Space'); pads(); got(3); }
    else { s.thrown = .01; busy = .5; sfx('whoosh'); speak('Yeh nahi.'); }
  };
  const flip = d => { let p = pick; do { p += d; } while (P.shirts[p] && P.shirts[p].thrown); if (P.shirts[p]) { pick = p; sfx('hanger'); } };
  const off = onPress(c => {
    if (ctx.blocked) return; const go = /Space|KeyF|Enter/.test(c);
    if (mode === 'closet') { if (/ArrowLeft|KeyA/.test(c)) flip(-1); if (/ArrowRight|KeyD/.test(c)) flip(1); if (go) take(); return; }
    if (go && busy <= 0) { const s = near(); if (s) search(s); }
  });
  const floor = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0), at = new THREE.Vector3();
  L.onpointerup = e => {                                                      // a click walks there. A drag turns the camera and does not count
    if (ctx.blocked || view.moved > 9) return; const ray = aim(e);
    if (mode === 'closet') { const h = ray.intersectObjects(P.shirts.filter(s => !s.thrown), true)[0]; if (!h) return; let o = h.object; while (o.parent && !P.shirts.includes(o)) o = o.parent; const i = P.shirts.indexOf(o); if (i === pick) take(); else if (i >= 0) { pick = i; sfx('hanger'); } return; }
    let best = null, d = 70; for (const s of [...spots, closet]) { if (s.seen || (s.closet && wardrobeDone)) continue; const p = toScreen(v.set(s.fx, s.y, s.fz)), b = L.getBoundingClientRect(), q = Math.hypot(p[0] - e.clientX + b.left, p[1] - e.clientY + b.top); if (q < d) { d = q; best = s; } }
    if (best) goal = { x: best.x, z: best.z, s: best }; else if (ray.ray.intersectPlane(floor, at)) goal = { x: at.x, z: at.z }; stuck = 0;
  };
  const blocked = (x, z) => x < -5.6 || x > 5.7 || z < -4.2 || z > 4.2 || WALLS.some(w => x > w[0] - .24 && x < w[1] + .24 && z > w[2] - .24 && z < w[3] + .24);
  return {
    get free() { return mode === 'room'; },
    update(dt) {
      t += dt; busy -= dt; if (isHeld('KeyQ')) view.yaw = Math.max(-.8, view.yaw - dt * 1.6); if (isHeld('KeyE')) view.yaw = Math.min(.8, view.yaw + dt * 1.6);
      if (showT > 0 && (showT -= dt) <= 0) { shown.removeFromParent(); shown = null; lalit.play('idle'); }
      const cur = spots.find(s => s.on); if (cur && busy > .35) rumble(.45); if (cur && !cur.did && busy < .35) reveal(cur); if (cur && busy <= 0) cur.on = false;
      for (const s of spots) { s.k += ((s.on ? 1 : 0) - s.k) * Math.min(1, dt * 9); const hint = s.item >= 0 && !s.seen && t % 2.6 < .55 ? Math.sin((t % 2.6) / .55 * Math.PI) * .13 : 0; s.open(P, Math.max(s.k, hint), t); }      // a place that hides something twitches now and then
      P.mate.scale.y = 1 + Math.sin(t * 1.8) * .05;
      if (mode === 'room' && busy <= 0) {
        let [ax, ay] = ctx.blocked ? [0, 0] : axis(), dx = 0, dz = 0; const c = Math.cos(view.yaw), s = Math.sin(view.yaw);
        if (ax || ay) { goal = null; const l = Math.hypot(ax, ay); dx = (ax * c - ay * s) / l; dz = (-ax * s - ay * c) / l; }
        else if (goal && !ctx.blocked) { dx = goal.x - r.position.x; dz = goal.z - r.position.z; const l = Math.hypot(dx, dz); if (goal.s && gap(goal.s, r.position.x, r.position.z) < .5) { search(goal.s); dx = dz = 0; } else if (l < .14 || stuck > .35) { const g = goal; goal = null; dx = dz = 0; if (g.s && near() === g.s) search(g.s); } else { dx /= l; dz /= l; } }
        if (dx || dz) {
          const sp = 4.7 * dt, ox = r.position.x, oz = r.position.z; if (!blocked(ox + dx * sp, oz)) r.position.x += dx * sp; if (!blocked(r.position.x, oz + dz * sp)) r.position.z += dz * sp;
          const m = Math.hypot(r.position.x - ox, r.position.z - oz); stuck = m < sp * .35 ? stuck + dt : 0; face = Math.atan2(dx, dz); lalit.play('run', .95); if (lalit.rig.mood !== 'cross') lalit.face('cross'); if ((step += m) > 1.2) { step = 0; sfx('step'); puff(r.position.x, .06, r.position.z, { n: 2, size: .07, speed: .5 }); }
        } else if (busy <= 0) lalit.play('idle');
      }
      let d = face - r.rotation.y; d = Math.atan2(Math.sin(d), Math.cos(d)); r.rotation.y += d * Math.min(1, dt * 14);
      // wardrobe: doors, and the shirt he is looking at turns to the front
      const w = mode === 'closet' ? 1 : 0; open = Math.max(0, Math.min(1, open + (w ? dt * 2.2 : -dt * 2.2))); const o = open * open * (3 - 2 * open); P.wl.rotation.y = -o * 2.1; P.wr.rotation.y = o * 2.1;
      P.shirts.forEach((s, i) => {
        if (s.thrown) { s.thrown += dt; const k = Math.min(1, s.thrown * 1.8); s.position.x += dt * (1 - k) * (i % 2 ? 1.4 : -1.4); s.position.z = Math.min(-2.6, s.position.z + dt * (1 - k) * 2); s.position.y = Math.max(.08, 2.49 + k * .3 - s.thrown * s.thrown * 9); s.rotation.x = -Math.min(1.5, s.thrown * 4); if (s.thrown > 1.4) s.visible = false; return; }
        const me = w && i === pick, k = Math.min(1, dt * 12); s.rotation.y += ((me ? 0 : 1.25) - s.rotation.y) * k; s.position.z += ((me ? -3.45 : -4) - s.position.z) * k; s.position.x += (2.62 + i * .245 + (w && !me ? (i < pick ? -.09 : .09) : 0) - s.position.x) * k; s.rotation.z = Math.sin(t * 5 + i) * .015;
      });
      cam[0] += (r.position.x * (tall ? .95 : .6) - cam[0]) * Math.min(1, dt * 4); cam[1] += (r.position.z * (tall ? .7 : .45) - cam[1]) * Math.min(1, dt * 4);
      const e = o, q = v.set(cam[0], tall ? 7.4 : 5.5, cam[1] + (tall ? 7.6 : 7.1)); lookO(q.x, q.y, q.z, cam[0], .75, cam[1] - .5);
      if (e > 0) { const p = camera.position.clone(), dir = new THREE.Vector3(cam[0], .75, cam[1] - .5); p.lerp(new THREE.Vector3(3.6, 2.15, tall ? .6 : -.55), e); dir.lerp(new THREE.Vector3(3.6, 1.95, -4), e); look(p.x, p.y, p.z, dir.x, dir.y, dir.z); }
      camera.updateMatrixWorld(true); const s = mode === 'room' && busy <= 0 ? near() : null; mark.visible = !!goal; if (goal) mark.position.set(goal.x, .04, goal.z);
      tag.hidden = !s && !(mode === 'closet' && open === 1); if (s) { const p = toScreen(v.set(s.fx, s.y + .55, s.fz)); tag.style.left = p[0] + 'px'; tag.style.top = Math.max(150, p[1]) + 'px'; const h = `${useKey()}${tr(s.closet ? 'Open' : 'Search')}: ${tr(s.n)}`; if (tag.dataset.h !== h) tag.innerHTML = tag.dataset.h = h; }
      else if (!tag.hidden) { tag.style.left = '50%'; tag.style.top = '96px'; const h = tr('Find: blue jersey, number 5'); tag.style.top = '165px'; if (tag.dataset.h !== h) tag.innerHTML = tag.dataset.h = h; }
    },
    destroy() { off(); L.onpointerup = null; shiftable(false); shown?.removeFromParent(); r.visible = true; lalit.wear('kit'); },
  };
}
