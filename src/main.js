import * as THREE from 'three';
import { U, detail, clamp, lerp, damp, angDamp, rnd, pick, shuffle, Geo } from './geo.js';
import { useMap, furnitureMesh, MAP, FOOT, ROOMS, roomAt, slots, creaks, collide, sees, findPath, STASH, START } from './level.js';
import { Lights } from './light.js';
import { Shadows } from './shadow.js';
import { Gfx } from './gfx.js';
import { LOOT, lootMesh, canPart } from './loot.js';
import { Tower } from './tower.js';
import { Raccoon } from './folk.js';
import { Foes, alsoHear } from './foes.js';
import { Party, TIME, randomName } from './party.js'; import { cleanCode } from './net.js';
import { safeMesh, boxMesh, plinthMesh, bake } from './things.js';
import { Fx } from './fx.js';
import { Input } from './input.js';
import { Sound } from './audio.js';
import { Platform } from './platform.js';
import { UI } from './ui.js';
import { RULES as K, GADGETS, SKILLS, DEN, NOUP, gadgetMax, stats, spent, skillState } from './config.js';
import { PLACES, level, daily, endless, today, lootFor, tune, progress, nextLevel, pieces, allStars, STORY } from './levels.js';
import { Chat } from './chat.js';
import { HATS, hatMesh, leaf } from './hats.js';
import { checkGoals } from './goals.js';

const canvas = document.getElementById('game'), saved = Platform.load() || {};
const fresh = () => ({ coins: 0, up: {}, rounds: 0, best: 0, mute: false, stars: 0, gad: { smoke: 1, treat: 1 }, seen: {}, hats: {}, hat: '', goals: {}, goalsDone: {}, tips: {}, lv: {}, sk: {}, den: {}, story: {}, day: '', at: 0 }), save = Object.assign(fresh(), saved); save.up = { ...NOUP, ...save.up };
if (!saved.lv && saved.best > 0) save.lv[0] = 1; // players from before there were levels keep everything and start at night 2
const set = save.set = { q: 'auto', music: .8, sfx: .8, shake: 1, eco: 0, left: 0, fps: 0, ...save.set }; // the settings menu
if (set.auto !== undefined && Date.now() - (set.autoAt || 0) > 3 * 864e5) delete set.auto; // give the nicer picture another chance now and then
let base = save.coins; const store = () => { base = save.coins; Platform.save(save); };
Platform.onOther(d => { const { set: _, ...o } = d, mine = save.coins - base; Object.assign(save, o); save.up = { ...NOUP, ...save.up }; base = d.coins; save.coins = d.coins + mine; if (S && S.mode === 'menu') ui.menuInfo(); }); // the game is open in a second tab: both use one wallet

/* ---------- picture ---------- */
let renderer; try { renderer = new THREE.WebGLRenderer({ canvas, antialias: matchMedia('(pointer:coarse)').matches || (set.q === 'auto' ? set.auto : set.q) !== 0, powerPreference: 'high-performance' }); } catch (e) { document.getElementById('load').innerHTML = '<p class="sorry">Oh no! This browser cannot draw 3D pictures.<br>Update your browser or turn on "hardware acceleration" in its settings.</p>'; throw e; }
renderer.setClearColor(0x1d3f58);
const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(34, 16 / 9, 1, 90);
// colours of the night: sky light from above, bounce light from the ground, moonlight
function air(r, g, b, k, mr, mg, mb, mk) { U.sky.value.setRGB(r, g, b).multiplyScalar(k / Math.PI); U.earth.value.set(0x54407c).multiplyScalar(k / Math.PI); U.moon.value.setRGB(mr, mg, mb).multiplyScalar(mk / Math.PI); }
const shadows = new Shadows(renderer, scene); canvas.addEventListener('webglcontextrestored', () => { shadows.dirty = true; }); // the graphics chip took a break (happens on phones): draw the house shadow again
const lights = new Lights(renderer, scene), fx = new Fx(scene), ui = new UI(save), tower = new Tower(), coon = new Raccoon(); scene.add(coon.root);
let hatNow = null; function wear(id) { if (hatNow) { coon.head.remove(hatNow); hatNow.geometry.dispose(); } hatNow = id && HATS[id] ? hatMesh(id) : null; if (hatNow) { hatNow.position.set(0, .645, -.02); hatNow.rotation.x = -.14; coon.head.add(hatNow); } }
wear(save.hat);
const gold = new THREE.Color(0xffe25c), ink = new THREE.Color(0x171228);
if (save.sk.master) coon.goldTail();

// getaway ring + arrow that points at things
const stashRing = new THREE.Mesh(new THREE.RingGeometry(1.12, 1.35, 40).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0x7dffb0, transparent: true, opacity: .8, depthWrite: false })); stashRing.position.set(STASH.x, .04, STASH.z); scene.add(stashRing); lights.setStash(STASH.x, STASH.z);
const arrowMesh = c => { const g = new Geo(2); g.add(new THREE.ConeGeometry(.26, .36, 20), c, { p: [0, .18, 0], r: [Math.PI, 0, 0], glow: 1 }).cyl(.1, .1, .32, c, 0, .34, 0, { glow: 1 }); const m = g.mesh(1); m.layers.disable(1); m.visible = false; scene.add(m); return m; }, arrow = arrowMesh(0xffe25c);
const nose = (() => { const g = new Geo(2); g.add(new THREE.ConeGeometry(.16, .42, 16), 0xffb02f, { p: [0, .08, 1.15], r: [Math.PI / 2, 0, 0], glow: 1 }); const m = g.mesh(1); m.layers.disable(1); m.visible = false; scene.add(m); return m; })();
const box = boxMesh(), safe = safeMesh(), plinth = plinthMesh(); for (const m of [box, safe, plinth]) { m.visible = false; scene.add(m); }

// rain falls everywhere except inside the house (the roof is only invisible!)
const rain = (() => { const n = 420, a = new Float32Array(n * 6), e = new Float32Array(n * 2); for (let i = 0; i < n; i++) { const x = rnd(-13, 13), y = rnd(12), z = rnd(-12, 12); a.set([x, y, z, x, y, z], i * 6); e[i * 2 + 1] = 1; } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(a, 3)); g.setAttribute('e', new THREE.BufferAttribute(e, 1)); const m = new THREE.LineSegments(g, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { t: U.time, c: { value: new THREE.Vector2() }, f: { value: new THREE.Vector4() } }, vertexShader: 'attribute float e; uniform float t; uniform vec2 c; uniform vec4 f; varying float a; void main(){ vec3 p=position; p.xz=mod(p.xz-c+13.,26.)-13.+c; p.y=mod(p.y-t*17.,12.); vec2 q=p.xz; a=(q.x>f.x&&q.x<f.y&&q.y>f.z&&q.y<f.w)?0.:(1.-e)*.55+.1; p.y+=e*.75; p.x-=e*.1; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }', fragmentShader: 'varying float a; void main(){ if(a<.01) discard; gl_FragColor=vec4(.68,.8,1.,a); }' })); m.frustumCulled = false; m.visible = false; m.renderOrder = 6; scene.add(m); return m; })();
let flash = 0;

const gfx = new Gfx(renderer, g => { shadows.size(); resize(); if (g.mode === 'auto' && g.level < g.guess) { set.auto = g.level; set.autoAt = Date.now(); store(); } if (MAP?.amb.userData.beams) MAP.amb.userData.beams.visible = g.level > 0; });
function resize() { const w = innerWidth, h = innerHeight; renderer.setPixelRatio(gfx.dpr); renderer.setSize(w, h, false); U.pixels.value = renderer.domElement.height; cam.aspect = w / h; cam.updateProjectionMatrix(); document.documentElement.style.fontSize = clamp(Math.min(w / 50, h / 28), 11, 34) + 'px'; }
addEventListener('resize', resize); gfx.set(set.q, set.auto);
function settings(k, v) { // one switch in the settings menu was changed
  if (k) { set[k] = v; store(); } if (k === 'q') { delete set.auto; gfx.set(v); } Sound.volume(set.music, set.sfx); document.body.classList.toggle('left', !!set.left); document.body.classList.toggle('fps', !!set.fps);
}
settings();
function draw(x, z) { // the only place where the picture is made
  scene.updateMatrixWorld(); scene.matrixWorldAutoUpdate = false; let L = null;
  if (!gfx.level) { L = coon.root.visible && !box.visible ? [{ x: P.x, y: 0, z: P.z, r: .85 }] : []; if (team && S.mode !== 'menu') for (const m of team.mates.values()) L.push({ x: m.P.x, y: 0, z: m.P.z, r: .85 }); for (const b of babies) L.push({ x: b.position.x, y: 0, z: b.position.z, r: .4 }); for (const m of [...foes.men, ...foes.dogs, foes.vac]) if (m) L.push({ x: m.x, y: 0, z: m.z, r: .8 }); for (const m of [box, safe, plinth]) if (m.visible) L.push({ x: m.position.x, y: 0, z: m.position.z, r: .95 }); for (const l of [...S.loot, ...S.fall]) if (l.mesh.visible) L.push({ x: l.x, y: S.fall.includes(l) ? 0 : l.y, z: l.z, r: l.def.wide ? .75 : .5 }); }
  shadows.update(x, z, L); renderer.render(scene, cam); scene.matrixWorldAutoUpdate = true;
}

