// Everyone in the game is one jointed low-poly person with different colours. Movement is written in code.
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { scene, box, ball, pill, ring, dome, cyl, sign, group, live, bake, glow, onNewWorld } from './stage.js';
import { glamBody, glamHead, glamEye, glamBrow, glamLips, glamArm, glamLeg, LID, SHUT } from './glam.js';

const S = Math.sin, C = Math.cos, pos = n => Math.max(0, n);
const JOINTS = ['hips', 'chest', 'head', 'al', 'ar', 'el', 'er', 'll', 'lr', 'kl', 'kr'];
const css = c => '#' + c.toString(16).padStart(6, '0');

// l = his left (+x), r = his right (-x). He faces +z, feet at y = 0, 1.75 tall.
export function person({ skin = 0xb97a50, shirt = 0x2463b0, trim = 0xffd257, pants = 0x2b3644, hair = 0x1b1412, shoe = 0xf5f5f2, num = '', style = 'messy', cap = 0, glam = 0, shine = 0, specs = 0 } = {}, parent) {
  const root = group(parent), J = {};
  const j = (name, p, x, y, z = 0) => { const g = live(group(p)); g.position.set(x, y, z); return (J[name] = g); };
  const hips = j('hips', root, 0, .64), chest = j('chest', hips, 0, .04), head = j('head', chest, 0, glam ? .535 : .5);
  const look = { skin, shirt, trim, pants, hair, shoe, shine, isRia: style === 'ria' }, skirt = glam ? glamBody(hips, chest, look) : null;
  if (look.isRia) head.scale.set(.88, .92, .90);
  if (!glam) { box(.42, .2, .29, pants, 0, .01, 0, hips); box(.47, .5, .32, shirt, 0, .24, 0, chest); box(.475, .05, .325, trim, 0, .06, 0, chest); cyl(.1, .12, .1, skin, 0, .5, 0, chest); }
  if (num) { sign(num, .2, .24, css(shirt), 0, .27, .163, chest); sign(num, .28, .32, css(shirt), 0, .27, -.163, chest).rotation.y = Math.PI; }
  // head
  if (glam) glamHead(head, look); else {
  ball(.26, skin, 0, .25, 0, head, 1, 1.02, .95); ball(.055, skin, -.255, .23, 0, head); ball(.055, skin, .255, .23, 0, head); ball(.032, skin, 0, .2, .25, head);
  dome(.283, hair, 0, .25, -.012, head, .53).rotation.x = -.42;
  if (cap) { dome(.295, cap, 0, .28, 0, head, .45); const b = cyl(.17, .17, .025, cap, 0, .34, .24, head); b.scale.z = 1.15; b.rotation.x = .12; }
  else if (style === 'messy') [[0, .52, .1, .5], [-.12, .5, .09, .9], [.13, .5, .06, -.5], [-.07, .53, -.05, .3], [.08, .53, -.08, -.6], [0, .49, -.17, .2], [-.18, .45, -.05, 1.2], [.19, .44, -.03, -1.1]].forEach(([x, y, z, r]) => cyl(.004, .075, .17, hair, x, y, z, head, 7).rotation.set(z > 0 ? .7 : -.4, 0, r));
  else if (style === 'waves') {                                              // long loose waves, parted on one side, over one shoulder
    ball(.27, hair, 0, .17, -.1, head, 1.08, 1.3, .74); for (const [x, y, z, r] of [[-.24, .2, .05, .085], [-.265, .06, .05, .085], [-.24, -.08, .07, .09], [-.2, -.21, .1, .085], [-.16, -.32, .13, .065], [.25, .2, .03, .075], [.265, .06, 0, .08], [.25, -.08, -.03, .08], [.22, -.2, -.05, .07]]) ball(r, hair, x, y, z, head, 1, 1.15, .9);
    ball(.15, hair, .1, .455, .12, head, 1.25, .5, .75).rotation.z = -.35; ball(.09, hair, -.13, .44, .15, head, 1, .55, .7).rotation.z = .6;
  } else if (style === 'bun') ball(.13, hair, 0, .5, -.16, head);
  else if (style === 'long') { ball(.25, hair, 0, .16, -.11, head, 1.08, 1.35, .72); for (const x of [-.235, .235]) pill(.055, .24, hair, x, .12, -.02, head); }
  else dome(.29, hair, 0, .29, .02, head, .4).rotation.x = -.1;
  }
  if (specs) { for (const x of [-.095, .095]) ring(.062, .009, specs, x, .26, .25, head); box(.06, .012, .012, specs, 0, .265, .258, head); for (const x of [-.2, .2]) box(.012, .012, .16, specs, x * 1.12, .27, .17, head).rotation.y = x * 1.6; }
  const eyes = [-.095, .095].map(x => { const e = live(group(head)); if (glam) return glamEye(e, Math.sign(x)); e.position.set(x, .26, .228); ball(.036, 0x14100e, 0, 0, 0, e, 1, 1.4, .5); ball(.011, glow(0xffffff), .012, .02, .017, e).castShadow = false; return e; });
  const brows = [-1, 1].map(s => { const b = live(group(head)); b.position.set(s * .098, .36, glam ? .218 : .213); glam ? glamBrow(b, s, hair) : box(.1, .024, .03, hair, 0, 0, 0, b); return b; });
  const mouth = {}, lip = 0x5d1f1a, m = (n, f) => { const g = live(group(head)); g.position.set(0, .125, .222); f(g); g.visible = false; mouth[n] = g; };
  m('smile', g => (ring(.055, .011, lip, 0, .03, 0, g, Math.PI).rotation.z = Math.PI)); m('flat', g => box(.09, .02, .02, lip, 0, 0, 0, g));
  m('frown', g => ring(.05, .011, lip, 0, -.02, 0, g, Math.PI)); m('open', g => { ball(.05, lip, 0, 0, 0, g, 1.1, 1, .4); ball(.03, 0xd8606a, 0, -.02, .008, g, 1.1, .6, .5); });
  if (glam) glamLips(mouth, m, look.isRia);
  m('foam', g => [[0, 0, .05], [-.05, .01, .035], [.05, .012, .035], [.02, -.045, .032], [-.03, -.04, .028]].forEach(([x, y, r]) => ball(r, 0xffffff, x, y, .01, g)));
  // limbs
  for (const [k, s] of [['l', 1], ['r', -1]]) {
    const a = j('a' + k, chest, s * .275, .41), e = j('e' + k, a, 0, -.25), l = j('l' + k, hips, s * .115, 0), n = j('k' + k, l, 0, -.28);
    if (glam) { glamArm(a, e, s, look); glamLeg(l, n, look); } else {
    pill(.082, .12, shirt, 0, -.07, 0, a); pill(.06, .16, skin, 0, -.16, 0, a); pill(.057, .15, skin, 0, -.11, 0, e); ball(.075, skin, 0, -.25, 0, e);
    pill(.098, .18, pants, 0, -.13, 0, l); pill(.085, .17, pants, 0, -.12, 0, n); box(.17, .13, .31, shoe, 0, -.295, .05, n); box(.175, .04, .32, trim, 0, -.34, .05, n); }
    J['h' + k] = live(group(e)); J['h' + k].position.y = -.25;                       // hands: attach things here
  }
  [...JOINTS.map(n => J[n]), ...eyes, ...brows, ...Object.values(mouth)].forEach(bake);
  const rig = {
    root, J, clip: 'idle', speed: 1, t: Math.random() * 9, blink: 2, winking: 0, mood: '', fresh: true, talkFor: 0, reach: null, reachL: null,
    face(mood) {
      if (this.mood === mood) return this; this.mood = mood;
      const [tilt, y, mo] = { happy: [0, .365, 'smile'], calm: [0, .36, 'flat'], sad: [-.3, .365, 'frown'], cross: [.35, .345, 'flat'], angry: [.55, .33, 'frown'], shout: [.55, .335, 'open'], shock: [-.15, .4, 'open'], foam: [0, .37, 'foam'], sleep: [-.1, .35, 'flat'], flirt: [-.12, .372, glam ? 'smirk' : 'smile'], tease: [-.05, .372, 'smile'] }[mood];
      brows.forEach((b, i) => { b.rotation.z = (i ? 1 : -1) * tilt; b.position.y = y + (mood === 'flirt' && i ? .016 : 0) + (glam ? .016 : 0); }); this.mouth = mo; for (const n in mouth) mouth[n].visible = n === mo; return this;
    },
    wink() { this.winking = .45; return this; },
    talk(sec) { this.talkFor = sec; return this; },
    play(name, speed = 1) { this.speed = speed; if (this.clip !== name) { this.clip = name; this.t = 0; } return this; },
    update(dt) {
      this.t += dt * this.speed; const p = (CLIPS[this.clip] || CLIPS.idle)(this.t), k = this.fresh ? 1 : 1 - Math.exp(-dt * 20); this.fresh = false;
      for (const n of JOINTS) { const r = J[n].rotation, q = p[n] || [0, 0, 0]; r.x += (q[0] - r.x) * k; r.y += ((q[1] || 0) - r.y) * k; r.z += ((q[2] || 0) - r.z) * k; }
      hips.position.y += (.64 + (p.lift || 0) - hips.position.y) * k;
      this.blink -= dt; if (this.blink < -.12) this.blink = 1.5 + Math.random() * 3;
      if (this.talkFor > 0) { this.talkFor -= dt; const o = this.talkFor > 0 && S(this.t * 23) + S(this.t * 13) > -.3; for (const n in mouth) mouth[n].visible = n === (o ? 'open' : this.mouth === 'open' ? 'flat' : this.mouth); if (this.talkFor <= 0) for (const n in mouth) mouth[n].visible = n === this.mouth; }
      if (this.reach) solveArm(J, this.reach); if (this.reachL) solveArm(J, this.reachL, 'l');
      this.winking -= dt; if (glam) { eyes.forEach((e, i) => { const open = (i && this.winking > 0) || this.blink < 0 ? SHUT : LID[this.mood] ?? .4; e.lid.rotation.x += (-open - e.lid.rotation.x) * Math.min(1, dt * 26 + (dt ? 0 : 1)); }); if (look.isRia) {
        // Carry the cloth over both thighs as she takes her seat.
        const bend = THREE.MathUtils.clamp(-(J.ll.rotation.x + J.lr.rotation.x) / 2, 0, 1.5);
        skirt.rotation.x = -bend * .82;
        skirt.scale.z = 1 - .32 * bend;
      } else skirt.visible = J.ll.rotation.x > -.8; }
      else eyes.forEach((e, i) => (e.scale.y = this.mood === 'sleep' || (i && this.winking > 0) ? .12 : this.mood === 'shock' ? 1.3 : this.blink < 0 ? .12 : this.mood === 'flirt' ? .74 : 1));
    },
  };
  return rig.face('happy');
}

