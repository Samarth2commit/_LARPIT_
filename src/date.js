// The evening after cricket: Ria calls, and Lalit had forgotten the date. Films, order of play and the two endings.
// Everything he does well gives points (G.date.pts). Below DATE.need she is sitting with someone else.
import { play, convo, caption, wide, idle, rest } from './scenes.js';
import { look, box, live, group, puff, shake, sky } from './stage.js';
import { chaiClub, glass, roadWorld, vehicle, bathroom, bouquet, flowerStall, cafe } from './props.js';
import { street } from './tasks/run.js';
import { lalit, extra, faces, LOOKS } from './people.js';
import { chatWith, closePhone } from './phone.js';
import { sfx, music, ambience } from './audio.js';
import { RULES, DATE, DATE_TASKS, RIA_CALL, MONEY_CALL, DATE_ENDINGS } from './data.js';
import { G, award, spend, datePoints, lateMin, timeText } from './state.js';
import { tr } from './lang.js';
const clamp = n => Math.max(0, Math.min(1, n)), part = (t, a, b) => clamp((t - a) / (b - a)), ease = k => k * k * (3 - 2 * k), mixN = (a, b, k) => a + (b - a) * k, $ = id => document.getElementById(id);

// ---------- films ----------
function club() {
  chaiClub(); const r = lalit.root; lalit.wear('kit'); r.position.set(-.95, -.3, 0); r.rotation.y = 1.05; lalit.play('chat'); const sam = extra(LOOKS.sam, .95, 0, -1.05, 'chai'); sam.root.position.y = -.3; glass(sam.J.hr);
  extra(LOOKS.a, -4.4, -1.1, 1.2, 'chat').root.position.y = -.3; extra(LOOKS.c, -2.75, -1, -1.2, 'laugh'); return sam;
}
async function chai() {
  const sam = club(), w = wide(), c = convo(1.2, [['sam', 'Kya over tha bhai! Chai meri taraf se.', sam], ['lalit', 'Aaj ka din perfect hai. Kuch bhoola toh nahi?']]), ring = c.end + .3, c2 = convo(ring + 1.5, [['lalit', 'Ria?! Arre… aaj toh DATE thi!'], ['sam', 'Kaun hai?', sam], ['lalit', 'Koi nahi! Woh… hostel warden.']]);
  await play(c2.end + .4, 'That evening. Chai Club, again.', (t, once) => {
    c.tick(t, once); c2.tick(t, once); once('r1', ring, () => { sfx('ring'); lalit.play('phonesit'); r(); }); once('r2', ring + .9, () => sfx('ring')); once('sus', c2.L[1].a, () => sam.face('cross')); once('lie', c2.L[2].a, () => lalit.face('happy'));
    const k = ease(part(t, ring, ring + .5)), z = ease(part(t, 0, 2.5)); look(mixN(mixN(-2.5, .2, z), .5, k), mixN(mixN(2.8, 1.8, z), 1.45, k), mixN(mixN(7, 4.3, z), 2.5, k) * w, mixN(0, -.7, k), mixN(1.15, 1, k), mixN(-.8, 0, k));
  }); function r() { caption(''); lalit.face('shock'); }
}
function chaiIdle() { const sam = club(); sam.play('chat'); lalit.play('phonesit'); lalit.face('shock'); idle(() => { const w = wide(); look(w < 1.2 ? .6 : -.6, 1.6, 3.4 * w, w < 1.2 ? .5 : -.7, 1, 0); }); }
async function cabHome() {
  roadWorld(); const r = lalit.root, cab = vehicle('hatch', undefined, 0xf2c230), w = wide(), c = convo(.3, [['lalit', "Bhaiya, Boys' Hostel! Jaldi!"]]); lalit.play('wave'); lalit.face('shout'); r.position.set(1.1, .1, -5.4); const go = Math.max(2.1, c.end);
  await play(go + 2, '', (t, once) => {
    c.tick(t, once); const come = 1 - (1 - part(t, .1, 1.4)) ** 3, off = part(t, go + .3, go + 2); cab.g.position.set(mixN(-13, 1.1, come) + off * off * 16, 0, -4); cab.roll(come < 1 || off ? .12 : 0); once('horn', .8, () => sfx('horn'));
    const k = part(t, go - .5, go); r.position.set(1.1, .1 + Math.sin(k * Math.PI) * .5, mixN(-5.4, -4.2, k)); r.scale.setScalar(1 - k * .5); once('hop', go - .5, () => lalit.play('jump')); once('in', go, () => { r.visible = false; sfx('door'); }); once('eng', go + .3, () => sfx('engine')); look(-1, 2, 1 + (w - 1) * 5, .9, .9, -4.6);
  });
}
async function groom() {
  bathroom(); const r = lalit.root, w = wide(), c = convo(1.7, [['lalit', 'Muh dhona, baal set. Ab shirt!']]); r.position.set(0, 0, 0); lalit.play('search'); lalit.face('sleep'); sfx('water');
  await play(c.end + .5, '', (t, once) => {
    c.tick(t, once); for (let i = 0; i < 4; i++) once('w' + i, .2 + i * .3, () => { sfx('splash'); puff(0, 1.2, .35, { c: 0xbfeaf7, n: 9, size: .035, speed: 1.4, up: 1.3, gravity: 6 }); }); once('up', 1.5, () => { lalit.play('mirror'); lalit.face('happy'); }); look(Math.sin(t) * .04, 1.42, 1.7 * w, 0, 1.25, 0);
  });
}
async function noWallet() {
  street(); flowerStall(40, -.9); const r = lalit.root, w = wide(), man = extra(LOOKS.b, 40, -1.75, 0, 'idle'), c = convo(.4, [['lalit', 'Wallet… wallet kahan hai?!'], ['lalit', 'Purani pant mein! Sam se maangta hoon.']]); lalit.wear('date'); r.position.set(41.1, 0, .5); r.rotation.y = .1; lalit.play('search'); lalit.face('shock'); man.face('cross'); const gift = bouquet(G.date.flower, man.J.hr); gift.rotation.x = 1.2;
  await play(c.end + .4, '', (t, once) => { c.tick(t, once); once('pat', .2, () => sfx('drag')); once('ph', c.L[1].a, () => { lalit.play('phone'); lalit.face('cross'); }); look(40.9, 1.7, 4.2 * w, 40.7, 1.15, -.5); });
}
function stallIdle() { street(); flowerStall(40, -.9); const r = lalit.root; lalit.wear('date'); r.position.set(41.1, 0, .5); r.rotation.y = -.2; lalit.play('phone'); lalit.face('sad'); extra(LOOKS.b, 40, -1.75, .3, 'idle').face('cross'); idle(() => { const w = wide(); look(w < 1.2 ? 41.8 : 41, 1.7, 4.2 * w, w < 1.2 ? 41.6 : 41, 1.15, 0); }); }
async function toCobbler() {
  street(); const r = lalit.root, w = wide(), X = 60; for (const s of [-1.1, 1.1]) box(.07, 1.9, .07, 0x6d4526, X + 1.2 + s, .95, -1.3); box(2.6, .07, 1.3, 0x2463b0, X + 1.2, 1.95, -1.1).rotation.x = .2; box(.9, .4, .5, 0x6d4526, X + 1.2, .2, -.35); const mochi = extra({ ...LOOKS.driver, shirt: 0x9ed0c4 }, X + 1.2, -1.05, 0, 'chai'); mochi.root.position.y = -.35;
  const c = convo(.9, [['lalit', 'Bhaiya, jaldi! Date hai!'], ['mochi', 'Baitho. Paanch keel lagegi.', mochi]]); lalit.wear('date'); const gift = bouquet(G.date.flower, lalit.rig.J.hl); gift.scale.setScalar(.8); r.rotation.y = Math.PI / 2; lalit.play('tired'); lalit.face('sad');
  await play(c.end + .4, '', (t, once) => { c.tick(t, once); r.position.set(mixN(X - 3.4, X - .1, part(t, 0, 1.3)), Math.abs(Math.sin(t * 6)) * .07 * (t < 1.3 ? 1 : 0), 0); once('stop', 1.3, () => { lalit.play('point'); lalit.face('shout'); r.rotation.y = 1.3; }); look(X + .3, 1.8, 4.3 * w, X + .4, .95, -.4); }); gift.removeFromParent();
}
async function atCafe(win) {
  cafe(); const r = lalit.root, w = wide(), ria = extra(LOOKS.ria, .95, 0, -1.05, 'chat'), kind = G.date.flower || 'sunflower', gift = bouquet(kind, lalit.rig.J.hl); ria.root.position.y = -.3; ria.face('cross'); gift.scale.setScalar(.8); lalit.wear('date'); lalit.rig.J.hl.add(gift);
  const kabir = win ? null : extra(LOOKS.kabir, -.95, 0, 1.05, 'laugh'); if (kabir) { kabir.root.position.y = -.3; ria.face('happy'); ria.play('laugh'); }
  const c = convo(2.1, win ? [['ria', 'Pata hai kitne baje hain?', ria], ['lalit', 'Sorry! Shoe ka sole nikal gaya. Sach mein!'], ['ria', 'Naya bahana hai… par shoe sach mein toota hai.', ria], ['lalit', 'Yeh… tumhare liye.'], ['ria', kind === 'sunflower' ? 'Sunflowers! Tumhe yaad tha.' : 'Hmm. Sunflowers bola tha. Par cute hai.', ria], ['ria', 'Baitho. Agli baar 7:30 matlab 7:30.', ria]]
    : [['lalit', 'Ria! Sorry, main… yeh kaun hai?'], ['ria', 'Kabir. Woh time pe aaya tha.', ria], ['kabir', 'Hi bro. Nice flowers.', kabir], ['ria', 'Bahut late ho gaye, Lalit.', ria], ['lalit', 'Koi na… main bas 5 minutes mein aata hoon.']]);
  lalit.play('run'); lalit.face('shout'); const heart = () => puff(0, 1.7, .2, { c: 0xff5f8a, n: 12, size: .08, up: 1.5, speed: 1, life: 1.4 });
  await play(c.end + 1.2, win ? 'Cafe 7:30. She is still here.' : 'Cafe 7:30. She is not alone.', (t, once) => {
    c.tick(t, once); const k = 1 - (1 - part(t, 0, 1.7)) ** 3, end = win ? [-.75, 1.05] : [0, 1.9]; r.position.set(mixN(-4, end[0], k), 0, mixN(5.5, end[1], k)); r.rotation.y = mixN(2.6, win ? 2.1 : Math.PI, k); once('stop', 1.7, () => { lalit.play(win ? 'tired' : 'idle', .5); lalit.face(win ? 'sad' : 'shock'); sfx('pant'); if (!win) shake(.15); });
    if (win) {
      once('give', c.L[3].a, () => { lalit.play('point'); lalit.face('happy'); gift.removeFromParent(); lalit.rig.J.hr.add(gift); gift.rotation.x = 1.45; }); once('take', c.L[4].a - .1, () => { gift.removeFromParent(); ria.J.hr.add(gift); gift.rotation.x = 1.2; ria.face('happy'); ria.play('chai'); sfx('good'); heart(); music('chai'); });
      once('sit', c.L[5].a, () => heart()); if (t > c.L[5].a) { r.position.set(-.95, -.3, 0); r.rotation.y = 1.05; } once('sit2', c.L[5].a, () => { lalit.play('chat'); lalit.face('happy'); }); const z = ease(part(t, 1.5, 3)), q = ease(part(t, c.L[4].a - .3, c.L[4].a + .8)); look(mixN(mixN(-1.5, .1, z), .2, q), mixN(2.4, 1.7, z), mixN(mixN(7.5, 5, z), 3.6, q) * w, 0, 1.05, 0);
    } else {
      once('turn', c.L[1].a, () => { kabir.play('chat'); ria.play('chat'); ria.face('cross'); }); once('drop', c.L[3].a, () => { gift.removeFromParent(); lalit.face('sad'); sfx('trip'); const g = live(group()); const b = bouquet(kind, g); b.rotation.z = 1.5; g.position.set(r.position.x + .35, .12, r.position.z + .1); music(''); });
      const go = c.L[4].b, a = part(t, go - .2, go + 1.4); once('go', go - .2, () => { lalit.play('tired', .7); sfx('lose'); ria.play('laugh'); ria.face('happy'); }); if (a) { r.rotation.y = -.5; r.position.set(mixN(0, -1.4, a), 0, mixN(1.9, 4, a)); } const z = ease(part(t, 1.5, 3)); look(mixN(1.4, 0, z), mixN(2.6, 2, z), mixN(8, 6.1, z) * w, 0, 1, .4);
    }
  });
  gift.removeFromParent();
}

