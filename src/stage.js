// The 3D stage: renderer, lights, camera, simple shapes, and "bake", which merges still shapes into one fast mesh.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

const canvas = document.getElementById('gl'), host = document.getElementById('stage');
export const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, preserveDrawingBuffer: true });   // kept, so the photo to Sam is never black
renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75));
renderer.shadowMap.enabled = true;
export const scene = new THREE.Scene();
export const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 260);
scene.add(camera);
const hemi = new THREE.HemisphereLight(0xeaf6ff, 0xc99f6b, 1.7); scene.add(hemi);
const sun = new THREE.DirectionalLight(0xffeccb, 2.5); sun.castShadow = true;
Object.assign(sun.shadow.camera, { left: -17, right: 17, top: 17, bottom: -17, far: 60 });
sun.shadow.mapSize.set(2048, 2048); sun.shadow.normalBias = 0.03; sun.shadow.radius = 3;
scene.add(sun, sun.target);
new ResizeObserver(() => {
  const w = host.clientWidth, h = host.clientHeight; if (!w || !h) return;
  renderer.setSize(w, h, false); camera.aspect = w / h; camera.fov = w / h < 1 ? 62 : 45; camera.updateProjectionMatrix();
}).observe(host);

// ---------- materials ----------
const ramp = new THREE.DataTexture(new Uint8Array([120, 190, 235, 255]), 4, 1, THREE.RedFormat);
ramp.minFilter = ramp.magFilter = THREE.NearestFilter; ramp.needsUpdate = true;
const mats = new Map();
export const mat = c => {
  if (!mats.has(c)) { const m = new THREE.MeshToonMaterial({ color: c, gradientMap: ramp }); m.userData.flat = true; mats.set(c, m); }
  return mats.get(c);
};
const bakedMat = new THREE.MeshToonMaterial({ vertexColors: true, gradientMap: ramp });
const glows = new Map();
export const glow = c => { if (!glows.has(c)) glows.set(c, new THREE.MeshBasicMaterial({ color: c })); return glows.get(c); };

