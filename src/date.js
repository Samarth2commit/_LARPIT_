// The evening after cricket: Ria calls, and Lalit had forgotten the date. Films, order of play and the two endings.
// Everything he does well gives points (G.date.pts). Below DATE.need she is sitting with someone else. No flower left in the paper: a slap, whatever the points say.
import { play, convo, caption, wide, idle, rest, seat } from './scenes.js';
import { bedroom } from './bedroom.js';
import { buzz, rumble } from './haptics.js';
import { look, camera, ring, box, ball, glow, live, group, bake, still, newWorld, puff, shake, sky } from './stage.js';
import { chaiClub, glass, roadWorld, vehicle, building, clouds, tree, lamp, dog, bouquet, flower, flowerStall } from './props.js';
import { cafeFront, cafeRoom, guests, serve } from './cafe.js';
import { hideRia } from './tasks/find.js';
import { street } from './tasks/run.js';
import { lalit, mess, extra, faces, LOOKS } from './people.js';
import { chatWith, closePhone } from './phone.js';
import { sfx, music, ambience } from './audio.js';
import { RULES, DATE, DATE_TASKS, RIA_CALL, MONEY_CALL, DATE_ENDINGS } from './data.js';
import { G, award, spend, datePoints, lateMin, timeText } from './state.js';
import { tr } from './lang.js';
const clamp = n => Math.max(0, Math.min(1, n)), part = (t, a, b) => clamp((t - a) / (b - a)), ease = k => k * k * (3 - 2 * k), mixN = (a, b, k) => a + (b - a) * k, $ = id => document.getElementById(id);

// The flowers he still has: some may lie in the market
const bunch = () => G.date.left ?? G.date.stems ?? (G.date.flower || 'sunflower');