// Bends an arm (right, or 'l' for left) so that the hand lands exactly on a point in the world.
const Q = new THREE.Quaternion(), Q2 = new THREE.Quaternion(), A = new THREE.Vector3(), B = new THREE.Vector3();
function solveArm(J, target, s = 'r') {
  const up = J['a' + s], low = J['e' + s];
  J.chest.updateWorldMatrix(true, false); A.copy(target); J.chest.worldToLocal(A).sub(up.position); const d = Math.min(.49, Math.max(.08, A.length())); A.normalize();
  const bend = Math.PI - Math.acos((.125 - d * d) / .125); B.set(0, -.25 - .25 * C(bend), .25 * S(bend)).normalize();
  up.quaternion.setFromUnitVectors(B, A).premultiply(Q2.setFromAxisAngle(A, s === 'l' ? .9 : -.9)); low.quaternion.copy(Q.setFromAxisAngle(B.set(1, 0, 0), -bend));
}
const stride = (t, f, a, bend) => {
  const k = S(t * f), c = C(t * f);
  return { ll: [-k * a], lr: [k * a], kl: [.15 + bend * pos(c)], kr: [.15 + bend * pos(-c)], al: [k * a, 0, .12], ar: [-k * a, 0, -.12], lift: Math.abs(c) * .045 * a };
};
const CLIPS = {
  idle: t => ({ lift: S(t * 2.4) * .008, al: [0, 0, .14], ar: [0, 0, -.14], el: [-.2], er: [-.2], head: [0, S(t * .8) * .12] }),
  walk: t => ({ ...stride(t, 7, .5, .6), el: [-.3], er: [-.3], chest: [.12] }),
  tired: t => ({ ...stride(t, 6, .4, .4), el: [-.2], er: [-.2], chest: [.5 + S(t * 9) * .05], head: [-.25, 0, S(t * 3) * .2] }),
  run: t => ({ ...stride(t, 12, .95, 1.25), el: [-1.5], er: [-1.5], chest: [.22, S(t * 12) * .12] }),
  hail: t => ({ ...stride(t, 12, .95, 1.25), el: [-1.5], ar: [0, 0, -2.7 + S(t * 14) * .3], er: [0], chest: [.12] }),
  jump: () => ({ ll: [-1.2], kl: [1.5], lr: [.5], kr: [1], al: [0, 0, 2.5], ar: [0, 0, -2.5], chest: [.15] }),
  fall: t => ({ al: [0, 0, 1.6 + S(t * 14) * .6], ar: [0, 0, -1.6 + S(t * 14) * .6], ll: [S(t * 14) * .8], lr: [-S(t * 14) * .8], kl: [.6], kr: [.6], head: [-.2] }),
  brush: t => ({ ar: [-1.72, 0, .55 + S(t * 16) * .13], er: [-.85 + S(t * 16) * .1], al: [-.5, 0, .1], el: [-.7], head: [.04, .05, S(t * 8) * .05], lift: S(t * 16) * .006 }),
  cheer: t => ({ al: [0, 0, 2.7 - S(t * 10) * .3], ar: [0, 0, -2.7 + S(t * 10) * .3], kl: [.3 * pos(S(t * 6))], kr: [.3 * pos(S(t * 6))], lift: Math.abs(S(t * 6)) * .2 }),
  sit: t => ({ ll: [-1.5, 0, .1], lr: [-1.5, 0, -.1], kl: [1.4], kr: [1.4], al: [-.4, 0, .15], ar: [-.4, 0, -.15], el: [-.6], er: [-.6], lift: S(t * 2) * .005 }),
  sleep: t => ({ al: [-.4, 0, .5], ar: [0, 0, -2.4], er: [-.5], ll: [-.25, 0, .2], kl: [.6], chest: [S(t * 2) * .02], head: [0, .3] }),
  wave: t => ({ ar: [0, 0, -2.5 + S(t * 9) * .35], er: [0, 0, S(t * 9) * .3], al: [0, 0, .14], el: [-.2], head: [0, 0, .08] }),
  point: t => ({ ar: [-1.45 + S(t * 7) * .06, 0, 0], al: [0, 0, .5], el: [-1.7], chest: [-.05 + S(t * 14) * .03] }),
  laugh: t => ({ chest: [.3 + S(t * 16) * .07], head: [-.35 + S(t * 16) * .08], al: [-.7, 0, -.35], ar: [-.7, 0, .35], el: [-1.4], er: [-1.4], lift: S(t * 16) * .012 }),
  carry: t => ({ ...stride(t, 6, .35, .4), al: [0, 0, .2], ar: [0, 0, -.2], el: [-.1], er: [-.1], chest: [.18], head: [.1] }),
  // seated at the chai club: talk with one hand, sip with the other
  chai: t => { const sip = pos(S(t * .9)) ** 6; return { ll: [-1.5, 0, .12], lr: [-1.5, 0, -.12], kl: [1.45], kr: [1.45], ar: [-.75 - sip * .5, 0, -.1 + sip * .25], er: [-.9 - sip * 1.1], al: [-.55 + S(t * 3) * .1, 0, .2], el: [-.7], chest: [.06 + S(t * 2) * .02], head: [-sip * .15, S(t * .7) * .1] }; },
  chat: t => ({ ll: [-1.5, 0, .12], lr: [-1.5, 0, -.12], kl: [1.45], kr: [1.45], ar: [-.75, 0, -.1], er: [-.9], al: [-1.1 + S(t * 6) * .25, 0, .35 + S(t * 4.2) * .2], el: [-.9 + S(t * 6) * .3], chest: [.12 + S(t * 6) * .03], head: [S(t * 6) * .06, S(t * 2.2) * .12] }),
  drive: t => ({ ll: [-1.5, 0, .1], lr: [-1.5, 0, -.1], kl: [1.4], kr: [1.4], al: [-1.15, 0, .12], ar: [-1.15 + S(t * 5) * .03, 0, -.12], el: [-.35], er: [-.35], head: [0, S(t * .6) * .15] }),
  callbed: t => ({ al: [-.4, 0, .5], ar: [-.3, 0, -.9], er: [-2.3, 0, .5], ll: [-.25, 0, .2], kl: [.6], chest: [S(t * 2) * .02], head: [0, .25] }),
  flop: t => ({ al: [0, 0, 2.4], ar: [0, 0, -2.2], ll: [S(t * 11) * .25], lr: [-S(t * 11) * .25], kl: [.35 + .3 * pos(S(t * 11))], kr: [.35 + .3 * pos(-S(t * 11))], head: [-.45] }),
  scramble: t => ({ ...stride(t, 17, 1.05, 1.4), al: [-1.5 + S(t * 17) * .8, 0, .3], ar: [-1.5 - S(t * 17) * .8, 0, -.3], el: [-.4], er: [-.4], chest: [.6, S(t * 17) * .2], head: [-.45], lift: -.12 + Math.abs(S(t * 17)) * .07 }),
  search: t => ({ chest: [.85 + S(t * 9) * .06, S(t * 7) * .16], head: [-.1, S(t * 7) * .3], al: [-1.35 + S(t * 15) * .45, 0, .1], ar: [-1.35 - S(t * 15) * .45, 0, -.1], el: [-.5], er: [-.5], ll: [-.35], lr: [-.35], kl: [.55], kr: [.55], lift: -.05 }),
  show: t => ({ ar: [0, 0, -2.85 + S(t * 6) * .06], er: [0], al: [0, 0, .5], el: [-1.6], head: [-.25, -.25], lift: Math.abs(S(t * 7)) * .05 }),
  // seated, her cheek on her hand, looking up with her head to one side
  coy: t => ({ ll: [-1.5, 0, .12], lr: [-1.5, 0, -.12], kl: [1.45], kr: [1.45], ar: [-1.05, 0, .28], er: [-1.95], al: [-.7, 0, .15], el: [-.75], chest: [.2, S(t * .8) * .05], head: [-.06 + S(t * 1.1) * .02, .16 + S(t * .8) * .06, .17] }),
  // standing: one hand on her hip, weight on one leg
  pose: t => ({ al: [.1, 0, .85], el: [-1.5, 0, -.9], ar: [0, 0, -.16], er: [-.25], hips: [0, 0, .07], chest: [.02, S(t * .9) * .05, -.1], ll: [0, 0, .05], lr: [-.12, 0, -.08], kr: [.22], head: [-.02, .1 + S(t * .8) * .05, .1], lift: S(t * 1.6) * .005 }),
  // the cafe
  menu: t => ({ ll: [-1.5, 0, .12], lr: [-1.5, 0, -.12], kl: [1.45], kr: [1.45], al: [-1.2, 0, -.05], ar: [-1.2, 0, .05], el: [-.75], er: [-.75], chest: [.04 + S(t * 1.4) * .015], head: [.05, S(t * .9) * .05] }),
  strum: t => ({ ll: [-1.35, 0, .18], lr: [-1.35, 0, -.18], kl: [1.35], kr: [1.35], al: [-1.0, 0, .55], el: [-1.0], ar: [-.55 + S(t * 11) * .13, 0, .2], er: [-1.35], chest: [.08, S(t * 2.7) * .06], head: [.12 + S(t * 5.4) * .06, .2, S(t * 2.7) * .1] }),
  tray: t => ({ ...stride(t, 6, .4, .5), ar: [-.9, 0, -.25], er: [-1.35], al: [S(t * 6) * .3, 0, .12] }), traystand: t => ({ ar: [-.9, 0, -.25], er: [-1.35], al: [0, 0, .12], lift: S(t * 2) * .006, head: [0, S(t) * .15] }),
  // a slap: the arm comes back, then the whole body turns into it
  slap: t => { const b = Math.min(1, t * 5), k = Math.min(1, pos(t - .3) * 7); return { ar: [-1.5, 0, -.5 + k * .6], er: [-.15], al: [.2, 0, .5], el: [-.6], chest: [0, -1 * b + 2.1 * k], hips: [0, -.2 * b + .5 * k], ll: [-.3 * k], lr: [.3 * k], kl: [.3 * k] }; },
  dizzy: t => ({ ll: [-1.45, 0, .35], lr: [-1.3, 0, -.4], kl: [.4], kr: [.2], al: [.5, 0, .7], ar: [-.5, 0, .5], er: [-2.3], chest: [-.1, S(t * 3) * .06, S(t * 4) * .08], head: [S(t * 4) * .14, 0, C(t * 4) * .18], lift: -.42 }),
  // cricket
  guard: t => ({ ll: [-.4, 0, .16], lr: [-.4, 0, -.16], kl: [.65], kr: [.65], al: [-.8 + S(t * 7) * .06, 0, -.4], ar: [-.8 + S(t * 7) * .06, 0, .4], el: [-.3], er: [-.3], chest: [.42], head: [-.3, -.55], lift: -.07 }),
  swing: t => { const k = Math.min(1, t * 4.5); return { ll: [-.5 * k, 0, .2], lr: [.35 * k, 0, -.2], kl: [.4], kr: [.5], al: [.5 - 3.1 * k, 0, -.45], ar: [.5 - 3.1 * k, 0, .45], el: [-.3], er: [-.3], chest: [.1 - .25 * k, -.7 + 1.5 * k], head: [-.35 * k, .2 - .5 * k] }; },
  bowl: t => ({ ll: [-1], kl: [.3], lr: [.6], kr: [.5], ar: [Math.min(1, t * 2.6) * 4.9, 0, -.1], er: [0], al: [-1.8 + Math.min(1, t * 3) * 2.2, 0, .3], chest: [Math.min(1, t * 2.6) * .55], head: [-.2] }),
  slide: () => ({ ll: [-1.45, 0, .1], lr: [-1.2], kl: [.15], kr: [.9], al: [.7, 0, .5], ar: [-.7, 0, -.4], el: [-.4], er: [-.4], chest: [-.55], head: [.45], lift: -.4 }),
  mirror: t => ({ al: [-.62, 0, .3], el: [-.5], ar: [0, 0, -.14], er: [-.25], chest: [.05], head: [S(t * 2) * .02, 0, S(t * 1.6) * .03] }),
  phonesit: t => ({ ...CLIPS.phone(t), ll: [-1.5, 0, .12], lr: [-1.5, 0, -.12], kl: [1.45], kr: [1.45] }),
  phone: t => ({ ar: [-.9, 0, -.5], er: [-2.1], al: [0, 0, .5], el: [-1.6], head: [S(t * 5) * .05, S(t * 1.3) * .15, .1] }),
};

