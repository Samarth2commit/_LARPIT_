// The films between tasks, played live in 3D. Only the Skip button (or Esc) skips one, so a held key never does.
import { buzz, rumble } from './haptics.js';
import { look, camera, box, ball, cyl, group, live, still, glow, puff, shake, sign, followSun } from './stage.js';
import { roadWorld, cricketGround, vehicle, bat, bottles, chaiClub, glass, cabin, bathroom } from './props.js';
import { bedroom, DOOR } from './bedroom.js';
import { lalit, extra, LOOKS } from './people.js';
import { street, pack } from './tasks/run.js';
import { sfx, speak, dur, hush, preload, music, ambience } from './audio.js';
import { GREET } from './data.js';
import { G } from './state.js';
import { tr, setText } from './lang.js';

const cap = document.getElementById('caption'), stage = document.getElementById('stage'), skip = document.getElementById('skip'), layer = document.getElementById('taskLayer');
export let sceneUpdate = null;
export const rest = () => (sceneUpdate = null);
export const idle = f => (sceneUpdate = f);
const clamp = n => Math.max(0, Math.min(1, n)), mixN = (a, b, k) => a + (b - a) * k;
const part = (t, a, b) => clamp((t - a) / (b - a));                                    // 0 to 1 between two moments
const ease = k => k * k * (3 - 2 * k), out = k => 1 - (1 - k) ** 3, back = k => 1 + 2.7 * (k - 1) ** 3 + 1.7 * (k - 1) ** 2;
export const wide = () => (camera.aspect < 1 ? 1.45 : 1);                                       // step back on phones
const NAMES = { lalit: 'Lalit', sam: 'Sam', driver: 'Driver', mochi: 'Mochi', mate: 'Roommate', ria: 'Ria', kabir: 'Kabir' };
export function caption(text, who) { cap.replaceChildren(); if (who) { const b = document.createElement('b'); b.className = who; b.textContent = (NAMES[who] || who) + ': '; cap.append(b); } const s = document.createElement('span'); setText(s, text); cap.append(s); cap.hidden = !text; }
function line(who, text, rig) { caption(text, who); speak(text); (who === 'lalit' && !rig ? lalit : rig)?.talk(dur(text)); }
// Spoken lines one after another. a and b = when each line starts and ends, so pictures can follow the voices.
export function convo(from, lines, gap = .22) { let t = from; const L = lines.map(([who, text, rig]) => { const l = { who, text, rig, a: t, b: t + dur(text) }; t = l.b + gap; return l; }); preload(L.map(l => l.text)); return { L, end: t, tick(t, once) { L.forEach((l, i) => once('say' + i + l.text, l.a, () => line(l.who, l.text, l.rig))); }, now: t => L.filter(l => t >= l.a - .12).pop() }; }

export function play(sec, text, fn) {
  caption(text); stage.classList.add('film'); buzz('scene'); let t = 0; const done = new Set();
  const once = (name, when, f) => { if (t >= when && !done.has(name)) { done.add(name); f(); } };
  return new Promise(res => {
    const key = e => { if (e.code === 'Escape' && !G.paused && !e.defaultPrevented) end(true); };
    const end = early => { sceneUpdate = null; caption(''); skip.hidden = true; skip.onclick = null; removeEventListener('keydown', key); stage.classList.remove('film'); if (early === true) hush(); res(early === true); };
    skip.hidden = false; skip.onclick = () => end(true); addEventListener('keydown', key);
    sceneUpdate = dt => { t += dt; fn(t, once); if (t >= sec) end(); };
  });
}

