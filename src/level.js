// Turns a floor plan into a place: 3D build, floor painting, collisions, line of sight and path finding.
// Places are built when you first go there. The variables below always describe the place you are in now.
import * as THREE from 'three';
import { Geo, LM, quality, toonHouse, toon, toonYard, makeToon, rnd, clamp } from './geo.js';
import { ambient } from './ambient.js';
import { F } from './furniture.js';
import { MAPS } from './maps.js';

export let ROOMS = [], solids = [], slots = [], beds = [], baskets = [], lamps = [], creaks = [], windows = [], MAP = null, FOOT = [0, 0, 0, 0];
export const STASH = { x: 9.3, z: 12.6, r: 1.35 }, START = { x: 7.4, z: 11.6 }, YARD = { x0: -16, x1: 16, z0: -12, z1: 15.6 };
export const roomAt = (x, z) => ROOMS.find(r => x > r.x0 && x < r.x1 && z > r.z0 && z < r.z1) || null;
const WALL_H = 2.0, T = 0.16, CELL = 0.5, WOOD2 = 0x95572f; let nav, NX, NZ;
const solid = (x, z, w, d, tall = false) => solids.push({ x0: x - w / 2, x1: x + w / 2, z0: z - d / 2, z1: z + d / 2, tall });

const built = {};
export function useMap(id, scene) { // go somewhere. Only the den and one house are kept in memory
  if (MAP && MAP.id === id) return MAP; if (MAP) scene.remove(MAP.group);
  let m = built[id]; if (!m) { for (const k of Object.keys(built)) if (k !== 'den' && id !== 'den') { built[k].dispose(); delete built[k]; } m = built[id] = build(id); } else ({ ROOMS, solids, slots, beds, baskets, lamps, creaks, windows, FOOT, nav, NX, NZ } = m.state);
  MAP = m; scene.add(m.group); return m;
}

function build(id) {
  const D = MAPS[id], group = new THREE.Group(); ROOMS = D.rooms; solids = []; lamps = []; creaks = D.creaks; beds = D.beds; windows = D.windows;
  baskets = D.baskets.map(([x, z, ry]) => ({ x, z, ry })); slots = D.slots.map(([x, z, y = 0]) => ({ x, z, y, floor: !y, room: roomAt(x, z)?.id })); FOOT = ROOMS.reduce((f, r) => [Math.min(f[0], r.x0), Math.max(f[1], r.x1), Math.min(f[2], r.z0), Math.max(f[3], r.z1)], [99, -99, 99, -99]);
  const g = new Geo(1), spots = g.spots = [], doors = [], trim = D.trim || 0x2b2352;
  /* walls */
  const wallPiece = (x, z, w, d, alongX) => {
    const a = alongX ? roomAt(x, z - .4) : roomAt(x - .4, z), b = alongX ? roomAt(x, z + .4) : roomAt(x + .4, z), i = Math.round((alongX ? x : z) * 2) & 1;
    const paint = key => (px, py, pz) => { const r = (alongX ? pz - z : px - x) < 0 ? a : b; return !r ? D.ext[i] : key ? r.base : r.wall[i]; };
    g.add(new THREE.BoxGeometry(w, WALL_H, d), 0, { p: [x, WALL_H / 2, z], paint: paint(0) });
    g.add(new THREE.BoxGeometry(w + (alongX ? 0 : .06), .2, d + (alongX ? .06 : 0)), 0, { p: [x, .1, z], paint: paint(1) });
    g.add(new THREE.BoxGeometry(w + (alongX ? 0 : .08), .1, d + (alongX ? .08 : 0)), a && b ? 0x2b2352 : trim, { p: [x, WALL_H + .05, z] });
  };
  const run = (a, b, fn) => { const n = Math.ceil((b - a) / .5), s = (b - a) / n; for (let i = 0; i < n; i++) fn(a + (i + .5) * s, s + .002); };
  for (const [z, a, b] of D.H) { run(a - T, b + T, (x, s) => wallPiece(x, z, s, T * 2, true)); solid((a + b) / 2, z, b - a + T * 2, T * 2, true); }
  for (const [x, a, b] of D.V) { run(a + T, b - T, (z, s) => wallPiece(x, z, T * 2, s, false)); solid(x, (a + b) / 2, T * 2, b - a + T * 2, true); }
  // doors are the gaps between walls on one line
  const gaps = (L, alongX) => { for (const p of L) { const q = L.filter(o => o[0] === p[0] && o[1] > p[2]).sort((u, v) => u[1] - v[1])[0]; if (!q || q[1] - p[2] > 4.6) continue; const c = (p[2] + q[1]) / 2, w = q[1] - p[2], a = alongX ? roomAt(c, p[0] - .4) : roomAt(p[0] - .4, c), b = alongX ? roomAt(c, p[0] + .4) : roomAt(p[0] + .4, c); if (a !== b) doors.push({ x: alongX ? c : p[0], z: alongX ? p[0] : c, w, alongX, out: !a || !b }); } };
  gaps(D.H, true); gaps(D.V, false);
  for (const d of doors) if (d.out && d.alongX) g.at(0, 0, 0).box(.18, 2.12, .42, 0xfff0d0, d.x - d.w / 2 - .02, 0, d.z, { rad: .04 }).box(.18, 2.12, .42, 0xfff0d0, d.x + d.w / 2 + .02, 0, d.z, { rad: .04 });
  /* furniture */
  for (const [type, x, z, ry, w, d, tall, o = {}] of D.place) {
    g.at(x, 0, z, ry); F[type](g, o); const side = Math.abs(Math.sin(ry)) > .5; solid(x, z, side ? d : w, side ? w : d, !!tall);
    if (o.lamp) lamps.push({ x: x + (o.lx || 0), z: z + (o.lz ?? .15), r: o.lamp * 2.5, c: o.lc || [1, .62, .27] });
  }
  for (const [x, z, ry] of D.windows) { ry ? g.at(x + T + .04, .1, z, ry) : g.at(x, .1, z + T + .04); F.window(g); }
  for (const [type, x, z, ry, c] of D.walls) { g.at(x, .15, z + T + .03, ry); F[type](g, c); }
  for (const b of D.beds) if (b.stool) { g.at(b.x, 0, b.z); g.cyl(.3, .34, .08, 0x3a3560, 0, 0, 0).cyl(.05, .05, .4, 0x8fa0d0, 0, .05, 0, { rs: 8 }).cyl(.36, .34, .1, 0xd8483c, 0, .4, 0); }
  for (const [x, z, r, c] of D.lamps) lamps.push({ x, z, r, c });
  g.at(0, 0, 0); g.scenery(toonHouse, group);
  const y = new Geo(1); y.spots = spots; YARDS[D.yard](y, D); y.at(0, 0, 0); y.scenery(toonYard, group);
  const ground = paintGround(D, doors); group.add(ground); buildNav(); const amb = ambient(D, spots, lamps, windows); group.add(amb);
  const state = { ROOMS, solids, slots, beds, baskets, lamps, creaks, windows, FOOT, nav, NX, NZ };
  return { id, def: D, group, amb, state, dispose() { group.traverse(o => o.geometry?.dispose()); ground.userData.tex.dispose(); ground.userData.mat.dispose(); this.light?.forEach(t => t.dispose()); } };
}
export function furnitureMesh(type, o = {}) { const g = new Geo(1); F[type](g, o); const m = new THREE.Mesh(g.geometry(), toonYard); m.layers.enable(2); return m; }
export function basketMesh() { const g = new Geo(2); F.basket(g); return g.mesh(); }