const rc = new THREE.Raycaster(), v2 = new THREE.Vector2(), v3 = new THREE.Vector3(), ground = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
const input = new Input(canvas, (x, y) => { v2.set(x / innerWidth * 2 - 1, 1 - y / innerHeight * 2); rc.setFromCamera(v2, cam); return rc.ray.intersectPlane(ground, v3) || { x: 0, z: 0 }; });

/* ---------- one round ---------- */
const STEP = { planks: 1, tiles: 1.5, marble: 1.7, stars: 1.6, carpet: .6, grass: .75 }; // every floor sounds different
const P = { x: 0, z: 0, vx: 0, vz: 0, a: 0, spd: 0, run: 0, panic: 0, bumpT: 0, creak: -1, squash: 0 };
let S = null, st = stats(save), shake = 0, time = 0, camPos = new THREE.Vector3(), camAt = new THREE.Vector3(), zoom = 1;
const hud = { noise: 0 };
// what the enemies may know about the game. With friends there are several raccoons: "aim" decides which one they care about
let team = null; const both = (k, m) => (...a) => { fx[m](...a); if (team) team.tell(k, a); }, mine = () => !team || team.aim === P;
alsoHear((...a) => { if (team) team.tell('s', a); });
const G = { scene, ui, fx: { word: both('w', 'word'), puff: both('p', 'puff'), sparkle: both('k', 'sparkle') }, get P() { return team ? team.aim : P; }, aim: m => team ? team.target(m) : P, all: () => team ? team.all() : [P], get S() { return S; }, get st() { return st; }, get time() { return time; }, noise: (...a) => noise(...a), caught: O => team ? team.caught(O) : caught(O), shake: v => { if (mine()) shake = Math.max(shake, v); }, puffAway: () => vanish(), slurp: D => team ? team.hit('slurp', D.x, D.z) : slurp(D), shove: (x, z) => team ? team.hit('shove', x, z) : shove(x, z) }, foes = new Foes(G);
function shove(x, z) { tower.shove(x * 2.6, z * 2.6); P.vx += x * 3; P.vz += z * 3; }

function place(id) { // travel to a place: build it, light it
  const m = useMap(id, scene); lights.use(m); shadows.setMoon(-9, 19, id === 'den' ? 9 : 5); gfx.pause(); if (m.amb.userData.beams) m.amb.userData.beams.visible = gfx.level > 0; rain.material.uniforms.f.value.set(FOOT[0] - .3, FOOT[1] + .3, FOOT[2] - .3, FOOT[3] + .3); stashRing.visible = id !== 'den'; Sound.key(m.def.mood); if (id === 'den') dress();
}
function begin(id) { // start a night (a number, 'daily' or 'endless')
  const l = id === 'daily' ? daily(save) : id === 'endless' ? endless(save) : level(id); if (typeof id === 'number') save.at = id;
  if (MAP && MAP.id === l.place.id) newRound(l); else ui.travel(l, () => { place(l.place.id); newRound(l); last = performance.now(); });
}
const val = t => Math.round(LOOT[t].value * S.l.pay / 5) * 5;

let lootId = 0; const FAIR = { up: { ...NOUP, pack: 2, legs: 1, glue: 2, arms: 1 }, sk: { dash: 1 } }; // with friends everybody is equally good
function clearLoot() { if (S) for (const l of [...S.loot, ...tower.items, ...S.fall, ...(S.show || [])]) { scene.remove(l.mesh); l.mesh.userData.outline.material.dispose(); } }
function newRound(l, plan) { // plan = how the host of a party filled the house
  clearLoot(); tower.reset(); if (leafy) leafy.visible = false; st = stats(team ? FAIR : save); tower.cap = st.cap; tower.grip = st.grip; const first = save.rounds === 0 && l.id === 0, D = MAP.def;
  S = { mode: 'play', l, t: 0, intro: 1, noise: 0, quietT: 0, loot: [], fall: [], first, near: null, tut: first ? 0 : -1, warned: false, dawn: false, dogWoke: false, last: { x: 0, z: 0 }, endT: 0, ownWoke: false, ran: false, chased: false, spotted: false, dropped: false, hid: 0, box: 0, slow: 0, dash: 0, cd: {}, vanish: !!st.sk.vanish, saved: !st.sk.balance, fuse: st.sk.fuse ? 45 : 0, thunder: 0, nextThunder: rnd(5, 8), stars: team ? 0 : save.stars, music: 0, night: l.w || 'calm', prog: [0, 0, 0] };
  S.c = tune(l, st, S.stars, K); if (team) { S.c.sunrise = TIME; if (plan) S.t = +plan.t || 0; } lights.power(S.night !== 'dark'); rain.visible = S.night === 'storm'; Sound.rain(S.night === 'storm');
  Object.assign(P, { x: START.x, z: START.z, vx: 0, vz: 0, a: -.25, spd: 0, run: 0, panic: 0, creak: -1 }); coon.root.rotation.y = P.a; coon.root.visible = true; box.visible = nose.visible = false;
  foes.setup(l, first); const homes = foes.homes;
  // loot in random places; the legendary one always deep inside the house
  const free = shuffle(slots.filter(s => homes.every(b => Math.hypot(s.x - b.x, s.z - b.z) > 1.2))), used = new Set(), far = s => Math.hypot(s.x - START.x, s.z - START.z), deep = free.filter(s => s.floor).sort((a, b) => far(b) - far(a)).slice(0, 8);
  const put = (type, s) => { used.add(s); S.loot.push(thing(type, s.x, s.y, s.z)); };
  plinth.visible = !!l.piece; if (l.piece) { plinth.position.set(D.gold[0], 0, D.gold[1]); S.loot.push(thing('piece' + l.p, D.gold[0], .12, D.gold[1])); } else put(first ? 'toilet' : pick(l.place.legends), pick(deep));
  let types = shuffle(lootFor(l)); if (first) types = shuffle(['duck', 'pizza', 'teddy', 'toaster', 'fish', 'guitar', 'vase', 'trophy', 'painting', 'tv']); types = types.slice(0, 10 + Math.round(l.h * 4));
  S.want = first ? null : pick(types); if (first) { put('pizza', slots.find(s => s.y === .8)); types.splice(types.indexOf('pizza'), 1); }
  if (team) types = [...types, ...shuffle(lootFor(l)).slice(0, 3)];
  if (plan) { for (const q of S.loot) trash(q); S.loot = []; types = []; foes.arrange(plan.f); S.want = LOOT[plan.want] ? plan.want : null; for (const [id, type, x, y, z] of plan.L) if (LOOT[type]) { const q = thing(type, +x, +y, +z); q.id = id; S.loot.push(q); } }
  // spread over the rooms so every room is worth a visit
  const byRoom = ROOMS.map(r => free.filter(s => s.room === r.id && !used.has(s))), nR = byRoom.length; let ri = Math.floor(rnd(nR));
  for (let guard = 0; types.length && guard < 200; guard++) { const L = byRoom[ri++ % nR]; if (!L.length) continue; const big = LOOT[types[0]].wide, i = L.findIndex(s => !used.has(s) && (!big || s.floor || s.y < .7)); if (i >= 0) { put(types.shift(), L[i]); L.splice(i, 1); } else types.push(types.shift()); }
  safe.visible = !!D.safe && !first && !team; safe.userData.door.rotation.y = 0; S.safe = safe.visible ? { x: D.safe[0], z: D.safe[1], a: D.safe[2], k: 0, open: false } : null; if (S.safe) { safe.position.set(S.safe.x, 0, S.safe.z); safe.rotation.y = S.safe.a; }
  camPos.set(P.x, 0, P.z); zoom = 1.25; hud.noise = 0; ui.round(S, st); arrow.visible = false; Platform.gameplayStart(); Platform.context({ night: String(l.id), place: l.place.id, nights_played: String(save.rounds), coins: String(save.coins) });
}
const trash = l => { scene.remove(l.mesh); l.mesh.userData.outline.material.dispose(); }, calm = l => { const u = l.mesh.userData.outline.material.uniforms; u.c.value.copy(ink); u.w.value = .02; if (S.near === l) S.near = null; };
function thing(type, x, y, z) { const mesh = lootMesh(type); mesh.position.set(x, y, z); mesh.rotation.y = rnd(-.45, .45); scene.add(mesh); return { id: ++lootId, type, def: LOOT[type], val: val(type), mesh, x, y, z, vx: 0, vy: 0, vz: 0, tw: rnd(2) }; }

/* ---------- noise ---------- */
function noise(n, x, z, o = {}) {
  if (S.mode !== 'play') return; if (team && !team.host) { if (n > 2.5) ui.bumpNoise(n); team.noise(n, x, z, o); return; } if (team) n /= 1 + team.mates.size; /* more paws, more noise: the house gets used to it */ if (S.thunder > 0 && !o.raw) { if (n > 2.5) fx.word('shh… thunder!', x, 1.6, z, { s: .45, c: '#bfe0ff' }); return; } n *= o.raw ? 1 : st.quiet * S.c.ears * (S.night === 'storm' ? .8 : 1);
  n *= Math.pow(1.5, foes.sleepers(x, z)); // clumsiness next to a sleeper is a bad idea
  S.noise = Math.min(100, S.noise + n); S.quietT = 0; if (n > .7) { S.last.x = x; S.last.z = z; }
  if (n > 2.5) { fx.ring(x, z, 1.5 + n * .22, n > 9 ? 0xff8a6a : 0xffffff); if (team) team.tell('r', [x, z, 1.5 + n * .22, n > 9 ? 0xff8a6a : 0xffffff]); ui.bumpNoise(n); foes.hear(x, z, n); } foes.level();
}

