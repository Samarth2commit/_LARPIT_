// Task 4. Rows along z: 0 start, 1-2 lanes, 3 market strip, 4-5 lanes, 6 divider with a cow, 7-8 lanes, 9 bus stop.
import { lookO, shiftable, view, camera, puff, shake } from '../stage.js';
import { roadWorld, vehicle, cow, fruitCart, manhole, barricade, dog } from '../props.js';
import { lalit, extra, LOOKS } from '../people.js';
import { onPress, showPad, axis } from '../input.js';
import { sfx, speak, dur } from '../audio.js';
import { buzz } from '../haptics.js';
const END = 9, STEP = 1.2, Z = r => 12 - r * 2;
export default function (ctx) {
  roadWorld(); shiftable(true, true, .7); const pos = { x: 0, row: 0 }; let stun = 0, hop = 1, from = [0, 12], to = [0, 12], dir = Math.PI, t = 0, next = null, wait = 0, barked = 0;
  const bark = s => { if (t - barked < 2.5) return; barked = t; speak(s); lalit.talk(dur(s)); };
  const moo = cow(); moo.g.position.set(1.8, .1, 0);
  // things that never move: [make, x, row, half width, message]
  const solid = [[fruitCart, -2.4, 3, 1], [fruitCart, 4.6, 3, 1], [barricade, 1.2, 3, .75], [manhole, -1.2, 2, .55, 'Open manhole!'], [manhole, 2.4, 4, .55, 'Open manhole!'], [barricade, -3.6, 5, .75], [manhole, 0, 7, .55, 'Open manhole!'], [barricade, 3.6, 8, .75], [barricade, -4.8, 6, .75]].map(([make, x, row, w, m]) => { make().position.set(x, row % 3 ? 0 : .1, Z(row)); return { x, row, w, m: m || 'Blocked. Go around' }; }); solid.push({ x: 1.8, row: 6, w: .9, m: 'The cow will not move', moo: true });
  // walkers and a dog that go up and down the strips
  const movers = [[extra(LOOKS.a, 0, 6, 0, 'walk').root, 3, 1.1, -7, 3], [extra(LOOKS.c, 0, 6, 0, 'phone').root, 3, .8, 5.6, 9], [dog(), 6, 2, -7.5, -1]].map(([g, row, v, a, b]) => ({ g, row, v, a, b, x: a, s: 1, dog: row === 6 }));
  extra(LOOKS.c, -1.1, -6.3, .3, 'phone'); extra(LOOKS.a, 1.2, -6.4, -.4); extra(LOOKS.d, 6.4, -7.7); extra(LOOKS.b, 5.3, -5.9, 2.4);
  const lanes = [[1, 4.6, ['scooter', 'auto'], 5.6], [2, 6, ['hatch', 'auto'], 6.4], [4, -5.4, ['auto', 'bus'], 8], [5, -7.2, ['sedan', 'scooter'], 6.8], [7, 6.8, ['roadster', 'auto'], 6.4], [8, 8, ['hatch', 'bus'], 9]];
  const cars = lanes.flatMap(([row, v, kinds, gap]) => [0, 1, 2, 3, 4, 5].map(i => { const m = vehicle(kinds[i % 2], undefined, kinds[i % 2] === 'hatch' && i > 1 ? 0xf2a23a : undefined); m.row = row; m.v = v; m.x = i * gap - 20 + row * 1.7; m.span = gap * 6; if (v < 0) m.g.rotation.y = Math.PI; m.g.position.z = Z(row); return m; }));
  showPad([['←', 'ArrowLeft'], ['↑', 'ArrowUp'], ['↓', 'ArrowDown'], ['→', 'ArrowRight']], true);
  const go = () => { from = [lalit.root.position.x, lalit.root.position.z]; to = [pos.x, Z(pos.row)]; hop = 0; lalit.play('run', 1.3); };
  const move = (mx, my) => {
    if (ctx.blocked || stun > 0) return; if (hop < .75) { next = [mx, my]; return; }                       // a key pressed during a step is remembered, not lost
    const x = Math.max(-7.2, Math.min(7.2, pos.x + mx * STEP)), row = Math.max(0, Math.min(END, pos.row + my)); dir = mx ? Math.sign(mx) * Math.PI / 2 : my > 0 ? Math.PI : 0; if (x === pos.x && row === pos.row) return;
    const s = solid.find(o => o.row === row && Math.abs(o.x - x) < o.w); if (s) { ctx.float(s.m, 'warn'); sfx(s.moo ? 'moo' : 'pop'); if (s.moo) bark('Madam, side please!'); wait = .3; return; }
    pos.x = x; pos.row = row; sfx('step'); buzz('step'); wait = .27; go();
  };
  const off = onPress(c => { const m = { ArrowUp: [0, 1], KeyW: [0, 1], ArrowDown: [0, -1], KeyS: [0, -1], ArrowLeft: [-1, 0], KeyA: [-1, 0], ArrowRight: [1, 0], KeyD: [1, 0] }[c]; if (m) move(...m); });
  const bump = (back, m) => { stun = .95; next = null; if (back) { pos.row -= 1; if (pos.row % 3 === 0 && pos.row) { const s = solid.find(o => o.row === pos.row && Math.abs(o.x - pos.x) < o.w); if (s) pos.x = Math.max(-7.2, Math.min(7.2, s.x + (pos.x < s.x ? -1 : 1) * (s.w + .25))); } } ctx.float(m, 'warn'); lalit.face('shock'); shake(.3); buzz('hit'); puff(lalit.root.position.x, .3, lalit.root.position.z); go(); };
  lalit.root.position.set(0, .08, 12); lalit.root.rotation.y = dir; let cx = 0, cz = 9;
  return {
    update(dt) {
      t += dt; wait -= dt; cx += (lalit.root.position.x * .5 - cx) * Math.min(1, dt * 3); cz += (lalit.root.position.z - 2.2 - cz) * Math.min(1, dt * 3); if (camera.aspect < 1) lookO(cx, 13, cz + 11, cx, 0, cz); else lookO(cx, 8.2, cz + 9.6, cx, 0, cz);
      moo.head.rotation.set(0, Math.sin(t * .9) * .5, Math.sin(t * 5) * .06);
      if (hop < 1) { hop = Math.min(1, hop + dt * 6.5); lalit.root.position.set(from[0] + (to[0] - from[0]) * hop, .08 + Math.sin(hop * Math.PI) * .25, from[1] + (to[1] - from[1]) * hop); if (hop === 1) { lalit.play(stun > 0 ? 'fall' : 'idle'); if (pos.row === END) return ctx.done(); } }
      if (stun > 0) { stun -= dt; lalit.root.rotation.y += dt * 9; if (stun <= 0) { lalit.play('idle'); lalit.face('cross'); } } else lalit.root.rotation.y = dir;
      if (stun <= 0 && hop >= .75) { if (next) { const n = next; next = null; move(...n); } else if (wait <= 0) { const [ax, ay] = axis(); if (Math.abs(ay) > .35) move(0, Math.sign(ay)); else if (Math.abs(ax) > .35) move(Math.sign(ax), 0); } }       // holding a key keeps him walking
      for (const m of movers) { m.x += m.v * m.s * dt; if (m.x > m.b) m.s = -1; if (m.x < m.a) m.s = 1; m.g.position.set(m.x, .1 + (m.dog ? Math.abs(Math.sin(t * 11)) * .06 : 0), Z(m.row)); m.g.rotation.y = m.dog ? (m.s > 0 ? 0 : Math.PI) : m.s * Math.PI / 2; if (stun <= 0 && pos.row === m.row && hop > .6 && Math.abs(m.x - pos.x) < .5) { sfx(m.dog ? 'trip' : 'pop'); bark('Side, side, side!'); pos.x = Math.max(-7.2, Math.min(7.2, pos.x + (m.x > pos.x ? -1 : 1) * STEP)); if (solid.some(o => o.row === pos.row && Math.abs(o.x - pos.x) < o.w)) pos.x = m.x; bump(false, m.dog ? 'Woof! Bumped a dog' : 'Bumped someone'); } }
      for (const m of cars) {
        const d = m.v * dt; m.x += d; m.roll(Math.abs(d)); const h = m.span / 2; if (m.x > h) m.x -= m.span; if (m.x < -h) m.x += m.span; m.g.position.x = m.x; m.g.position.y = Math.abs(Math.sin(t * 9 + m.x)) * .02;
        if (stun <= 0 && m.row === pos.row && hop > .5 && Math.abs(m.x - pos.x) < m.len / 2 + .2) { sfx('horn'); bark('Arre bhai, dekh ke!'); bump(true, 'HONK! Back you go'); }
      }
    }, destroy() { off(); shiftable(false); },
  };
}
