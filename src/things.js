// Traps and gadgets you meet in the houses: cameras, lasers, the cat on its robot vacuum, safes, the cardboard box. Models only.
import * as THREE from 'three';
import { Geo, toon, outlineMat } from './geo.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

export function cameraMesh() {
  const root = new THREE.Group(), a = new Geo(2); a.cyl(.05, .05, .5, 0x3a3560, 0, 1.7, 0, { rs: 8 }).ball(.12, .1, .12, 0x3a3560, 0, 2.2, 0); root.add(a.mesh());
  const h = new THREE.Group(); h.position.y = 2.32; const b = new Geo(2); b.box(.34, .3, .62, 0xf4f6ff, 0, -.12, .06, { rad: .09, gloss: .4 }).box(.36, .08, .4, 0x4f86ff, 0, .12, 0, { rad: .03 }).cyl(.13, .15, .16, 0x2a2440, 0, .03, .42, { c: 1, r: [Math.PI / 2, 0, 0] }); h.add(b.mesh(1));
  const e = new Geo(2); e.ball(.1, .1, .05, 0xffffff, 0, .03, .5, { glow: 1 }); const eye = new THREE.Mesh(e.geometry(), new THREE.MeshBasicMaterial({ color: 0x5ff0f0 })); h.add(eye); root.add(h); root.userData = { h, eye: eye.material }; h.rotation.order = 'YXZ'; h.rotation.x = .35; return root;
}
export function laserMesh(x0, z0, x1, z1) {
  const root = new THREE.Group(), g = new Geo(2), len = Math.hypot(x1 - x0, z1 - z0); for (const [x, z] of [[x0, z0], [x1, z1]]) { g.box(.2, 1.15, .2, 0x3a3560, x, 0, z, { rad: .05 }); for (const y of [.25, .6, .95]) g.ball(.13, .05, .13, 0xff6a5c, x, y, z, { glow: .8, ws: 10, hs: 6 }); } root.add(g.mesh(1));
  const m = new THREE.MeshBasicMaterial({ color: 0xff1030, transparent: true, opacity: .9, depthWrite: false }), core = new THREE.MeshBasicMaterial({ color: 0xffb0b8, transparent: true, depthWrite: false }), beams = new THREE.Group(); for (const y of [.25, .6, .95]) for (const w of [.13, .04]) { const b = new THREE.Mesh(new THREE.BoxGeometry(w, w, len), w < .1 ? core : m); b.position.set((x0 + x1) / 2, y, (z0 + z1) / 2); b.rotation.y = Math.atan2(x1 - x0, z1 - z0); b.renderOrder = w < .1 ? 4 : 3; beams.add(b); }
  { const a = Math.atan2(x1 - x0, z1 - z0); for (const [w, o] of [[.95, .3], [.42, .5]]) { const f = new THREE.Mesh(new THREE.PlaneGeometry(w, len).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0xff1030, transparent: true, opacity: o, depthWrite: false })); f.position.set((x0 + x1) / 2, .06, (z0 + z1) / 2); f.rotation.y = a; f.renderOrder = 2; beams.add(f); } }
  root.add(beams); root.userData = { beams, m }; return root;
}
export function vacMesh() { // a sleepy cat riding a robot vacuum
  const root = new THREE.Group(), g = new Geo(2); g.cyl(.52, .52, .14, 0x3a3560, 0, .04, 0, { rs: 28 }).cyl(.5, .52, .06, 0xeef1fa, 0, .18, 0, { rs: 28, gloss: .4 }).torus(.51, .03, 0x6fd6ff, 0, .17, 0, { r: [Math.PI / 2, 0, 0], ts: 30, glow: .5 }).ball(.05, .03, .05, 0x7ff0a0, 0, .24, .4, { glow: 1, ws: 8, hs: 6 }); root.add(g.mesh(1));
  const cat = new THREE.Group(), c = new Geo(2), O = 0xff9f4a, W = 0xfff1dc, D = 0xd9742a; cat.position.y = .22;
  c.ball(.32, .23, .36, O, 0, .2, -.08, { ws: 20, hs: 14, paint: (x, y, z) => Math.sin(z * 26) > .55 && y > .2 ? D : y < .1 ? W : O }).ball(.23, .2, .2, O, 0, .42, .26, { ws: 20, hs: 14, paint: (x, y, z) => z > .3 && y < .42 ? W : Math.abs(x) < .03 && y > .5 ? D : O }).ball(.03, .022, .02, 0xff7d8f, 0, .41, .46, { ws: 7, hs: 5 }).ball(.09, .06, .1, W, -.14, .06, .3).ball(.09, .06, .1, W, .14, .06, .3);
  for (const s of [-1, 1]) { c.add(new THREE.ConeGeometry(.08, .16, 8), O, { p: [s * .14, .62, .24], r: [0, 0, -s * .2] }).torus(.035, .01, 0x1b1530, s * .085, .455, .443, { arc: Math.PI, r: [0, 0, Math.PI], ts: 9 }); for (const k of [-.02, .02]) c.box(.16, .008, .008, 0xffffff, s * .2, .39 + k, .42, { rad: 0, r: [0, 0, s * k * 6] }); }
  for (let i = 0; i < 5; i++) c.ball(.07, .07, .08, i % 2 ? D : O, .26 - i * .02 + Math.sin(i) * .05, .12 + i * .02, -.34 + i * .1, { ws: 9, hs: 7 }); cat.add(c.mesh(1)); root.add(cat); root.userData = { cat }; return root;
}
export function safeMesh() {
  const root = new THREE.Group(), g = new Geo(2); g.box(.86, .84, .68, 0x5b6a9c, 0, .06, 0, { rad: .06, gloss: .4 }).box(.9, .06, .72, 0x46527f, 0, 0, 0, { rad: .02 }).box(.68, .66, .04, 0x1b1530, 0, .15, .33, { rad: .02 }).box(.6, .5, .02, 0xffd35c, 0, .2, .335, { rad: .01, glow: .4 }); root.add(g.mesh(1));
  const d = new THREE.Group(); d.position.set(-.35, 0, .34); const h = new Geo(2); h.box(.7, .68, .08, 0x7f8fc6, .35, .14, .03, { rad: .04, gloss: .5 }).cyl(.15, .15, .06, 0xffd35c, .35, .5, .09, { c: 1, r: [Math.PI / 2, 0, 0], gloss: 1, rs: 20 }).cyl(.05, .05, .08, 0x3a3560, .35, .5, .11, { c: 1, r: [Math.PI / 2, 0, 0] }).box(.04, .16, .04, 0xffffff, .56, .42, .09, { rad: .01 }); d.add(h.mesh(1)); root.add(d); root.userData = { door: d }; return root;
}
export function boxMesh() { const g = new Geo(2), C = 0xd9a566, D = 0xb9854a; g.box(1.12, 1.2, 1.06, C, 0, .04, 0, { rad: .04 }).box(.2, 1.21, 1.08, 0xf2dcae, 0, .04, 0, { rad: .01 }).box(.5, .16, .03, 0x1b1530, 0, .72, .53, { rad: .05 }); for (const s of [-1, 1]) g.ball(.075, .07, .02, 0xffffff, s * .12, .8, .55, { glow: .9, ws: 12, hs: 9 }).ball(.038, .042, .015, 0x1b1530, s * .11, .8, .568, { ws: 9, hs: 7 }).box(.5, .04, .4, D, s * .5, 1.24, 0, { rad: .01, r: [0, 0, s * -.5] }); g.box(.3, .3, .02, 0xe8433f, .3, .2, .53, { rad: .01, r: [0, 0, .1] }).box(.05, .2, .02, 0xffffff, .3, .25, .545, { rad: 0, r: [0, 0, .1] }); return g.mesh(1); }
export function plinthMesh() { const g = new Geo(2); g.cyl(.72, .78, .08, 0xffd35c, 0, 0, 0, { rs: 34, gloss: .8 }).cyl(.6, .6, .05, 0xb02f55, 0, .07, 0, { rs: 34 }); const m = g.mesh(); m.castShadow = false; return m; }

// Bakes a jointed character into one single mesh, so a crowd of little raccoons costs almost nothing.
export function bake(root) {
  root.updateMatrixWorld(true); const inv = new THREE.Matrix4().copy(root.matrixWorld).invert(), L = [], mt = new THREE.Matrix4(); root.traverse(o => { if (o.isMesh && o.material === toon) { const g = o.geometry.clone(); g.applyMatrix4(mt.multiplyMatrices(inv, o.matrixWorld)); L.push(g); } });
  const geo = mergeGeometries(L), make = () => { const m = new THREE.Mesh(geo, toon); m.castShadow = true; m.receiveShadow = true; m.add(new THREE.Mesh(geo, outlineMat)); return m; }; return make;
}
