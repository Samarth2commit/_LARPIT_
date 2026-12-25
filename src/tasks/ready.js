// The evening, task 1: getting ready. He runs around his own room, as in the morning. Face, hair, shirt and iron in any sensible order, perfume last.
import * as THREE from 'three';
import { box, ball, cyl, ext, ring, glow, group, live, bake, still, newWorld, look, lookO, shiftable, view, camera, aim, pointer, toScreen, puff, shake } from '../stage.js';
import { bedroom, shirt, WALLS, DOOR } from '../bedroom.js';
import { bathroom } from '../props.js';
import { lalit, mess } from '../people.js';
import { onPress, showPad, held, axis, isHeld } from '../input.js';
import { SPOTS } from './room.js';
import { sfx, speak, dur } from '../audio.js';
import { buzz, rumble } from '../haptics.js';
import { later, award } from '../state.js';
import { tr, setText } from '../lang.js';
import { useKey } from '../glyphs.js';
import { nearest, gap, towards } from '../reach.js';
const NAVY = 0x1b3358, hint = t => setText(document.getElementById('hint'), t), HOME = 'Move: arrows or click · Space: use what is near';
const JOBS = [['face', '🧼'], ['hair', '💇'], ['shirt', '👔'], ['iron', '🔥'], ['perfume', '✨']];
// Where the jobs are. need = what must be done before. box = the space on the floor, usable from every side. x, z = where a click sends him, fx, fz = the thing itself
const BOARD = [-.65, 1.05, 3.05, 3.65];
const STATIONS = [
  { job: 'face', box: [-6, -5.7, .5, 1.7], n: 'Wash your face', x: -5.15, z: DOOR.z, fx: -5.85, fz: DOOR.z, y: 1.7, need: [] },
  { job: 'hair', box: [-6, -5.7, 1.95, 2.65], n: 'Comb your hair', x: -5.1, z: 2.3, fx: -5.85, fz: 2.3, y: 1.75, need: [] },
  { job: 'iron', box: BOARD, n: 'Iron the shirt', x: .2, z: 2.55, fx: .2, fz: 3.35, y: 1.15, need: ['shirt'], no: 'Find the navy shirt first' },
  { job: 'perfume', box: WALLS[1], n: 'Perfume', x: -1.7, z: -3.05, fx: -1.95, fz: -4, y: 1.35, need: ['face', 'hair', 'iron'], no: 'Perfume comes last' },
];
const blocked = (x, z) => x < -5.6 || x > 5.7 || z < -4.2 || z > 4.2 || [...WALLS, BOARD].some(w => x > w[0] - .24 && x < w[1] + .24 && z > w[2] - .24 && z < w[3] + .24);

