// Lalit books an auto on his phone. The clock runs, so every wrong tap costs real time.
import { openPhone, closePhone, wait } from './phone.js';
import { sfx, speak, dur } from './audio.js';
import { lalit } from './people.js';
import { buzz } from './haptics.js';
import { G } from './state.js';
import { tr } from './lang.js';
const app = document.getElementById('app');
const show = (map, body) => { app.innerHTML = `<header>JaldiAuto</header><div class="map">${map}</div><section>${body}</section>`; };
const tap = () => new Promise(r => { app.onclick = e => { const b = e.target.closest('button[data-k]'); if (!b || b.disabled) return; sfx('pop'); buzz('step'); app.onclick = null; r(b.dataset.k); }; });
const HERE = '<b style="left:10%;top:66%">' + '📍</b>', GROUND = '<b style="right:8%;top:14%">Cricket Ground</b>';
const say = async (text, me) => { if (me) lalit.talk(dur(text)); speak(text); await wait(dur(text) * 1000 + 150); };
export async function bookAuto() {
  app.hidden = false; openPhone(true); sfx('msg'); const over = () => G.over;
  for (let first = true; !over(); first = false) {                                          // 1. choose a ride
    show(HERE + GROUND, `<h3>${tr(first ? 'Where to? Cricket Ground' : 'Too far away. Choose again')}</h3><button data-k="cab"><span>🚗 Cab<br>9 ${tr('min away')}</span><b>₹240</b></button><button data-k="auto"><span>🛺 Auto<br>1 ${tr('min away')}</span><b>₹60</b></button><button data-k="bike"><span>🛵 Bike<br>6 ${tr('min away')}</span><b>₹35</b></button>`);
    if (await tap() === 'auto') break; sfx('bad');
  }
  for (let tries = 0; !over(); tries++) {                                                   // 2. find a driver
    show(HERE + GROUND + '<div class="wave"></div>', `<h3>${tr('Finding a driver…')}</h3><p>${tr("Looking near Boys' Hostel")}</p>`); await wait(1300); if (over()) break;
    if (!tries) {
      show(HERE + GROUND, `<h3>${tr('Raju cancelled the ride')}</h3><p>${tr('Reason: "Too much traffic there"')}</p><button class="main" data-k="again">${tr('Try again')}</button>`); sfx('bad'); lalit.face('shock'); say('Driver cancelled? Seriously?!', true); await tap(); continue;
    }
    show(HERE + GROUND, `<h3>${tr('Shankar is calling…')}</h3><p>${tr('Haan bhaiya, cash ya online?')}</p><button data-k="cash">Cash!</button><button data-k="online">Online</button>`); sfx('ring'); buzz('ring'); speak('Haan bhaiya, cash ya online?');
    if (await tap() === 'cash') { lalit.face('happy'); await say('Cash! Bas jaldi aao!', true); break; }
    show(HERE + GROUND, `<h3>${tr('Shankar cancelled the ride')}</h3><button class="main" data-k="again">${tr('Try again')}</button>`); sfx('bad'); speak('Online? Phir rehne do.'); await tap();
  }
  if (!over()) {                                                                            // 3. he is coming
    show(HERE + GROUND + '<i style="left:76%;top:20%">🛺</i>', `<h3>${tr('Shankar is on the way')}</h3><p>Cash ₹60</p>`); sfx('good'); buzz('equip'); speak('Theek hai, aa raha hoon.'); setTimeout(() => { const i = app.querySelector('i'); if (i) Object.assign(i.style, { left: '13%', top: '50%' }); }, 60); await wait(1900);
  }
  closePhone(); await wait(250);
}
