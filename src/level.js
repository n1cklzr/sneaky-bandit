// The house: layout data, 3D build, floor painting, collisions, line of sight and path finding.
import * as THREE from 'three';
import { Geo, LM, toonHouse, makeToon, rnd, clamp } from './geo.js';

export const ROOMS = [
  { id: 'bedroom', x0: -12, x1: -3.5, z0: -8, z1: -1, wall: [0x7a6fc4, 0x6f64b8], base: 0xe8e2ff },
  { id: 'bath', x0: -3.5, x1: 3.5, z0: -8, z1: -1, wall: [0x4fb3bf, 0x47a7b4], base: 0xf2fbff },
  { id: 'study', x0: 3.5, x1: 12, z0: -8, z1: -1, wall: [0x3f8f6b, 0x378462], base: 0x8a5a3c },
  { id: 'living', x0: -12, x1: 1.5, z0: -1, z1: 8, wall: [0xd9705a, 0xce6551], base: 0xffe9d2 },
  { id: 'kitchen', x0: 1.5, x1: 12, z0: -1, z1: 8, wall: [0xf0b84e, 0xe6ac42], base: 0xfff6df },
];
export const roomAt = (x, z) => ROOMS.find(r => x > r.x0 && x < r.x1 && z > r.z0 && z < r.z1) || null;
export const STASH = { x: 9.3, z: 12.6, r: 1.35 };
export const START = { x: 7.4, z: 11.6 };
export const YARD = { x0: -16, x1: 16, z0: -12, z1: 15.6 };

const H = [ // walls running along x: z, from, to
  [-8, -12, 12], [8, -12, -6.4], [8, -4, 5.4], [8, 7.8, 12],
  [-1, -12, -9.3], [-1, -7, -1.3], [-1, 1, 6.4], [-1, 8.7, 12],
];
const V = [ // walls running along z: x, from, to
  [-12, -8, 8], [12, -8, 8], [-3.5, -8, -5.1], [-3.5, -2.8, -1], [3.5, -8, -5.1], [3.5, -2.8, -1], [1.5, -1, 1.5], [1.5, 5.1, 8],
];
const WALL_H = 2.0, T = 0.16;

export const solids = [];   // {x0,x1,z0,z1,tall}
export const slots = [];    // places loot can be: {x,z,y,room,floor}
export const beds = [];     // places the owner can sleep
export const baskets = [];  // places the dog can sleep
export const lamps = [];
export const creaks = [];   // creaky boards
let nav, NX, NZ; const CELL = 0.5;

const solid = (x, z, w, d, tall = false) => solids.push({ x0: x - w / 2, x1: x + w / 2, z0: z - d / 2, z1: z + d / 2, tall });
const slot = (x, z, y = 0, floor = false) => slots.push({ x, z, y, floor, room: roomAt(x, z)?.id });

const WOOD = 0xb87444, WOOD2 = 0x95572f, DARK = 0x5d3524, WHITE = 0xf7f3ea, CREAM = 0xffe8c4;