/* ---------- loot ---------- */
function grab(l) {
  S.loot.splice(S.loot.indexOf(l), 1); const sx = l.x, sy = l.y, sz = l.z; tower.push(l); l.fx = sx; l.fy = sy; l.fz = sz; l.squash = 0; l.mesh.userData.outline.material.uniforms.c.value.copy(ink); S.box = 0;
  const n = tower.items.length, d = l.def; Sound.play('grab', 1, 1 + n * .07); Sound.play('whoosh', .7); fx.sparkle(sx, sy + .4, sz, d.legendary ? 30 : 9);
  if (d.piece) { Sound.play('fanfare', .8); fx.word(d.name + '!', P.x, 2.7, P.z, { c: '#ffd35c', s: 1, d: 2 }); shake = .3; if (d.alarm) { const now = S; setTimeout(() => { if (S !== now || S.mode !== 'play') return; S.last.x = P.x; S.last.z = P.z; Sound.play('alarm', 1); ui.say('ALARM! The whole castle is awake!', 2.6); foes.everybodyUp(); noise(60, P.x, P.z, { raw: 1 }); }, 900); } else noise(3, P.x, P.z); }
  else if (d.alarm) { Sound.play('alarm', 1); fx.word('ALARM!', P.x, 2.6, P.z, { c: '#ff7a5a', s: 1.1, d: 1.6 }); shake = .3; noise(48, P.x, P.z, { raw: 1 }); } else if (l.type === 'piggy') { Sound.play('oink', 1); noise(2.5, P.x, P.z); } else if (l.type === 'cactus') { Sound.play('yip', .8); fx.word('OUCH!', P.x, 2.2, P.z, { c: '#9ff0a0', s: .55 }); P.panic = 1; noise(4, P.x, P.z); } else if (l.type === 'mummy') { Sound.play('meow', .6, .7); fx.word('mrrow…', P.x, 2.2, P.z, { c: '#ffe9a0', s: .5 }); noise(2, P.x, P.z); } else if (d.squeak) { Sound.play('squeak', 1); fx.word('SQUEAK!', P.x, 2.2, P.z, { c: '#ffd35c', s: .55 }); noise(6, P.x, P.z); } else if (d.legendary) { Sound.play('clang', 1); fx.word('LEGENDARY!', P.x, 2.6, P.z, { c: '#ffd35c', s: 1, d: 1.6 }); noise(12, P.x, P.z); shake = .3; } else noise((.6 + d.w * .5) * st.hands, P.x, P.z);
  P.squash = 1; ui.pile(value(), n, tower.load, d, st); if (S.tut >= 0 && S.tut < 3) S.tut = 3;
}
const plain = () => tower.items.reduce((a, i) => a + i.val * (i.type === S.want ? K.want : 1), 0);
const worth = L => Math.round(L.reduce((a, i) => a + i.val * (i.type === S.want ? K.want : 1), 0) * (1 + st.greed * Math.max(0, L.length - 1)) * (team && team.fun ? team.fun.mult : 1)); // with friends
const value = () => team ? worth(tower.items) : Math.round(plain() * (1 + st.greed * Math.max(0, tower.items.length - 1)) * (1 + K.starPay * S.stars) * (S.night === 'dark' ? 1.25 : 1) * st.sell * st.den * st.tail);
function drop(i, dx = 0, dz = 0) {
  const L = tower.breakAt(i); if (!L.length) return; L.forEach((l, j) => { l.x = l.mesh.position.x; l.y = l.mesh.position.y; l.z = l.mesh.position.z; l.vx = clamp(l.vx, -3, 3) * .8 + P.vx * .5 + dx + rnd(-.7, .7); l.vz = clamp(l.vz, -3, 3) * .8 + P.vz * .5 + dz + rnd(-.7, .7); l.vy = 1.4 + j * .35; l.hits = 0; l.sx = rnd(-6, 6); l.sz = rnd(-6, 6); l.mesh.scale.setScalar(1); S.fall.push(l); });
  if (team) team.dropped(L); if (S.mode === 'play') { S.dropped = true; fx.word(pick(['WHOOPS!', 'OH NO!', 'OOPSIE!']), P.x, 2.4, P.z, { c: '#ff9f7a', s: .8 }); } P.panic = 1; ui.pile(value(), tower.items.length, tower.load, null, st);
}
function slurp(D) { // the dog caught up: it only wants to play
  const n = tower.items.length; shake = .25; if (n) { drop(Math.max(0, n - 1 - (n > 4 ? 1 : 0)), (P.x - D.x) * 3, (P.z - D.z) * 3); tower.shove((P.x - D.x) * 2.4, (P.z - D.z) * 2.4); } else { P.vx += (P.x - D.x) * 7; P.vz += (P.z - D.z) * 7; fx.word('SLURP!', P.x, 1.8, P.z, { c: '#ffa0d8', s: .7 }); }
}
const crash = (...a) => { if (!team || team.host) noise(...a); }; // with friends only the host's game makes the noise
function updateFalling(dt) {
  for (let i = S.fall.length - 1; i >= 0; i--) {
    const l = S.fall[i], m = l.mesh; l.vy -= 17 * dt; const h = collide(l.x + l.vx * dt, l.z + l.vz * dt, .32); if (h.any) { l.vx *= .4; l.vz *= .4; } l.x = h.x; l.z = h.z; l.y += l.vy * dt; m.rotation.x += l.sx * dt; m.rotation.z += l.sz * dt;
    if (l.y < 0) { l.y = 0; if (!l.hits++) { const heavy = l.def.w; Sound.play('clatter', .5 + heavy * .1, l.def.legendary ? .6 : rnd(.85, 1.2)); if (l.def.legendary) Sound.play('clang', 1); if (l.def.squeak) Sound.play('squeak', 1); fx.puff(l.x, .1, l.z, 9, .22); if (S.mode === 'play' && time - (S.crashT || -9) > .35) S.crashT = time, fx.word(pick(['CRASH!', 'CLONK!', 'CLATTER!', 'BONK!']), l.x, 1.1, l.z, { s: .55 + heavy * .03, c: '#fff' }); shake = Math.max(shake, .16 + heavy * .02); if (l.lure) { l.lure = 0; fx.ring(l.x, l.z, 5, 0xffd35c); if (foes.lure(l.x, l.z)) S.threw = true; crash(3, l.x, l.z); } else if (!l.sky) crash(6 + heavy * 1.6, l.x, l.z); else l.sky = 0; } l.vy = -l.vy * .36; l.vx *= .5; l.vz *= .5; l.sx *= .3; l.sz *= .3; if (l.vy < .9) { m.rotation.set(0, m.rotation.y, 0); l.settle = 1; S.fall.splice(i, 1); S.loot.push(l); l.tw = rnd(1); l.y = 0; if (team) team.settled(l); } }
    m.position.set(l.x, l.y, l.z);
  }
}

