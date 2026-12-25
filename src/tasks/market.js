// The evening, task 3: through the crowded market with the bouquet. He walks anywhere he likes. Every bump knocks a flower out, a shout makes people step aside, cows do not listen.
// G.date.left = the flowers that are still in the paper. An empty list means an empty bouquet for Ria.
import * as THREE from 'three';
import { box, ball, cyl, ring, glow, look, camera, aim, sign, followSun, newWorld, puff, shake, group, live, still } from '../stage.js';
import { building, clouds, lamp, dog, cow, glass, fruitCart, bouquet, flower } from '../props.js';
import { lalit, extra, LOOKS } from '../people.js';
import { onPress, showPad, axis } from '../input.js';
import { G, later, award } from '../state.js';
import { sfx, speak, dur } from '../audio.js';
import { buzz } from '../haptics.js';

const GOAL = 80, HALF = 3.9;
// A stall at the side: a table, a cloth roof, and goods in rows
function stall(x, z, k) {
  const s = Math.sign(x), g = group(), C = [0xd8402f, 0x2463b0, 0xe5892a, 0x2c8a55, 0x8b4fa8, 0xe26d8f][k % 6], P = [[0xe5892a, 0xf2c230], [0xd8402f, 0x8f1d14], [0x5fae55, 0x2c8a55], [0x3fa7b5, 0xffffff], [0xe26d8f, 0x8b4fa8]][k % 5]; g.position.set(x, 0, z);
  box(1.5, .8, 3.6, 0x8a5a34, 0, .4, 0, g); box(1.6, .06, 3.7, 0xfff4e0, 0, .83, 0, g); for (const a of [-1.75, 1.75]) cyl(.05, .05, 2.5, 0x6d4526, -s * .65, 1.25, a, g, 6); for (let i = 0; i < 7; i++) box(2.2, .06, .54, i % 2 ? 0xffffff : C, -s * .1, 2.5, -1.62 + i * .54, g).rotation.z = s * -.2;
  for (let i = 0; i < 3; i++) for (let n = 0; n < 7; n++) (k % 2 ? ball(.15, P[(i + n) % 2], -s * (.45 - i * .4), .95 + i * .08, -1.45 + n * .48, g) : box(.26, .2 + (n % 3) * .08, .3, P[(i + n) % 2], -s * (.45 - i * .4), .98 + i * .08, -1.45 + n * .48, g)); ball(.09, glow(0xffe2a0), -s * .7, 2.2, 0, g);
}
function world() {
  newWorld(); clouds(-110); for (let part = 0; part < 5; part++) still(() => { for (let i = part * 5; i < part * 5 + 5; i++) { const z = 5 - i * 4.4; for (const s of [-1, 1]) stall(s * 5.4, z, i * 2 + (s > 0 ? 3 : 0)); if (i % 2) for (const s of [-1, 1]) { const g = building(0, 0, 8.4, 5 + (i * 3) % 4, 4, [0xe2b36a, 0xd98a6a, 0x8fb0a8, 0x9cbcd0][(i + (s > 0)) % 4], { name: ['SWEETS', 'BAKERY', 'BOOKS', 'TAILOR'][(i + (s > 0 ? 2 : 0)) % 4] }); g.position.set(s * 10.2, 0, z); g.rotation.y = -s * Math.PI / 2; } } });
  still(() => { box(40, .1, 140, 0xb9a58a, 0, -.05, -45); for (let i = 0; i < 58; i++) for (let k = -3; k < 4; k++) if ((i + k) % 2) box(1.2, .012, 1.9, 0xa8947a, k * 1.25, .004, 8 - i * 2); for (const s of [-1, 1]) for (let i = 0; i < 8; i++) lamp(s * 4.45, 2 - i * 13); for (let i = 0; i < 11; i++) for (let k = 0; k < 11; k++) ball(.055, glow((i + k) % 2 ? 0xffd257 : 0xff9ab0), -4.6 + k * .92, 4.1 - Math.sin(k / 10 * Math.PI) * .8, 1 - i * 8); for (const s of [-4.3, 4.3]) box(.4, 4.4, .4, 0xd8402f, s, 2.2, -GOAL - 1.5); });
  sign('THE LATE LATTE CAFE', 8.4, 1.1, '#1f4d3a', 0, 4.1, -GOAL - 1.3, undefined, '#ffe27a');
}
export default function (ctx) {
  world(); const r = lalit.root, L = ctx.layer, tall = camera.aspect < 1; lalit.wear('date'); lalit.face('cross'); r.rotation.y = Math.PI; const all = G.date.stems || Array(6).fill(G.date.flower || 'sunflower'), left = (G.date.left = [...all]), EACH = 100 / all.length, fallen = []; let gift = bouquet(left, lalit.rig.J.hl); gift.scale.setScalar(.9);
  // who and what is in the way. A walker goes from side to side or comes towards him
  const looks = [LOOKS.a, LOOKS.b, LOOKS.c, LOOKS.d, LOOKS.mate, LOOKS.kabir, LOOKS.driver], folk = [...Array(22)].map((_, i) => { const z = -6 - i * 3.35, cross = i % 3 !== 1, p = extra(looks[(i * 3) % 7], cross ? (i % 2 ? 2.6 : -2.6) : ((i * 5) % 7 - 3) * .85, z, 0, 'walk'); return { p, cross, x: p.root.position.x, z, home: z, v: cross ? (i % 2 ? -1 : 1) * (1 + (i % 4) * .22) : 1 + (i % 3) * .3, aside: 0, r: .5 }; });
  const things = [[-2.4, -11, 1], [2.3, -21, 1], [-1.2, -33, 1], [2.6, -45, 1], [-2.5, -54, 1], [1.2, -66, 1]].map(([x, z]) => { const g = fruitCart(); g.position.set(x, 0, z); return { x, z, r: .95, rz: .7, say: 'Bumped a cart!' }; }), cows = [[1.6, -28, .4], [-1.3, -50, 2.6], [2, -73, 3.4]].map(([x, z, a]) => { const c = cow(); c.g.position.set(x, 0, z); c.g.rotation.y = a; return { x, z, r: 1, rz: .8, c, say: 'The cow will not move' }; });
  const wet = [[.8, -9], [-1.6, -25], [1, -38], [2.4, -52], [-1.4, -63]].map(([x, z]) => { const g = live(group()); cyl(.8, .8, .02, glow(0x6fb7dc), 0, .02, 0, g, 24); cyl(.5, .5, .024, glow(0xa9dcf2), -.1, .022, .1, g, 24); g.position.set(x, 0, z); return { x, z, on: false }; }), pup = dog(); pup.position.set(2, 0, 1);
  const cups = [[-3, -16], [3, -34], [-.2, -47], [-3, -61]].map(([x, z]) => { const g = live(group()); g.scale.setScalar(3); glass(g); ring(.17, .012, glow(0xffd257), 0, 0, .07, g); g.position.set(x, .8, z); return { g, x, z }; });
  const wave = live(group()); ring(1, .03, glow(0xfff4c2), 0, .1, 0, wave).rotation.x = Math.PI / 2; wave.visible = false;
  L.innerHTML = '<div class="gauge"><span></span> <div class="meter"><i style="transition:none"></i></div></div><div class="track"><b></b><span>☕</span></div>'; const bar = L.querySelector('i'), count = L.querySelector('.gauge span'), dot = L.querySelector('b'); showPad([['←', 'ArrowLeft'], ['↑', 'ArrowUp'], ['↓', 'ArrowDown'], ['→', 'ArrowRight'], ['Side please!', 'Space']], true);
  let x = 0, z = 0, vx = 0, vz = 0, fresh = 100, stun = 0, safe = 0, call = 0, cool = 0, boost = 0, over = false, face = Math.PI, step = 0, t = 0, cam = 0, goal = null, bumps = 0;
  const shout = () => { if (cool > 0 || over) return; cool = 2.2; call = .7; const line = 'Side, side, side!'; speak(line); lalit.talk(dur(line)); lalit.face('shout'); buzz('jump'); sfx('whoosh'); for (const f of folk) if (Math.hypot(f.x - x, f.z - z) < 5) { f.aside = 2.4; f.to = Math.max(-3.5, Math.min(3.5, f.x + (f.x >= x ? 1 : -1) * 2.1)); f.p.face('shock'); } };
  // The bouquet always shows what is left. What falls out flies, lands on the street and stays there
  const lose = n => {
    fresh = Math.max(0, fresh - n); if (fresh < 1) fresh = 0; while (left.length > Math.ceil(fresh / EACH - .02)) {
      const kind = left.splice(Math.floor(Math.random() * left.length), 1)[0], g = flower(kind), a = Math.random() * 6.3; g.scale.setScalar(1.35); g.position.set(x, 1.1, z); fallen.push({ g, v: [Math.cos(a) * 1.7 + vx * .15, 3.1, Math.sin(a) * 1.7 + 1.2], spin: 5 + Math.random() * 6 }); gift.removeFromParent(); gift = bouquet(left, lalit.rig.J.hl); gift.scale.setScalar(.9);
      if (!left.length) { later(500, () => { if (over) return; ctx.float('Every flower is gone!', 'bad'); sfx('lose'); buzz('hit'); lalit.face('sad'); }); }
    } count.textContent = `💐 ${left.length}/${all.length}`;
  }; lose(0);
  const bump = (m, dx, dz, n = 17) => { if (safe > 0) return; bumps++; safe = 1; stun = .38; vx = dx * 4; vz = dz * 4; lose(n); goal = null; ctx.float(m, 'warn'); sfx('trip'); buzz('hit'); shake(.2); lalit.face('shock'); lalit.play('fall'); for (const c of [0xffc81e, 0xffffff, 0x5fae55]) puff(x, 1.2, z, { c, n: 5, size: .06, up: 1.4, speed: 2, gravity: 3 }); };
  const off = onPress(c => c === 'Space' && shout()), floor = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0), hit = new THREE.Vector3(); let drag = false; const to = e => { if (aim(e).ray.intersectPlane(floor, hit)) goal = [hit.x, hit.z]; };
  L.onpointerdown = e => { drag = true; to(e); }; L.onpointermove = e => drag && to(e); L.onpointerup = L.onpointercancel = () => (drag = false);
  // Pushes him out of round things. rz: longer things are ovals
  const touch = (o, rx, rz = rx) => { const dx = x - o.x, dz = z - o.z, d = Math.hypot(dx / rx, dz / rz); if (d >= 1) return null; const k = d || .01, l = Math.hypot(dx, dz) || 1; x = o.x + dx / k; z = o.z + dz / k; return [dx / l, dz / l]; };
  return {
    free: true, get peek() { return { x, z, fresh, left: left.length, bumps, cool, way: [...folk.map(f => ({ x: f.x, z: f.z, r: .5, v: f.cross ? f.v : 0 })), ...things, ...cows].filter(o => o.z < z + .5 && o.z > z - 7).map(o => ({ x: o.x, z: o.z, r: o.r })) }; },
    update(dt) {
      t += dt; stun -= dt; safe -= dt; cool -= dt; boost -= dt; let [ax, ay] = over || stun > 0 ? [0, 0] : axis(); if (ax || ay) goal = null; else if (goal && !over && stun <= 0) { const dx = goal[0] - x, dz = goal[1] - z, d = Math.hypot(dx, dz); if (d > .2) { ax = dx / d; ay = -dz / d; } else if (!drag) goal = null; }
      const l = Math.max(1, Math.hypot(ax, ay)), sp = boost > 0 ? 6.6 : 4.5; if (stun <= 0) { const k = Math.min(1, dt * 9); vx += (ax / l * sp - vx) * k; vz += (-ay / l * sp - vz) * k; } else { vx *= .9; vz *= .9; } x = Math.max(-HALF, Math.min(HALF, x + vx * dt)); z = Math.min(2.5, z + vz * dt);
      for (const f of folk) {
        if (f.aside > 0) { f.aside -= dt; f.x += (f.to - f.x) * Math.min(1, dt * 5); f.p.play('idle'); f.p.root.rotation.y += (Math.atan2(x - f.x, z - f.z) - f.p.root.rotation.y) * Math.min(1, dt * 6); if (f.aside <= 0) f.p.face('happy'); }
        else if (f.cross) { f.x += f.v * dt; if (Math.abs(f.x) > 3.3) f.v = -Math.abs(f.v) * Math.sign(f.x); f.p.play('walk'); f.p.root.rotation.y = f.v > 0 ? Math.PI / 2 : -Math.PI / 2; } else { f.z += f.v * dt; if (f.z > Math.min(4, f.home + 13)) f.z = f.home; f.p.play('walk'); f.p.root.rotation.y = 0; }
        f.p.root.position.set(f.x, 0, f.z); f.p.root.visible = f.z < z + 6 && f.z > z - 34; const n = !over && f.p.root.visible && touch(f, .62); if (n) { bump('Bumped someone', ...n); f.p.face('angry'); }
      }
      for (const o of [...things, ...cows]) { const n = !over && touch(o, o.r + .28, o.rz + .28); if (n) bump(o.say, ...n); } for (const c of cows) c.c.head.rotation.z = Math.sin(t * 1.3 + c.x) * .12;
      for (const w of wet) { const on = Math.hypot(x - w.x, z - w.z) < .75; if (on && !w.on && !over) { sfx('splash'); buzz('step'); puff(w.x, .2, w.z, { c: 0x8fd0ee, n: 14, size: .08, up: 2.2, gravity: 7 }); lose(6); ctx.float('Splash! Slippery', 'warn'); vx *= 1.7; vz *= 1.7; } w.on = on; }
      for (const c of cups) if (!c.got) { c.g.rotation.y += dt * 3; if (Math.hypot(x - c.x, z - c.z) < .7) { c.got = true; c.g.visible = false; boost = 2.6; sfx('sip'); sfx('pick'); buzz('pick'); ctx.float('Chai! Energy up', 'good'); } }
      const v = Math.hypot(vx, vz), dx = x + .9 - pup.position.x, dz = z + 1.3 - pup.position.z, d = Math.hypot(dx, dz); if (d > .3) { const m = Math.min(d, (2 + d * 1.6) * dt); pup.position.x += dx / d * m; pup.position.z += dz / d * m; pup.rotation.y = Math.atan2(-dz, dx); pup.position.y = Math.abs(Math.sin(t * 13)) * .07; }      // a street dog comes along
      if (stun <= 0 && !over) { if (v > .5) { face = Math.atan2(vx, vz); lalit.play('run', .55 + v * .08); if ((step += v * dt) > 1.4) { step = 0; sfx('step'); } } else lalit.play('idle'); if (call <= 0) lalit.face(fresh < 45 ? 'sad' : 'cross'); } let q = face - r.rotation.y; q = Math.atan2(Math.sin(q), Math.cos(q)); r.rotation.y += q * Math.min(1, dt * 12); r.position.set(x, 0, z);
      call -= dt; wave.visible = call > 0; if (call > 0) { wave.position.set(x, 0, z); wave.scale.setScalar(1 + (1 - call / .7) * 4); } for (const f of fallen) if (f.v) { f.v[1] -= 9 * dt; const p = f.g.position; p.x += f.v[0] * dt; p.y += f.v[1] * dt; p.z += f.v[2] * dt; f.g.rotation.x += f.spin * dt; f.g.rotation.z += f.spin * .6 * dt; if (p.y < .09) { p.y = .09; f.g.rotation.set(Math.PI / 2, 0, f.spin * 3); f.v = null; puff(p.x, .12, p.z, { c: 0xffc81e, n: 3, size: .04, speed: .7, up: .5 }); } }      // tumbling, then lying on the street
      bar.style.width = fresh + '%'; bar.style.background = fresh < 35 ? '#ff5a47' : fresh < 65 ? '#ffc23d' : '#ff7fa3'; dot.style.left = Math.min(100, Math.max(0, -z / GOAL * 100)) + '%';
      cam += (x * .55 - cam) * Math.min(1, dt * 4); followSun(cam, z - 4); look(cam, tall ? 6.6 : 4.6, z + (tall ? 6.8 : 6.2), cam, .9, z - (tall ? 2.6 : 2.4));
      if (z <= -GOAL && !over) { over = true; vx = vz = 0; stun = 9; showPad([]); award('dash', Math.max(1, Math.round(fresh / 10))); lalit.play('fall'); lalit.face('shock'); ctx.float('Your sole came off!', 'warn'); sfx('trip'); buzz('hit'); shake(.3); speak('Arre! Sole nikal gaya!'); lalit.talk(1.2); const s = live(group()); box(.17, .04, .34, 0x3a2418, 0, .02, 0, s); s.position.set(x + .4, .05, z + .6); s.rotation.y = 1.2; later(1400, ctx.done); }
    }, destroy() { gift.removeFromParent(); off(); L.onpointerdown = L.onpointermove = L.onpointerup = L.onpointercancel = null; },
  };
}
