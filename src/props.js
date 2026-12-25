// Vehicles and places, all built from simple shapes.
import { box, ball, cyl, dome, ring, ext, pill, group, live, bake, still, sign, glow, newWorld } from './stage.js';

const GLASS = 0x2f4a60, DARK = 0x20262e, CHROME = 0xdfe6ea;

// ---------- vehicles (drive towards +x) ----------
const wheel = (g, x, z, r) => {
  const w = live(group(g)); w.name = 'wheel'; w.position.set(x, r, z); w.userData.r = r;
  cyl(r, r, .16, 0x17191c, 0, 0, 0, w, 20).rotation.x = Math.PI / 2; cyl(r * .58, r * .58, .175, CHROME, 0, 0, 0, w, 14).rotation.x = Math.PI / 2;
  for (const a of [0, 1.05, 2.1]) box(r * 1.05, r * .16, .19, 0x8d979e, 0, 0, 0, w).rotation.z = a; bake(w);
};
const wheels = (g, xs, z, r) => xs.forEach(x => { wheel(g, x, z, r); wheel(g, x, -z, r); });
const lamps = (g, x, y, z, back) => { for (const s of [z, -z]) { ball(.085, glow(0xfff4c2), x, y, s, g, .5, 1, 1); ball(.07, glow(0xe2362b), back, y, s, g, .4, 1, 1); } };
// A simple driver, merged into the vehicle
const driver = (g, x, y, z, shirt, s = 1) => { const d = group(g); box(.34, .4, .36, shirt, 0, .2, 0, d); ball(.19, 0xa56a44, 0, .58, 0, d); dome(.205, 0x1b1412, -.02, .6, 0, d, .5); pill(.05, .25, shirt, .2, .26, .14, d).rotation.z = 1.2; pill(.05, .25, shirt, .2, .26, -.14, d).rotation.z = 1.2; d.position.set(x, y, z); d.scale.setScalar(s); };

const BUILD = {
  auto(g) {
    ext([[-.78, .28], [-.8, .85], [-.1, .85], [.0, .5], [.3, .48], [.42, .92], [.62, .9], [.8, .5], [.8, .3]], 1.04, 0x1f8a4c, 0, 0, 0, g);
    box(1.6, .07, 1.08, 0xf2c230, 0, .42, 0, g);
    ext([[-.82, .95], [-.8, 1.5], [-.62, 1.68], [.3, 1.68], [.5, 1.55], [.44, 1.5], [-.5, 1.5], [-.56, .95]], 1.08, 0xf7c81e, 0, 0, 0, g);
    for (const z of [-.48, .48]) { box(.05, .72, .05, DARK, .5, 1.2, z, g).rotation.z = .16; box(.05, .75, .05, DARK, -.12, 1.2, z, g); }
    box(.03, .5, .86, 0xa9d4e4, .52, 1.24, 0, g).rotation.z = .16; box(.4, .16, .84, 0x7a2f2f, -.42, .72, 0, g); box(.12, .5, .84, 0x7a2f2f, -.62, .98, 0, g);
    driver(g, .08, .56, 0, 0x9a8a5e, .82); ball(.1, glow(0xfff4c2), .83, .66, 0, g, .5, 1, 1); for (const z of [.4, -.4]) ball(.06, glow(0xe2362b), -.84, .6, z, g, .4, 1, 1);
    wheel(g, .55, 0, .21); wheel(g, -.5, .46, .21); wheel(g, -.5, -.46, .21);
    sign('AUTO', .4, .14, '#1f8a4c', -.1, .66, .53, g, '#ffe27a');
  },
  // Toon hatchback, after the Nissan Versa Note reference
  hatch(g, c = 0xe8543f) {
    ext([[-1.14, .28], [-1.16, .72], [-1.08, .88], [.5, .88], [1.05, .74], [1.16, .56], [1.14, .28]], 1.12, c, 0, 0, 0, g, .08);
    ext([[-1.08, .86], [-.94, 1.36], [-.75, 1.44], [.05, 1.44], [.68, .86]], .98, GLASS, 0, 0, 0, g, .05); box(.95, .09, 1, c, -.4, 1.5, 0, g); for (const z of [.5, -.5]) box(.07, .52, .05, c, -.25, 1.18, z, g);
    lamps(g, 1.2, .66, .4, -1.2); box(.05, .13, .5, DARK, 1.21, .46, 0, g); wheels(g, [-.72, .72], .5, .25);
  },
  // Long dark sedan, after the Audi A8 L reference
  sedan(g) {
    const c = 0x27405e; ext([[-1.2, .28], [-1.22, .66], [-1.1, .8], [-.55, .84], [.5, .84], [1.12, .72], [1.22, .54], [1.2, .28]], 1.14, c, 0, 0, 0, g, .07);
    ext([[-.98, .8], [-.6, 1.24], [.12, 1.26], [.62, .82]], .96, 0x121a22, 0, 0, 0, g, .05); box(.68, .07, .94, c, -.24, 1.31, 0, g); box(.05, .3, .42, CHROME, 1.27, .52, 0, g); box(.055, .22, .34, DARK, 1.275, .52, 0, g);
    lamps(g, 1.24, .66, .42, -1.26); for (const z of [.585, -.585]) box(1.9, .035, .02, CHROME, 0, .5, z, g); wheels(g, [-.76, .78], .52, .25);
  },
  // Open silver roadster, after the Mercedes 300 SL reference
  roadster(g) {
    const c = 0xd5dde2; ext([[-1.18, .28], [-1.2, .55], [-.95, .72], [-.62, .76], [-.55, .62], [0, .62], [.08, .78], [.7, .76], [1.12, .6], [1.2, .42], [1.16, .28]], 1.08, c, 0, 0, 0, g, .08);
    box(.5, .1, .8, 0xb23a2b, -.27, .66, 0, g); box(.12, .34, .8, 0xb23a2b, -.52, .82, 0, g); box(.03, .3, .86, 0xa9d4e4, .12, .98, 0, g).rotation.z = .4; box(.03, .03, .9, CHROME, .06, 1.13, 0, g);
    driver(g, -.28, .62, .2, 0xf4efe2, .78); for (const z of [.5, -.5]) { ball(.3, c, .74, .42, z, g, 1.15, .95, .4); ball(.3, c, -.72, .42, z, g, 1.15, .95, .4); }
    lamps(g, 1.18, .58, .4, -1.24); box(.05, .16, .6, DARK, 1.24, .4, 0, g); ball(.05, CHROME, 1.28, .42, 0, g); wheels(g, [-.74, .74], .5, .25);
  },
  bus(g) {
    const c = 0xcf3a2d; ext([[-2.5, .38], [-2.52, 2.2], [-2.4, 2.42], [2.3, 2.42], [2.5, 2.2], [2.52, .38]], 1.42, c, 0, 0, 0, g, .08);
    for (const z of [.72, -.72]) { for (let i = 0; i < 6; i++) box(.62, .62, .05, 0xbfe3ee, -2.05 + i * .74, 1.68, z, g); box(4.9, .12, .04, 0xffe9b8, 0, 1.12, z, g); box(4.9, .05, .04, 0xffe9b8, 0, .95, z, g); }
    box(.06, .85, 1.2, 0xbfe3ee, 2.56, 1.65, 0, g); box(.5, 1.5, .05, DARK, 2.18, 1.2, .735, g); box(.42, .6, .06, 0xbfe3ee, 2.18, 1.6, .74, g); lamps(g, 2.6, .72, .5, -2.6); box(.08, .14, 1.4, CHROME, 2.6, .45, 0, g);
    wheels(g, [-1.6, 1.55], .64, .33); sign('CITY 42  GROUND', 2.2, .3, '#1d2733', -.6, 2.2, .8, g, '#ffd257');
  },
  scooter(g) {
    ext([[-.62, .42], [-.6, .72], [-.1, .74], [0, .34], [.32, .32], [.42, .95], [.52, .93], [.5, .3], [-.3, .24]], .3, 0x3fa7b5, 0, 0, 0, g, .05); box(.55, .1, .28, DARK, -.3, .8, 0, g); box(.05, .05, .62, DARK, .42, 1.06, 0, g); ball(.08, glow(0xfff4c2), .54, .86, 0, g);
    driver(g, -.2, .8, 0, 0xe26d8f, .9); dome(.22, 0xf2c230, -.2, 1.33, 0, g, .55); wheel(g, -.48, 0, .2); wheel(g, .55, 0, .2);
  },
};
const LEN = { auto: 1.7, hatch: 2.4, sedan: 2.5, roadster: 2.4, bus: 5.2, scooter: 1.3 }, molds = new Map();
export function vehicle(kind, parent, paint) {
  const key = kind + (paint || ''); if (!molds.has(key)) { const m = group(null); BUILD[kind](m, paint); molds.set(key, bake(m)); }
  const g = live(molds.get(key).clone(true)); (parent || group()).add(g); const ws = []; g.traverse(o => o.name === 'wheel' && ws.push(o));
  return { g, kind, len: LEN[kind], roll(d) { ws.forEach(w => (w.rotation.z -= d / w.userData.r)); } };
}

