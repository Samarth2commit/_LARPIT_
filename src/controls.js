// "Which button does what": drawn as keys. Shown before a mission the first time, and always in the pause menu.
import { tr } from './lang.js';
import { DATE_TASKS } from './data.js';
import { padShown, glyphFor, glyphHtml, padText } from './glyphs.js';
const LR = [['←', 'ArrowLeft KeyA', 'Left'], ['→', 'ArrowRight KeyD', 'Right']], ALL = [...LR, ['↑', 'ArrowUp KeyW', 'Up'], ['↓', 'ArrowDown KeyS', 'Down']], SPACE = [['Space', 'Space']];
const HOW = {
  brush: [[SPACE, 'Hold, let go in the green'], [LR, 'Scrub: left, right, left, right'], [SPACE, 'Rinse, 3 times']],
  room: [[ALL, 'Run around'], [SPACE, 'Search this place'], [[['Click', 'Mouse']], 'Go there'], [[['Mouse drag', 'Drag']], 'Turn the camera']],
  shoes: [[[['Mouse drag', 'Drag']], 'Rub off the mud'], [[['Click', 'Mouse']], 'Lace holes 1 to 6']],
  road: [[ALL, 'Move one step'], [[['Mouse drag', 'Drag']], 'Turn the camera']],
  photo: [[LR, 'Turn to aim'], [SPACE, 'Send the photo']],
  ready: [[ALL, 'Run around, move the iron'], [SPACE, 'Use what is near, hold to scoop and spray'], [LR, 'Soap and comb: follow the arrows'], [[['Mouse drag', 'Drag']], 'Turn the camera']],
  flowers: [[LR, 'Choose a bucket, then wind the ribbon'], [SPACE, 'Add this flower'], [[['↓', 'ArrowDown KeyS', 'Down']], 'Take the last one out'], [[['Mouse drag', 'Drag']], 'Drag a flower to the paper']],
  dash: [[ALL, 'Walk anywhere, keep the flowers safe'], [SPACE, 'Shout: people step aside']],
  find: [[ALL, 'Walk around the cafe'], [SPACE, 'Ask at a table. The barista has a clue'], [[['Mouse drag', 'Drag']], 'Turn the camera']],
  cobbler: [[SPACE, 'Hammer, when the needle is in the green']],
  run: [[[LR[1]], 'Hold to sprint'], [SPACE, 'Jump over low things'], [[['↓', 'ArrowDown KeyS', 'Down']], 'Slide under high things'], [[['C', 'KeyC']], 'Change the camera']],
};
// The same mission on a controller
const PAD = { brush: 'Controller: hold and tap A · scrub with the left stick or D-pad', room: 'Controller: left stick or D-pad to move · A to search · LB and RB turn the camera', shoes: 'Controller: left stick moves the pointer · hold A to rub · A for the holes', road: 'Controller: left stick or D-pad, one step each', photo: 'Controller: left stick or D-pad to aim · A to send', ready: 'Controller: left stick or D-pad to move, soap, comb and iron · A to use, scoop and spray', flowers: 'Controller: left stick or D-pad to choose · A to add · left and right for the ribbon', dash: 'Controller: left stick to walk · A to shout', cobbler: 'Controller: A to hammer', find: 'Controller: left stick to walk · A to ask · LB and RB turn the camera', run: 'Controller: hold right to sprint · A to jump · B to slide · Y for the camera' };
const COMMON = [[[['R', 'KeyR']], 'Answer Sam'], [[['P', 'KeyP']], 'Pause']];
export function capsFor(id) {
  if (padShown()) {                                                       // on a controller: its own buttons, in its own colours
    const one = codes => { const c = codes.split(' ')[0]; return glyphFor(c) === undefined ? '' : glyphHtml(glyphFor(c)); }, list = [...(HOW[id] || []), ...(DATE_TASKS[id]?.ask ? [[[['R', 'KeyR']], 'Answer Ria']] : DATE_TASKS[id] ? [] : COMMON.slice(0, 1)), COMMON[1]].filter(([keys]) => !/Mouse|Drag/.test(keys[0][1]));
    const slide = /^(run)$/.test(id);
    return `<ul class="caps">${list.map(([keys, what]) => `<li><span>${/Arrow/.test(keys[0][1]) ? (slide && /Down/.test(keys[0][1]) ? glyphHtml(1) : '🕹✚'.match(/./gu).map(k => `<kbd class="btn wide" data-codes="ArrowUp ArrowDown ArrowLeft ArrowRight">${k}</kbd>`).join('')) : keys.map(k => one(k[1])).join('')}</span><em>${tr(what)}</em></li>`).join('')}</ul>${id ? `<p class="try">${padText(tr(PAD[id]))}</p>` : ''}`;
  }
  const row = ([keys, what]) => `<li><span>${keys.map(([k, codes, name]) => `<kbd data-codes="${codes}">${tr(k)}${name ? `<small>${tr(name)}</small>` : ''}</kbd>`).join('')}</span><em>${tr(what)}</em></li>`;
  const touch = matchMedia('(pointer:coarse)').matches; return `<ul class="caps">${[...(HOW[id] || []), ...(DATE_TASKS[id]?.ask ? [[[['R', 'KeyR']], 'Answer Ria']] : DATE_TASKS[id] ? [] : COMMON.slice(0, 1)), COMMON[1]].map(row).join('')}</ul>${id ? `<p class="try">${tr(touch ? 'Use the buttons at the bottom of the screen.' : 'Press the keys to try them.')}</p>` : ''}`;
}
// Keys on the card light up when they are pressed. Enter starts the mission.
export function lightCaps() {
  const f = e => { if (e.code === 'Enter' && e.type === 'keydown') { document.querySelector('#card.how > button')?.click(); return; } if (/^(Arrow|Space)/.test(e.code) && e.target.tagName !== 'BUTTON') e.preventDefault(); document.querySelectorAll('#card kbd').forEach(k => (k.dataset.codes || '').split(' ').includes(e.code) && k.classList.toggle('lit', e.type === 'keydown')); };
  for (const n of ['keydown', 'keyup']) addEventListener(n, f); return () => { for (const n of ['keydown', 'keyup']) removeEventListener(n, f); };
}
let known = []; try { known = JSON.parse(localStorage.getItem('larpit-seen')) || []; } catch { /* a new player */ }
export const seen = id => known.includes(id);
export function markSeen(id) { known.push(id); try { localStorage.setItem('larpit-seen', JSON.stringify(known)); } catch { /* fine, shown again next time */ } }