/* ---------- player ---------- */
const basePt = new THREE.Vector3();
function updatePlayer(dt) {
  input.update(dt, P.x, P.z); if (team && (S.t < 0 || P.slip > 0)) { input.x = input.z = 0; input.grabQ = 0; } const load = tower.load, slow = 1 / (1 + .55 * load), mag = Math.hypot(input.x, input.z), run = input.run; let top = (run ? K.run / (1 + load * load * .2) : K.sneak) * st.speed * slow; const chased = !!foes.chaser || foes.dogState === 'chase'; if (run && chased) top *= st.wind; if (!run) top = Math.max(top, .95); if (P.boost > 0) top = Math.max(top * 1.5, 6); if (S.box > 0) { if (run && mag > .3) openBox(); else top *= .45; }
  const tx = input.x * top, tz = input.z * top, acc = (mag > .05 ? (run ? 11 : 9) : 12) / (1 + load * .3) * (team && team.fun && team.fun.ice ? .13 : P.slip > 0 ? .2 : 1); const f = 1 - Math.exp(-acc * dt); P.vx += (tx - P.vx) * f; P.vz += (tz - P.vz) * f; if (S.tut === 0 && mag > .2 && S.t > .5) S.tut = 1;
  if (S.dash > 0) { S.dash -= dt; P.vx = S.dx * 11.5; P.vz = S.dz * 11.5; tower.carry(P.vx * dt * .93, P.vz * dt * .93); fx.add({ x: P.x, y: rnd(.2, 1.2), z: P.z, s: .5, d: .35, c: 0xbfe6ff, a: .6 }); if (S.dash <= 0) { P.vx *= .35; P.vz *= .35; } }
  const h = collide(P.x + P.vx * dt, P.z + P.vz * dt, .36); P.x = h.x; P.z = h.z; P.bumpT -= dt;
  if (h.any) { const into = -(P.vx * h.nx + P.vz * h.nz); if (into > 0) { P.vx += h.nx * into; P.vz += h.nz * into; } if (into > 2.9 && P.bumpT < 0) { P.bumpT = .55; Sound.play('bump', clamp(into / 5)); fx.word('BONK!', P.x, 1.7, P.z, { s: .6, c: '#ffd0a0' }); fx.puff(P.x - h.nx * .3, .5, P.z - h.nz * .3, 6); shake = .18; const soft = st.sk.bounce ? .35 : 1; tower.shove(-h.nx * into * .75 * soft, -h.nz * into * .75 * soft); P.vx += h.nx * 2.2; P.vz += h.nz * 2.2; noise((5 + Math.min(into, 5) * .8 + load * 2.5) * soft, P.x, P.z); P.panic = Math.max(P.panic, .6); } }
  P.spd = Math.hypot(P.vx, P.vz); const rk = clamp((P.spd - K.sneak * st.speed * slow * 1.12) / 1.2); P.run = damp(P.run, run ? Math.max(rk, .4 * mag) : 0, 9, dt); if (P.spd > .25 && mag > .05) P.a = angDamp(P.a, Math.atan2(P.vx, P.vz), 13, dt);
  coon.root.position.set(P.x, 0, P.z); coon.root.rotation.y = P.a + (P.slip > 0 ? P.slip * P.slip * 15.5 : 0); P.panic = damp(P.panic, chased ? .8 : 0, 3, dt);
  let lx = 0, ly = 0; if (S.near) { const a = Math.atan2(S.near.x - P.x, S.near.z - P.z) - P.a; lx = Math.sin(a); } if (tower.stress > .5) ly = 1;
  coon.update(dt, { speed: P.spd, run: P.run, load, stress: tower.stress, panic: P.panic, mode: 'play', lookX: lx, lookY: ly });
  if (coon.step) { // every footstep: loud when running, louder when loaded
    const loud = P.run > .35 && S.box <= 0; { const rm = roomAt(P.x, P.z), f = rm ? rm.floor[0] : 'grass'; Sound.play(loud ? 'run' : 'tip', (loud ? .55 + load * .2 : .5) * (f === 'carpet' ? .7 : 1), STEP[f] || 1); } if (loud) { fx.puff(P.x, .06, P.z, 2, .13); noise((1.0 + load * .55), P.x, P.z); fx.ring(P.x, P.z, 1.1 + load * .5, 0xffffff); } else if (load > .55 && !st.sk.light) noise((load - .4) * .55, P.x, P.z); if (loud && tower.items.some(i => i.def.rattle)) { Sound.play('coin', .3, rnd(.7, 1.1)); fx.word('rattle!', P.x, 2.4, P.z, { s: .4, c: '#ffe25c' }); noise(3, P.x, P.z); } if (tower.items.some(i => i.def.thud)) { Sound.play('bump', .35); fx.puff(P.x, .06, P.z, 3, .16); noise(3.6, P.x, P.z); shake = Math.max(shake, .1); }
  }
  if (P.run > .4 && mag > .3) S.ran = true;
  // the disco ball sings all the way home
  if (tower.items.some(i => i.def.music && i.fly >= 1)) { S.music -= dt; if (S.music < 0) { S.music = .5; S.beat = ((S.beat || 0) + 1) % 8; Sound.play('disco', .8, [1, 1.19, 1.33, 1.19, 1.5, 1.33, 1.19, .89][S.beat]); const C = [0xff7ac0, 0x6fe0ff, 0xffe25c, 0x9fff9f]; for (let i = 0; i < 4; i++) fx.add({ x: P.x + rnd(-1.6, 1.6), y: rnd(.1, 2), z: P.z + rnd(-1.4, 1.4), s: .35, d: .6, c: C[i], k: 1 }); noise(2.6, P.x, P.z); } }
  // creaky boards
  let on = -1; for (let i = 0; i < creaks.length; i++) if (Math.abs(P.x - creaks[i][0]) < .72 && Math.abs(P.z - creaks[i][1]) < .5) on = i; if (on >= 0 && on !== P.creak && P.spd > .3 && !st.sk.light) { Sound.play('creak', 1); fx.word('CREEEAK', P.x, .9, P.z, { s: .5, c: '#ffcf9a', d: 1.2 }); noise(7 + load * 2, P.x, P.z); } P.creak = on;
  // the pile
  P.squash = Math.max(0, P.squash - dt * 3.5); const sq = 1 - Math.sin(P.squash * Math.PI) * .13; coon.body.scale.set(2 - sq, sq, 2 - sq); basePoint(); const sway = Math.sin(coon.phase) * lerp(.035, .085, P.run) * clamp(P.spd / 1.5) * (1 + load * .4) * (tower.items.some(i => i.def.tippy) ? 1.7 : 1);
  const i = tower.update(dt, basePt, P.a, sway); if (i >= 0) { if (P.glue > 0 || P.boost > 0) tower.steady(basePt); else if (S.saved) drop(i); else { S.saved = true; tower.steady(basePt); fx.word('PHEW!', P.x, 2.6, P.z, { c: '#8df0c4', s: .8 }); Sound.play('whoosh', 1); } }
  if (tower.stress > .72 && !P.warn) { P.warn = true; Sound.play('creak', .35); } else if (tower.stress < .5) P.warn = false;
}
function basePoint(who = coon, p = P, o = basePt) { const b = who.body, s = Math.sin(p.a), c = Math.cos(p.a), back = -.41; o.ox = s * back; o.oz = c * back; o.set(p.x + s * back, b.position.y + who.root.position.y + .75 * b.scale.y, p.z + c * back); }

function updateLoot(dt) {
  let best = null, bd = 1.5 + st.reach; for (const l of S.loot) { l.tw -= dt; if (l.tw < 0) { l.tw = l.def.legendary ? .22 : rnd(1.1, 2.2); fx.add({ x: l.x + rnd(-.4, .4), y: l.y + l.def.h * rnd(.6, 1.2), z: l.z + rnd(-.1, .4), s: l.def.legendary ? .4 : .3, d: .7, c: l.def.legendary ? 0xffe27a : 0xfff6cf, k: 1, vy: .2 }); } const dx = l.x - P.x, dz = l.z - P.z, d = Math.hypot(dx, dz) - (dx * Math.sin(P.a) + dz * Math.cos(P.a)) * .15; if (d < bd) { bd = d; best = l; } l.mesh.position.y = l.y; }
  if (best !== S.near) { for (const l of [S.near, best]) if (l) l.mesh.userData.outline.material.uniforms.c.value.copy(l === best ? gold : ink), l.mesh.userData.outline.material.uniforms.w.value = l === best ? .045 : .02; S.near = best; } if (best) best.mesh.position.y = best.y + Math.abs(Math.sin(time * 5)) * .06;
  if (S.near && input.grabQ > 0) { input.grabQ = 0; const l = S.near; l.mesh.userData.outline.material.uniforms.w.value = .02; S.near = null; team ? team.want(l) : grab(l); }
}
const openBox = () => { if (S.box > 0) { S.box = 0; Sound.play('box', .7, 1.3); fx.puff(P.x, .5, P.z, 8, .2, 0xe8c08a); } };
const nearSafe = () => S.safe && !S.safe.open && Math.hypot(P.x - S.safe.x, P.z - S.safe.z) < 1.5;
function updateSafe(dt) {
  const s = S.safe; if (!s) return; safe.userData.door.rotation.y = damp(safe.userData.door.rotation.y, s.open ? -2 : 0, 6, dt); if (!nearSafe() || !st.sk.safe) { if (!s.open) s.k = Math.max(0, s.k - dt * .5); return; }
  if (P.spd > .5) return; const b = Math.floor(s.k * 12); s.k += dt / 3.4; if (Math.floor(s.k * 12) !== b) { Sound.play('tick', .8, 1 + s.k * .4); noise(.8, s.x, s.z); }
  if (s.k >= 1) { s.open = true; S.cracked = true; Sound.play('buy', 1); fx.sparkle(s.x, .7, s.z, 26); fx.word('CLICK!', s.x, 1.8, s.z, { c: '#ffd35c', s: .8 }); const l = thing('moneybag', s.x + Math.sin(s.a) * .9, 0, s.z + Math.cos(s.a) * .9); S.loot.push(l); }
}