// ---------- crowd: extra people who live in the current scene ----------
const folk = [];
export function extra(style, x, z, turn = 0, clip = 'idle', parent) { const p = person(style, parent); p.root.position.set(x, 0, z); p.root.rotation.y = turn; p.play(clip); folk.push(p); return p; }
export const LOOKS = {
  sam: { shirt: 0xd8402f, trim: 0xffffff, skin: 0x9c6040, cap: 0xd8402f, num: '1' },
  mate: { shirt: 0x8b4fa8, skin: 0xc68a5e, pants: 0xb9ad98, style: 'neat', trim: 0xffffff },
  a: { shirt: 0xe5a52a, skin: 0x8a5637, style: 'neat', trim: 0xffffff }, b: { shirt: 0x2c8a55, skin: 0xc68a5e, trim: 0xffffff },
  c: { shirt: 0xe26d8f, skin: 0xb0754c, style: 'bun', trim: 0xffffff }, d: { shirt: 0x3fa7b5, skin: 0xa56a44, cap: 0x23443a, trim: 0xffffff },
  ria: { shirt: 0x33458e, trim: 0xf1cc81, skin: 0xe7ae89, pants: 0x273663, hair: 0x19171e, shine: 0x393240, style: 'ria', shoe: 0xc69a54, glam: 1 }, kabir: { shirt: 0x2c8a55, trim: 0x1f6b3f, skin: 0xb97a50, pants: 0x20262e, style: 'neat', shoe: 0x5a3a22 },
  driver: { shirt: 0xb8935a, skin: 0x8a5637, style: 'neat', trim: 0xa07c48, pants: 0x6b5638 },
};
export function updatePeople(dt) { lalit.update(dt); folk.forEach(p => p.update(dt)); }