/* ---------- furniture. Each one faces +z before rotation ---------- */
const F = {
  bed(g) {
    g.box(3, .35, 4, WOOD2, 0, .1, 0).box(3.1, 1.3, .22, WOOD, 0, 0, -1.98, { rad: .1 }).box(3.05, .7, .2, WOOD, 0, 0, 1.98, { rad: .09 });
    g.box(2.8, .35, 3.75, WHITE, 0, .4, 0, { rad: .14 });
    g.box(1.15, .26, .75, 0xffffff, -.68, .7, -1.4, { rad: .12 }).box(1.15, .26, .75, 0xffffff, .68, .7, -1.4, { rad: .12 });
    g.box(2.95, .3, 2.5, 0x4f6fe0, 0, .55, .62, { rad: .14 }).box(2.97, .32, .5, 0xffd35c, 0, .56, -.5, { rad: .14 });
    for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) g.ball(.13, .04, .13, 0x9fb4ff, -1 + i, .86, .1 + j * .7, { ws: 8, hs: 5 });
  },
  nightstand(g) {
    g.box(.95, .7, .85, WOOD, 0, 0, 0).box(.75, .22, .06, WOOD2, 0, .38, .42).ball(.05, .05, .05, 0xffd35c, 0, .49, .47, { ws: 8, hs: 6 });
    F.tablelamp(g, 0, .7, 0);
  },
  tablelamp(g, x, y, z, c = 0xffcf7a) {
    g.cyl(.14, .19, .08, 0x5a4a8a, x, y, z).cyl(.04, .04, .3, 0x5a4a8a, x, y + .05, z, { rs: 8 }).cyl(.19, .32, .36, c, x, y + .3, z, { glow: .95 });
  },
  wardrobe(g) {
    g.box(2.6, 2.05, .95, WOOD, 0, .05, 0).box(1.18, 1.7, .08, 0xcb8750, -.62, .25, .46).box(1.18, 1.7, .08, 0xcb8750, .62, .25, .46);
    g.ball(.07, .07, .07, 0xffd35c, -.12, 1.05, .54, { ws: 8, hs: 6 }).ball(.07, .07, .07, 0xffd35c, .12, 1.05, .54, { ws: 8, hs: 6 }).box(2.75, .16, 1.05, WOOD2, 0, 2.05, 0);
  },
  sofa(g) {
    const c = 0x2f9e8f, d = 0x268578;
    g.box(3.6, .42, 1.4, d, 0, .1, 0, { rad: .1 }).box(3.6, 1.05, .42, c, 0, .12, -.55, { rad: .18 });
    g.box(.42, .8, 1.45, c, -1.68, .1, 0, { rad: .18 }).box(.42, .8, 1.45, c, 1.68, .1, 0, { rad: .18 });
    g.box(1.42, .28, 1, 0x3bb3a2, -.73, .45, .14, { rad: .12 }).box(1.42, .28, 1, 0x3bb3a2, .73, .45, .14, { rad: .12 });
    g.box(.55, .5, .2, 0xffc94a, -1.15, .7, -.2, { rad: .09, r: [-.3, .3, .2] }).box(.55, .5, .2, 0xff7d6b, 1.15, .7, -.2, { rad: .09, r: [-.3, -.3, -.1] });
  },
  coffee(g) {
    g.box(2.1, .14, 1.15, WOOD, 0, .42, 0, { rad: .07 });
    for (const x of [-.85, .85]) for (const z of [-.4, .4]) g.cyl(.07, .05, .42, WOOD2, x, 0, z, { rs: 8 });
    g.box(.5, .05, .35, 0xff7d6b, .7, .56, .2, { rad: .02, r: [0, .4, 0] }).box(.45, .05, .32, 0x6fa8ff, .68, .61, .18, { rad: .02, r: [0, .1, 0] });
  },
  tvstand(g) {
    g.box(2.7, .5, .85, WOOD2, 0, .08, 0).box(1.2, .32, .06, WOOD, -.66, .17, .42).box(1.2, .32, .06, WOOD, .66, .17, .42);
  },
  armchair(g) {
    const c = 0xc8453f, d = 0xa83632;
    g.box(1.7, .42, 1.5, d, 0, .1, 0, { rad: .1 }).box(1.7, 1.35, .42, c, 0, .12, -.6, { rad: .18 }).box(.4, .82, 1.5, c, -.74, .1, 0, { rad: .17 }).box(.4, .82, 1.5, c, .74, .1, 0, { rad: .17 });
    g.box(1.12, .26, 1.05, 0xdc5a50, 0, .46, .15, { rad: .12 });
  },
  floorlamp(g) {
    g.cyl(.28, .32, .08, 0x4a3f6b, 0, 0, 0).cyl(.04, .04, 1.55, 0x4a3f6b, 0, .05, 0, { rs: 8 }).cyl(.24, .42, .46, 0xffd68a, 0, 1.45, 0, { glow: .95 });
  },
  shelf(g) {
    g.box(2.5, 2.05, .2, WOOD2, 0, 0, -.25).box(.12, 2.1, .7, WOOD, -1.2, 0, 0).box(.12, 2.1, .7, WOOD, 1.2, 0, 0);
    const cs = [0xff7d6b, 0x6fa8ff, 0xffc94a, 0x57c98b, 0xb184ea, 0xf2e6d0, 0xff9f4a];
    for (let s = 0; s < 4; s++) {
      g.box(2.4, .09, .68, WOOD, 0, .02 + s * .52, 0, { rad: .02 });
      if (s < 3) for (let x = -1.05; x < 1.02;) { const w = rnd(.11, .19), h = rnd(.28, .4); if (Math.random() < .88) g.box(w - .015, h, .42, cs[Math.floor(rnd(7))], x + w / 2, .11 + s * .52, .06, { rad: 0 }); x += w; }
    }
    g.box(2.55, .1, .72, WOOD, 0, 2.05, 0);
  },
  dining(g) {
    g.cyl(1.3, 1.3, .14, WOOD, 0, .62, 0, { rs: 32 }).cyl(1.33, 1.33, .05, 0xff8f7a, 0, .74, 0, { rs: 32 }).cyl(.95, .95, .06, 0xffffff, 0, .74, 0, { rs: 32 }).cyl(.16, .2, .62, WOOD2, 0, 0, 0).cyl(.55, .65, .1, WOOD2, 0, 0, 0);
  },
  chair(g) {
    g.box(.7, .1, .7, 0x6fa8ff, 0, .42, 0, { rad: .05 }).box(.7, .75, .1, WOOD, 0, .45, -.32, { rad: .05 });
    for (const x of [-.27, .27]) for (const z of [-.27, .27]) g.cyl(.045, .04, .42, WOOD2, x, 0, z, { rs: 7 });
  },
  counter(g, w) {
    g.box(w, .82, .95, 0x4f86c6, 0, .06, 0, { rad: .04 }).box(w + .06, .1, 1.04, WHITE, 0, .88, .02, { rad: .04 });
    const n = Math.round(w / .95); for (let i = 0; i < n; i++) { const x = (i + .5) * w / n - w / 2; g.box(w / n - .1, .62, .05, 0x679bd8, x, .18, .47, { rad: .02 }).box(.28, .05, .05, 0xffe08a, x, .68, .51, { rad: .02 }); }
  },
  sinkTop(g) { g.box(.9, .06, .6, 0x9fb0c4, 0, .96, 0, { rad: .02, gloss: .6 }).box(.72, .04, .44, 0x5c6b80, 0, 1, 0, { rad: .01 }).cyl(.035, .035, .34, 0xcfd9e6, 0, .95, -.3, { rs: 8, gloss: 1 }).cap(.035, .2, 0xcfd9e6, 0, 1.3, -.2, { r: [Math.PI / 2, 0, 0], gloss: 1 }); },
  stove(g) {
    g.box(1.1, .95, .98, 0xe9edf5, 0, .04, 0, { rad: .05, gloss: .25 }).box(.8, .42, .05, 0x2c2a44, 0, .22, .5, { rad: .03, gloss: .5 }).box(.8, .05, .07, 0x9aa6ba, 0, .7, .53, { rad: .02 });
    for (const x of [-.26, .26]) for (const z of [-.22, .22]) g.cyl(.17, .17, .03, 0x2c2a44, x, .98, z).torus(.1, .018, 0xff6a3d, x, 1.02, z, { r: [Math.PI / 2, 0, 0], glow: .5 });
    g.cyl(.2, .2, .22, 0xe85d4a, -.26, 1.0, -.22, { gloss: .4 }).cyl(.21, .21, .04, 0xc74b3a, -.26, 1.22, -.22).ball(.05, .05, .05, 0x2c2a44, -.26, 1.29, -.22, { ws: 8, hs: 6 });
  },
  fridge(g) {
    g.box(1.25, 2.05, 1.05, 0xff8f7a, 0, .04, 0, { rad: .14, gloss: .25 }).box(1.2, .04, .04, 0xc7604e, 0, 1.3, .52).box(.07, .5, .08, 0xf4f4ff, -.45, 1.45, .56, { gloss: .6 }).box(.07, .6, .08, 0xf4f4ff, -.45, .6, .56, { gloss: .6 });
    g.box(.24, .3, .02, 0xffffff, .2, .95, .54, { r: [0, 0, .12], rad: 0 }).box(.18, .18, .02, 0xffe25c, .3, 1.55, .54, { r: [0, 0, -.1], rad: 0 }).ball(.04, .04, .02, 0x4f6fe0, .2, 1.22, .56, { ws: 8, hs: 6 });
  },
  tub(g) {
    g.box(3, .78, 1.55, 0xffffff, 0, .08, 0, { rad: .28, gloss: .3 }).box(2.6, .05, 1.16, 0x7fd8ef, 0, .84, 0, { rad: .02, gloss: .5 });
    for (let i = 0; i < 12; i++) g.ball(rnd(.12, .24), .14, rnd(.12, .24), 0xffffff, rnd(-1.1, 1.1), .9, rnd(-.4, .4), { ws: 10, hs: 7 });
    g.cyl(.05, .05, .4, 0xffd35c, 1.42, .8, 0, { rs: 8, gloss: 1 }).cap(.05, .2, 0xffd35c, 1.28, 1.2, 0, { r: [0, 0, Math.PI / 2], gloss: 1 });
  },
  basin(g) { g.box(1.3, .8, .75, 0xf2f7ff, 0, .05, 0).box(1.45, .14, .85, 0xffffff, 0, .84, .02, { gloss: .4 }).ball(.4, .05, .26, 0x9fdcec, 0, .98, .04).cyl(.035, .035, .25, 0xffd35c, 0, .95, -.28, { rs: 8, gloss: 1 }); g.box(1.2, 1, .06, 0xbfe9ff, 0, 1.15, -.4, { rad: .02, gloss: .7 }).box(1.32, 1.1, .04, 0xffd35c, 0, 1.1, -.43); },
  toilet(g) { g.cyl(.3, .22, .4, 0xffffff, 0, 0, .1, { gloss: .3 }).cyl(.4, .32, .14, 0xffffff, 0, .4, .12, { gloss: .3 }).cyl(.4, .4, .06, 0xffb3a6, 0, .54, .12).box(.75, .7, .3, 0xffffff, 0, .4, -.32, { rad: .08, gloss: .3 }); },
  hamper(g) { g.cyl(.42, .34, .8, 0xe0b070, 0, 0, 0).torus(.42, .05, 0xc08d4c, 0, .8, 0, { r: [Math.PI / 2, 0, 0] }).ball(.32, .16, .3, 0xff9fb0, .04, .84, 0).ball(.2, .14, .22, 0x9fc0ff, -.12, .92, .1); },
  desk(g) {
    g.box(2.5, .12, 1.1, DARK, 0, .7, 0).box(.7, .7, .95, 0x74432c, -.85, 0, 0).box(.12, .7, .95, 0x74432c, 1.14, 0, 0);
    for (let i = 0; i < 2; i++) g.box(.56, .24, .04, WOOD, -.85, .1 + i * .3, .48).ball(.04, .04, .04, 0xffd35c, -.85, .22 + i * .3, .52, { ws: 6, hs: 5 });
    F.tablelamp(g, -.9, .82, -.2, 0x9ff0b8); g.box(.5, .02, .4, 0xffffff, .75, .82, .2, { rad: 0, r: [0, .3, 0] });
  },
  pedestal(g) { g.box(1, .12, 1, 0xf0e8dc, 0, 0, 0).cyl(.32, .38, .5, 0xffffff, 0, .1, 0).box(.92, .12, .92, 0xf0e8dc, 0, .56, 0); },
  globe(g) { g.cyl(.25, .3, .1, DARK, 0, 0, 0).cyl(.04, .04, .5, 0xffd35c, 0, .1, 0, { rs: 8 }).ball(.38, .38, .38, 0x5fb0ee, 0, .9, 0, { gloss: .3, ws: 24, hs: 18, paint: (x, y, z) => Math.sin(x * 9 + 1) + Math.cos(y * 8) + Math.sin(z * 9 + y * 5) > .9 ? 0x6ecb7a : 0x4f9fe0 }).torus(.43, .025, 0xffd35c, 0, .9, 0, { r: [0, .5, .3] }); },
  plant(g) {
    g.cyl(.32, .24, .45, 0xe07a4f, 0, 0, 0).cyl(.29, .29, .03, 0x4a2f28, 0, .44, 0);
    for (let i = 0; i < 9; i++) { const a = i * 2.4, r = .16 + (i % 3) * .1; g.ball(.1, .4, .2, i % 2 ? 0x3fae6a : 0x57c37c, Math.cos(a) * r, .78 + (i % 3) * .1, Math.sin(a) * r, { r: [Math.sin(a) * .7, -a, -Math.cos(a) * .7], ws: 8, hs: 8 }); }
  },
  basket(g) { g.lathe([[0, .04], [.62, .04], [.78, .16], [.8, .34], [.7, .36], [.62, .2], [0, .16]], 0xd97a4a).ball(.62, .12, .62, 0xffe3b8, 0, .16, 0); },
  window(g) { // on a wall behind, faces +z
    g.box(1.9, 1.15, .08, WHITE, 0, .62, 0, { rad: .03 }).box(1.7, .95, .1, 0x5f7fe8, 0, .72, .01, { rad: .01, glow: .85 }).box(.07, .95, .13, WHITE, 0, .72, 0, { rad: .02 }).box(1.7, .07, .13, WHITE, 0, 1.17, 0, { rad: .02 });
    g.ball(.16, .16, .03, 0xfff7cf, .42, 1.42, .06, { glow: 1, ws: 12, hs: 8 });
    g.box(.34, 1.3, .12, 0xff7d6b, -1.08, .5, .06, { rad: .06 }).box(.34, 1.3, .12, 0xff7d6b, 1.08, .5, .06, { rad: .06 }).box(2.6, .1, .14, 0xffd35c, 0, 1.76, .05);
  },
  picture(g, c = 0x6fa8ff) { g.box(.9, .7, .06, 0xffd35c, 0, .95, 0, { rad: .03 }).box(.74, .54, .08, c, 0, 1.03, 0, { rad: .01 }).ball(.14, .14, .02, 0xffffff, .1, 1.3, .04, { ws: 8, hs: 6 }).ball(.3, .14, .02, 0x57c98b, -.1, 1.12, .04, { ws: 10, hs: 6 }); },
};

