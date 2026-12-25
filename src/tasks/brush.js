// Task 1. The camera is the bathroom mirror. Squeeze the paste, scrub three rows of teeth, then rinse.
import * as THREE from 'three';
import { box, ball, cyl, look, camera, puff, glow, group, live, bake, shake } from '../stage.js';
import { bathroom } from '../props.js';
import { lalit } from '../people.js';
import { onPress, showPad, held } from '../input.js';
import { sfx, speak } from '../audio.js';
import { buzz, rumble } from '../haptics.js';
import { later } from '../state.js';
import { tr, setText } from '../lang.js';
const SPOTS = [[-.075, 'Left side'], [.075, 'Right side'], [0, 'Front']];                        // seen from the mirror
export default function (ctx) {
  bathroom(); lalit.root.position.set(0, 0, 0); lalit.play('mirror'); lalit.face('sleep'); const rig = lalit.rig, head = rig.J.head, hand = new THREE.Vector3(), tall = camera.aspect < 1;
  // a wide grin with teeth that start yellow
  const grin = live(group(head)); grin.position.set(0, .115, .235); ball(.09, 0x5d1f1a, 0, 0, -.03, grin, 1.5, .72, .55); const teeth = [];
  for (const y of [.021, -.021]) for (let i = 0; i < 6; i++) { const m = new THREE.MeshToonMaterial({ color: 0xe3b93c }); const t = box(.031, .036, .02, m, -.0825 + i * .033, y, .024 - Math.abs(i - 2.5) * .005, grin); t.castShadow = false; teeth.push(t); }
  const yellow = new THREE.Color(0xe3b93c), white = new THREE.Color(0xffffff), clean = [0, 0, 0], zoneOf = i => (i % 6 < 2 ? 0 : i % 6 > 3 ? 1 : 2);
  // the brush, held in his right hand
  const brush = live(group()); box(.34, .026, .03, 0x3fa7b5, -.14, 0, .02, brush); box(.1, .02, .034, 0xffffff, -.2, 0, .021, brush); box(.09, .03, .045, 0x2f8f9c, .045, 0, .018, brush); for (let i = 0; i < 4; i++) box(.017, .036, .036, i % 2 ? 0xffffff : 0x8fe0ff, .013 + i * .021, 0, -.018, brush); bake(brush);
  const paste = live(group(brush)); const blob = ball(.026, 0x9ff0e0, .045, .005, -.045, paste, 1.7, .7, .7); paste.scale.setScalar(.01);
  const tube = live(group()); cyl(.055, .035, .2, 0xffffff, 0, 0, 0, tube); cyl(.05, .046, .07, 0xd8402f, 0, .03, 0, tube); cyl(.02, .02, .04, 0x2463b0, 0, -.12, 0, tube); bake(tube);
  const water = box(.05, .26, .05, glow(0xbfeaf7), .28, 1.03, .6); water.castShadow = water.visible = false;
  const foam = []; const addFoam = () => { if (foam.length > 26) return; const a = Math.random() * 6.3, r = .07 + Math.random() * .055, f = ball(.018 + Math.random() * .021, glow(0xffffff), Math.cos(a) * r * 1.35, Math.sin(a) * r * .75 - .01, .035, grin); f.castShadow = false; foam.push(f); };
  const L = ctx.layer; L.innerHTML = '<div class="gauge"><span></span><div class="meter"><u></u><i></i><em></em></div></div>'; const [text, meter] = L.firstChild.children, [good, bar, needle] = meter.children, hint = document.getElementById('hint');
  let phase = 'paste', squeeze = 0, zone = 0, last = '', at = 0, x = 0, want = 0, side = 1, rinse = 0, t = 0, over = 0, awake = 0, down = null; const blobs = [];
  const splash = () => { if (blobs.length > 18) return; const w = camera.aspect * .3; for (let i = 0; i < 4; i++) { const b = ball(.02 + Math.random() * .03, glow(0xffffff), (Math.random() - .5) * w * 2, (Math.random() - .3) * .5, -.95, camera, 1, 1.2, .3); b.castShadow = false; blobs.push(b); } };
  const pads = () => showPad(phase === 'scrub' ? [['←', 'ArrowLeft'], ['→', 'ArrowRight']] : [[phase === 'paste' ? 'Hold to squeeze' : 'Rinse', 'Space']]);
  const start = p => { phase = p; pads(); good.hidden = needle.hidden = p !== 'paste'; bar.hidden = p === 'paste'; if (p === 'scrub') { setText(hint, 'Left, right, left, right: keys or drag'); tube.visible = false; lalit.face('calm'); } if (p === 'rinse') { setText(hint, 'Space 3 times to rinse'); water.visible = true; sfx('water'); } };
  const pressed = () => held.has('Space') || (down && phase === 'paste');
  const letGo = () => { if (phase !== 'paste' || squeeze <= .05) return; const ok = squeeze >= .62 && squeeze <= .82; buzz(ok ? 'equip' : 'jump'); if (ok) { ctx.float('Perfect squeeze', 'good'); sfx('good'); clean.fill(.2); } else if (squeeze > .82) { ctx.float('Too much paste!', 'warn'); sfx('splash'); splash(); } else { ctx.float('Tiny bit. Scrub more', 'warn'); sfx('pop'); } start('scrub'); };
  const stroke = d => {
    if (phase !== 'scrub' || d === last) return; const now = performance.now(), gap = now - at; at = now; last = d; side = d === 'l' ? -1 : 1; want = side;
    if (gap < 85) { clean[zone] = Math.max(0, clean[zone] - .05); ctx.float('Too fast! Splash!', 'warn'); splash(); lalit.face('shock'); sfx('splash'); buzz('hit'); shake(.05); return; }
    clean[zone] += .092; awake = Math.min(1, awake + .04); sfx('brush'); buzz('step'); addFoam(); head.getWorldPosition(hand); puff(hand.x + SPOTS[zone][0], hand.y + .1, .34, { c: 0xffffff, n: 2, size: .02, speed: .45, up: .35, gravity: 2.4, life: .55 }); lalit.face(awake > .6 ? 'happy' : awake > .3 ? 'calm' : 'sleep');
    if (clean[zone] >= 1) { sfx('pick'); buzz('pick'); if (++zone === 3) start('rinse'); else ctx.float(SPOTS[zone][1], 'good'); }
  };
  const off = onPress(c => {
    if (ctx.blocked) return; const k = { ArrowLeft: 'l', KeyA: 'l', ArrowRight: 'r', KeyD: 'r' }[c]; if (k) return stroke(k);
    if (c === 'Space' && phase === 'rinse') {
      rinse++; sfx('splash'); buzz(rinse === 3 ? 'equip' : 'pick'); puff(0, 1.35, .3, { c: 0xbfeaf7, n: 16, size: .035, speed: 1.6, up: 1.2, gravity: 6 }); foam.splice(0, 9).forEach(f => f.removeFromParent()); lalit.face('shock');
      if (rinse === 3) { phase = 'done'; showPad([]); foam.splice(0).forEach(f => f.removeFromParent()); blobs.splice(0).forEach(b => b.removeFromParent()); water.visible = false; brush.visible = false; rig.reach = null; lalit.play('show'); lalit.face('happy'); sfx('win'); speak('Aaah. Fresh!'); for (const s of [-.1, .02, .1]) puff(s, 1.4, .34, { c: 0xffffff, n: 4, size: .022, speed: .5, up: .5, life: .9 }); later(1500, ctx.done); }
    }
  });
  L.onpointerdown = e => { down = [e.clientX, 0]; if (phase === 'rinse') { held.add('Space'); held.delete('Space'); offTap(); } };
  const offTap = () => dispatchEvent(new KeyboardEvent('keydown', { code: 'Space' })) && dispatchEvent(new KeyboardEvent('keyup', { code: 'Space' }));
  L.onpointermove = e => { if (!down || ctx.blocked) return; const d = e.clientX - down[0], s = Math.sign(d); down[0] = e.clientX; if (s !== Math.sign(down[1])) down[1] = 0; down[1] += d; if (Math.abs(down[1]) > 34) stroke(down[1] < 0 ? 'l' : 'r'); };
  L.onpointerup = L.onpointercancel = () => { down = null; letGo(); }; start('paste'); text.textContent = tr('Toothpaste');
  let was = false;
  return {
    update(dt) {
      t += dt;
      if (phase === 'paste') { const p = pressed() && !ctx.blocked; if (p) { squeeze = Math.min(1, squeeze + dt * .75); rumble(.15 + squeeze * .55); paste.scale.setScalar(.1 + squeeze * 1.3); } else if (was) letGo(); was = p; needle.style.left = squeeze * 97 + '%'; if (squeeze >= 1) letGo(); }
      const v = clean[Math.min(2, zone)]; text.textContent = tr({ paste: 'Toothpaste', scrub: SPOTS[Math.min(2, zone)][1], rinse: 'Rinse', done: 'Sparkling!' }[phase]); bar.style.width = (phase === 'scrub' ? v : phase === 'rinse' ? rinse / 3 : 1) * 100 + '%';
      teeth.forEach((m, i) => m.material.color.lerpColors(yellow, white, Math.min(1, clean[zoneOf(i)])));
      if (performance.now() - at > 260) want *= .9; x += (want - x) * Math.min(1, dt * 24); head.updateWorldMatrix(true, false);
      if (phase === 'paste') { brush.position.set(-.1, 1.12, .42); brush.rotation.set(1.35, 0, 0); tube.position.set(-.052, 1.33 - squeeze * .02, .42); tube.scale.set(1 - squeeze * .35, 1, 1); }
      else if (phase !== 'done') { const s = SPOTS[Math.min(2, zone)][0], y = Math.sin(t * 9) * .006; hand.set(s * 1.15 - .045 + x * .042, .115 + y, .312 - Math.abs(s) * .3); if (phase === 'rinse') hand.set(-.2, -.1, .34); head.localToWorld(hand); brush.position.lerp(hand, Math.min(1, dt * 30)); brush.rotation.set(0, -s * 2.2, x * .05); }
      if (phase !== 'done') { rig.reach = brush.localToWorld(new THREE.Vector3(-.27, -.012, .05)); }
      foam.forEach((f, i) => { f.position.y -= dt * .006; f.scale.setScalar(1 + Math.sin(t * 5 + i) * .12); }); water.scale.x = 1 + Math.sin(t * 30) * .15; blobs.forEach(b => (b.position.y -= dt * .02));
      lalit.root.rotation.z = x * .012; look(Math.sin(t * .6) * .03, tall ? 1.44 : 1.38, tall ? 1.75 : 1.5, 0, tall ? 1.32 : 1.33, 0);
    },
    destroy() { off(); rig.reach = null; grin.removeFromParent(); lalit.root.rotation.z = 0; L.onpointerdown = L.onpointermove = L.onpointerup = L.onpointercancel = null; },
  };
}
