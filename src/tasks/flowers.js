// The evening, task 2: he builds the bouquet himself. Six stems into the paper, then wind the ribbon. She said on the phone what she likes.
import * as THREE from 'three';
import { look, camera, aim, toScreen, puff, box, cyl, ring, ball, glow, live, group, bake, shake } from '../stage.js';
import { flower, flowerStall, SLOTS } from '../props.js';
import { street } from './run.js';
import { lalit, extra, LOOKS } from '../people.js';
import { onPress, showPad } from '../input.js';
import { FLOWERS } from '../data.js';
import { sfx } from '../audio.js';
import { buzz } from '../haptics.js';
import { G, later, award } from '../state.js';
import { tr, setText } from '../lang.js';
import { useKey } from '../glyphs.js';
const X = 40, TOP = .93, STEMS = 6, WINDS = 8;
export default function (ctx) {
  street(); flowerStall(X, -.9); lalit.root.visible = false; const seller = extra(LOOKS.b, X + .95, -1.75, -.15, 'idle'), L = ctx.layer, tall = camera.aspect < 1, v = new THREE.Vector3();
  // five buckets on the counter, the middle one on a crate, and the paper in front
  const buckets = FLOWERS.map(([kind], i) => { const g = live(group()), high = i === 2 ? .3 : 0; g.position.set(X + (i - 2) * .66, TOP, -1.02); if (high) box(.46, high, .4, 0xb9804f, 0, high / 2, 0, g); cyl(.2, .15, .34, 0x9fb3c0, 0, high + .17, 0, g, 14); ring(.2, .015, 0xdfe6ea, 0, high + .34, 0, g).rotation.x = Math.PI / 2; bake(g); for (let k = 0; k < 5; k++) { const a = k * 1.257, f = flower(kind, g); f.position.set(Math.cos(a) * .1, high + .1, Math.sin(a) * .08); f.rotation.set(Math.sin(a) * .25, 0, -Math.cos(a) * .3); } return { g, kind, x: g.position.x, top: TOP + high + .62, z: -1.02 }; });
  const paper = live(group()); paper.position.set(X, TOP + .02, -.38); cyl(.25, .055, .42, 0xc99a62, 0, .22, 0, paper, 14); cyl(.235, .05, .4, 0xe8c998, 0, .232, 0, paper, 14); bake(paper); const mark = live(group()); ring(.27, .016, glow(0xffd257), 0, 0, 0, mark).rotation.x = Math.PI / 2;
  L.innerHTML = '<div class="tag"></div><div class="gauge"><span></span><div class="meter"><i></i></div></div>'; const tag = L.firstChild, [text, meter] = L.lastChild.children, bar = meter.firstChild;
  let at = 2, phase = 'pick', stems = [], drag = null, t = 0, wound = 0, last = '', spin = 0, turn = 0; const flying = [];
  const pads = () => showPad(phase === 'pick' ? [['←', 'ArrowLeft'], ['Add', 'Space'], ['Undo', 'ArrowDown'], ['→', 'ArrowRight']] : phase === 'ribbon' ? [['←', 'ArrowLeft'], ['→', 'ArrowRight']] : []); pads();
  const slot = i => { const [x, z, out] = SLOTS[i]; return { p: [x * .55, .08 + out * .22, z * .55], r: [z * 1.7, 0, -x * 1.7] }; };
  const add = (kind, from) => {                                              // from = where the stem is now, in the world. It flies into its place in the paper
    if (phase !== 'pick' || stems.length >= STEMS) return; const f = flower(kind, paper), s = slot(stems.length); paper.worldToLocal(v.copy(from)); f.position.copy(v); stems.push({ f, kind }); flying.push({ f, a: v.clone(), s, k: 0 }); sfx('hanger'); buzz('pick'); const [, , r] = FLOWERS.find(q => q[0] === kind); seller.face(r.like > 0 ? 'happy' : 'cross');
    if (stems.length === STEMS) { phase = 'full'; later(550, () => { phase = 'ribbon'; pads(); setText(document.getElementById('hint'), 'Wind the ribbon: left, right, left, right'); sfx('good'); }); }
  };
  const undo = () => { if (phase !== 'pick' || !stems.length) return; const s = stems.pop(), i = flying.findIndex(q => q.f === s.f); if (i >= 0) flying.splice(i, 1); s.f.removeFromParent(); sfx('pop'); };
  const wind = d => {
    if (phase !== 'ribbon' || d === last) return; last = d; wound++; spin = d === 'l' ? -1 : 1; sfx('drag'); buzz('step'); const y = .1 + wound * .013, r = ring(.07 + y * .46, .017, wound % 2 ? 0xd8402f : 0xe8604a, 0, y, 0, paper); r.rotation.x = Math.PI / 2 + (wound % 2 ? .12 : -.12);
    if (wound === WINDS) { phase = 'done'; pads(); const b = live(group(paper)); for (const s of [-1, 1]) { ball(.075, 0xd8402f, s * .09, .17, .17, b, 1.2, .75, .5); box(.035, .18, .012, 0xd8402f, s * .045, .05, .17, b).rotation.z = s * .3; } ball(.034, 0xffd257, 0, .17, .2, b); bake(b); finish(); }
  };
  const finish = () => {
    const kinds = stems.map(s => s.kind), n = k => kinds.filter(q => q === k).length, pts = FLOWERS.reduce((sum, [k, , r]) => sum + Math.min(n(k), r.most ?? 9) * r.like, 2);
    G.date.stems = kinds; G.date.flower = n('sunflower') >= 3 && !n('rose') ? 'sunflower' : n('rose') ? 'rose' : n('plastic') > 1 ? 'plastic' : 'lily'; award('flowers', Math.max(0, Math.min(15, pts))); sfx('win'); buzz('equip'); shake(.05); puff(X, TOP + .7, -.3, { c: 0xffd257, n: 18, size: .04, speed: 1.2, up: 1.4 }); later(1500, ctx.done);
  };
  const move = d => { if (phase === 'pick') { at = (at + d + buckets.length) % buckets.length; sfx('pop'); } };
  const off = onPress(c => { const l = /ArrowLeft|KeyA/.test(c), r = /ArrowRight|KeyD/.test(c); if (phase === 'ribbon') { if (l || r) wind(l ? 'l' : 'r'); return; } if (l) move(-1); if (r) move(1); if (/ArrowDown|KeyS|Backspace/.test(c)) undo(); if (c === 'Space') add(buckets[at].kind, v.set(buckets[at].x, buckets[at].top, buckets[at].z).clone()); });
  // the finger or mouse takes a real stem out of the bucket and carries it
  const plane = new THREE.Plane(new THREE.Vector3(0, 0, 1), .5), hit = new THREE.Vector3(), spot = e => aim(e).ray.intersectPlane(plane, hit); let sx = 0;
  L.onpointerdown = e => { sx = e.clientX; if (phase !== 'pick') return; const b = L.getBoundingClientRect(), px = e.clientX - b.left, py = e.clientY - b.top; let best = -1, d = 90; buckets.forEach((q, i) => { const p = toScreen(v.set(q.x, q.top - .25, q.z)), w = Math.hypot(p[0] - px, (p[1] - py) * .7); if (w < d) { d = w; best = i; } }); if (best < 0) return; at = best; const f = flower(buckets[best].kind); drag = { f, kind: buckets[best].kind }; if (spot(e)) f.position.set(hit.x, hit.y - .4, hit.z); sfx('hanger'); buzz('step'); };
  L.onpointermove = e => { if (phase === 'ribbon' && e.buttons !== 0) { const d = e.clientX - sx; if (Math.abs(d) > 34) { sx = e.clientX; wind(d < 0 ? 'l' : 'r'); } return; } if (drag && spot(e)) drag.f.position.set(hit.x, hit.y - .4, hit.z); };
  L.onpointerup = L.onpointercancel = () => { if (!drag) return; const p = drag.f.position, near = Math.hypot(p.x - X, (p.y + .4 - TOP - .4) * .8) < .55, { f, kind } = drag; drag = null; f.removeFromParent(); if (near) add(kind, p.clone()); else sfx('pop'); };
  return {
    get peek() { return { phase, at, kinds: FLOWERS.map(f => f[0]), stems: stems.map(s => s.kind), last, spots: buckets.map(q => toScreen(v.set(q.x, q.top - .15, q.z))), paper: toScreen(v.set(X, TOP + .45, -.38)) }; },
    update(dt) {
      t += dt; for (let i = flying.length; i--;) { const q = flying[i]; q.k = Math.min(1, q.k + dt * 3); const k = q.k * q.k * (3 - 2 * q.k), { p, r } = q.s; q.f.position.set(q.a.x + (p[0] - q.a.x) * k, q.a.y + (p[1] - q.a.y) * k + Math.sin(k * Math.PI) * .3, q.a.z + (p[2] - q.a.z) * k); q.f.rotation.set(r[0] * k, 0, r[2] * k); if (q.k === 1) { flying.splice(i, 1); sfx('step'); } }
      buckets.forEach((q, i) => { const me = i === at && phase === 'pick'; q.g.position.y += ((me ? .07 : 0) + TOP - q.g.position.y) * Math.min(1, dt * 10); }); const b = buckets[at]; mark.visible = phase === 'pick'; mark.position.set(b.x, b.top - .62 + .42 - (at === 2 ? .02 : .02), b.z); mark.scale.setScalar(1 + Math.sin(t * 6) * .05);
      turn += (spin * .5 - turn) * Math.min(1, dt * 9); paper.rotation.y = phase === 'pick' ? Math.sin(t * .8) * .15 : phase === 'done' ? paper.rotation.y + dt * 2.5 : turn; const close = phase === 'ribbon' || phase === 'done' ? 1 : 0; paper.position.y += (TOP + .02 + close * .12 - paper.position.y) * Math.min(1, dt * 5);
      text.textContent = phase === 'pick' || phase === 'full' ? `${tr('Flowers')}: ${stems.length}/${STEMS}` : tr('Ribbon'); bar.style.width = (phase === 'pick' || phase === 'full' ? stems.length / STEMS : wound / WINDS) * 100 + '%';
      look(X, tall ? 2.1 : 2.0, tall ? 3.9 : 1.9, X, tall ? 1.1 : 1.42, -.75); camera.updateMatrixWorld(true); tag.hidden = phase !== 'pick' || !!drag; if (!tag.hidden) { const p = toScreen(v.set(b.x, b.top + .1, b.z)), half = tag.offsetWidth / 2 + 6; tag.style.left = Math.max(half, Math.min(L.clientWidth - half, p[0])) + 'px'; tag.style.top = p[1] + 'px'; const h = useKey() + tr(FLOWERS[at][1]); if (tag.dataset.h !== h) tag.innerHTML = tag.dataset.h = h; }
    }, destroy() { off(); L.onpointerdown = L.onpointermove = L.onpointerup = L.onpointercancel = null; },
  };
}