/* ---------- gadgets and skills ---------- */
function gadget(id) {
  if (team || !S || S.mode !== 'play' || paused) return; if (!save.gad[id]) { Sound.play('no', .7); return; }
  if (id === 'treat') { const x = P.x + Math.sin(P.a) * 1.6, z = P.z + Math.cos(P.a) * 1.6; if (!foes.treat(x, z)) { ui.say(foes.dogs.length ? 'The dog is asleep' : 'No dogs here tonight', 1.2); return; } fx.word('TREAT!', P.x, 2.2, P.z, { c: '#ffd0a0', s: .7 }); Sound.play('whoosh', 1); Sound.play('yip', .8); fx.sparkle(x, .3, z, 12, 0xffc98a); }
  else { S.hid = K.smokeTime; Sound.play('smoke', 1); fx.word('POOF!', P.x, 2.6, P.z, { s: 1, c: '#e8dcff' }); smokePuff(26); foes.scatter(); }
  save.gad[id]--; store(); ui.gadgets(save);
}
function vanish() { S.hid = 3; Sound.play('smoke', 1); fx.word('VANISHED!', P.x, 2.8, P.z, { s: 1, c: '#cbb8ff', d: 1.5 }); smokePuff(30); foes.scatter(); }
function skill(id) {
  if (!S || S.mode !== 'play' || paused || !st.sk[id] || P.out > 0 || team && (S.t < 0 || P.slip > 0)) return; if (id === 'box' && S.box > 0) return openBox(); if (S.cd[id] > 0) { Sound.play('no', .4); return; }
  if (id === 'meow') { Sound.play('meow', 1); fx.word('Meow?', P.x, 2.4, P.z, { c: '#ffd0a0', s: .8, d: 1.3 }); S.noise = Math.max(S.dawn ? 60 : 0, S.noise - 30); foes.meow(); }
  if (id === 'dash') { const m = Math.hypot(input.x, input.z); S.dx = m > .1 ? input.x / m : Math.sin(P.a); S.dz = m > .1 ? input.z / m : Math.cos(P.a); S.dash = .22; S.box = 0; Sound.play('dash', 1); fx.puff(P.x, .1, P.z, 8); noise(1.6, P.x, P.z); }
  if (id === 'box') { S.box = 9; Sound.play('box', 1); fx.puff(P.x, .4, P.z, 10, .2, 0xe8c08a); for (const m of foes.men) m.huh = 0; }
  if (id === 'slow') { S.slow = 4; Sound.play('slow', 1); fx.word('SLOW…', P.x, 2.6, P.z, { c: '#8fe6ff', s: .9, d: 1.6 }); }
  if (id === 'throw') {
    const l = tower.items[tower.items.length - 1]; if (!l || l.fly < 1) { Sound.play('no', .7); if (!l) ui.say('Nothing to throw', 1); return; } if (l.def.piece) { ui.say('Not the golden piece!', 1.4); Sound.play('no', .7); return; }
    tower.items.pop(); l.x = l.mesh.position.x; l.y = l.mesh.position.y; l.z = l.mesh.position.z; l.vx = Math.sin(P.a) * 7.5; l.vz = Math.cos(P.a) * 7.5; l.vy = 5.5; l.hits = 0; l.lure = 1; l.sx = 9; l.sz = rnd(-6, 6); l.mesh.scale.setScalar(1); S.fall.push(l); Sound.play('throw', 1); fx.word('HUP!', P.x, 2.4, P.z, { s: .6 }); ui.pile(value(), tower.items.length, tower.load, null, st);
  }
  S.cd[id] = SKILLS[id].cd;
}
function smokePuff(n) { for (let i = 0; i < n; i++) { const a = rnd(6.28), v = rnd(.3, 3.4); fx.add({ x: P.x, y: rnd(.2, 1.4), z: P.z, vx: Math.cos(a) * v, vy: rnd(.1, .8), vz: Math.sin(a) * v, s: rnd(.7, 1.3), d: rnd(1, 2.2), c: [0xd9d0f5, 0xb9b0e0, 0xf0eaff][i % 3], a: .5, grow: .5, drag: 2.4 }); } }

/* ---------- endings ---------- */
const done = () => Math.round(Array.from({ length: 25 }, (_, i) => (save.lv[i] || 0) & 1).reduce((a, b) => a + b) / 25 * 100); // percent of the nights solved
const report = () => { const I = tower.items; return { n: I.length, value: value(), dogWoke: S.dogWoke, ownWoke: S.ownWoke, ran: S.ran, t: S.t, wanted: I.some(i => i.type === S.want), legend: I.some(i => i.def.legendary && !i.def.piece), piece: I.some(i => i.def.piece), spotted: S.spotted, dropped: S.dropped }; };
function escape() {
  S.mode = 'win'; S.endT = 0; openBox(); S.value = value(); S.got = tower.items.map(i => i.type); S.vals = tower.items.map(i => i.val * (i.type === S.want ? K.want : 1)); Sound.play('win', 1); fx.confetti(P.x, 1.5, P.z); Platform.gameplayStop();
  const r = report(); S.prog = progress(S.l, r); save.stars = Math.min(K.maxStars, S.stars + 1); for (const t of S.got) if (!LOOT[t].piece) save.seen[t] = (save.seen[t] || 0) + 1; finish(S.value, r); ui.end('win');
}
function caught(O) {
  if (st.slip && !S.slipped) { // slippery fur: one free escape per night
    S.slipped = true; const n = tower.items.length, keep = st.slip === 1 ? 0 : st.slip === 2 ? Math.floor(n / 2) : n - 1; if (n && keep < n) drop(Math.max(0, keep));
    const d = Math.max(.1, foes.dist(O)); P.vx = (P.x - O.x) / d * 8; P.vz = (P.z - O.z) / d * 8; O.state = 'cough'; O.t = 1.9; O.path = []; O.spd = 0; O.spot = 0; S.hid = Math.max(S.hid, 1.6); shake = .3;
    Sound.play('whoosh', 1); Sound.play('squeak', 1); Sound.play('huh', 1); fx.word('SLIPPED AWAY!', P.x, 2.8, P.z, { c: '#8df0c4', s: .9, d: 1.4 }); fx.sparkle(P.x, 1, P.z, 18, 0x9ff5d5); return;
  }
  const r = report(); S.mode = 'caught'; S.by = O; S.endT = 0; openBox(); S.value = 0; S.lost = value(); S.got = tower.items.map(i => i.type); S.vals = tower.items.map(i => i.val); O.caught = true; O.spd = 0; O.path = []; O.a = Math.atan2(P.x - O.x, P.z - O.z); fx.word('GOTCHA!', O.x, 3.1, O.z, { c: '#ff9f7a', s: 1.2, d: 1.6 }); Sound.play('hey', 1, foes.pitch(O)); setTimeout(() => Sound.play('lose', 1), 350); if (tower.items.length) drop(0); save.stars = 0; Platform.gameplayStop(); finish(0, r); ui.end('caught');
}
function finish(v, r) { // coins, mission stars, goals and the story
  const win = S.mode === 'win', l = S.l, p = S.prog, before = allStars(save); save.rounds++; S.bonus = 0;
  if (win) { if (typeof l.id === 'number') { const old = save.lv[l.id] || 0, now = p[0] === 1 ? 1 | (p[1] === 1 ? 2 : 0) | (p[2] === 1 ? 4 : 0) : 0; S.old = old; save.lv[l.id] = old | now; if (!save.lv[l.id]) delete save.lv[l.id]; if (l.piece && now && !(old & 1)) S.story = 'p' + l.p; } else if (l.id === 'daily' && p[0] === 1 && save.day !== today()) { save.day = today(); S.bonus = v; } if (!save.story.start) S.story = 'start'; }
  if (S.first && !win) S.old = 0; S.gain = allStars(save) - before; save.coins += v + S.bonus; S.record = v > save.best && v > 0 && save.rounds > 1; save.best = Math.max(save.best, v);
  S.next = !win ? null : l.id === 'endless' ? 'endless' : typeof l.id === 'number' && ((save.lv[l.id] || 0) & 1) ? nextLevel(save, l.id) : null; if (S.next === l.id && l.id !== 'endless') S.next = null;
  S.goals = checkGoals({ win, n: S.got.length, value: v, dogWoke: r.dogWoke, ownWoke: r.ownWoke, ran: r.ran, t: r.t, wanted: r.wanted, legend: r.legend, stars: save.stars, daily: l.id === 'daily' && p[0] === 1, threw: S.threw, safe: S.got.includes('moneybag'), chasing: !!foes.chaser }, save); store(); if (win) Platform.progress(done()); if (S.story && S.story !== 'start') Platform.happy(); // a piece of the Golden Trash Can
}

/* ---------- every frame ---------- */
function project(x, y, z) { v3.set(x, y, z).project(cam); return { x: (v3.x + 1) / 2 * innerWidth, y: (1 - v3.y) / 2 * innerHeight, off: v3.z > 1 }; }
function step(dt) {
  time += dt; const slow = S.slow > 0 ? .3 : 1, w = dt * slow; S.t += S.mode === 'play' && (team || input.used || S.t > 0) ? w : 0; if (team && S.mode !== 'menu') team.step(dt);
  if (S.mode === 'play') {
    if (S.intro && Math.hypot(P.x - START.x, P.z - START.z) > 3) { S.intro = 0; ui.introOff(); } // the player is on the way: do not cover the view
    if (S.night !== 'storm' && S.noise < 40 && Math.random() < dt * .4 && !roomAt(P.x, P.z)) Sound.play('cricket', rnd(.4, 1));
    for (const k in S.cd) S.cd[k] = Math.max(0, S.cd[k] - dt); S.slow = Math.max(0, S.slow - dt); if (S.box > 0) { S.box -= dt; if (S.box <= 0) { S.box = .01; openBox(); } }
    if (!(P.out > 0)) { updatePlayer(dt); if (S.mode === 'play') updateLoot(dt); } updateSafe(dt); S.quietT += w; S.hid = Math.max(0, S.hid - dt); if (S.hid > .6 && Math.random() < dt * 14) smokePuff(1);
    if (S.night === 'storm') { S.thunder = Math.max(0, S.thunder - w); S.nextThunder -= w; if (S.nextThunder < 0) { S.nextThunder = rnd(8, 13); S.thunder = 2.6; flash = 1; setTimeout(() => Sound.play('thunder', 1), 120); } } if (S.quietT > .5) S.noise = Math.max(S.dawn ? 60 : 0, S.noise - w * (S.quietT > 2 ? 3.8 : 2.3));
    if (Math.hypot(P.x - STASH.x, P.z - STASH.z) < STASH.r && tower.items.length && tower.items.every(i => i.fly >= 1)) { if (!team) escape(); else if (!(P.out > 0)) team.bank(); } else if (!team) {
      const left = S.c.sunrise - S.t; if (left < K.warnAt && !S.warned) { S.warned = true; ui.say('Sunrise is coming. Get out!', 3); Sound.play('rooster', .35); } if (left < 0 && !S.dawn) { S.dawn = true; Sound.play('rooster', 1); ui.say('Everybody is waking up. RUN!', 3); S.last.x = P.x; S.last.z = P.z; S.noise = 100; foes.everybodyUp(); }
    }
  } else if (S.mode === 'rest') { // a round with friends is over: everybody dances
    S.endT += dt; P.vx = P.vz = P.spd = 0; coon.root.position.set(P.x, 0, P.z); coon.update(dt, { speed: 0, run: 0, load: 0, stress: 0, panic: 0, mode: 'dance' }); basePoint(); tower.update(dt, basePt, P.a, 0);
  } else if (S.mode !== 'menu') {
    S.endT += dt; if (S.mode === 'win') { P.vx = P.vz = 0; P.x = damp(P.x, STASH.x, 5, dt); P.z = damp(P.z, STASH.z, 5, dt); P.a = angDamp(P.a, 0, 6, dt); coon.root.position.x = P.x; coon.root.position.z = P.z; coon.root.rotation.y = P.a; coon.update(dt, { speed: 0, run: 0, load: 0, stress: 0, panic: 0, mode: 'dance' }); basePoint(); tower.update(dt, basePt, 0, Math.sin(coon.t * 9.4) * .05); if (Math.random() < dt * 5) fx.sparkle(P.x + rnd(-1, 1), 1.5, P.z, 3); }
    else { const O = S.by, k = clamp(S.endT * 4), hx = O.x + Math.sin(O.a) * .75, hz = O.z + Math.cos(O.a) * .75; coon.root.position.set(lerp(P.x, hx, k), .62 * k, lerp(P.z, hz, k)); coon.root.rotation.y = P.a = angDamp(P.a, 0, 9, dt); coon.update(dt, { speed: 0, run: 0, load: 0, stress: 1, panic: 1, mode: 'caught' }); coon.root.position.y = .62 * k; O.a = angDamp(O.a, Math.sin(O.a) >= 0 ? .9 : -.9, 3, dt); }
    if (S.endT > (S.mode === 'win' ? 2.2 : 2) && !S.shown) { S.shown = true; for (const f of S.fall) S.loot.push(f); S.fall = []; ui.results(S, st); }
  }
  if (S.mode === 'menu') { menuStep(dt); fx.update(dt, renderer.domElement.height); return; }
  if (team && !team.host) foes.mirror(dt); else foes.update(w); updateFalling(dt); fx.update(dt, renderer.domElement.height);
}

