import { G, tick, drawHud, late, float, spend, suspect, lightFor, setNeed, later, runJobs } from './state.js';
import { tr, setText, getLang, setLang } from './lang.js';
import { capsFor, seen, markSeen, lightCaps } from './controls.js';
import { RULES, TASKS, BEATS, CHECKIN, SPAM, ENDINGS } from './data.js';
import { playBeat, clearPhone, openPhone, closePhone, say, wait, roast } from './phone.js';
import { bookAuto } from './booking.js';
import { render, stageUpdate, stats } from './stage.js';
import { lalit, updatePeople, takePortraits, faces } from './people.js';
import { showPad, onPress, held } from './input.js';
import { pollPad, watchPads, onPadChange } from './gamepad.js';
import { buzz, rumbleTick } from './haptics.js';
import { startAudio, sfx, music, hurry, ambience, audioTick, dur, preload, freeze } from './audio.js';
import * as S from './scenes.js';
import brush from './tasks/brush.js'; import room from './tasks/room.js'; import shoes from './tasks/shoes.js';
import road from './tasks/road.js'; import photo from './tasks/photo.js'; import run from './tasks/run.js';
import ready from './tasks/ready.js'; import flowers from './tasks/flowers.js'; import cobbler from './tasks/cobbler.js'; import market from './tasks/market.js'; import find from './tasks/find.js'; import { dateNight } from './date.js';

const make = { brush, room, shoes, road, photo, run, ready, flowers, cobbler, dash: market, find }, $ = id => document.getElementById(id);
const LATE = Symbol('late'), orLate = p => Promise.race([p, late.then(() => { throw LATE; })]);
let active = null;

