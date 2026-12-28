import * as THREE from 'three';
import { U, clamp, lerp, damp, angDamp, rnd, pick, shuffle, Geo, OutlineMaterial } from './geo.js';
import { buildLevel, basketMesh, slots, beds, baskets, creaks, collide, sees, findPath, roomAt, STASH, START, ROOMS } from './level.js';
import { Lights } from './light.js';
import { LOOT, NORMAL, LEGENDS, lootMesh } from './loot.js';
import { Tower } from './tower.js';
import { Raccoon, Dog, Owner } from './folk.js';
import { Fx } from './fx.js';
import { Input } from './input.js';
import { Sound } from './audio.js';
import { Platform } from './platform.js';
import { UI } from './ui.js';
import { RULES as K, GADGETS, NOUP, gadgetMax, stats } from './config.js';
import { HATS, hatMesh } from './hats.js';
import { checkGoals } from './goals.js';

const canvas = document.getElementById('game');
const save = Object.assign({ coins: 0, up: {}, rounds: 0, best: 0, mute: false, stars: 0, gad: { smoke: 1, treat: 1 }, seen: {}, hats: {}, hat: '', goals: {}, goalsDone: {}, tips: {} }, Platform.load() || {}); save.up = { ...NOUP, ...save.up };
const store = () => Platform.save(save);

/* ---------- picture ---------- */
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap; renderer.setClearColor(0x1d3f58);
const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(34, 16 / 9, 1, 90);
scene.fog = new THREE.Fog(0x1a3050, 24, 48);
const hemi = new THREE.HemisphereLight(0x8d9cf5, 0x54407c, 1.75), moon = new THREE.DirectionalLight(0xb9c6ff, 1.55);
moon.castShadow = true; moon.shadow.mapSize.set(1024, 1024); moon.shadow.bias = -.0012; moon.shadow.normalBias = .03; Object.assign(moon.shadow.camera, { left: -13, right: 13, top: 11, bottom: -11, near: 1, far: 50 }); scene.add(hemi, moon, moon.target);
buildLevel(scene);
const lights = new Lights(renderer), fx = new Fx(scene), ui = new UI(save), tower = new Tower();
const coon = new Raccoon(), dog = new Dog(), man = new Owner(), basket = basketMesh();
scene.add(coon.root, dog.root, man.root, basket, man.blanket);
let hatNow = null; function wear(id) { if (hatNow) coon.head.remove(hatNow); hatNow = id && HATS[id] ? hatMesh(id) : null; if (hatNow) { hatNow.position.set(0, .645, -.02); hatNow.rotation.x = -.14; coon.head.add(hatNow); } }
wear(save.hat);
const gold = new THREE.Color(0xffe25c), ink = new THREE.Color(0x171228);

// hideout ring + arrow that points at things
const stashRing = new THREE.Mesh(new THREE.RingGeometry(1.12, 1.35, 40).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0x7dffb0, transparent: true, opacity: .8, depthWrite: false })); stashRing.position.set(STASH.x, .04, STASH.z); scene.add(stashRing); lights.setStash(STASH.x, STASH.z);
const arrow = (() => { const g = new Geo(2); g.add(new THREE.ConeGeometry(.26, .36, 20), 0xffe25c, { p: [0, .18, 0], r: [Math.PI, 0, 0], glow: 1 }).cyl(.1, .1, .32, 0xffe25c, 0, .34, 0, { glow: 1 }); const m = g.mesh(1); m.castShadow = false; m.visible = false; scene.add(m); return m; })();

// rain falls everywhere except inside the house (the roof is only invisible!)
const rain = (() => { const n = 420, a = new Float32Array(n * 6), e = new Float32Array(n * 2); for (let i = 0; i < n; i++) { const x = rnd(-13, 13), y = rnd(12), z = rnd(-12, 12); a.set([x, y, z, x, y, z], i * 6); e[i * 2 + 1] = 1; } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(a, 3)); g.setAttribute('e', new THREE.BufferAttribute(e, 1)); const m = new THREE.LineSegments(g, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { t: U.time, c: { value: new THREE.Vector2() } }, vertexShader: 'attribute float e; uniform float t; uniform vec2 c; varying float a; void main(){ vec3 p=position; p.xz=mod(p.xz-c+13.,26.)-13.+c; p.y=mod(p.y-t*17.,12.); vec2 q=p.xz; a=(q.x>-12.3&&q.x<12.3&&q.y>-8.3&&q.y<8.3)?0.:(1.-e)*.55+.1; p.y+=e*.75; p.x-=e*.1; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }', fragmentShader: 'varying float a; void main(){ if(a<.01) discard; gl_FragColor=vec4(.68,.8,1.,a); }' })); m.frustumCulled = false; m.visible = false; m.renderOrder = 6; scene.add(m); return m; })();
let flash = 0;

let q = { dpr: Math.min(devicePixelRatio || 1, 2), slow: 0, n: 0, level: 0 };
function resize() { const w = innerWidth, h = innerHeight; renderer.setPixelRatio(q.dpr); renderer.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); document.documentElement.style.fontSize = clamp(Math.min(w / 50, h / 28), 11, 34) + 'px'; }
addEventListener('resize', resize); resize();
// if a device can't keep up, quietly make the picture a bit simpler
function watchSpeed(dt) { if (document.hidden || dt > .3) return; q.n++; q.slow = lerp(q.slow, dt, .03); if (q.n > 90 && q.slow > 1 / 44 && q.level < 4) { q.level++; q.n = 0; if (q.level === 1) q.dpr = Math.min(q.dpr, 1.35); if (q.level === 2) q.dpr = 1; if (q.level === 3) { renderer.shadowMap.enabled = false; moon.castShadow = false; scene.traverse(o => { if (o.material) o.material.needsUpdate = true; }); } if (q.level === 4) q.dpr = .75; resize(); } }

const rc = new THREE.Raycaster(), v2 = new THREE.Vector2(), v3 = new THREE.Vector3(), ground = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
const input = new Input(canvas, (x, y) => { v2.set(x / innerWidth * 2 - 1, 1 - y / innerHeight * 2); rc.setFromCamera(v2, cam); return rc.ray.intersectPlane(ground, v3) || { x: 0, z: 0 }; });

/* ---------- one round ---------- */
const P = { x: 0, z: 0, vx: 0, vz: 0, a: 0, spd: 0, run: 0, panic: 0, bumpT: 0, creak: -1, stepS: 0, squash: 0 };
let S = null, st = stats(save.up), shake = 0, time = 0, camPos = new THREE.Vector3(), camAt = new THREE.Vector3(), zoom = 1;
const hud = { noise: 0 };

