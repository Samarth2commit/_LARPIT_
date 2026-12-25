// The evening, task 2: a flower stall. She said on the phone what she likes.
import * as THREE from 'three';
import { look, camera, toScreen, pointer, puff } from '../stage.js';
import { bouquet, flowerStall } from '../props.js';
import { street } from './run.js';
import { lalit, extra, LOOKS } from '../people.js';
import { onPress, showPad } from '../input.js';
import { FLOWERS } from '../data.js';
import { sfx } from '../audio.js';
import { buzz } from '../haptics.js';
import { G, later, award } from '../state.js';
import { tr } from '../lang.js';
const X = 40;
export default function (ctx) {
  street(); flowerStall(X, -.9); lalit.wear('date'); const r = lalit.root, L = ctx.layer, tall = camera.aspect < 1, v = new THREE.Vector3(); r.position.set(X + 2.35, 0, -.2); r.rotation.y = -1; lalit.face('calm'); extra(LOOKS.b, X, -1.75, 0, 'idle');
  const all = FLOWERS.map(f => [Math.random(), f]).sort((a, b) => a[0] - b[0]).map(f => f[1]), items = all.map((f, i) => { const g = bouquet(f[0]); g.position.set(X - 1.2 + i * .8, .98, -.7); return g; }); let at = 0, done = false, t = 0;
  L.innerHTML = '<div class="tag"></div>'; const tag = L.firstChild; showPad([['←', 'ArrowLeft'], ['Choose', 'Space'], ['→', 'ArrowRight']]);
  const choose = () => { if (done) return; done = true; const [kind, name, , n] = all[at]; G.date.flower = kind; award('flowers', n); sfx('pick'); buzz('pick'); lalit.play('cheer'); lalit.face('happy'); puff(items[at].position.x, 1.6, -.6, { c: 0xffd257, n: 12, size: .06 }); ctx.float(name, 'good'); later(1100, ctx.done); };
  const move = d => { if (done) return; at = (at + d + items.length) % items.length; sfx('hanger'); };
  const off = onPress(c => { if (/ArrowLeft|KeyA/.test(c)) move(-1); if (/ArrowRight|KeyD/.test(c)) move(1); if (c === 'Space') choose(); });
  L.onpointerup = e => { const [x, y] = pointer(e); let best = -1, d = 70; items.forEach((g, i) => { const p = toScreen(v.copy(g.position).setY(1.35)), q = Math.hypot(p[0] - x, p[1] - y); if (q < d) { d = q; best = i; } }); if (best === at) choose(); else if (best >= 0) { at = best; sfx('hanger'); } };
  return {
    update(dt) {
      t += dt; items.forEach((g, i) => { const k = Math.min(1, dt * 10), me = i === at; g.position.y += ((me ? 1.2 : .98) - g.position.y) * k; g.position.z += ((me ? -.4 : -.7) - g.position.z) * k; g.rotation.y = me ? Math.sin(t * 2) * .4 : 0; });
      look(X + .3, 1.95, tall ? 5.6 : 3.6, X + .3, 1.25, -.8); camera.updateMatrixWorld(true); const p = toScreen(v.copy(items[at].position).setY(items[at].position.y + .85)); const half = tag.offsetWidth / 2 + 6; tag.style.left = Math.max(half, Math.min(L.clientWidth - half, p[0])) + 'px'; tag.style.top = p[1] + 'px'; const h = `${tr(all[at][1])} · ₹${all[at][2]}`; if (tag.textContent !== h) tag.textContent = h;
    }, get peek() { return { at, kinds: all.map(f => f[0]) }; }, destroy() { off(); L.onpointerup = null; },
  };
}