// ---------- order of play ----------
// tools: playTask and card from main.js. from: 1 the whole evening, 2 getting ready, 3 flowers, 4 the run. show: 'win' or 'lose' plays only that ending.
export async function dateNight({ playTask, card }, from = 1, show = '') {
  G.date = { clock: DATE.total, pts: {}, flower: '', missed: 0 }; Object.assign(G, { over: false, running: false, sus: 0, cut: 0, quiet: 9, nextQ: '' }); sky.evening = true; ambience(0); $('hud').hidden = $('pause').hidden = false; closePhone();
  if (from > 1 || show) for (const k of Object.keys(DATE.parts).slice(0, { 2: 1, 3: 4, 4: 6 }[from] ?? 8)) G.date.pts[k] = Math.round(DATE.parts[k][1] * (show === 'lose' ? .3 : .7));       // a jump ahead for testing: the parts before it count as average
  if (from > 1 || show) { G.date.flower = 'sunflower'; G.date.clock -= { 2: 25, 3: 80, 4: 105 }[from] ?? 170; }
  const task = async id => { G.running = true; await playTask(DATE_TASKS[id], 0); G.running = false; }, less = (o, part) => award(part, Math.max(0, o.n - o.miss * 3));
  if (!show) {
    if (from <= 1) {
      music('chai'); await chai(); chaiIdle(); less(await chatWith({ name: 'Ria', face: faces.riaCalm, call: true, ...RIA_CALL }), 'call'); rest(); music('home'); await cabHome(); await groom();
    }
    if (from <= 2) { music('home'); await task('ready'); }
    if (from <= 3) { music('road'); await task('flowers'); if (!G.date.flower) G.date.flower = 'plastic'; await noWallet(); stallIdle(); less(await chatWith({ name: 'Sam', face: faces.happy, ...MONEY_CALL }), 'lie'); rest(); }
    music('run'); ambience(1); await task('dash'); ambience(0); await toCobbler(); await task('cobbler'); spend(Math.max(DATE.cobblerMin, Math.floor(G.date.clock / DATE.secPerMin) + 2) * RULES.secPerMin, 'at the cobbler');          // nails take time. A fast player waits longer: nobody is there before 7:31, because the story says he is late
  }
  const points = datePoints(), win = points >= DATE.need, late = lateMin(), e = DATE_ENDINGS[win ? 'win' : 'lose'], when = timeText(); music(win ? 'home' : 'chai'); await atCafe(win); G.over = true; $('pause').hidden = true;
  const rows = Object.entries(DATE.parts).map(([k, [name, max]]) => `<li><span>${tr(name)}</span><b>${G.date.pts[k] || 0}/${max}</b></li>`).join('') + (late ? `<li class="minus"><span>${tr('Late')} (${when})</span><b>−${late}</b></li>` : '') + (G.date.missed ? `<li class="minus"><span>${tr('Ignored Ria')}</span><b>−${G.date.missed * DATE.ignore}</b></li>` : '');
  const again = await card(`<h2>${tr(e.title)}</h2><p>${tr(e.text)}</p><ul class="points">${rows}</ul><p class="score">♥ ${points} · ${tr('Ria needed')} ${DATE.need}</p>`, ['Try the date again', 'Play again'], 'end');
  location.href = location.pathname + (again ? '' : '?date=1');
}