// ---------- shapes ----------
let world = new THREE.Group(), cur = world; scene.add(world);
const geos = new Map();
const geo = (key, make) => { if (!geos.has(key)) geos.set(key, make()); return geos.get(key); };
function put(g, c, x, y, z, parent) {
  const m = new THREE.Mesh(g, typeof c === 'number' ? mat(c) : c);
  m.position.set(x, y, z); m.castShadow = m.receiveShadow = true; (parent || cur).add(m); return m;
}
export function box(w, h, d, c, x = 0, y = 0, z = 0, parent) {
  const min = Math.min(w, h, d), plain = min < .05 || Math.max(w, h, d) > 9;
  return put(geo(`b${w},${h},${d}`, () => plain ? new THREE.BoxGeometry(w, h, d) : new RoundedBoxGeometry(w, h, d, 2, Math.min(.07, min * .28))), c, x, y, z, parent);
}
export const cyl = (r1, r2, h, c, x = 0, y = 0, z = 0, parent, seg = 16) => put(geo(`c${r1},${r2},${h},${seg}`, () => new THREE.CylinderGeometry(r1, r2, h, seg)), c, x, y, z, parent);
export const ball = (r, c, x = 0, y = 0, z = 0, parent, sx = 1, sy = 1, sz = 1) => { const m = put(geo('s' + r, () => new THREE.SphereGeometry(r, 18, 14)), c, x, y, z, parent); m.scale.set(sx, sy, sz); return m; };
export const pill = (r, len, c, x = 0, y = 0, z = 0, parent) => put(geo(`p${r},${len}`, () => new THREE.CapsuleGeometry(r, len, 5, 14)), c, x, y, z, parent);
export const ring = (r, tube, c, x = 0, y = 0, z = 0, parent, arc = Math.PI * 2) => put(geo(`t${r},${tube},${arc}`, () => new THREE.TorusGeometry(r, tube, 8, 24, arc)), c, x, y, z, parent);
export const dome = (r, c, x = 0, y = 0, z = 0, parent, part = .5) => put(geo(`d${r},${part}`, () => new THREE.SphereGeometry(r, 20, 12, 0, Math.PI * 2, 0, Math.PI * part)), c, x, y, z, parent);
// A side outline (x, y points) pushed out along z. Used for cars, shoes and roofs.
export function ext(points, w, c, x = 0, y = 0, z = 0, parent, bevel = .06, taper = null) {
  const g = geo(`e${points},${w},${bevel}`, () => {
    const s = new THREE.Shape(points.map(p => new THREE.Vector2(p[0], p[1]))), d = w - bevel * 2;
    const e = new THREE.ExtrudeGeometry(s, { depth: d, steps: taper ? 4 : 1, bevelEnabled: bevel > 0, bevelSize: bevel, bevelThickness: bevel, bevelSegments: taper ? 6 : 3, curveSegments: 10 }).translate(0, 0, -d / 2);
    if (taper) { const p = e.attributes.position; for (let i = 0; i < p.count; i++) p.setZ(i, p.getZ(i) * taper(p.getX(i))); e.computeVertexNormals(); }
    return e;
  });
  return put(g, c, x, y, z, parent);
}
// A face: a ball that gets narrower towards the chin
export function egg(r, c, x = 0, y = 0, z = 0, parent) {
  return put(geo('egg' + r, () => { const g = new THREE.SphereGeometry(r, 36, 28), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const k = Math.max(0, -p.getY(i) / r), w = 1 - .3 * k ** 1.5; p.setXYZ(i, p.getX(i) * w * .97, p.getY(i) * (1 + .02 * k), p.getZ(i) * (1 - .1 * k) * .95 + k * .012); } g.computeVertexNormals(); return g; }), c, x, y, z, parent);
}
// A lock of hair or a lip: a tube through the points, thin at the end. both = thin at both ends
export function strand(points, r, c, parent, both = false) {
  const n = points.length * 5, path = new THREE.CatmullRomCurve3(points.map(p => new THREE.Vector3(...p))), g = new THREE.TubeGeometry(path, n, r, 9), p = g.attributes.position, v = new THREE.Vector3(), m = new THREE.Vector3();
  for (let i = 0; i <= n; i++) { const t = i / n, k = both ? .3 + .7 * Math.sin(Math.PI * t) ** .7 : t < .12 ? .55 + t * 3.75 : 1 - .82 * ((t - .12) / .88) ** 2.2; path.getPointAt(t, m); for (let q = i * 10; q < i * 10 + 10; q++) { v.fromBufferAttribute(p, q).sub(m).multiplyScalar(k).add(m); p.setXYZ(q, v.x, v.y, v.z); } }
  g.computeVertexNormals(); return put(g, c, 0, 0, 0, parent);
}
// parent: undefined = current world, null = not attached to anything yet
export function group(parent) { const g = new THREE.Group(); if (parent !== null) (parent || cur).add(g); return g; }
export function live(g) { g.userData.live = true; return g; }            // bake() leaves live groups alone, so they can move