// The room. st = what is done, where he stands and where the shirt is. It is built again after every close-up.
function room(ctx, st, start) {
  const P = bedroom(true), r = lalit.root, L = ctx.layer, tall = camera.aspect < 1, v = new THREE.Vector3(), D = st.done; lalit.wear(D.has('iron') ? 'date' : 'home'); lalit.face(D.size > 2 ? 'happy' : 'cross'); r.position.set(st.x, 0, st.z);
  const dirty = mess(lalit.rig, !D.has('hair'), !D.has('face')); let face = st.face, busy = 0, on = null, goal = null, stuck = 0, step = 0, t = 0, over = false, held3 = null, cam = [st.x * .6, st.z * .45];
  // the ironing board, a mirror by the bathroom door, the perfume next to the bed
  still(() => { box(1.6, .07, .5, 0xdfeceb, .2, .86, 3.35); box(1.5, .03, .44, 0x7fb3c9, .2, .905, 3.35); for (const s of [-1, 1]) box(.06, 1.1, .06, 0x8d979e, .2, .42, 3.35 + s * .1).rotation.z = s * .85; box(.06, 1.15, .75, 0x6d4526, -5.88, 1.65, 2.3); box(.07, 1.03, .63, glow(0xbfe3ee), -5.87, 1.65, 2.3); box(.072, .9, .1, glow(0xe8f8fc), -5.868, 1.65, 2.42); box(.12, .16, .07, 0x8fe0ff, -1.78, .72, -3.86); cyl(.03, .03, .06, 0xf2c230, -1.78, .83, -3.86, undefined, 10); });
  if (!D.has('iron')) { const g = live(group()); ext([[-.36, 0], [-.36, .2], [-.1, .3], [.2, .2], [.46, 0]], .44, 0xd8402f, 0, .06, 0, g, .06); box(.5, .09, .12, 0x20262e, -.05, .5, 0, g); for (const x of [-.26, .16]) box(.08, .22, .1, 0x20262e, x, .39, 0, g); bake(g); g.scale.setScalar(.42); g.position.set(.72, .92, 3.35); if (D.has('shirt')) { const c = shirt(NAVY, ''); c.rotation.x = -Math.PI / 2; c.position.set(.05, .97, 3.0); } }
  shiftable(true, false, .8); showPad([['←', 'ArrowLeft'], ['↑', 'ArrowUp'], ['↓', 'ArrowDown'], ['→', 'ArrowRight'], ['Use', 'Space']], true); hint(HOME);
  const spots = SPOTS.map((s, i) => ({ ...s, k: 0, i })), places = [...spots, ...STATIONS], usable = s => (s.job ? !D.has(s.job) : !D.has('shirt') && !st.seen.has(s.i)), ready = s => !s.need || s.need.every(j => D.has(j));
  const arrows = STATIONS.map(s => { const g = live(group()); const c = cyl(.17, .001, .3, glow(0xffd257), 0, 0, 0, g, 4); c.castShadow = false; g.position.set(s.fx + (s.fx < -5 ? .45 : 0), s.y + .5, s.fz); return g; });
  L.innerHTML = `<div class="found">${JOBS.map(([j, i]) => `<span class="${D.has(j) ? 'on' : ''}">${i}</span>`).join('')}</div><div class="tag" hidden></div>`; const found = L.firstChild, tag = L.lastChild, mark = live(group()); ring(.34, .035, glow(0xffd257), 0, .05, 0, mark).rotation.x = Math.PI / 2;
  const near = () => nearest(places.filter(usable), r.position.x, r.position.z, face, s => (ready(s) ? 0 : .5));
  const use = s => {
    goal = null; if (busy > 0 || over) return; const { x, z } = r.position; face = towards(s, x, z);
    if (!s.job) { busy = .75; on = s; lalit.play('search'); sfx('drag'); buzz('step'); return; }
    if (!ready(s)) { ctx.float(s.no, 'warn'); sfx('bad'); return; }
    over = true; r.rotation.y = face; Object.assign(st, { x, z, face: face + Math.PI }); buzz('pick'); sfx(s.job === 'face' ? 'door' : 'pop'); lalit.play('point'); later(300, () => start(s.job));
  };
  const reveal = s => {
    st.seen.add(s.i);
    if (s.i === st.prize) { D.add('shirt'); held3 = shirt(NAVY, '', lalit.rig.J.hr); held3.rotation.x = Math.PI; lalit.play('show'); lalit.face('happy'); face = view.yaw; sfx('pick'); buzz('equip'); speak('Mil gayi! Par itni crumpled?'); lalit.talk(1.2); found.children[2].className = 'on'; puff(r.position.x, 2, r.position.z, { c: 0xffd257, n: 14, size: .07, up: 2, speed: 2 }); award('outfit', Math.max(4, 10 - st.wrong)); busy = 1.2; }
    else { st.wrong++; const line = s.say || 'Yahan kuch nahi hai.'; speak(line); if (s.n !== 'Roommate') lalit.talk(dur(line)); lalit.play('idle'); lalit.face('sad'); sfx('bad'); busy = .3; puff(s.fx, 1, s.fz, { n: 7, size: .1 }); if (s.n === 'Roommate') ctx.float('Shhh! He is asleep', 'warn'); }
  };
  const off = onPress(c => { if (c === 'Space' && busy <= 0) { const s = near(); if (s) use(s); } });
  const floor = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0), at = new THREE.Vector3();
  L.onpointerup = e => {                                                      // a click walks there. A drag turns the camera and does not count
    if (view.moved > 9 || over) return; const [x, y] = pointer(e); let best = null, d = 70; for (const s of places) { if (!usable(s)) continue; const p = toScreen(v.set(s.fx, s.y, s.fz)), q = Math.hypot(p[0] - x, p[1] - y); if (q < d) { d = q; best = s; } }
    if (best) goal = { x: best.x, z: best.z, s: best }; else if (aim(e).ray.intersectPlane(floor, at)) goal = { x: at.x, z: at.z }; stuck = 0;
  };
  return {
    free: true, get peek() { const s = near(); return { x: r.position.x, z: r.position.z, near: s && (s.job || s.n), to: places.filter(s => usable(s) && ready(s) && (s.job || s.i === st.prize)).map(s => [s.job || 'shirt', s.x, s.z]) }; },
    update(dt) {
      t += dt; busy -= dt; if (isHeld('KeyQ')) view.yaw = Math.max(-.8, view.yaw - dt * 1.6); if (isHeld('KeyE')) view.yaw = Math.min(.8, view.yaw + dt * 1.6);
      if (on) rumble(.45); if (on && busy <= 0) { const s = on; on = null; reveal(s); } else if (held3 && busy <= 0) { held3.removeFromParent(); held3 = null; ctx.float('Now iron it', 'good'); lalit.play('idle'); }
      for (const s of spots) { s.k += ((s === on ? 1 : 0) - s.k) * Math.min(1, dt * 9); const peek = s.i === st.prize && !D.has('shirt') && t % 2.4 < .5 ? Math.sin((t % 2.4) / .5 * Math.PI) * .13 : 0; s.open(P, Math.max(s.k, peek), t); }          // the right place twitches now and then
      P.mate.scale.y = 1 + Math.sin(t * 1.8) * .05; arrows.forEach((g, i) => { g.visible = usable(STATIONS[i]) && ready(STATIONS[i]); g.position.y = STATIONS[i].y + .5 + Math.sin(t * 4) * .08; g.rotation.y = t * 2; });
      if (busy <= 0 && !over) {
        let [ax, ay] = axis(), dx = 0, dz = 0; const c = Math.cos(view.yaw), s = Math.sin(view.yaw);
        if (ax || ay) { goal = null; const l = Math.max(1, Math.hypot(ax, ay)); dx = (ax * c - ay * s) / l; dz = (-ax * s - ay * c) / l; }
        else if (goal) { dx = goal.x - r.position.x; dz = goal.z - r.position.z; const l = Math.hypot(dx, dz); if (goal.s && gap(goal.s, r.position.x, r.position.z) < .5) { use(goal.s); dx = dz = 0; } else if (l < .14 || stuck > .35) { const g = goal; goal = null; dx = dz = 0; if (g.s && near() === g.s) use(g.s); } else { dx /= l; dz /= l; } }
        if (dx || dz) {
          const sp = 5 * dt, ox = r.position.x, oz = r.position.z; if (!blocked(ox + dx * sp, oz)) r.position.x += dx * sp; if (!blocked(r.position.x, oz + dz * sp)) r.position.z += dz * sp;
          const m = Math.hypot(r.position.x - ox, r.position.z - oz); stuck = m < sp * .35 ? stuck + dt : 0; face = Math.atan2(dx, dz); lalit.play('run', .95); if ((step += m) > 1.2) { step = 0; sfx('step'); puff(r.position.x, .06, r.position.z, { n: 2, size: .07, speed: .5 }); }
        } else if (busy <= 0 && !over) lalit.play('idle');
      }
      let d = face - r.rotation.y; d = Math.atan2(Math.sin(d), Math.cos(d)); r.rotation.y += d * Math.min(1, dt * 14);
      cam[0] += (r.position.x * (tall ? .95 : .6) - cam[0]) * Math.min(1, dt * 4); cam[1] += (r.position.z * (tall ? .7 : .45) - cam[1]) * Math.min(1, dt * 4); lookO(cam[0], tall ? 7.4 : 5.5, cam[1] + (tall ? 7.6 : 7.1), cam[0], .75, cam[1] - .5); camera.updateMatrixWorld(true);
      const s = busy <= 0 && !over ? near() : null; mark.visible = !!goal; if (goal) mark.position.set(goal.x, .04, goal.z); tag.hidden = !s;
      if (s) { const p = toScreen(v.set(s.fx, s.y + .55, s.fz)), half = tag.offsetWidth / 2 + 6; tag.style.left = Math.max(half, Math.min(L.clientWidth - half, p[0])) + 'px'; tag.style.top = Math.max(150, p[1]) + 'px'; const h = `${useKey()}${s.job ? tr(s.n) : `${tr('Search')}: ${tr(s.n)}`}`; if (tag.dataset.h !== h) tag.innerHTML = tag.dataset.h = h; }
    }, destroy() { off(); L.onpointerup = null; shiftable(false); dirty.remove(); held3?.removeFromParent(); },
  };
}