function newRound() {
  if (S) for (const l of [...S.loot, ...tower.items, ...S.fall, ...(S.show || [])]) scene.remove(l.mesh);
  tower.reset(); st = stats(save.up); tower.cap = st.cap; tower.grip = st.grip; const first = save.rounds === 0;
  S = { mode: 'play', t: 0, noise: 0, quietT: 0, loot: [], fall: [], first, near: null, tut: first ? 0 : -1, warned: false, dawn: false, dogWoke: false, last: { x: 0, z: 0 }, endT: 0, ownWoke: false, ran: false, chased: false, hid: 0, thunder: 0, nextThunder: rnd(5, 8), stars: save.stars, music: 0 };
  const sr = K.star, n = S.stars; S.c = { dogAt: K.dogAt + sr.dogAt * n + st.dogAt, ownerAt: K.ownerAt + sr.ownerAt * n, chase: K.owner.chase + sr.chase * n, dogChase: K.dog.chase + sr.chase * n * .5, view: K.owner.view + sr.view * n, walk: sr.walk * n, spot: (1 + sr.spot * n) * st.unseen, ears: 1 + sr.ears * n };
  const roll = Math.random(); S.night = save.rounds < 3 ? 'calm' : save.rounds === 3 ? 'storm' : save.rounds === 4 ? 'dark' : roll < .24 ? 'storm' : roll < .44 ? 'dark' : 'calm'; lights.power(S.night !== 'dark'); rain.visible = S.night === 'storm'; Sound.rain(S.night === 'storm'); U.lampOff.value = S.night === 'dark' ? 1 : 0;
  Object.assign(P, { x: START.x, z: START.z, vx: 0, vz: 0, a: -.25, spd: 0, run: 0, panic: 0, creak: -1 }); coon.root.rotation.y = P.a;
  const bed = first ? beds[0] : pick(beds), bk = first ? baskets[3] : pick(baskets.filter(b => Math.hypot(b.x - bed.x, b.z - bed.z) > 5.2 && !(save.rounds < 3 && b.x > 5)));
  // loot in random places; the legendary one always deep inside the house
  const free = shuffle(slots.filter(s => Math.hypot(s.x - bk.x, s.z - bk.z) > 1.5 && Math.hypot(s.x - bed.outX, s.z - bed.outZ) > .8)), deep = free.filter(s => s.floor && s.z < -1 && s.x < 0), used = new Set();
  const put = (type, s) => { used.add(s); const mesh = lootMesh(type); mesh.position.set(s.x, s.y, s.z); mesh.rotation.y = rnd(-.45, .45); scene.add(mesh); S.loot.push({ type, def: LOOT[type], mesh, x: s.x, y: s.y, z: s.z, room: s.room, vx: 0, vy: 0, vz: 0, tw: rnd(2) }); };
  put(first ? 'toilet' : pick(LEGENDS), pick(deep)); let types = shuffle([...NORMAL]); if (first) types = shuffle(['duck', 'pizza', 'teddy', 'toaster', 'fish', 'guitar', 'vase', 'trophy', 'painting', 'tv']); types = types.slice(0, 10);
  if (first) { const isl = slots.find(s => s.y === .8); put('pizza', isl); types.splice(types.indexOf('pizza'), 1); }
  S.want = first ? null : pick(types);
  // spread over the rooms so every room is worth a visit
  const byRoom = ROOMS.map(r => free.filter(s => s.room === r.id && !used.has(s))); let ri = Math.floor(rnd(5));
  while (types.length) { const L = byRoom[ri++ % 5]; if (L.length) { const big = LOOT[types[0]].wide, i = L.findIndex(s => !used.has(s) && (!big || s.floor || s.y < .7)); if (i >= 0) { put(types.shift(), L[i]); L.splice(i, 1); } else types.push(types.shift()); } }
  Object.assign(D, { state: 'sleep', x: bk.x, z: bk.z, a: bk.ry, home: bk, spd: 0, path: [], t: 0, see: 0, bark: 0, calm: 0, sleep: 1, snoreT: rnd(1, 3), re: 0, stuck: 0 }); basket.position.set(bk.x, 0, bk.z);
  Object.assign(O, { state: 'sleep', bed, x: bed.x, z: bed.z, a: bed.ry, spd: 0, path: [], t: 0, spot: 0, sleep: 1, snoreT: rnd(1, 2), torch: 0, search: 0, re: 0, look: 0, goal: null, caught: false, ang: 0, stuck: 0 });
  man.blanket.visible = !!bed.blanket; man.blanket.position.set(bed.x, bed.y + .12, bed.z + .1);
  camPos.set(P.x, 0, P.z); zoom = 1.25; hud.noise = 0; ui.round(S); arrow.visible = false; Platform.gameplayStart();
}

/* ---------- noise ---------- */
function noise(n, x, z, o = {}) {
  if (S.mode !== 'play') return; if (S.thunder > 0 && !o.raw) { if (n > 2.5) fx.word('shh… thunder!', x, 1.6, z, { s: .45, c: '#bfe0ff' }); return; } n *= o.raw ? 1 : st.quiet * S.c.ears * (S.night === 'storm' ? .8 : 1);
  // clumsiness next to a sleeper is a bad idea
  for (const s of [D, O]) if (s.state === 'sleep' && Math.hypot(s.x - x, s.z - z) < 3.6) n *= 1.5;
  S.noise = Math.min(100, S.noise + n); S.quietT = 0; if (n > .7) { S.last.x = x; S.last.z = z; }
  if (n > 2.5) { fx.ring(x, z, 1.5 + n * .22, n > 9 ? 0xff8a6a : 0xffffff); ui.bumpNoise(n); if (O.state === 'search' || O.state === 'back') { O.goal = null; go(O, x + rnd(-.6, .6), z + rnd(-.6, .6)); O.state = 'search'; O.hurry = true; } if (D.state === 'back' || D.state === 'go') { D.state = 'go'; go(D, x, z); } }
  if (S.noise >= S.c.dogAt && D.state === 'sleep') wakeDog(); if (S.noise >= S.c.ownerAt && O.state === 'sleep') wakeOwner();
}

/* ---------- shared walking ---------- */
const D = { r: .36 }, O = { r: .4 };
function go(m, x, z) { m.path = findPath(m.x, m.z, x, z); m.re = .35; m.stuck = 0; }
function walk(m, spd, dt, turn = 9) {
  const t = m.path[0]; if (!t) { m.spd = damp(m.spd, 0, 12, dt); return true; }
  const dx = t[0] - m.x, dz = t[1] - m.z, d = Math.hypot(dx, dz); if (d < .22) { m.path.shift(); return !m.path.length; }
  m.a = angDamp(m.a, Math.atan2(dx, dz), turn, dt); m.spd = damp(m.spd, spd, 8, dt); const s = Math.min(d, m.spd * dt); const ox = m.x, oz = m.z; const h = collide(m.x + dx / d * s, m.z + dz / d * s, m.r); m.x = h.x; m.z = h.z;
  m.stuck = Math.hypot(m.x - ox, m.z - oz) < s * .25 ? m.stuck + dt : 0; if (m.stuck > .6) { m.path.shift(); m.stuck = 0; } return false;
}
const dist = m => Math.hypot(m.x - P.x, m.z - P.z);

