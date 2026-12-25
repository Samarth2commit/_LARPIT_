// Which thing is he standing next to? The distance is measured to the edge of the thing, so every side of it works, not one fixed spot.
// A thing has box: [x from, x to, z from, z to], the space it takes on the floor.
export const REACH = .85;
const near = (v, a, b) => Math.max(a, Math.min(b, v));
export const gap = ({ box: b }, x, z) => Math.hypot(x - near(x, b[0], b[1]), z - near(z, b[2], b[3]));
// The direction he must look in, from where he stands now: towards the inner half of the thing
export const towards = ({ box: b }, x, z) => { const w = (b[1] - b[0]) / 4, d = (b[3] - b[2]) / 4; return Math.atan2(near(x, b[0] + w, b[1] - w) - x, near(z, b[2] + d, b[3] - d) - z); };
// The best of several: the closest one, and if two are close, the one he looks at. extra(thing) can push one back in the queue.
export function nearest(list, x, z, face, extra = () => 0) {
  let best = null, score = 9; for (const s of list) { const g = gap(s, x, z); if (g > REACH) continue; const q = g + .3 * (1 - Math.cos(towards(s, x, z) - face)) + extra(s); if (q < score) { score = q; best = s; } } return best;
}