/* ---------- main menu: the raccoon at home. The den fills up while you play ---------- */
const HOME = { x: 4.5, z: 5.4 }; let party = 0, showTop = 0, denG = null, babies = [], can = null, wide = 0;
const kid = (() => { let make = null; return () => { if (!make) { detail.k = .55; const r = new Raccoon(); detail.k = 1; r.update(.01, { speed: 0, run: 0, load: 0, stress: 0, panic: 0, mode: 'play' }); make = bake(r.root); } return make(); }; })();
const GHOST = new THREE.MeshBasicMaterial({ color: 0x241c52, transparent: true, opacity: .5, depthWrite: false });
function canMesh(have) { const g = new Geo(2); have.forEach((h, i) => { if (h) canPart(g, i); }); return g; }
function dress() { // everything in the den that depends on your progress
  if (denG) { MAP.group.remove(denG); denG.traverse(o => { if (o.isMesh && o.geometry !== babies[0]?.geometry) o.geometry.dispose(); }); } denG = new THREE.Group(); MAP.group.add(denG); babies = [];
  for (const [id, d] of Object.entries(DEN)) if (save.den[id]) { const m = furnitureMesh(id); m.position.set(d.at[0], 0, d.at[1]); m.rotation.y = d.at[2]; m.scale.setScalar(d.at[3]); denG.add(m); }
  shadows.dirty = true; const have = pieces(save), n = have.filter(Boolean).length, g = new Geo(2); g.cyl(.62, .7, .34, 0x8a93b8, 0, 0, 0, { rs: 22 }).cyl(.56, .6, .08, 0xb8bfe0, 0, .33, 0, { rs: 22 }); const ped = g.mesh(); can = new THREE.Group(); can.position.set(2.75, 0, 4.1); can.add(ped); const c = new THREE.Group(); c.position.y = .41; can.add(c); if (n) { c.add(canMesh(have).mesh(1)); can.userData.c = c; } if (n < 5) c.add(new THREE.Mesh(canMesh(have.map(h => !h)).geometry(), GHOST)); denG.add(can); // missing pieces are a shadow of themselves
  const spots = [[5.95, 4.7, -.3], [3.3, 6.3, .3], [6.2, 6, -.5], [1.8, 5.2, .6], [7.1, 5, -.7]]; for (let i = 0; i < n; i++) { const b = kid(); b.position.set(spots[i][0], 0, spots[i][1]); b.rotation.y = spots[i][2]; b.scale.setScalar(.42 + (i % 3) * .05); b.userData = { p: i * 1.7, y: 0 }; denG.add(b); babies.push(b); }
}
// a red leaf lies in the grass near the den. Whoever taps it gets it as a hat
const LEAF = [6.2, 3.2]; let leafy = null; const leafUp = () => { const on = S.mode === 'menu' && !save.hats.leaf; if (on && !leafy) { const g = new Geo(2); leaf(g, 0, .62, 0); leafy = g.mesh(1); leafy.position.set(LEAF[0], .13, LEAF[1]); leafy.rotation.set(-1.15, 0, .5); scene.add(leafy); } if (leafy) leafy.visible = on; };
canvas.addEventListener('pointerup', e => { if (!S || S.mode !== 'menu' || !leafy?.visible || ui.sh) return; const p = project(LEAF[0], .15, LEAF[1]); if (Math.hypot(e.clientX - p.x, e.clientY - p.y) > Math.max(28, innerHeight * .055)) return; save.hats.leaf = 1; save.hat = 'leaf'; wear('leaf'); store(); leafUp(); party = 2.6; Sound.play('learn', 1); Sound.play('fanfare', .7); fx.sparkle(LEAF[0], .4, LEAF[1], 26, 0xff6a7a); fx.confetti(P.x, 1.5, P.z); fx.word('LUCKY LEAF!', P.x, 2.3, P.z + .6, { c: '#ff8a96', s: .55, d: 2.4 }); });
function menu() {
  clearLoot(); foes.clear(); place('den'); tower.reset(); st = stats(save); safe.visible = plinth.visible = box.visible = arrow.visible = nose.visible = false; S = { mode: 'menu', loot: [], fall: [], l: level(0), t: 0, noise: 0, stars: save.stars, night: 'calm' }; Platform.gameplayStop(); Platform.context(null); input.grabQ = 0; Object.assign(P, { x: HOME.x, z: HOME.z, a: -.15, vx: 0, vz: 0, spd: 0 }); party = 0; showTop = 0; wide = 0; Sound.rain(false); rain.visible = false;
  const seen = Object.keys(save.seen).filter(t => LOOT[t] && (!LOOT[t].wide || t === 'tv')), pool = shuffle([...new Set([...seen, 'pizza', 'duck', 'teddy', 'toaster'])]).slice(0, 5).sort((a, b) => LOOT[b].w - LOOT[a].w);
  S.show = pool.map(t => { const mesh = lootMesh(t); mesh.visible = false; scene.add(mesh); return { type: t, def: LOOT[t], mesh, x: P.x, y: 1, z: P.z, vx: 0, vz: 0 }; }); tower.cap = 30; ui.menu(); leafUp();
}
function menuStep(dt) {
  if (leafy?.visible) { leafy.rotation.z = .5 + Math.sin(time * 1.4) * .06; if (Math.random() < dt * .5) fx.sparkle(LEAF[0], .3, LEAF[1], 1, 0xffb0b8); } if (Math.random() < dt * .35) Sound.play('cricket', rnd(.4, 1)); party = Math.max(0, party - dt); coon.root.position.set(P.x, 0, P.z); coon.root.rotation.y = P.a; const w = Math.sin(time * 1.3);
  coon.update(dt, { speed: 0, run: 0, load: .3, stress: 0, panic: 0, mode: party > 0 ? 'dance' : 'play', lookX: Math.sin(time * .7), lookY: 0 }); coon.body.scale.set(1, 1, 1); if (!party) { coon.head.rotation.y = -.25 + Math.sin(time * .6) * .25; coon.body.rotation.z = w * .05; }
  basePoint(); if (showTop < S.show.length && time > (S.nextShow || 0)) { const l = S.show[showTop++]; S.nextShow = time + .16; l.mesh.visible = true; tower.update(dt, basePt, P.a, 0); tower.push(l); l.fx = P.x - 3; l.fy = 5; l.fz = P.z; }
  tower.update(dt, basePt, P.a, w * .07 + (party ? Math.sin(time * 9.4) * .05 : 0)); if (Math.random() < dt * 1.5) fx.sparkle(P.x + rnd(-1, 1), rnd(1, 3), P.z, 1);
  for (const b of babies) { const h = Math.max(0, Math.sin(time * (party ? 9 : 2.6) + b.userData.p)); b.position.y = Math.pow(h, 2) * (party ? .5 : .22); b.rotation.z = Math.sin(time * 1.7 + b.userData.p) * .07; const q = 1 + (h > .05 ? .04 : -.03); b.scale.y = b.scale.x * q; }
  if (can?.userData.c) { can.userData.c.rotation.y = Math.sin(time * .7) * .5; if (Math.random() < dt * 2.5) fx.sparkle(can.position.x + rnd(-.5, .5), rnd(.7, 1.7), can.position.z + .4, 1); }
  if (save.den.campfire && Math.random() < dt * 16) { const [x, z] = DEN.campfire.at; fx.add({ x: x + rnd(-.25, .25), y: .4, z: z + rnd(-.2, .2), vy: rnd(1, 2), s: rnd(.12, .3), d: rnd(.4, .9), c: pick([0xffb02f, 0xff7a3c, 0xffe25c]), a: .9, drag: .5 }); } if (save.den.hottub && Math.random() < dt * 5) { const [x, z] = DEN.hottub.at; fx.puff(x + rnd(-.7, .7), 1, z + rnd(-.6, .6), 1, .3, 0xe8f6ff); }
}
function menuView(dt) {
  wide = damp(wide, ui.sh === 'den' ? 1 : 0, 4, dt); const n = clamp(cam.aspect / 1.78, .75, 1.2), t = Math.sin(time * .25) * .18, k = wide * wide * (3 - 2 * wide), D = 6.9 / Math.min(n, 1); cam.position.set(lerp(P.x - 2.2 + t, .4, k), lerp(3.1, 6.2, k), lerp(P.z + D, 17 / Math.min(n, 1), k)); camAt.set(lerp(P.x - 2.05 * n + t * .4, .2 - (n - 1) * 3, k), lerp(1.75, 1.2, k), lerp(P.z, 2.4, k)); cam.lookAt(camAt); U.player.value.set(0, 0, 99); U.time.value = time; air(.33, .38, .95, 1.9, .6, .66, 1, 1.55); U.beam.value = .22; lights.update(P.x, P.z + .6, [], 0); Sound.mood(0, 0, false); draw(lerp(P.x, .5, k), lerp(P.z - 1, 2, k));
}
function view(dt) {
  if (S.mode === 'menu') return menuView(dt);
  // camera: looks a little ahead, backs off for tall piles, comes close for the endings
  const O = S.by, end = S.mode !== 'play', z = end ? .62 : 1 + clamp((tower.height - 1.5) * .07, 0, .3); zoom = damp(zoom, z, end ? 3 : 2, dt); const fx0 = O ? (P.x + O.x) / 2 : P.x, fz0 = O ? (P.z + O.z) / 2 : P.z, lead = S.dash > 0 ? .1 : .32;
  camPos.x = damp(camPos.x, fx0 + P.vx * lead, 4.5, dt); camPos.z = damp(camPos.z, fz0 + P.vz * lead, 4.5, dt); shake = Math.max(0, shake - dt * .9); const sk = set.shake ? shake * .5 : 0, sx = Math.sin(time * 71) * sk, sy = Math.cos(time * 83) * sk;
  const narrow = clamp(1.6 / cam.aspect, 1, 1.5), H = 12.7 * zoom * narrow, B = 10.7 * zoom * narrow, up = end ? .75 : .35 + tower.height * .18; cam.position.set(camPos.x + sx, H + up + sy, camPos.z + B); camAt.set(camPos.x + sx * .5, up, camPos.z - .35); cam.lookAt(camAt);
  U.player.value.set(P.x, 0, P.z); U.time.value = time;
  const dawn = clamp((S.t - S.c.sunrise + 25) / 25); flash = Math.max(0, flash - dt * 1.6); const fl = flash * (.6 + .4 * Math.sin(flash * 40)); air(lerp(.27, .85, dawn), lerp(.33, .5, dawn), lerp(.91, .7, dawn), (S.night === 'dark' ? .85 : S.night === 'storm' ? 1.5 : 1.75) + fl * 3.2, lerp(.48, 1, dawn), lerp(.56, .6, dawn), lerp(1, .5, dawn), S.night === 'dark' ? 1.1 : 1.55); U.beam.value = S.night === 'dark' ? .3 : S.night === 'storm' ? .1 + fl : .2; rain.material.uniforms.c.value.set(camPos.x, camPos.z);
  box.visible = S.box > 0; if (box.visible) { box.position.set(P.x, 0, P.z); box.rotation.set(0, P.a, P.spd > .4 ? Math.sin(time * 14) * .06 : 0); }
  lights.update(P.x, P.z, foes.cones(), tower.items.length ? .75 + Math.sin(time * 4) * .25 : .45);
  if (team) ringTo(); stashRing.scale.setScalar(1 + Math.sin(time * 3) * .05); stashRing.material.opacity = tower.items.length ? .9 : .45;
  // arrow + first-round hints
  let tgt = null; if (S.mode === 'play') { if (S.tut >= 0 && S.tut < 3) { const p = S.loot.find(l => l.type === 'pizza'); if (p) tgt = [p.x, p.y + .75, p.z]; if (S.near && S.tut < 2) S.tut = 2; } else if (tower.items.length && Math.hypot(P.x - STASH.x, P.z - STASH.z) < 9 && !(S.l.piece && !tower.items.some(i => i.def.piece))) tgt = [STASH.x, 1.1, STASH.z]; else if (S.l.piece) { const p = S.loot.find(l => l.def.piece); if (p && Math.hypot(P.x - p.x, P.z - p.z) < 10) tgt = [p.x, p.y + .9, p.z]; } }
  arrow.visible = !!tgt; if (tgt) { arrow.position.set(tgt[0], tgt[1] + Math.abs(Math.sin(time * 4)) * .28, tgt[2]); arrow.rotation.y = time * 2; }
  { const t = S.mode === 'play' && st.sk.nose ? S.loot.find(l => l.type === S.want) || S.loot.find(l => l.def.legendary) : null; nose.visible = !!t && Math.hypot(t.x - P.x, t.z - P.z) > 2; if (nose.visible) { nose.position.set(P.x, .15, P.z); nose.rotation.y = Math.atan2(t.x - P.x, t.z - P.z); nose.scale.setScalar(1 + Math.sin(time * 5) * .06); } }
  const play = S.mode === 'play', ds = foes.dogState, ms = foes.manState; if (play && (S.pt = (S.pt || 0) - dt) < 0) { S.pt = .15; S.prog = progress(S.l, report()); }
  hud.noise = damp(hud.noise, S.noise, 12, dt); Sound.mood(clamp(hud.noise / 100), foes.chaser?.state === 'chase' ? 1 : 0, play);
  let nr = play && S.near ? { l: S.near, val: S.near.val * (S.near.type === S.want ? K.want : 1), p: project(S.near.x, S.near.y + S.near.def.h + .35, S.near.z) } : null; if (play && !nr && nearSafe()) nr = { safe: S.safe.k, can: !!st.sk.safe, p: project(S.safe.x, 1.2, S.safe.z) };
  ui.frame({ S, st, noise: hud.noise, near: nr, home: play && tower.items.length ? project(STASH.x, .5, STASH.z) : null, dog: ds, owner: ms, touch: input.touch, left: clamp(1 - S.t / S.c.sunrise), stress: tower.stress, load: tower.load, thunder: S.thunder > 0, hid: S.hid > 0 || S.box > 0 && P.spd < .4, foes: play && st.sk.eyes ? [...foes.men, ...foes.dogs].map(m => ({ man: foes.men.includes(m), look: m.look, state: m.state, p: project(m.x, 1, m.z) })) : [] });
  if (team) ui.tags([...team.mates.values()].map(m => ({ id: m.id, name: m.name, seat: m.seat, p: project(m.P.x, 1.95 + m.tower.height + (m.up || 0), m.P.z) })));
  draw(camPos.x, camPos.z - 1);
}
let last = performance.now(), hold = false, paused = false;
function pause(on) { if (team) { if (S.mode === 'play' || !on) { input.grabQ = 0; ui.pause(on); } return; } if (on === paused || S.mode !== 'play' && on) return; paused = on; input.grabQ = 0; ui.pause(on); on ? Platform.gameplayStop() : S.mode === 'play' && Platform.gameplayStart(); Sound.duck(on); last = performance.now(); }
let fpsT = 0;
function loop(t) {
  requestAnimationFrame(loop); if (hold) { last = t; return; } const gap = t - last; if (gap < (set.eco ? 30 : 10.5)) return; // very fast screens do not need every picture: saves battery
  last = t; const raw = gap / 1000; gfx.tick(raw, set.eco ? 1 / 30 : 1 / 60); if (set.fps && (fpsT -= raw) < 0) { fpsT = .5; ui.speed(gfx); }
  const dt = clamp(raw, .0005, .1), n = Math.ceil(dt / (1 / 60) - .05) || 1; if (!paused) for (let i = 0; i < n; i++) step(dt / n); view(paused ? .0001 : dt);
}