// ---------- Lalit ----------
const kit = person({ num: '5' }, null), night = person({ shirt: 0x9ed0c4, trim: 0xffffff, pants: 0x7fb3c9, shoe: 0xb97a50 }, null), home = person({ num: '5', style: 'neat' }, null), smart = person({ shirt: 0x1b3358, trim: 0xe5d9c0, pants: 0x6b5a48, shoe: 0x5a3322, style: 'neat' }, null), rigs = { kit, pyjama: night, date: smart, home }, root = new THREE.Group(); root.add(kit.root, night.root, smart.root, home.root); scene.add(root); night.root.visible = smart.root.visible = home.root.visible = false; let custom = false;
// The phone in his hand: seen only while he is on it
const mobiles = Object.values(rigs).map(q => { const g = live(group(q.J.er)); box(.085, .17, .022, 0x14181d, 0, 0, 0, g); box(.07, .145, .024, glow(0x8fe0ff), 0, 0, .002, g); g.position.set(.02, -.3, .07); g.rotation.x = .25; g.visible = false; return g; });
export const lalit = {
  root, rig: kit, clip: 'idle', mixer: null, actions: {}, current: null,
  wear(name) { const m = this.rig.mood; this.rig = rigs[name] || kit; for (const q of Object.values(rigs)) q.root.visible = !custom && this.rig === q; this.rig.fresh = true; this.rig.clip = ''; this.rig.face(m); this.rig.play(this.clip); },
  face(m) { this.rig.face(m); }, talk(s) { this.rig.talk(s); },
  play(name, speed = 1) {
    this.rig.play(name, speed); const same = this.clip === name; this.clip = name; if (!this.mixer) return;
    if (same && this.current) { this.current.timeScale = speed; return; }
    const want = { walk: ['walk', 'run'], tired: ['walk', 'run'], hail: ['run'], run: ['run', 'walk'], jump: ['jump', 'run'], fall: ['fall', 'idle'], brush: ['brush', 'idle'], cheer: ['cheer', 'celebrat', 'victory', 'jump', 'idle'], carry: ['walk'] }[name] || [name, 'idle'];
    const key = want.map(w => Object.keys(this.actions).find(k => k.includes(w))).find(Boolean) || Object.keys(this.actions)[0], next = this.actions[key]; if (!next) return;
    next.setLoop(/jump|fall/.test(name) ? THREE.LoopOnce : THREE.LoopRepeat); next.clampWhenFinished = true;
    if (next !== this.current) { next.reset().fadeIn(.15).play(); this.current?.fadeOut(.15); this.current = next; } next.timeScale = speed;
  },
  update(dt) { this.rig.update(dt); this.mixer?.update(dt); const on = /phone|callbed/.test(this.clip); for (const m of mobiles) m.visible = on; },
};
onNewWorld(() => { folk.length = 0; root.position.set(0, 0, 0); root.rotation.set(0, 0, 0, 'XYZ'); root.scale.set(1, 1, 1); root.visible = true; for (const r of [kit, night, smart, home]) { r.fresh = true; r.reach = r.reachL = null; r.talkFor = 0; r.J.hl.clear(); r.J.hr.clear(); }      // empty hands: the bat from the ground must not come along to the next place
  lalit.play('idle'); lalit.face('happy'); });