// ---------- 1. the evening before, at the chai club ----------
let club = null;
export function openClub() {
  chaiClub(); const r = lalit.root; lalit.wear('kit'); r.position.set(-.95, -.3, 0); r.rotation.y = 1.05; lalit.play('chai'); const sam = extra(LOOKS.sam, .95, 0, -1.05, 'chai'); sam.root.position.y = -.3;
  const cups = [glass(lalit.rig.J.hr), glass(sam.J.hr)]; extra({ ...LOOKS.mate, style: 'neat' }, -.4, -3.7, 0, 'idle'); extra(LOOKS.a, -4.4, -1.1, 1.2, 'chat').root.position.y = -.3; extra(LOOKS.c, -2.75, -1, -1.2, 'laugh'); extra(LOOKS.b, 4.5, -1.1, -1.2, 'chai').root.position.y = -.3; extra(LOOKS.d, 2.9, -2.2, .3, 'phone');
  club = { sam, cups }; let t = 0; sceneUpdate = dt => { t += dt; const w = wide(); look(Math.sin(t * .25) * 1.2, 2.3, 6.4 * w, 0, 1.25, -1.2); steam(t, dt); };
}
let puffAt = 0; function steam(t, dt = .016) { if ((puffAt -= dt) > 0) return; puffAt = .22; puff(-.9, 2.05, -3, { c: 0xfff1e0, n: 1, size: .11, up: .9, speed: .3, life: 1.5 }); }
export async function chaiNight() {
  const { sam, cups } = club, w = wide(), c = convo(2.4, [['sam', 'Kal cricket? 10:30 sharp, ground pe.', sam], ['lalit', 'Pakka bhai! Main toh 10 baje hi aa jaunga.'], ['sam', 'Tu? Last time "5 minutes" bola tha. Match khatam ho gaya tha.', sam], ['lalit', 'Arre, woh toh traffic tha yaar!'], ['sam', 'Traffic? Tu bed pe tha. Fan ki awaaz aa rahi thi.', sam], ['lalit', 'Kal pakka. Chai ki kasam.'], ['sam', 'Late aaya toh umpire banega. Samjha?', sam]]);
  const mood = [['happy', 'calm'], ['happy', 'calm'], ['cross', 'shock'], ['shock', 'cross'], ['angry', 'sad'], ['happy', 'cross'], ['cross', 'calm']];
  await play(c.end + 1, 'The evening before. Chai Club.', (t, once) => {
    steam(t); c.tick(t, once); const l = c.now(t), i = l ? c.L.indexOf(l) : -1, k = l ? t - l.a : 0;
    c.L.forEach((q, n) => once('m' + n, q.a - .1, () => { const me = q.who === 'lalit'; lalit.play(me ? 'chat' : 'chai'); sam.play(me ? 'chai' : n === 6 ? 'point' : 'chat'); if (n === 6) sam.root.position.y = 0; sam.face(me ? mood[n][1] : mood[n][0]); lalit.face(me ? mood[n][0] : mood[n][1]); }));
    if (i < 0) { const z = ease(part(t, 0, 2.4)); return look(mixN(-3.5, -.4, z), mixN(3.4, 1.9, z), mixN(8.5, 4.4, z) * w, 0, mixN(2, 1.2, z), -1.2); }
    if (t > c.end) { once('cheers', c.end, () => { sam.root.position.y = -.3; for (const p of [lalit, sam]) p.play('chai'); sam.face('happy'); lalit.face('happy'); sfx('sip'); }); return look(0, 1.7, 3.6 * w, 0, 1.05, -.6); }
    const sd = l.who === 'lalit' ? -1 : 1, drift = k * .05; if (i === 0 || i === 3) return look(Math.sin(t * .3) * .3, 1.75, (3.5 - drift) * w, 0, 1, -.4);       // both of them
    look(sd * -.42 + drift * sd, 1.32, (1.75 - drift) * w, sd * .82, 1.13, -.02);                                                                                   // close on whoever talks
  });
  cups.forEach(c => c.removeFromParent());
}