/* ---------- dog ---------- */
function wakeDog() { D.state = 'wake'; D.t = .9; S.dogWoke = true; fx.word('!', D.x, 1.5, D.z, { c: '#ffd35c', s: .9 }); Sound.play('yip', vol(D)); ui.wake('dog'); }
const vol = m => clamp(1.25 - dist(m) / 15, .12, 1);
function updateDog(dt) {
  const d = dist(D), can = S.mode === 'play' && S.hid <= 0 && !(D.calm > 0) && D.state !== 'sleep' && D.state !== 'eat' && d < K.dog.view && sees(D.x, D.z, P.x, P.z); D.t -= dt; D.re -= dt; D.calm -= dt; let happy = false, sniff = false;
  if (D.state === 'sleep') { D.sleep = damp(D.sleep, 1, 6, dt); D.spd = 0; D.snoreT -= dt; if (D.snoreT < 0) { D.snoreT = 2.7; Sound.play('dogsnore', vol(D) * .6); fx.word('z', D.x + .3, .9, D.z, { s: .42, d: 1.8, up: 1, dx: .5, c: '#bfe0ff' }); } }
  else D.sleep = damp(D.sleep, 0, 7, dt);
  if (D.state === 'wake' && D.t < 0) { D.state = 'go'; go(D, S.last.x, S.last.z); D.t = 6; }
  else if (D.state === 'go') { sniff = D.spd < 1; const there = walk(D, K.dog.walk, dt); if (can) { D.state = 'chase'; D.see = 0; D.bark = .1; } else if (there && D.t < 0) { D.state = 'back'; go(D, D.home.x, D.home.z); } else if (there && !D.path.length && D.t > 1 && D.re < 0) { go(D, D.x + rnd(-2.5, 2.5), D.z + rnd(-2.5, 2.5)); D.re = 1.2; } }
  else if (D.state === 'chase') {
    if (can) { D.see = 0; if (D.re < 0) go(D, P.x, P.z); if (d < 1.6) D.path = [[P.x, P.z]]; } else D.see += dt;
    walk(D, S.c.dogChase, dt, 12); D.bark -= dt; if (D.bark < 0 && D.see < 1) { D.bark = rnd(.85, 1.25); dog.bark(); Sound.play('bark', vol(D)); fx.word(pick(['WOOF!', 'BARK!', 'WOOF!', 'ARF!']), D.x, 1.6, D.z, { c: '#ffd35c', s: .6 }); noise(6.5, D.x, D.z, { raw: 1 }); }
    if (d < .85 && S.mode === 'play') { // boing! the dog only wants to play
      const n = tower.items.length; shake = .25; if (n) { drop(Math.max(0, n - 1 - (n > 4 ? 1 : 0)), (P.x - D.x) * 3, (P.z - D.z) * 3); tower.shove((P.x - D.x) * 2.4, (P.z - D.z) * 2.4); } else { P.vx += (P.x - D.x) * 7; P.vz += (P.z - D.z) * 7; fx.word('SLURP!', P.x, 1.8, P.z, { c: '#ffa0d8', s: .7 }); }
      Sound.play('yip', 1); D.state = 'play'; D.t = 3.2; D.path = [];
    }
    if (D.see > 3) { D.state = 'go'; D.t = 3.5; go(D, P.x + rnd(-3, 3), P.z + rnd(-3, 3)); }
  } else if (D.state === 'play') { happy = true; D.spd = damp(D.spd, 0, 10, dt); D.a = angDamp(D.a, Math.atan2(P.x - D.x, P.z - D.z), 5, dt); if (D.t < 0) { D.state = 'go'; D.t = 2; go(D, P.x, P.z); } }
  else if (D.state === 'eat') { // a treat keeps the dog happy, then it goes for a nap
    const there = walk(D, 3.6, dt, 12); if (there || !D.path.length) { sniff = true; D.munch = (D.munch || 0) - dt; if (D.munch < 0) { D.munch = 1.1; Sound.play('nom', vol(D) * .7); fx.word('nom nom', D.x, 1.3, D.z, { s: .45, c: '#ffd0a0' }); } } happy = !sniff; if (D.t < 0) { D.state = 'back'; go(D, D.home.x, D.home.z); D.calm = 9; S.noise = Math.min(S.noise, S.c.dogAt - 8); fx.word('yawn…', D.x, 1.3, D.z, { s: .45, c: '#bfe0ff' }); } }
  else if (D.state === 'back') { if (can) { D.state = 'chase'; D.see = 0; D.bark = .1; } else if (walk(D, 1.7, dt) || Math.hypot(D.x - D.home.x, D.z - D.home.z) < .35) { D.x = D.home.x; D.z = D.home.z; if (S.noise < S.c.dogAt - 6) { D.state = 'sleep'; D.path = []; ui.sleep('dog'); } } }
  dog.root.position.set(D.x, lerp(0, .1, D.sleep), D.z); dog.root.rotation.y = D.a; dog.update(dt, { speed: D.spd, sleep: D.sleep, happy, sniff });
}

