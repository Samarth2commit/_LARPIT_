import { G, suspect, spend, getCaught, timeText, float, later } from './state.js';
import { tr, getLang } from './lang.js';
import { RULES, TRUTH, CAUGHT, BACKUP } from './data.js';
import { sfx, speak, dur, preload } from './audio.js';
import { faces, lalit } from './people.js';
import { buzz } from './haptics.js';

const $ = id => document.getElementById(id), chat = $('chat'), replies = $('replies'), phone = $('phone'), status = $('phoneStatus');
export const wait = ms => new Promise(r => later(ms, r));

function bubble(who) {
  const d = document.createElement('div'); d.className = 'msg ' + who; chat.append(d);
  if (who !== 'note' && !$('hud').hidden) { const s = document.createElement('small'); s.textContent = timeText(); d.append(s); }
  return d;
}
// The phone is off the screen until something happens. peek() shows it for a moment, for example after a photo.
let closing; export function openPhone(shaking) { if (shaking) buzz('msg'); clearTimeout(closing); phone.inert = false; phone.classList.add('open'); down(); if (shaking) { phone.classList.add('buzz'); setTimeout(() => phone.classList.remove('buzz'), 700); } }
export function closePhone(ms = 0) { clearTimeout(closing); closing = setTimeout(() => { phone.classList.remove('open', 'buzz'); phone.inert = true; $('call').hidden = $('app').hidden = true; }, ms); }
const down = () => (chat.scrollTop = chat.scrollHeight);
export function say(text, who = 'sam') { bubble(who).prepend(tr(text)); down(); if (who === 'sam') sfx('msg'); if (who === 'me') { sfx('send'); lalit.talk(dur(text)); } speak(text); }
export function sayPhoto(src) { const i = new Image(); i.src = src; i.alt = 'The photo you sent'; bubble('me').prepend(i); i.onload = down; down(); }
// Both lies side by side, so being caught feels fair.
function showClash(old, now) { const d = bubble('note clash'); for (const [a, b] of [['You said', old], ['Now you say', now]]) { const p = document.createElement('p'), s = document.createElement('b'); s.textContent = tr(a) + ': '; p.append(s, `"${tr(b)}"`); d.append(p); } down(); }

// The clock never runs while Sam is typing, so slow replies can't cost the player time.
async function samTypes(lines) {
  const was = G.running; G.running = false; status.textContent = tr('typing…');
  for (const l of [].concat(lines)) { await wait(350); say(l); await wait(dur(l) * 1000); }
  status.textContent = 'online'; await wait(150); if (!G.over) G.running = was;
}
function choose(options, typed) {
  return new Promise(res => {
    const pick = o => { replies.replaceChildren(); res(o); };
    replies.replaceChildren(...options.map(o => { const b = document.createElement('button'); b.textContent = tr(o.t); if (o.k === 't') b.className = 'truth'; b.dataset.k = o.k; b.onclick = () => pick(o); return b; }));
    if (typed) {
      const f = document.createElement('form'), i = document.createElement('input'), b = document.createElement('button'); i.maxLength = 200; i.placeholder = tr('Or type your own lie…'); i.setAttribute('aria-label', 'Type your own reply to Sam'); i.autocomplete = 'off'; i.enterKeyHint = 'send';
      b.textContent = tr('Send'); f.append(i, b); f.onsubmit = e => { e.preventDefault(); const t = i.value.trim(); if (t) pick({ typed: true, t }); }; replies.append(f);
    }
    down();
  });
}
const shuffle = a => a.map(v => [Math.random(), v]).sort((x, y) => x[0] - y[0]).map(v => v[1]);

// Asks the AI what Sam thinks of a typed reply. Any problem at all: a written backup, never an error.
async function judge(reply, beat) {
  const was = G.running; G.running = false; status.textContent = tr('typing…'); let out = null;
  try {
    const r = await fetch('/api/sam', { method: 'POST', headers: { 'content-type': 'application/json' }, signal: AbortSignal.timeout(3000), body: JSON.stringify({ reply, question: beat.ask.join(' '), claims: G.claims.slice(-12), facts: beat.facts || [], suspicion: G.sus, known: G.known, lang: getLang() }) });
    if (r.ok) { const j = await r.json(); if (['perfect', 'risky', 'critical', 'truth'].includes(j.verdict) && j.sam_reply) out = j; }
  } catch { /* slow, offline or no key: use the backup below */ }
  G.lastJudge = out ? 'ai' : 'backup';
  if (!out) out = /overslept|woke up|still (in bed|at home|sleeping)|was sleeping|so gaya|so raha tha|abhi utha|neend (aa|mein)|late utha/i.test(reply) ? { verdict: 'truth' } : { verdict: 'risky', sam_reply: BACKUP[Math.floor(Math.random() * BACKUP.length)], new_claim: reply.slice(0, 80) };
  status.textContent = 'online'; if (!G.over) G.running = was; return out;
}