// ---------- films ----------
function club() {
  chaiClub(); const r = lalit.root; lalit.wear('kit'); r.position.set(-.95, -.3, 0); r.rotation.y = 1.05; lalit.play('chat'); const sam = extra(LOOKS.sam, .95, 0, -1.05, 'chai'); sam.root.position.y = -.3; glass(sam.J.hr);
  extra(LOOKS.a, -4.4, -1.1, 1.2, 'chat').root.position.y = -.3; extra(LOOKS.c, -2.75, -1, -1.2, 'laugh'); return sam;
}
async function chai() {
  const sam = club(), w = wide(), c = convo(1.2, [['sam', 'Kya over tha bhai! Chai meri taraf se.', sam], ['lalit', 'Aaj ka din perfect hai. Kuch bhoola toh nahi?']]), ring = c.end + .3, c2 = convo(ring + 1.5, [['lalit', 'Ria?! Arre… aaj toh DATE thi!'], ['sam', 'Kaun hai?', sam], ['lalit', 'Koi nahi! Woh… hostel warden.']]);
  await play(c2.end + .4, 'That evening. Chai Club, again.', (t, once) => {
    c.tick(t, once); c2.tick(t, once); once('r1', ring, () => { sfx('ring'); buzz('ring'); lalit.play('phonesit'); r(); }); once('r2', ring + .9, () => sfx('ring')); once('sus', c2.L[1].a, () => sam.face('cross')); once('lie', c2.L[2].a, () => lalit.face('happy'));
    const k = ease(part(t, ring, ring + .5)), z = ease(part(t, 0, 2.5)); look(mixN(mixN(-2.5, .2, z), .5, k), mixN(mixN(2.8, 1.8, z), 1.45, k), mixN(mixN(7, 4.3, z), 2.5, k) * w, mixN(0, -.7, k), mixN(1.15, 1, k), mixN(-.8, 0, k));
  }); function r() { caption(''); lalit.face('shock'); }
}
function chaiIdle() { const sam = club(); sam.play('chat'); lalit.play('phonesit'); lalit.face('shock'); idle(() => { const w = wide(); look(w < 1.2 ? .6 : -.6, 1.6, 3.4 * w, w < 1.2 ? .5 : -.7, 1, 0); }); }
async function cabHome() {
  roadWorld(); const r = lalit.root, cab = vehicle('auto'), w = wide(), c = convo(.3, [['lalit', "Bhaiya, Boys' Hostel! Jaldi!"]]); lalit.play('wave'); lalit.face('shout'); r.position.set(1.1, .1, -5.4); const go = Math.max(2.1, c.end);
  await play(go + 2, '', (t, once) => {
    c.tick(t, once); const come = 1 - (1 - part(t, .1, 1.4)) ** 3, off = part(t, go + .3, go + 2); cab.g.position.set(mixN(-13, 1.1, come) + off * off * 16, 0, -4); cab.roll(come < 1 || off ? .12 : 0); if (t > go) rumble(.25 + off * .5); once('horn', .8, () => sfx('horn'));
    const k = part(t, go - .5, go); r.position.set(1.1, .1 + Math.sin(k * Math.PI) * .5, mixN(-5.4, -4.2, k)); r.scale.setScalar(1 - k * .5); once('hop', go - .5, () => lalit.play('jump')); once('in', go, () => { r.visible = false; sfx('door'); }); once('eng', go + .3, () => sfx('engine')); look(-1, 2, 1 + (w - 1) * 5, .9, .9, -4.6);
  });
}
// The ride home, seen from the back seat. The controller or phone shakes with the engine and the road.
async function ride() {
  const c = seat(), w = wide(); let x = 8; ambience(.8); await play(3.6, '', (t, once) => { const v = 5 + 6 * ease(part(t, 0, 1.4)) - 9 * ease(part(t, 2.9, 3.6)); x += v * .0166; c.at(x, t, v, 1); c.eye(t, Math.sin(t * .9) * .7 + (w > 1 ? .9 : 0)); once('h1', .7, () => sfx('horn')); once('eng', .1, () => sfx('engine')); once('h2', 2, () => sfx('horn')); once('br', 3, () => { sfx('drag'); shake(.1); }); }); ambience(0);
}
// The hostel from the street, with a real door
function hostel() {
  newWorld(); clouds(); still(() => { box(60, .1, 5, 0xd9c9a3, 0, -.05, -1.5); box(60, .1, 7, 0x59646f, 0, -.09, 4.5); box(60, .12, .2, 0xf2efe6, 0, 0, 1); for (let i = 0; i < 20; i++) box(1.4, .02, .1, 0xffffff, i * 3 - 28, -.03, 4.5); building(0, -6, 9, 7.4, 4, 0xe2b36a, { name: "BOYS' HOSTEL", board: '#1f6b3f' }); building(-9.5, -6, 7, 5.8, 4, 0x8fb0a8, { name: 'XEROX', awning: 0x2463b0 }); building(9.5, -6, 7, 6.4, 4, 0xd98a6a, { name: 'DOSA', awning: 0xd8402f }); box(1.5, 2.1, .12, glow(0xffdf9a), -1.98, 1.05, -3.93); for (const s of [-.85, .85]) box(.16, 2.3, .3, 0x6d4526, -1.98 + s, 1.15, -3.9); box(1.9, .18, .34, 0x6d4526, -1.98, 2.3, -3.9); box(2.2, .16, .8, 0xc9b78e, -1.98, .05, -3.5); tree(4.6, -2.6, .9); tree(-6, -2.6, 1); lamp(6.6, -.2); lamp(-7.6, -.2); });
  const door = live(group()); door.position.set(-2.72, 0, -3.82); box(1.46, 2.1, .08, 0x3fa7b5, .73, 1.12, 0, door); for (const y of [.65, 1.6]) box(1, .7, .1, 0x5bbccb, .73, y, 0, door); ball(.06, 0xf2c230, 1.3, 1.1, .08, door); return bake(door);
}
// Out of the auto, through the door, and into his room at full speed
async function rushIn() {
  let door = hostel(); const w = wide(), a = vehicle('auto'), r = lalit.root; lalit.wear('kit'); lalit.face('shout'); r.visible = false; const step = (t, n) => Math.floor(t * n) !== Math.floor((t - .017) * n);
  const quit = await play(2.7, '', (t, once) => {
    const come = 1 - (1 - part(t, 0, .6)) ** 2; a.g.position.set(mixN(-7, 1.2, come), 0, 2.2); a.roll(come < 1 ? .15 : 0); a.g.rotation.z = -.06 * Math.sin(part(t, .5, .9) * Math.PI); if (t < .9) rumble(.5 - t * .4); once('br', .5, () => { sfx('drag'); sfx('horn'); }); once('out', .75, () => { r.visible = true; lalit.play('jump'); sfx('jump'); });
    if (t > .75) { const h = part(t, .75, 1.1), k = part(t, 1.1, 2.15); r.position.set(mixN(mixN(1, .2, h), -1.98, k), Math.sin(h * Math.PI) * .5, mixN(mixN(1.7, .4, h), -4.3, k)); r.rotation.y = Math.atan2(-2.2, -4.7); } once('run', 1.1, () => { lalit.play('scramble'); buzz('step'); }); if (t > 1.1 && t < 2.1 && step(t, 9)) { sfx('step'); puff(r.position.x, .07, r.position.z, { n: 3, size: .09 }); }
    door.rotation.y = -1.7 * ease(part(t, 1.75, 1.95)) * (1 - ease(part(t, 2.25, 2.4))); once('open', 1.75, () => sfx('door')); once('gone', 2.15, () => (r.visible = false)); once('slam', 2.4, () => { sfx('thud'); shake(.22); buzz('hit'); puff(-2, .3, -3.4, { n: 12, size: .13, speed: 2 }); }); look(2.6, 2.5, 7.5 * w, -.8, 1.2, -2);
  }); if (quit) return;
  bedroom(true); lalit.wear('home'); const m = mess(lalit.rig), c = convo(1.15, [['lalit', 'Muh dhona, baal set. Ab shirt!']]); lalit.face('shock');
  await play(c.end + .35, '', (t, once) => {                                    // he slides in on the rug, looks left, looks right
    c.tick(t, once); const k = 1 - (1 - part(t, 0, .95)) ** 3; r.position.set(mixN(3, 0, k), 0, mixN(5.4, 1.2, k)); r.rotation.set(0, t < .95 ? -2.5 : .25 + Math.sin((t - .95) * 5) * .7 * (1 - part(t, 1.8, 2.6)), t < .95 ? Math.sin(t * 15) * .16 : 0, 'YXZ'); once('in', .02, () => { lalit.play('scramble'); sfx('door'); }); once('slip', .5, () => { lalit.play('fall'); sfx('whoosh'); }); if (t < .9 && step(t, 12)) puff(r.position.x, .06, r.position.z, { n: 3, size: .08 });
    once('stop', .95, () => { lalit.play('point'); lalit.face('shout'); shake(.12); buzz('pick'); }); const z = ease(part(t, .2, 1.4)); look(mixN(-1.5, .3, z), mixN(3, 1.9, z), mixN(7.4, 5, z) * w, 0, 1.05, 0);
  }); m.remove();
}
// Dressed, ironed, smelling good. Out of the room, out of the hostel, down the street
async function leaveHome() {
  bedroom(true); const w = wide(), r = lalit.root, step = (t, n) => Math.floor(t * n) !== Math.floor((t - .017) * n); lalit.wear('date'); lalit.play('mirror'); lalit.face('happy');
  const quit = await play(2.5, '', (t, once) => {                               // one last look, then he sees the time
    r.position.set(mixN(-.4, 2.6, ease(part(t, 1.3, 2.5))), 0, mixN(.8, 6.6, ease(part(t, 1.3, 2.5)))); r.rotation.y = t < .8 ? -.35 + Math.sin(t * 5) * .15 : t < 1.3 ? .2 : .42; once('see', .8, () => { lalit.play('phone'); lalit.face('shock'); sfx('msg'); buzz('msg'); }); once('go', 1.3, () => { lalit.play('scramble'); lalit.face('shout'); sfx('whoosh'); });
    if (t > 1.3 && step(t, 9)) { sfx('step'); puff(r.position.x, .07, r.position.z, { n: 3, size: .09 }); } const z = ease(part(t, 0, 1.2)); look(mixN(-1.6, -.9, z), 1.8, mixN(4.4, 3.6, z) * w + part(t, 1.3, 2.5) * 1.5, mixN(-.4, 1.2, ease(part(t, 1.4, 2.4))), 1.1, .8);
  }); if (quit) return;
  const door = hostel(); lalit.wear('date'); lalit.face('cross'); r.visible = false; const pup = dog(); pup.position.set(3.4, 0, -1.6);
  await play(3.1, '', (t, once) => {
    door.rotation.y = -1.75 * ease(part(t, .25, .42)) * (1 - ease(part(t, 1.35, 1.55))); once('open', .25, () => { sfx('door'); shake(.14); buzz('equip'); r.visible = true; lalit.play('scramble'); }); once('slam', 1.55, () => sfx('thud'));
    const k = part(t, .3, 1), g = part(t, 1.15, 3.1); r.position.set(mixN(-1.98, -.9, k) + g * g * 11 + g * 2, Math.sin(part(t, .85, 1.25) * Math.PI) * .55, mixN(-4.3, -1.5, k) + part(t, 1, 1.5) * 1.1); r.rotation.y = mixN(.4, Math.PI / 2, ease(part(t, .9, 1.25))); once('hop', .85, () => { lalit.play('jump'); sfx('jump'); }); once('land', 1.25, () => { lalit.play('run', 1.3); puff(r.position.x, .1, r.position.z, { n: 8 }); buzz('step'); });
    if (t > 1.3 && step(t, 8)) { sfx('step'); puff(r.position.x - .3, .07, r.position.z, { n: 2, size: .09 }); } pup.rotation.y = Math.atan2(-(r.position.z + 1.6), r.position.x - 3.4); pup.position.y = t > 1.7 ? Math.abs(Math.sin(t * 13)) * .1 : 0; const z = ease(part(t, 1.1, 3)); look(mixN(1.2, 2.4, z), mixN(1.7, 2.1, z), mixN(4, 6.4, z) * w, mixN(-1.3, 2.2, z), 1.1, -1.8);
  });
}
async function noWallet() {
  street(); flowerStall(40, -.9); const r = lalit.root, w = wide(), man = extra(LOOKS.b, 40, -1.75, 0, 'idle'), c = convo(.4, [['lalit', 'Wallet… wallet kahan hai?!'], ['lalit', 'Purani pant mein! Sam se maangta hoon.']]); lalit.wear('date'); r.position.set(41.1, 0, .5); r.rotation.y = .1; lalit.play('search'); lalit.face('shock'); man.face('cross'); const gift = bouquet(G.date.stems || G.date.flower, man.J.hr); gift.rotation.x = 1.2;
  await play(c.end + .4, '', (t, once) => { c.tick(t, once); once('pat', .2, () => sfx('drag')); once('ph', c.L[1].a, () => { lalit.play('phone'); lalit.face('cross'); }); look(40.9, 1.7, 4.2 * w, 40.7, 1.15, -.5); });
}
function stallIdle() { street(); flowerStall(40, -.9); const r = lalit.root; lalit.wear('date'); r.position.set(41.1, 0, .5); r.rotation.y = -.2; lalit.play('phone'); lalit.face('sad'); extra(LOOKS.b, 40, -1.75, .3, 'idle').face('cross'); idle(() => { const w = wide(); look(w < 1.2 ? 41.8 : 41, 1.7, 4.2 * w, w < 1.2 ? 41.6 : 41, 1.15, 0); }); }
async function toCobbler() {
  street(); const r = lalit.root, w = wide(), X = 60; for (const s of [-1.1, 1.1]) box(.07, 1.9, .07, 0x6d4526, X + 1.2 + s, .95, -1.3); box(2.6, .07, 1.3, 0x2463b0, X + 1.2, 1.95, -1.1).rotation.x = .2; box(.9, .4, .5, 0x6d4526, X + 1.2, .2, -.35); const mochi = extra({ ...LOOKS.driver, shirt: 0x9ed0c4 }, X + 1.2, -1.05, 0, 'chai'); mochi.root.position.y = -.35;
  const c = convo(.9, [['lalit', 'Bhaiya, jaldi! Date hai!'], ['mochi', 'Baitho. Paanch keel lagegi.', mochi]]); lalit.wear('date'); const gift = bouquet(bunch(), lalit.rig.J.hl); gift.scale.setScalar(.8); r.rotation.y = Math.PI / 2; lalit.play('tired'); lalit.face('sad');
  await play(c.end + .4, '', (t, once) => { c.tick(t, once); r.position.set(mixN(X - 3.4, X - .1, part(t, 0, 1.3)), Math.abs(Math.sin(t * 6)) * .07 * (t < 1.3 ? 1 : 0), 0); once('stop', 1.3, () => { lalit.play('point'); lalit.face('shout'); r.rotation.y = 1.3; }); look(X + .3, 1.8, 4.3 * w, X + .4, .95, -.4); }); gift.removeFromParent();
}
// Through the door of The Late Latte
async function enterCafe() {
  const door = cafeFront(), r = lalit.root, w = wide(), step = (t, n) => Math.floor(t * n) !== Math.floor((t - .017) * n); lalit.wear('date'); lalit.face('shout'); const gift = bouquet(bunch(), lalit.rig.J.hl); gift.scale.setScalar(.8);
  await play(3.7, `The Late Latte. ${timeText()}.`, (t, once) => {
    const a = part(t, 0, 1.5), b = part(t, 2.2, 3.2); r.position.set(mixN(mixN(-8.5, 0, a), 0, b), 0, mixN(mixN(-.6, -1.7, a), -5, b)); r.rotation.y = a < 1 ? Math.PI / 2 : mixN(Math.PI / 2, Math.PI, ease(part(t, 1.5, 1.8))); once('run', 0, () => lalit.play('run', 1.2)); if ((a < 1 || (b > 0 && b < 1)) && step(t, 8)) { sfx('step'); buzz('step'); }
    once('stop', 1.5, () => { lalit.play('tired', .6); lalit.face('sad'); sfx('pant'); }); once('open', 2, () => { sfx('door'); sfx('bell'); buzz('pick'); }); once('in', 2.2, () => { lalit.play('walk', 1.4); lalit.face('calm'); }); door.rotation.y = 1.7 * ease(part(t, 2, 2.35)); once('gone', 3.15, () => (r.visible = false));
    const z = ease(part(t, .2, 3.4)); look(mixN(-3.4, .5, z), mixN(1.7, 1.9, z), mixN(6.6, 2.6, z) * (w > 1 ? 1.25 : 1), mixN(-.6, 0, z), mixN(2.9, 1.7, z), -4);
  }); gift.removeFromParent();
}
// At her table. how: win, lose or slap. Everything is measured from the table, and mirrored when she sits on the left
async function atCafe(how) {
  const C = cafeRoom(), F = guests(C, G.date.table, false), T = F.seats[G.date.table], s = T.s, win = how === 'win', slap = how === 'slap', r = lalit.root, w = wide(), ria = T.p, kind = G.date.flower || 'sunflower', have = bunch(), sun = kind === 'sunflower' && (!Array.isArray(have) || have.includes('sunflower'));
  const put = (o, x, z, y = 0) => o.position.set(T.x + s * x, y, T.z + z), face = (o, a) => (o.rotation.y = s * a), eye = (x, y, z, a, b, c) => { look(T.x + s * x, y, T.z + z, T.x + s * a, b, T.z + c); C.see(); }, heart = () => puff(T.x, 1.7, T.z + .2, { c: 0xff5f8a, n: 12, size: .08, up: 1.5, speed: 1, life: 1.4 });
  F.seats.forEach(q => { const dx = Math.abs(q.x - T.x), dz = q.z - T.z; if (q !== T && dz > .5 && dx < 3.2) { q.p.root.visible = false; if (q.pal) q.pal.root.visible = false; } }); put(ria.root, .95, 0, -.3); face(ria.root, -1.05); ria.face('cross');      // nobody sits between the camera and her
  let gift = bouquet(have, lalit.rig.J.hl); gift.scale.setScalar(.8); lalit.wear('date'); lalit.rig.J.hl.add(gift); lalit.play('walk', 1.6); lalit.face('sad'); const kabir = how === 'lose' ? F.queue[1] : null; if (kabir) { glass(kabir.J.hr); glass(kabir.J.hl); }
  const c = convo(2.1, win ? [['ria', 'Pata hai kitne baje hain?', ria], ['lalit', 'Sorry! Shoe ka sole nikal gaya. Sach mein!'], ['ria', 'Naya bahana hai… par shoe sach mein toota hai.', ria], ['lalit', 'Yeh… tumhare liye.'], ['ria', sun ? 'Sunflowers! Tumhe yaad tha.' : 'Hmm. Sunflowers bola tha. Par cute hai.', ria], ['ria', 'Baitho. Agli baar 7:30 matlab 7:30.', ria]]
    : slap ? [['ria', 'Pata hai kitne baje hain?', ria], ['lalit', 'Yeh… tumhare liye.'], ['ria', 'KYA?! Phir se bolo.', ria]]
      : [['lalit', 'Ria! Sorry, main… yeh kaun hai?'], ['ria', 'Kabir. Woh time pe aaya tha.', ria], ['kabir', 'Hi bro. Nice flowers.', kabir], ['ria', 'Bahut late ho gaye, Lalit.', ria], ['lalit', 'Koi na… main bas 5 minutes mein aata hoon.']]);
  const hit = c.end + .55, c2 = slap ? convo(hit + 1.7, [['ria', 'Bahut late ho gaye, Lalit.', ria], ['lalit', 'Koi na… main bas 5 minutes mein aata hoon.']]) : null; let print = null;
  await play((c2 || c).end + 1.2, win ? 'The Late Latte. She is still here.' : slap ? 'The Late Latte. The bouquet is empty.' : 'The Late Latte. She is not alone.', (t, once) => {
    c.tick(t, once); c2?.tick(t, once); serve(F.waiter, .0166); const k = 1 - (1 - part(t, 0, 1.5)) ** 3, end = win ? [-.75, 1.05] : slap ? [-.8, .95] : [0, 1.75]; if (t < 1.8) { put(r, mixN(-2.4, end[0], k), mixN(2.6, end[1], k)); face(r, mixN(2.4, win ? 2.1 : slap ? 2.2 : Math.PI, k)); } once('stop', 1.5, () => { lalit.play(win ? 'tired' : 'idle', .5); lalit.face(how === 'lose' ? 'shock' : 'sad'); sfx('pant'); });
    const z = ease(part(t, 0, 2.2));
    if (win) {
      once('give', c.L[3].a, () => { lalit.play('point'); lalit.face('happy'); gift.removeFromParent(); lalit.rig.J.hr.add(gift); gift.rotation.x = 1.45; }); once('take', c.L[4].a - .1, () => { gift.removeFromParent(); ria.J.hr.add(gift); gift.rotation.x = 1.2; ria.face('flirt'); ria.play('chai'); sfx('good'); buzz('equip'); heart(); music('chai'); }); once('soft', c.L[2].b - .4, () => ria.face('tease'));
      once('sit', c.L[5].a, () => { heart(); gift.removeFromParent(); gift = group(); gift.add(bouquet(have)); put(gift, .1, -.12, .66); gift.rotation.set(.3, .4, 1.35); ria.play('coy'); lalit.play('chat'); lalit.face('happy'); }); once('wink', c.L[5].b - .5, () => { ria.wink(); sfx('pick'); buzz('pick'); }); if (t > c.L[5].a) { put(r, -.95, 0, -.3); face(r, 1.05); }
      const l5 = c.L[5], q = ease(part(t, c.L[4].a - .3, c.L[4].a + .8)); if (t > l5.a + .1) { const n = ease(part(t, l5.a, l5.b)); return eye(-.25 - n * .05, 1.3, (1.6 - n * .15) * w, .82, 1.14, -.02); }      // close on her: a smile, a wink
      return eye(mixN(mixN(-1.5, .1, z), .2, q), mixN(2.6, 1.7, z), mixN(mixN(5.4, 4.4, z), 3.5, q) * w, 0, 1.05, 0);
    }
    if (slap) {
      once('give', c.L[1].a, () => { lalit.play('point'); lalit.face('happy'); gift.removeFromParent(); lalit.rig.J.hr.add(gift); gift.rotation.x = 1.45; }); once('leaf', c.L[1].b - .3, () => { sfx('pop'); lalit.face('shock'); const p = gift.getWorldPosition(gift.position.clone()); puff(p.x, p.y, p.z, { c: 0x5fae55, n: 2, size: .05, up: .5, speed: .4, gravity: 1.2, life: 1.5 }); });
      once('stand', c.L[2].a, () => { ria.play('pose'); ria.face('angry'); sfx('drag'); buzz('step'); music(''); }); const up = ease(part(t, c.L[2].a, c.L[2].a + .4)); if (t >= 1.8 && t < hit) put(r, mixN(-.8, -.15, ease(part(t, c.L[2].a + .5, c.L[2].a + 1.1))), .95); put(ria.root, mixN(.95, .5, up), mixN(0, .72, up), mixN(-.3, 0, up)); if (t < c2.L[0].b) face(ria.root, mixN(-1.05, -1.02, up)); once('wind', hit - .42, () => { ria.play('slap'); ria.face('shout'); sfx('whoosh'); });
      once('slap', hit, () => {
        sfx('slap'); buzz('hit'); shake(.55); lalit.play('fall'); lalit.face('shock'); gift.removeFromParent(); const g = live(group()), b = bouquet([], g); b.rotation.z = 1.5; put(g, -1.05, 1.7, .12); print = live(group(lalit.rig.J.head)); for (let i = 0; i < 4; i++) box(.016, .075, .012, 0xc0281c, (i - 1.5) * .023, .035, 0, print); ball(.042, 0xc0281c, 0, -.03, 0, print, 1, .85, .25); print.position.set(-s * .165, .2, .19); print.rotation.y = -s * .7;
        const p = r.position; for (const col of [0xffd257, 0xffffff, 0xff8f6b]) puff(p.x, 1.45, p.z, { c: col, n: 9, size: .07, speed: 3, up: 1.6, gravity: 3 }); for (const o of F.all) if (o !== ria && o !== F.barista && o !== F.player) { o.face('shock'); const q = o.root.position; o.root.rotation.y = Math.atan2(p.x - q.x, p.z - q.z); if (o.clip === 'laugh') o.play('chat'); } F.player.play('sit');
      });
      const f = part(t, hit, hit + .75); if (t > hit) { put(r, mixN(-.15, -1.05, 1 - (1 - f) ** 2), mixN(.95, 1.35, f), Math.sin(f * Math.PI) * .35); face(r, 2.2 - (1 - (1 - f) ** 2) * (Math.PI * 4 + 1.35)); }      // two turns in the air
      once('sit', hit + .75, () => { lalit.play('dizzy'); lalit.face('sad'); sfx('thud'); buzz('hit'); shake(.25); puff(r.position.x, .1, r.position.z, { n: 14, size: .12, speed: 2 }); }); once('calm', hit + .8, () => { ria.play('pose'); ria.face('cross'); });
      if (t > hit + .8 && Math.floor(t * 5) !== Math.floor((t - .017) * 5)) puff(r.position.x + Math.cos(t * 7) * .3, 1.32, r.position.z + Math.sin(t * 7) * .3, { c: 0xffd257, n: 1, size: .055, up: .15, speed: .1, life: .6 });
      const gone = part(t, c2.L[0].b, c2.end + .6); once('go', c2.L[0].b, () => { ria.play('walk', .9); sfx('lose'); }); if (gone) { put(ria.root, mixN(.5, 3.2, gone), .72 + gone * .5); face(ria.root, 1.45); }
      if (t < c.L[1].a) return eye(mixN(-1.4, -.3, z), mixN(2.5, 1.6, z), mixN(5, 3.7, z) * w, .2, 1.1, .3); if (t < c.L[2].a) { const n = part(t, c.L[1].a, c.L[2].a); return eye(.05, 1.4 - n * .05, (3.3 - n * .5) * w + .3, .05, 1.02, .3); }      // the empty paper
      if (t < hit + .1) { const n = ease(part(t, c.L[2].a, hit)); return eye(mixN(-.5, .1, n), 1.55, mixN(3.3, 3.1, n) * w + .3, .18, 1.25, .8); } const n = ease(part(t, hit + .1, hit + 1)); return eye(mixN(.1, -.35, n), mixN(1.55, 1.75, n), mixN(3.4, 4.5, n) * w, mixN(.18, -.4, n), mixN(1.25, .85, n), .9);
    }
    // Kabir comes back from the counter with two coffees and sits down opposite her
    const b = part(t, .1, 1.7); if (t < 1.75) { put(kabir.root, mixN(-3.6, -.95, b), mixN(-1.3, -.15, b)); face(kabir.root, 1.3); once('kw', 0, () => kabir.play('tray')); } once('ks', 1.75, () => { put(kabir.root, -.95, 0, -.3); face(kabir.root, 1.05); kabir.play('chat'); kabir.face('happy'); ria.play('laugh'); ria.face('flirt'); shake(.1); sfx('sip'); }); once('turn', c.L[1].a, () => { ria.play('chat'); ria.face('cross'); });
    once('drop', c.L[3].a, () => { gift.removeFromParent(); lalit.face('sad'); sfx('trip'); buzz('hit'); const g = live(group()), q = bouquet(have, g); q.rotation.z = 1.5; put(g, .35, 1.85, .12); music(''); }); const go = c.L[4].b, a = part(t, go - .2, go + 1.4); once('go', go - .2, () => { lalit.play('tired', .7); sfx('lose'); ria.play('laugh'); ria.face('flirt'); }); if (a) { face(r, -.5); put(r, mixN(0, -1.4, a), mixN(1.75, 3.4, a)); } eye(mixN(1.4, 0, z), mixN(2.6, 1.9, z), mixN(6.4, 5.2, z) * w, 0, 1, .4);
  });
  gift.removeFromParent(); print?.removeFromParent(); r.position.y = 0;
}