// ---------- street furniture ----------
export function tree(x, z, s = 1) {
  const g = group(); g.position.set(x, 0, z); g.scale.setScalar(s); cyl(.1, .17, 1.5, 0x7a5230, 0, .75, 0, g, 8);
  ball(.75, 0x4f9a4b, 0, 1.95, 0, g); ball(.55, 0x5fae55, .5, 1.75, .2, g); ball(.55, 0x458c45, -.48, 1.8, -.1, g); ball(.45, 0x6dba5c, .05, 2.5, .1, g); return g;
}
export function lamp(x, z) { cyl(.05, .08, 3.6, 0x4a5764, x, 1.8, z, undefined, 8); box(.7, .07, .12, 0x4a5764, x + .3, 3.6, z); box(.3, .06, .14, glow(0xfff1b8), x + .5, 3.55, z); }
export function building(x, z, w, h, d, wall, { name, board = '#1d2733', roof = 0x8a5a44, awning } = {}) {
  const g = group(); g.position.set(x, 0, z); const f = d / 2;
  box(w, h, d, wall, 0, h / 2, 0, g); box(w + .25, .18, d + .25, roof, 0, h + .05, 0, g); box(w + .1, .25, .12, 0xcdbb94, 0, .12, f + .04, g);
  const cols = Math.max(2, Math.floor(w / 1.5)), rows = Math.floor((h - 2.7) / 1.35);
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) { const wx = (c + .5) * w / cols - w / 2, wy = 3.35 + r * 1.35; box(.8, .85, .08, 0xfff4e0, wx, wy, f + .02, g); box(.62, .68, .1, (r * 7 + c * 5) % 4 ? 0x4f7f9b : 0xffdf8c, wx, wy, f + .04, g); if ((r + c) % 3 === 0) box(.9, .28, .28, 0xdedbd2, wx, wy - .62, f + .16, g); }
  box(w * .34, 1.5, .1, 0x54382a, -w * .22, .85, f + .03, g); box(w * .38, 1.2, .1, 0x9fcadb, w * .22, 1.05, f + .03, g);
  if (awning) for (let i = 0, n = Math.round(w / .5); i < n; i++) box(w / n, .06, .9, i % 2 ? 0xffffff : awning, (i + .5) * w / n - w / 2, 1.98, f + .42, g).rotation.x = .32;
  if (name) sign(name, w * .92, Math.min(.85, w * .2), board, 0, 2.5, f + .09, g);
  cyl(.42, .42, .75, 0x22262b, w * .25, h + .5, 0, g, 12); return g;
}
export function cow(parent) {
  const g = live(group(parent)), body = group(g), head = live(group(g));
  box(1.15, .62, .58, 0xfaf5ea, 0, .86, 0, body); ball(.26, 0x8a5a38, -.2, 1.02, .16, body, 1.3, .9, .7); ball(.2, 0x8a5a38, .3, .9, .2, body, 1.1, 1, .6);
  for (const x of [-.4, .4]) for (const z of [-.18, .18]) { box(.15, .6, .15, 0xfaf5ea, x, .32, z, body); box(.16, .1, .16, 0x3a2c22, x, .06, z, body); } cyl(.025, .02, .6, 0xfaf5ea, -.62, .82, 0, body, 6).rotation.z = -.2; ball(.06, 0x3a2c22, -.68, .5, 0, body);
  head.position.set(.66, 1.12, 0); box(.36, .36, .34, 0xfaf5ea, .1, .05, 0, head); box(.2, .22, .3, 0xe7a9a0, .32, -.02, 0, head); for (const s of [-1, 1]) { ball(.035, 0x14100e, .25, .13, s * .12, head); cyl(.01, .04, .2, 0xe9dcc0, .06, .3, s * .13, head, 6).rotation.x = s * .5; box(.08, .1, .2, 0x8a5a38, 0, .14, s * .24, head); }
  box(.05, .16, .4, 0xd8402f, -.1, -.1, 0, head); bake(body); bake(head); return { g, head };
}
export function clouds(z = -60) { return still(() => { for (let i = 0; i < 9; i++) { const x = -70 + i * 17, y = 21 + (i * 7) % 11; for (const [dx, dy, r] of [[0, 0, 2.6], [2.4, -.4, 2], [-2.4, -.5, 1.9], [.9, 1.2, 1.8]]) { const b = ball(r, glow(0xffffff), x + dx, y + dy, z, undefined, 1.2, .72, .5); b.castShadow = false; } } }); }
export function teaStall(x, z) {
  const g = group(); g.position.set(x, 0, z); box(2, .95, .8, 0x2f8277, 0, .5, 0, g); box(2.1, .08, .95, 0xe8cf9f, 0, 1, 0, g); for (const s of [-.95, .95]) box(.07, 2.2, .07, 0x7a5230, s, 1.1, -.35, g);
  for (let i = 0; i < 6; i++) box(.38, .06, 1.4, i % 2 ? 0xffffff : 0xe5892a, -.95 + i * .38, 2.25, .1, g).rotation.x = .2; cyl(.14, .18, .24, 0xb8c2c8, -.6, 1.16, 0, g); cyl(.02, .04, .18, 0xb8c2c8, -.4, 1.2, 0, g, 6).rotation.z = -.9;
  for (let i = 0; i < 4; i++) cyl(.05, .04, .12, 0xc77a3a, .1 + i * .17, 1.1, .1, g, 8); sign('CHAI', 1.2, .42, '#d8402f', 0, .55, .42, g, '#ffe27a'); return g;
}
export function busShelter(x, z) {
  const g = group(); g.position.set(x, 0, z); ext([[-2, 0], [-1.95, .14], [1.95, .14], [2, 0]], 1.5, 0x2463b0, 0, 2.5, 0, g, .04); for (const s of [-1.8, 1.8]) { cyl(.06, .06, 2.5, 0x33475b, s, 1.25, -.55, g, 8); cyl(.06, .06, 2.5, 0x33475b, s, 1.25, .5, g, 8); }
  box(3.5, 1.5, .05, 0xa9d4e4, 0, 1.4, -.6, g); box(2.4, .1, .45, 0xe5a52a, 0, .55, -.3, g); for (const s of [-.9, .9]) box(.1, .5, .35, 0x33475b, s, .27, -.3, g); sign('BUS STOP', 2.8, .55, '#d8402f', 0, 2.95, .55, g); box(2.9, .62, .08, 0x33475b, 0, 2.95, .49, g);
}