const PLACE = [ // type, x, z, rotY, footprint w (x), d (z) before rotation, tall, extra
  ['bed', -9.6, -5.7, 0, 3.1, 4.1], ['nightstand', -7.35, -7.3, 0, .95, .85, 0, { lamp: 1.5 }], ['wardrobe', -5.3, -7.35, 0, 2.6, .95, 1], ['plant', -11.3, -1.9, 0, .6, .6],
  ['tub', -1.7, -7.05, 0, 3, 1.5], ['toilet', .75, -7.35, 0, .75, .9], ['basin', 2.35, -7.4, 0, 1.4, .8, 0, { lamp: 1.4 }], ['hamper', 2.85, -1.75, 0, .8, .8],
  ['shelf', 5.2, -7.5, 0, 2.5, .7, 1], ['desk', 8.6, -7.2, 0, 2.5, 1.1, 0, { lamp: 1.6, lx: -.9, lc: [.75, 1, .6] }], ['armchair', 10.6, -4.1, -Math.PI / 2, 1.7, 1.5], ['globe', 11.3, -7.2, 0, .7, .7], ['pedestal', 5.1, -2.4, 0, 1, 1], ['floorlamp', 11.4, -2.3, 0, .5, .5, 0, { lamp: 1.9 }],
  ['sofa', -7.6, 2.0, 0, 3.6, 1.4], ['coffee', -7.6, 3.9, 0, 2.1, 1.15], ['tvstand', -8.6, 7.25, Math.PI, 2.7, .85], ['floorlamp', -10.9, 1.6, 0, .5, .5, 0, { lamp: 2.2 }], ['plant', -11.3, 7.2, 0, .6, .6], ['shelf', -4.2, -.5, 0, 2.5, .7, 1], ['nightstand', .85, 7.3, 0, .9, .85, 0, { lamp: 1.6 }],
  ['armchair', -3.2, 4.3, -1.57, 1.7, 1.5], ['plant', .85, -.35, 0, .6, .6],
  ['counter', 3.55, -.4, 0, 2.6, .95, 0, { w: 2.6, sink: 1 }], ['stove', 5.45, -.42, 0, 1.1, 1], ['fridge', 9.5, -.35, 0, 1.25, 1.05, 1], ['counter', 11.4, 1.6, -Math.PI / 2, 2.8, .95, 0, { w: 2.8, lamp: 1.4, tl: 1 }],
  ['dining', 7.2, 3.6, 0, 1.9, 1.9], ['chair', 5.4, 3.7, Math.PI / 2, .7, .7], ['chair', 9, 3.4, -Math.PI / 2, .7, .7], ['plant', 11.3, 7.2, 0, .6, .6],
];

