// The ten things to steal and the legendary one.
import * as THREE from 'three';
import { Geo } from './geo.js';

const star = (g, x, y, z, s, c) => { const sh = new THREE.Shape(); for (let i = 0; i < 10; i++) { const a = i * Math.PI / 5 + Math.PI / 2, r = i % 2 ? s * .45 : s; i ? sh.lineTo(Math.cos(a) * r, Math.sin(a) * r) : sh.moveTo(Math.cos(a) * r, Math.sin(a) * r); } g.add(new THREE.ExtrudeGeometry(sh, { depth: .04, bevelEnabled: false }), c, { p: [x, y, z], gloss: .5 }); };

// h = thickness in the pile, w = weight
export const LOOT = {
  duck: { name: 'Rubber duck', value: 10, w: .5, h: .5, squeak: 1, build(g) {
    g.ball(.34, .24, .28, 0xffd21f, 0, .22, 0, { gloss: .5 }).ball(.12, .12, .14, 0xffd21f, 0, .32, -.32, { r: [.6, 0, 0], gloss: .4 }).ball(.21, .2, .2, 0xffd21f, 0, .52, .12, { gloss: .5 }).ball(.12, .045, .13, 0xff7a2f, 0, .49, .32).ball(.07, .16, .2, 0xffbd14, .29, .25, -.03).ball(.07, .16, .2, 0xffbd14, -.29, .25, -.03);
    for (const s of [-1, 1]) g.ball(.055, .065, .03, 0x1b1530, s * .1, .57, .29, { ws: 10, hs: 8, gloss: 1 }).ball(.02, .02, .02, 0xffffff, s * .1 + .02, .6, .315, { ws: 6, hs: 5, glow: 1 }); } },
  pizza: { name: 'Pizza', value: 15, w: 1, h: .16, build(g) {
    g.cyl(.56, .5, .09, 0xd98b3a, 0, 0, 0, { rs: 28 }).torus(.51, .065, 0xe8a04c, 0, .1, 0, { r: [Math.PI / 2, 0, 0], ts: 28 }).cyl(.49, .49, .04, 0xffd257, 0, .08, 0, { rs: 28 });
    for (let i = 0; i < 8; i++) { const a = i * 2.4, r = .1 + (i % 4) * .1; g.cyl(.085, .085, .025, 0xd63e2e, Math.cos(a) * r, .12, Math.sin(a) * r, { rs: 12 }); if (i < 6) g.ball(.035, .012, .05, 0x49a84f, Math.cos(a + 1) * r * 1.2, .13, Math.sin(a + 1) * r * 1.2, { ws: 6, hs: 5 }); } } },
  teddy: { name: 'Teddy bear', value: 20, w: 1, h: .74, build(g) {
    const b = 0xc47f45, l = 0xf0c48c; g.ball(.27, .28, .24, b, 0, .27, 0).ball(.17, .19, .08, l, 0, .27, .19).ball(.25, .23, .22, b, 0, .66, .02).ball(.11, .09, .09, l, 0, .6, .22).ball(.045, .035, .03, 0x2a1a20, 0, .64, .31, { ws: 8, hs: 6, gloss: 1 });
    for (const s of [-1, 1]) g.ball(.1, .1, .06, b, s * .2, .84, 0).ball(.06, .06, .03, l, s * .2, .84, .05).ball(.035, .04, .02, 0x2a1a20, s * .09, .71, .225, { ws: 8, hs: 6, gloss: 1 }).ball(.1, .1, .17, b, s * .19, .1, .22).ball(.07, .07, .03, l, s * .19, .1, .38).ball(.08, .16, .09, b, s * .28, .36, .08, { r: [0, 0, s * .6] });
    g.ball(.09, .06, .04, 0xe8483f, -.07, .46, .22, { r: [0, 0, .5] }).ball(.09, .06, .04, 0xe8483f, .07, .46, .22, { r: [0, 0, -.5] }); } },
  toaster: { name: 'Toaster', value: 25, w: 2, h: .52, build(g) {
    g.box(.82, .46, .5, 0xe85d4a, 0, .05, 0, { rad: .13, gloss: .6 }).box(.86, .08, .54, 0xeaf0fa, 0, 0, 0, { rad: .03, gloss: .6 }).box(.6, .03, .1, 0x3a2438, 0, .495, -.1, { rad: 0 }).box(.6, .03, .1, 0x3a2438, 0, .495, .1, { rad: 0 }).box(.44, .22, .07, 0xe8b06a, 0, .42, -.1, { rad: .03 }).box(.44, .22, .07, 0xe8b06a, 0, .4, .1, { rad: .03 }).box(.1, .07, .1, 0x2a2438, .45, .3, 0).cyl(.06, .06, .04, 0xeaf0fa, -.2, .22, .26, { c: 1, r: [Math.PI / 2, 0, 0], gloss: .5 }); } },
  fish: { name: 'Goldfish', value: 35, w: 2.5, h: .62, build(g) {
    g.ball(.4, .34, .4, 0x7fd0f5, 0, .33, 0, { gloss: 1, ws: 24, hs: 18, paint: (x, y) => y > .5 ? 0xd4f2ff : y < .1 ? 0xf5dc9a : 0x6cc3ee }).torus(.26, .04, 0xeafaff, 0, .6, 0, { r: [Math.PI / 2, 0, 0], gloss: 1 }).cyl(.24, .24, .02, 0x9fe2ff, 0, .59, 0, { glow: .4 });
    g.ball(.17, .12, .06, 0xff8a2a, 0, .32, .37, { glow: .35 }).add(new THREE.ConeGeometry(.1, .15, 8), 0xff6a1f, { p: [-.2, .32, .35], r: [0, 0, -Math.PI / 2], s: [1, 1, .4], glow: .35 }).ball(.032, .04, .02, 0x1b1530, .09, .35, .43, { ws: 8, hs: 6 });
    g.ball(.03, .03, .02, 0xffffff, .2, .48, .33, { ws: 6, hs: 5, glow: 1 }).ball(.022, .022, .02, 0xffffff, .16, .55, .31, { ws: 6, hs: 5, glow: 1 }).ball(.17, .12, .06, 0xff8a2a, 0, .32, -.37, { glow: .35 }); } },
  guitar: { name: 'Guitar', value: 45, w: 2.5, h: .24, wide: 1, build(g) {
    g.cyl(.36, .36, .18, 0xe8823a, -.42, .02, 0, { rs: 26, gloss: .4 }).cyl(.28, .28, .18, 0xe8823a, .02, .02, 0, { rs: 26, gloss: .4 }).cyl(.33, .33, .02, 0xffb864, -.42, .195, 0, { rs: 26 }).cyl(.25, .25, .02, 0xffb864, .02, .195, 0, { rs: 26 }).cyl(.11, .11, .02, 0x3a1c18, -.12, .212, 0).box(.06, .04, .3, 0x5d3524, -.52, .21, 0, { rad: .01 }).box(.8, .08, .11, 0x5d3524, .5, .17, 0, { rad: .02 }).box(.26, .07, .19, 0x3a1c18, 1, .17, 0, { rad: .03 });
    for (const z of [-.03, 0, .03]) g.box(1.45, .01, .008, 0xfff4d0, .22, .265, z, { rad: 0, glow: .3 }); for (const x of [.93, 1.05]) for (const z of [-.12, .12]) g.ball(.035, .035, .035, 0xffe08a, x, .2, z, { ws: 6, hs: 5 }); } },
  vase: { name: 'Fancy vase', value: 55, w: 2.5, h: .8, build(g) {
    g.lathe([[0, 0], [.2, 0], [.22, .05], [.3, .2], [.34, .36], [.28, .52], [.15, .64], [.13, .7], [.2, .8], [.17, .8], [.1, .7]], 0xffffff, 0, 0, 0, { gloss: .8, rs: 32, paint: (x, y, z) => { const a = Math.atan2(z, x); return y < .06 || (y > .12 && y < .17) || y > .74 ? 0x3f62e0 : y > .24 && y < .5 && Math.sin(a * 5) > .2 ? 0x5b80f5 : 0xffffff; } });
    for (let i = 0; i < 5; i++) { const a = i * 1.2566; g.ball(.07, .1, .02, 0x3f62e0, Math.cos(a) * .34, .36, Math.sin(a) * .34, { r: [0, Math.PI / 2 - a, 0], ws: 8, hs: 6 }); } } },
  trophy: { name: 'Bowling trophy', value: 70, w: 3, h: .92, build(g) {
    const o = { gloss: 1 }; g.box(.5, .2, .5, 0x7a4326, 0, 0, 0).box(.3, .1, .02, 0xffe08a, 0, .05, .255, { rad: 0 }).cyl(.06, .16, .2, 0xffc21f, 0, .2, 0, o).lathe([[0, .38], [.1, .4], [.24, .52], [.3, .72], [.31, .92], [.27, .92], [.24, .72], [0, .55]], 0xffc21f, 0, 0, 0, { gloss: 1 });
    for (const s of [-1, 1]) g.torus(.14, .035, 0xffc21f, s * .33, .72, 0, o); star(g, 0, .72, .27, .13, 0xffffff); } },
  painting: { name: 'Famous painting', value: 90, w: 3, h: .18, wide: 1, build(g) {
    g.box(1.15, .1, .9, 0xe8a81f, 0, 0, 0, { rad: .04, gloss: .7 }).box(1, .06, .75, 0xffcf4a, 0, .07, 0, { rad: .02, gloss: .5 }).box(.86, .02, .6, 0x2f6f8f, 0, .125, 0, { rad: 0 });
    g.ball(.26, .02, .16, 0x3b2a4a, 0, .15, .2).ball(.17, .02, .2, 0x9aa2b5, 0, .16, -.02).ball(.16, .02, .06, 0x2a2438, 0, .175, -.05).ball(.09, .02, .07, 0xf5efe4, 0, .178, .08).ball(.03, .02, .02, 0x1b1530, 0, .195, .05);
    for (const s of [-1, 1]) g.ball(.05, .02, .06, 0x9aa2b5, s * .13, .155, -.2).ball(.03, .02, .03, 0xffffff, s * .07, .19, -.05, { glow: .5 }).ball(.013, .02, .015, 0x1b1530, s * .065, .2, -.045); } },
  tv: { name: 'Big TV', value: 120, w: 5, h: .84, wide: 1, build(g) {
    g.box(1.15, .78, .6, 0x9a5a3a, 0, .06, 0, { rad: .1 }).box(.8, .6, .06, 0x2a2140, -.13, .15, .29, { rad: .05 }).box(.72, .52, .06, 0x4fd0ff, -.13, .19, .3, { rad: .05, glow: .8, paint: (x, y) => { const k = Math.floor((x + .6) / .13); return [0xffe45c, 0x5ce1ff, 0x6ff08a, 0xff7ac0, 0xff6a5c, 0x6f8cff][((k % 6) + 6) % 6]; } });
    for (let i = 0; i < 6; i++) g.box(.12, .5, .02, [0xffe45c, 0x5ce1ff, 0x6ff08a, 0xff7ac0, 0xff6a5c, 0x6f8cff][i], -.43 + i * .12, .2, .325, { rad: 0, glow: .85 });
    g.cyl(.065, .065, .06, 0xffe08a, .42, .62, .31, { c: 1, r: [Math.PI / 2, 0, 0] }).cyl(.065, .065, .06, 0xffe08a, .42, .45, .31, { c: 1, r: [Math.PI / 2, 0, 0] }).box(.16, .16, .03, 0x5d3524, .42, .16, .3, { rad: .01 });
    for (const s of [-1, 1]) g.cyl(.014, .014, .42, 0xdfe7f5, s * .13, 1, 0, { c: 1, r: [0, 0, -s * .5], rs: 6 }).ball(.035, .035, .035, 0xff5c4a, s * .23, 1.18, 0, { ws: 8, hs: 6 }).box(.1, .06, .4, 0x3a2438, s * .4, 0, 0); } },
  toilet: { name: 'GOLDEN TOILET', value: 600, w: 30, h: 1.02, legendary: 1, build(g) {
    const c = 0xffb800, o = { gloss: 1.2 };
    g.lathe([[0, 0], [.34, 0], [.36, .06], [.24, .14], [.22, .26], [.34, .42], [.42, .52], [.42, .58], [.3, .58], [.24, .46], [0, .4]], c, 0, 0, .12, { ...o, rs: 28 }).ball(.27, .02, .27, 0x7fe0ff, 0, .5, .12, { glow: .4 }).torus(.36, .065, 0xffd94a, 0, .6, .12, { ...o, r: [Math.PI / 2, 0, 0], ts: 28 });
    g.box(.86, .56, .3, c, 0, .42, -.36, { ...o, rad: .1 }).box(.94, .1, .38, 0xffd94a, 0, .96, -.36, { ...o, rad: .04 }).cyl(.4, .4, .06, 0xffd94a, 0, .84, -.15, { ...o, r: [Math.PI / 2 - .12, 0, 0], c: 1, rs: 28 }).cap(.03, .1, 0xffffff, .3, .88, -.18, { r: [0, 0, Math.PI / 2], gloss: 1 });
    g.ball(.07, .08, .05, 0xff4f7d, 0, .77, -.1, { gloss: 1.5, ws: 8, hs: 5 }); } },
};
export const TYPES = Object.keys(LOOT);
export const NORMAL = TYPES.filter(t => !LOOT[t].legendary);

const geos = {};
export function lootMesh(type) {
  const g = new Geo(2); let m;
  if (!geos[type]) { LOOT[type].build(g); m = g.mesh(2); geos[type] = m.geometry; return m; }
  g.add(new THREE.BoxGeometry(.1, .1, .1), 0); m = g.mesh(2); m.geometry = m.userData.outline.geometry = geos[type]; return m;
}