// ---------- the road (task 4, and the bus and auto scenes). Lanes: z = 10, 8, market strip at 6, 4, 2, divider at 0, -2, -4 ----------
export function roadWorld() {
  newWorld(); clouds();
  still(() => {
    box(90, .1, 70, 0xa9c77a, 0, -.16, 0); for (const z of [9, 3, -3]) { box(90, .1, 4.05, 0x59646f, 0, -.04, z); for (let x = -40; x < 42; x += 2.6) box(1.3, .02, .1, 0xffffff, x, .015, z); for (const e of [1.95, -1.95]) box(90, .02, .07, 0xf4d16a, 0, .015, z + e); for (let i = 0; i < 6; i++) box(.34, .02, 3.5, 0xffffff, -5.6 + i * .62, .016, z); }
    box(90, .24, 1.95, 0x8fbf63, 0, 0, 0); box(90, .26, .12, 0xf2efe6, 0, 0, .95); box(90, .26, .12, 0xf2efe6, 0, 0, -.95); box(90, .22, 1.95, 0xd9c9a3, 0, -.02, 6); box(90, .22, 2.4, 0xd9c9a3, 0, -.02, 12.2); box(90, .22, 2.8, 0xd9c9a3, 0, -.02, -6.4); for (let i = 0; i < 46; i++) box(.03, .012, 1.9, 0xc4b288, i * 1.9 - 43, .095, 6);
    for (let x = -14; x < 15; x += 3.4) if (Math.abs(x - 1.8) > 1.6) { ball(.3, 0x5fae55, x, .3, 0, undefined, 1.3, .9, 1); ball(.08, 0xe26d8f, x + .1, .55, .2); ball(.08, 0xffd257, x - .2, .5, .22); }
    busShelter(0, -6.8); teaStall(6.4, -6.9); for (const [x, z, s] of [[-5, -7, 1], [10, -7, 1.1], [-12, -7, 1], [-9, 14.4, .9], [9.5, 14.4, 1], [16, 14.2, 1]]) tree(x, z, s); lamp(-7.5, -5.4); lamp(3.6, -5.4); lamp(12, -5.4);
    const row = [[-19, 6, 6.5, 0xe2b36a, 'BOOKS', 0x2463b0], [-12.4, 5.4, 5.4, 0x8fb0a8, 'SALON', 0xe26d8f], [-6.2, 5.6, 7.2, 0xd98a6a, 'MEDICAL', 0x2c8a55], [0, 5.6, 5.6, 0xf0d9a8, 'SWEETS', 0xe5892a], [6.4, 5.8, 7, 0x9cbcd0, 'XEROX', 0x2463b0], [12.8, 5.6, 5.4, 0xe2a36a, 'DOSA', 0xd8402f], [19, 5.6, 6.8, 0xb9a7cc, 'MOBILE', 0x8b4fa8]];
    row.forEach(([x, w, h, c, name, aw]) => building(x, -11.2, w, h, 4, c, { name, awning: aw }));
  });
}