// A close-up in the bathroom mirror, with both hands. Used for the face and the hair.
function mirror(st) {
  bathroom(); lalit.wear(st.done.has('iron') ? 'date' : 'home'); lalit.root.position.set(0, 0, 0); lalit.play('mirror'); lalit.face('sleep'); const rig = lalit.rig, tall = camera.aspect < 1, m = mess(rig, !st.done.has('hair'), !st.done.has('face'));
  return { rig, head: rig.J.head, m, l: new THREE.Vector3(.3, .9, .35), r: new THREE.Vector3(-.3, .9, .35), a: new THREE.Vector3(), cam(t) { look(Math.sin(t * .6) * .03, tall ? 1.44 : 1.4, tall ? 1.75 : 1.55, 0, tall ? 1.32 : 1.34, 0); },
    hand(side, x, y, z, k) { this.a.set(x, y, z); this.head.updateWorldMatrix(true, false); this.head.localToWorld(this.a); this[side].lerp(this.a, Math.min(1, k)); }, end() { rig.reach = rig.reachL = null; m.remove(); } };
}
// A swipe on the glass counts as an arrow
function swipes(L, f) { let p = null; L.onpointerdown = e => (p = [e.clientX, e.clientY]); L.onpointermove = e => { if (!p) return; const x = e.clientX - p[0], y = e.clientY - p[1]; if (Math.hypot(x, y) < 38) return; p = [e.clientX, e.clientY]; f(Math.abs(x) > Math.abs(y) ? (x < 0 ? 'l' : 'r') : y < 0 ? 'u' : 'd'); }; L.onpointerup = L.onpointercancel = () => (p = null); return () => { L.onpointerdown = L.onpointermove = L.onpointerup = L.onpointercancel = null; }; }
const way = c => ({ ArrowLeft: 'l', KeyA: 'l', ArrowRight: 'r', KeyD: 'r', ArrowUp: 'u', KeyW: 'u' }[c]);