export function buildLevel(scene) {
  /* walls */
  const g = new Geo(1);
  const wallPiece = (x, z, w, d, alongX) => {
    const a = alongX ? roomAt(x, z - .4) : roomAt(x - .4, z), b = alongX ? roomAt(x, z + .4) : roomAt(x + .4, z);
    const i = Math.round((alongX ? x : z) * 2) & 1, ext = i ? 0x8a93c9 : 0x929bd0;
    const paint = (y0, key) => (px, py, pz) => { const side = alongX ? pz - z : px - x; const r = side < 0 ? a : b; return !r ? ext : key ? r.base : r.wall[i]; };
    g.add(new THREE.BoxGeometry(w, WALL_H, d), 0, { p: [x, WALL_H / 2, z], paint: paint(0) });
    g.add(new THREE.BoxGeometry(w + (alongX ? 0 : .06), .2, d + (alongX ? .06 : 0)), 0, { p: [x, .1, z], paint: paint(0, 1) });
    g.add(new THREE.BoxGeometry(w + (alongX ? 0 : .08), .1, d + (alongX ? .08 : 0)), 0x2b2352, { p: [x, WALL_H + .05, z] });
  };
  const run = (a, b, fn) => { const n = Math.ceil((b - a) / .5), s = (b - a) / n; for (let i = 0; i < n; i++) fn(a + (i + .5) * s, s + .002); };
  for (const [z, a, b] of H) { run(a - T, b + T, (x, s) => wallPiece(x, z, s, T * 2, true)); solid((a + b) / 2, z, b - a + T * 2, T * 2, true); }
  for (const [x, a, b] of V) { run(a + T, b - T, (z, s) => wallPiece(x, z, T * 2, s, false)); solid(x, (a + b) / 2, T * 2, b - a + T * 2, true); }

  /* furniture */
  for (const [type, x, z, ry, w, d, tall, o = {}] of PLACE) {
    g.at(x, 0, z, ry);
    F[type](g, type === 'counter' ? o.w : undefined);
    if (o.sink) F.sinkTop(g);
    if (o.tl) F.tablelamp(g, -1.1, .97, -.1, 0xff9f7a);
    const side = Math.abs(Math.sin(ry)) > .5;
    solid(x, z, side ? d : w, side ? w : d, !!tall);
    if (o.lamp) lamps.push({ x: x + (o.lx || 0) + (o.tl ? .1 : 0), z: z + (o.tl ? -1.1 : .15), r: o.lamp * 2.5, c: o.lc || [1, .62, .27] });
  }
  /* things on walls */
  for (const x of [-9.6, -.2, 8.6]) { g.at(x, .1, -8 + T + .04); F.window(g); }
  for (const [x, z] of [[-12 + T + .04, 4.6], [-12 + T + .04, -3.2]]) { g.at(x, .1, z, Math.PI / 2); F.window(g); }
  for (const [x, z, c] of [[-10.8, -1, 0xffb84a], [-6, -1, 0x6fa8ff], [2.1, -1, 0xff8f7a]]) { g.at(x, .15, z + T + .03); F.picture(g, c); }
  g.at(0, 0, 0);
  // door mats + door frames
  for (const [x, z, w] of [[-5.2, 8, 2.4], [6.6, 8, 2.4]]) g.box(.18, 2.12, .42, 0xfff0d0, x - w / 2 - .02, 0, z, { rad: .04 }).box(.18, 2.12, .42, 0xfff0d0, x + w / 2 + .02, 0, z, { rad: .04 });

  const house = new THREE.Mesh(g.geometry(), toonHouse);
  house.castShadow = house.receiveShadow = true;
  scene.add(house);

  /* yard */
  const y = new Geo(1);
  const fence = (x, z, ry) => { y.at(x, 0, z, ry); for (let i = -1; i <= 1; i += .5) y.box(.36, .86, .1, 0xd8c7f0, i, 0, 0, { rad: 0 }).add(new THREE.CylinderGeometry(.18, .18, .1, 10, 1, false, Math.PI / 2, Math.PI), 0xd8c7f0, { p: [i, .86, 0], r: [-Math.PI / 2, 0, 0] }); y.box(2.5, .12, .08, 0xb9a5dc, 0, .28, -.07, { rad: 0 }).box(2.5, .12, .08, 0xb9a5dc, 0, .66, -.07, { rad: 0 }); };
  for (let x = -15.7; x <= 16; x += 2.5) { fence(x, 16.4, Math.PI); fence(x, -12.8, 0); }
  for (let z = -11.6; z <= 15.6; z += 2.5) { fence(-16.8, z, Math.PI / 2); fence(16.8, z, -Math.PI / 2); }
  const bush = (x, z, s = 1, c = 0x2f8f6a) => { y.at(x, 0, z); for (let i = 0; i < 5; i++) { const a = i * 1.26; y.ball(.55 * s, .5 * s, .55 * s, i % 2 ? c : 0x3aa578, Math.cos(a) * .42 * s, .42 * s, Math.sin(a) * .42 * s, { ws: 10, hs: 8 }); } y.ball(.6 * s, .6 * s, .6 * s, 0x45b585, 0, .72 * s, 0, { ws: 10, hs: 8 }); for (let i = 0; i < 5; i++) y.ball(.07, .07, .07, 0xffb3d0, rnd(-.5, .5) * s, rnd(.8, 1.1) * s, rnd(.1, .5) * s, { ws: 6, hs: 5 }); };
  const tree = (x, z, s = 1) => { y.at(x, 0, z); y.cyl(.2 * s, .3 * s, 1.4 * s, 0x6b4a5e, 0, 0, 0, { rs: 10 }); for (const [a, b, c, r] of [[0, 2, 0, 1.05], [.6, 1.7, .3, .75], [-.6, 1.8, .2, .8], [.1, 1.7, -.6, .75], [.1, 2.7, .1, .7]]) y.ball(r * s, r * .9 * s, r * s, b > 1.9 ? 0x45b585 : 0x2f8f6a, a * s, b * s, c * s, { ws: 12, hs: 9 }); };
  for (const [x, z, s] of [[-14.5, 11, 1.2], [-15.2, 2, 1], [-14.6, -7, 1.2], [14.8, -4, 1.2], [15, 4.5, 1], [-3, -11.2, 1.2], [8, -11.4, 1.1], [-10, -11.3, 1], [14.5, -11, 1.2], [3, -11.6, .9]]) { tree(x, z, s); solid(x, z, .7 * s, .7 * s); }
  for (const [x, z, s] of [[-8.6, 9.2, .9], [-1.8, 9.2, 1], [0, 9.1, .8], [1.9, 9.2, .95], [11, 9.1, .8], [-10.8, 9.2, .9], [-13.2, 6, .8], [13.2, 0, .9]]) { bush(x, z, s); solid(x, z, 1.3 * s, 1.1 * s); }
  // flowers and grass tufts
  y.at(0, 0, 0);
  for (let i = 0; i < 70; i++) { const x = rnd(-16, 16), z = rnd(9.8, 16); if (Math.abs(x - STASH.x) < 2 && Math.abs(z - STASH.z) < 2) continue; if (i % 3) y.add(new THREE.ConeGeometry(.05, .3, 4), 0x3aa578, { p: [x, .13, z] }).add(new THREE.ConeGeometry(.05, .24, 4), 0x45b585, { p: [x + .1, .1, z + .05], r: [0, 0, -.3] }); else y.cyl(.02, .02, .25, 0x3aa578, x, 0, z, { rs: 5 }).ball(.09, .06, .09, [0xffd35c, 0xff9fc0, 0xffffff][i % 9 / 3 | 0], x, .27, z, { ws: 7, hs: 5 }); }
  // hideout: trash cans + pallet sign
  const can = (x, z, c, lid) => { y.at(x, 0, z); y.cyl(.48, .4, 1.05, c, 0, 0, 0, { gloss: .25 }).torus(.46, .04, 0x6f7a9c, 0, .35, 0, { r: [Math.PI / 2, 0, 0] }).torus(.48, .04, 0x6f7a9c, 0, .75, 0, { r: [Math.PI / 2, 0, 0] }); if (lid) y.cyl(.2, .54, .14, 0x9aa6c8, 0, 1.05, 0, { gloss: .3 }).torus(.1, .03, 0x6f7a9c, 0, 1.2, 0); else y.cyl(.42, .42, .03, 0x2a2448, 0, 1.04, 0); solid(x, z, .95, .95); };
  can(STASH.x + 1.9, STASH.z - .7, 0x8793b8, 1); can(STASH.x + 2.1, STASH.z + .5, 0x7785ad, 0);
  y.at(STASH.x + .7, 0, STASH.z - 1.75); y.ball(.42, .36, .4, 0x3b3560, 0, .3, 0, { gloss: .5 }).cyl(.06, .12, .14, 0x3b3560, 0, .6, 0, { rs: 8 }).ball(.36, .3, .34, 0x4a4377, .65, .26, .15, { gloss: .5 }); solid(STASH.x + 1, STASH.z - 1.75, 1.3, .7);
  // mailbox
  y.at(-3.4, 0, 14.8); y.cyl(.06, .06, .9, WOOD2, 0, 0, 0, { rs: 8 }).box(.45, .4, .7, 0xe85d4a, 0, .85, 0, { rad: .15 }).box(.05, .3, .1, 0xffd35c, .26, 1.05, .1);
  y.at(0, 0, 0);
  const yard = new THREE.Mesh(y.geometry(), makeToon());
  yard.castShadow = yard.receiveShadow = true; scene.add(yard);
  lamps.push({ x: 6.6, z: 8.8, r: 3.4, c: [1, .7, .35] }, { x: -5.2, z: 8.8, r: 3, c: [1, .7, .35] });

  /* gameplay places */
  slot(-7.35, 3.9, .56); slot(-8.9, 7.2, .58); slot(-7.9, 7.2, .58); slot(-5.0, 5.9, 0, true); slot(-1, 1.4, 0, true); slot(-11, 4.2, 0, true); slot(-2.4, 7, 0, true);
  slot(7.0, 3.6, .8); slot(11.35, 1.7, .98); slot(4, 6.9, 0, true); slot(10.6, 5.4, 0, true); slot(3.05, -.3, .98);
  slot(-11.2, -3, 0, true); slot(-4.4, -6, 0, true); slot(-7.3, -5.8, 0, true); slot(-4.6, -1.8, 0, true);
  slot(-2.7, -5, 0, true); slot(2.4, -4.0, 0, true); slot(-2.7, -1.9, 0, true);
  slot(5.1, -2.4, .68); slot(8.8, -7.1, .82); slot(6.9, -4.8, 0, true); slot(4.5, -6.4, 0, true); slot(11.2, -6, 0, true);
  beds.push(
    { id: 'bed', x: -10.2, z: -5.35, y: 1.08, ry: 0, lie: true, outX: -7.5, outZ: -4.6, blanket: true },
    { id: 'sofa', x: -6.7, z: 2.12, y: 1.12, ry: Math.PI / 2, lie: true, outX: -5.1, outZ: 3.2 },
    { id: 'chair', x: 10.55, z: -4.1, y: .5, ry: -Math.PI / 2, lie: false, outX: 9, outZ: -4.1 },
    { id: 'tub', x: -.85, z: -7.05, y: .8, ry: Math.PI / 2, lie: true, outX: -1.6, outZ: -5.4 },
  );
  baskets.push({ x: -5.6, z: -3, ry: .6 }, { x: 1.6, z: -2.5, ry: -2.6 }, { x: 8.6, z: -2.6, ry: 2.6 }, { x: -10.6, z: 5.8, ry: 1.2 }, { x: -.4, z: 5.4, ry: -1.2 });
  creaks.push([-8.2, -1], [0, .4], [7.5, -1.9], [-3.5, -4], [3.5, -4], [-4.6, 1.6], [-9.7, -2.6], [6, -3.8], [-.5, 3.4], [-5.4, 5]);

  scene.add(paintGround());
  buildNav();
  return { house, yard };
}
export function basketMesh() { const g = new Geo(2); F.basket(g); return g.mesh(); }