/* ---------- gardens ---------- */
const kit = y => {
  const K = {
    fence(c = 0xd8c7f0, d = 0xb9a5dc) { const f = (x, z, ry) => { y.at(x, 0, z, ry); for (let i = -1; i <= 1; i += .5) y.box(.36, .86, .1, c, i, 0, 0, { rad: 0 }).add(new THREE.CylinderGeometry(.18, .18, .1, 10, 1, false, Math.PI / 2, Math.PI), c, { p: [i, .86, 0], r: [-Math.PI / 2, 0, 0] }); y.box(2.5, .12, .08, d, 0, .28, -.07, { rad: 0 }).box(2.5, .12, .08, d, 0, .66, -.07, { rad: 0 }); }; for (let x = -15.7; x <= 16; x += 2.5) { f(x, 16.4, Math.PI); f(x, -12.8, 0); } for (let z = -11.6; z <= 15.6; z += 2.5) { f(-16.8, z, Math.PI / 2); f(16.8, z, -Math.PI / 2); } },
    hedge(c = 0x2f8f6a) { for (const [x, z, w, d] of [[0, 16.5, 34, .9], [0, -12.9, 34, .9], [-16.9, 2, .9, 29], [16.9, 2, .9, 29]]) { y.at(x, 0, z); y.box(w, 1, d, c, 0, 0, 0, { rad: .2 }); for (let i = 0; i < 22; i++) y.ball(.1, .1, .1, i % 2 ? 0xffb3d0 : 0x45b585, rnd(-w / 2, w / 2), rnd(.8, 1.02), rnd(-d / 2, d / 2), { ws: 6, hs: 5, sway: .2 }); } },
    rail() { for (const [x, z, w, d] of [[0, 16.5, 33, .14], [0, -12.9, 33, .14], [-16.9, 2, .14, 29], [16.9, 2, .14, 29]]) { y.at(x, 0, z); y.box(w, .3, d, 0xffc93c, 0, .5, 0, { rad: .05 }); const n = 12; for (let i = 0; i <= n; i++) y.cyl(.08, .08, .55, 0x8fa0d0, (i / n - .5) * (w > 1 ? w : 0), 0, (i / n - .5) * (d > 1 ? d : 0), { rs: 7 }); } },
    bush(x, z, s = 1, c = 0x2f8f6a) { y.at(x, 0, z); for (let i = 0; i < 5; i++) { const a = i * 1.26; y.ball(.55 * s, .5 * s, .55 * s, i % 2 ? c : 0x3aa578, Math.cos(a) * .42 * s, .42 * s, Math.sin(a) * .42 * s, { ws: 10, hs: 8, sway: .35 }); } y.ball(.6 * s, .6 * s, .6 * s, 0x45b585, 0, .72 * s, 0, { ws: 10, hs: 8, sway: .35 }); for (let i = 0; i < 5; i++) y.ball(.07, .07, .07, 0xffb3d0, rnd(-.5, .5) * s, rnd(.8, 1.1) * s, rnd(.1, .5) * s, { ws: 6, hs: 5, sway: .35 }); solid(x, z, 1.3 * s, 1.1 * s); },
    tree(x, z, s = 1) { y.at(x, 0, z); y.cyl(.2 * s, .3 * s, 1.4 * s, 0x6b4a5e, 0, 0, 0, { rs: 10 }); for (const [a, b, c, r] of [[0, 2, 0, 1.05], [.6, 1.7, .3, .75], [-.6, 1.8, .2, .8], [.1, 1.7, -.6, .75], [.1, 2.7, .1, .7]]) y.ball(r * s, r * .9 * s, r * s, b > 1.9 ? 0x45b585 : 0x2f8f6a, a * s, b * s, c * s, { ws: 12, hs: 9, sway: .35 }); solid(x, z, .7 * s, .7 * s); },
    pine(x, z, s = 1) { y.at(x, 0, z); y.cyl(.18 * s, .26 * s, .9 * s, 0x6b4a5e, 0, 0, 0, { rs: 9 }); for (let i = 0; i < 3; i++) y.add(new THREE.ConeGeometry((1.15 - i * .28) * s, 1.3 * s, 12), i % 2 ? 0x3aa578 : 0x2f8f6a, { p: [0, (1.2 + i * .8) * s, 0], sway: .35 }); solid(x, z, .7 * s, .7 * s); },
    topiary(x, z) { y.at(x, 0, z); y.cyl(.36, .3, .5, 0xf5efe4, 0, 0, 0).ball(.55, .55, .55, 0x2f8f6a, 0, .95, 0, { ws: 12, hs: 9, sway: .35 }).ball(.38, .38, .38, 0x3aa578, 0, 1.65, 0, { ws: 12, hs: 9, sway: .35 }).ball(.24, .24, .24, 0x45b585, 0, 2.12, 0, { ws: 10, hs: 8, sway: .35 }); solid(x, z, .9, .9); },
    lamp(x, z, c = [1, .78, .42]) { y.at(x, 0, z); y.cyl(.16, .2, .12, 0x3a3560, 0, 0, 0).cyl(.05, .05, 2.1, 0x3a3560, 0, .1, 0, { rs: 8 }).ball(.2, .2, .2, 0xffe9a0, 0, 2.3, 0, { glow: .95, ws: 12, hs: 9 }).cyl(.05, .24, .12, 0x3a3560, 0, 2.44, 0); solid(x, z, .35, .35); lamps.push({ x, z: z + .2, r: 3.4, c }); },
    grass(n, z0 = 9.8) { y.at(0, 0, 0); for (let i = 0; i < n; i++) { const x = rnd(-16, 16), z = rnd(z0, 16); if (Math.abs(x - STASH.x) < 2 && Math.abs(z - STASH.z) < 2 && z0 > 0 || z0 < 0 && Math.hypot((x - 4.2) / 4.4, (z - 5.2) / 3) < 1 || solids.some(s => x > s.x0 - .2 && x < s.x1 + .2 && z > s.z0 - .2 && z < s.z1 + .2)) continue; if (i % 3) y.add(new THREE.ConeGeometry(.05, .3, 4), 0x3aa578, { p: [x, .13, z], sway: 1 }).add(new THREE.ConeGeometry(.05, .24, 4), 0x45b585, { p: [x + .1, .1, z + .05], r: [0, 0, -.3], sway: 1 }); else y.cyl(.02, .02, .25, 0x3aa578, x, 0, z, { rs: 5, sway: 1 }).ball(.09, .06, .09, [0xffd35c, 0xff9fc0, 0xffffff][i % 9 / 3 | 0], x, .27, z, { ws: 7, hs: 5, sway: 1 }); } },
    stash() { // the getaway spot: trash cans
      const can = (x, z, c, lid) => { y.at(x, 0, z); y.cyl(.48, .4, 1.05, c, 0, 0, 0, { gloss: .25 }).torus(.46, .04, 0x6f7a9c, 0, .35, 0, { r: [Math.PI / 2, 0, 0] }).torus(.48, .04, 0x6f7a9c, 0, .75, 0, { r: [Math.PI / 2, 0, 0] }); if (lid) y.cyl(.2, .54, .14, 0x9aa6c8, 0, 1.05, 0, { gloss: .3 }).torus(.1, .03, 0x6f7a9c, 0, 1.2, 0); else y.cyl(.42, .42, .03, 0x2a2448, 0, 1.04, 0); solid(x, z, .95, .95); };
      can(STASH.x + 1.9, STASH.z - .7, 0x8793b8, 1); can(STASH.x + 2.1, STASH.z + .5, 0x7785ad, 0); y.at(STASH.x + .7, 0, STASH.z - 1.75); y.ball(.42, .36, .4, 0x3b3560, 0, .3, 0, { gloss: .5 }).cyl(.06, .12, .14, 0x3b3560, 0, .6, 0, { rs: 8 }).ball(.36, .3, .34, 0x4a4377, .65, .26, .15, { gloss: .5 }); solid(STASH.x + 1, STASH.z - 1.75, 1.3, .7);
    },
  }; return K;
};
const YARDS = {
  garden(y) {
    const k = kit(y); k.fence(); for (const a of [[-14.5, 11, 1.2], [-15.2, 2, 1], [-14.6, -7, 1.2], [14.8, -4, 1.2], [15, 4.5, 1], [-3, -11.2, 1.2], [8, -11.4, 1.1], [-10, -11.3, 1], [14.5, -11, 1.2], [3, -11.6, .9]]) k.tree(...a);
    for (const a of [[-8.6, 9.2, .9], [-1.8, 9.2, 1], [0, 9.1, .8], [1.9, 9.2, .95], [11, 9.1, .8], [-10.8, 9.2, .9], [-13.2, 6, .8], [13.2, 0, .9]]) k.bush(...a); k.stash(); k.grass(70);
    y.at(-3.4, 0, 14.8); y.cyl(.06, .06, .9, WOOD2, 0, 0, 0, { rs: 8 }).box(.45, .4, .7, 0xe85d4a, 0, .85, 0, { rad: .15 }).box(.05, .3, .1, 0xffd35c, .26, 1.05, .1);
  },
  parking(y) {
    const k = kit(y); k.rail(); k.stash(); for (const a of [[-13.5, 10.4], [4.6, 9.6], [14.6, 9]]) k.lamp(...a);
    for (const [x, z, c, r] of [[-9.6, 12.6, 0xff6a5c, .06], [-3.4, 12.8, 0x4fb8ff, -.04]]) { y.at(x, 0, z, r); y.box(3.4, .62, 1.7, c, 0, .28, 0, { rad: .26, gloss: .5 }).box(1.9, .6, 1.45, 0xbfe6ff, -.1, .82, 0, { rad: .24, gloss: .8 }).box(1.7, .1, 1.4, c, -.1, 1.36, 0, { rad: .05, gloss: .5 }).box(.1, .18, 1.2, 0xffffff, 1.7, .5, 0, { rad: .04 }); for (const s of [-1, 1]) y.ball(.07, .13, .15, 0xfff3c4, 1.7, .62, s * .55, { glow: .6, ws: 9, hs: 7 }); for (const a of [-1.05, 1.05]) for (const s of [-1, 1]) y.cyl(.33, .33, .22, 0x2a2440, a, .33, s * .78, { c: 1, r: [Math.PI / 2, 0, 0], rs: 16 }).cyl(.15, .15, .24, 0xcfdaf0, a, .33, s * .78, { c: 1, r: [Math.PI / 2, 0, 0], rs: 12 }); solid(x, z, 3.4, 1.7); }
    y.at(1.6, 0, 9.4); F.cart(y); solid(1.6, 9.4, 2.2, .8); for (const a of [[-15, -6, 1], [15, -6, 1], [-6, -11.5, 1], [5, -11.6, 1.1], [13, -11.5, 1]]) k.tree(...a); for (const a of [[-14.8, 4, .8], [14.7, 2, .8]]) k.bush(...a);
    y.at(-1.6, 0, 8.05); y.box(4.4, .9, .16, 0xff5c4a, 0, 2.1, .1, { rad: .07 }); for (let i = 0; i < 7; i++) y.box(.34, .46, .1, [0xffffff, 0xffe25c][i % 2], -1.5 + i * .5, 2.32, .2, { rad: .08, glow: .9 });
  },
  pool(y) {
    const k = kit(y); k.hedge(); k.stash(); y.at(-8, 0, 11.4); y.box(8.2, .16, 4.2, 0xfff1dc, 0, 0, 0, { rad: .07 }).box(7.4, .05, 3.4, 0x35b8e0, 0, .14, 0, { rad: .02, glow: .5, water: 1 }); for (let i = 0; i < 9; i++) y.box(rnd(.5, 1.3), .02, .05, 0xc6f7ff, rnd(-3, 3), .185, rnd(-1.4, 1.4), { rad: 0, glow: .8 }); solid(-8, 11.4, 7.8, 3.8);
    y.torus(.55, .2, 0xff8fc0, 1.6, .28, .4, { r: [Math.PI / 2, 0, 0] }).cap(.12, .5, 0xff8fc0, 1.6, .75, .95, { r: [.2, 0, 0] }).ball(.2, .17, .22, 0xff8fc0, 1.6, 1.12, 1.05, { ws: 12, hs: 9 }).ball(.07, .06, .14, 0x2a2440, 1.6, 1.08, 1.27, { ws: 8, hs: 6 });
    for (const x of [-11, -8.4]) { y.at(x, 0, 14.5, 0); y.box(.9, .12, 1.7, 0xffffff, 0, .3, 0, { rad: .05 }).box(.9, .12, .8, 0xffffff, 0, .55, -.95, { rad: .05, r: [.8, 0, 0] }).box(.8, .06, 1.6, 0xff9fc0, 0, .42, 0, { rad: .03 }); solid(x, 14.5, 1, 1.9); }
    for (const [x, z] of [[-14.8, 9.6], [-3.2, 9.4], [3.2, 9.4], [-14.9, 13.6], [14.9, 8.6]]) { y.at(x, 0, z); F.palm(y); solid(x, z, .8, .8); } for (const a of [[-15.2, -4], [15.2, -4], [15.2, 3]]) k.topiary(...a); for (const a of [[-8, -11.6, .8], [3, -11.7, .7], [10, -11.7, .8]]) k.bush(...a); k.grass(46, 9);
  },
  plaza(y) {
    const k = kit(y); k.rail(); k.stash(); for (const x of [-3.2, 3.2]) { y.at(x, 0, 9.5); y.box(1.2, .3, 1.2, 0xf5efe4, 0, 0, 0, { rad: .04 }).cyl(.34, .4, 2.6, 0xf5efe4, 0, .28, 0, { rs: 14 }).box(1.1, .22, 1.1, 0xf5efe4, 0, 2.8, 0, { rad: .04 }); solid(x, 9.5, 1.1, 1.1); }
    y.at(-9.4, 0, 12.4); y.cyl(2.2, 2.3, .5, 0xe6dcc8, 0, 0, 0, { rs: 34 }).cyl(1.95, 1.95, .06, 0x45bce6, 0, .45, 0, { rs: 34, glow: .4, water: 1 }).cyl(.3, .4, 1, 0xe6dcc8, 0, .4, 0).cyl(.9, .3, .25, 0xe6dcc8, 0, 1.3, 0, { rs: 24 }).cyl(.8, .8, .05, 0x8fe6ff, 0, 1.52, 0, { rs: 24, glow: .5 }).ball(.22, .4, .22, 0xdff8ff, 0, 1.8, 0, { glow: .6, ws: 10, hs: 8 }); solid(-9.4, 12.4, 4.2, 4.2);
    for (const a of [[-5.2, 9.8], [5.6, 9.6], [-14.6, 9.4]]) k.lamp(...a); y.at(2.2, 0, 14.6, Math.PI); F.bench(y); solid(2.2, 14.6, 2, .7); y.at(-2.6, 0, 14.6, Math.PI); F.bench(y); solid(-2.6, 14.6, 2, .7); for (const a of [[-15.4, 0], [15.4, 0], [-15.4, -6], [15.4, -6]]) k.topiary(...a);
  },
  castle(y) {
    const k = kit(y); k.hedge(0x2a7a68); k.stash(); for (const [x, z] of [[-15.2, -11.2], [15.2, -11.2]]) { y.at(x, 0, z); y.cyl(1.1, 1.2, 3.4, 0x9a8fd8, 0, 0, 0, { rs: 20 }).cyl(1.3, 1.1, .4, 0xb0a6ea, 0, 3.3, 0, { rs: 20 }).add(new THREE.ConeGeometry(1.5, 2.2, 20), 0xe8579a, { p: [0, 4.8, 0] }).cyl(.03, .03, .9, 0xffd35c, 0, 5.8, 0, { rs: 6 }).box(.6, .34, .04, 0xffd35c, .32, 6.3, 0, { rad: .02 }).box(.4, .7, .1, 0xffe9a0, 0, 2, 1.12, { rad: .05, glow: .95 }); solid(x, z, 2.2, 2.2); }
    for (const [x, z] of [[-3.4, 9.6], [3.4, 9.6]]) { y.at(x, 0, z); F.statue(y); solid(x, z, 1.3, 1.3); } for (const a of [[-6.4, 9.8], [6.4, 9.8], [-14.8, 9.6]]) k.lamp(...a); for (const a of [[-12.4, 10.2], [-9.4, 10.2], [-12.4, 14.4], [-9.4, 14.4], [-6.4, 14.4], [-15.3, 2], [15.3, 2], [-15.3, -5], [15.3, -5], [14.8, 9]]) k.topiary(...a); y.at(-9.6, 0, 12.3); y.box(5.4, .3, 1.3, 0x6b4636, 0, 0, 0, { rad: .06 }); for (let i = 0; i < 26; i++) y.ball(.17, .13, .17, [0xff6a8f, 0xffd35c, 0xffffff, 0xb184ea][i % 4], -2.4 + (i % 13) * .4, .42, i < 13 ? -.3 : .3, { ws: 8, hs: 6 }); solid(-9.6, 12.3, 5.4, 1.3); k.grass(30, 9.4);
  },
  forest(y) {
    const k = kit(y); y.at(3.2, 0, -1.2); F.stump(y); solid(3.2, -1.2, 4.2, 4); for (const a of [[-5.5, -4, 1.5], [-2, -7.5, 1.6], [2, -9.5, 1.8], [7.6, -7.6, 1.7], [11.4, -4.6, 1.5], [13, .6, 1.4], [-9.4, -1, 1.5], [10.4, -10, 1.8], [-6.6, -9.6, 1.8], [15, -7.4, 1.8], [-3.4, -1.8, 1.2]]) k.pine(...a); for (const a of [[9.4, -1.6, 1.1], [-.6, -3.4, .9], [7, -3.4, .8], [11.6, 3.4, .9]]) k.bush(...a); k.grass(120, -2);
  },
};

