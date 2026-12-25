import { RULES, TASKS, DATE } from './data.js';
import { faces } from './people.js';
import { tr } from './lang.js';

export const G = {
  clock: RULES.total, running: false, sus: 0, cut: 0, quiet: 0, task: 0,
  known: false, honest: false, caught: false, evidence: {}, claims: [], over: false, nextQ: '', paused: false, date: null,
};
// date.here: he is in the cafe, so being late does not get worse.
// Game time: these waits stop while the game is paused. Returns a function that cancels.
const jobs = new Set();
export function later(ms, f) { const j = { t: ms / 1000, f }; jobs.add(j); return () => jobs.delete(j); }
export function runJobs(dt) { for (const j of [...jobs]) if ((j.t -= dt) <= 0 && jobs.delete(j)) j.f(); }
const el = id => document.getElementById(id);
let endLate; export const late = new Promise(r => (endLate = r));

export const timeText = () => {
  if (G.date) return `7:${String(Math.floor((DATE.total - G.date.clock) / DATE.secPerMin)).padStart(2, '0')}`;
  const m = 30 + Math.floor((RULES.total - Math.max(0, G.clock)) / RULES.secPerMin);
  return m >= 60 ? '11:00' : `10:${m}`;
};
function checkLate() { if (G.clock <= 0 && !G.over) { G.over = true; G.running = false; endLate(); } }
// The date with Ria: points for each part, minus one for each minute after 7:30 and DATE.ignore for each message he ignored
export const lateMin = () => Math.min(DATE.lateMax, Math.max(0, Math.floor(-G.date.clock / DATE.secPerMin)));
export const datePoints = () => Math.max(0, Object.values(G.date.pts).reduce((a, b) => a + b, 0) - lateMin() - G.date.missed * DATE.ignore);
export function award(part, n) { G.date.pts[part] = n; float(`+${n} ♥`, n >= DATE.parts[part][1] * .6 ? 'good' : 'warn'); }
export function tick(dt) { if (G.date) { if (G.running && !G.date.here) G.date.clock -= dt; return; } if (G.running) { G.clock -= dt; checkLate(); } }

export function float(text, cls = '') {
  const d = document.createElement('div'); d.className = 'float ' + cls; d.textContent = tr(text);
  el('floats').replaceChildren(d); setTimeout(() => d.remove(), 1900);          // one at a time keeps the screen calm
}
export function spend(sec, why) {
  if (G.date) { G.date.clock -= sec / RULES.secPerMin * DATE.secPerMin; float(`−${Math.round(sec / RULES.secPerMin)} min  ${tr(why)}`, 'bad'); return; }
  G.clock -= sec; float(`−${Math.round(sec / RULES.secPerMin)} min  ${tr(why)}`, 'bad'); checkLate();
}
export function suspect(n) { G.sus = Math.max(0, Math.min(100, G.sus + n)); }
export function getCaught() {
  G.caught = G.known = true; G.sus = 0; G.quiet = RULES.caught.quiet;
  G.cut = Math.max(G.cut, RULES.caught.cut); spend(RULES.caught.cost, 'CAUGHT');
}
// Green = you have time, yellow = you may be late, red = you will be late. k: share of the time that is left.
export const LIGHTS = [['go', 'On time'], ['slow', 'Hurry'], ['stop', 'Late!']];
export const lightFor = (k, a = .5, b = .22) => LIGHTS[k > a ? 0 : k > b ? 1 : 2];
// The big clock compares what is left with what a normal player still needs.
let need = 0; export function setNeed(task, left = 1) { need = TASKS.slice(task + 1).reduce((n, t) => n + t.par + 9, 0) + (TASKS[task]?.par || 0) * left; }
export function drawHud() {
  if (G.date) {
    const n = datePoints(), f = faces[n >= DATE.need ? 'ria' : G.date.clock < 0 ? 'riaCross' : 'riaCalm']; el('clock').textContent = timeText(); el('hud').dataset.light = lightFor(G.date.clock / DATE.total, .35, 0)[0]; el('hud').classList.add('date');
    el('sus').style.setProperty('--sus', n + '%'); el('sus').dataset.pts = `♥ ${n}/${DATE.need}`; if (f && f !== shown) { shown = f; el('face').src = f; } return;
  }
  el('clock').textContent = timeText(); el('hud').dataset.light = lightFor(need ? G.clock / need : 1, 1.35, 1)[0];
  el('sus').style.setProperty('--sus', G.sus + '%'); el('sus').title = `Sam's suspicion: ${Math.round(G.sus)} of 100`;
  const f = faces[G.sus >= 70 ? 'angry' : G.sus >= 40 ? 'cross' : G.sus >= 20 ? 'doubt' : 'happy'];
  if (f && f !== shown) { shown = f; el('face').src = el('phoneFace').src = f; }
}
let shown = '';