// 1. Face wash: soap with one hand after the other, then scoop water and throw it
function wash(ctx, st, next) {
  const M = mirror(st), L = ctx.layer, foam = []; L.innerHTML = '<div class="gauge"><span></span><div class="meter"><u></u><i></i><em></em></div></div>'; const [text, meter] = L.firstChild.children, [good, bar, needle] = meter.children;
  const water = box(.05, .26, .05, glow(0xbfeaf7), .28, 1.03, .6); water.castShadow = false; water.visible = false; const scoop = ball(.07, glow(0xaee6f7), 0, 0, 0, undefined, 1.3, .6, 1); scoop.castShadow = scoop.visible = false;
  let phase = 'soap', n = 0, last = '', side = 1, hit = 0, k = 0, down = false, armed = false, tries = 0, clean = 0, up = 0, t = 0, pour = 0; needle.hidden = good.hidden = true;
  const SOAPS = 10, pads = () => showPad(phase === 'soap' ? [['←', 'ArrowLeft'], ['→', 'ArrowRight']] : [['Hold: scoop water', 'Space']]); pads(); hint('Soap: left, right, left, right');
  const rub = d => { if (phase !== 'soap' || !/[lr]/.test(d) || d === last) return; last = d; side = d === 'l' ? -1 : 1; hit = 1; n++; sfx('brush'); buzz('step'); for (let i = 0; i < 3; i++) { const a = Math.random() * 6.3, q = .08 + Math.random() * .12, f = ball(.03 + Math.random() * .035, glow(0xffffff), side * .1 + Math.cos(a) * q * .7, .2 + Math.sin(a) * q, .215, M.head, 1, 1, .5); f.castShadow = false; foam.push(f); } M.m.dirt.forEach(d => d.scale.multiplyScalar(.95)); lalit.face(n > 5 ? 'calm' : 'sleep');
    if (n === SOAPS) { phase = 'water'; good.hidden = needle.hidden = false; bar.hidden = true; water.visible = scoop.visible = true; sfx('water'); pads(); hint('Hold Space to scoop, let go in the green'); } };
  const splash = () => {                                                     // let go: both hands throw the water
    if (phase !== 'water' || k < .06 || up > 0) return; const ok = k >= .62 && k <= .82; tries++; up = .55; pour = k; k = 0; if (ok) clean++; sfx('splash'); buzz(ok ? 'pick' : 'step'); lalit.face('shock'); ctx.float(ok ? 'Fresh!' : pour > .82 ? 'Too much! On the floor' : 'Just a few drops', ok ? 'good' : 'warn');
    puff(0, 1.35, .32, { c: 0xbfeaf7, n: ok ? 18 : 8, size: .035, speed: 1.6, up: 1.2, gravity: 6 }); foam.splice(0, Math.ceil(foam.length * (ok ? .5 : .25))).forEach(f => f.removeFromParent()); M.m.dirt.forEach((d, i) => { if (i < clean * 2) d.visible = false; });
    if (clean === 3 || tries === 5) { phase = 'done'; showPad([]); foam.splice(0).forEach(f => f.removeFromParent()); M.m.dirt.forEach(d => (d.visible = false)); water.visible = scoop.visible = false; award('wash', Math.max(1, 5 - (tries - clean))); later(450, () => { lalit.face('happy'); lalit.play('show'); sfx('win'); speak('Aaah. Fresh!'); }); later(1500, next); }
  };
  const off = onPress(c => rub(way(c) || '')), offS = swipes(L, rub), a = L.onpointerdown; L.onpointerdown = e => { a(e); down = true; }; L.onpointerup = L.onpointercancel = () => (down = false);
  return {
    get peek() { return { phase, k, n, clean }; },
    update(dt) {
      t += dt; hit = Math.max(0, hit - dt * 4); up -= dt; const p = phase === 'water' && up <= 0 && (held.has('Space') || down); if (!held.has('Space') && !down) armed = phase === 'water';
      if (p && armed) { k = Math.min(1, k + dt * .85); rumble(.12 + k * .3); if (k >= 1) splash(); } else if (k > 0) splash();
      text.textContent = tr(phase === 'soap' ? 'Soap' : phase === 'water' ? 'Water' : 'Sparkling!') + (phase === 'water' ? ` ${clean}/3` : ''); bar.style.width = n / SOAPS * 100 + '%'; needle.style.left = k * 97 + '%'; water.scale.x = 1 + Math.sin(t * 30) * .15; const w = Math.sin(t * 14) * .025 * hit;
      if (phase === 'soap') { M.hand('r', side < 0 ? -.13 + w : -.24, side < 0 ? .16 + Math.cos(t * 14) * .03 : -.1, side < 0 ? .3 : .34, dt * 16); M.hand('l', side > 0 ? .13 + w : .24, side > 0 ? .16 + Math.cos(t * 14) * .03 : -.1, side > 0 ? .3 : .34, dt * 16); }
      else if (phase === 'water') { const y = up > .15 ? .12 : -.25, z = up > .15 ? .32 : .4; M.hand('r', -.07, y, z, dt * 18); M.hand('l', .07, y, z, dt * 18); scoop.position.set((M.l.x + M.r.x) / 2, M.r.y + .05, M.r.z + .02); scoop.scale.setScalar(Math.max(.01, k * 1.3)); }
      M.rig.reach = phase === 'done' ? null : M.r; M.rig.reachL = phase === 'done' ? null : M.l; lalit.root.rotation.z = side * hit * .02; M.cam(t);
    }, destroy() { off(); offS(); foam.forEach(f => f.removeFromParent()); M.end(); lalit.root.rotation.z = 0; },
  };
}