/* ---------- start ---------- */
input.onFirst = () => Sound.unlock(); addEventListener('touchend', () => Sound.unlock()); addEventListener('click', () => Sound.unlock());
document.addEventListener('visibilitychange', () => { Sound.hidden(document.hidden); last = performance.now(); if (document.hidden && !team && S && S.mode === 'play' && S.t > 0) pause(true); });
const chat = new Chat({ can: () => !!team && team.phase === 'play' && !ui.paused && !ui.sh, send: t => team && team.say(t), open: () => { input.keys.clear(); document.body.classList.toggle('nochat', Platform.noChat); } });
const KEYS = { KeyQ: () => team ? team.fun && S.mode === 'play' && team.fun.press() : gadget('smoke'), KeyF: () => gadget('treat'), KeyP: () => pause(team ? !ui.paused : !paused), KeyE: () => { if (st.sk.dash) skill('dash'); else input.grabQ = .18; } }; for (const [id, s] of Object.entries(SKILLS)) if (s.key && !KEYS['Key' + s.key]) KEYS['Key' + s.key] = () => skill(id);
addEventListener('keydown', e => { if (!e.repeat && !e.ctrlKey && !e.metaKey && S && KEYS[e.code]) KEYS[e.code](); });
Platform.onMute(v => { Sound.mute(v || save.mute); ui.muted(v || save.mute); });
const pay = (cost, fn) => { if (save.coins < cost) { Sound.play('no', 1); return false; } save.coins -= cost; fn(); store(); Sound.play('buy', 1); return true; };
const leave = fn => { ui.hideResults(); if (S.story) { const k = S.story; S.story = null; save.story[k] = 1; store(); ui.story(STORY[k], pieces(save), () => fn(k)); } else fn(); }; // tell the next bit of the story first
// between two nights is the only place for an ad, and never before the player has had a few nights of fun; nothing can be pressed until it is over
/* ---------- playing with friends ---------- */
const ringTo = () => { stashRing.position.set(STASH.x, .04, STASH.z); lights.setStash(STASH.x, STASH.z); };
const WHY = { nobody: 'No party with that code. Check the letters!', offline: 'No connection. Check your internet and try again.', blocked: 'Could not reach your friend. Try another Wi-Fi or mobile data.', full: 'That party is full. 4 raccoons is the limit!', old: 'You two have different versions. Both reload the page!', gone: 'The party is over: the host left. You keep your coins!' };
const pg = { scene, P, coon, tower, fx, foes, get S() { return S; }, get time() { return time; }, sees, thing, trash, calm, basePoint, grab, drop, slurp, shove, value: () => value(), noise: (...a) => noise(...a), say: (t, d) => ui.say(t, d), shake: v => { shake = Math.max(shake, v); }, touch: () => input.touch, id: () => ++lootId,
  worth, item: i => ui.item(i), twist: (id, late) => ui.twist(id, late), snap: () => camPos.set(P.x, 0, P.z), refresh: () => ui.pile(value(), tower.items.length, tower.load, null, st),
  tint: c => coon.tint(c?.[1], c?.[2]), emptied() { for (const l of tower.items) { trash(l); save.seen[l.type] = (save.seen[l.type] || 0) + 1; } tower.reset(); ui.pile(0, 0, 0, null, st); },
  limp(dt) { coon.root.position.set(P.x, .55, P.z); coon.update(dt, { speed: 0, run: 0, load: 0, stress: 1, panic: 1, mode: 'caught' }); coon.root.position.y = .55; },
  begin(l, plan, then) { if (ui.inMenu) ui.shut(); else ui.sheet(null); if (paused) pause(false); ui.pause(false); ui.travel(l, () => { if (!team) return; if (!MAP || MAP.id !== l.place.id) place(l.place.id); newRound(l, plan); then(); last = performance.now(); }); },
  get deck() { return save.deck = save.deck || {}; }, store: () => store(),
  earn(v, quiet) { save.coins += v; if (!quiet) store(); }, // yours at once, whatever happens to the party
  over(win) { S.mode = 'rest'; S.endT = 0; if (tower.items.length) pg.emptied(); P.out = P.hid = P.slip = 0; arrow.visible = false; store(); ui.pause(false); Platform.gameplayStop(); if (win) { fx.confetti(P.x, 1.5, P.z); Platform.happy(); } } };
