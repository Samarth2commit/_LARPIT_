// Which controller is it, and what is written on its buttons. Every prompt in the game goes through here, so a PlayStation player sees ✕ and an Xbox player sees A.
import { setDress } from './lang.js';
// Button order of a standard gamepad: bottom, right, left, top, left shoulder, right shoulder, ..., start
const X = { 0: ['A', '#3fae5a'], 1: ['B', '#d8402f'], 2: ['X', '#2c78d4'], 3: ['Y', '#e0a21a'], 4: ['LB'], 5: ['RB'], 9: ['☰'] };
const FAMILY = {
  xbox: X, steam: X, generic: X,
  playstation: { 0: ['✕', '#4f7fd6'], 1: ['○', '#d8404f'], 2: ['□', '#c65fa8'], 3: ['△', '#2f9f86'], 4: ['L1'], 5: ['R1'], 9: ['Options'] },
  nintendo: { 0: ['B', '#e09a1a'], 1: ['A', '#d8402f'], 2: ['Y', '#3fae5a'], 3: ['X', '#2c78d4'], 4: ['L'], 5: ['R'], 9: ['+'] },
};
// Browsers write the maker as a number (054c = Sony) or only as a name. First match wins.
const KNOWN = [
  [/0ce6|0df2|dualsense/i, 'playstation', 'PS5 DualSense'], [/05c4|09cc|0ba0|dualshock ?4/i, 'playstation', 'PS4 DualShock 4'], [/0268|dualshock ?3|playstation\(?r?\)? ?3/i, 'playstation', 'PS3 DualShock 3'], [/054c|sony|playstation/i, 'playstation', 'PlayStation'],
  [/2009|pro controller/i, 'nintendo', 'Nintendo Switch Pro'], [/200[67e]|joy-?con/i, 'nintendo', 'Nintendo Joy-Con'], [/057e|nintendo/i, 'nintendo', 'Nintendo'],
  [/28de.*12|steam deck/i, 'steam', 'Steam Deck'], [/28de|steam|valve/i, 'steam', 'Steam Controller'],
  [/0b1[23]|series [xs]/i, 'xbox', 'Xbox Series'], [/02(d1|dd|e0|ea|fd)|xbox one/i, 'xbox', 'Xbox One'], [/028e|xbox 360/i, 'xbox', 'Xbox'], [/045e|xbox|xinput|microsoft/i, 'xbox', 'Xbox'],
  [/2dc8|8bitdo/i, 'xbox', '8BitDo'], [/046d|logitech/i, 'xbox', 'Logitech'], [/1532|razer/i, 'xbox', 'Razer'], [/0e6f|pdp/i, 'xbox', 'PDP'], [/0f0d|hori/i, 'xbox', 'HORI'], [/20d6|24c6|powera/i, 'xbox', 'PowerA'],
];
// The numbers of the maker and the model only count where the browser put them, so they are looked for in the ids, not in the whole name
export function identify(id = '') {
  const m = id.match(/vendor:\s*([0-9a-f]{4}).*product:\s*([0-9a-f]{4})/i) || id.match(/^([0-9a-f]{3,4})-([0-9a-f]{3,4})-/i), code = m ? `${m[1].padStart(4, '0')}:${m[2].padStart(4, '0')}` : '', name = id.replace(/\(.*?\)|vendor:.*|^[0-9a-f]{3,4}-[0-9a-f]{3,4}-/gi, '').trim();
  const maker = code.slice(0, 4), known = KNOWN.find(([r]) => r.test(name)) || KNOWN.find(([r, f]) => code && r.test(code) && ({ '054c': 'playstation', '057e': 'nintendo', '28de': 'steam' }[maker] || 'xbox') === f);
  const byName = known && !/^(Xbox|PlayStation|Nintendo)$/.test(known[2]) ? known : KNOWN.find(([r, f]) => maker && r.test(code) && (maker === '054c') === (f === 'playstation') && (maker === '057e') === (f === 'nintendo') && /045e|054c|057e|28de/.test(maker)) || known;
  return byName ? { family: byName[1], name: byName[2] } : { family: 'generic', name: name.slice(0, 28) || 'Controller' };
}
let on = false, family = 'xbox'; const CODE = { Space: 0, Escape: 1, KeyR: 2, KeyC: 3, KeyQ: 4, KeyE: 5, KeyP: 9 };
export const glyph = i => (FAMILY[family][i] || ['?'])[0];
export const glyphHtml = i => { const [t, c] = FAMILY[family][i]; return `<kbd data-codes="${Object.keys(CODE).find(k => CODE[k] === i)}" class="btn${c ? '' : ' wide'}" ${c ? `style="--b:${c}"` : ''}>${t}</kbd>`; };
export const glyphFor = code => CODE[code];
// While a controller is used: Space, R, C and the arrows in any sentence become its own buttons
const STICK = '🕹';
const dress = t => (on ? t.replace(/Arrows or WASD|Arrows ya WASD|arrows or click|arrows ya click|Arrows or drag|Arrows ya drag|keys or drag|keys ya drag|Drag or ← →|Drag ya ← →|← →/g, STICK).replace(/\bSpace\b/g, glyph(0)).replace(/\(R\)/g, `(${glyph(2)})`).replace(/↓(?= slide)/g, glyph(1)).replace(/\bC(?= camera)/g, glyph(3)).replace(/→(?= ·)|(?<=Hold )→|→(?= dabao)/g, STICK + '→') : t);
// Sentences that are only about the controller are written with Xbox letters
export const padText = t => t.replace(/\b(LB|RB|A|B|X|Y)\b/g, m => glyph({ A: 0, B: 1, X: 2, Y: 3, LB: 4, RB: 5 }[m]));
export function useGlyphs(active, id) { const f = identify(id).family; if (active === on && f === family) return false; on = active; family = f; document.body.dataset.pad = active ? f : ''; setDress(dress); return true; }
export const padShown = () => on;
export const useKey = () => (on ? glyphHtml(0) : `<kbd>Space</kbd>`);                     // the button for "do it", next to a thing in the world