// 2. Hair: the arrow shows which way, and the comb goes from hand to hand
function comb(ctx, st, next) {
  const M = mirror(st), L = ctx.layer, N = M.m.tufts.length, A = { l: '←', r: '→', u: '↑' }, tool = live(group()); lalit.face('calm'); box(.2, .035, .02, 0xe5892a, 0, .02, 0, tool); for (let i = 0; i < 9; i++) box(.009, .05, .014, 0xe5892a, -.088 + i * .022, -.018, 0, tool); bake(tool);
  const plan = []; while (plan.length < N) { const q = 'lru'[Math.floor(Math.random() * 3)]; if (q !== plan.at(-1) || Math.random() < .25) plan.push(q); }
  L.innerHTML = '<div class="gestures"></div>'; const row = L.firstChild; let i = 0, miss = 0, sweep = 0, dir = 'u', hand = 'r', t = 0, over = false; showPad([['←', 'ArrowLeft'], ['↑', 'ArrowUp'], ['→', 'ArrowRight']]); hint('Follow the arrows with the comb');
  const draw = () => (row.innerHTML = plan.map((q, k) => `<b class="${k < i ? 'on' : k === i ? 'now' : ''}">${A[q]}</b>`).join('')); draw();
  const go = d => {
    if (over || !A[d]) return; dir = d; sweep = 1;
    if (d === plan[i]) { M.m.tufts[i].userData.flat = true; i++; hand = hand === 'r' ? 'l' : 'r'; sfx('brush'); buzz('step'); draw(); if (i > N / 2) lalit.face('happy');
      if (i === N) { over = true; showPad([]); tool.visible = false; award('hair', Math.max(1, 5 - miss)); sfx('win'); buzz('equip'); lalit.play('show'); lalit.face('happy'); puff(0, 1.75, .2, { c: 0xffd257, n: 14, size: .035, speed: .9, up: .9 }); ctx.float('Looking sharp', 'good'); later(1300, next); } }
    else { miss++; sfx('bad'); buzz('hit'); lalit.face('shock'); ctx.float('Other way!', 'warn'); if (i > 0) { i--; M.m.tufts[i].userData.flat = false; draw(); } }
  };
  const off = onPress(c => go(way(c))), offS = swipes(L, go);
  return {
    get peek() { return { want: plan[i], i }; },
    update(dt) {
      t += dt; sweep = Math.max(0, sweep - dt * 4.5); M.m.tufts.forEach(q => { const k = q.scale.y + ((q.userData.flat ? .02 : 1) - q.scale.y) * Math.min(1, dt * 12); q.scale.set(1, k, 1); q.visible = k > .06; });
      const s = hand === 'r' ? -1 : 1, e = 1 - sweep, x = s * .1 + (dir === 'l' ? .14 - e * .28 : dir === 'r' ? -.14 + e * .28 : 0) * (sweep ? 1 : 0), y = .5 + (dir === 'u' && sweep ? -.07 + e * .13 : 0);
      M.hand(hand, x, y, .24, dt * 20); M.hand(hand === 'r' ? 'l' : 'r', -s * .3, -.25, .25, dt * 10); if (!over) { M.rig.reach = M.r; M.rig.reachL = M.l; const h = M[hand]; tool.position.set(h.x - s * .1, h.y + .05, h.z + .04); tool.rotation.z = s * .25 + (dir === 'u' ? 0 : (dir === 'l' ? 1 : -1) * sweep * .3); } else M.rig.reach = M.rig.reachL = null; M.cam(t);
    }, destroy() { off(); offS(); M.end(); },
  };
}