export function sign(text, w, h, bg, x, y, z, parent, ink = '#fff') {
  const c = document.createElement('canvas'); c.width = 512; c.height = Math.round(512 * h / w); const g = c.getContext('2d');
  g.fillStyle = bg; g.fillRect(0, 0, c.width, c.height); g.fillStyle = ink; g.textAlign = 'center'; g.textBaseline = 'middle';
  let s = c.height * .66; do { g.font = `900 ${s}px "Trebuchet MS",sans-serif`; s -= 4; } while (g.measureText(text).width > 470);
  g.fillText(text, 256, c.height / 2 + s * .04);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: t })); m.position.set(x, y, z); (parent || cur).add(m); return m;
}
// Merges every plain-colour shape inside g into one mesh. Far fewer draw calls, so phones cope.
export function bake(g) {
  g.updateMatrixWorld(true); const inv = g.matrixWorld.clone().invert(), parts = [], gone = [];
  (function walk(o) {
    for (const m of o.children) {
      if (m.userData.live) continue;
      if (m.isMesh && m.material.userData.flat) {
        const q = m.geometry.index ? m.geometry.toNonIndexed() : m.geometry.clone(); q.deleteAttribute('uv');
        q.applyMatrix4(new THREE.Matrix4().multiplyMatrices(inv, m.matrixWorld));
        const { r, g: gg, b } = m.material.color, n = q.attributes.position.count, a = new Float32Array(n * 3);
        for (let i = 0; i < n; i++) { a[i * 3] = r; a[i * 3 + 1] = gg; a[i * 3 + 2] = b; }
        q.setAttribute('color', new THREE.BufferAttribute(a, 3)); q.clearGroups(); parts.push(q); gone.push(m);
      }
      walk(m);
    }
  })(g);
  if (!parts.length) return g;
  gone.forEach(m => m.removeFromParent());
  const m = new THREE.Mesh(mergeGeometries(parts), bakedMat); m.castShadow = m.receiveShadow = true; g.add(m); return g;
}
// Builds still scenery with fn, then merges it.
export function still(fn) { const g = group(), was = cur; cur = g; fn(g); cur = was; return bake(g); }

// ---------- world, sky, camera ----------
const resets = []; export const onNewWorld = f => resets.push(f);
const skies = new Map(), bits = [];
function skyTexture(top, low) {
  const k = top + low; if (skies.has(k)) return skies.get(k);
  const c = document.createElement('canvas'); c.width = 4; c.height = 256; const g = c.getContext('2d'), l = g.createLinearGradient(0, 0, 0, 256);
  l.addColorStop(0, top); l.addColorStop(.62, low); l.addColorStop(1, low); g.fillStyle = l; g.fillRect(0, 0, 4, 256);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; skies.set(k, t); return t;
}
export const sky = { evening: false };                                       // evening: every place without its own sky gets a sunset
export function newWorld({ top = sky.evening ? '#3b2f6b' : '#5bb8ea', low = sky.evening ? '#f2a06a' : '#fdeccb', fog = true, night = sky.evening, warm = false } = {}) {
  scene.remove(world); world.traverse(o => { o.geometry?.dispose(); o.material?.map?.dispose(); });
  bits.length = 0; [...camera.children].forEach(c => c.removeFromParent());
  world = cur = new THREE.Group(); scene.add(world);
  scene.background = skyTexture(top, low); scene.fog = fog ? new THREE.Fog(low, 38, 120) : null;
  hemi.intensity = night ? 1.5 : 1.7; hemi.color.set(night ? 0xa9b8ff : 0xeaf6ff); sun.intensity = night ? 1.3 : 2.5; sun.color.set(night ? 0x9fb8ff : 0xffeccb); if (warm) { hemi.intensity = 1.75; hemi.color.set(0xfff0dc); sun.intensity = 1.6; sun.color.set(0xffe6c6); }      // lamps in a room at night
  followSun(0); resets.forEach(f => f()); return world;
}
export function followSun(x, z = 0) { sun.position.set(x + 7, 15, z + 10); sun.target.position.set(x, 0, z); }
export function look(px, py, pz, tx, ty, tz) { camera.position.set(px, py, pz); camera.lookAt(tx, ty, tz); }
// Camera shift: drag anywhere on the picture (or Q and E) to look around. view.spring pulls it back afterwards.
export const view = { on: false, yaw: 0, pitch: 0, spring: true, drag: null, moved: 0, maxYaw: .9 };
export function shiftable(on, spring = true, maxYaw = .9) { Object.assign(view, { on, spring, maxYaw, yaw: 0, pitch: 0, drag: null, moved: 0 }); }
export function lookO(px, py, pz, tx, ty, tz) {
  const x = px - tx, y = py - ty, z = pz - tz, r = Math.hypot(x, z), a = Math.atan2(x, z) + view.yaw, R = Math.hypot(r, y), e = Math.max(.08, Math.min(1.35, Math.atan2(y, r) + view.pitch));
  look(tx + Math.sin(a) * Math.cos(e) * R, ty + Math.sin(e) * R, tz + Math.cos(a) * Math.cos(e) * R, tx, ty, tz);
}
host.addEventListener('pointerdown', e => { if (e.target.closest('button,input')) return; view.drag = [e.clientX, e.clientY]; view.moved = 0; });
addEventListener('pointermove', e => {
  if (!view.drag) return; const dx = e.clientX - view.drag[0], dy = e.clientY - view.drag[1]; view.moved += Math.hypot(dx, dy); view.drag = [e.clientX, e.clientY]; if (!view.on || view.moved < 6) return;
  view.yaw = Math.max(-view.maxYaw, Math.min(view.maxYaw, view.yaw - dx * .006)); view.pitch = Math.max(-.45, Math.min(.5, view.pitch + dy * .004));
});
for (const n of ['pointerup', 'pointercancel']) addEventListener(n, () => (view.drag = null));
let quake = 0; export const shake = n => { if (!calm) quake = Math.max(quake, n); };