/* ---------- the floor is one big painted picture ---------- */
const GROUND = { garden: '#3a8f74', parking: '#5a5f86', pool: '#4aa27a', plaza: '#a79cb8', castle: '#3f8a6c', forest: '#2f7f66' };
function paintGround(D, doors) {
  const W = quality.value ? 2048 : 1440, S = W / LM.w, HH = Math.round(LM.h * S), c = document.createElement('canvas'); c.width = W; c.height = HH; const base = GROUND[D.yard], green = !/parking|plaza/.test(D.yard);
  const x = c.getContext('2d'); x.scale(S, S); x.translate(-LM.x0, -LM.z0);
  const R = (col, a, b, w, h) => { x.fillStyle = col; x.fillRect(a, b, w, h); };
  R(base, LM.x0, LM.z0, LM.w, LM.h);
  for (let i = 0; i < 1500; i++) { x.fillStyle = green ? (i % 2 ? 'rgba(80,175,130,.16)' : 'rgba(20,70,80,.13)') : (i % 2 ? 'rgba(255,255,255,.05)' : 'rgba(30,20,60,.06)'); x.beginPath(); x.ellipse(rnd(-18, 18), rnd(-14, 18), rnd(.1, .4), rnd(.05, .16), 0, 0, 7); x.fill(); }
  if (green) { // mown stripes, tufts of grass, daisies and clover: painted, so they cost nothing
    for (let a = -18, i = 0; a < 18; a += 1.6, i++) { x.fillStyle = i % 2 ? 'rgba(170,255,190,.055)' : 'rgba(8,40,60,.055)'; x.beginPath(); x.moveTo(a, -14); x.lineTo(a + 1.6, -14); x.lineTo(a + 3.4, 18); x.lineTo(a + 1.8, 18); x.fill(); }
    x.lineCap = 'round'; for (let i = 0; i < 1100; i++) { const a = rnd(-18, 18), b = rnd(-14, 18), k = rnd(.7, 1.3); x.lineWidth = .035; x.strokeStyle = i % 3 ? 'rgba(130,225,165,.42)' : 'rgba(12,62,68,.4)'; x.beginPath(); for (const q of [-.09, 0, .09]) { x.moveTo(a + q * .5, b); x.lineTo(a + q * k, b - (.2 - Math.abs(q)) * k); } x.stroke(); }
    for (let i = 0; i < 60; i++) { const ca = rnd(-17, 17), cb = rnd(-13, 17), c = ['#ffffff', '#ffd9ea', '#fff1a8', '#d9d4ff'][i % 4]; for (let k = 0; k < 5; k++) { const a = ca + rnd(-.8, .8), b = cb + rnd(-.6, .6); x.fillStyle = 'rgba(10,50,60,.3)'; x.beginPath(); x.arc(a + .03, b + .05, .085, 0, 7); x.fill(); x.fillStyle = c; for (let p = 0; p < 5; p++) { x.beginPath(); x.arc(a + Math.cos(p * 1.257) * .055, b + Math.sin(p * 1.257) * .055, .042, 0, 7); x.fill(); } x.fillStyle = '#ffb81f'; x.beginPath(); x.arc(a, b, .036, 0, 7); x.fill(); } }
  } else { for (let i = 0; i < 26; i++) { let a = rnd(-17, 17), b = rnd(9, 17); x.strokeStyle = 'rgba(25,20,60,.28)'; x.lineWidth = .03; x.beginPath(); x.moveTo(a, b); for (let k = 0; k < 4; k++) { a += rnd(-.4, .4); b += rnd(-.1, .4); x.lineTo(a, b); } x.stroke(); } for (let i = 0; i < 40; i++) { x.fillStyle = ['#d8a85a', '#c98a4a', '#7fb27a'][i % 3]; x.save(); x.translate(rnd(-17, 17), rnd(8.6, 17)); x.rotate(rnd(3)); x.beginPath(); x.ellipse(0, 0, .12, .055, 0, 0, 7); x.fill(); x.restore(); } }
  // paths from the doors
  const stone = (a, b, col = '#9aa3c4') => { x.fillStyle = 'rgba(15,40,60,.35)'; x.beginPath(); x.ellipse(a + .05, b + .09, .5, .36, 0, 0, 7); x.fill(); x.fillStyle = col; x.beginPath(); x.ellipse(a, b, .48, .34, 0, 0, 7); x.fill(); x.fillStyle = 'rgba(255,255,255,.18)'; x.beginPath(); x.ellipse(a - .06, b - .06, .34, .2, 0, 0, 7); x.fill(); };
  if (D.yard === 'garden') { for (let i = 0; i < 7; i++) stone(-5.2 + Math.sin(i) * .25, 9.1 + i * 1.1); for (let i = 0; i < 4; i++) stone(6.7 + i * .55, 9 + i * .9); }
  if (D.yard === 'pool') { for (let i = 0; i < 7; i++) stone(Math.sin(i) * .2, 8.6 + i * 1.1, '#f0dcd0'); for (let i = 0; i < 4; i++) stone(10.7 - i * .3, 8.5 + i, '#f0dcd0'); }
  if (D.yard === 'castle') { x.fillStyle = '#d9c59a'; x.fillRect(-1.6, 8, 3.2, 10); x.fillRect(-1.6, 11.2, 13, 2.6); x.fillRect(10, 8, 2.4, 5); for (let i = 0; i < 260; i++) { x.fillStyle = i % 2 ? 'rgba(255,255,255,.25)' : 'rgba(120,80,60,.2)'; const a = rnd(-1.6, 11.4), b = rnd(8, 18); if (a > 1.6 && (b < 11.2 || b > 13.8)) continue; x.beginPath(); x.arc(a, b, .05, 0, 7); x.fill(); } }
  if (D.yard === 'plaza') for (let a = -18; a < 18; a += 1.5) for (let b = -14; b < 18; b += 1.5) { const o = Math.round((a + b) / 1.5) & 1; R(o ? '#b3a8c4' : '#a094b2', a, b, 1.5, 1.5); R('rgba(60,40,90,.18)', a, b + 1.47, 1.5, .03); R('rgba(60,40,90,.18)', a + 1.47, b, .03, 1.5); }
  if (D.yard === 'parking') { for (let i = 0; i < 6; i++) R('#e9ecf7', -12.8 + i * 3.1 - .05, 11, .1, 3.4); R('#e9ecf7', -12.8, 14.4, 15.5, .1); for (let i = 0; i < 6; i++) R(i % 2 ? '#5a5f86' : '#ffd35c', -3.4 + i * .62, 9, .62, 1.6); R('#7a80a8', -16.6, 8.2, 33, .5); }
  if (D.yard === 'forest') for (let i = 0; i < 90; i++) { x.fillStyle = ['#c98a4a', '#d8a85a', '#b5673c'][i % 3]; x.save(); x.translate(rnd(-10, 14), rnd(-6, 12)); x.rotate(rnd(3)); x.beginPath(); x.ellipse(0, 0, .13, .06, 0, 0, 7); x.fill(); x.restore(); }
  const FL = {
    planks(r, [, cols, w]) { for (let z = r.z0; z < r.z1; z += w) for (let a = r.x0 - rnd(3); a < r.x1;) {
      const l = rnd(2, 3.8); R(cols[Math.floor(rnd(cols.length))], a, z, l, w);
      x.strokeStyle = 'rgba(70,30,20,.13)'; x.lineWidth = .025; for (let k = 0; k < 3; k++) { const yy = z + rnd(.08, w - .08); x.beginPath(); x.moveTo(a + rnd(.3), yy); x.bezierCurveTo(a + l * .3, yy + rnd(-.06, .06), a + l * .6, yy + rnd(-.06, .06), a + l - rnd(.3), yy); x.stroke(); }
      R('rgba(255,240,210,.12)', a, z, l, .035); R('rgba(50,20,20,.4)', a, z + w - .03, l, .03); R('rgba(50,20,20,.4)', a + l - .03, z, .03, w); a += l;
    } },
    tiles(r, [, A, B, s]) { for (let a = r.x0, i = 0; a < r.x1 - .01; a += s, i++) for (let b = r.z0, j = 0; b < r.z1 - .01; b += s, j++) { const w = Math.min(s, r.x1 - a), h = Math.min(s, r.z1 - b); R((i + j) % 2 ? A : B, a, b, w, h); R('rgba(255,255,255,.14)', a + .04, b + .04, w - .08, .04); R('rgba(40,40,90,.16)', a, b + h - .025, w, .025); R('rgba(40,40,90,.16)', a + w - .025, b, .025, h); } },
    marble(r, f) { FL.tiles(r, f); x.lineWidth = .02; for (let i = 0; i < 34; i++) { x.strokeStyle = i % 2 ? 'rgba(255,255,255,.5)' : 'rgba(120,90,110,.16)'; let a = rnd(r.x0, r.x1), b = rnd(r.z0, r.z1); x.beginPath(); x.moveTo(a, b); for (let k = 0; k < 4; k++) { a += rnd(-.5, .7); b += rnd(.1, .5); x.lineTo(a, b); } x.stroke(); } },
    carpet(r, [, A, B]) { R(A, r.x0, r.z0, r.x1 - r.x0, r.z1 - r.z0); x.fillStyle = B; for (let a = r.x0, i = 0; a < r.x1; a += .6, i++) for (let b = r.z0 + (i % 2) * .3; b < r.z1; b += .6) { x.beginPath(); x.arc(a + .3, b + .3, .13, 0, 7); x.fill(); } },
    stars(r, [, A, B]) { FL.tiles(r, [0, A, B, 1.1]); for (let i = 0; i < 90; i++) { x.fillStyle = ['#ffffff', '#ffe25c', '#7fe8ff'][i % 3]; x.beginPath(); x.arc(rnd(r.x0, r.x1), rnd(r.z0, r.z1), rnd(.02, .06), 0, 7); x.fill(); } },
  };
  for (const r of ROOMS) { x.save(); x.beginPath(); x.rect(r.x0, r.z0, r.x1 - r.x0, r.z1 - r.z0); x.clip(); FL[r.floor[0]](r, r.floor); x.restore(); }
  for (const d of doors) d.alongX ? R('#8d5a3a', d.x - d.w / 2, d.z - .2, d.w, .4) : R('#8d5a3a', d.x - .2, d.z - d.w / 2, .4, d.w);
  x.shadowColor = 'rgba(40,15,30,.5)'; x.shadowBlur = 10;
  for (const [t, cx, cz, w, h, cols] of D.rugs) cols.forEach((q, i) => { x.fillStyle = q; x.beginPath(); if (t === 'rug') { const k = i * .22; x.roundRect(cx - w / 2 + k, cz - h / 2 + k, w - 2 * k, h - 2 * k, .25); } else x.ellipse(cx, cz, w - i * .24, h - i * .24, 0, 0, 7); x.fill(); });
  x.shadowBlur = 0;
  // creaky boards: visibly crooked and cracked, so you can learn to avoid them
  for (const [a, b] of creaks) { x.save(); x.translate(a, b); x.rotate(.09); R('rgba(40,15,20,.55)', -.68, -.42, 1.36, .84); for (let i = 0; i < 3; i++) { x.save(); x.rotate((i - 1) * .05); R(['#a3683f', '#b5774a', '#98603a'][i], -.64, -.38 + i * .26, 1.28, .22); R('rgba(255,235,200,.25)', -.64, -.38 + i * .26, 1.28, .03); x.fillStyle = '#4a2a22'; for (const e of [-.54, .54]) { x.beginPath(); x.arc(e, -.27 + i * .26, .035, 0, 7); x.fill(); } x.restore(); } x.strokeStyle = '#4a2a22'; x.lineWidth = .035; x.beginPath(); x.moveTo(-.2, -.38); x.lineTo(-.05, -.18); x.lineTo(-.18, .02); x.lineTo(.02, .2); x.stroke(); x.restore(); }
  // soft contact shadows
  x.fillStyle = 'rgba(30,12,50,.55)'; x.shadowColor = 'rgba(30,12,50,.75)'; x.shadowBlur = .32 * S;
  for (const s of solids) { x.globalAlpha = .55; x.fillRect(s.x0 + .04, s.z0 + .04, s.x1 - s.x0 - .08, s.z1 - s.z0 - .08); }
  x.globalAlpha = 1; x.shadowBlur = 0;
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  const geo = new THREE.PlaneGeometry(LM.w, LM.h).rotateX(-Math.PI / 2).translate(LM.x0 + LM.w / 2, 0, LM.z0 + LM.h / 2);
  const mat = makeToon({ GROUND: 1 }, t), m = new THREE.Mesh(geo, mat);
  const f = new Geo(1); f.add(new THREE.PlaneGeometry(120, 120).rotateX(-Math.PI / 2), base, { p: [0, -.05, 0] }); const far = new THREE.Mesh(f.geometry(), toon);
  m.renderOrder = 1; far.renderOrder = 2; const grp = new THREE.Group(); grp.add(m, far); grp.userData = { tex: t, mat }; return grp;
}

