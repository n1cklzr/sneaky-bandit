// Every piece of furniture in every place. Each one faces +z before it is turned.
import * as THREE from 'three';
import { rnd } from './geo.js';

const WOOD = 0xb87444, WOOD2 = 0x95572f, DARK = 0x5d3524, WHITE = 0xf7f3ea, CREAM = 0xffe8c4;

/* ----- cottage ----- */
export const F = {
  bed(g, o = {}) { const B = o.c || [0x4f6fe0, 0xffd35c, 0x9fb4ff];
    g.box(3, .35, 4, WOOD2, 0, .1, 0).box(3.1, 1.3, .22, WOOD, 0, 0, -1.98, { rad: .1 }).box(3.05, .7, .2, WOOD, 0, 0, 1.98, { rad: .09 });
    g.box(2.8, .35, 3.75, WHITE, 0, .4, 0, { rad: .14 });
    g.box(1.15, .26, .75, 0xffffff, -.68, .7, -1.4, { rad: .12 }).box(1.15, .26, .75, 0xffffff, .68, .7, -1.4, { rad: .12 });
    g.box(2.95, .3, 2.5, B[0], 0, .55, .62, { rad: .14 }).box(2.97, .32, .5, B[1], 0, .56, -.5, { rad: .14 });
    for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) g.ball(.13, .04, .13, B[2], -1 + i, .86, .1 + j * .7, { ws: 8, hs: 5 });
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
  sofa(g, o = {}) {
    const [c, d, e] = o.c || [0x2f9e8f, 0x268578, 0x3bb3a2];
    g.box(3.6, .42, 1.4, d, 0, .1, 0, { rad: .1 }).box(3.6, 1.05, .42, c, 0, .12, -.55, { rad: .18 });
    g.box(.42, .8, 1.45, c, -1.68, .1, 0, { rad: .18 }).box(.42, .8, 1.45, c, 1.68, .1, 0, { rad: .18 });
    g.box(1.42, .28, 1, e, -.73, .45, .14, { rad: .12 }).box(1.42, .28, 1, e, .73, .45, .14, { rad: .12 });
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
  armchair(g, o = {}) {
    const [c, d, e] = o.c || [0xc8453f, 0xa83632, 0xdc5a50];
    g.box(1.7, .42, 1.5, d, 0, .1, 0, { rad: .1 }).box(1.7, 1.35, .42, c, 0, .12, -.6, { rad: .18 }).box(.4, .82, 1.5, c, -.74, .1, 0, { rad: .17 }).box(.4, .82, 1.5, c, .74, .1, 0, { rad: .17 });
    g.box(1.12, .26, 1.05, e, 0, .46, .15, { rad: .12 });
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
  chair(g, o = {}) {
    g.box(.7, .1, .7, o.c || 0x6fa8ff, 0, .42, 0, { rad: .05 }).box(.7, .75, .1, WOOD, 0, .45, -.32, { rad: .05 });
    for (const x of [-.27, .27]) for (const z of [-.27, .27]) g.cyl(.045, .04, .42, WOOD2, x, 0, z, { rs: 7 });
  },
  counter(g, o) { const w = o.w, [A, B] = o.c || [0x4f86c6, 0x679bd8];
    g.box(w, .82, .95, A, 0, .06, 0, { rad: .04 }).box(w + .06, .1, 1.04, WHITE, 0, .88, .02, { rad: .04 });
    const n = Math.round(w / .95); for (let i = 0; i < n; i++) { const x = (i + .5) * w / n - w / 2; g.box(w / n - .1, .62, .05, B, x, .18, .47, { rad: .02 }).box(.28, .05, .05, 0xffe08a, x, .68, .51, { rad: .02 }); }
    if (o.sink) F.sinkTop(g); if (o.tl) F.tablelamp(g, -1.1, .97, -.1, 0xff9f7a);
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
  /* ----- supermarket ----- */
  gondola(g, o) { // shop shelf, full of colourful things on both sides
    const w = o.w || 4.8, C = [0xff6a5c, 0xffc93c, 0x57c98b, 0x5fa8ff, 0xb184ea, 0xff9fc0, 0xff9f4a, 0xf7f3ea]; g.box(w, .16, 1.1, 0x5b6a9c, 0, 0, 0, { rad: .02 }).box(w, 1.75, .1, 0xdfe6f7, 0, .1, 0, { rad: 0 }).box(w + .04, .16, 1.0, o.c || 0xff6a5c, 0, 1.72, 0, { rad: .03 });
    for (const s of [-1, 1]) for (let k = 0; k < 3; k++) { const y = .16 + k * .54, d = .5 - k * .06; if (k) g.box(w, .05, d, 0xf3f6ff, 0, y - .05, s * (.05 + d / 2), { rad: 0 }); let x = -w / 2 + .1; while (x < w / 2 - .25) { const c = C[Math.floor(rnd(8))], n = 2 + Math.floor(rnd(3)), t = rnd(), bw = rnd(.17, .24), h = rnd(.24, .4); for (let i = 0; i < n && x < w / 2 - .2; i++) { t < .55 ? g.box(bw - .02, h, .2, c, x + bw / 2, y, s * (d - .1), { rad: 0 }) : g.cyl(bw * .42, bw * .42, h * .8, c, x + bw / 2, y, s * (d - .1), { rs: 7 }); x += bw; } x += rnd(.04, .16); } }
    for (const s of [-1, 1]) g.box(.08, 1.8, 1.02, 0x8fa0d0, s * w / 2, 0, 0, { rad: .02 });
  },
  checkout(g) { // long side along z
    g.box(.95, .82, 2.4, 0x5b6a9c, 0, .02, 0, { rad: .06 }).box(1.02, .1, 2.46, 0xf3f6ff, 0, .84, 0, { rad: .04 }).box(.6, .04, 1.5, 0x2c2a44, 0, .93, .35, { rad: .01 }).box(.55, .34, .4, 0xffc93c, 0, .94, -.8, { rad: .06 }).box(.42, .22, .05, 0x7ff0c0, 0, 1.0, -.58, { rad: .02, glow: .8 });
    g.cyl(.03, .03, 1, 0x8fa0d0, .4, .9, -1, { rs: 7 }).box(.42, .42, .12, 0x57e08b, .4, 1.85, -1, { rad: .06, glow: .85 });
  },
  fruitstand(g) {
    g.box(3.2, .5, 1.5, WOOD, 0, 0, 0, { rad: .05 }); const C = [0xe8433f, 0xff9f3a, 0x8fd14f, 0xffd93c];
    for (let i = 0; i < 4; i++) { const x = -1.18 + i * .79; g.box(.76, .16, 1.34, WOOD2, x, .48, 0, { rad: .02, r: [.16, 0, 0] }); for (let a = 0; a < 3; a++) for (let b = 0; b < 5; b++) g.ball(.13, .125, .13, C[i], x - .23 + a * .23, .72 - (b - 2) * .035, -.48 + b * .24, { ws: 8, hs: 6 }); }
    for (const x of [-1.55, 1.55]) g.cyl(.04, .04, 1.5, 0xffffff, x, .3, -.7, { rs: 7 }); for (let i = 0; i < 8; i++) g.box(.42, .06, .9, i % 2 ? 0xffffff : 0xe8433f, -1.47 + i * .42, 1.72, -.45, { rad: .02, r: [.3, 0, 0] });
  },
  freezer(g, o) { const w = o.w || 3; g.box(w, .8, 1.25, 0xeaf3ff, 0, .02, 0, { rad: .1, gloss: .3 }).box(w - .24, .06, 1, 0x8fe6ff, 0, .8, 0, { rad: .02, glow: .5, gloss: .8 }).box(w + .02, .14, 1.28, 0x4f86ff, 0, .2, 0, { rad: .03 }); for (let i = 0; i < w * 3; i++) g.box(.2, .05, .26, [0xff9fc0, 0xffd35c, 0xffffff, 0x9ff0b8][i % 4], rnd(-w / 2 + .3, w / 2 - .3), .84, rnd(-.35, .35), { rad: .01, r: [0, rnd(3), 0] }); },
  coldshelf(g, o) { const w = o.w || 3, n = Math.round(w); g.box(w, 2, .8, 0xdfe9fb, 0, .03, 0, { rad: .06 }).box(w + .02, .2, .82, 0x4f86ff, 0, 1.86, 0, { rad: .04 }); for (let i = 0; i < n; i++) { const x = (i + .5) * w / n - w / 2; g.box(w / n - .12, 1.5, .05, 0x9fe8ff, x, .26, .39, { rad: .02, glow: .55, gloss: .5 }); for (let r = 0; r < 3; r++) for (let q = 0; q < 4; q++) g.cyl(.075, .075, .32, [0xffffff, 0xff8fb0, 0xffd35c, 0x57c98b, 0xff7a3c][(i * 3 + r * 2 + q) % 5], x - .3 + q * .2, .34 + r * .48, .42, { rs: 7 }); g.box(.04, .6, .06, 0xffffff, x + w / n / 2 - .12, .7, .44, { rad: .01 }); } },
  soda(g) { g.box(1.2, 2.05, 1, 0xe8433f, 0, .02, 0, { rad: .1, gloss: .3 }).box(.74, 1.3, .06, 0xfff1dc, -.12, .6, .5, { rad: .04, glow: .7 }).box(.2, .5, .06, 0x2c2a44, .42, 1, .5, { rad: .02 }).box(.8, .2, .06, 0x2c2a44, -.1, .24, .5, { rad: .02 }); for (let r = 0; r < 3; r++) for (let i = 0; i < 3; i++) g.cyl(.08, .08, .26, [0x4f86ff, 0x57c98b, 0xffb02f][r], -.36 + i * .24, .7 + r * .4, .54, { rs: 9 }); },
  boxes(g, o) { const C = 0xd9a566, D = 0xc08d4c, T = 0xf2dcae; const b = (x, y, z, s, r) => g.box(s, s * .8, s, y ? C : D, x, y, z, { rad: .03, r: [0, r, 0] }).box(s * .2, s * .81, s * 1.01, T, x, y, z, { rad: 0, r: [0, r, 0] }); b(-.4, 0, .1, .85, .05); b(.42, 0, -.1, .75, -.1); b(0, .66, 0, .7, .2); if (o.big) { b(-.5, 1.22, .1, .5, .4); b(.5, .6, 0, .6, .1); } },
  cart(g) { for (let k = 0; k < 3; k++) { const x = -.7 + k * .5; for (const y of [.45, .62, .79]) g.box(.85, .035, .62, 0xcfdaf0, x, y, 0, { rad: 0, gloss: .6 }); g.box(.8, .3, .55, 0x7f8fc0, x, .46, 0, { rad: .02 }); g.box(.05, .06, .7, 0xff6a5c, x - .5, .92, 0, { rad: .02 }); for (const a of [-.25, .25]) g.cyl(.07, .07, .05, 0x2c2a44, x, .07, a, { c: 1, r: [Math.PI / 2, 0, 0], rs: 9 }).cyl(.02, .02, .4, 0xcfdaf0, x, .08, a, { rs: 6 }); } },
  oven(g) { g.box(2.2, 2, 1.1, 0xc9785a, 0, .02, 0, { rad: .08 }).box(1.7, .8, .08, 0x3a2438, 0, .75, .54, { rad: .1 }).box(1.5, .6, .08, 0xff9a3a, 0, .85, .55, { rad: .08, glow: .8 }).box(2.3, .16, 1.16, 0xa95c44, 0, 1.9, 0, { rad: .04 }).box(1.2, .06, .1, 0xffe08a, 0, .62, .62, { rad: .02 }); for (let i = 0; i < 3; i++) g.ball(.2, .12, .14, 0x9a5a2c, -.45 + i * .45, .98, .58, { ws: 9, hs: 7 }); },
  breadrack(g) { g.box(2, 1.9, .1, WOOD2, 0, 0, -.35, { rad: .02 }); for (const x of [-1, 1]) g.box(.08, 1.95, .8, WOOD, x, 0, 0, { rad: .02 }); for (let k = 0; k < 4; k++) { g.box(2, .06, .75, WOOD, 0, .15 + k * .48, .02, { rad: .01 }); for (let i = 0; i < 5; i++) k % 2 ? g.cap(.09, .34, 0xd99a4e, -.76 + i * .38, .3 + k * .48, .08, { r: [Math.PI / 2, 0, .1] }) : g.ball(.17, .13, .17, 0xe0a860, -.76 + i * .38, .3 + k * .48, .1, { ws: 9, hs: 7 }); } },
  worktable(g, o) { const w = o.w || 2.4; g.box(w, .1, 1.2, WHITE, 0, .72, 0, { rad: .03 }); for (const x of [-w / 2 + .15, w / 2 - .15]) for (const z of [-.45, .45]) g.cyl(.06, .06, .72, 0x8fa0d0, x, 0, z, { rs: 7 }); g.ball(.24, .1, .2, 0xfff1dc, -w * .3, .86, .2).cyl(.06, .06, .5, 0xd99a4e, w * .3, .88, -.2, { c: 1, r: [0, .5, Math.PI / 2], rs: 9 }); },
  monitors(g) { g.box(2.6, .1, 1.1, 0x4a5590, 0, .7, 0, { rad: .03 }).box(.7, .7, .95, 0x3c4678, -.9, 0, 0).box(.12, .7, .95, 0x3c4678, 1.2, 0, 0); for (let i = 0; i < 3; i++) { const x = -.8 + i * .8; g.box(.74, .52, .08, 0x2c2a44, x, .92, -.3 + Math.abs(i - 1) * .08, { rad: .04, r: [0, (1 - i) * .3, 0] }).box(.62, .4, .06, [0x7fe8ff, 0x9ff0b8, 0xffe08a][i], x, .98, -.27 + Math.abs(i - 1) * .08, { rad: .02, glow: .9, r: [0, (1 - i) * .3, 0] }).cyl(.05, .1, .14, 0x2c2a44, x, .78, -.3); } g.cyl(.08, .07, .16, 0xffffff, .9, .8, .25, { rs: 12 }); },
  locker(g) { for (let i = 0; i < 3; i++) g.box(.68, 1.95, .7, [0x6f86c8, 0x7f96d8, 0x6f86c8][i], -.7 + i * .7, .02, 0, { rad: .03 }).box(.05, .2, .04, 0xffe08a, -.5 + i * .7, 1, .36, { rad: .01 }).box(.4, .04, .02, 0x3c4678, -.7 + i * .7, 1.6, .36, { rad: 0 }).box(.4, .04, .02, 0x3c4678, -.7 + i * .7, 1.5, .36, { rad: 0 }); },
  /* ----- villa ----- */
  piano(g) { const c = o => ({ gloss: .7, ...o }); g.box(2.5, .34, 1.1, 0x2a2440, 0, .62, .5, c({ rad: .06 })).cyl(.95, .95, .34, 0x2a2440, -.28, .62, -.15, c({ rs: 26 })).box(1.7, .06, .2, 0xffffff, 0, .92, .98, { rad: .01 }); for (let i = 0; i < 11; i++) g.box(.06, .05, .12, 0x1b1530, -.76 + i * .15, .965, .94, { rad: 0 }); g.box(2, .06, 1.2, 0x3a3358, -.2, 1.15, -.3, c({ rad: .03, r: [-.5, 0, .1] })).box(.8, .4, .04, 0xffffff, 0, 1, .6, { rad: .01, r: [-.2, 0, 0] }); for (const [x, z] of [[-1, .85], [1, .85], [-.3, -.75]]) g.cyl(.07, .05, .62, 0x2a2440, x, 0, z, { rs: 9 }); },
  fireplace(g) { g.box(2.4, 1.5, .7, 0xe9e2f2, 0, 0, 0, { rad: .04 }).box(2.7, .16, .9, 0xffffff, 0, 1.45, .02, { rad: .04 }).box(1.3, .9, .1, 0x2a1a2c, 0, .1, .33, { rad: .08 }); for (let i = 0; i < 5; i++) g.ball(.14, .3 - Math.abs(i - 2) * .06, .06, i % 2 ? 0xffc93c : 0xff7a3c, -.36 + i * .18, .38, .38, { glow: 1, ws: 8, hs: 7 }); g.cap(.08, .7, WOOD2, 0, .18, .36, { r: [0, 0, Math.PI / 2] }).box(1.1, .5, .06, 0xffd35c, 0, 1.68, -.1, { rad: .02 }).ball(.1, .1, .1, 0xff9fc0, -1, 1.72, .1).ball(.1, .1, .1, 0x6fd6ff, 1, 1.72, .1); },
  jacuzzi(g) { g.cyl(1.6, 1.6, .6, 0xfff1f6, 0, 0, 0, { rs: 34, gloss: .3 }).cyl(1.32, 1.32, .06, 0x5fcfee, 0, .58, 0, { rs: 34, glow: .35, water: 1 }).torus(1.46, .13, 0xffffff, 0, .62, 0, { r: [Math.PI / 2, 0, 0], ts: 34, gloss: .4 }); for (let i = 0; i < 16; i++) { const a = rnd(6.28), r = rnd(1.1); g.ball(rnd(.08, .2), .1, rnd(.08, .2), 0xffffff, Math.cos(a) * r, .65, Math.sin(a) * r, { ws: 8, hs: 6 }); } g.ball(.2, .12, .16, 0xffd21f, .4, .72, .3, { ws: 10, hs: 8 }).ball(.1, .1, .1, 0xffd21f, .4, .87, .42, { ws: 9, hs: 7 }); },
  palm(g) { g.cyl(.42, .34, .5, 0xffffff, 0, 0, 0, { gloss: .3 }).cyl(.38, .38, .03, 0x4a2f28, 0, .49, 0); for (let i = 0; i < 5; i++) g.cyl(.09, .1, .26, i % 2 ? 0xa9744a : 0x97643e, Math.sin(i * .3) * .06, .5 + i * .24, 0, { rs: 9 }); for (let i = 0; i < 8; i++) { const a = i * .785; g.ball(.62, .06, .17, i % 2 ? 0x3fae6a : 0x57c37c, Math.cos(a) * .5, 1.72 - (i % 2) * .1, Math.sin(a) * .5, { r: [0, -a, -.35], ws: 10, hs: 6 }); } },
  foyer(g) { g.cyl(.75, .75, .1, WHITE, 0, .68, 0, { rs: 28, gloss: .3 }).cyl(.12, .35, .68, 0xffd35c, 0, 0, 0, { gloss: .6 }).lathe([[0, 0], [.16, 0], [.24, .2], [.14, .4], [.18, .48]], 0x7a56d8, 0, .78, 0, { gloss: .5 }); for (let i = 0; i < 9; i++) { const a = i * 2.4, r = .1 + (i % 3) * .1; g.ball(.12, .11, .12, [0xff9fc0, 0xffffff, 0xffd35c][i % 3], Math.cos(a) * r, 1.42 + (i % 2) * .12, Math.sin(a) * r, { ws: 9, hs: 7 }); } g.ball(.32, .2, .32, 0x3fae6a, 0, 1.28, 0, { ws: 10, hs: 7 }); },
  longtable(g, o) { const w = o.w || 3.2, c = o.c || 0xffffff; g.box(w, .12, 1.4, WOOD2, 0, .66, 0, { rad: .04 }).box(w * .98, .05, .7, c, 0, .77, 0, { rad: .02 }); for (const x of [-w / 2 + .3, w / 2 - .3]) g.box(.2, .66, 1, WOOD2, x, 0, 0, { rad: .04 }); const n = Math.round(w / 1.1); for (let i = 0; i < n; i++) { const x = (i + .5) * w / n - w / 2; for (const s of [-1, 1]) g.cyl(.22, .16, .03, 0xffffff, x, .78, s * .46, { rs: 14 }).ball(.09, .06, .09, [0xff8f7a, 0x8fd14f, 0xffd35c][(i + s + 3) % 3], x, .84, s * .46, { ws: 8, hs: 6 }); } if (o.candles) for (let i = 0; i < 2; i++) F.candle(g, (i - .5) * w * .5, .82, 0); },
  candle(g, x = 0, y = 0, z = 0) { g.cyl(.12, .16, .05, 0xffd35c, x, y, z, { gloss: .8, rs: 12 }).cyl(.03, .03, .3, 0xffd35c, x, y, z, { gloss: .8, rs: 7 }).box(.5, .05, .05, 0xffd35c, x, y + .28, z, { rad: .02, gloss: .8 }); for (const d of [-.22, 0, .22]) g.cyl(.035, .035, .18, 0xfff6e6, x + d, y + .32, z, { rs: 7 }).ball(.035, .07, .035, 0xffb02f, x + d, y + .56, z, { glow: 1, ws: 7, hs: 6 }); },
  candelabra(g) { g.cyl(.24, .3, .08, 0xffd35c, 0, 0, 0, { gloss: .8 }).cyl(.05, .05, 1.1, 0xffd35c, 0, .05, 0, { gloss: .8, rs: 9 }); F.candle(g, 0, 1.1, 0); },
  vanity(g) { g.box(1.9, .1, .8, WHITE, 0, .68, 0, { rad: .04 }).box(.5, .68, .7, 0xffc6da, -.65, 0, 0).box(.5, .68, .7, 0xffc6da, .65, 0, 0).cyl(.52, .52, .06, 0xffd35c, 0, 1.35, -.3, { c: 1, r: [Math.PI / 2, 0, 0], rs: 28 }).cyl(.45, .45, .07, 0xbfe9ff, 0, 1.35, -.29, { c: 1, r: [Math.PI / 2, 0, 0], rs: 28, gloss: .8 }); for (let i = 0; i < 10; i++) { const a = i * .628; g.ball(.045, .045, .045, 0xfff3c4, Math.cos(a) * .52, 1.35 + Math.sin(a) * .52, -.25, { glow: .95, ws: 7, hs: 6 }); } g.cyl(.07, .07, .18, 0xff6fae, -.5, .78, .1, { rs: 10 }).cyl(.05, .05, .14, 0x7a56d8, .5, .78, .15, { rs: 10 }); },
  clothes(g, o) { const w = o.w || 3.4; g.box(w, .1, .8, 0xc9b4e8, 0, 0, 0, { rad: .03 }).box(w, .1, .8, 0xc9b4e8, 0, 1.95, 0, { rad: .03 }); for (const x of [-w / 2 + .05, w / 2 - .05]) g.box(.1, 2, .8, 0xc9b4e8, x, 0, 0, { rad: .03 }); g.cyl(.03, .03, w - .1, 0xffd35c, 0, 1.75, 0, { c: 1, r: [0, 0, Math.PI / 2], rs: 7, gloss: 1 }); const C = [0xff6fae, 0x7a56d8, 0x4fd0ff, 0xffd35c, 0xff7d4f, 0x57c98b, 0xffffff]; for (let i = 0; i < w / .26 - 1; i++) { const x = -w / 2 + .3 + i * .26; g.box(.17, .85 + (i % 3) * .12, .55, C[(i * 5) % 7], x, .8 - (i % 3) * .12, 0, { rad: .06 }); } for (let i = 0; i < w / .45 - 1; i++) g.ball(.1, .09, .2, C[(i * 3) % 7], -w / 2 + .35 + i * .45, .18, .1, { ws: 9, hs: 6 }); },
  /* ----- museum ----- */
  vitrine(g, o = {}) { const w = o.w || 1.5; g.box(w, .7, .95, o.c || 0x5b4a8c, 0, 0, 0, { rad: .04 }).box(w + .06, .08, 1, 0xffd35c, 0, .68, 0, { rad: .03, gloss: .5 }); const C = [0xffd35c, 0x7fe8ff, 0xff9fc0, 0x9ff0b8]; for (let i = 0; i < Math.round(w / .45); i++) { const x = -w / 2 + .3 + i * .42; i % 2 ? g.ball(.1, .13, .1, C[i % 4], x, .87, 0, { gloss: 1, ws: 9, hs: 7 }) : g.add(new THREE.ConeGeometry(.13, .24, 4), C[i % 4], { p: [x, .87, 0], gloss: 1 }); } for (const x of [-w / 2 + .02, w / 2 - .02]) for (const z of [-.45, .45]) g.box(.04, .5, .04, 0xdff4ff, x, .74, z, { rad: 0, glow: .3 }); for (const z of [-.45, .45]) g.box(w, .04, .04, 0xdff4ff, 0, 1.22, z, { rad: 0, glow: .3 }); for (const x of [-w / 2 + .02, w / 2 - .02]) g.box(.04, .04, .9, 0xdff4ff, x, 1.22, 0, { rad: 0, glow: .3 }); },
  trex(g) { const c = 0xf3e6c8, d = 0x4a3a40, B = (x0, y0, z0, x1, y1, z1, r) => { const v = new THREE.Vector3(x1 - x0, y1 - y0, z1 - z0), l = v.length(), e = new THREE.Euler().setFromQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), v.normalize())); g.cap(r, l, c, (x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2, { r: [e.x, e.y, e.z] }); };
    g.box(6, .22, 2.2, 0x6a5aa8, 0, 0, 0, { rad: .06 }).box(6.1, .06, 2.3, 0xffd35c, 0, .2, 0, { rad: .02, gloss: .5 }).box(1.2, .3, .06, 0xffffff, 0, .02, 1.12, { rad: .02 });
    for (let i = 0; i < 13; i++) { const t = i / 12, x = -2.8 + t * 4.4, y = 1.15 + Math.sin(t * 2.6 - .3) * .55 + (t > .85 ? (t - .85) * 2.6 : 0); g.ball(.13 + Math.sin(t * 3) * .05, .15, .13, c, x, y, 0, { ws: 8, hs: 6 }); } // spine
    for (let i = 0; i < 5; i++) for (const s of [-1, 1]) g.torus(.42 - Math.abs(i - 2) * .05, .045, c, -.1 + i * .27, 1.3, s * .04, { r: [0, Math.PI / 2, Math.PI], arc: Math.PI * 1.02, ts: 12 });
    g.ball(.4, .3, .27, c, 2.05, 2.1, 0).box(.85, .24, .4, c, 2.5, 1.98, 0, { rad: .1 }).box(.85, .12, .36, c, 2.42, 1.7, 0, { rad: .05, r: [0, 0, -.2] }); for (const s of [-1, 1]) { g.ball(.1, .11, .05, d, 2.15, 2.18, s * .23, { ws: 9, hs: 7 }); for (let i = 0; i < 6; i++) g.add(new THREE.ConeGeometry(.035, .14, 5), 0xffffff, { p: [2.2 + i * .13, 1.83, s * .17], r: [Math.PI, 0, 0] }); B(-.3, 1.35, s * .25, .1, .85, s * .5, .09); B(.1, .85, s * .5, -.25, .4, s * .5, .075); g.ball(.24, .07, .14, c, -.1, .3, s * .5, { ws: 9, hs: 6 }); B(1.1, 1.35, s * .25, 1.35, 1.1, s * .32, .045); B(1.35, 1.1, s * .32, 1.5, 1.22, s * .32, .035); } },
  sarco(g, o = {}) { const a = o.c || 0xffc21f, b = 0x3f62e0; g.lathe([[0, 0], [.42, 0], [.5, .5], [.55, 1.15], [.4, 1.45], [.36, 1.7], [.3, 1.92], [0, 2]], a, 0, 0, 0, { rs: 18, gloss: .6, s: [1, 1, .62], paint: (x, y) => y > .15 && y < 1.1 && Math.sin(y * 22) > .2 ? b : a }).ball(.24, .26, .1, 0xffe0a0, 0, 1.62, .24, { ws: 14, hs: 10 }); for (const s of [-1, 1]) g.ball(.05, .035, .03, 0x1b1530, s * .09, 1.66, .335, { ws: 8, hs: 6 }).cap(.06, .4, 0xffe08a, s * .2, 1.1, .33, { r: [0, 0, s * .9] }).box(.12, .5, .16, b, s * .28, 1.4, .16, { rad: .03 }); g.box(.07, .22, .08, 0xffd35c, 0, 1.28, .34, { rad: .02 }); },
  pyramid(g) { for (let i = 0; i < 5; i++) g.box(2.2 - i * .42, .34, 2.2 - i * .42, i % 2 ? 0xe8c27a : 0xf2cf8a, 0, i * .32, 0, { rad: .03 }); g.add(new THREE.ConeGeometry(.24, .32, 4), 0xffd35c, { p: [0, 1.76, 0], r: [0, Math.PI / 4, 0], gloss: 1 }); },
  armor(g) { const c = 0xb9c6e6, o = { gloss: .9 }; g.box(.85, .16, .7, 0x5b3a5c, 0, 0, 0, { rad: .04 }).ball(.3, .34, .22, c, 0, 1.12, 0, o).cyl(.2, .28, .24, c, 0, .74, 0, o).ball(.2, .23, .2, c, 0, 1.62, 0, o).box(.26, .05, .1, 0x1b1530, 0, 1.6, .15, { rad: .02 }).ball(.05, .2, .16, 0xe8433f, 0, 1.92, -.06, { ws: 9, hs: 7 }); for (const s of [-1, 1]) g.cap(.09, .42, c, s * .13, .46, 0, o).ball(.11, .08, .17, c, s * .13, .2, .06, o).ball(.15, .13, .15, c, s * .34, 1.32, 0, o).cap(.075, .36, c, s * .38, 1.04, .06, { ...o, r: [-.3, 0, 0] }); g.cyl(.025, .025, 1.9, WOOD2, .48, .12, .22, { rs: 7 }).add(new THREE.ConeGeometry(.08, .26, 4), 0xe6edff, { p: [.48, 2.12, .22], gloss: 1 }); },
  column(g, o = {}) { const c = o.c || 0xf5efe4; g.box(.8, .16, .8, c, 0, 0, 0, { rad: .03 }).cyl(.26, .3, 1.8, c, 0, .14, 0, { rs: 12 }).box(.76, .14, .76, c, 0, 1.92, 0, { rad: .03 }); },
  rope(g, o) { const w = o.w || 2; for (const x of [-w / 2, w / 2]) g.cyl(.16, .2, .05, 0xffd35c, x, 0, 0, { gloss: .8 }).cyl(.04, .04, .75, 0xffd35c, x, .03, 0, { gloss: .8, rs: 8 }).ball(.07, .07, .07, 0xffd35c, x, .82, 0, { gloss: 1, ws: 9, hs: 7 }); for (let i = 0; i < 8; i++) { const t = (i + .5) / 8, y = .7 - Math.sin(t * Math.PI) * .2; g.cap(.035, w / 8 * .85, 0xd8385c, -w / 2 + t * w, y, 0, { r: [0, 0, Math.PI / 2 - Math.cos(t * Math.PI) * .45] }); } },
  rocket(g) { g.cyl(1, 1.05, .16, 0x5b4a8c, 0, 0, 0, { rs: 28 }).lathe([[0, .4], [.34, .42], [.52, .9], [.52, 1.4], [.36, 2], [.12, 2.42], [0, 2.5]], 0xffffff, 0, 0, 0, { rs: 24, gloss: .5, paint: (x, y) => y > 1.95 || (y > .62 && y < .78) ? 0xff5c4a : 0xffffff }).cyl(.2, .2, .1, 0x6fd6ff, 0, 1.42, .5, { c: 1, r: [Math.PI / 2, 0, 0], glow: .6 }).torus(.2, .045, 0xffd35c, 0, 1.42, .53, {}); for (let i = 0; i < 3; i++) { const a = i * 2.094 + .5; g.box(.1, .75, .5, 0xff5c4a, Math.sin(a) * .62, .16, Math.cos(a) * .62, { rad: .04, r: [0, a, 0] }); } g.cyl(.3, .22, .2, 0x3a3560, 0, .22, 0); },
  planet(g, o = {}) { const c = o.c || 0xff9f5c; g.cyl(.3, .4, .5, 0x5b4a8c, 0, 0, 0).cyl(.04, .04, .4, 0xffd35c, 0, .48, 0, { rs: 7 }).ball(.45, .45, .45, c, 0, 1.2, 0, { ws: 24, hs: 18, gloss: .2, paint: (x, y) => Math.sin(y * 17) > .1 ? c : 0xffd9a0 }); if (o.ring) g.torus(.68, .055, 0xffe08a, 0, 1.2, 0, { r: [1.3, .25, 0], ts: 30, s: [1, 1, .4] }); },
  rover(g) { g.box(1.5, .3, .9, 0xffffff, 0, .34, 0, { rad: .08 }).box(1.3, .06, .8, 0xffd35c, 0, .63, 0, { rad: .02, gloss: .7 }).cyl(.04, .04, .6, 0x8fa0d0, .45, .66, 0, { rs: 7 }).box(.3, .2, .22, 0x3a3560, .45, 1.22, 0, { rad: .05 }).ball(.06, .06, .04, 0x7fe8ff, .45, 1.32, .12, { glow: 1, ws: 8, hs: 6 }).box(.7, .03, .8, 0x4f86ff, -.4, .86, 0, { rad: 0, gloss: .6, r: [0, 0, .2] }); for (const x of [-.55, 0, .55]) for (const z of [-.5, .5]) g.cyl(.2, .2, .14, 0x3a3560, x, .2, z, { c: 1, r: [Math.PI / 2, 0, 0], rs: 14 }); },
  bench(g, o = {}) { g.box(2, .16, .7, o.c || 0xc23a5a, 0, .36, 0, { rad: .07 }); for (const x of [-.8, .8]) g.box(.12, .36, .6, WOOD2, x, 0, 0, { rad: .02 }); },
  infodesk(g) { g.box(2.6, .9, .9, 0x5b4a8c, 0, 0, 0, { rad: .1 }).box(2.8, .1, 1.1, 0xf5efe4, 0, .88, 0, { rad: .04 }).ball(.22, .22, .06, 0x6fd6ff, 0, .5, .45, { ws: 14, hs: 10 }).box(.06, .16, .04, 0xffffff, 0, .38, .5, { rad: 0 }).ball(.035, .035, .03, 0xffffff, 0, .6, .5, { ws: 7, hs: 5 }).box(.5, .03, .36, 0xffd35c, -.8, .98, 0, { rad: 0, r: [0, .3, 0] }).box(.5, .34, .06, 0x2c2a44, .7, .98, -.1, { rad: .03 }).box(.42, .26, .06, 0x7fe8ff, .7, 1.02, -.07, { rad: .02, glow: .8 }); },
  weapons(g) { g.box(2.4, .12, 1.1, WOOD2, 0, .62, 0, { rad: .03 }).box(2.2, .04, .9, 0xc23a5a, 0, .73, 0, { rad: .01 }); for (const x of [-1, 1]) g.box(.14, .62, .9, WOOD2, x, 0, 0); g.ball(.3, .06, .34, 0x4f86ff, -.65, .8, 0, { ws: 14, hs: 8 }).ball(.12, .05, .14, 0xffd35c, -.65, .86, 0, { gloss: 1 }).box(.95, .03, .1, 0xe6edff, .4, .78, -.15, { rad: .01, gloss: 1, r: [0, .2, 0] }).box(.08, .05, .34, 0xffd35c, -.02, .78, -.06, { rad: .02, gloss: 1, r: [0, .2, 0] }); },
  /* ----- palace ----- */
  throne(g) { const o = { gloss: .8 }; g.box(2.2, .2, 1.8, 0xb02f55, 0, 0, .1, { rad: .05 }).box(1.2, .5, 1, 0xffbe1a, 0, .18, 0, { ...o, rad: .08 }).box(1.02, .16, .85, 0xd8385c, 0, .62, .05, { rad: .07 }).box(1.3, 1.9, .22, 0xffbe1a, 0, .2, -.45, { ...o, rad: .1 }).box(.95, 1.2, .1, 0xd8385c, 0, .75, -.32, { rad: .05 }); for (const s of [-1, 1]) g.box(.2, .5, .95, 0xffbe1a, s * .6, .6, 0, { ...o, rad: .08 }).ball(.13, .13, .13, 0xffe08a, s * .6, 1.12, .42, o).ball(.14, .14, .14, 0xffe08a, s * .55, 2.16, -.45, o); g.ball(.2, .2, .1, 0x8a2fc0, 0, 2.2, -.42, { gloss: 1.2 }); },
  poster(g, o = {}) { F.bed(g, { c: [0x7a2fb0, 0xffd35c, 0xb184ea] }); for (const x of [-1.45, 1.45]) for (const z of [-1.95, 1.95]) g.cyl(.08, .08, 1.95, 0xffd35c, x, 0, z, { rs: 9, gloss: .6 }).ball(.13, .13, .13, 0xffe08a, x, 2.02, z, { gloss: .8, ws: 9, hs: 7 }); g.box(3.1, .28, .12, 0xb02f55, 0, 1.72, -1.95, { rad: .04 }); for (const x of [-1.45, 1.45]) g.box(.12, .28, 3.9, 0xb02f55, x, 1.72, 0, { rad: .04 }); },
  goldpile(g) { const o = { gloss: 1 }; for (let i = 0; i < 7; i++) g.cyl(1.08 - i * .155, 1.14 - i * .15, .13, i % 2 ? 0xffc21f : 0xffb00f, 0, i * .115, 0, { ...o, rs: 16, s: [1, 1, .68] }); for (let i = 0; i < 46; i++) { const a = i * 2.4, r = Math.sqrt(i / 46) * 1.15, y = Math.max(.03, .84 - r * .74); g.cyl(.12, .12, .035, i % 3 ? 0xffe07a : 0xff9f1c, Math.cos(a) * r, y, Math.sin(a) * r * .7, { ...o, rs: 10, r: [Math.sin(a) * .7 + rnd(-.3, .3), 0, -Math.cos(a) * .7 + rnd(-.3, .3)] }); } for (let i = 0; i < 5; i++) { const a = i * 1.3 + .4; g.ball(.1, .1, .1, [0xff4f7d, 0x4fd0ff, 0x7ff0a0][i % 3], Math.cos(a) * .5, .58, Math.sin(a) * .34 + .08, { ...o, ws: 6, hs: 4 }); } },
  chest(g) { g.box(1.3, .5, .85, WOOD2, 0, 0, 0, { rad: .06 }).cyl(.43, .43, 1.3, WOOD, 0, .72, -.28, { c: 1, r: [0, 0, Math.PI / 2], rs: 18 }).box(1.1, .2, .65, 0xffbe1a, 0, .4, .05, { gloss: 1, rad: .08 }); for (const x of [-.45, .45]) g.box(.12, .54, .9, 0xffd35c, x, 0, 0, { rad: .03, gloss: .7 }); g.box(.2, .22, .06, 0xffd35c, 0, .26, .44, { rad: .03, gloss: 1 }); for (let i = 0; i < 6; i++) g.ball(.08, .08, .08, [0xff4f7d, 0x4fd0ff, 0x7ff0a0][i % 3], -.4 + i * .16, .62, .15 + (i % 2) * .1, { gloss: 1, ws: 6, hs: 4 }); },
  banner(g, c = 0x8a2fc0) { g.box(1.1, 1.35, .05, c, 0, .4, 0, { rad: .02 }).box(1.25, .08, .1, 0xffd35c, 0, 1.72, 0, { rad: .03, gloss: .6 }).ball(.24, .24, .03, 0xffd35c, 0, 1.12, .03, { gloss: .5, ws: 12, hs: 8 }).box(.9, .06, .06, 0xffd35c, 0, .5, .01, { rad: .01 }); },
  /* ----- the forest den ----- */
  stump(g) { // a huge hollow tree with a door and windows
    const c = 0x9a6442, d = 0x7a4c34; g.lathe([[2.5, 0], [2.05, .35], [1.85, 1.2], [1.8, 2.6], [1.95, 3.3], [1.7, 3.45], [0, 3.3]], c, 0, 0, 0, { rs: 26, paint: (x, y, z) => Math.sin(Math.atan2(z, x) * 13 + Math.sin(y * 3) * .6) > .35 ? d : c }).cyl(1.6, 1.6, .06, 0xe8c08a, 0, 3.36, 0, { rs: 26 }).torus(1, .05, 0xc99a62, 0, 3.42, 0, { r: [Math.PI / 2, 0, 0], ts: 28 }).torus(.5, .05, 0xc99a62, 0, 3.42, 0, { r: [Math.PI / 2, 0, 0] });
    for (const a of [.15, .8, 2.35, 3, 4.2, 5.2]) { g.cap(.3, 1, c, Math.cos(a) * 2.35, .1, Math.sin(a) * 2.35, { r: [0, -a, Math.PI / 2 - .3] }); }
    g.cyl(.78, .78, .3, d, 0, .95, 1.78, { c: 1, r: [Math.PI / 2, 0, 0], rs: 26 }).cyl(.66, .66, .34, 0x2fa56a, 0, .95, 1.8, { c: 1, r: [Math.PI / 2, 0, 0], rs: 26 }).ball(.07, .07, .07, 0xffd35c, .38, .95, 2, { gloss: 1, ws: 9, hs: 7 }).cyl(.16, .16, .36, 0xffe9a0, 0, 1.2, 1.81, { c: 1, r: [Math.PI / 2, 0, 0], glow: 1 });
    for (const s of [-1, 1]) g.cyl(.36, .36, .3, d, s * 1.12, 2.15, 1.42, { c: 1, r: [Math.PI / 2, 0, 0], rs: 20 }).cyl(.28, .28, .34, 0xffdf8a, s * 1.12, 2.15, 1.43, { c: 1, r: [Math.PI / 2, 0, 0], rs: 20, glow: .95 }).box(.05, .56, .36, d, s * 1.12, 1.87, 1.44, { rad: 0 }); g.cyl(.2, .2, .9, 0x8a93c9, -.9, 3.3, -.3).cyl(.3, .3, .1, 0x5b6a9c, -.9, 4.2, -.3);
    for (const [x, z, r] of [[1, 3.55, .8], [-1.5, 3.5, .6], [.2, 3.7, .7]]) g.ball(r, r * .6, r, 0x45b585, x, z, -.7, { ws: 12, hs: 9 }); for (const [x, y, z] of [[1.9, .6, 1.2], [-2, .5, 1.1], [2.1, 1.3, .5]]) g.cyl(.08, .06, .2, 0xfff1dc, x, y, z, { rs: 9 }).ball(.22, .12, .22, 0xff6a5c, x, y + .24, z, { ws: 12, hs: 8 });
  },
  campfire(g) { for (let i = 0; i < 9; i++) { const a = i * .698; g.ball(.19, .14, .17, 0x8a93b8, Math.cos(a) * .66, .08, Math.sin(a) * .66, { ws: 8, hs: 6 }); } for (let i = 0; i < 4; i++) g.cap(.09, .75, WOOD2, 0, .2, 0, { r: [Math.PI / 2 - .25, i * 1.57 + .4, 0] }); for (const [x, y, z, s, c] of [[0, .55, 0, .34, 0xff7a2f], [.16, .42, .1, .22, 0xffa93c], [-.16, .44, .08, .24, 0xffa93c], [0, .42, .18, .2, 0xffe25c]]) g.ball(s * .7, s * 1.35, s * .7, c, x, y, z, { glow: 1, ws: 10, hs: 9 }); },
  logseat(g) { g.cyl(.3, .3, 1.6, 0x8a5a3c, 0, .3, 0, { c: 1, r: [0, 0, Math.PI / 2], rs: 14 }).cyl(.25, .25, 1.63, 0xe8c08a, 0, .3, 0, { c: 1, r: [0, 0, Math.PI / 2], rs: 14 }); },
  hottub(g) { g.cyl(1.15, 1.05, .85, WOOD, 0, 0, 0, { rs: 24, paint: (x, y, z) => Math.sin(Math.atan2(z, x) * 20) > 0 ? WOOD : WOOD2 }).torus(1.12, .05, 0x6f7a9c, 0, .25, 0, { r: [Math.PI / 2, 0, 0], ts: 28 }).torus(1.14, .05, 0x6f7a9c, 0, .65, 0, { r: [Math.PI / 2, 0, 0], ts: 28 }).cyl(.98, .98, .05, 0x5fd0ee, 0, .82, 0, { rs: 24, glow: .4, water: 1 }); for (let i = 0; i < 9; i++) { const a = i * 2.4, r = .25 + (i % 3) * .25; g.ball(.13, .09, .13, 0xffffff, Math.cos(a) * r, .88, Math.sin(a) * r, { ws: 8, hs: 6 }); } g.ball(.17, .11, .14, 0xffd21f, .35, .95, .4, { ws: 10, hs: 8 }).ball(.09, .09, .09, 0xffd21f, .35, 1.09, .5, { ws: 9, hs: 7 }); },
  bigtv(g) { g.box(1.6, .4, .6, 0xd9a566, 0, 0, 0, { rad: .03 }).box(2, 1.2, .16, 0x2a2440, 0, .5, 0, { rad: .06 }).box(1.8, 1, .1, 0x6fd6ff, 0, .6, .06, { rad: .03, glow: .85 }).ball(.3, .26, .03, 0x98a1ba, 0, 1.1, .12, { glow: .85 }).ball(.22, .09, .03, 0x2c2740, 0, 1.13, .14, { glow: .85 }); for (const s of [-1, 1]) g.ball(.05, .05, .02, 0xffffff, s * .1, 1.13, .165, { glow: 1, ws: 8, hs: 6 }).ball(.09, .09, .03, 0x98a1ba, s * .22, 1.36, .11, { glow: .85, ws: 9, hs: 7 }).cyl(.02, .02, .5, 0xdfe7f5, s * .2, 1.6, 0, { r: [0, 0, -s * .5], rs: 6 }); },
  veggies(g) { g.box(2.2, .14, 1.4, 0x6b4636, 0, 0, 0, { rad: .05 }); for (let i = 0; i < 4; i++) for (let j = 0; j < 2; j++) { const x = -.8 + i * .53, z = -.32 + j * .64; (i + j) % 2 ? g.ball(.2, .16, .2, 0xff8a2a, x, .26, z, { ws: 12, hs: 8 }).cyl(.03, .03, .1, 0x3fae6a, x, .4, z, { rs: 6 }) : g.ball(.18, .15, .18, 0x57c37c, x, .24, z, { ws: 10, hs: 7 }).ball(.1, .1, .1, 0x8fe0a0, x, .34, z, { ws: 8, hs: 6 }); } },
  slide(g) { g.box(.9, .1, .9, WOOD, 0, 1.7, -1, { rad: .03 }); for (const x of [-.4, .4]) for (const z of [-1.4, -.6]) g.cyl(.06, .06, 1.75, WOOD2, x, 0, z, { rs: 8 }); g.box(.8, .08, 2.6, 0xff6fae, 0, .85, .45, { rad: .03, r: [.7, 0, 0] }); for (const s of [-1, 1]) g.box(.08, .24, 2.6, 0xffd35c, s * .4, .85, .45, { rad: .03, r: [.7, 0, 0] }); g.add(new THREE.ConeGeometry(.85, .7, 4), 0x6fd6ff, { p: [0, 2.9, -1], r: [0, Math.PI / 4, 0] }); for (const x of [-.4, .4]) for (const z of [-1.4, -.6]) g.cyl(.04, .04, .9, WOOD2, x, 1.75, z, { rs: 6 }); for (let i = 0; i < 4; i++) g.box(.6, .06, .08, WOOD, 0, .3 + i * .38, -1.5, { rad: .02 }); },
  statue(g) { const o = { gloss: 1.1 }, c = 0xffbe1a; g.box(1.3, .5, 1.3, 0xf5efe4, 0, 0, 0, { rad: .05 }).ball(.38, .44, .33, c, 0, .95, 0, o).ball(.48, .42, .42, c, 0, 1.6, .02, o).ball(.16, .12, .16, 0xffe08a, 0, 1.5, .4, o).ball(.06, .05, .05, 0x7a4300, 0, 1.55, .55, o); for (const s of [-1, 1]) g.ball(.15, .17, .07, c, s * .32, 1.95, 0, o).ball(.15, .1, .05, 0xc27a00, s * .18, 1.65, .39, o).ball(.05, .06, .03, 0xffffff, s * .18, 1.65, .44, { glow: .6 }).cap(.09, .5, c, s * .5, 1.35, .05, { ...o, r: [0, 0, s * 2.6] }); },
};