async function partyOpen(code) { // code = join that party, nothing = start one
  if (team) partyClose(true); if (S.mode !== 'menu') { if (paused) pause(false); ui.hideResults(); menu(); } if (!save.nick) { save.nick = randomName(); store(); }
  const t = team = new Party(pg, { name: save.nick, hat: save.hat, gold: !!save.sk.master }, { state: q => { if (team === q) { ui.party(q); document.body.classList.toggle('nochat', Platform.noChat); if (q.phase !== 'play') chat.clear(); if (q.net && q.phase !== 'busy') Platform.room(q.code, q.people < 4); } }, board: (L, tw) => ui.board(L, tw), chat: (n, c, t, me) => { chat.add(n, c, t); if (!me) Sound.play('tap', .8); }, left: why => { if (team === t) { partyClose(); ui.party(null, WHY[why] || WHY.offline); } } });
  ui.party(t); const n = await Platform.name(); if (team !== t) return; if (n) t.me.name = n; t.open(code);
}
function partyClose(quiet) { const t = team; if (!t) return; team = null; store(); if (t.net) t.close(); else t.tidy(); ringTo(); ui.item(null); ui.twist(null); chat.clear(); document.body.classList.remove('party'); Platform.room(null); ui.board(null); ui.tags([]); ui.pause(false); if (S.mode !== 'menu') menu(); else if (!quiet) ui.sheet(null); }
// the host's game keeps running while the host looks at another tab
try { new Worker(URL.createObjectURL(new Blob(['setInterval(()=>postMessage(0),33)']))).onmessage = () => { if (!document.hidden || !team || !S || S.mode === 'menu' || hold) return; const t = performance.now(), d = Math.min(.1, (t - last) / 1000); if (d < .015) return; last = t; for (let i = 0, n = Math.ceil(d * 60); i < n; i++) step(d / n); }; } catch { /* then it waits */ }

let waiting = false; async function between(fn) { if (waiting) return; waiting = true; if (save.rounds > 3) { ui.wait(true); await Platform.breakAd(); ui.wait(false); last = performance.now(); } waiting = false; fn(); }
ui.on = {
  set: (k, v) => settings(k, v), gfx: () => gfx, reset: () => { const keep = { set, mute: save.mute }; for (const k in save) delete save[k]; Object.assign(save, fresh(), keep); save.up = { ...NOUP }; store(); coon.goldTail(false); wear(''); clearLoot(); ui.shut(); if (paused) pause(false); place('cottage'); newRound(level(0)); },
  again: () => between(() => leave(() => begin(S.l.id))), next: () => between(() => { const n = S.next ?? S.l.id; leave(k => k === 'p4' ? menu() : begin(n)); }), play: id => { begin(id); Sound.play('win', .25); },
  party: code => partyOpen(cleanCode(code)), partyStart: () => team && team.start(), partyBot: id => team && (id ? team.dropBot(id) : team.addBot()), useItem: () => KEYS.KeyQ(), partyClose: () => partyClose(), partyLink: () => team ? Platform.link(team.code) : '', nick: () => { save.nick = randomName(); store(); return save.nick; },
  menu: () => { if (team) return partyClose(); if (paused) { pause(false); if (tower.items.length || foes.manState !== 'sleep') { save.stars = 0; store(); } } leave(menu); }, pause: v => { chat.close(); pause(v); }, gadget: id => gadget(id), skill: id => skill(id), retry: () => { pause(false); if (tower.items.length || foes.manState !== 'sleep') { save.stars = 0; store(); } begin(S.l.id); },
  gad: id => save.gad[id] < gadgetMax(id, save.up) ? pay(GADGETS[id].cost, () => save.gad[id]++) : (Sound.play('no', 1), false),
  hat: id => { if (id && !save.hats[id]) { if (!pay(HATS[id].cost, () => { save.hats[id] = 1; })) return false; } else Sound.play('tap', 1); save.hat = save.hat === id ? '' : id; wear(save.hat); store(); party = 1.6; return true; }, grab: () => { input.grabQ = .18; Sound.unlock(); },
  gift: (k, n) => { if (k === 'coins') save.coins = Math.min(9999999, save.coins + n); else save.extra = Math.min(200, (save.extra || 0) + n); store(); Sound.play('buy', 1); party = 1.6; },
  mute: () => { save.mute = !save.mute; const off = save.mute || Platform.muted; Sound.mute(off); store(); return off; }, buy: (id, cost) => pay(cost, () => save.up[id]++), den: id => { if (!pay(DEN[id].cost, () => { save.den[id] = 1; })) return false; dress(); const [x, z] = DEN[id].at; fx.confetti(x, 1, z); fx.puff(x, .4, z, 16, .4); party = 1.8; return true; },
  learn: id => { if (skillState(save, id, allStars(save) - spent(save)) !== 'can') { Sound.play('no', 1); return false; } save.sk[id] = 1; store(); Sound.play('learn', 1); party = 1.6; if (id === 'master') coon.goldTail(); return true; }, sound: (n, v, p) => Sound.play(n, v, p),
};
(async () => {
  try { await Promise.race([document.fonts.load("20px 'Lilita One'"), new Promise(r => setTimeout(r, 800))]); } catch { /* fine */ }
  const inv = cleanCode(Platform.invited()), friends = inv.length === 4 || Platform.instant(); if (save.rounds > 0 || friends) menu(); else { place('cottage'); newRound(level(0)); } renderer.compile(scene, cam); view(.016); Platform.loadingDone(); document.getElementById('load').classList.add('gone'); last = performance.now(); requestAnimationFrame(loop); Platform.progress(done()); if (friends) partyOpen(inv); Platform.onInvite(c => partyOpen(cleanCode(c)));
})();
if (__DEV__) window.__g = { get team() { return team; }, partyOpen, partyClose, drop, value, get S() { return S; }, get st() { return st; }, set st(v) { st = v; }, P, foes, tower, save, input, step, view, grab, noise, newRound, begin, place, level, coon, scene, cam, renderer, escape, menu, gadget, skill, wear, pause, ui, HATS, DEN, SKILLS, hatMesh, furnitureMesh, dress, set party(v) { party = v; }, caught, get slots() { return slots; }, get creaks() { return creaks; }, get MAP() { return MAP; }, findPath, collide, STASH, START, lootMesh, LOOT, K, stats, set hold(v) { hold = v; }, get time() { return time; }, sees, q: gfx, gfx, shadows, set, settings, U, THREE };