/* ---------- owner ---------- */
function wakeOwner() { S.ownWoke = true; O.state = 'wake'; O.t = 1.7; Sound.play('huh', vol(O) * 1.1); fx.word('HUH?!', O.x, 2.6, O.z, { c: '#ff9f7a', s: .85, d: 1.4 }); ui.wake('owner'); }
function somewhere() { // where to look next: a random spot, with a nose for where the raccoon is
  if (Math.random() < (S.dawn ? .8 : .33)) return [P.x + rnd(-3, 3), Math.min(P.z + rnd(-3, 3), 9)]; const s = pick(slots); return [s.x + rnd(-1, 1), s.z + rnd(-1, 1)];
}
function updateOwner(dt) {
  const d = dist(O), cfg = K.owner; O.t -= dt; O.re -= dt; let angry = 0;
  const up = O.state !== 'sleep' && O.state !== 'wake'; let sp = false;
  if (up && O.state !== 'cough' && S.hid <= 0 && S.mode === 'play' && d < S.c.view + .4) { const a = Math.atan2(P.x - O.x, P.z - O.z) - (O.a + O.look), da = Math.abs(Math.atan2(Math.sin(a), Math.cos(a))); sp = (da < cfg.half + .08 || d < 1.35) && sees(O.x, O.z, P.x, P.z); }
  if (O.state === 'sleep') { O.sleep = damp(O.sleep, 1, 5, dt); O.snoreT -= dt; if (O.snoreT < 0) { O.snoreT = 3.1; Sound.play('snore', vol(O) * .75); const hx = O.bed.lie ? -Math.sin(O.bed.ry) * 1.7 : 0, hz = O.bed.lie ? -Math.cos(O.bed.ry) * 1.7 : 0; for (let i = 0; i < 2; i++) fx.word('Z', O.x + hx + .2 + i * .4, 1.8 + i * .5, O.z + hz, { s: .5 + i * .16, d: 2.1, up: 1.1, dx: .6, c: '#bfd4ff' }); } }
  else if (O.state === 'wake') { O.sleep = damp(O.sleep, 0, 3, dt); if (O.t < 0) { O.state = 'search'; O.search = 0; O.x = O.bed.outX; O.z = O.bed.outZ; man.blanket.visible = false; O.sleep = 0; O.hurry = true; go(O, S.last.x, S.last.z); fx.puff(O.x, .3, O.z, 8); } }
  else {
    O.torch = damp(O.torch, 1, 6, dt);
    if (O.state !== 'chase' && O.state !== 'shock' && O.state !== 'cough') { O.spot = clamp(O.spot + (sp ? dt * S.c.spot * (d < 3 ? 4.5 : 2.6) : -dt * .8)); if (O.spot >= 1) { O.state = 'shock'; O.t = .5; O.spd = 0; Sound.play('alert', 1); Sound.play('hey', 1); fx.word('!', O.x, 3, O.z, { c: '#ff5c4a', s: 1.5, d: .9, rot: 0 }); shake = .15; } }
    if (O.state === 'cough') { O.spd = damp(O.spd, 0, 12, dt); O.look = Math.sin(time * 9) * .5; if (O.t < 0) { O.state = 'search'; O.goal = 'look'; O.t = 1.8; O.search = 8; O.spot = 0; O.look = 0; fx.word('?', O.x, 3, O.z, { c: '#ffd35c', s: 1.1 }); } }
    else if (O.state === 'shock') { S.chased = true; angry = 1; O.a = angDamp(O.a, Math.atan2(P.x - O.x, P.z - O.z), 12, dt); O.look = 0; if (O.t < 0) { O.state = 'chase'; O.lost = 0; O.re = 0; } }
    else if (O.state === 'chase') {
      angry = 1; O.look = 0; S.noise = Math.max(S.noise, 88); if (sp || d < 2.2) { O.lost = 0; S.last.x = P.x; S.last.z = P.z; } else O.lost += dt;
      if (O.lost < .7 && O.re < 0) go(O, P.x, P.z); if (d < 1.7 && sees(O.x, O.z, P.x, P.z, false)) O.path = [[P.x, P.z]]; const there = walk(O, S.c.chase * (S.dawn ? 1.08 : 1), dt, 10);
      if (d < .95 && S.mode === 'play') return caught(); if (O.lost > .7 && (there || O.lost > 4)) { O.state = 'search'; O.search = 0; O.spot = .3; O.t = 1.6; O.goal = 'look'; O.hurry = false; fx.word('?', O.x, 3, O.z, { c: '#ffd35c', s: 1.1 }); Sound.play('huh', vol(O)); }
    } else if (O.state === 'search') {
      O.search += dt; if (O.goal === 'look') { O.spd = damp(O.spd, 0, 10, dt); O.look = Math.sin(O.t * 3.6) * .85; if (O.t < 0) { O.goal = null; O.look = 0; const [x, z] = somewhere(); go(O, x, z); O.hurry = false; } }
      else { O.look = Math.sin(time * 2.1) * .3; if (walk(O, (O.hurry ? cfg.hurry : cfg.walk) + S.c.walk, dt, 6)) { O.goal = 'look'; O.t = 1.7; } }
      if (O.search > 22 && S.noise < 30 && !S.dawn && O.spot <= 0) { O.state = 'back'; O.look = 0; go(O, O.bed.outX, O.bed.outZ); Sound.play('hmph', vol(O)); fx.word('Must be the wind…', O.x, 3, O.z, { s: .55, d: 2.2, rot: 0 }); }
    } else if (O.state === 'back') { if (walk(O, 1.8, dt, 6)) { O.state = 'sleep'; O.x = O.bed.x; O.z = O.bed.z; O.a = O.bed.ry; O.spd = 0; man.blanket.visible = !!O.bed.blanket; ui.sleep('owner'); } }
  }
  if (O.state === 'sleep' || O.state === 'wake') O.torch = damp(O.torch, 0, 8, dt);
  const lying = O.state === 'sleep' || O.state === 'wake', b = O.bed, r = man.root; r.rotation.order = 'YXZ'; r.rotation.y = O.a;
  if (lying && b.lie) { const k = O.sleep; r.rotation.x = -Math.PI / 2 * k; r.position.set(O.x, b.y * k + (1 - k) * .55, O.z); if (O.state === 'wake') r.position.y += Math.max(0, Math.sin(O.t * 9)) * .1; } else { r.rotation.x = damp(r.rotation.x, 0, 14, dt); r.position.set(O.x, lying ? b.y - .33 : 0, O.z); }
  man.update(dt, { speed: O.spd, sleep: O.sleep > .5 ? 1 : 0, lie: b.lie, angry, look: O.look, caught: O.caught });
}

/* ---------- loot ---------- */
function grab(l) {
  S.loot.splice(S.loot.indexOf(l), 1); const sx = l.x, sy = l.y, sz = l.z; tower.push(l); l.fx = sx; l.fy = sy; l.fz = sz; l.squash = 0; l.mesh.userData.outline.material.uniforms.c.value.copy(ink);
  const n = tower.items.length, d = l.def; Sound.play('grab', 1, 1 + n * .07); Sound.play('whoosh', .7); fx.sparkle(sx, sy + .4, sz, d.legendary ? 30 : 9);
  if (d.alarm) { Sound.play('alarm', 1); fx.word('ALARM!', P.x, 2.6, P.z, { c: '#ff7a5a', s: 1.1, d: 1.6 }); shake = .3; noise(48, P.x, P.z, { raw: 1 }); } else if (l.type === 'piggy') { Sound.play('oink', 1); noise(2.5, P.x, P.z); } else if (l.type === 'cactus') { Sound.play('yip', .8); fx.word('OUCH!', P.x, 2.2, P.z, { c: '#9ff0a0', s: .55 }); P.panic = 1; noise(4, P.x, P.z); } else if (d.squeak) { Sound.play('squeak', 1); fx.word('SQUEAK!', P.x, 2.2, P.z, { c: '#ffd35c', s: .55 }); noise(6, P.x, P.z); } else if (d.legendary) { Sound.play('clang', 1); fx.word('LEGENDARY!', P.x, 2.6, P.z, { c: '#ffd35c', s: 1, d: 1.6 }); noise(12, P.x, P.z); shake = .3; } else noise((.6 + d.w * .5) * st.hands, P.x, P.z);
  P.squash = 1; ui.pile(value(), n, tower.load, d); if (S.tut >= 0 && S.tut < 3) S.tut = 3;
}
const plain = () => tower.items.reduce((a, i) => a + i.def.value * (i.type === S.want ? K.want : 1), 0);
const value = () => Math.round(plain() * (1 + K.greed * Math.max(0, tower.items.length - 1)) * (1 + K.starPay * S.stars) * (S.night === 'dark' ? 1.25 : 1) * st.sell);
function drop(i, dx = 0, dz = 0) {
  const L = tower.breakAt(i); if (!L.length) return; L.forEach((l, j) => { l.x = l.mesh.position.x; l.y = l.mesh.position.y; l.z = l.mesh.position.z; l.vx = clamp(l.vx, -3, 3) * .8 + P.vx * .5 + dx + rnd(-.7, .7); l.vz = clamp(l.vz, -3, 3) * .8 + P.vz * .5 + dz + rnd(-.7, .7); l.vy = 1.4 + j * .35; l.hits = 0; l.sx = rnd(-6, 6); l.sz = rnd(-6, 6); l.mesh.scale.setScalar(1); S.fall.push(l); });
  if (S.mode === 'play') fx.word(pick(['WHOOPS!', 'OH NO!', 'OOPSIE!']), P.x, 2.4, P.z, { c: '#ff9f7a', s: .8 }); P.panic = 1; ui.pile(value(), tower.items.length, tower.load);
}
function updateFalling(dt) {
  for (let i = S.fall.length - 1; i >= 0; i--) {
    const l = S.fall[i], m = l.mesh; l.vy -= 17 * dt; const h = collide(l.x + l.vx * dt, l.z + l.vz * dt, .32); if (h.any) { l.vx *= .4; l.vz *= .4; } l.x = h.x; l.z = h.z; l.y += l.vy * dt; m.rotation.x += l.sx * dt; m.rotation.z += l.sz * dt;
    if (l.y < 0) { l.y = 0; if (!l.hits++) { const heavy = l.def.w; Sound.play('clatter', .5 + heavy * .1, l.def.legendary ? .6 : rnd(.85, 1.2)); if (l.def.legendary) Sound.play('clang', 1); if (l.def.squeak) Sound.play('squeak', 1); fx.puff(l.x, .1, l.z, 9, .22); if (S.mode === 'play' && time - (S.crashT || -9) > .35) S.crashT = time, fx.word(pick(['CRASH!', 'CLONK!', 'CLATTER!', 'BONK!']), l.x, 1.1, l.z, { s: .55 + heavy * .03, c: '#fff' }); shake = Math.max(shake, .16 + heavy * .02); noise(6 + heavy * 1.6, l.x, l.z); } l.vy = -l.vy * .36; l.vx *= .5; l.vz *= .5; l.sx *= .3; l.sz *= .3; if (l.vy < .9) { m.rotation.set(0, m.rotation.y, 0); l.settle = 1; S.fall.splice(i, 1); S.loot.push(l); l.tw = rnd(1); l.y = 0; } }
    m.position.set(l.x, l.y, l.z);
  }
}