/* ---------- collisions ---------- */
const hit = { x: 0, z: 0, nx: 0, nz: 0, any: false };
export function collide(x, z, r) { // pushes a circle out of everything solid
  hit.any = false; hit.nx = hit.nz = 0;
  for (let pass = 0; pass < 2; pass++) for (const s of solids) {
    const cx = clamp(x, s.x0, s.x1), cz = clamp(z, s.z0, s.z1); let dx = x - cx, dz = z - cz; const d2 = dx * dx + dz * dz;
    if (d2 >= r * r) continue;
    if (d2 > 1e-8) { const d = Math.sqrt(d2); dx /= d; dz /= d; x = cx + dx * r; z = cz + dz * r; }
    else { const l = x - s.x0, R = s.x1 - x, t = z - s.z0, b = s.z1 - z, m = Math.min(l, R, t, b); dx = dz = 0; if (m === l) { x = s.x0 - r; dx = -1; } else if (m === R) { x = s.x1 + r; dx = 1; } else if (m === t) { z = s.z0 - r; dz = -1; } else { z = s.z1 + r; dz = 1; } }
    hit.any = true; hit.nx = dx; hit.nz = dz;
  }
  x = clamp(x, YARD.x0, YARD.x1); z = clamp(z, YARD.z0, YARD.z1);
  hit.x = x; hit.z = z; return hit;
}
export function ray(x, z, dx, dz, max, tallOnly = true) { // distance to the first thing that blocks sight
  let best = max;
  for (const s of solids) {
    if (tallOnly && !s.tall) continue;
    const ix = 1 / (dx || 1e-9), iz = 1 / (dz || 1e-9);
    const a = (s.x0 - x) * ix, b = (s.x1 - x) * ix, c = (s.z0 - z) * iz, d = (s.z1 - z) * iz;
    const t0 = Math.max(Math.min(a, b), Math.min(c, d)), t1 = Math.min(Math.max(a, b), Math.max(c, d));
    if (t1 >= Math.max(t0, 0) && t0 < best && t1 > 0) best = Math.max(t0, 0);
  }
  return best;
}
export function sees(ax, az, bx, bz, tallOnly = true) { const dx = bx - ax, dz = bz - az, d = Math.hypot(dx, dz) || 1e-6; return ray(ax, az, dx / d, dz / d, d, tallOnly) >= d - 1e-3; }

