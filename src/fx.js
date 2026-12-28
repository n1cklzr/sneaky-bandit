// Little extras: puffs, sparkles, comic words, noise rings.
import * as THREE from 'three';
import { rnd } from './geo.js';
const MAX = 260;
export class Fx {
  constructor(scene) {
    this.p = []; const g = this.g = new THREE.BufferGeometry(); this.pos = new Float32Array(MAX * 3); this.col = new Float32Array(MAX * 4); this.siz = new Float32Array(MAX * 2);
    g.setAttribute('position', new THREE.BufferAttribute(this.pos, 3)); g.setAttribute('c', new THREE.BufferAttribute(this.col, 4)); g.setAttribute('s', new THREE.BufferAttribute(this.siz, 2));
    this.mat = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { h: { value: 600 } }, vertexShader: 'attribute vec4 c; attribute vec2 s; varying vec4 v; varying float k; uniform float h; void main(){ v=c; k=s.y; vec4 p=modelViewMatrix*vec4(position,1.); gl_Position=projectionMatrix*p; gl_PointSize=s.x*h*1.6/-p.z; }', fragmentShader: `varying vec4 v; varying float k; void main(){ vec2 u=gl_PointCoord*2.-1.; float r=length(u); float a; if(k<.5) a=1.-smoothstep(.75,1.,r); else { vec2 q=abs(u); a=smoothstep(.09,.0,q.x*q.y)*(1.-smoothstep(.5,1.,r)); a=max(a,1.-smoothstep(.1,.45,r)); } if(a*v.a<.01) discard; gl_FragColor=vec4(v.rgb,v.a*a); 
      #include <colorspace_fragment>
    }` });
    const m = new THREE.Points(g, this.mat); m.frustumCulled = false; m.renderOrder = 5; scene.add(m);
    this.words = []; this.cache = {}; this.rings = []; for (let i = 0; i < 14; i++) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ transparent: true, depthTest: false, depthWrite: false })); s.visible = false; s.renderOrder = 10; scene.add(s); this.words.push({ s, t: 1, d: 1 }); }
    const rg = new THREE.RingGeometry(.93, 1, 48).rotateX(-Math.PI / 2); for (let i = 0; i < 8; i++) { const r = new THREE.Mesh(rg, new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, color: 0xffffff })); r.visible = false; r.renderOrder = 4; scene.add(r); this.rings.push({ m: r, t: 1, R: 1 }); }
    this._c = new THREE.Color();
  }
  add(o) { if (this.p.length >= MAX) this.p.shift(); this.p.push({ vx: 0, vy: 0, vz: 0, g: 0, t: 0, d: .6, s: .15, k: 0, a: 1, drag: 2, grow: 0, ...o }); }
  puff(x, y, z, n = 5, s = .16, c = 0xd8d4f0) { for (let i = 0; i < n; i++) { const a = rnd(6.28), v = rnd(.4, 1.6); this.add({ x, y, z, vx: Math.cos(a) * v, vy: rnd(.2, 1), vz: Math.sin(a) * v, s: s * rnd(.6, 1.3), d: rnd(.35, .7), c, a: .55, grow: .5 }); } }
  sparkle(x, y, z, n = 8, c = 0xffe27a, v = 2.2) { for (let i = 0; i < n; i++) { const a = rnd(6.28); this.add({ x, y, z, vx: Math.cos(a) * rnd(v), vy: rnd(.5, v), vz: Math.sin(a) * rnd(v), g: 2.5, s: rnd(.12, .28), d: rnd(.4, .9), c, k: 1 }); } }
  confetti(x, y, z) { const C = [0xffd35c, 0xff7d6b, 0x6fd3ff, 0x7ff0a0, 0xffa0d8]; for (let i = 0; i < 46; i++) { const a = rnd(6.28), v = rnd(1, 4.5); this.add({ x, y, z, vx: Math.cos(a) * v, vy: rnd(4, 9), vz: Math.sin(a) * v, g: 9, s: rnd(.07, .15), d: rnd(1, 2), c: C[i % 5], drag: 1 }); } }
  word(text, x, y, z, o = {}) {
    const key = text + (o.c || ''); let t = this.cache[key];
    if (!t) { const c = document.createElement('canvas'), q = c.getContext('2d'), F = "64px 'Lilita One', sans-serif"; q.font = F; const w = Math.ceil(q.measureText(text).width) + 36; c.width = w; c.height = 92; q.font = F; q.textBaseline = 'middle'; q.textAlign = 'center'; q.lineJoin = 'round'; q.lineWidth = 15; q.strokeStyle = '#1b1530'; q.strokeText(text, w / 2, 48); q.fillStyle = o.c || '#fff'; q.fillText(text, w / 2, 48); t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.userData = { r: w / 92 }; this.cache[key] = t; }
    let e = this.words.reduce((a, b) => (b.t / b.d > a.t / a.d ? b : a)); Object.assign(e, { t: 0, d: o.d || 1, x, y, z, size: o.s || .62, up: o.up ?? .8, r: t.userData.r, dx: o.dx || 0 }); e.s.material.map = t; e.s.material.needsUpdate = true; e.s.visible = true; e.s.material.rotation = o.rot ?? rnd(-.14, .14);
  }
  ring(x, z, R, c = 0xffffff) { const e = this.rings.reduce((a, b) => (b.t > a.t ? b : a)); e.t = 0; e.R = R; e.m.visible = true; e.m.position.set(x, .05, z); e.m.material.color.set(c); }
  update(dt, h) {
    this.mat.uniforms.h.value = h; let n = 0;
    for (let i = this.p.length - 1; i >= 0; i--) { const q = this.p[i]; q.t += dt; if (q.t > q.d) { this.p.splice(i, 1); continue; } const f = Math.exp(-q.drag * dt); q.vx *= f; q.vz *= f; q.vy = (q.vy - q.g * dt) * (q.g ? 1 : f); q.x += q.vx * dt; q.y = Math.max(.04, q.y + q.vy * dt); q.z += q.vz * dt; }
    for (const q of this.p) { const u = q.t / q.d; this.pos.set([q.x, q.y, q.z], n * 3); this._c.set(q.c); this.col.set([this._c.r, this._c.g, this._c.b, q.a * (1 - u * u)], n * 4); this.siz[n * 2] = q.s * (1 + q.grow * u * 2) * (q.k ? Math.sin(Math.min(1, u * 1.2 + .15) * 3.1) : 1); this.siz[n * 2 + 1] = q.k; n++; }
    this.g.setDrawRange(0, n); for (const a of ['position', 'c', 's']) this.g.attributes[a].needsUpdate = true;
    for (const e of this.words) { if (!e.s.visible) continue; e.t += dt; const u = e.t / e.d; if (u >= 1) { e.s.visible = false; continue; } const pop = u < .15 ? u / .15 * 1.25 : 1.25 - Math.min(1, (u - .15) / .12) * .25, k = e.size * pop; e.s.scale.set(k * e.r, k, 1); e.s.position.set(e.x + e.dx * u, e.y + e.up * u, e.z); e.s.material.opacity = 1 - Math.max(0, (u - .65) / .35); }
    for (const e of this.rings) { if (!e.m.visible) continue; e.t += dt * 1.7; if (e.t >= 1) { e.m.visible = false; continue; } const k = e.R * (1 - Math.pow(1 - e.t, 2)); e.m.scale.set(k, 1, k); e.m.material.opacity = (1 - e.t) * .4; }
  }
}