function frame(now) {
  const dt = Math.min(.05, (now - frame.last) / 1000 || 0); frame.last = now; pollPad(dt, active?.inst);
  if (G.paused) { rumbleTick(); render(); return requestAnimationFrame(frame); }
  runJobs(dt); tick(dt); active?.step(dt); S.sceneUpdate?.(dt); rumbleTick(); updatePeople(dt); stageUpdate(dt); audioTick(dt); drawHud(); render(); requestAnimationFrame(frame);
}
// Shows a card and waits for a button. Resolves with the number of the button: 0 is the main one.
function card(html, buttons, cls = '', focus = true, redraw = null) {
  const c = $('card'); c.className = cls; c.innerHTML = html; c.hidden = false; redrawHow = redraw;
  return new Promise(r => [].concat(buttons).forEach((t, i) => { const b = document.createElement('button'); setText(b, t); if (i) b.className = 'second'; c.append(b); b.onclick = () => { startAudio(); c.hidden = true; redrawHow = null; r(i); }; if (!i && focus) b.focus({ preventScroll: true }); }));
}
const langButtons = () => `<div class="lang" role="group" aria-label="Language">${[['hi', 'Hinglish'], ['en', 'English']].map(([k, n]) => `<button data-lang="${k}" aria-pressed="${getLang() === k}">${n}</button>`).join('')}</div>`;
document.addEventListener('click', e => { const l = e.target.dataset?.lang; if (!l) return; setLang(l); document.querySelectorAll('[data-lang]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang === l))); if (G.paused) menu(); });

// ---------- pause ----------
function menu() {
  const m = $('menu'), task = active?.ctx.task; m.innerHTML = `<h2>${tr('Paused')}</h2>${langButtons()}${capsFor(task?.id)}`;
  const add = (t, f, cls = '') => { const b = document.createElement('button'); b.textContent = tr(t); b.className = 'go ' + cls; b.onclick = f; m.append(b); return b; };
  const first = add('Resume', () => pause(false)); if (active) add('Restart mission', () => { const a = active; pause(false); a.ctx.retry(); }, 'second'); m.hidden = false; first.focus({ preventScroll: true });
}
function pause(on) { if (on === G.paused || (on && $('pause').hidden)) return; G.paused = on; freeze(on); held.clear(); $('stage').classList.toggle('paused', on); if (on) menu(); else { $('menu').hidden = true; document.activeElement?.blur(); } }
$('pause').onclick = () => pause(!G.paused); watchPads(() => pause(true), () => buzz('hello'));
let redrawHow = null; onPadChange(() => { if (G.paused) menu(); redrawHow?.(); });      // the key guide on the screen follows the device in the player's hand
addEventListener('keydown', e => {
  if (/INPUT|TEXTAREA/.test(e.target.tagName) || e.repeat) return;
  if (e.code === 'KeyP' || (e.code === 'Escape' && (G.paused || !S.sceneUpdate))) { e.preventDefault(); e.stopImmediatePropagation(); pause(!G.paused); }
}, true);
// A message from Sam slides in during a task. The game never stops: answer it, or Sam gets more suspicious.
let unspam = () => {};
function spam(ask) {                                                        // ask: a message from Ria on the evening of the date
  unspam(); const s = $('spam'), back = ask?.[2] || 'Coming bro!', m = ask?.[1] || G.nextQ || SPAM[Math.floor(Math.random() * SPAM.length)]; G.nextQ = ''; s.hidden = false; sfx('buzz'); buzz('msg');
  s.innerHTML = '<img alt=""><p></p><button></button><i style="animation-duration:6s"></i>'; s.querySelector('img').src = faces[ask?.[3] || 'angry'] || ''; setText(s.querySelector('p'), m); if (ask) s.querySelector('button').textContent = tr(back) + tr(' (R)'); else setText(s.querySelector('button'), 'Coming bro! (R)'); say(m);
  const close = () => { stop(); off(); s.hidden = true; unspam = () => {}; }, reply = () => { close(); say(back, 'me'); }, off = onPress(c => c === 'KeyR' && reply());
  const stop = later(6000, () => { close(); if (ask) { G.date.missed++; float('You ignored Ria', 'warn'); return; } suspect(RULES.ignore); float('You ignored Sam', 'warn'); }); s.querySelector('button').onclick = reply; unspam = close;
}
// Out of time: the mission starts again, with the clock and Sam's suspicion as they were when it began.
async function playTask(task, n) {
  const start = { clock: G.clock, sus: G.sus, caught: G.caught, known: G.known, quiet: G.quiet }, day = G.date && { ...G.date, pts: { ...G.date.pts } }, limit = task.limit * (1 - G.cut); G.cut = 0;
  if (!seen(task.id)) { G.running = false; const off = lightCaps(); await card(`<h2>${tr(task.verb)}</h2><div id="guide">${capsFor(task.id)}</div>`, 'Start', 'how', false, () => ($('guide').innerHTML = capsFor(task.id))); off(); markSeen(task.id); }
  for (;;) {
    G.running = true; let how = await attempt(task, n, limit); if (how === 'won' || G.over) return;
    if (how === 'late') { G.running = false; sfx('lose'); how = await card(`<h2>${tr("Time's up!")}</h2><p>${tr('The mission starts again from the beginning.')}</p>`, ['Try again', 'Skip it, go anyway'], 'fail') ? 'skip' : 'retry'; }
    if (how === 'skip') { G.evidence[task.id] = true; G.running = true; spend(RULES.timeout, 'too slow, go anyway'); return; }
    Object.assign(G, start, { cut: 0 }); if (day) G.date = { ...day, pts: { ...day.pts } };
  }
}
function attempt(task, n, limit) {
  return new Promise(res => {
    S.rest(); document.activeElement?.blur(); const extras = [.45, ...RULES.extraAt.filter(n => G.sus >= n).map((_, i) => .65 + i * .2)].map(k => k * limit); if (n === 0 || G.quiet > 0) extras.length = 0; if (task.ask) extras.push(task.ask[0]);
    let t = limit, inst, finished = false;
    const end = how => {
      if (finished) return; finished = true; active = null; inst?.destroy(); unspam(); $('task').hidden = $('timer').hidden = true; showPad([]); $('taskLayer').replaceChildren(); hurry(0); if (how === 'won') { sfx('good'); buzz('scene'); } res(how);
    };
    const ctx = { task, layer: $('taskLayer'), blocked: false, pause: false, float, done: () => end('won'), retry: () => { G.running = true; end('retry'); } };
    setText($('verb'), task.verb); setText($('hint'), task.id === 'photo' && G.known ? 'No faking now. Send any real photo' : task.hint); $('task').hidden = $('timer').hidden = false;
    inst = make[task.id](ctx); ctx.abort = () => end('over');
    active = { step(dt) {
      if (!ctx.pause) {
        const was = Math.ceil(t); t -= dt; const k = Math.max(0, t / limit), [light, word] = lightFor(k); if (t < 6 && Math.ceil(t) < was) sfx('tick');
        $('timer').dataset.light = light; $('light').textContent = tr(word); $('secs').textContent = Math.max(0, Math.ceil(t)); $('ring').style.strokeDashoffset = 100 - k * 100; hurry(light === 'stop' ? 1 : light === 'slow' ? .4 : 0); setNeed(n, k);
        if (extras.length && limit - t > extras[0]) { extras.shift(); spam(task.ask); } if (t <= 0) return end('late');
      } inst.update(dt);
    }, ctx, inst };
  });
}
// What is on screen behind the phone while Sam calls, one for each task
const BEHIND = [S.roomIdle, null, null, null, S.rideIdle, S.pavement], SONG = ['home', 'home', 'home', 'road', 'road', 'run'];
async function game() {
  const q = new URLSearchParams(location.search), from = Math.max(0, Math.min(6, +q.get('task') || 1) - 1), show = ENDINGS[q.get('ending')] && q.get('ending'), date = q.get('date');   // ?task=4 or ?ending=honest jump ahead for testing and filming
  S.openClub(); music('chai'); preload(['Kal cricket? 10:30 sharp, ground pe.']);
  await card(langButtons(), '▶ Play', 'start'); $('pause').hidden = false;
  if (date) return dateNight({ playTask, card }, Math.max(1, Math.min(5, +date || 1)), /win|lose|slap/.test(date) ? date : '');              // ?date=1 to 5, or ?date=win, lose or slap
  if (!q.has('task') && !show) {
    await S.chaiNight(); say('Last night', 'note'); say('Cricket tomorrow. 10:30 sharp.'); say('Pakka! 10:30.', 'me'); say('This morning', 'note'); say('14 missed calls', 'note');
    music(''); await S.wakeUp(); G.claims.push({ at: '10:30', claim: 'said he is already on the way' }); music('home'); await S.logo();
  }
  $('hud').hidden = false; let ending = show;
  if (!show) try {
    for (let i = from; i < TASKS.length; i++) {
      G.running = false; G.task = i; setNeed(i); lalit.wear(i < 2 ? 'pyjama' : 'kit'); music(SONG[i]); ambience(i === 3 || i === 5 ? 1 : 0);
      if (i === 4) { ambience(.8); await S.busLeaves(); S.waitForAuto(); G.running = true; await orLate(bookAuto()); G.running = false; await S.autoComes(); }
      if (i === 5) await S.trafficJam();
      if (G.quiet > 0) G.quiet--; else { BEHIND[i]?.(); if (!BEHIND[i]) lalit.play('phone'); G.running = true; await orLate(playBeat(G.known ? CHECKIN : BEATS[i])); }
      if (i === 0) { G.running = false; await S.toBathroom(); }
      G.running = true; await orLate(playTask(TASKS[i], i));
    }
    ending = G.caught ? 'caught' : G.honest ? 'honest' : 'master';
  } catch (e) { if (e !== LATE) throw e; active?.ctx.abort(); S.rest(); clearPhone(); ending = 'late'; }
  G.running = false; G.over = true; const burn = roast(ending); await S.arrive(ending); if (ending !== 'late') await S.cricket(); openPhone();
  say(ending === 'late' ? 'We started. Bring water.' : 'You are in my team.'); await wait(500); for (const [l, w] of [['From tomorrow, no more larping.', 'me'], ['Tomorrow, 7 AM?', 'sam'], ["I'm already awake.", 'me']]) { say(l, w); await wait(dur(l) * 1000 + 250); } closePhone(); $('pause').hidden = true;
  const lies = G.claims.length, pj = G.evidence.room && ending !== 'late' ? ' ' + tr('You are also still wearing one pyjama leg.') : '', e = ENDINGS[ending], done = card(`<h2>${tr(e.title)}</h2><p>${tr(e.text)}${pj}</p><div id="roast"></div><p class="score">${ending === 'late' ? tr('Never made it by 11:00') : tr('Reached at') + ' ' + $('clock').textContent} · ${lies} ${tr(lies === 1 ? 'story told' : 'stories told')}</p><small>Music: Kevin MacLeod (incompetech.com), CC BY 4.0 · Voices: Sarvam AI</small>`, ending === 'late' && !show ? ['Restart the last mission', 'Play again'] : ending === 'late' ? ['Play again'] : ['That evening… ›', 'Play again'], 'end');
  burn.then(lines => { const r = $('roast'); lines.forEach(l => { const p = document.createElement('p'); p.textContent = `Sam: "${l}"`; r?.append(p); }); });
  const again = await done; if (ending !== 'late' && again === 0) return dateNight({ playTask, card });
  location.href = location.pathname + (ending === 'late' && !show && again === 0 ? '?task=' + (G.task + 1) : '');
}
if (import.meta.env.DEV) Object.assign(window, { __G: G, __stats: stats, __lalit: lalit, __win: () => active?.ctx.done(), __active: () => active, __spam: spam });
takePortraits(); requestAnimationFrame(frame); game();
