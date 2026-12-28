// The wobbly pile. Every item is balanced on the one below it with a springy joint:
// starting, stopping and turning whips through the pile, and if a joint bends too far, everything above it falls.
import * as THREE from 'three';
import { clamp } from './geo.js';

const _q = new THREE.Quaternion(), _q2 = new THREE.Quaternion(), _v = new THREE.Vector3(), UP = new THREE.Vector3(0, 1, 0);
export const T = { k: 330, up: .06, z: .4, s: .2, soft: .5, m: .5 }; // stiffness, softer higher up, damping, how much lean passes upward, effect of overload
export class Tower {
  constructor() { this.items = []; this.cap = 10; this.grip = 1; this.reset(); }
  reset() { this.items.length = 0; this.bx = this.bz = null; this.vx = this.vz = 0; this.stress = 0; this.lean = { x: 0, z: 0 }; }
  get weight() { let w = 0; for (const i of this.items) w += i.def.w; return w; }
  get load() { return this.weight / this.cap; } // 1 = as much as the backpack was made for
  get height() { let h = 0; for (const i of this.items) h += i.def.h; return h; }
  push(it) { const n = this.items.length, top = n ? this.items[n - 1] : null; Object.assign(it, { x: top ? top.x : this.bx, z: top ? top.z : this.bz, vx: this.vx, vz: this.vz, y: 0, yaw: (Math.random() - .5) * .5, fly: 0 }); this.items.push(it); }
  limit(i) { return (i === 0 ? .7 : .6) * this.grip; }
  carry(dx, dz) { if (this.bx === null) return; this.bx += dx; this.bz += dz; for (const it of this.items) { it.x += dx; it.z += dz; } } // move along without wobbling
  steady(base) { for (const it of this.items) { it.x = base.x; it.z = base.z; it.vx = this.vx; it.vz = this.vz; } }
  shove(dx, dz, k = 1) { this.items.forEach((it, i) => { it.vx += dx * (1 + i * .35) * k; it.vz += dz * (1 + i * .35) * k; }); }

  // base = top of the backpack in the world. Returns the index where the pile breaks, or -1.
  update(dt, base, heading, sway) {
    if (this.bx === null) { this.bx = base.x; this.bz = base.z; this.ox = base.ox; this.oz = base.oz; }
    // turning on the spot swings the backpack around: carry most of that swing along, or every turn would be a disaster
    { const mx = (base.ox - this.ox) * .82, mz = (base.oz - this.oz) * .82; this.ox = base.ox; this.oz = base.oz; this.bx += mx; this.bz += mz; for (const it of this.items) { it.x += mx; it.z += mz; } }
    const ivx = (base.x - this.bx) / dt, ivz = (base.z - this.bz) / dt; this.bx = base.x; this.bz = base.z;
    const f = 1 - Math.exp(-dt * 40); this.vx += (ivx - this.vx) * f; this.vz += (ivz - this.vz) * f;
    const load = this.load, soft = 1 / (1 + load * T.soft); let brk = -1, worst = 0;
    let px = base.x, pz = base.z, pvx = this.vx, pvz = this.vz, sx = 0, sz = 0, y = base.y;
    // footsteps rock the pile from side to side
    const rx = Math.cos(heading) * sway, rz = -Math.sin(heading) * sway;
    for (let i = 0; i < this.items.length; i++) {
      const it = this.items[i], k = T.k * soft / (1 + i * T.up), c = 2 * T.z * Math.sqrt(k);
      const tx = px + sx * T.s + rx, tz = pz + sz * T.s + rz;
      it.vx += ((tx - it.x) * k - (it.vx - pvx * (1 - T.m) - this.vx * T.m) * c) * dt; it.vz += ((tz - it.z) * k - (it.vz - pvz * (1 - T.m) - this.vz * T.m) * c) * dt;
      it.x += it.vx * dt; it.z += it.vz * dt;
      let dx = it.x - px, dz = it.z - pz; const d = Math.hypot(dx, dz), L = this.limit(i);
      if (d / L > worst) worst = d / L;
      if (d > L && it.fly >= 1 && brk < 0) brk = i;
      if (d > L * 1.02) { const s = L * 1.02 / d; dx *= s; dz *= s; it.x = px + dx; it.z = pz + dz; }
      it.y = y; sx = dx; sz = dz;
      // place the model
      if (it.fly < 1) { // still flying from the shelf onto the pile
        it.fly = Math.min(1, it.fly + dt * 3.4); const e = it.fly * it.fly * (3 - 2 * it.fly);
        it.mesh.position.set(it.fx + (it.x - it.fx) * e, it.fy + (y - it.fy) * e + Math.sin(e * Math.PI) * .9, it.fz + (it.z - it.fz) * e);
        it.mesh.rotation.set(0, heading + it.yaw + (1 - e) * 5, 0); it.mesh.scale.setScalar(1);
        if (it.fly >= 1) { it.squash = 1; for (let j = 0; j < i; j++) this.items[j].squash = Math.max(this.items[j].squash || 0, .7); }
      } else {
        it.mesh.position.set(it.x, y, it.z);
        _v.set(dz * .95, 0, -dx * .95); const a = _v.length(); _q.setFromAxisAngle(a > 1e-5 ? _v.divideScalar(a) : UP, Math.min(a, .75)); _q2.setFromAxisAngle(UP, heading + it.yaw); it.mesh.quaternion.copy(_q).multiply(_q2);
        if (it.squash > 0) { it.squash = Math.max(0, it.squash - dt * 3); const s = Math.sin(it.squash * 9) * it.squash * .22; it.mesh.scale.set(1 + s, 1 - s, 1 + s); } else it.mesh.scale.setScalar(1);
      }
      y += it.def.h * (1 - clamp(d * .15, 0, .1)); px = it.x; pz = it.z; pvx = it.vx; pvz = it.vz;
    }
    this.stress = worst; const t = this.items[this.items.length - 1];
    this.lean.x = t ? t.x - base.x : 0; this.lean.z = t ? t.z - base.z : 0; this.topY = y;
    return brk;
  }
  breakAt(i) { return this.items.splice(i); }
}