// After a day of cricket: hair standing up and dust on the face. Lies on top of any of his looks, piece by piece, so it can be combed and washed away.
export function mess(rig, hair = true, dust = true) {
  const g = live(group(rig.J.head)), tufts = [], dirt = [];
  if (hair) [[0, .52, .1, .5], [-.12, .5, .09, .9], [.13, .5, .06, -.5], [-.07, .54, -.05, .3], [.08, .54, -.08, -.6], [-.2, .45, 0, 1.2], [.2, .45, 0, -1.2], [0, .53, .02, -.1]].forEach(([x, y, z, r]) => { const q = live(group(g)); q.position.set(x, y - .05, z); q.rotation.set(z > 0 ? .6 : -.3, 0, r); cyl(.004, .07, .22, 0x1b1412, 0, .08, 0, q, 7); tufts.push(bake(q)); });
  if (dust) [[-.14, .17, .205, 1.3], [.15, .2, .2, 1.1], [.06, .4, .19, 1.2], [-.1, .4, .185, .9], [.03, .06, .19, 1]].forEach(([x, y, z, k]) => { const q = live(group(g)); q.position.set(x, y, z); q.rotation.y = x * 4; ball(.045, 0x5d3f26, 0, 0, 0, q, k, .7 * k, .35); ball(.03, 0x6d4a2c, .04, .025, 0, q, k, .8, .35); dirt.push(bake(q)); });
  return { tufts, dirt, remove: () => g.removeFromParent() };
}