// ---------- 2. asleep, Sam calls, "on the way", and he falls out of bed ----------
const lie = () => { lalit.root.rotation.set(-Math.PI / 2, 0, Math.PI / 2, 'XYZ'); lalit.root.position.set(-3.45, .86, -3.35); lalit.play('sleep'); lalit.face('sleep'); };
const bedPhone = () => { const g = live(group()); box(.3, .04, .17, 0x14181d, 0, 0, 0, g); const lit = box(.26, .045, .14, glow(0x8fe0ff), 0, .004, 0, g); g.position.set(-5, .92, -2.75); return { g, lit }; };
export async function wakeUp() {
  lalit.wear('pyjama'); const P = bedroom(), r = lalit.root, p = bedPhone(), w = wide(); lie(); P.blanket.position.set(-3.55, .82, -3.4); P.blanket.scale.set(1.05, 1.5, 1);
  const c = convo(5.4, [['sam', 'Lalit! Sab aa gaye. Kahan hai tu?!'], ['lalit', "Haan haan… I'm on the way, bhai…"], ['lalit', '10:30?! Mar gaya!']], .35), [, , shout] = c.L, up = shout.a - .15, hop = shout.b + .1, trip = hop + .75, land = trip + .42, rise = land + .8, go = rise + .45;
  await play(go + 1.7, 'The next morning. 10:30 AM.', (t, once) => {
    if (t < 5.3) { const rings = t > 2.7; if (rings) { p.g.rotation.y = Math.sin(t * 60) * .12; p.g.position.y = .92 + Math.abs(Math.sin(t * 40)) * .03; p.lit.visible = Math.sin(t * 18) > -.4; } once('sn', .6, () => sfx('snore')); once('sn2', 1.9, () => sfx('snore')); once('b1', 2.7, () => { sfx('ring'); sfx('buzz'); buzz('ring'); caption('14 missed calls from Sam'); }); once('b2', 4, () => { sfx('ring'); sfx('buzz'); buzz('ring'); }); }
    once('pick', 5, () => { lalit.play('callbed'); p.g.visible = false; caption(''); }); c.tick(t, once); P.blanket.scale.y = 1.5 + Math.sin(t * 2) * .06;
    if (t < up) {                                                                         // slow push in, then the phone, then his sleepy face
      if (t < 2.5) { const k = ease(part(t, 0, 2.5)); look(mixN(1.6, -1.6, k), mixN(4, 2.7, k), mixN(4.6, .9, k) * w, mixN(-1, -4, k), 1, -3.2); }
      else if (t < 5) look(-4.2, 1.75, -1.1 + (w - 1) * 2, -4.95, .9, -2.9); else { const k = part(t, 5, up); look(-3.75 - k * .2, 2.15 - k * .15, -1.15 + (w - 1) * 2, -4.75, .95, -3.3); } return;
    }
    // he sits up like a spring
    once('up', up, () => { r.rotation.set(0, 0, 0, 'YXZ'); lalit.play('sit'); lalit.face('shock'); sfx('jump'); puff(-3.6, 1.1, -3.2, { c: 0x3fa7b5, n: 12, size: .15 }); });
    if (t < hop) { r.position.set(-3.7, .42 + (1 - back(part(t, up, up + .25))) * .3, -3.25); r.rotation.y = .5; r.scale.y = 1 + Math.sin(part(t, up, up + .35) * Math.PI) * .2; P.blanket.position.set(-3.5, .8, -3); const k = part(t, up, hop); look(-2.5, 2 - k * .1, (.1 - k * .5) * w, -3.7, 1.35, -3.2); return; }
    // one step off the bed, the blanket holds his foot, and down he goes
    once('hop', hop, () => { r.scale.y = 1; lalit.play('scramble'); lalit.face('shout'); sfx('step'); });
    const x = t < trip ? mixN(-3.6, -2.5, ease(part(t, hop, trip))) : t < land ? mixN(-2.5, -2, part(t, trip, land)) : t < go ? -2 : mixN(-2, -4.4, ease(part(t, go, go + 1.7))), z = t < trip ? mixN(-3.25, -2.2, ease(part(t, hop, trip))) : t < land ? mixN(-2.2, -1.5, part(t, trip, land)) : t < go ? -1.5 : mixN(-1.5, 1, ease(part(t, go, go + 1.7)));
    const lift = t < trip ? mixN(.72, .3, part(t, hop, trip)) + Math.sin(part(t, hop, trip) * Math.PI) * .25 : t < land ? mixN(.3, .17, part(t, trip, land)) + Math.sin(part(t, trip, land) * Math.PI) * .12 : t < rise ? .17 : 0;
    once('trip', trip, () => { lalit.play('flop'); lalit.face('shock'); sfx('whoosh'); });
    once('land', land, () => { buzz('hit'); shake(.55); sfx('thud'); puff(-1.6, .12, -.8, { n: 22, size: .17, speed: 3.2 }); caption('Thud.'); }); once('rise', rise, () => { lalit.play('scramble', .8); lalit.face('cross'); caption(''); });
    once('go', go, () => { speak('Brush, kapde, bat, shoes… jaldi, jaldi!'); caption('Brush, kapde, bat, shoes… jaldi, jaldi!', 'lalit'); lalit.talk(1.6); lalit.play('scramble'); sfx('step'); });
    const fall = part(t, trip, land), bounce = t > land && t < land + .3 ? Math.sin(part(t, land, land + .3) * Math.PI) * .13 : 0, stand = ease(part(t, rise, go));
    r.rotation.set((t < trip ? 0 : t < rise ? fall * fall * Math.PI / 2 : (1 - stand) * Math.PI / 2), t < go ? .62 : mixN(.62, -.76, ease(part(t, go, go + .3))), 0, 'YXZ'); r.position.set(x, lift + bounce, z);
    const drag = part(t, hop, land); if (t < go) { P.blanket.position.set(mixN(-3.5, -2.7, drag), mixN(.8, .16, ease(drag)), mixN(-3, -2.1, drag)); P.blanket.rotation.y = drag * .7; P.blanket.scale.set(1, mixN(1.5, .9, drag), mixN(1, .8, drag)); }
    if (t > go && Math.floor(t * 8) !== Math.floor((t - .02) * 8)) { sfx('step'); puff(x, .08, z, { n: 3, size: .09 }); }
    const k = ease(part(t, hop, land)), g = ease(part(t, go, go + 1.4)); look(mixN(mixN(-1.6, .5, k), .6, g), mixN(mixN(2, 1.15, k), 2.6, g), mixN(mixN(.6, 1.5, k), 3.9, g) * w, mixN(mixN(-3.4, -1.9, k), -3.7, g), mixN(mixN(1.2, .45, k), .8, g), mixN(mixN(-3, -1.3, k), .4, g));
  });
}
// ---------- 3. LARPIT ----------
export async function logo() {
  bedroom(); lalit.root.visible = false; const d = document.createElement('div'); d.className = 'logo'; d.innerHTML = `<h1 aria-label="Larpit">${[...'LARPIT'].map((c, i) => `<span style="--i:${i}">${c}</span>`).join('')}</h1><p>${tr('Get ready. Get there. Keep your lies straight.')}</p>`; layer.append(d);
  await play(3.6, '', (t, once) => { once('l', .05, () => sfx('logo')); const w = wide(); look(3.5 - t * .5, 4.6 - t * .2, 7.4 * w, -.6, 1, -.6); }); d.remove();
}
export function roomIdle() { const P = bedroom(), r = lalit.root; lalit.wear('pyjama'); r.position.set(-3.7, 0, 1.1); r.rotation.y = .5; lalit.play('phone'); lalit.face('shock'); sceneUpdate = () => { const w = wide(); look(-2.9 + (w < 1.2 ? .9 : 0), 1.7, 4.1 * w, w < 1.2 ? -2.6 : -3.7, 1.1, 1); }; }

