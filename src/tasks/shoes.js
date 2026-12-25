// Task 3. A giant 3D shoe. Rub off the mud, then click the lace holes 1 to 6.
import * as THREE from 'three';
import { box, ball, cyl, ring, ext, group, live, bake, still, newWorld, look, camera, toScreen, pointer, puff, glow } from '../stage.js';
import { lalit } from '../people.js';
import { sfx } from '../audio.js';
import { buzz, rumble } from '../haptics.js';
import { tr } from '../lang.js';
export default function (ctx) {
  newWorld({ top: '#ffe2ad', low: '#e0a35e', fog: false }); lalit.root.visible = false; const tall = camera.aspect < 1;
  still(() => { box(16, .1, 9, 0xb9804f, 0, -.05, 0); for (let i = -4; i < 5; i++) box(16, .012, .04, 0x9a673c, 0, .005, i); box(16, 6, .2, 0xf0cf98, 0, 3, -3.4); box(4.6, .03, 2.7, 0x2f8277, 0, .015, 0); box(4.4, .035, 2.5, 0x3a9a8d, 0, .018, 0); ball(.3, 0xf2c230, 2.6, .25, 1, undefined, 1.4, .8, 1); cyl(.35, .3, .6, 0xd8402f, -2.7, .3, -1.2); });
  // Narrow at the toe and heel, wide in the middle, like a real shoe
  const taper = x => 1 - .5 * Math.max(0, (x - .7) / 1.1) ** 2 - .28 * Math.max(0, (-x - .9) / .8) ** 2;
  const shoe = group();
  ext([[-1.45, .3], [-1.5, .7], [-1.48, 1.1], [-1.42, 1.36], [-1.3, 1.38], [-1.1, 1.26], [-.8, 1.24], [-.55, 1.36], [-.38, 1.34], [-.1, 1.13], [.3, .9], [.7, .8], [1.1, .74], [1.36, .64], [1.5, .48], [1.52, .3]], 1.1, 0xe3eaee, 0, 0, 0, shoe, .2, taper);
  ext([[-1.62, 0], [-1.66, .3], [1.64, .3], [1.72, .14], [1.6, 0]], 1.26, 0x2463b0, 0, .06, 0, shoe, .06, taper); ext([[-1.62, .33], [-1.62, .42], [1.6, .42], [1.66, .33]], 1.3, 0xffffff, 0, 0, 0, shoe, .03, taper);
  ext([[.86, .42], [.86, .8], [1.12, .77], [1.4, .66], [1.55, .5], [1.57, .42]], 1.13, 0x2463b0, 0, 0, 0, shoe, .2, taper); ext([[-1.55, .42], [-1.55, 1.1], [-1.42, 1.2], [-1.12, .95], [-1.02, .42]], 1.13, 0x2463b0, 0, 0, 0, shoe, .2, taper); ring(.43, .07, 0xffd257, -.98, 1.48, 0, shoe).rotation.x = Math.PI / 2;
  for (const z of [.6, -.6]) for (const x of [-.85, -.55, -.25]) box(.12, .62, .06, 0xd8402f, x, .75, z, shoe).rotation.z = -.45;
  box(1.1, .05, .52, 0xe6ebee, .04, 1.27, 0, shoe).rotation.z = -.585; cyl(.42, .42, .06, 0x3d4650, -1.02, 1.48, 0, shoe, 24).scale.set(1.15, 1, .85);
  bake(shoe);
  look(.75, tall ? 5.4 : 3.75, tall ? 5.6 : 3.7, .02, .62, .02); camera.updateMatrixWorld(true); shoe.updateMatrixWorld(true);
  // Mud goes where a ray from the camera meets the shoe, so every blob can be seen and reached
  const ray = new THREE.Raycaster(), mud = [];
  for (const [x, y, z] of [[-1.25, .75, .6], [-.85, 1.1, .6], [-.9, .6, .6], [-.4, .95, .6], [-.35, .55, .6], [.1, .75, .6], [.4, .5, .6], [.8, .55, .5], [1.2, .45, .4], [1.1, .7, .1], [.75, .85, -.1], [.65, .72, .35], [1.4, .5, 0]]) {
    const p = new THREE.Vector3(x, y, z); ray.set(camera.position, p.clone().sub(camera.position).normalize()); const h = ray.intersectObject(shoe, true)[0]; const q = h ? h.point : p;
    const g = live(group()); g.position.copy(q); const s = .17 + (mud.length * 7 % 5) * .016; ball(s, 0x5b3a1e, 0, 0, 0, g, 1.15, .75, .75); for (let i = 0; i < 5; i++) { const a = i * 1.3 + mud.length, d = s * 1.15; ball(s * (.28 + (i % 3) * .1), i % 2 ? 0x6b4726 : 0x4d3018, Math.cos(a) * d, Math.sin(a) * d * .8, .02, g); } mud.push({ g, hp: 1, s });
  }
  const down3 = new THREE.Vector3(0, -1, 0), top = (x, z) => { ray.set(new THREE.Vector3(x, 4, z), down3); return ray.intersectObject(shoe, true)[0]?.point.y ?? 1; }, holes = [...Array(6)].map((_, i) => { const x = -.3 + Math.floor(i / 2) * .33, z = i % 2 ? -.3 : .3, p = new THREE.Vector3(x, top(x, z) + .03, z); const r = ring(.085, .032, 0xb8c2c8, p.x, p.y, p.z); r.rotation.set(-Math.PI / 2, -.58, 0); return p; });
  const L = ctx.layer; L.innerHTML = '<div class="gauge"><span></span></div>' + holes.map((_, i) => `<b class="hole">${i + 1}</b>`).join(''); const text = L.querySelector('span'), dots = [...L.querySelectorAll('.hole')], laces = [];
  let next = 0, down = false, last = null, spot = 0; const clean = () => mud.every(m => m.hp <= 0), left = () => mud.filter(m => m.hp > 0).length;
  const lace = () => { laces.forEach(l => l.removeFromParent()); laces.length = 0; for (let i = 1; i < next; i++) { const a = holes[i - 1], b = holes[i], m = a.clone().add(b).multiplyScalar(.5); m.y += .16; const c = new THREE.QuadraticBezierCurve3(a, m, b), t = new THREE.Mesh(new THREE.TubeGeometry(c, 10, .042, 8), glow(0xd8402f)); shoe.parent.add(t); laces.push(t); } };
  const onDown = e => {
    if (ctx.blocked) return; down = true; last = pointer(e); if (e.isTrusted) L.setPointerCapture?.(e.pointerId); if (!clean()) return;
    let best = -1, d = 40; holes.forEach((h, i) => { const s = toScreen(h), q = Math.hypot(s[0] - last[0], s[1] - last[1]); if (q < d) { d = q; best = i; } }); if (best < 0) return;
    if (best === next) { next++; sfx('pick'); buzz('pick'); lace(); if (next === 6) ctx.done(); } else if (best > next) { next = Math.max(0, next - 1); lace(); sfx('trip'); buzz('hit'); ctx.float('Wrong hole! One came undone', 'warn'); }
  };
  const onMove = e => {
    if (!down || ctx.blocked) return; const p = pointer(e), d = Math.hypot(p[0] - last[0], p[1] - last[1]), k = Math.min(L.clientWidth / 760, L.clientHeight / 560); last = p;
    for (const m of mud) if (m.hp > 0) { const s = toScreen(m.g.position); if (Math.hypot(s[0] - p[0], s[1] - p[1]) < 50 * k + 12) { m.hp -= d / k / 260; rumble(.35 + (1 - m.hp) * .3); m.g.scale.setScalar(Math.max(.01, .35 + m.hp * .65)); if ((spot += d) > 60) { spot = 0; sfx('brush'); puff(m.g.position.x, m.g.position.y, m.g.position.z + .1, { c: 0x6b4726, n: 3, size: .05, speed: 1.4, gravity: 5 }); } if (m.hp <= 0) { m.g.visible = false; sfx('pop'); buzz('pick'); } } }
  };
  const onUp = () => (down = false);
  L.addEventListener('pointerdown', onDown); L.addEventListener('pointermove', onMove); L.addEventListener('pointerup', onUp); L.addEventListener('pointercancel', onUp);
  return {
    cursor: true,
    update() { const ok = clean(); text.textContent = ok ? tr('Now lace it: 1 to 6') : `${tr('Rub the mud off')}: ${left()} ${tr('left')}`; dots.forEach((b, i) => { const s = toScreen(holes[i]); b.style.left = s[0] + 'px'; b.style.top = s[1] + 'px'; b.className = 'hole' + (!ok ? ' wait' : i < next ? ' done' : i === next ? ' next' : ''); }); },
    destroy() { L.removeEventListener('pointerdown', onDown); L.removeEventListener('pointermove', onMove); L.removeEventListener('pointerup', onUp); L.removeEventListener('pointercancel', onUp); },
  };
}
