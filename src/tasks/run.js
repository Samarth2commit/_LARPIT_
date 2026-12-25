// Task 6. Out of the jam and along the footpath to the ground.
import { box, cyl, ball, ring, lookO, shiftable, camera, glow, still, sign, followSun, newWorld, puff, shake, group, live, bake } from '../stage.js';
import { building, tree, clouds, vehicle, lamp, dog, glass, bouquet } from '../props.js';
import { lalit, extra, LOOKS } from '../people.js';
import { onPress, showPad, isHeld } from '../input.js';
import { G, award } from '../state.js';
import { sfx, speak, dur } from '../audio.js';
import { buzz } from '../haptics.js';
export const LEN = 255;
// How to get past: jump over low things, slide under high things. v = its own speed.
const OBS = {
  cone: { f: g => { cyl(.05, .24, .62, 0xe8652a, 0, .33, 0, g); cyl(.13, .17, .14, 0xffffff, 0, .36, 0, g); box(.6, .06, .6, 0xe8652a, 0, .03, 0, g); } },
  crate: { f: g => { box(.62, .55, 1.2, 0xb9804f, 0, .28, 0, g); for (const y of [.14, .4]) box(.66, .07, 1.24, 0x8a5a34, 0, y, 0, g); for (let i = 0; i < 6; i++) ball(.13, 0xe5892a, -.15 + (i % 2) * .3, .58, -.4 + Math.floor(i / 2) * .4, g); } },
  fence: { f: g => { for (const z of [-.6, .6]) box(.08, .7, .08, 0x33475b, 0, .35, z, g); for (let i = 0; i < 6; i++) box(.09, .3, .25, i % 2 ? 0xffffff : 0xd8402f, 0, .5, -.62 + i * .25, g); } },
  dog: { f: g => { const d = dog(g); d.rotation.y = Math.PI; }, v: -2.2 },
  puddle: { f: g => { cyl(.75, .75, .02, glow(0x6fb7dc), 0, .02, 0, g, 24).scale.z = 1.3; cyl(.5, .5, .024, glow(0xa9dcf2), -.1, .022, .1, g, 24).scale.z = 1.2; }, splash: true },
  ball: { f: g => { ball(.24, 0xffffff, 0, .24, 0, g); for (let i = 0; i < 5; i++) ball(.07, 0x1d2733, Math.cos(i * 1.26) * .19, .24 + Math.sin(i * 1.26) * .19, .08, g); }, v: -3.6, roll: true },
  banner: { high: true, f: g => { for (const z of [-1.5, 1.5]) cyl(.05, .05, 2.7, 0x33475b, 0, 1.35, z, g, 8); box(.07, .95, 3, 0xd8402f, 0, 1.75, 0, g); for (let i = 0; i < 9; i++) box(.09, .13, .2, i % 2 ? 0xffd257 : 0xffffff, 0, 1.22, -1.36 + i * .34, g); } },
  plank: { high: true, f: g => { for (const z of [-1.35, 1.35]) { box(.5, .08, .5, 0x33475b, 0, .04, z, g); box(.1, 1.3, .1, 0x7a4e2b, 0, .65, z, g); } box(.4, .13, 3.2, 0xd9a566, 0, 1.32, 0, g); for (const z of [-.6, 0, .6]) cyl(.15, .12, .26, [0x3fa7b5, 0xe5892a, 0xd8402f][Math.round(z / .6) + 1], 0, 1.52, z, g); } },
};
const COURSE = ['cone', 'puddle', 'banner', 'crate', 'dog', 'plank', 'fence', 'ball', 'banner', 'puddle', 'crate', 'dog', 'plank', 'cone', 'ball', 'banner', 'fence'];
export function pack(kinds, k, from, to, z, list = []) { for (let x = from; x < to; k++) { const v = vehicle(kinds[k % kinds.length], undefined, kinds[k % kinds.length] === 'hatch' && k % 2 ? 0xf2a23a : undefined); v.g.position.set(x + v.len / 2, -.03, z); x += v.len + .55 + (k * 7 % 5) * .22; list.push(v); } return list; }
export function street() {
  newWorld(); clouds(-62);
  const C = [0xe2b36a, 0xd98a6a, 0x8fb0a8, 0xf0d9a8, 0x9cbcd0, 0xb9a7cc], N = ['SWEETS', 'BOOKS', 'SALON', 'DOSA', 'GYM', 'XEROX', 'BAKERY', 'TAILOR', 'JUICE', 'MEDICAL'], A = [0xe5892a, 0x2463b0, 0xe26d8f, 0xd8402f, 0x2c8a55];
  for (let part = 0; part < 8; part++) still(() => { for (let k = part * 6; k < part * 6 + 6 && k < 46; k++) { const i = k - 3; building(i * 6.6, -15.4, 6, 4.6 + (k * 5) % 4 * 1.1, 4, C[k % 6], { name: N[k % 10], awning: A[k % 5] }); if (k % 2) tree(i * 6.6 + 3.2, -12.4, .8); } });      // in pieces, so the ones off the screen cost nothing
  still(() => {
    box(LEN + 80, .1, 5.4, 0xd9c9a3, LEN / 2, -.05, 0); for (let i = 0; i < 122; i++) box(.03, .012, 5.2, 0xc4b288, i * 2.6 - 24, .004, 0); box(LEN + 80, .2, .2, 0xf2efe6, LEN / 2, 0, -2.7); box(LEN + 80, .1, 9.4, 0x59646f, LEN / 2, -.08, -7.4); box(LEN + 80, .1, 60, 0xa9c77a, LEN / 2, -.16, 0); for (let i = 0; i < 104; i++) box(1.4, .02, .1, 0xffffff, i * 3 - 20, -.02, -7.4);
    for (let i = 0; i < 22; i++) lamp(i * 12 - 6, -2.3); for (let i = 0; i < 17; i++) { ball(.4, 0x5fae55, i * 15 + 5, .3, 2.6, undefined, 1.6, .9, .8); ball(.35, 0x4f9a4b, i * 15 + 5.8, .25, 2.7, undefined, 1.3, .9, .8); }
    // finish gate
    for (const z of [-2.2, 2.2]) { box(.5, 4.2, .5, 0xe5a52a, LEN + .4, 2.1, z); ball(.34, 0xffffff, LEN + .4, 4.4, z); } box(.4, 1.1, 5, 0x1f6b3f, LEN + .4, 4, 0); box(.4, .25, 5, 0xffd257, LEN + .4, 3.4, 0); box(50, .11, 40, 0x74b552, LEN + 27, -.03, 0); for (let i = 0; i < 10; i++) box(.4, .02, .5, i % 2 ? 0x1d2733 : 0xffffff, LEN - .3, .02, -2.2 + i * .5); box(6.4, 1.5, .2, 0x1f6b3f, LEN - 2, 4.6, -2.9);
  });
  sign('CRICKET GROUND', 6.2, 1.3, '#1f6b3f', LEN - 2, 4.6, -2.78);
  // bumper to bumper in both lanes
  const jam = [], kinds = ['auto', 'hatch', 'bus', 'sedan', 'scooter', 'roadster', 'auto', 'hatch']; [[-5.3, 0], [-9, 3]].forEach(([z, k]) => pack(kinds, k, -16, LEN + 20, z, jam));
  return jam;
}
export default function (ctx) {
  const jam = street(), date = ctx.task.id === 'dash', goal = date ? 150 : LEN; shiftable(true, true, .8); if (date) lalit.wear('date'); let broke = 0;                 // date: the evening run to Ria, with flowers. It ends when the sole comes off
  const gift = date ? bouquet(G.date.flower || 'sunflower', lalit.rig.J.hl) : null; if (gift) gift.scale.setScalar(.8);
  const obs = COURSE.map((k, i) => { const o = { ...OBS[k], k, x: 15 + i * 13.6 + (i % 3) * 1.4, hit: false }; o.g = live(group()); o.f(o.g); bake(o.g); return o; });
  const cups = [32, 74, 118, 160, 204, 236].map((x, i) => { const g = live(group()); g.scale.setScalar(3.2); glass(g); ring(.17, .012, glow(0xffd257), 0, 0, .07, g); g.position.set(x, i % 2 ? 1.75 : 1, 0); return { g, x, y: i % 2 ? 1.75 : 1 }; });
  const looks = Object.values(LOOKS).slice(1, 6); for (let i = 0; i < 18; i++) extra(looks[i % looks.length], 8 + i * 13, -1.9, i % 2 ? .6 : -.5, ['phone', 'wave', 'idle', 'point', 'cheer'][i % 5]);
  let x = 0, y = 0, vy = 0, e = 100, tired = 0, trip = 0, duck = 0, v = 0, lace = !date && !!G.evidence.shoes, t = 0, step = 0, cam = 0, chase = 0, wantChase = 0, near = false, jumpAt = -9;
  const L = ctx.layer; L.innerHTML = `<div class="gauge">Energy <div class="meter"><i style="transition:none"></i></div></div><div class="track"><b></b><span>${date ? '💐' : '🏏'}</span></div>`; const bar = L.querySelector('i'), dot = L.querySelector('b');
  showPad([['Jump', 'Space'], ['Slide', 'ArrowDown'], ['Sprint →', 'ArrowRight']]);
  const jump = () => { vy = 6.4; duck = 0; jumpAt = -9; lalit.play('jump'); sfx('jump'); buzz('jump'); puff(x, .1, 0, { n: 5 }); };
  const off = onPress(c => {
    if (c === 'KeyC') { wantChase = 1 - wantChase; sfx('whoosh'); } if (ctx.blocked || trip > 0) return;
    if (/Space|ArrowUp|KeyW/.test(c)) { if (y === 0) jump(); else jumpAt = t; }                              // pressed just before landing: he jumps again when he lands
    if (/ArrowDown|KeyS/.test(c)) { duck = .8; if (y > 0) vy = -9; lalit.play('slide'); sfx('whoosh'); buzz('jump'); puff(x, .1, 0, { n: 6 }); }
  });
  const stumble = (m, line) => { trip = .85; duck = 0; lalit.play('fall'); lalit.face('shock'); ctx.float(m, 'warn'); sfx('trip'); shake(.3); buzz('hit'); puff(x, .2, 0, { n: 12 }); if (line) { speak(line); lalit.talk(dur(line)); } };
  lalit.root.rotation.y = Math.PI / 2; speak('Side, side, side!');
  return {
    slide: true,
    get peek() { const o = obs.find(o => !o.hit && o.x > x + .3); return { x, y, e, tired, next: o && o.x - x, high: o?.high, hits: obs.filter(o => o.hit).length }; },      // for the automatic test
    update(dt) {
      t += dt; {
        if (broke) trip = 1;
        const sprint = isHeld('ArrowRight', 'KeyD') && tired <= 0 && trip <= 0; if (isHeld('ArrowDown', 'KeyS') && duck > 0 && y === 0) duck = Math.max(duck, .12);
        if (sprint) e -= 21 * dt; else e = Math.min(100, e + 17 * dt); if (e <= 0 && tired <= 0) { tired = 1.6; ctx.float('Out of breath!', 'warn'); sfx('pant'); speak('Saans… lene do!'); } tired -= dt; trip -= dt; duck -= dt;
        v = trip > 0 ? .8 : tired > 0 ? 2 : sprint ? 7.8 : 4.4; x += v * dt;
        if (lace && x > 60) { lace = false; stumble('Your laces were undone!'); }
        if (vy || y > 0) { vy -= 17 * dt; y = Math.max(0, y + vy * dt); if (y === 0) { vy = 0; puff(x, .1, 0, { n: 4 }); if (t - jumpAt < .2 && trip <= 0) jump(); } }
        for (const o of obs) {
          if (o.v && !o.hit && o.x - x < 16) { o.x += o.v * dt; o.g.position.y = o.roll ? Math.abs(Math.sin(t * 5)) * .12 : Math.abs(Math.sin(t * 13)) * .06; if (o.roll) o.g.children[0].rotation.z += dt * 9; } o.g.position.x = o.x;
          if (!o.hit && Math.abs(o.x - x) < .45 && (o.high ? duck <= 0 : y < (o.splash ? .15 : .5))) { o.hit = true; if (o.splash) { sfx('splash'); buzz('hit'); puff(x, .2, 0, { c: 0x8fd0ee, n: 18, size: .1, up: 2.6, gravity: 7 }); e = Math.max(5, e - 25); ctx.float('Splash! Slippery', 'warn'); trip = .35; } else stumble(o.high ? 'Bonk! Slide under it' : { dog: 'Woof! Jump over', ball: 'Football! Jump over' }[o.k] || 'Tripped! Jump over it', o.k === 'dog' ? 'Arre bhai, dekh ke!' : ''); }
        }
        for (const c of cups) if (!c.got) { c.g.rotation.y += dt * 3; c.g.position.y = c.y + Math.sin(t * 4 + c.x) * .08; if (Math.abs(c.x - x) < .6 && Math.abs(c.y - (y + 1)) < .85) { c.got = true; c.g.visible = false; e = Math.min(100, e + 40); tired = 0; sfx('sip'); sfx('pick'); buzz('pick'); ctx.float('Chai! Energy up', 'good'); puff(c.x, c.y, 0, { c: 0xffd257, n: 10, size: .07 }); } }
        if (y === 0 && trip <= 0) { lalit.play(duck > 0 ? 'slide' : tired > 0 ? 'tired' : 'run', sprint ? 1.25 : .9); lalit.face(tired > 0 ? 'sad' : sprint ? 'cross' : 'calm'); if ((step += v * dt) > 1.7) { step = 0; if (duck <= 0) sfx('step'); if (sprint || duck > 0) puff(x - .3, .08, 0, { n: 2, size: .09, speed: .6 }); } }
        if (!near && !date && x > LEN - 24) { near = true; speak('Bas, pahunch gaya!'); lalit.talk(1); }
      }
      for (const o of obs) if (o.hit && !o.splash && !o.high && o.g.rotation.z > -1.3) o.g.rotation.z -= dt * 6;
      jam.forEach((j, i) => (j.g.position.y = -.03 + Math.abs(Math.sin(t * 17 + i)) * .012));
      bar.style.width = Math.max(0, e) + '%'; bar.style.background = e < 25 ? '#ff5a47' : e < 50 ? '#ffc23d' : '#3fc47c'; dot.style.left = Math.min(100, x / goal * 100) + '%';
      lalit.root.position.set(x, y, 0); followSun(x); cam += ((v > 6 ? 1 : 0) - cam) * Math.min(1, dt * 3); chase += (wantChase - chase) * Math.min(1, dt * 4); const w = e < 30 ? Math.sin(t * 7.7) * .1 : 0, far = camera.aspect < 1 ? 9 : 5.3, m = (a, b) => a + (b - a) * chase;
      lookO(m(x + 2.9 + cam * .8, x - 5.2 - cam * .5), m(2.3, 3.3) + w, m(far + cam * .8, 1.3), m(x + 2 + cam * .6, x + 4), m(1.5, 1.35) + w, 0); if (x >= goal && !date) ctx.done();
      if (date && x >= goal && !broke) { broke = .01; award('dash', Math.max(3, 15 - 2 * obs.filter(o => o.hit).length)); stumble('Your sole came off!', 'Arre! Sole nikal gaya!'); const s = live(group()); box(.17, .04, .34, 0x3a2418, 0, .02, 0, s); s.position.set(x - .4, .05, .5); s.rotation.y = 1.2; } else if (broke && (broke += dt) > 1.3) ctx.done();
    }, destroy() { gift?.removeFromParent(); off(); shiftable(false); },
  };
}
