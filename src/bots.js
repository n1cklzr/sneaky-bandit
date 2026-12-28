// Computer raccoons for the free seats. They live in the host's game; for everybody else they are just another raccoon.
import { angDamp, rnd, pick } from './geo.js';
import { STASH, collide, findPath, roomAt } from './level.js';

export class Brain {
  constructor(party, m) { this.t = party; this.m = m; this.reset(); }
  reset() { Object.assign(this, { out: 0, stun: 0, dash: 0, goal: null, path: [], re: 0, till: 0, ram: rnd(6, 11), grab: 0, use: 0, want: 2, skill: rnd(.8, .98), hot: 0, still: 0 }); Object.assign(this.m.P, { boost: 0, glue: 0, hid: 0, out: 0 }); }
  drop(i, dx = 0, dz = 0) { const { m, t } = this, r = v => Math.round(v * 1000) / 1000, L = m.tower.items.slice(i).map((l, j) => { const p = l.mesh.position; return [l.id, p.x, p.y, p.z, m.P.vx * .5 + dx + rnd(-.7, .7), 1.4 + j * .35, m.P.vz * .5 + dz + rnd(-.7, .7), rnd(-6, 6), rnd(-6, 6)].map((v, k) => k ? r(v) : v); }); if (!L.length) return; t.fall(m, L); t.net.all({ k: 'drop', who: m.id, L }); t.fun.word(pick(['WHOOPS!', 'OH NO!', 'OOPSIE!']), m.P.x, 2.4, m.P.z, { c: '#ff9f7a', s: .8 }); }
  hurt(w, a = []) {
    const P = this.m.P, n = this.m.tower.items.length, now = this.t.g.time, x = a[0] || 0, z = a[1] || 0; if (P.out) return; this.goal = null;
    if (w === 'caught') { P.out = 1; this.out = 2.3; P.vx = P.vz = 0; this.drop(0); } else if (w === 'slurp') { this.stun = .5; this.drop(Math.max(0, n - 1 - (n > 4 ? 1 : 0)), rnd(-2, 2), rnd(-2, 2)); } else if (w === 'boom') { this.stun = .8; this.drop(0, rnd(-3, 3), rnd(-3, 3)); }
    else if (w === 'slip') { this.stun = .9; if (!(P.glue > 0)) this.drop(Math.floor(n / 2)); } else if (w === 'shove') this.stun = .3; else if (w === 'ram') { if (this.hot > now || P.hid > 0) return; this.hot = now + 1.2; this.stun = .45; P.vx = x * 7; P.vz = z * 7; if (!(P.glue > 0 || P.boost > 0)) this.drop(Math.floor(n / 2), x * 2.5, z * 2.5); }
  }
  rival(ok, R = 99) { const { t, m } = this; let b = null, bd = R; for (const q of t.everybody) { const P = t.body(q); if (q === m || P.out || P.hid > 0 || !ok(q)) continue; const d = Math.hypot(P.x - m.to.x, P.z - m.to.z); if (d < bd) { bd = d; b = q; } } return b; }
  decide() { // what would a greedy raccoon do now?
    const { t, m } = this, g = t.g, S = g.S, f = t.fun, me = m.to, n = m.tower.items.length, left = S.c.sunrise - S.t, o = f.o, go = (x, z, till, on) => { this.goal = { x, z, on }; this.till = g.time + till; }, at = q => () => { const P = t.body(q); return P.out || !t.by(q.id) ? null : P; };
    if (f.id === 'potato' && o?.who === m.id) { const q = this.rival(() => true); if (q) return go(0, 0, 2, at(q)); }
    if (n && (n >= this.want || left < 17 || m.tower.load > .9)) return go(0, 0, 3, () => STASH);
    if (this.ram < 0) { const q = f.id === 'king' && o.who && o.who !== m.id && Math.random() < .7 ? t.by(o.who) : this.rival(q => t.pile(q).length > 1, 6); if (q) return go(0, 0, 3, at(q)); }
    if (f.id === 'king' && !o.who && Math.random() < .8) return go(0, 0, 2.5, () => o.who ? null : o); if (f.id === 'pig' && this.ram < 0 && Math.random() < .5) return go(0, 0, 3.5, () => o);
    if (!m.item && f.boxes.length && Math.random() < .5) { const b = pick(f.boxes); return go(b.x, b.z, 5, () => f.boxes.includes(b) ? b : null); }
    const busy = [...t.mates.values()].map(q => q.brain?.goal?.loot); let best = null, bs = 0; for (const l of S.loot) { if (busy.includes(l) || (l.def.w > 9 && (n || Math.random() < .8))) continue; const s = l.val * (l.type === S.want ? 3 : 1) / (3 + Math.hypot(l.x - me.x, l.z - me.z)) * rnd(.4, 1.6); if (s > bs) { bs = s; best = l; } }
    if (best) { go(best.x, best.z, 7, () => S.loot.includes(best) ? best : null); this.goal.loot = best; } else if (n) go(0, 0, 3, () => STASH); else { const s = pick(f.spots); go(s[0], s[1], 3); }
  }
  step(dt) {
    const { t, m } = this, g = t.g, S = g.S, P = m.P, me = m.to, f = t.fun; for (const k of ['hid', 'boost', 'glue']) P[k] = Math.max(0, (P[k] || 0) - dt); if (S.t < 0) { P.vx = P.vz = P.run = 0; return; }
    if (this.out > 0) { P.vx = P.vz = 0; if ((this.out -= dt) <= 0) { t.home(m); P.out = 0; P.hid = 2.2; } return; } const wall = () => { const h = collide(me.x, me.z, .36); me.x = h.x; me.z = h.z; };
    this.ram -= dt; this.grab -= dt; if (f.peelAt(m)) { const p = f.peelAt(m); f.slipOn(p.id, m); this.hurt('slip'); } if (!m.item) { const b = f.boxes.find(b => Math.hypot(b.x - me.x, b.z - me.z) < 1); if (b) { f.open(m, b.id); this.use = rnd(2, 7); } } else if ((this.use -= dt) < 0) { this.use = 3; f.use(m); }
    if (this.stun > 0) { this.stun -= dt; P.vx *= Math.exp(-4 * dt); P.vz *= Math.exp(-4 * dt); P.run = 0; P.panic = 1; wall(); return; } P.panic *= Math.exp(-2 * dt);
    const goal = this.goal && (this.goal.on ? this.goal.on() : this.goal); if (!goal || g.time > this.till) { this.goal = null; this.decide(); this.re = 0; wall(); return; }
    if ((this.re -= dt) < 0) { this.re = .45; this.path = findPath(me.x, me.z, goal.x, goal.z); if (this.was && Math.hypot(this.was[0] - me.x, this.was[1] - me.z) < .12) { if (++this.still > 2) { this.goal = null; this.still = 0; } } else this.still = 0; this.was = [me.x, me.z]; }
    while (this.path.length && Math.hypot(this.path[0][0] - me.x, this.path[0][1] - me.z) < .3) this.path.shift(); const q = this.path[0] || [goal.x, goal.z], dx = q[0] - me.x, dz = q[1] - me.z, d = Math.hypot(dx, dz) || 1, D = Math.hypot(goal.x - me.x, goal.z - me.z), n = m.tower.items.length, load = m.tower.load;
    const chased = [...g.foes.men, ...g.foes.dogs].some(o => o.state === 'chase' && o.prey === P), v = (chased || P.boost > 0 ? 4.7 : roomAt(me.x, me.z) ? 2.9 : 4.1) / (1 + .5 * load) * this.skill * (P.boost > 0 ? 1.4 : 1), k = 1 - Math.exp(-(f.ice ? 1.6 : 8) * dt), go = d > .15 ? 1 : 0; P.vx += (dx / d * v * go - P.vx) * k; P.vz += (dz / d * v * go - P.vz) * k; P.run = v > 3.4 && go ? 1 : 0;
    if (this.dash > 0) { this.dash -= dt; P.vx = this.dx * 11; P.vz = this.dz * 11; if (this.dash <= 0) { P.vx *= .3; P.vz *= .3; } } const s = Math.hypot(P.vx, P.vz); if (s > .3) me.a = angDamp(me.a, Math.atan2(P.vx, P.vz), 11, dt); wall(); if (m.coon.step && P.run) g.noise(.9 + load * .4, me.x, me.z);
    if (!this.goal) return;
    // ram somebody (or the pig)
    if (this.ram < 0 && D < 2.3 && D > .3 && !this.goal.loot && goal !== STASH) { const pig = f.id === 'pig' && goal === f.o, foe = !pig && t.everybody.some(q => t.body(q) === goal); if (pig || foe) { this.ram = rnd(6, 11); this.dash = .22; this.dx = (goal.x - me.x) / D; this.dz = (goal.z - me.z) / D; g.fx.puff(me.x, .1, me.z, 8); } }
    if (this.dash > 0 || P.boost > 0) { const q = this.rival(() => true, 1.2); if (q && !(this.bam > g.time)) { this.bam = g.time + 1; this.dash = 0; const B = t.body(q), bx = B.x - me.x, bz = B.z - me.z, l = Math.hypot(bx, bz) || 1; f.word('BAM!', B.x, 2.4, B.z, { c: '#ffd35c', s: 1 }); t.push(m, q.id, bx / l, bz / l); } if (f.id === 'pig' && f.o && Math.hypot(f.o.x - me.x, f.o.z - me.z) < 1.3) f.hitPig(m); }
    if (!this.goal || this.stun > 0) return;
    // grab, bring home
    if (this.grab < 0 && n < 6 && load < 1) { const l = this.goal.loot && D < 1.25 ? this.goal.loot : n < this.want && S.loot.find(l => l.def.w < 9 && Math.hypot(l.x - me.x, l.z - me.z) < 1.1); if (l) { this.grab = .7; g.noise(1.2 + l.def.w * .2, me.x, me.z); t.give(m, l); this.goal = null; return; } }
    if (n && Math.hypot(STASH.x - me.x, STASH.z - me.z) < STASH.r - .1 && m.tower.items.every(l => l.fly >= 1)) { t.score(m, g.worth(m.tower.items)); this.want = 2 + Math.floor(rnd(3.4)); this.goal = null; return; }
    if (n > 3 && P.run && Math.random() < dt * .05 * n) this.drop(n - 1); // even raccoons with computer brains are clumsy
  }
}