/* ---------- path finding (A* on a small grid, then straightened) ---------- */
function buildNav() {
  NX = Math.round((YARD.x1 - YARD.x0) / CELL); NZ = Math.round((YARD.z1 - YARD.z0) / CELL); nav = new Uint8Array(NX * NZ);
  for (let j = 0; j < NZ; j++) for (let i = 0; i < NX; i++) { const x = YARD.x0 + (i + .5) * CELL, z = YARD.z0 + (j + .5) * CELL; for (const s of solids) { const dx = x - clamp(x, s.x0, s.x1), dz = z - clamp(z, s.z0, s.z1); if (dx * dx + dz * dz < .46 * .46) { nav[j * NX + i] = 1; break; } } }
}
const cellOf = (x, z) => {
  let i = clamp(Math.floor((x - YARD.x0) / CELL), 0, NX - 1), j = clamp(Math.floor((z - YARD.z0) / CELL), 0, NZ - 1);
  if (!nav[j * NX + i]) return j * NX + i;
  let best = -1, bd = 1e9; for (let b = -5; b <= 5; b++) for (let a = -5; a <= 5; a++) { const I = i + a, J = j + b; if (I < 0 || J < 0 || I >= NX || J >= NZ || nav[J * NX + I]) continue; const cx = YARD.x0 + (I + .5) * CELL - x, cz = YARD.z0 + (J + .5) * CELL - z, d = cx * cx + cz * cz; if (d < bd) { bd = d; best = J * NX + I; } }
  return best;
};
const wide = (ax, az, bx, bz) => { const dx = bx - ax, dz = bz - az, d = Math.hypot(dx, dz) || 1, n = Math.ceil(d / .25); for (let k = 0; k <= n; k++) { const x = ax + dx * k / n, z = az + dz * k / n; const i = Math.floor((x - YARD.x0) / CELL), j = Math.floor((z - YARD.z0) / CELL); if (nav[j * NX + i]) return false; } return true; };
export function findPath(ax, az, bx, bz) {
  const s = cellOf(ax, az), e = cellOf(bx, bz); if (s < 0 || e < 0) return [];
  const n = NX * NZ, gs = new Float32Array(n).fill(1e9), from = new Int32Array(n).fill(-1), open = [s], fs = new Float32Array(n).fill(1e9), done = new Uint8Array(n);
  const ex = e % NX, ez = (e / NX) | 0, h = c => Math.hypot(c % NX - ex, ((c / NX) | 0) - ez); gs[s] = 0; fs[s] = h(s);
  while (open.length) {
    let bi = 0; for (let i = 1; i < open.length; i++) if (fs[open[i]] < fs[open[bi]]) bi = i;
    const c = open[bi]; open[bi] = open[open.length - 1]; open.pop(); if (c === e) break; if (done[c]) continue; done[c] = 1;
    const ci = c % NX, cj = (c / NX) | 0;
    for (let b = -1; b <= 1; b++) for (let a = -1; a <= 1; a++) { if (!a && !b) continue; const I = ci + a, J = cj + b; if (I < 0 || J < 0 || I >= NX || J >= NZ) continue; const k = J * NX + I; if (nav[k] || done[k] || (a && b && (nav[cj * NX + I] || nav[J * NX + ci]))) continue; const q = gs[c] + (a && b ? 1.414 : 1); if (q < gs[k]) { gs[k] = q; fs[k] = q + h(k); from[k] = c; open.push(k); } }
  }
  if (from[e] < 0 && e !== s) return [];
  const pts = []; for (let c = e; c >= 0; c = from[c]) pts.push([YARD.x0 + (c % NX + .5) * CELL, YARD.z0 + (((c / NX) | 0) + .5) * CELL]);
  pts.reverse(); const out = []; let i = 0; while (i < pts.length - 1) { let j = pts.length - 1; while (j > i + 1 && !wide(...pts[i], ...pts[j])) j--; out.push(pts[j]); i = j; }
  return out;
}