/* ---------- player ---------- */
const basePt = new THREE.Vector3();
function updatePlayer(dt) {
  input.update(dt, P.x, P.z); const load = tower.load, slow = 1 / (1 + .55 * load), mag = Math.hypot(input.x, input.z), run = input.run; let top = (run ? K.run / (1 + load * load * .2) : K.sneak) * st.speed * slow; if (run && (O.state === 'chase' || D.state === 'chase')) top *= st.wind; if (!run) top = Math.max(top, .95);
  const tx = input.x * top, tz = input.z * top, acc = (mag > .05 ? (run ? 11 : 9) : 12) / (1 + load * .3); const f = 1 - Math.exp(-acc * dt); P.vx += (tx - P.vx) * f; P.vz += (tz - P.vz) * f; if (S.tut === 0 && mag > .2 && S.t > .5) S.tut = 1;
  const sp0 = Math.hypot(P.vx, P.vz), h = collide(P.x + P.vx * dt, P.z + P.vz * dt, .36); P.x = h.x; P.z = h.z; P.bumpT -= dt;
  if (h.any) { const into = -(P.vx * h.nx + P.vz * h.nz); if (into > 0) { P.vx += h.nx * into; P.vz += h.nz * into; } if (into > 2.9 && P.bumpT < 0) { P.bumpT = .55; Sound.play('bump', clamp(into / 5)); fx.word('BONK!', P.x, 1.7, P.z, { s: .6, c: '#ffd0a0' }); fx.puff(P.x - h.nx * .3, .5, P.z - h.nz * .3, 6); shake = .18; tower.shove(-h.nx * into * .75, -h.nz * into * .75); P.vx += h.nx * 2.2; P.vz += h.nz * 2.2; noise(5 + into * .8 + load * 2.5, P.x, P.z); P.panic = Math.max(P.panic, .6); } }
  P.spd = Math.hypot(P.vx, P.vz); const rk = clamp((P.spd - K.sneak * st.speed * slow * 1.12) / 1.2); P.run = damp(P.run, run ? Math.max(rk, .4 * mag) : 0, 9, dt); if (P.spd > .25 && mag > .05) P.a = angDamp(P.a, Math.atan2(P.vx, P.vz), 13, dt);
  coon.root.position.set(P.x, 0, P.z); coon.root.rotation.y = P.a; const chased = O.state === 'chase' || O.state === 'shock' || D.state === 'chase'; P.panic = damp(P.panic, chased ? .8 : 0, 3, dt);
  let lx = 0, ly = 0; if (S.near) { const a = Math.atan2(S.near.x - P.x, S.near.z - P.z) - P.a; lx = Math.sin(a); } if (tower.stress > .5) ly = 1;
  coon.update(dt, { speed: P.spd, run: P.run, load, stress: tower.stress, panic: P.panic, mode: 'play', lookX: lx, lookY: ly });
  if (coon.step) { // every footstep: loud when running, louder when loaded
    const loud = P.run > .35; Sound.play(loud ? 'run' : 'tip', loud ? .55 + load * .2 : .5); if (loud) { fx.puff(P.x, .06, P.z, 2, .13); noise((1.0 + load * .55), P.x, P.z); fx.ring(P.x, P.z, 1.1 + load * .5, 0xffffff); } else if (load > .55) noise((load - .4) * .55, P.x, P.z); if (tower.items.some(i => i.def.thud)) { Sound.play('bump', .35); fx.puff(P.x, .06, P.z, 3, .16); noise(3.6, P.x, P.z); shake = Math.max(shake, .1); }
  }
  if (P.run > .4 && mag > .3) S.ran = true;
  // the disco ball sings all the way home
  if (tower.items.some(i => i.def.music && i.fly >= 1)) { S.music -= dt; if (S.music < 0) { S.music = .5; S.beat = ((S.beat || 0) + 1) % 8; Sound.play('disco', .8, [1, 1.19, 1.33, 1.19, 1.5, 1.33, 1.19, .89][S.beat]); const C = [0xff7ac0, 0x6fe0ff, 0xffe25c, 0x9fff9f]; for (let i = 0; i < 4; i++) fx.add({ x: P.x + rnd(-1.6, 1.6), y: rnd(.1, 2), z: P.z + rnd(-1.4, 1.4), s: .35, d: .6, c: C[i], k: 1 }); noise(2.6, P.x, P.z); } }
  // creaky boards
  let on = -1; for (let i = 0; i < creaks.length; i++) if (Math.abs(P.x - creaks[i][0]) < .72 && Math.abs(P.z - creaks[i][1]) < .5) on = i; if (on >= 0 && on !== P.creak && P.spd > .3) { Sound.play('creak', 1); fx.word('CREEEAK', P.x, .9, P.z, { s: .5, c: '#ffcf9a', d: 1.2 }); noise(7 + load * 2, P.x, P.z); } P.creak = on;
  // the pile
  P.squash = Math.max(0, P.squash - dt * 3.5); const sq = 1 - Math.sin(P.squash * Math.PI) * .13; coon.body.scale.set(2 - sq, sq, 2 - sq); basePoint(); const sway = Math.sin(coon.phase) * lerp(.035, .085, P.run) * clamp(P.spd / 1.5) * (1 + load * .4);
  const i = tower.update(dt, basePt, P.a, sway); if (i >= 0) drop(i);
  if (tower.stress > .72 && !P.warn) { P.warn = true; Sound.play('creak', .35); } else if (tower.stress < .5) P.warn = false;
}
function basePoint() { const b = coon.body, s = Math.sin(P.a), c = Math.cos(P.a), back = -.41; basePt.ox = s * back; basePt.oz = c * back; basePt.set(P.x + s * back, b.position.y + coon.root.position.y + .75 * b.scale.y, P.z + c * back); }