// ---------- indoors ----------
export function bathroom() {
  newWorld({ top: '#d8f0ea', low: '#d8f0ea', fog: false }); const P = {}, T = [0xe9f6f2, 0xdff0eb, 0xf2faf7], B = [0x4fb0bb, 0x45a3ae, 0x5bbccb], back = -2.6, dx = -1.75;
  // one real tile at a time: blue below, white above, a yellow line between them
  const tiles = (put, from, to, low = 0) => { for (let i = 0, u = from + .25; u < to; i++, u += .5) for (let y = low + .25, k = 0; y < 4.2; y += .5, k++) { const c = y < 1.5 ? B : T; put(u, y, c[(i * 2 + k * 3 + ((i * k) % 2)) % 3]); } };
  still(() => {
    box(7.6, .1, 6, 0x5f958c, 0, -.06, -.1); for (let i = 0; i < 15; i++) for (let k = 0; k < 11; k++) box(.48, .02, .48, (i + k) % 2 ? 0xcfe5df : 0x86bdb3, -3.5 + i * .5, 0, -2.35 + k * .5);
    box(1.2, 4.4, .1, 0xc4dcd5, -3, 2.2, back - .06); box(4.9, 4.4, .1, 0xc4dcd5, 1.25, 2.2, back - .06); box(1.25, 1.9, .1, 0xc4dcd5, dx, 3.43, back - .06); for (const x of [-3.65, 3.65]) box(.1, 4.4, 6, 0xc4dcd5, x, 2.2, -.1);
    const flat = (u, y, c) => box(.48, .48, .04, c, u, y, back); tiles(flat, -3.6, -2.4); tiles(flat, -1.1, 3.5); tiles(flat, -2.4, -1.4, 2.5); for (const x of [-3.58, 3.58]) tiles((u, y, c) => box(.04, .48, .48, c, x, y, u), -2.6, 2.4);
    box(1.2, .09, .05, 0xffd257, -3, 1.5, back + .02); box(4.7, .09, .05, 0xffd257, 1.25, 1.5, back + .02); for (const x of [-3.56, 3.56]) box(.05, .09, 5, 0xffd257, x, 1.5, -.1);
    // door frame, and the bedroom behind it
    for (const s of [-1, 1]) box(.12, 2.6, .24, 0x6d4526, dx + s * .63, 1.3, back + .02); box(1.38, .14, .24, 0x6d4526, dx, 2.6, back + .02); box(3, 3, .1, glow(0xf3cf96), dx, 1.5, -5); box(3, 1.2, .12, glow(0x4f9a94), dx, .6, -4.98); box(3, .06, 2.4, 0xb9804f, dx, -.03, -3.8); box(.7, .9, .05, glow(0xd8604a), dx + .1, 1.9, -4.92);
    // shower corner with a curtain, bucket and mug
    box(1.7, .12, 1.5, 0xffffff, 2.7, .06, -1.85); cyl(.03, .03, 2.3, 0xb8c2c8, 2.6, 1.95, -2.5, undefined, 8); cyl(.24, .1, .12, 0xb8c2c8, 2.6, 3.05, -2.15); box(.06, .06, .4, 0xb8c2c8, 2.6, 3.12, -2.35); cyl(.025, .025, 1.7, 0xb8c2c8, 1.85, 3.2, -1.8, undefined, 8).rotation.x = Math.PI / 2; for (let i = 0; i < 6; i++) box(.1, 2.75, .13, i % 2 ? 0xf28f7c : 0xffe9d8, 1.85 + (i % 2) * .05, 1.8, -2.5 + i * .13);
    cyl(.27, .21, .45, 0xe5892a, 2.35, .34, -1.45); ring(.26, .02, 0xffffff, 2.35, .57, -1.45).rotation.x = Math.PI / 2; cyl(.1, .08, .16, 0xd8402f, 2.5, .62, -1.4); cyl(.3, .3, .85, 0xffffff, 3.25, 3.3, -2.2); cyl(.31, .31, .08, 0xd8402f, 3.25, 3, -2.2);
    // window, towel, shelf, plant, mat and slippers
    box(1.15, .95, .06, 0x8a5a34, .95, 3.05, back + .04); box(1, .8, .08, glow(0xaee3f7), .95, 3.05, back + .05); box(.05, .8, .1, 0x8a5a34, .95, 3.05, back + .06); cyl(.02, .02, .95, 0xb8c2c8, .95, 2.3, back + .12, undefined, 8).rotation.z = Math.PI / 2; box(.6, .85, .06, 0xd8604a, .9, 1.9, back + .12); box(.61, .08, .07, 0xffffff, .9, 1.62, back + .12);
    box(.9, .06, .28, 0x8a5a34, -3.05, 2.15, back + .16); [[0xe26d8f, .3], [0x2c8a55, .24], [0xf2c230, .34]].forEach(([c, h], i) => cyl(.07, .07, h, c, -3.3 + i * .25, 2.18 + h / 2, back + .16, undefined, 10)); box(.62, .72, .26, 0xffffff, -3.1, 1.02, back + .2); cyl(.29, .2, .42, 0xffffff, -3.1, .24, -2.02); cyl(.32, .32, .07, 0xf2efe6, -3.1, .48, -2);
    cyl(.55, .55, .04, 0xe26d8f, -.1, .03, -.75, undefined, 28).scale.z = .7; cyl(.4, .4, .045, 0xffd9e2, -.1, .032, -.75, undefined, 28).scale.z = .7; for (const x of [-1.05, -.82]) box(.16, .05, .34, 0x2463b0, x, .04, -1.5).rotation.y = .3;
    // the sink sits between him and us: we are the mirror
    box(2.6, .14, .55, 0xffffff, 0, .86, .62); box(2.5, .7, .4, 0x3fa7b5, 0, .45, .58); for (const x of [-.8, 0, .8]) box(.72, .56, .42, 0x5bbccb, x, .45, .58); cyl(.42, .34, .16, 0xdfeceb, 0, .91, .6); cyl(.36, .3, .05, 0xc4dcdb, 0, .99, .6); cyl(.035, .035, .3, 0xb8c2c8, .55, 1.05, .6, undefined, 8); cyl(.03, .03, .3, 0xb8c2c8, .42, 1.19, .6, undefined, 8).rotation.z = 1.4;
    cyl(.09, .08, .22, 0x3fa7b5, -.75, 1.04, .62); box(.3, .07, .1, 0xffffff, -1.05, .97, .66); box(.08, .08, .11, 0xd8402f, -.88, .97, .66); cyl(.06, .08, .24, 0xe5a52a, .95, 1.05, .6);
  });
  // the same blue door as in the bedroom, on a hinge. It opens into the bathroom
  P.door = live(group()); P.door.position.set(dx - .56, 0, back + .04); box(1.12, 2.5, .08, 0x3fa7b5, .56, 1.27, 0, P.door); for (const y of [.72, 1.82]) box(.8, .78, .1, 0x5bbccb, .56, y, 0, P.door); ball(.06, 0xf2c230, 1, 1.2, .08, P.door); box(.34, .04, .04, 0x6d4526, .56, 2.3, .07, P.door); box(.42, .8, .06, 0xffffff, .56, 1.86, .09, P.door); box(.42, .1, .07, 0x2463b0, .56, 1.6, .09, P.door); bake(P.door); P.door.rotation.y = -.3; return P;
}