// ---------- 4. to the bathroom ----------
export async function toBathroom() {
  const P = bedroom(), r = lalit.root, w = wide(); lalit.wear('pyjama'); lalit.play('scramble'); lalit.face('shout'); preload(['Brush, kapde, bat, shoes… jaldi, jaldi!']);
  const step = (t, n) => Math.floor(t * n) !== Math.floor((t - .017) * n);
  const quit = await play(3.1, '', (t, once) => {                                        // he grabs the handle, the door flies open, and we see the bathroom behind it
    const k = ease(part(t, 0, 1.05)), inn = ease(part(t, 1.55, 2.35)); r.position.set(mixN(mixN(2, -5, k), -7.9, inn), 0, mixN(2.7, DOOR.z, ease(part(t, 0, .9)))); r.rotation.y = mixN(-1.9, -Math.PI / 2, k);
    once('grab', 1.05, () => { lalit.play('point'); sfx('pop'); }); once('open', 1.3, () => { sfx('door'); lalit.play('scramble'); puff(-5.7, 1.3, 1.6, { c: 0xffffff, n: 8, size: .08 }); });
    const open = back(part(t, 1.25, 1.7)), shut = ease(part(t, 2.45, 2.7)); P.door.rotation.y = -(open * 1.65) * (1 - shut); once('slam', 2.68, () => { buzz('hit'); sfx('thud'); shake(.22); puff(-5.6, .4, DOOR.z, { n: 14, size: .13, speed: 2.2 }); });
    if (step(t, 9) && (t < 1.05 || (t > 1.5 && t < 2.3))) { sfx('step'); puff(r.position.x, .07, r.position.z, { n: 3, size: .09 }); } const z = ease(part(t, .3, 1.5)); look(mixN(-.6, -2.2, z), mixN(2.1, 1.75, z), mixN(5, 2.1, z) * w, mixN(-1.8, -6.2, z), mixN(1.1, 1.2, z), 1.1);
  }); if (quit) return;
  const B = bathroom(); lalit.play('scramble'); lalit.face('shout');
  await play(3.6, '', (t, once) => {                                                  // in through the same door, a slide on the wet tiles, and he meets himself in the mirror
    B.door.rotation.y = t < 1.2 ? -back(part(t, .15, .55)) * 1.75 : -mixN(1.75, .3, ease(part(t, 1.2, 1.7))); once('open', .15, () => { sfx('door'); shake(.12); });
    const a = part(t, .3, .95), k = out(part(t, .95, 1.9)); r.position.set(t < .95 ? -1.75 : mixN(-1.75, 0, k), 0, t < .95 ? mixN(-4, -1.7, a) : mixN(-1.7, -.05, k)); r.rotation.set(0, mixN(0, .75, part(t, .9, 1.1)) * (1 - ease(part(t, 1.6, 2))), t > .95 ? Math.sin(t * 13) * .28 * (1 - part(t, 1.1, 2)) : 0, 'YXZ');
    once('slip', .95, () => { lalit.play('fall'); lalit.face('shock'); sfx('whoosh'); }); if (t > .95 && t < 1.7 && step(t, 16)) puff(r.position.x, .06, r.position.z, { c: 0xbfeaf7, n: 3, size: .06, up: 1.5, gravity: 6 }); if (step(t, 9) && t < .95) sfx('step');
    once('grab', 1.95, () => { lalit.play('mirror'); sfx('thud'); shake(.15); }); once('see', 2.3, () => { lalit.face('sleep'); caption('Pehle… brush.', 'lalit'); speak('Pehle… brush.'); lalit.talk(1); }); const z = ease(part(t, 1.7, 3.2)); look(mixN(1.5, 0, z), mixN(1.9, 1.38, z), mixN(3.3, 1.5, z) * w, mixN(-.9, 0, z), mixN(1.05, 1.33, z), mixN(-1.2, 0, z));
  });
}
// ---------- 5. the bus, booking, the auto ----------
export async function busLeaves() {
  roadWorld(); const b = vehicle('bus'), r = lalit.root; extra(LOOKS.c, -1.2, -6.4, .5, 'wave'); r.rotation.y = Math.PI / 2; lalit.play('hail', 1.2); lalit.face('shout'); const c = convo(.25, [['lalit', 'Bhaiya, ruko! RUKO!']]), c2 = convo(3, [['lalit', 'Shit! Bus gayi yaar…'], ['lalit', 'Koi na. Auto book karta hoon.']]);
  await play(c2.end + .3, '', (t, once) => {
    c.tick(t, once); c2.tick(t, once); const w = wide(), go = part(t, .4, 4.4); b.g.position.set(2.8 + go * go * 30, Math.abs(Math.sin(t * 20)) * .02, -4.3); b.g.rotation.z = Math.sin(part(t, .4, 1) * Math.PI) * -.025; b.roll(go * .3); once('eng', .3, () => sfx('engine'));
    if (Math.floor(t * 9) !== Math.floor((t - .016) * 9) && t < 2.8) puff(b.g.position.x - 2.7, .5, -4.1, { c: 0x8d959b, n: 3, size: .2, speed: .8 });
    r.position.set(mixN(-6, 2.4, out(part(t, 0, 2.7))), .1, -5.65); once('stop', 2.5, () => { lalit.play('tired', .6); lalit.face('sad'); sfx('pant'); }); once('ok', c2.L[1].a, () => { lalit.play('phone'); lalit.face('cross'); r.rotation.y = .5; });
    look(mixN(-1.6, 2.6, ease(part(t, 0, 3))), mixN(2.6, 1.9, ease(part(t, 2, 4.4))), mixN(3.4, -.9, ease(part(t, 1.8, 4.4))) + (w - 1) * 5, mixN(.6, 2.9, ease(part(t, 0, 3))), 1.15, -5);
  });
}
export function waitForAuto() { roadWorld(); const r = lalit.root; r.position.set(1.1, .1, -5.4); r.rotation.y = .35; lalit.play('phone'); lalit.face('calm'); extra(LOOKS.c, -1.6, -6.3, .4, 'idle'); const cars = [vehicle('hatch'), vehicle('scooter')]; let t = 0; sceneUpdate = dt => { t += dt; const w = wide(); cars.forEach((c, i) => { c.g.position.set((t * (6 + i * 2) + i * 17) % 44 - 22, 0, i ? 2 : -2); c.g.rotation.y = 0; c.roll(dt * 6); }); look(w < 1.2 ? 2.3 : 1.1, 1.8, -1.2 + (w - 1) * 5, w < 1.2 ? 2.1 : 1.1, 1.05, -5.4); }; }
export async function autoComes() {
  roadWorld(); const r = lalit.root, a = vehicle('auto'); r.rotation.y = 0; r.position.set(1.1, .1, -5.4); lalit.play('wave'); lalit.face('happy'); extra(LOOKS.c, -1.6, -6.3, .4, 'laugh'); const c = convo(1.05, [['driver', 'Cricket ground? Baitho!']]), board = c.end, c2 = convo(board + .5, [['lalit', 'Chalo. Ab jhooth sach ho gaya.']]);
  await play(c2.end + .4, '', (t, once) => {
    c.tick(t, once); c2.tick(t, once); const w = wide(), come = out(part(t, 0, 1.2)), go = part(t, board + .8, c2.end + .4), x = mixN(-11, 1, come) + go * go * 13; a.g.position.set(x, t > 1.1 ? Math.exp(-(t - 1.1) * 4) * Math.abs(Math.sin((t - 1.1) * 14)) * .18 : 0, -4); a.g.rotation.z = (t > 1 && t < 1.5 ? -.07 * Math.sin(part(t, 1, 1.5) * Math.PI) : 0) + Math.sin(go * Math.PI) * .09; a.roll(.12 * (come < 1 || go > 0 ? 1 : 0));
    rumble(go > 0 ? .25 + go * .45 : t > board + .5 ? .15 : 0); once('horn', .7, () => sfx('horn')); if (t > board && t < board + .6) { const k = part(t, board, board + .5); r.position.set(1.1 - k * .3, .1 + Math.sin(k * Math.PI) * .5, mixN(-5.4, -4.1, k)); r.scale.setScalar(1 - k * .45); lalit.play('jump'); } once('in', board + .55, () => { r.visible = false; sfx('pop'); }); once('eng', board + .8, () => { sfx('engine'); puff(0, .4, -4, { c: 0x8d959b, n: 7, size: .16 }); }); look(-1.2, 2.1, .9 + (w - 1) * 5, .8, 1, -4.8);
  });
}
// Lalit's own view from the back seat. gap(t) = how far the vehicles in front are spread out.
export function seat() {
  const jam = street(), cab = cabin(), d = extra(LOOKS.driver, 0, 0, Math.PI / 2, 'drive', cab); d.root.position.set(.02, .33, -.36); lalit.root.visible = false; const home = jam.map(j => j.g.position.x), front = ['bus', 'hatch', 'auto', 'sedan', 'scooter', 'auto'].map(k => vehicle(k)); front.forEach(f => (f.g.position.z = -7.2));
  return { jam, cab, d, front, at(x, t, speed, open) { rumble(.1 + speed * .05 + Math.max(0, Math.sin(t * 2.3) * Math.sin(t * 5.1)) * speed * .045); cab.position.set(x, Math.sin(t * 31) * .006 * (1 + speed * .3), -7.2); followSun(x); jam.forEach((j, i) => { const q = home[i] - 5; j.g.position.x = x + (q > 0 ? q * (1 + open * 3) + open * 6 : q * (1 + open * 5) - open * 6); j.g.position.y = -.03 + Math.abs(Math.sin(t * 17 + i)) * .012; j.roll(speed * .016); }); front.forEach((f, i) => { f.g.position.x = x + 4.9 + i * 4.3 + open * (22 + i * 16); f.g.position.y = -.03; f.roll(speed * .016); }); },
    eye(t, turn = 0, up = 0) { const p = cab.position; look(p.x - .95, 1.52 + p.y + Math.sin(t * 2.1) * .008, p.z + .42, p.x + 5, 1.35 + up, p.z + .5 + turn); } };
}
export function rideIdle() { const s = seat(); let t = 0; ambience(.5); sceneUpdate = dt => { t += dt; s.at((t * 8) % 140 + 8, t, 8, 1); s.eye(t, Math.sin(t * .5) * .8 + (wide() < 1.2 ? .9 : 0)); }; }
export async function trafficJam() {
  ambience(1.2); const s = seat(), w = wide(), c = convo(3.1, [['driver', 'Aaj toh full jam hai, bhaiya.', s.d], ['lalit', 'Kitna time lagega?'], ['driver', 'Bas, 5 minute.', s.d], ['lalit', 'Yeh toh MERA dialogue hai!']]); let x = 10;
  const quit = await play(c.end + .1, '', (t, once) => {                              // the road ahead fills up until nothing moves
    const k = ease(part(t, .2, 3.4)), speed = 9 * (1 - k); x += speed * .0166; s.at(x, t, speed, 1 - k); c.tick(t, once); for (const [n, at] of [['a', 1.6], ['b', 2.5], ['c', 5.2], ['d', 7.4]]) once(n, at, () => sfx('horn')); once('br', 3, () => { shake(.12); sfx('drag'); });
    const l = c.now(t), side = l?.who === 'lalit' ? Math.sin(part(t, l.a, l.b) * Math.PI) * 2.6 : 0; s.eye(t, side, 0); s.d.J.head.rotation.y = l?.who === 'driver' ? -.9 : 0;
  }); if (quit) return jumpOut(w);
  const jam = street(), mine = vehicle('auto'); mine.g.position.set(24, 0, -7.15); pack(['scooter', 'auto', 'hatch', 'scooter', 'sedan', 'auto'], 0, 26, 74, -7.15, jam); pack(['auto', 'scooter', 'hatch'], 0, 6, 21.5, -7.15, jam);
  const fill = jam.filter(j => j.g.position.x > -4 && j.g.position.x < 90).map((j, i) => ({ j, x: j.g.position.x, from: -26 - (i % 7) * 5, at: (90 - j.g.position.x) * .026 + (i % 3) * .1 }));
  await play(5.2, 'Traffic. As far as you can see.', (t, once) => {                    // from above: the road fills from the front to the back until no gap is left
    fill.forEach(q => { const k = out(part(t, q.at - .4, q.at + 1.3)), was = q.j.g.position.x; q.j.g.position.x = mixN(q.from, q.x, k); q.j.g.position.y = -.03 + (k === 1 ? Math.abs(Math.sin(t * 17 + q.x)) * .014 : 0); q.j.roll(q.j.g.position.x - was); }); mine.g.rotation.x = Math.sin(t * 34) * .02; for (const h of [.5, 1.1, 1.9, 2.6, 3.2, 3.8, 4.3]) once('h' + h, h, () => sfx('horn'));
    const k = ease(part(t, 0, 5)); look(mixN(15, 11, k), mixN(7, 12.5, k), mixN(1, 4.5, k) * w, mixN(27, 30, k), 0, -7.6);
  });
  await jumpOut(w);
}
async function jumpOut(w) {
  const jam = street(), a = vehicle('auto'), r = lalit.root, c = convo(.5, [['lalit', 'Rehne do. Main bhaag ke jaata hoon!']]); jam.forEach(j => { if (Math.abs(j.g.position.x) < 3 && j.g.position.z > -6) j.g.visible = false; }); a.g.position.set(0, 0, -5.1); r.visible = false; const q = 1.4;
  await play(3.9, '', (t, once) => {
    c.tick(t, once); a.g.rotation.x = t < q ? Math.sin(t * 34) * .035 : 0; if (t < q) rumble(.18); once('h1', .2, () => sfx('horn')); once('out', q, () => { r.visible = true; lalit.play('jump'); lalit.face('cross'); sfx('jump'); });
    if (t > q) { const k = part(t, q, q + .6), g = part(t, q + .8, 3.9); r.position.set(k * .4 + g * g * 9, Math.sin(k * Math.PI) * .9, mixN(-5, -.6, ease(k))); r.rotation.y = mixN(0, Math.PI / 2, ease(part(t, q + .5, q + .8))); once('land', q + .6, () => { puff(.4, .1, -.6); sfx('step'); }); once('go', q + .8, () => lalit.play('run', 1.3)); }
    const z = ease(part(t, 0, 1.3)); look(mixN(5, 1.6, z), mixN(4, 2.3, z), mixN(5, 4.4, z) * w, mixN(1, .8, z), 1.1, -3.6);
  });
}
export function pavement() { street(); const r = lalit.root; r.position.set(0, 0, 0); r.rotation.y = .7; lalit.play('phone'); lalit.face('cross'); sceneUpdate = () => { const w = wide(); look(w < 1.2 ? 1.1 : 0, 1.7, 4.2 * w, w < 1.2 ? .9 : 0, 1.15, 0); }; }
// ---------- 6. the ground ----------
export async function arrive(kind) {
  ambience(0); music(kind === 'late' ? 'home' : 'run'); lalit.wear('kit'); cricketGround(); const r = lalit.root, lost = kind === 'late', sam = extra(LOOKS.sam, 1, -1.8, -.35, 'idle'), pals = [['a', -2.5], ['b', -3.6], ['c', 2.7], ['d', 3.8]].map(([k, x]) => extra(LOOKS[k], x, -2.4 + Math.abs(x) * .15, -x * .1));
  sam.face(kind === 'honest' ? 'happy' : lost ? 'cross' : 'calm'); const held = bat(sam.J.hr), mate = kind === 'master' ? extra(LOOKS.mate, 8, -.4, -Math.PI / 2, 'walk') : null; held.visible = kind === 'honest' || lost;
  let clock; if (mate) { mate.face('calm'); clock = live(group(mate.J.hr)); ball(.15, 0xd8402f, 0, -.1, .05, clock, 1, 1, .6); ball(.12, 0xffffff, 0, -.1, .1, clock, 1, 1, .5); for (const x of [-.1, .1]) ball(.05, 0xf2c230, x, .05, .05, clock); }
  if (lost) { bottles(lalit.rig.J.hl); bottles(lalit.rig.J.hr); extra(LOOKS.b, 0, -10, 0, 'point'); pals.forEach((p, i) => { p.root.position.set([-6, 6, -3.5, 5][i], 0, [-6, -8, -9, -3][i]); }); sam.root.position.set(2.2, 0, -3.4); }
  sign({ master: 'SAM XI', honest: 'WELCOME 5', caught: '"5 MINUTES"  0 (0)', late: 'OVER 6   42/1' }[kind], 4.7, 2.7, '#1d2733', -10, 3.4, -19.42, undefined, '#ffd257');
  const line = { master: 'Lalit has reached. Nobody suspects a thing…', honest: 'Late, but honest. Sam kept a spot.', caught: 'Everyone knows.', late: 'The match has already started.' }[kind], red = lost ? ball(.07, 0xc0281c, 0, 1, -10) : null;
  const hi = GREET[kind]; preload([hi, 'Bro, you left your alarm ringing.']); await play(kind === 'master' ? 7.2 : 5.6, line, (t, once) => {
    once('greet', lost ? 1.2 : 2.3, () => { caption(hi, 'sam'); speak(hi); sam.talk(dur(hi)); });
    const w = wide(), k = out(part(t, 0, 1.6));
    if (lost) { r.position.set(mixN(-4.2, .9, part(t, 0, 5)), 0, .2); r.rotation.y = Math.PI / 2; lalit.play('carry', .9); lalit.face('sad'); const f = (t % 1.6) / 1.6; red.position.set(f * .5, 1.6 - Math.abs(Math.sin(f * 5)) * .8 * (1 - f), mixN(-10, -1, f)); once('aw', .6, () => sfx('lose')); once('six', 2.4, () => sfx('cheer')); }
    else {
      r.position.set(-.55, 0, mixN(5.4, -.9, k)); if (t < 1.5) { lalit.play('run'); r.rotation.y = Math.PI; } else { r.rotation.y = mixN(Math.PI, .25, ease(part(t, 1.5, 1.9))); }
      once('in', 1.6, () => { puff(-.55, .1, -.7); lalit.play(kind === 'caught' ? 'idle' : kind === 'honest' ? 'wave' : 'cheer'); lalit.face(kind === 'caught' ? 'sad' : 'happy'); sfx(kind === 'caught' ? 'bad' : 'win'); });
      once('pals', 1.8, () => { pals.forEach((p, i) => { p.play(kind === 'caught' ? (i % 2 ? 'point' : 'laugh') : 'cheer'); if (kind === 'caught') p.root.rotation.y = Math.atan2(-.55 - p.root.position.x, -.9 - p.root.position.z) * .7; }); sam.play({ master: 'cheer', honest: 'wave', caught: 'laugh' }[kind]); if (kind !== 'honest') sam.face('happy'); sfx('cheer'); });
      if (kind === 'honest') once('bat', 3.1, () => { held.removeFromParent(); lalit.rig.J.hr.add(held); sam.play('cheer'); lalit.play('cheer'); sfx('good'); });
      if (mate) { mate.root.position.x = mixN(8, 1.95, out(part(t, 2.6, 4.4))); once('tell', 4.4, () => { mate.play('wave', .7); lalit.face('shock'); lalit.play('idle'); sam.play('idle'); sam.face('angry'); pals.forEach(p => p.play('idle')); sfx('buzz'); caption('Bro, you left your alarm ringing.', 'mate'); speak('Bro, you left your alarm ringing.'); mate.talk(2); }); if (t > 4.4) clock.rotation.z = Math.sin(t * 50) * .3; }
    }
    look(mixN(2.4, .5, k), mixN(2.8, 1.9, k), mixN(7.5, 4.4, k) * w, lost ? .2 : .2, 1.25, -2);
  });
}
// ---------- 7. what he ran for: one over of real cricket ----------
export async function cricket() {
  music('chai'); lalit.wear('kit'); cricketGround(); preload(['Shot yaar! Kya maara hai!', 'Isi ke liye toh bhaaga tha!']); const r = lalit.root, w = wide(), sam = extra(LOOKS.sam, 0, 6, Math.PI, 'idle'), my = bat(lalit.rig.J.hr); my.rotation.x = -.25;
  const pals = [['a', -4.5, -4], ['b', 4.6, -6.5], ['c', -3.4, 4.5], ['d', -1.1, -12.4]].map(([k, x, z]) => { const p = extra(LOOKS[k], x, z, Math.atan2(-x, -9.4 - z), 'idle'); p.home = [x, z]; return p; }); pals[3].root.rotation.y = .3;
  still(() => { for (const x of [-.18, 0, .18]) cyl(.035, .035, .9, 0xf8e8bb, x, .45, .4, undefined, 8); }); const six = sign('SIX!', 4.7, 2.7, '#d8402f', -10, 3.4, -19.4, undefined, '#ffd257'); six.visible = false; sign('LALIT  0', 4.7, 2.7, '#1d2733', -10, 3.4, -19.42, undefined, '#ffd257');
  const red = live(group()); ball(.085, 0xc0281c, 0, 0, 0, red); red.visible = false; r.position.set(-.35, 0, -9.4); r.rotation.y = .75; lalit.play('guard'); lalit.face('happy');
  const c = convo(1.1, [['lalit', 'Aaj toh chhakka pakka!'], ['sam', 'Pehle ball toh dekh, 5 minutes!', sam]]), run = c.end, rel = run + 1.5, hit = rel + .75, party = hit + 2.3, c2 = convo(party + .2, [['sam', 'Shot yaar! Kya maara hai!', sam], ['lalit', 'Isi ke liye toh bhaaga tha!']]);
  await play(c2.end + 1.3, 'Finally. Cricket.', (t, once) => {
    c.tick(t, once); c2.tick(t, once); once('point', c.L[1].a - .1, () => { sam.play('point'); sam.face('cross'); });
    once('go', run, () => { caption(''); sam.play('run'); lalit.face('cross'); music('run'); }); if (t < rel) sam.root.position.z = mixN(6, 1, part(t, run, rel)); once('arm', rel - .3, () => sam.play('bowl'));
    once('ball', rel, () => { red.visible = true; sfx('whoosh'); }); once('swing', hit - .12, () => lalit.play('swing')); once('hit', hit, () => { buzz('hit'); sfx('thud'); sfx('jump'); shake(.3); lalit.face('happy'); puff(0, .9, -9, { c: 0xffd257, n: 16, size: .1, speed: 3 }); });
    if (t < hit) { const k = part(t, rel, hit); red.position.set(mixN(-.3, 0, k), k < .6 ? mixN(1.9, .09, (k / .6) ** 1.4) : mixN(.09, .85, (k - .6) / .4), mixN(.6, -9, k)); } else { const k = part(t, hit, hit + 2.1); red.position.set(mixN(0, 9, k), .85 + Math.sin(k * Math.PI * .86) * 12, mixN(-9, -27, k)); red.scale.setScalar(1 + k * 2.2); red.visible = k < 1; }
    once('six', hit + 1.9, () => { six.visible = true; caption('SIX!'); sfx('cheer'); sfx('win'); shake(.2); }); for (let i = 0; i < 9; i++) once('conf' + i, party - .3 + i * .28, () => puff((i % 3 - 1) * 2.2, 3.4, -9.6 + (i % 2), { c: [0xffd257, 0xd8402f, 0x3fa7b5, 0xffffff][i % 4], n: 10, size: .08, speed: 3, up: .8, life: 1.6, gravity: 2.4 }));
    once('party', party, () => { lalit.play('cheer'); sam.play('run'); sam.face('happy'); pals.forEach(p => { p.play('run'); p.face('happy'); }); sfx('cheer'); }); once('hug', party + 1, () => { [sam, ...pals].forEach(p => p.play('cheer')); });
    if (t > party) { r.rotation.y = mixN(.75, 0, ease(part(t, party, party + .3))); const k = ease(part(t, party, party + 1)); sam.root.position.set(mixN(0, 1, k), 0, mixN(1, -9.2, k)); sam.root.rotation.y = mixN(Math.PI, -.35, ease(part(t, party + .8, party + 1.1))); pals.forEach((p, i) => { const to = [[-1.45, -9.3], [1.95, -10], [-2.2, -10.1], [.3, -10.5]][i]; p.root.position.set(mixN(p.home[0], to[0], k), 0, mixN(p.home[1], to[1], k)); if (k === 1) p.root.rotation.y = -to[0] * .2; }); }
    // pictures: Lalit at the crease, Sam, over the shoulder, the hit, the ball in the sky, everyone jumping
    if (t < c.L[1].a - .12) { const k = part(t, 0, c.L[1].a); return look(mixN(2, 1, k), mixN(2.1, 1.45, k), mixN(-4.6, -6.5, k) + (w - 1) * 2, -.2, 1.05, -9.4); } if (t < run) return look(.8, 1.55, 2.9 - (w - 1) * 2, 0, 1.25, 6);
    if (t < rel + .15) return look(1.7, 1.95, -12.9 - (w - 1) * 2, -.1, 1.05, -2); if (t < hit + .35) return look(1.7, 1.15, -6.2 + (w - 1) * 2, -.1, 1.1, -9.3);
    if (t < party) { const p = red.position; return look(-1.6, 1.5, -4.4 + (w - 1) * 2, p.x * .8, Math.max(1.4, p.y * .72), p.z); } const k = ease(part(t, party, c2.end + 1)); look(mixN(1.4, -.5, k), mixN(1.5, 2, k), mixN(-5.4, -4.6, k) + (w - 1) * 3, 0, 1.3, -9.5);
  }); my.removeFromParent();
}