function updateLoot(dt) {
  let best = null, bd = 1.5 + st.reach; for (const l of S.loot) { l.tw -= dt; if (l.tw < 0) { l.tw = l.def.legendary ? .22 : rnd(1.1, 2.2); fx.add({ x: l.x + rnd(-.4, .4), y: l.y + l.def.h * rnd(.6, 1.2), z: l.z + rnd(-.1, .4), s: l.def.legendary ? .4 : .3, d: .7, c: l.def.legendary ? 0xffe27a : 0xfff6cf, k: 1, vy: .2 }); } const dx = l.x - P.x, dz = l.z - P.z, d = Math.hypot(dx, dz) - (dx * Math.sin(P.a) + dz * Math.cos(P.a)) * .15; if (d < bd) { bd = d; best = l; } l.mesh.position.y = l.y; }
  if (best !== S.near) { for (const l of [S.near, best]) if (l) l.mesh.userData.outline.material.uniforms.c.value.copy(l === best ? gold : ink), l.mesh.userData.outline.material.uniforms.w.value = l === best ? .045 : .02; S.near = best; } if (best) best.mesh.position.y = best.y + Math.abs(Math.sin(time * 5)) * .06;
  if (S.near && input.grabQ > 0) { input.grabQ = 0; const l = S.near; l.mesh.userData.outline.material.uniforms.w.value = .02; S.near = null; grab(l); }
}

/* ---------- endings ---------- */
function gadget(id) {
  if (!S || S.mode !== 'play' || paused) return; if (!save.gad[id]) { Sound.play('no', .7); return; }
  if (id === 'treat') { if (D.state === 'sleep' || D.state === 'eat') { ui.say(D.state === 'sleep' ? 'The dog is asleep' : 'The dog is busy', 1.2); return; } const x = P.x + Math.sin(P.a) * 1.6, z = P.z + Math.cos(P.a) * 1.6; D.state = 'eat'; D.t = K.treatTime; D.munch = .4; go(D, x, z); fx.word('TREAT!', P.x, 2.2, P.z, { c: '#ffd0a0', s: .7 }); Sound.play('whoosh', 1); Sound.play('yip', .8); fx.sparkle(x, .3, z, 12, 0xffc98a); }
  else { S.hid = K.smokeTime; Sound.play('smoke', 1); fx.word('POOF!', P.x, 2.6, P.z, { s: 1, c: '#e8dcff' }); smokePuff(26); if (O.state !== 'sleep' && O.state !== 'wake' && O.state !== 'back') { const near = dist(O) < 8 || O.state === 'chase' || O.state === 'shock'; if (near) { O.state = 'cough'; O.t = 2.6; O.path = []; O.spot = 0; Sound.play('cough', vol(O)); fx.word('COUGH!', O.x, 3, O.z, { s: .8 }); } } if (D.state === 'chase' || D.state === 'go') { D.state = 'go'; D.t = 3; D.see = 0; go(D, P.x + rnd(-4, 4), P.z + rnd(-4, 4)); } }
  save.gad[id]--; store(); ui.gadgets(save);
}
function smokePuff(n) { for (let i = 0; i < n; i++) { const a = rnd(6.28), v = rnd(.3, 3.4); fx.add({ x: P.x, y: rnd(.2, 1.4), z: P.z, vx: Math.cos(a) * v, vy: rnd(.1, .8), vz: Math.sin(a) * v, s: rnd(.7, 1.3), d: rnd(1, 2.2), c: [0xd9d0f5, 0xb9b0e0, 0xf0eaff][i % 3], a: .5, grow: .5, drag: 2.4 }); } }
function escape() { S.mode = 'win'; S.endT = 0; S.value = value(); S.got = tower.items.map(i => i.type); Sound.play('win', 1); fx.confetti(P.x, 1.5, P.z); Platform.gameplayStop(); Platform.happy(); S.plain = plain(); save.stars = Math.min(K.maxStars, S.stars + 1); for (const t of S.got) save.seen[t] = (save.seen[t] || 0) + 1; finish(S.value); ui.end('win'); }
function caught() {
  if (st.slip && !S.slipped) { // slippery fur: one free escape per night
    S.slipped = true; const n = tower.items.length, keep = st.slip === 1 ? 0 : st.slip === 2 ? Math.floor(n / 2) : n - 1; if (n && keep < n) drop(Math.max(0, keep));
    const d = Math.max(.1, dist(O)); P.vx = (P.x - O.x) / d * 8; P.vz = (P.z - O.z) / d * 8; O.state = 'cough'; O.t = 1.9; O.path = []; O.spd = 0; O.spot = 0; S.hid = Math.max(S.hid, 1.6); shake = .3;
    Sound.play('whoosh', 1); Sound.play('squeak', 1); Sound.play('huh', 1); fx.word('SLIPPED AWAY!', P.x, 2.8, P.z, { c: '#8df0c4', s: .9, d: 1.4 }); fx.sparkle(P.x, 1, P.z, 18, 0x9ff5d5); return;
  } S.mode = 'caught'; S.endT = 0; S.value = 0; S.lost = value(); S.got = tower.items.map(i => i.type); O.caught = true; O.spd = 0; O.path = []; O.a = Math.atan2(P.x - O.x, P.z - O.z); fx.word('GOTCHA!', O.x, 3.1, O.z, { c: '#ff9f7a', s: 1.2, d: 1.6 }); Sound.play('hey', 1); setTimeout(() => Sound.play('lose', 1), 350); if (tower.items.length) drop(0); save.stars = 0; Platform.gameplayStop(); finish(0); ui.end('caught'); }
function finish(v) { save.rounds++; save.coins += v; S.record = v > save.best && v > 0 && save.rounds > 1; save.best = Math.max(save.best, v); S.goals = checkGoals({ win: S.mode === 'win', n: S.got.length, value: v, dogWoke: S.dogWoke, ownWoke: S.ownWoke, ran: S.ran, t: S.t, wanted: S.got.includes(S.want), legend: S.got.some(t => LOOT[t].legendary), stars: save.stars }, save); store(); }