// ---------- the ground ----------
export function cricketGround() {
  newWorld(); clouds(-55);
  still(() => {
    box(120, .1, 90, 0x74b552, 0, -.05, 0); for (let i = -6; i < 7; i++) box(4, .012, 80, 0x82c35d, i * 8, .005, 0); box(2.6, .03, 13, 0xe0c58e, 0, .015, -5); for (const z of [-10.6]) { for (const x of [-.18, 0, .18]) cyl(.035, .035, .9, 0xf8e8bb, x, .45, z, undefined, 8); box(.44, .04, .05, 0xf8e8bb, 0, .92, z); box(2, .02, .06, 0xffffff, 0, .035, z + 1); }
    for (let i = 0; i < 40; i++) { const a = i / 40 * Math.PI * 2; ball(.2, i % 2 ? 0xffffff : 0xd8402f, Math.cos(a) * 21, .12, Math.sin(a) * 17 - 5, undefined, 1.8, .7, .8); }
    // stands with a crowd, scoreboard, floodlights
    for (let r = 0; r < 4; r++) { box(30, .8, 1.4, r % 2 ? 0xdadfe2 : 0xc4ccd1, 0, .4 + r * .8, -25 - r * 1.4); for (let i = 0; i < 26; i++) if ((i * 7 + r * 3) % 5) { const c = [0xd8402f, 0xe5a52a, 0x2463b0, 0x2c8a55, 0xffffff, 0xe26d8f][(i * 5 + r) % 6]; box(.5, .6, .4, c, -14.4 + i * 1.15, 1.1 + r * .8, -25 - r * 1.4); ball(.2, 0xa56a44, -14.4 + i * 1.15, 1.6 + r * .8, -25 - r * 1.4); } }
    box(32, .3, 7, 0x2463b0, 0, 6.2, -28); for (const x of [-15, -5, 5, 15]) cyl(.12, .12, 6, 0xdadfe2, x, 3.1, -30, undefined, 8); sign('CRICKET GROUND', 14, 1.6, '#1f6b3f', 0, 7.3, -24.4);
    for (const x of [-20, 20]) { cyl(.18, .28, 13, 0x8d979e, x, 6.5, -22, undefined, 8); box(3.2, 2, .3, 0x4a5764, x, 13.4, -22); for (let i = 0; i < 6; i++) ball(.36, glow(0xfffbe0), x - 1 + (i % 3), 13 + Math.floor(i / 3) * .9, -21.8, undefined, 1, 1, .4); }
    box(5, 3, .3, 0x1d2733, -10, 3.4, -19.6); for (const x of [-12, -8]) cyl(.1, .1, 2, 0x33475b, x, 1, -19.6, undefined, 8); for (const [x, z] of [[-26, -18], [27, -16], [-28, -8], [29, -6], [-17, -24], [18, -25]]) tree(x, z, 1.8);
  });
}
export const bat = parent => { const g = live(group(parent)); box(.17, .62, .07, 0xe8c98c, 0, -.42, 0, g); cyl(.028, .028, .34, 0xd8402f, 0, .04, 0, g, 8); return bake(g); };
export const bottles = parent => { const g = live(group(parent)); box(.42, .08, .26, 0xe5892a, 0, -.36, 0, g); box(.03, .4, .03, 0xe5892a, .19, -.18, 0, g); box(.03, .4, .03, 0xe5892a, -.19, -.18, 0, g); for (const x of [-.12, 0, .12]) for (const z of [-.06, .06]) { cyl(.045, .045, .24, 0x8fd0ee, x, -.22, z, g, 8); cyl(.025, .025, .05, 0x2463b0, x, -.08, z, g, 8); } return bake(g); };