// 3. Move the iron over every crease. Stand still and it burns.
function iron(ctx, st, next) {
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
      // the motor follows the iron: light when it glides, strong on a crease, and it shakes harder and harder just before it burns
      if (!over && cloth) { const crease = folds.some(f => f.hp > 0 && Math.hypot(f.g.position.x - p.x, f.g.position.z - p.z) < .36); rumble(speed > .3 ? (crease ? .55 : .18) + Math.min(.25, speed * .06) : heat > .3 ? .3 + heat * .56 : .1); }
      const n = folds.filter(f => f.hp > 0).length; text.textContent = heat > .55 ? tr('Move!') : `${tr('Creases')}: ${n}`; bar.style.width = (1 - n / folds.length) * 100 + '%'; bar.style.background = heat > .55 ? '#ff5a47' : '';
      if (!n && !over) { over = true; award('iron', Math.max(2, 10 - burns * 3)); sfx('good'); later(1000, next); }
    }, destroy() { L.onpointerdown = L.onpointermove = L.onpointerup = L.onpointercancel = null; },
  };
}

// 4. Perfume: hold, and let go in the green.
function perfume(ctx, st, next) {
  bedroom(true); const L = ctx.layer, r = lalit.root, tall = camera.aspect < 1; lalit.wear('date'); r.position.set(.2, 0, .6); lalit.play('mirror'); lalit.face('happy');
  const flask = live(group(lalit.rig.J.hr)); box(.12, .16, .07, 0x8fe0ff, 0, -.08, .04, flask); cyl(.03, .03, .05, 0xf2c230, 0, .03, .04, flask, 10); bake(flask);
  L.innerHTML = '<div class="gauge"><span></span><div class="meter"><u></u><em></em></div></div>'; const [text, meter] = L.firstChild.children, needle = meter.lastChild; text.textContent = tr('Perfume'); hint('Hold Space, let go in the green'); showPad([['Hold to spray', 'Space']]);
  let k = 0, down = false, armed = false, over = false, t = 0, spray = 0; L.onpointerdown = () => (down = true); L.onpointerup = L.onpointercancel = () => (down = false); const hand = new THREE.Vector3();
  const stop = () => { over = true; const ok = k >= .62 && k <= .82; award('perfume', ok ? 10 : k > .82 ? 3 : 5); ctx.float(ok ? 'Smells perfect' : k > .82 ? 'Too much! Achoo!' : 'Can anyone smell that?', ok ? 'good' : 'warn'); sfx(ok ? 'good' : 'bad'); lalit.rig.reach = null; flask.visible = false; lalit.play(ok ? 'cheer' : 'idle'); lalit.face(ok ? 'happy' : 'shock'); speak('Ready! Kya lag raha hoon!'); later(1500, next); };
  return {
    update(dt) {
      t += dt; const p = held.has('Space') || down; if (!p) armed = true;
      if (!over && p && armed) { k = Math.min(1, k + dt * .7); rumble(.2 + k * .35); if ((spray -= dt) < 0) { spray = .09; sfx('brush'); puff(.05, 1.25, .95, { c: 0xcdf2ff, n: 4, size: .035, speed: .7, up: .5, life: .6 }); } if (k >= 1) stop(); } else if (!over && k > .04) stop();
      if (!over) { hand.set(-.16, 1.2, 1.0); lalit.rig.reach = hand; } needle.style.left = k * 97 + '%'; look(.2 + Math.sin(t * .6) * .05, 1.5, tall ? 3.4 : 2.9, .2, 1.2, .6);
    }, destroy() { lalit.rig.reach = null; flask.removeFromParent(); L.onpointerdown = L.onpointerup = L.onpointercancel = null; },
  };
}

export default function (ctx) {
  const hide = SPOTS.map((s, i) => i).filter(i => !/Pizza|Roommate/.test(SPOTS[i].n)), st = { done: new Set(), seen: new Set(), prize: hide[Math.floor(Math.random() * hide.length)], wrong: 0, x: 0, z: 2, face: Math.PI }, play = { face: wash, hair: comb, iron, perfume }; let part = null, name = 'room', dead = false;
  const show = (n, f) => { if (dead) return; part?.destroy(); ctx.layer.replaceChildren(); name = n; part = f(); }, home = () => show('room', () => room(ctx, st, job)), job = n => show(n, () => play[n](ctx, st, () => { if (dead) return; st.done.add(n); if (n === 'perfume') ctx.done(); else home(); })); home();
  return { get free() { return !!part?.free; }, get peek() { return { part: name, ...part?.peek }; }, update(dt) { part?.update(dt); }, destroy() { dead = true; part?.destroy(); part = null; } };
}