/* ---------- every frame ---------- */
function project(x, y, z) { v3.set(x, y, z).project(cam); return { x: (v3.x + 1) / 2 * innerWidth, y: (1 - v3.y) / 2 * innerHeight, off: v3.z > 1 }; }
function step(dt) {
  time += dt; S.t += S.mode === 'play' && (input.used || S.t > 0) ? dt : 0;
  if (S.mode === 'play') {
    updatePlayer(dt); updateLoot(dt); S.quietT += dt; S.hid = Math.max(0, S.hid - dt); if (S.hid > .6 && Math.random() < dt * 14) smokePuff(1);
    if (S.night === 'storm') { S.thunder = Math.max(0, S.thunder - dt); S.nextThunder -= dt; if (S.nextThunder < 0) { S.nextThunder = rnd(8, 13); S.thunder = 2.6; flash = 1; setTimeout(() => Sound.play('thunder', 1), 120); } } if (S.quietT > .5) S.noise = Math.max(S.dawn ? 60 : 0, S.noise - dt * (S.quietT > 2 ? 3.8 : 2.3));
    if (Math.hypot(P.x - STASH.x, P.z - STASH.z) < STASH.r && tower.items.length && tower.items.every(i => i.fly >= 1)) escape();
    const left = st.sunrise - S.t; if (left < K.warnAt && !S.warned) { S.warned = true; ui.say('Sunrise is coming. Get out!', 3); Sound.play('rooster', .35); } if (left < 0 && !S.dawn) { S.dawn = true; Sound.play('rooster', 1); ui.say('The house is waking up. RUN!', 3); S.last.x = P.x; S.last.z = P.z; S.noise = 100; if (D.state === 'sleep') wakeDog(); if (O.state === 'sleep') wakeOwner(); }
  } else if (S.mode !== 'menu') {
    S.endT += dt; if (S.mode === 'win') { P.vx = P.vz = 0; P.x = damp(P.x, STASH.x, 5, dt); P.z = damp(P.z, STASH.z, 5, dt); P.a = angDamp(P.a, 0, 6, dt); coon.root.position.x = P.x; coon.root.position.z = P.z; coon.root.rotation.y = P.a; coon.update(dt, { speed: 0, run: 0, load: 0, stress: 0, panic: 0, mode: 'dance' }); basePoint(); tower.update(dt, basePt, 0, Math.sin(coon.t * 9.4) * .05); if (Math.random() < dt * 5) fx.sparkle(P.x + rnd(-1, 1), 1.5, P.z, 3); }
    else { const k = clamp(S.endT * 4), hx = O.x + Math.sin(O.a) * .75, hz = O.z + Math.cos(O.a) * .75; coon.root.position.set(lerp(P.x, hx, k), .62 * k, lerp(P.z, hz, k)); coon.root.rotation.y = P.a = angDamp(P.a, 0, 9, dt); coon.update(dt, { speed: 0, run: 0, load: 0, stress: 1, panic: 1, mode: 'caught' }); coon.root.position.y = .62 * k; O.a = angDamp(O.a, Math.sin(O.a) >= 0 ? .9 : -.9, 3, dt); }
    if (S.endT > (S.mode === 'win' ? 2.3 : 2.1) && !S.shown) { S.shown = true; for (const f of S.fall) S.loot.push(f); S.fall = []; ui.results(S); }
  }
  if (S.mode === 'menu') { menuStep(dt); fx.update(dt, renderer.domElement.height); return; }
  updateDog(dt); updateOwner(dt); updateFalling(dt); fx.update(dt, renderer.domElement.height);
}
/* ---------- main menu: the raccoon shows off in front of the house ---------- */
const MENU = { x: 8.1, z: 11.2 }; let party = 0, showTop = 0;
function menu() {
  newRound(); S.mode = 'menu'; Platform.gameplayStop(); S.near = null; input.grabQ = 0; Object.assign(P, { x: MENU.x, z: MENU.z, a: -.15, vx: 0, vz: 0 }); tower.reset(); party = 0; showTop = 0; Sound.rain(false); rain.visible = false; lights.power(true);
  for (const l of S.loot) scene.remove(l.mesh); S.loot = []; const seen = Object.keys(save.seen).filter(t => !LOOT[t].wide || t === 'tv'), pool = shuffle([...new Set([...seen, 'pizza', 'duck', 'teddy', 'toaster'])]).slice(0, 5).sort((a, b) => LOOT[b].w - LOOT[a].w);
  S.show = pool.map(t => { const mesh = lootMesh(t); mesh.visible = false; scene.add(mesh); return { type: t, def: LOOT[t], mesh, x: P.x, y: 1, z: P.z, vx: 0, vz: 0 }; }); tower.cap = 30; ui.menu(save);
}
function menuStep(dt) {
  party = Math.max(0, party - dt); coon.root.position.set(P.x, 0, P.z); coon.root.rotation.y = P.a; const w = Math.sin(time * 1.3);
  coon.update(dt, { speed: 0, run: 0, load: .3, stress: 0, panic: 0, mode: party > 0 ? 'dance' : 'play', lookX: Math.sin(time * .7), lookY: 0 }); coon.body.scale.set(1, 1, 1); if (!party) { coon.head.rotation.y = -.25 + Math.sin(time * .6) * .25; coon.body.rotation.z = w * .05; }
  basePoint(); if (showTop < S.show.length && time > (S.nextShow || 0)) { const l = S.show[showTop++]; S.nextShow = time + .16; l.mesh.visible = true; tower.update(dt, basePt, P.a, 0); tower.push(l); l.fx = P.x - 3; l.fy = 5; l.fz = P.z; }
  tower.update(dt, basePt, P.a, w * .07 + (party ? Math.sin(time * 9.4) * .05 : 0)); if (Math.random() < dt * 1.5) fx.sparkle(P.x + rnd(-1, 1), rnd(1, 3), P.z, 1);
  D.sleep = O.sleep = 1; dog.update(dt, { speed: 0, sleep: 1 }); man.update(dt, { speed: 0, sleep: 1, lie: O.bed.lie, angry: 0 });
}
function menuView(dt) {
  const n = clamp(cam.aspect / 1.78, .75, 1.2), t = Math.sin(time * .25) * .18; cam.position.set(P.x - 2.2 + t, 3.1, P.z + 6.9 / Math.min(n, 1)); camAt.set(P.x - 2.05 * n + t * .4, 1.75, P.z); cam.lookAt(camAt); U.player.value.set(0, 0, 99); U.time.value = time; moon.target.position.set(P.x, 0, P.z - 2); moon.position.copy(moon.target.position).add(v3.set(-9, 19, 9)); hemi.color.setRGB(.33, .38, .95); moon.color.setRGB(.6, .66, 1); hemi.intensity = 1.9; moon.intensity = 1.55; lights.update(P.x, P.z + .6, { k: 0 }, .7); arrow.visible = false; stashRing.material.opacity = 0; Sound.mood(0, 0, false); renderer.render(scene, cam);
}
function view(dt) {
  if (S.mode === 'menu') return menuView(dt);
  // camera: looks a little ahead, backs off for tall piles, comes close for the endings
  const end = S.mode !== 'play', z = end ? .62 : 1 + clamp((tower.height - 1.5) * .07, 0, .3); zoom = damp(zoom, z, end ? 3 : 2, dt); const fx0 = S.mode === 'caught' ? (P.x + O.x) / 2 : P.x, fz0 = S.mode === 'caught' ? (P.z + O.z) / 2 : P.z;
  camPos.x = damp(camPos.x, fx0 + P.vx * .32, 4.5, dt); camPos.z = damp(camPos.z, fz0 + P.vz * .32, 4.5, dt); shake = Math.max(0, shake - dt * .9); const sx = Math.sin(time * 71) * shake * .5, sy = Math.cos(time * 83) * shake * .5;
  const narrow = clamp(1.6 / cam.aspect, 1, 1.5), H = 12.7 * zoom * narrow, B = 10.7 * zoom * narrow, up = end ? .75 : .35 + tower.height * .18; cam.position.set(camPos.x + sx, H + up + sy, camPos.z + B); camAt.set(camPos.x + sx * .5, up, camPos.z - .35); cam.lookAt(camAt);
  U.player.value.set(P.x, 0, P.z); U.time.value = time; const sn = .4; moon.target.position.set(Math.round(camPos.x / sn) * sn, 0, Math.round(camPos.z / sn) * sn - 1); moon.position.copy(moon.target.position).add(v3.set(-9, 19, 5));
  const dawn = clamp((S.t - st.sunrise + 25) / 25); hemi.color.setRGB(lerp(.27, .85, dawn), lerp(.33, .5, dawn), lerp(.91, .7, dawn)); moon.color.setRGB(lerp(.48, 1, dawn), lerp(.56, .6, dawn), lerp(1, .5, dawn)); flash = Math.max(0, flash - dt * 1.6); const fl = flash * (.6 + .4 * Math.sin(flash * 40)); hemi.intensity = (S.night === 'dark' ? .85 : S.night === 'storm' ? 1.5 : 1.75) + fl * 3.2; moon.intensity = S.night === 'dark' ? 1.1 : 1.55; rain.material.uniforms.c.value.set(camPos.x, camPos.z);
  const hot = O.state === 'chase' || O.state === 'shock'; const ta = O.a + O.look; lights.update(P.x, P.z, { x: O.x + Math.sin(ta + .6) * .3, z: O.z + Math.cos(ta + .6) * .3, a: ta, len: S.c.view, half: K.owner.half, k: O.torch * (O.state === 'shock' ? 1.3 : 1), hot }, tower.items.length ? .75 + Math.sin(time * 4) * .25 : .45);
  stashRing.scale.setScalar(1 + Math.sin(time * 3) * .05); stashRing.material.opacity = tower.items.length ? .9 : .45;
  // arrow + first-round hints
  let tgt = null; if (S.mode === 'play') { if (S.tut >= 0 && S.tut < 3) { const p = S.loot.find(l => l.type === 'pizza'); if (p) tgt = [p.x, p.y + .75, p.z]; if (S.near && S.tut < 2) S.tut = 2; } else if (tower.items.length && Math.hypot(P.x - STASH.x, P.z - STASH.z) < 9) tgt = [STASH.x, 1.1, STASH.z]; }
  arrow.visible = !!tgt; if (tgt) { arrow.position.set(tgt[0], tgt[1] + Math.abs(Math.sin(time * 4)) * .28, tgt[2]); arrow.rotation.y = time * 2; }
  hud.noise = damp(hud.noise, S.noise, 12, dt); Sound.mood(clamp(hud.noise / 100), O.state === 'chase' ? 1 : 0, S.mode === 'play');
  ui.frame({ S, noise: hud.noise, near: S.near && S.mode === 'play' ? { l: S.near, p: project(S.near.x, S.near.y + S.near.def.h + .35, S.near.z) } : null, home: S.mode === 'play' && tower.items.length ? project(STASH.x, .5, STASH.z) : null, dog: D.state, owner: O.state, touch: input.touch, left: clamp(1 - S.t / st.sunrise), stress: tower.stress, load: tower.load, thunder: S.thunder > 0, hid: S.hid });
  renderer.render(scene, cam);
}
let last = performance.now(), hold = false, paused = false;
function pause(on) { if (on === paused || S.mode !== 'play' && on) return; paused = on; ui.pause(on); on ? Platform.gameplayStop() : S.mode === 'play' && Platform.gameplayStart(); Sound.duck(on); last = performance.now(); }
function loop(t) { requestAnimationFrame(loop); const raw = (t - last) / 1000; last = t; if (hold) return; watchSpeed(raw); const dt = clamp(raw, .0005, .1), n = Math.ceil(dt / (1 / 60) - .05) || 1; if (!paused) for (let i = 0; i < n; i++) step(dt / n); view(paused ? .0001 : dt); }