// ---------- things in the way on the road ----------
export function fruitCart(parent) { const g = live(group(parent)); box(1.5, .1, .8, 0x8a5a34, 0, .72, 0, g); for (const x of [-.5, .5]) for (const z of [-.42, .42]) cyl(.26, .26, .06, 0x33475b, x, .26, z, g, 16).rotation.x = Math.PI / 2; for (let i = 0; i < 15; i++) ball(.13, [0xe5892a, 0xf2c230, 0xd8402f][Math.floor(i / 5)], -.55 + (i % 5) * .27, .86, -.24 + Math.floor(i / 5) * .24, g); for (const x of [-.7, .7]) box(.05, 1.2, .05, 0x7a4e2b, x, 1.3, -.35, g); for (let i = 0; i < 5; i++) box(.32, .05, 1, i % 2 ? 0xffffff : 0x2c8a55, -.64 + i * .32, 1.92, 0, g); return bake(g); }
export function manhole(parent) { const g = live(group(parent)); cyl(.42, .42, .02, 0x14181d, 0, .03, 0, g, 24); ring(.42, .05, 0x8d979e, 0, .04, 0, g).rotation.x = Math.PI / 2; for (const x of [-.5, .5]) { cyl(.04, .17, .46, 0xe8652a, x, .25, .2, g); cyl(.09, .12, .1, 0xffffff, x, .27, .2, g); } return bake(g); }
export function barricade(parent) { const g = live(group(parent)); for (const x of [-.55, .55]) box(.07, .9, .3, 0x33475b, x, .45, 0, g); for (const y of [.45, .8]) for (let i = 0; i < 5; i++) box(.25, .2, .07, i % 2 ? 0xffffff : 0xd8402f, -.5 + i * .25, y, .03, g); ball(.09, glow(0xffb52e), 0, 1.02, 0, g); return bake(g); }
export function dog(parent, c = 0xc98f52) { const g = live(group(parent)); box(.55, .26, .24, c, 0, .42, 0, g); ball(.17, c, .36, .6, 0, g); box(.16, .09, .11, 0xe9c79a, .5, .55, 0, g); ball(.03, 0x14100e, .59, .58, 0, g); for (const z of [-.09, .09]) { cyl(.01, .05, .12, 0x8a5a34, .32, .77, z, g, 6); for (const x of [-.2, .2]) box(.07, .32, .07, c, x, .16, z, g); } cyl(.02, .03, .3, c, -.36, .6, 0, g, 6).rotation.z = .8; return bake(g); }