// The phone rings until the player answers
function ringing(video, name = 'Sam', img) {
  return new Promise(res => {
    const c = $('call'); c.className = video ? 'video' : ''; c.innerHTML = `<div><h3>${name}</h3><p>${tr(video ? 'Video call' : 'Calling')}…</p></div><img alt=""><button>${video ? '📹' : '📞'} ${tr('Answer')}</button>`; c.querySelector('img').src = img || faces[G.sus >= 40 ? 'angry' : 'cross'] || '';
    let next; const ring = () => { sfx('ring'); buzz('ring'); next = later(1500, ring); }, stop = () => { next(); c.hidden = true; res(); }; c.querySelector('button').onclick = stop; answer = stop; c.hidden = false; ring();
  });
}
let answer = () => {};

export async function playBeat(beat) {
  preload([...beat.ask, ...beat.replies.flatMap(r => [r.t, r.sam]), ...TRUTH.sam, TRUTH.t]); openPhone(true);
  if (/call/.test(beat.kind)) { await ringing(beat.kind === 'Video call'); if (G.over) return; } else sfx('buzz');
  say(beat.kind, 'note'); beat.ask.forEach(a => say(a)); if (beat.kind === 'Live location') { const m = document.createElement('div'); m.className = 'pin'; m.textContent = '📍'; chat.lastChild.prepend(m); down(); }
  let opts = shuffle(beat.replies);
  for (;;) {
    const o = await choose(G.known ? opts : [...opts, { k: 't', t: TRUTH.t }], true); if (G.over) return;
    say(o.t, 'me'); if (!o.typed) { const was = G.running; G.running = false; await wait(dur(o.t) * 1000); if (G.over) return; G.running = was; } let kind = o.k, claim = o.claim, line = o.sam, old = '';
    if (o.typed) {
      const j = await judge(o.t, beat); if (G.over) return;
      kind = j.verdict[0] === 't' ? (G.known ? 'p' : 't') : j.verdict[0]; line = j.sam_reply || 'Okay. Come fast.'; claim = j.new_claim; old = j.contradicts || ''; if (j.next_question) G.nextQ = j.next_question;
    }
    if (kind === 't') {
      G.honest = G.known = true; G.sus = 0; G.cut = 0; G.quiet = RULES.truth.quiet;
      await samTypes(TRUTH.sam); spend(RULES.truth.cost, 'Sam shouts'); float('The phone goes quiet', 'good'); break;
    }
    if (o.evidence && G.evidence[o.evidence]) { kind = 'r'; line = o.evidenceSam; }
    await samTypes(line); if (old) showClash(old, o.t);
    const r = { p: RULES.perfect, r: RULES.risky, c: RULES.critical }[kind];
    suspect(r.sus); G.cut = Math.max(G.cut, r.cut);
    if (kind === 'p') { float('Sam believes you', 'good'); sfx('good'); }
    if (kind === 'r') { float('Risky: next task is 15% shorter', 'warn'); sfx('bad'); }
    if (kind === 'c') { sfx('bad'); buzz('hit'); say('Caught lying. Try again.', 'note'); spend(r.cost, 'bad lie'); }
    if (G.sus >= 100) { await samTypes(CAUGHT); getCaught(); break; }
    if (kind !== 'c') { if (claim) G.claims.push({ at: timeText(), claim }); break; }
    opts = opts.filter(x => x !== o);
  }
  await wait(200); closePhone(); await wait(380);                              // the phone is gone before the task begins
}
export function clearPhone() { answer(); replies.replaceChildren(); closePhone(); }

// Two personal lines from Sam for the ending card. Shows nothing if the AI is not available.
export async function roast(ending) {
  if (!G.claims.length) return [];
  try { const r = await fetch('/api/roast', { method: 'POST', headers: { 'content-type': 'application/json' }, signal: AbortSignal.timeout(5000), body: JSON.stringify({ claims: G.claims.slice(-12), ending, lang: getLang() }) }); if (!r.ok) return []; const j = await r.json(); return Array.isArray(j.lines) ? j.lines.slice(0, 2) : []; } catch { return []; }
}

// A talk with someone on the phone in the evening story. lines: [who, text]. Returns the reply that worked, with the number of bad ones before it.
export async function chatWith({ name, face, call, lines, replies: list }) {
  const line = async (t, who) => { say(t, who); await wait(dur(t) * 1000 + 250); }; let opts = shuffle(list), miss = 0;
  $('phoneName').textContent = name; $('phoneFace').src = face; chat.replaceChildren(); replies.replaceChildren(); G.running = false; openPhone(true);
  if (call) await ringing(false, name, face); else await wait(500);
  for (const [who, t] of lines) await line(t, who);
  for (;;) {
    G.running = true; const o = await choose(opts, false); G.running = false; await line(o.t, 'me'); await line(o.a, 'sam');
    if (o.k !== 'c') { sfx(o.k === 'p' ? 'good' : 'pop'); await wait(300); closePhone(); await wait(380); return { ...o, miss }; }
    sfx('bad'); buzz('hit'); miss++; opts = opts.filter(x => x !== o);
  }
}