/* ---------- the floor is one big painted picture ---------- */
function paintGround() {
  const W = 2048, S = W / LM.w, HH = Math.round(LM.h * S), c = document.createElement('canvas'); c.width = W; c.height = HH;
  const x = c.getContext('2d'); x.scale(S, S); x.translate(-LM.x0, -LM.z0);
  const R = (col, a, b, w, h) => { x.fillStyle = col; x.fillRect(a, b, w, h); };
  R('#3a8f74', LM.x0, LM.z0, LM.w, LM.h);
  for (let i = 0; i < 1500; i++) { x.fillStyle = i % 2 ? 'rgba(80,175,130,.16)' : 'rgba(20,70,80,.13)'; x.beginPath(); x.ellipse(rnd(-18, 18), rnd(-14, 18), rnd(.1, .4), rnd(.05, .16), 0, 0, 7); x.fill(); }
  // stepping stones
  const stone = (a, b) => { x.fillStyle = 'rgba(15,40,60,.35)'; x.beginPath(); x.ellipse(a + .05, b + .09, .5, .36, 0, 0, 7); x.fill(); x.fillStyle = '#9aa3c4'; x.beginPath(); x.ellipse(a, b, .48, .34, 0, 0, 7); x.fill(); x.fillStyle = 'rgba(255,255,255,.18)'; x.beginPath(); x.ellipse(a - .06, b - .06, .34, .2, 0, 0, 7); x.fill(); };
  for (let i = 0; i < 7; i++) stone(-5.2 + Math.sin(i) * .25, 9.1 + i * 1.1);
  for (let i = 0; i < 4; i++) stone(6.7 + i * .55, 9 + i * .9);
  const planks = (r, cols, w) => {
    x.save(); x.beginPath(); x.rect(r.x0, r.z0, r.x1 - r.x0, r.z1 - r.z0); x.clip();
    for (let z = r.z0, row = 0; z < r.z1; z += w, row++) for (let a = r.x0 - rnd(3); a < r.x1;) {
      const l = rnd(2, 3.8); R(cols[Math.floor(rnd(cols.length))], a, z, l, w);
      x.strokeStyle = 'rgba(70,30,20,.13)'; x.lineWidth = .025; for (let k = 0; k < 3; k++) { const yy = z + rnd(.08, w - .08); x.beginPath(); x.moveTo(a + rnd(.3), yy); x.bezierCurveTo(a + l * .3, yy + rnd(-.06, .06), a + l * .6, yy + rnd(-.06, .06), a + l - rnd(.3), yy); x.stroke(); }
      R('rgba(255,240,210,.12)', a, z, l, .035); R('rgba(50,20,20,.4)', a, z + w - .03, l, .03); R('rgba(50,20,20,.4)', a + l - .03, z, .03, w); a += l;
    } x.restore();
  };
  const tiles = (r, A, B, s) => { for (let a = r.x0, i = 0; a < r.x1 - .01; a += s, i++) for (let b = r.z0, j = 0; b < r.z1 - .01; b += s, j++) { const w = Math.min(s, r.x1 - a), h = Math.min(s, r.z1 - b); R((i + j) % 2 ? A : B, a, b, w, h); R('rgba(255,255,255,.14)', a + .04, b + .04, w - .08, .04); R('rgba(40,40,90,.16)', a, b + h - .025, w, .025); R('rgba(40,40,90,.16)', a + w - .025, b, .025, h); } };
  const [bed, bath, study, living, kit] = ROOMS;
  planks(bed, ['#c79a72', '#bf9069', '#cda27b', '#b88962'], .5); planks(living, ['#cf8f56', '#c5844c', '#d69a62', '#bd7c46'], .55); planks(study, ['#96603f', '#8c5738', '#9f6847', '#855133'], .5);
  tiles(bath, '#d8f1f5', '#9fd3de', .7); tiles(kit, '#fff1d6', '#f2b98a', .875);
  // thresholds
  for (const [a, b, w, h] of [[-9.3, -1.2, 2.3, .4], [-1.3, -1.2, 2.3, .4], [6.4, -1.2, 2.3, .4], [-3.7, -5.1, .4, 2.3], [3.3, -5.1, .4, 2.3], [1.3, 1.5, .4, 3.6], [-6.4, 7.8, 2.4, .5], [5.4, 7.8, 2.4, .5]]) R('#8d5a3a', a, b, w, h);
  // rugs
  const rug = (cx, cz, w, h, cols) => { for (let i = 0; i < cols.length; i++) { const k = i * .22; x.fillStyle = cols[i]; x.beginPath(); x.roundRect(cx - w / 2 + k, cz - h / 2 + k, w - 2 * k, h - 2 * k, .25); x.fill(); } };
  const oval = (cx, cz, a, b, cols) => cols.forEach((q, i) => { x.fillStyle = q; x.beginPath(); x.ellipse(cx, cz, a - i * .24, b - i * .24, 0, 0, 7); x.fill(); });
  x.shadowColor = 'rgba(40,15,30,.5)'; x.shadowBlur = 10;
  rug(-7.6, 4.0, 5.2, 3.6, ['#7b3f8c', '#f2c14e', '#a1529f', '#8c4694']); oval(-7.4, -4.2, 2.4, 1.6, ['#f7f0ff', '#8fa6ff', '#f7f0ff', '#8fa6ff']); rug(8, -4.3, 4, 3, ['#8c2f3a', '#e8b64c', '#a83c45']);
  oval(-.2, -4.4, 1.5, 1, ['#ff9fb0', '#ffd0d8', '#ff9fb0']); oval(7.2, 3.6, 2.5, 2.3, ['#4f9fa8', '#e8f6f0', '#4f9fa8', '#5fb3bb']); rug(6.6, 7.1, 1.9, 1, ['#b5533c', '#d9764f']); rug(-5.2, 7.2, 1.9, 1, ['#3f7f6b', '#59a487']);
  x.shadowBlur = 0;
  // creaky boards: visibly crooked and cracked, so you can learn to avoid them
  for (const [a, b] of creaks) { x.save(); x.translate(a, b); x.rotate(.09); R('rgba(40,15,20,.55)', -.68, -.42, 1.36, .84); for (let i = 0; i < 3; i++) { x.save(); x.rotate((i - 1) * .05); R(['#a3683f', '#b5774a', '#98603a'][i], -.64, -.38 + i * .26, 1.28, .22); R('rgba(255,235,200,.25)', -.64, -.38 + i * .26, 1.28, .03); x.fillStyle = '#4a2a22'; for (const e of [-.54, .54]) { x.beginPath(); x.arc(e, -.27 + i * .26, .035, 0, 7); x.fill(); } x.restore(); } x.strokeStyle = '#4a2a22'; x.lineWidth = .035; x.beginPath(); x.moveTo(-.2, -.38); x.lineTo(-.05, -.18); x.lineTo(-.18, .02); x.lineTo(.02, .2); x.stroke(); x.restore(); }
  // soft contact shadows
  x.fillStyle = 'rgba(30,12,50,.55)'; x.shadowColor = 'rgba(30,12,50,.75)'; x.shadowBlur = .32 * S;
  for (const s of solids) { x.globalAlpha = .55; x.fillRect(s.x0 + .04, s.z0 + .04, s.x1 - s.x0 - .08, s.z1 - s.z0 - .08); }
  x.globalAlpha = 1; x.shadowBlur = 0;
  // fade to night at the far edges
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  const geo = new THREE.PlaneGeometry(LM.w, LM.h).rotateX(-Math.PI / 2).translate(LM.x0 + LM.w / 2, 0, LM.z0 + LM.h / 2);
  geo.setAttribute('aMat', new THREE.BufferAttribute(new Float32Array(8), 2));
  const mat = makeToon({ map: t, vertexColors: false }); mat.customProgramCacheKey = () => 'ground';
  const m = new THREE.Mesh(geo, mat); m.receiveShadow = true;
  const farMat = new THREE.MeshLambertMaterial({ color: 0x3a8f74 });
  const far = new THREE.Mesh(new THREE.PlaneGeometry(120, 120).rotateX(-Math.PI / 2).translate(0, -.05, 0), farMat);
  const grp = new THREE.Group(); grp.add(m, far); return grp;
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
