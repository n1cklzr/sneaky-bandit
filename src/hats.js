// Hats for the raccoon. Each is built around the top of the head (y = 0 is where it touches the fur).
import * as THREE from 'three';
import { Geo } from './geo.js';
// a red creeper leaf: five jagged leaflets on one stem. [angle, length, width, fold, colour, shine]
const LEAFLETS = [[3.02, .62, .6, .12, 0xa01228, .5], [2.12, .58, .68, .06, 0x7c0a1e, .12], [1.3, .58, .54, .22, 0xc01426, .22], [.42, .57, .5, .28, 0xa81c34, .6], [-.44, .6, .62, .14, 0xcc1022, .35]];
export function leaf(g, y = 0, k = 1, tilt = -.5) {
  const U = 20, V = [-1, -.75, -.45, -.13, -.055, 0, .055, .13, .45, .75, 1], W = V.length, c = new THREE.Color(), to = (hex, a) => c.lerp(new THREE.Color(hex), a), M = new THREE.Matrix4().makeRotationX(tilt).setPosition(0, y, 0);
  LEAFLETS.forEach(([a, len, wide, fold, col, shine], n) => {
    const pos = [], idx = [], cols = [], ca = Math.cos(a), sa = Math.sin(a);
    for (const back of [0, 1]) for (let i = 0; i <= U; i++) for (let j = 0; j < W; j++) {
      const u = i / U, v = V[j], tooth = u > .22 && u < .97 ? (i % 2 ? 1.07 : .93) : 1, w = len * wide * .5 * (Math.pow(Math.sin(Math.PI * Math.pow(u, 1.08)), .95) * (1 - .4 * Math.max(0, u - .6) / .4) + .05 * (1 - u)) * (Math.abs(v) === 1 ? tooth : 1), l = u * len, bend = Math.sin(u * 2.6 + n) * .05 * len - u * u * .1 * len, rim = Math.abs(v) === 1 ? .5 : 1;
      const px = l + Math.abs(v) * w * .16 * (i % 2), py = v * w * (1 - fold * .25), pz = Math.abs(v) * w * fold + bend + [0, .07, 0, .06, .02][n] - back * .03 * rim; pos.push((px * ca - py * sa) * k, (px * sa + py * ca) * k, pz * k);
      c.set(col); if (Math.abs(v) < .1) to(0xf08a96, .5 * (1 - u * .5)); else { if (i % 4 === 1) to(0xe86472, .2); if (v > 0) to(0xf07c8a, shine * Math.sin(u * Math.PI) * .6 * (1 - Math.abs(v - .4))); to(0x5e0c1c, .3 * Math.pow(Math.abs(v), 3)); } if (back) to(0xc05a68, .3); if (u < .12) to(0x7a1020, .4); cols.push(c.getHex());
    }
    const N = (U + 1) * W, q = (A, B, C, D) => idx.push(A, B, C, B, D, C); for (let i = 0; i < U; i++) { for (let j = 0; j < W - 1; j++) { const A = i * W + j; q(A, A + W, A + 1, A + W + 1); q(N + A, N + A + 1, N + A + W, N + A + W + 1); } const L = i * W, R = L + W - 1; q(L, N + L, L + W, N + L + W); q(R, R + W, N + R, N + R + W); }
    const G = new THREE.BufferGeometry(); G.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); G.setIndex(idx); G.applyMatrix4(M); G.computeVertexNormals(); let i = 0; g.add(G, col, { gloss: .04, glow: .1, paint: () => cols[i++] });
  });
  const S = new THREE.CatmullRomCurve3([[0, 0, 0], [.02, -.12, .02], [-.03, -.26, 0], [-.02, -.4, -.04]].map(p => new THREE.Vector3(...p.map(v => v * k)))); g.add(new THREE.TubeGeometry(S, 8, .017 * k, 6).applyMatrix4(M), 0xd2465a, { glow: .1 }).ball(.032 * k, .032 * k, .032 * k, 0x8e1428, 0, y, 0);
}
export const HATS = {
  beanie: { name: 'Burglar beanie', cost: 100, build(g) { g.ball(.3, .26, .29, 0x2f3b8f, 0, .0, 0).torus(.285, .06, 0x4a5ad0, 0, .0, 0, { r: [Math.PI / 2, 0, 0] }).ball(.09, .09, .09, 0xffd35c, 0, .28, 0); } },
  party: { name: 'Party hat', cost: 150, build(g) { g.add(new THREE.ConeGeometry(.2, .5, 20, 8), 0xff6fae, { p: [0, .22, 0], paint: (x, y) => Math.sin(y * 34) > .1 ? 0xffe25c : 0xff6fae }).ball(.08, .08, .08, 0x6fe0ff, 0, .49, 0); } },
  chef: { name: 'Chef hat', cost: 250, build(g) { g.cyl(.23, .21, .24, 0xffffff, 0, -.02, 0); for (let i = 0; i < 6; i++) g.ball(.15, .14, .15, 0xffffff, Math.cos(i * 1.047) * .16, .3, Math.sin(i * 1.047) * .16); g.ball(.2, .17, .2, 0xffffff, 0, .36, 0); } },
  cowboy: { name: 'Cowboy hat', cost: 400, build(g) { g.cyl(.5, .5, .04, 0xa9683a, 0, 0, 0, { s: [1, 1, .82], rs: 28 }).torus(.47, .045, 0xb97845, 0, .04, 0, { r: [Math.PI / 2, 0, 0], s: [1, .82, 1] }).cyl(.17, .25, .28, 0xa9683a, 0, .02, 0).ball(.18, .07, .18, 0x97592f, 0, .3, 0).cyl(.256, .262, .07, 0x3a2438, 0, .03, 0).ball(.05, .05, .03, 0xffd35c, 0, .07, .26, { gloss: 1 }); } },
  tophat: { name: 'Top hat', cost: 600, build(g) { g.cyl(.4, .4, .04, 0x2a2440, 0, 0, 0, { rs: 28, gloss: .3 }).cyl(.27, .23, .46, 0x2a2440, 0, .02, 0, { rs: 26, gloss: .3 }).cyl(.243, .24, .1, 0xe8433f, 0, .05, 0, { rs: 26 }); } },
  pirate: { name: 'Pirate hat', cost: 800, build(g) { g.ball(.27, .24, .25, 0x2a2440, 0, .04, 0).ball(.46, .23, .07, 0x2a2440, 0, .14, .17, { r: [-.2, 0, 0], ws: 22 }).ball(.46, .23, .07, 0x2a2440, 0, .14, -.17, { r: [.2, 0, 0], ws: 22 }).ball(.09, .085, .03, 0xffffff, 0, .17, .24).box(.07, .05, .03, 0xffffff, 0, .06, .235, { rad: .01 }); for (const s of [-1, 1]) g.ball(.022, .026, .015, 0x2a2440, s * .034, .175, .268, { ws: 7, hs: 5 }).ball(.05, .05, .05, 0xffd35c, s * .45, .15, 0, { gloss: 1 }); } },
  wizard: { name: 'Wizard hat', cost: 1200, build(g) { g.cyl(.46, .46, .04, 0x5a3fd0, 0, 0, 0, { rs: 28 }).cyl(.15, .27, .32, 0x5a3fd0, 0, .02, 0).cyl(.07, .15, .22, 0x6b50e0, .03, .32, -.01, { r: [0, 0, -.2] }).add(new THREE.ConeGeometry(.08, .22, 14), 0x7a60ee, { p: [.13, .57, -.01], r: [0, 0, -.7] }).cyl(.273, .28, .06, 0xffd35c, 0, .03, 0); for (let i = 0; i < 6; i++) g.ball(.03, .03, .03, 0xffe25c, Math.cos(i * 1.9) * (.26 - i * .015), .1 + i * .05, Math.sin(i * 1.9) * (.26 - i * .015), { glow: 1, ws: 7, hs: 5 }); } },
  crown: { name: 'King of thieves', cost: 2000, build(g) { const o = { gloss: 1.2 }; g.cyl(.27, .24, .15, 0xffbe1a, 0, 0, 0, { ...o, rs: 26 }); for (let i = 0; i < 7; i++) { const a = i * Math.PI * 2 / 7 + Math.PI / 2; g.add(new THREE.ConeGeometry(.085, .22, 8), 0xffbe1a, { p: [Math.cos(a) * .235, .23, Math.sin(a) * .235], ...o }).ball(.04, .04, .04, [0xff4f7d, 0x4fd0ff, 0x7ff0a0][i % 3], Math.cos(a) * .24, .35, Math.sin(a) * .24, o).ball(.035, .035, .025, [0x4fd0ff, 0xff4f7d][i % 2], Math.cos(a) * .262, .075, Math.sin(a) * .262, o); } g.ball(.2, .1, .2, 0xc23a5a, 0, .12, 0); } },
  leaf: { name: 'Lucky leaf', cost: 0, secret: 1, build(g) { leaf(g, .3, .92, -.42); } }, // not for sale: lies somewhere around the den
};
export function hatMesh(id) { const g = new Geo(2); HATS[id].build(g); return g.mesh(1); }
