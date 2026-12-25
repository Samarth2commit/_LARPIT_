// The evening, task 4: five nails to hold the sole. Hit when the needle is in the green.
import { box, ball, cyl, ext, group, live, bake, still, newWorld, look, camera, puff, shake } from '../stage.js';
import { lalit } from '../people.js';
import { onPress, showPad } from '../input.js';
import { sfx } from '../audio.js';
import { buzz } from '../haptics.js';
import { later, award } from '../state.js';
import { tr } from '../lang.js';
const NAILS = 5, LOW = .62, HIGH = .82;
export default function (ctx) {
  newWorld({ fog: false }); lalit.root.visible = false; const L = ctx.layer, tall = camera.aspect < 1;
  still(() => { box(16, .1, 9, 0x8c7a6a, 0, -.6, 0); box(16, 7, .2, 0x7a5a7c, 0, 2, -4); box(5, .3, 2.4, 0x8a5a34, 0, -.16, 0); box(1, .5, .9, 0x6d4526, 0, .22, 0); cyl(.3, .26, .4, 0xd8402f, 2, .2, -.6); for (let i = 0; i < 6; i++) cyl(.02, .02, .3, 0xb8c2c8, 1.9 + (i % 3) * .1, .48, -.6 + (i % 2) * .1, undefined, 6); ball(.22, 0x20262e, -2, .12, -.5, undefined, 1.2, .5, 1); });
  const shoe = live(group()); shoe.position.set(0, .5, 0); ext([[-1.35, .75], [-1.4, .2], [-1, .05], [-.3, .1], [.3, .32], [1, .45], [1.35, .6], [1.4, .75]], .95, 0x5a3322, 0, 0, 0, shoe, .16); ext([[-1.42, .74], [-1.44, .84], [1.44, .84], [1.42, .74]], 1.02, 0xe5d9c0, 0, 0, 0, shoe, .03); bake(shoe);       // upside down, so the sole is on top
  const flap = live(group(shoe)); flap.position.set(-1.4, .86, 0); box(2.85, .12, 1.06, 0x3a2418, 1.42, .04, 0, flap); bake(flap); const heel = live(group(flap)); box(.8, .22, 1.04, 0x2a1a12, .42, .2, 0, heel); bake(heel);
  const nails = [...Array(NAILS)].map((_, i) => { const g = live(group(flap)); g.position.set(1.05 + i * .39, .1, .3); cyl(.028, .02, .3, 0xdfe6ea, 0, .15, 0, g, 8); cyl(.075, .075, .035, 0xdfe6ea, 0, .3, 0, g, 12); return bake(g); });
  const tool = live(group()); cyl(.05, .06, 1.5, 0xb9804f, .75, 0, 0, tool, 10).rotation.z = Math.PI / 2; box(.24, .5, .26, 0x6b7680, 0, 0, 0, tool); bake(tool);
  L.innerHTML = '<div class="gauge"><span></span><div class="meter"><u></u><em></em></div></div>'; const [text, meter] = L.firstChild.children, needle = meter.lastChild; showPad([['Hammer', 'Space']]);
  let n = 0, miss = 0, phase = 0, wait = .5, swing = 0, t = 0, k = 0;
  const strike = () => {
    if (wait > 0 || n === NAILS) return; swing = 1; wait = .38; const nail = nails[n];
    if (k >= LOW && k <= HIGH) { nail.position.y = -.17; n++; sfx('thud'); sfx('pick'); buzz('equip'); shake(.08); if (n === NAILS) { award('shoe', Math.max(3, 15 - miss * 2)); ctx.float('Good as new. Almost.', 'good'); later(1100, ctx.done); } }
    else { miss++; nail.rotation.z = k < LOW ? .5 : -.5; sfx('trip'); buzz('hit'); ctx.float(k < LOW ? 'Too soon! Bent nail' : 'Too late! Bent nail', 'warn'); later(260, () => (nail.rotation.z = 0)); }
  };
  const off = onPress(c => c === 'Space' && strike()); L.onpointerdown = strike; look(.5, tall ? 4 : 2.9, tall ? 5.6 : 3.9, 0, .75, 0);
  return {
    get peek() { return { k, n, miss, wait }; },
    update(dt) {
      t += dt; wait -= dt; swing = Math.max(0, swing - dt * 4); if (n < NAILS) phase += dt * (.62 + n * .09); const q = phase % 2; k = q < 1 ? q : 2 - q; needle.style.left = k * 97 + '%'; text.textContent = `${tr('Nails')}: ${n}/${NAILS}`;
      const open = .3 * (1 - n / NAILS); flap.rotation.z += (open - flap.rotation.z) * Math.min(1, dt * 12); const i = Math.min(n, NAILS - 1), x = -1.4 + 1.05 + i * .39; tool.position.set(x, 2 + open * (1 + i * .39) - Math.sin(swing * Math.PI) * .42, .3); tool.rotation.z = .5 - Math.sin(swing * Math.PI) * .5;
    }, destroy() { off(); L.onpointerdown = null; },
  };
}