// ---------- particles ----------
export function puff(x, y, z, { c = 0xe9d9b8, n = 8, size = .12, speed = 1.6, up = 1, life = .7, gravity = 0, parent } = {}) {
  for (let i = 0; i < n; i++) {
    const m = ball(size, c, x, y, z, parent), a = Math.random() * 7; m.castShadow = false;
    bits.push({ m, v: [Math.cos(a) * speed * Math.random(), up * (.4 + Math.random()), Math.sin(a) * speed * Math.random()], life, t: 0, gravity, s: .6 + Math.random() * .8 });
  }
}
export function stageUpdate(dt) {
  for (let i = bits.length; i--;) {
    const b = bits[i]; b.t += dt; b.v[1] -= b.gravity * dt;
    b.m.position.x += b.v[0] * dt; b.m.position.y += b.v[1] * dt; b.m.position.z += b.v[2] * dt;
    b.m.scale.setScalar(Math.max(.001, b.s * (1 - b.t / b.life))); if (b.t >= b.life) { b.m.removeFromParent(); bits.splice(i, 1); }
  }
  quake = Math.max(0, quake - dt * 1.2);
  if (view.spring && !view.drag) { const k = Math.exp(-dt * 1.5); view.yaw *= k; view.pitch *= k; }
}
export function render() {
  const p = camera.position, x = p.x, y = p.y;
  if (quake) { p.x += (Math.random() - .5) * quake; p.y += (Math.random() - .5) * quake; }
  renderer.render(scene, camera); p.x = x; p.y = y;
}

// ---------- pointer and photos ----------
const ray = new THREE.Raycaster(), ndc = new THREE.Vector2();
export const pointer = e => { const b = canvas.getBoundingClientRect(); return [e.clientX - b.left, e.clientY - b.top]; };
export function aim(e) { const [x, y] = pointer(e); ndc.set(x / host.clientWidth * 2 - 1, 1 - y / host.clientHeight * 2); ray.setFromCamera(ndc, camera); return ray; }
export function toScreen(v) { const p = v.clone().project(camera); return [(p.x + 1) / 2 * host.clientWidth, (1 - p.y) / 2 * host.clientHeight, p.z < 1]; }
export function snap({ x, y, w, h }) {
  render(); const k = canvas.width / host.clientWidth, c = document.createElement('canvas'); c.width = 320; c.height = Math.round(320 * h / w);
  c.getContext('2d').drawImage(canvas, x * k, y * k, w * k, h * k, 0, 0, c.width, c.height); return c.toDataURL('image/jpeg', .8);
}
export const stats = () => renderer.info.render;