/* ---------- start ---------- */
input.onFirst = () => Sound.unlock(); addEventListener('touchend', () => Sound.unlock()); addEventListener('click', () => Sound.unlock());
document.addEventListener('visibilitychange', () => { Sound.hidden(document.hidden); last = performance.now(); if (document.hidden && S && S.mode === 'play' && S.t > 0) pause(true); });
addEventListener('keydown', e => { if (e.repeat || e.ctrlKey || e.metaKey || !S) return; if (e.code === 'KeyP') pause(!paused); else if (e.code === 'KeyQ') gadget('smoke'); else if (e.code === 'KeyF') gadget('treat'); });
Platform.onMute(v => Sound.mute(v || save.mute)); Sound.mute(save.mute);
ui.on = {
  again: async () => { await Platform.breakAd(); ui.hideResults(); newRound(); }, play: () => { newRound(); Sound.play('win', .25); },
  menu: () => { if (paused) { pause(false); if (tower.items.length || O.state !== 'sleep') { save.stars = 0; store(); } } ui.hideResults(); menu(); }, pause: v => pause(v), gadget: id => gadget(id),
  gad: id => { const g = GADGETS[id]; if (save.gad[id] >= gadgetMax(id, save.up) || save.coins < g.cost) { Sound.play('no', 1); return false; } save.coins -= g.cost; save.gad[id]++; store(); Sound.play('buy', 1); return true; },
  hat: id => { if (id && !save.hats[id]) { if (save.coins < HATS[id].cost) { Sound.play('no', 1); return false; } save.coins -= HATS[id].cost; save.hats[id] = 1; Sound.play('buy', 1); } else Sound.play('tap', 1); save.hat = save.hat === id ? '' : id; wear(save.hat); store(); party = 1.6; return true; }, grab: () => { input.grabQ = .18; Sound.unlock(); },
  mute: () => { save.mute = !save.mute; Sound.mute(save.mute); store(); return save.mute; }, buy: (id, cost) => { if (save.coins < cost) { Sound.play('no', 1); return false; } save.coins -= cost; save.up[id]++; store(); Sound.play('buy', 1); return true; }, sound: (n, v, p) => Sound.play(n, v, p),
};
Platform.init().then(async () => {
  try { await Promise.race([document.fonts.load("20px 'Lilita One'"), new Promise(r => setTimeout(r, 800))]); } catch { /* fine */ }
  if (save.rounds > 0) menu(); else newRound(); renderer.compile(scene, cam); view(.016); Platform.loadingDone(); document.getElementById('load').classList.add('gone'); last = performance.now(); requestAnimationFrame(loop);
});
if (__DEV__) window.__g = { get S() { return S; }, P, D, O, tower, save, input, step, view, grab, noise, newRound, coon, dog, man, scene, cam, renderer, wakeDog, wakeOwner, escape, menu, gadget, wear, pause, ui, HATS, hatMesh, set party(v) { party = v; }, caught, slots, creaks, findPath, STASH, lootMesh, LOOT, K, set hold(v) { hold = v; }, sees, q, THREE };
