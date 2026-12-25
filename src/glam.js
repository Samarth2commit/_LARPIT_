// Ria's look: head, hair, eyes with real eyelids, lips, evening dress. people.js uses it for everyone with glam: 1. All in the space of the joint it is attached to.
import * as THREE from 'three';
import { ball, box, cyl, dome, ring, egg, strand, group, live, bake, glow } from './stage.js';
const GOLD = 0xf2c230, INK = 0x160d0b, UP = new THREE.Vector3(0, 1, 0);

export function glamBody(hips, chest, { skin, shirt, pants, trim, isRia }) {
  if (isRia) {
    cyl(.16, .189, .15, shirt, 0, .077, 0, chest, 32).scale.z = .77;
    cyl(.212, .162, .31, shirt, 0, .293, 0, chest, 32).scale.z = .78;
    ball(.20, shirt, 0, .425, 0, chest, 1.09, .36, .78);
    cyl(.065, .081, .15, skin, 0, .51, 0, chest);
    // A silk dupatta folds over one shoulder and crosses the embroidered bodice.
    const silk = 0x509fae;
    const sash = ball(.10, silk, .018, .294, .147, chest, .67, 2.62, .25);
    sash.rotation.z = -.52;
    strand([[.11,.50,.139],[.060,.417,.166],[-.013,.289,.170],[-.114,.103,.145]], .006, trim, chest);
    ball(.081, silk, .139, .445, 0, chest, .81, .73, 1.85);
    ball(.085, silk, .144, .248, -.135, chest, .8, 2.7, .26);
    strand([[-.107,.463,.102],[-.078,.437,.128],[0,.399,.154],[.075,.437,.126],[.106,.463,.101]], .007, trim, chest);
    const skirt = live(group(hips));
    // Cut the pleats into a continuous surface so folds meet cleanly at the waistband.
    const cloth = cyl(.193, .304, .385, shirt, 0, -.146, 0, skirt, 64);
    cloth.geometry = new THREE.CylinderGeometry(.193, .304, .385, 64, 1, true);
    const vertices = cloth.geometry.attributes.position;
    for (let i = 0; i < vertices.count; i++) {
      const x = vertices.getX(i), z = vertices.getZ(i);
      const angle = Math.atan2(x, z);
      const hem = vertices.getY(i) < 0;
      const fold = 1 - (hem ? .035 : .012) * (1 - Math.cos(16 * angle));
      vertices.setXYZ(i, x * fold, vertices.getY(i), z * fold * .85);
    }
    cloth.geometry.computeVertexNormals();
    cyl(.193, .201, .034, pants, 0, .035, 0, hips, 32).scale.z = .86;
    const border = cyl(.301, .306, .019, trim, 0, -.333, 0, skirt, 64);
    border.geometry = new THREE.CylinderGeometry(.301, .306, .019, 64, 1, true);
    border.scale.z = .85;
    return bake(skirt);
  }
  ball(.215, pants, 0, -.02, 0, hips, 1, .62, .76); const top = [[.158, .19, .16, .09], [.2, .158, .24, .29]]; for (const [a, b, h, y] of top) cyl(a, b, h, shirt, 0, y, 0, chest, 26).scale.z = .76;
  ball(.2, shirt, 0, .415, 0, chest, 1.08, .42, .76); cyl(.166, .166, .04, trim, 0, .175, 0, chest, 26).scale.z = .8; ball(.026, 0xfff0b0, 0, .175, .132, chest, 1, 1, .4);
  ball(.12, skin, 0, .468, .02, chest, 1.22, .5, .95); cyl(.062, .078, .16, skin, 0, .53, 0, chest); ring(.088, .0055, GOLD, 0, .515, .018, chest).rotation.x = 1.25; ball(.014, GOLD, 0, .484, .124, chest);
  const skirt = live(group(hips)); cyl(.2, .29, .42, pants, 0, -.19, 0, skirt, 28).scale.z = .84; cyl(.291, .295, .028, trim, 0, -.4, 0, skirt, 28).scale.z = .84; return bake(skirt);      // seen while she stands. Seated, the cloth over her legs is enough
}
export function glamHead(head, { skin, hair, shine, isRia }) {
  egg(.255, skin, 0, .25, 0, head); ball(.0185, skin, 0, .196, .238, head, 1.05, .85, 1); ball(.011, skin, 0, .235, .236, head, .8, 2.6, .8); for (const s of [-1, 1]) ball(.045, skin, s * .243, .23, 0, head, .6, 1.1, .8);
  for (const s of [-1, 1]) { ball(.036, isRia ? 0xe5a585 : 0xe0916f, s * .128, .172, .1885, head, 1.15, .55, .2).rotation.y = s * .5; if (!isRia) { ball(.018, GOLD, s * .256, .185, .03, head); ring(.03, .006, GOLD, s * .262, .145, .03, head).rotation.y = Math.PI / 2; ball(.01, 0xffe9a0, s * .262, .11, .03, head); } }
  if (!isRia) { for (const [x, y] of [[-.05, .2], [.056, .206], [-.078, .188], [.084, .19], [.022, .213]]) ball(.0036, 0xb4774e, x, y, .2405 - x * x * 3.1, head, 1, 1, .4); ball(.0058, INK, -.068, .128, .213, head, 1, 1, .5);      } // a few freckles, a beauty mark
  // hair: a high hairline, a side parting, long waves over one shoulder
  dome(.279, hair, 0, .262, -.02, head, .54).rotation.x = -.8; ball(.262, hair, 0, .2, -.085, head, 1.06, 1.22, .78); ball(.2, hair, 0, -.06, -.13, head, 1.12, 1.35, .6);
  const S = (list, r, c = hair) => strand(list, r, c, head);
  if (isRia) {
    // Flared tips frame the jaw while leaving both animated eyes visible.
    for (const side of [-1, 1]) {
      S([[side*.04,.51,.08],[side*.19,.44,.14],[side*.245,.31,.12],[side*.245,.17,.12],[side*.29,.09,.10],[side*.31,.06,.07]], .053);
      S([[side*.16,.46,-.04],[side*.25,.33,0],[side*.275,.17,-.015],[side*.24,.02,.025],[side*.20,-.025,.09]], .069);
      S([[side*.20,.44,.085],[side*.258,.32,.085],[side*.263,.17,.072],[side*.296,.09,.058]], .008, shine);
    }
    for (const side of [-1, 1]) {
      S([[side*.13,.47,.15],[side*.22,.39,.177],[side*.259,.255,.156],[side*.244,.14,.16],[side*.203,.07,.142],[side*.21,-.032,.114]], .031);
      S([[side*.05,.516,.116],[side*.155,.474,.165],[side*.231,.372,.153]], .007, shine);
    }
    S([[.095,.51,.10],[.035,.469,.19],[-.035,.413,.215],[-.107,.37,.215],[-.181,.335,.183]], .042);
    return;
  }
  S([[.03, .53, .06], [-.14, .5, .13], [-.245, .36, .11], [-.262, .18, .1], [-.225, .03, .12], [-.262, -.1, .13], [-.205, -.24, .165], [-.205, -.36, .16]], .07); S([[-.05, .5, -.02], [-.25, .36, .02], [-.29, .12, .01], [-.265, -.08, .03], [-.29, -.24, .07], [-.24, -.36, .09]], .078);
  S([[.03, .53, .06], [.17, .48, .14], [.25, .34, .1], [.265, .17, .07], [.232, .03, .07], [.268, -.1, .04], [.225, -.23, .02], [.235, -.33, .02]], .066); S([[.1, .5, -.03], [.27, .33, .01], [.285, .1, -.03], [.27, -.1, -.05], [.245, -.27, -.05]], .076); S([[.055, .535, .02], [-.02, .55, .08], [-.17, .485, .14], [-.24, .38, .14]], .05);
  if (shine) { S([[-.02, .545, .1], [-.17, .475, .195], [-.27, .33, .18], [-.3, .17, .15], [-.262, .03, .17], [-.302, -.1, .175], [-.24, -.24, .215], [-.23, -.33, .205]], .021, shine); S([[.07, .54, .08], [.2, .475, .165], [.285, .32, .13], [.308, .16, .1], [.27, .02, .105], [.302, -.11, .08], [.262, -.22, .05]], .019, shine); S([[-.2, .36, .2], [-.235, .2, .165], [-.2, .06, .175], [-.225, -.06, .185], [-.185, -.17, .2]], .014, shine); }
}
// s: -1 his left on the screen, 1 the other. A round eyeball in the head and a lid that turns around it, so she can look from under it, blink and wink
export function glamEye(e, s) {
  const R = .07; e.position.set(s * .097, .27, .172); e.rotation.set(.03, s * .2, s * .1); e.scale.set(1.2, 1, 1); ball(R, 0xfff8f2, 0, 0, 0, e);
  const cap = (r, c, part, x = 0, y = 0) => { const m = dome(r, c, 0, 0, 0, e, part); m.rotation.set(Math.PI / 2 - y, 0, -x, 'YXZ'); m.castShadow = false; return m; }; cap(R + .0008, 0x3d2612, .165); cap(R + .0014, 0xa8772f, .138); cap(R + .002, 0x0d0907, .072); cap(R + .0028, glow(0xffffff), .038, .16, .2); cap(R + .0028, glow(0xffe9c8), .02, -.17, -.2);
  const lid = e.lid = live(group(e)); dome(R + .0045, 0xb9705a, 0, 0, 0, lid, .5); ring(R + .0045, .0058, INK, 0, 0, 0, lid, Math.PI).rotation.x = Math.PI / 2; const dir = new THREE.Vector3();
  for (const [a, l] of [[.95, .042], [.78, .038], [.6, .032], [.4, .026], [.18, .021], [-.06, .017]]) { dir.set(Math.sin(a) * s * 1.2, .55, Math.cos(a) * .7).normalize(); const q = cyl(.0008, .0052, l, INK, Math.sin(a) * s * (R + .004), 0, Math.cos(a) * (R + .004), lid, 5); q.quaternion.setFromUnitVectors(UP, dir); q.position.addScaledVector(dir, l * .45); }
  bake(lid); return e;
}
export function glamBrow(b, s, hair) { strand([[-s * .045, -.007, .004], [-s * .012, .004, .008], [s * .018, .0085, .002], [s * .05, -.006, -.018]], .0078, 0x3a160c, b, true); }
// How far the lid is open for each mood, in radians above the middle of the eye
export const LID = { flirt: .1, tease: .24, happy: .42, calm: .34, cross: .2, angry: .3, sad: .22, shock: .85, shout: .6, sleep: -.55, foam: .4 }, SHUT = -.55;
export function glamLips(mouth, make, isRia) {
  const RED = isRia ? 0xb95b59 : 0xc02a44, LOW = isRia ? 0xdf8581 : 0xd64560; for (const n of ['smile', 'flat', 'frown', 'open']) mouth[n].clear();
  const lips = (g, w, up) => { g.position.set(0, .112, .226); strand([[-.05 * w, up, -.013], [-.024 * w, .0095, .001], [-.007, .0125, .004], [0, .0085, .005], [.007, .0125, .004], [.024 * w, .0095, .001], [.05 * w, up, -.013]], .0088, RED, g, true); strand([[-.047 * w, up - .001, -.012], [-.022 * w, -.0085, .002], [0, -.0125, .005], [.022 * w, -.0085, .002], [.047 * w, up - .001, -.012]], .0118, LOW, g, true); strand([[-.045 * w, up, -.008], [0, .0005, .0095], [.045 * w, up, -.008]], .0026, 0x7a1626, g, true); ball(.0055, 0xf5a3ad, .009, -.0125, .0155, g, 1.9, .5, .4); };
  lips(mouth.smile, 1.2, .013); lips(mouth.flat, .95, .001); lips(mouth.frown, .9, -.008); make('smirk', g => { lips(g, 1.08, .006); ball(.0075, RED, .057, .013, -.014, g, 1.2, .8, .5); if (!isRia) ball(.0055, 0xa85f42, .07, .02, -.02, g, .6, 1.5, .5); });
  mouth.open.position.set(0, .11, .226); ball(.026, 0x4a1016, 0, 0, -.002, mouth.open, 1.15, .95, .35); const o = ring(.027, .0085, RED, 0, 0, .001, mouth.open); o.scale.set(1.15, .95, 1); ball(.015, 0xffffff, 0, .0135, .003, mouth.open, 1.2, .4, .4);
}
export function glamArm(a, e, s, { skin, shirt, trim, isRia }) { a.position.x = s * .222; ball(.074, shirt, 0, -.01, 0, a, 1, 1, .95); cyl(.068, .056, .12, shirt, 0, -.07, 0, a); ball(.047, skin, 0, -.25, 0, a); cyl(.05, .046, .2, skin, 0, -.16, 0, a); cyl(.046, .036, .2, skin, 0, -.1, 0, e); ball(.05, skin, 0, -.245, 0, e, .85, 1.15, .7); if (isRia) { cyl(.061, .05, .18, shirt, 0, -.17, 0, a); cyl(.051, .042, .21, shirt, 0, -.10, 0, e); cyl(.043, .040, .021, shirt, 0, -.209, 0, e); } if (!isRia) for (const y of [-.17, -.188]) ring(.044, .006, GOLD, 0, y, 0, e).rotation.x = Math.PI / 2; for (const q of [-.02, 0, .02]) { pill3(skin, q, e); ball(.0085, 0xc02a44, q, -.312, .008, e, .8, 1.3, .7); } }
const pill3 = (skin, x, e) => ball(.0125, skin, x, -.292, .004, e, .9, 1.9, .9);
export function glamLeg(l, n, { skin, pants, shoe, isRia }) {
  if (isRia) {
    // Taper into a rounded knee shared by both sides of the animated joint.
    cyl(.092, .067, .27, pants, 0, -.14, 0, l, 24);
    ball(.067, pants, 0, -.278, 0, l);
    ball(.063, pants, 0, -.019, 0, n);
    cyl(.064, .043, .25, pants, 0, -.143, 0, n, 24);
    ball(.061, shoe, 0, -.281, .038, n, 1, .66, 1.88);
    box(.106, .019, .19, shoe, 0, -.318, .039, n);
    return;
  }
  cyl(.1, .118, .32, pants, 0, -.14, 0, l, 20); ball(.1, pants, 0, -.02, 0, l); cyl(.056, .04, .26, skin, 0, -.13, 0, n); box(.092, .045, .2, shoe, 0, -.3, .055, n).rotation.x = .2; cyl(.018, .011, .1, shoe, 0, -.305, -.04, n, 8);
}