// ---------- the chai club, the evening before ----------
export function chaiClub() {
  newWorld({ top: '#2b2352', low: '#ef8a5b', night: true });
  still(() => {
    box(60, .1, 40, 0x8c7a6a, 0, -.05, 0); for (let i = -10; i < 11; i++) { box(.03, .012, 14, 0x75665a, i * 1.1, .005, 0); box(24, .012, .03, 0x75665a, 0, .005, i * .7); }
    [[-13, 0x6f5a86, 'BOOKS'], [-6.5, 0x8a5a6a, 'XEROX'], [0, 0x7a5a7c, 'DOSA'], [6.5, 0x5a6a8c, 'GYM'], [13, 0x8a6a5a, 'SALON']].forEach(([x, c, n], i) => building(x, -10, 6, 5.2 + (i * 3) % 4 * .8, 4, c, { name: n, awning: 0xd8604a })); for (const x of [-9, 9]) tree(x, -5, 1);
    // stall with shelf, stove and counter
    const g = teaStall(0, -3); g.scale.setScalar(1.5); box(3.6, 2.7, .12, 0x2f6f73, 0, 1.6, -4.1); for (const y of [1.75, 2.25]) { box(3.2, .06, .3, 0xd9a566, 0, y, -3.95); for (let i = 0; i < 11; i++) cyl(.07, .07, .24, [0xd8402f, 0xf2c230, 0x2c8a55, 0xe26d8f][i % 4], -1.4 + i * .28, y + .15, -3.95, undefined, 10); }
    sign('CHAI CLUB', 3.5, .72, '#d8402f', 0, 3.95, -2.35, undefined, '#ffe27a'); box(3.7, .88, .1, 0xffd257, 0, 3.95, -2.42);
    for (const x of [-5, 5]) cyl(.06, .09, 4, 0x4a3a44, x, 2, 1.2, undefined, 8); for (const [a, b] of [[-5, 0], [0, 5]]) for (let i = 0; i < 13; i++) { const k = i / 12, x = a + (b - a) * k, y = 3.95 - Math.sin(k * Math.PI) * .55, z = 1.2 - (a < 0 ? k : 1 - k) * 3.5; ball(.075, glow(i % 2 ? 0xffd257 : 0xffa94d), x, y, z); box(.42, .015, .015, 0x2b2030, x, y + .08, z); }
    // tables and low stools
    for (const [x, z] of [[0, 0], [-3.6, -1], [3.6, -1.1]]) { cyl(.52, .52, .06, 0x3fa7b5, x, .56, z, undefined, 28); cyl(.06, .06, .55, 0x33475b, x, .28, z); cyl(.28, .32, .05, 0x33475b, x, .03, z); for (const s of [-1, 1]) { cyl(.25, .29, .27, s > 0 ? 0xd8402f : 0xe5a52a, x + s * .95, .14, z); } cyl(.17, .17, .03, 0xffffff, x + .1, .61, z + .12); for (let i = 0; i < 4; i++) box(.12, .05, .08, 0xc98f52, x + .03 + (i % 2) * .13, .65, z + .06 + Math.floor(i / 2) * .1).rotation.y = i; }
    ball(.16, 0xd8402f, -1.5, .16, .9); box(.18, .85, .08, 0xe8c98c, 1.62, .45, .35).rotation.z = -.3; cyl(.03, .03, .34, 0xd8402f, 1.8, .98, .35).rotation.z = -.3;
  });
}
export const glass = parent => { const g = live(group(parent)); cyl(.05, .038, .12, 0xdfeef2, 0, -.02, .07, g, 12); cyl(.047, .036, .085, 0xb5682c, 0, -.03, .072, g, 12); return bake(g); };

// ---------- inside the auto, looking forward past the driver ----------
export function cabin() {
  const g = live(group()), f = group(g);
  box(.12, .2, 1.9, 0xf7c81e, .95, 2.02, 0, f); box(2.6, .06, 1.9, 0xe0b010, -.4, 2.13, 0, f); for (const z of [-.86, .86]) { box(.08, 1.3, .08, 0x20262e, .98, 1.45, z, f); box(2.4, .3, .08, 0x1f8a4c, -.3, .62, z, f); box(.07, 1.4, .07, 0x20262e, -.35, 1.4, z, f); } box(.34, .28, 1.8, 0x1f8a4c, .95, .82, 0, f); box(.3, .05, 1.8, 0x14181d, .88, .98, 0, f);
  for (let i = 0; i < 19; i++) ball(.03, [0xd8402f, 0xffffff, 0xffd257][i % 3], .88, 1.88 - Math.abs(Math.sin(i * .7)) * .05, -.8 + i * .09, f); cyl(.02, .02, .8, 0x20262e, .62, 1.1, -.2, f).rotation.x = Math.PI / 2; for (const z of [-.56, .16]) cyl(.035, .035, .14, 0x14181d, .62, 1.1, z, f).rotation.x = Math.PI / 2;
  box(.2, .2, .3, 0x33475b, .82, 1.1, .5, f); box(.03, .13, .4, 0x14181d, .8, 1.8, .42, f); box(.02, .1, .36, 0xbfe3ee, .78, 1.8, .42, f); ball(.06, 0xe5892a, .85, 1.04, -.62, f); bake(f);
  const m = sign('₹60', .24, .13, '#14181d', .71, 1.12, .5, g, '#ff6a4d'); m.rotation.y = -Math.PI / 2; return g;
}