// Optional: put your own character at public/models/lalit.glb and it replaces the built-in one.
(async () => {
  const url = 'models/lalit.glb', r = await fetch(url, { method: 'HEAD' }).catch(() => null);
  if (!r?.ok || r.headers.get('content-type')?.includes('html')) return;
  try {
    const { scene: m, animations } = await new GLTFLoader().loadAsync(url); m.updateMatrixWorld(true);
    console.info('lalit.glb clips:', animations.map(a => a.name));
    const b = new THREE.Box3().setFromObject(m), k = 1.75 / (b.max.y - b.min.y); m.scale.multiplyScalar(k); m.position.y -= b.min.y * k;
    m.traverse(o => { if (o.isMesh) { o.castShadow = true; o.frustumCulled = false; } });
    custom = true; kit.root.visible = night.root.visible = smart.root.visible = home.root.visible = false; root.add(m);
    if (animations.length) { lalit.mixer = new THREE.AnimationMixer(m); animations.forEach(a => (lalit.actions[a.name.toLowerCase()] = lalit.mixer.clipAction(a))); }
    const c = lalit.clip; lalit.clip = ''; lalit.play(c);
  } catch (e) { console.warn('Could not load lalit.glb, keeping the built-in Lalit', e); }
})();

// ---------- Sam's face for the phone and the suspicion meter ----------
export const faces = {};
export function takePortraits() {
  const r = new THREE.WebGLRenderer({ alpha: true, antialias: true, preserveDrawingBuffer: true }); r.setSize(160, 160);
  const s = new THREE.Scene(), cam = new THREE.PerspectiveCamera(26, 1, .1, 20), l = new THREE.DirectionalLight(0xfff0d8, 2.4); l.position.set(2, 3, 5);
  s.add(new THREE.HemisphereLight(0xffffff, 0xd0a070, 1.9), l); cam.position.set(.25, 1.5, 2.1); cam.lookAt(0, 1.4, 0);
  for (const [name, mood, skin] of [['happy', 'happy', 0x9c6040], ['doubt', 'cross', 0x9c6040], ['cross', 'angry', 0xa8543a], ['angry', 'shout', 0xbd3f2c]]) {
    const p = person({ ...LOOKS.sam, skin }, null).face(mood); p.update(0); s.add(p.root); r.render(s, cam); faces[name] = r.domElement.toDataURL(); s.remove(p.root);
  }
  for (const [name, mood] of [['ria', 'flirt'], ['riaCalm', 'calm'], ['riaCross', 'cross']]) { const p = person(LOOKS.ria, null).face(mood); p.update(0); s.add(p.root); r.render(s, cam); faces[name] = r.domElement.toDataURL(); s.remove(p.root); }
  r.dispose(); r.forceContextLoss();
}