// ---------- order of play ----------
// tools: playTask and card from main.js. from: 1 the whole evening, 2 getting ready, 3 flowers, 4 the market, 5 the cafe. show: 'win', 'lose' or 'slap' plays only that ending.
export async function dateNight({ playTask, card }, from = 1, show = '') {
  G.date = { clock: DATE.total, pts: {}, flower: '', missed: 0 }; Object.assign(G, { over: false, running: false, sus: 0, cut: 0, quiet: 9, nextQ: '' }); sky.evening = true; ambience(0); $('hud').hidden = $('pause').hidden = false; closePhone();
  if (from > 1 || show) for (const k of Object.keys(DATE.parts).slice(0, { 2: 1, 3: 6, 4: 8, 5: 10 }[from] ?? 11)) G.date.pts[k] = Math.round(DATE.parts[k][1] * (show === 'lose' ? .3 : .7));       // a jump ahead for testing: the parts before it count as average
  if (from > 1 || show) { G.date.flower = 'sunflower'; G.date.clock -= { 2: 20, 3: 120, 4: 165, 5: 260 }[from] ?? 270; } if (show === 'slap') G.date.left = []; if (show) G.date.here = true;
  const task = async id => { G.running = true; await playTask(DATE_TASKS[id], 0); G.running = false; }, less = (o, part) => award(part, Math.max(0, o.n - o.miss * 3));
  if (!show) {
    if (from <= 1) {
      music('chai'); await chai(); chaiIdle(); less(await chatWith({ name: 'Ria', face: faces.ria, call: true, ...RIA_CALL }), 'call'); rest(); music('home'); await cabHome(); await ride(); await rushIn();
    }
    if (from <= 2) { music('home'); await task('ready'); await leaveHome(); }
    if (from <= 3) { music('road'); await task('flowers'); if (!G.date.flower) G.date.flower = 'plastic'; await noWallet(); stallIdle(); less(await chatWith({ name: 'Sam', face: faces.happy, ...MONEY_CALL }), 'lie'); rest(); }
    if (from <= 4) { music('run'); ambience(1); await task('dash'); ambience(0); await toCobbler(); await task('cobbler'); spend(Math.max(DATE.cobblerMin, Math.floor(G.date.clock / DATE.secPerMin) + 2) * RULES.secPerMin, 'at the cobbler');          // nails take time. A fast player waits longer: nobody is there before 7:31, because the story says he is late
    }
    G.date.here = true; hideRia(); music('chai'); await enterCafe(); await task('find');
  }
  if (G.date.table === undefined) hideRia(); const points = datePoints(), how = G.date.left?.length === 0 ? 'slap' : points >= DATE.need ? 'win' : 'lose', late = lateMin(), e = DATE_ENDINGS[how], when = timeText(); music(how === 'win' ? 'home' : 'chai'); await atCafe(how); G.over = true; $('pause').hidden = true;
  const rows = Object.entries(DATE.parts).map(([k, [name, max]]) => `<li><span>${tr(name)}</span><b>${G.date.pts[k] || 0}/${max}</b></li>`).join('') + (late ? `<li class="minus"><span>${tr('Late')} (${when})</span><b>−${late}</b></li>` : '') + (G.date.missed ? `<li class="minus"><span>${tr('Ignored Ria')}</span><b>−${G.date.missed * DATE.ignore}</b></li>` : '');
  const again = await card(`<h2>${tr(e.title)}</h2><p>${tr(e.text)}</p><ul class="points">${rows}</ul><p class="score">♥ ${points} · ${tr('Ria needed')} ${DATE.need}</p>`, ['Try the date again', 'Play again'], 'end');
  location.href = location.pathname + (again ? '' : '?date=1');
}