// ---------- the evening: flowers and the cafe ----------
// One stem, head up, standing at y = 0
const BLOOM = {
  sunflower(g) { for (let i = 0; i < 11; i++) { const a = i / 11 * Math.PI * 2; ball(.052, i % 2 ? 0xffc81e : 0xffb400, Math.cos(a) * .1, .5 + Math.sin(a) * .1, .02, g, 1, 1, .45); } ball(.075, 0x4a2c14, 0, .5, .03, g, 1, 1, .6); },
  rose(g) { ball(.085, 0xc0281c, 0, .49, 0, g, 1, 1.05, 1); ball(.06, 0xd8402f, .02, .53, .025, g); ball(.04, 0x8f1d14, 0, .56, .02, g); },
  lily(g) { for (let i = 0; i < 6; i++) { const a = i * 1.05; ball(.055, 0xffffff, Math.cos(a) * .075, .5 + Math.sin(a) * .075, .02, g, 1, 1, .4); } ball(.03, 0xf2c230, 0, .5, .06, g); },
  plastic(g) { for (let i = 0; i < 5; i++) { const a = i * 1.257; ball(.055, 0xff5fd0, Math.cos(a) * .075, .5 + Math.sin(a) * .075, .02, g, 1, 1, .4); } ball(.045, glow(0x39ff9a), 0, .5, .05, g); },
  leaf(g) { for (const [x, y] of [[-.06, .34], [.07, .4], [-.05, .47], [.03, .54]]) ball(.07, 0x5fae55, x, y, 0, g, .7, 1.1, .3); for (const [x, y] of [[-.1, .5], [.1, .53], [0, .6]]) ball(.022, 0xffffff, x, y, .03, g); },
};
export function flower(kind, parent) { const g = live(group(parent)); cyl(.011, .013, .46, 0x3f8a3c, 0, .24, 0, g, 6); if (kind !== 'leaf') ball(.045, 0x4f9a4b, .045, .27, 0, g, 1.2, .5, .5); BLOOM[kind](g); return bake(g); }
export const SLOTS = [[0, 0, .3], [-.13, .1, .04], [.13, .08, -.03], [-.07, -.12, .12], [.1, -.12, .1], [0, .13, -.08], [0, -.02, .42]];                     // where each stem of a bouquet leans to: x, z, how far it comes out
// kinds: a list of flowers, or one name for a bunch of the same
export function bouquet(kinds = 'sunflower', parent) {
  const g = live(group(parent)), list = Array.isArray(kinds) ? kinds : Array(6).fill(kinds); cyl(.24, .05, .5, list.includes('plastic') ? 0xe26d8f : 0xc99a62, 0, .1, 0, g, 12); cyl(.075, .075, .05, 0xd8402f, 0, -.02, 0, g, 12);
  list.forEach((k, i) => { const [x, z] = SLOTS[i % 7], f = flower(k, g); f.position.set(x * .6, -.07, z * .6); f.rotation.set(z * 1.6, 0, -x * 1.6); }); if (list.length) for (const [x, z] of [[-.2, 0], [.2, 0], [0, .2], [0, -.2]]) ball(.07, 0x4f9a4b, x, .36, z, g, 1, .5, 1); else { cyl(.2, .045, .42, 0x8a653c, 0, .115, 0, g, 12); for (const [x, y, z, r] of [[.05, .2, .1, .5], [-.07, .13, .03, -.7]]) cyl(.01, .012, .3, 0x3f8a3c, x, y, z, g, 6).rotation.z = r; } return bake(g);      // nothing left: crumpled paper and two bare stems
}
export function flowerStall(x, z) {
  still(() => {
    box(3.9, .85, .9, 0x2c8a55, x, .43, z + .2); box(4, .08, 1, 0xfff4e0, x, .89, z + .2); for (const s of [-1.9, 1.9]) cyl(.05, .05, 2.6, 0x6d4526, x + s, 1.3, z + .1, undefined, 8); for (let i = 0; i < 8; i++) box(.52, .06, 1.6, i % 2 ? 0xffffff : 0xe26d8f, x - 1.82 + i * .52, 2.62, z + .2).rotation.x = .25;
    for (let i = 0; i < 9; i++) { const c = [0xc0281c, 0xffc81e, 0xffffff, 0xe26d8f][i % 4]; cyl(.17, .12, .4, 0x8d979e, x - 1.6 + i * .4, .2, z + .95, undefined, 10); for (let k = 0; k < 5; k++) ball(.08, c, x - 1.6 + i * .4 + Math.cos(k * 1.3) * .1, .5 + (k % 2) * .06, z + .95 + Math.sin(k * 1.3) * .1); }
    for (let i = 0; i < 10; i++) ball(.05, glow(i % 2 ? 0xffd257 : 0xffa94d), x - 1.8 + i * .4, 2.38, z + .95);
  }); sign('PHOOL WALA', 2.6, .48, '#7d2447', x, 3, z + .4, undefined, '#ffe27a');
}
export function cafe() {
  newWorld({ top: '#1f1b45', low: '#e0775a', night: true });
  still(() => {
    box(60, .1, 40, 0x6f5f66, 0, -.05, 0); for (let i = -9; i < 10; i++) for (let k = -5; k < 6; k++) if ((i + k) % 2) box(1, .012, 1, 0x7d6c72, i, .003, k); [[-13, 0x5a4a7c], [-6.6, 0x7a4a5e], [6.6, 0x4a5a80], [13, 0x7a5a5a]].forEach(([x, c], i) => building(x, -9, 6, 5.4 + (i % 2) * 1.2, 4, c, { name: ['MUSIC', 'BAKERY', 'BOOKS', 'GIFTS'][i], awning: 0x3fa7b5 })); building(0, -9, 6.6, 6, 4, 0x8a5a4a, { name: 'CAFE 7:30', board: '#d8402f', awning: 0xd8402f }); for (const x of [-9, 9]) tree(x, -4.5, 1);
    for (const x of [-5, 5]) cyl(.06, .09, 4, 0x33283c, x, 2, -2.2, undefined, 8); for (let i = 0; i < 25; i++) { const k = i / 24; ball(.07, glow(i % 2 ? 0xffd257 : 0xff9ab0), -5 + k * 10, 3.9 - Math.sin(k * Math.PI) * .7, -2.2); }
    for (const [x, z] of [[0, 0], [-3.7, -1.6], [3.7, -1.6]]) { cyl(.54, .54, .06, 0xfff4e0, x, .56, z, undefined, 28); cyl(.06, .06, .55, 0x33283c, x, .28, z); cyl(.28, .32, .05, 0x33283c, x, .03, z); for (const s of [-1, 1]) cyl(.25, .29, .27, 0xd8604a, x + s * .95, .14, z); cyl(.045, .045, .14, 0xffffff, x, .66, z, undefined, 10); ball(.03, glow(0xffd257), x, .76, z, undefined, .8, 1.5, .8); }
  });
}
