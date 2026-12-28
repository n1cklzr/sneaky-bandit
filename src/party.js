// Raccoon Rumble: 2 to 4 friends rob the same house at the same time. The most loot in the trash cans wins.
// The host's game decides about people, dogs, noise and who gets which loot; everybody moves their own raccoon and balances their own pile.
import * as THREE from 'three';
import { clamp, damp, angDamp, lerp, rnd, pick } from './geo.js';
import { Net, SEATS } from './net.js';
import { Raccoon } from './folk.js';
import { Tower } from './tower.js';
import { HATS, hatMesh } from './hats.js';
import { LOOT } from './loot.js';
import { PLACES, rumble } from './levels.js';
import { STASH, START, slots, collide } from './level.js';
import { Sound } from './audio.js';

export const TIME = 120, COLORS = [['#ff6a5e', 0xe8433f, 0x3e63d6], ['#6db4ff', 0x2f7bf0, 0x2f7bf0], ['#6fe89a', 0x25b562, 0x25b562], ['#ffd94a', 0xffc02a, 0xf0a010]]; // text, scarf, backpack
const V = 1, RATE = 1 / 15, AWAY = { x: 99, z: 99, vx: 0, vz: 0, spd: 0, run: 0, panic: 0, hid: 1, out: 0 }, MAXV = 100000;
const num = (v, lo = -99, hi = 99) => Number.isFinite(v) ? clamp(v, lo, hi) : 0, r2 = v => Math.round(v * 100) / 100, r3 = v => Math.round(v * 1000) / 1000;
const nick = t => String(t ?? '').replace(/[^\w .-]/g, '').trim().slice(0, 20) || 'Raccoon', FIRST = ['Sneaky', 'Chubby', 'Fluffy', 'Wobbly', 'Speedy', 'Sleepy', 'Greedy', 'Cheeky', 'Tiny', 'Sticky'], LAST = ['Bandit', 'Biscuit', 'Paws', 'Pickle', 'Noodle', 'Waffle', 'Button', 'Muffin', 'Pebble', 'Nugget'];
export const randomName = () => pick(FIRST) + ' ' + pick(LAST);

class Mate { // another player's raccoon
  constructor(g, i) {
    Object.assign(this, i); this.g = g; this.P = { x: START.x, z: START.z, vx: 0, vz: 0, a: 0, spd: 0, run: 0, panic: 0, hid: 0, out: 0, safe: 0 }; this.to = { x: START.x, z: START.z, a: 0 }; this.tower = new Tower(); this.tower.cap = 20; this.base = new THREE.Vector3(); this.hot = 0;
    const c = this.coon = new Raccoon(); c.tint(COLORS[i.seat][1], COLORS[i.seat][2]); if (i.gold) c.goldTail(); if (HATS[i.hat]) { const h = hatMesh(i.hat); h.position.set(0, .645, -.02); h.rotation.x = -.14; c.head.add(h); } c.root.visible = false; g.scene.add(c.root); this.ring = ringMesh(COLORS[i.seat][1]); g.scene.add(this.ring);
  }
  empty() { for (const l of this.tower.items) this.g.trash(l); this.tower.reset(); }
  start() { this.empty(); const [x, z] = spot(this.seat); Object.assign(this.P, { x, z, vx: 0, vz: 0, a: 0, spd: 0, run: 0, panic: 0, hid: 0, out: 0, safe: 0 }); Object.assign(this.to, { x, z, a: 0 }); this.tower.reset(); }
  gone() { this.empty(); this.g.scene.remove(this.coon.root, this.ring); this.coon.root.traverse(o => o.isMesh && o.geometry.dispose()); this.ring.geometry.dispose(); this.ring.material.dispose(); }
  put(p) { const [x, z, a, vx, vz, run, f, panic] = p, P = this.P, t = this.to; t.x = num(x); t.z = num(z); t.a = num(a); P.vx = num(vx, -14, 14); P.vz = num(vz, -14, 14); P.run = num(run, 0, 1); P.panic = num(panic, 0, 1); P.hid = f & 2 ? 1 : 0; const out = f & 1; if (P.out && !out) { P.x = t.x; P.z = t.z; } P.out = out; }
  pack() { const P = this.P, t = this.to; return [r2(t.x), r2(t.z), r2(t.a), r2(P.vx), r2(P.vz), r2(P.run), (P.out ? 1 : 0) | (P.hid ? 2 : 0), r2(P.panic)]; }
  step(dt, party) {
    const P = this.P, t = this.to, c = this.coon; P.safe = Math.max(0, P.safe - dt); t.x += P.vx * dt; t.z += P.vz * dt; if (Math.hypot(t.x - P.x, t.z - P.z) > 4) { P.x = t.x; P.z = t.z; this.tower.bx = null; } P.x = damp(P.x, t.x, 14, dt); P.z = damp(P.z, t.z, 14, dt); P.a = angDamp(P.a, t.a, 14, dt); P.spd = damp(P.spd, Math.hypot(P.vx, P.vz), 14, dt);
    c.root.visible = !(P.hid && Math.sin(this.g.time * 28) > .3); c.root.position.set(P.x, P.out ? .55 : 0, P.z); c.root.rotation.y = P.a; const T = this.tower; c.update(dt, { speed: P.spd, run: P.run, load: T.load, stress: T.stress, panic: P.panic, mode: party ? 'dance' : P.out ? 'caught' : 'play', lookX: 0, lookY: 0 }); if (P.out) c.root.position.y = .55;
    if (c.step && P.run > .35 && !party) this.g.fx.puff(P.x, .06, P.z, 2, .13); this.g.basePoint(c, P, this.base); T.update(dt, this.base, P.a, Math.sin(c.phase) * lerp(.035, .085, P.run) * clamp(P.spd / 1.5)); // its own game decides when it falls
    this.ring.visible = true; this.ring.position.set(P.x, .045, P.z);
  }
}
const ringMesh = c => { const m = new THREE.Mesh(new THREE.RingGeometry(.52, .66, 28).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: .75, depthWrite: false })); m.visible = false; return m; };
const spot = seat => [START.x + [0, -1.1, 1.1, -2.2][seat], START.z + [0, .3, .3, 0][seat]];

export class Party {
  // g = the game (see main.js), me = { name, hat, gold }, ui = what to show: { state(view), left(why) }
  constructor(g, me, ui) { this.g = g; this.me = { id: 'host', seat: 0, score: 0, ...me }; this.ui = ui; this.mates = new Map(); this.phase = 'busy'; this.queue = null; this.tick = 0; this.seq = 0; this.last = -1; this.events = []; this.aim = AWAY; this.nr = 0; this.coins = 0; this.old = -1; }
  get host() { return this.net.host; } get code() { return this.net.code; }
  get everybody() { return [this.me, ...this.mates.values()].sort((a, b) => a.seat - b.seat); }
  get ranks() { return this.everybody.sort((a, b) => b.score - a.score || a.seat - b.seat); }
  open(code) { this.net = new Net({ open: () => this.opened(), join: () => {}, msg: (id, d) => this.msg(id, d), left: id => this.left(id), fail: why => this.ui.left(why) }); this.net.open(code); this.show(); }
  opened() { if (this.host) { this.phase = 'lobby'; this.look(); } else this.net.send('host', { k: 'hi', v: V, n: this.me.name, h: this.me.hat, g: this.me.gold ? 1 : 0 }); this.show(); }
  show() { this.ui.state(this); }
  look() { this.g.tint(COLORS[this.me.seat]); if (!this.ring) { this.ring = ringMesh(0xffffff); this.g.scene.add(this.ring); } this.ring.material.color.setHex(COLORS[this.me.seat][1]); }
  close() { if (this.shut) return; this.shut = true; this.net.close(); for (const m of this.mates.values()) m.gone(); this.mates.clear(); if (this.ring) { this.g.scene.remove(this.ring); this.ring.geometry.dispose(); this.ring.material.dispose(); } this.g.tint(null); for (const k of ['hid', 'out', 'safe']) delete this.g.P[k]; }

  /* ---------- who is here ---------- */
  card(m) { return [m.id, m.seat, m.name, m.hat || '', m.gold ? 1 : 0, m.score]; }
  roster() { this.net.all({ k: 'who', L: this.everybody.map(m => this.card(m)), p: this.phase === 'play' ? 'play' : this.phase }); this.show(); }
  add(c) { const [id, seat, name, hat, gold, score] = c, m = new Mate(this.g, { id: String(id), seat: clamp(seat | 0, 0, SEATS - 1), name: nick(name), hat: HATS[hat] ? hat : '', gold: !!gold, score: num(score, 0, MAXV) }); this.mates.set(m.id, m); return m; }
  left(id) { const m = this.mates.get(id); if (!m) return; m.gone(); this.mates.delete(id); if (this.host) { this.net.all({ k: 'bye', id }); Sound.play('no', .6); } this.g.say(`${m.name} left`, 2); this.show(); this.board(); }

  /* ---------- messages ---------- */
  msg(id, d) { if (this.queue && d.k !== 's') { if (this.queue.length < 400) this.queue.push([id, d]); return; } this.host ? this.fromMate(id, d) : this.fromHost(d); }
  fromMate(id, d) {
    const m = this.mates.get(id), S = this.g.S;
    if (d.k === 'hi') {
      if (m) return; if (d.v !== V) return this.net.send(id, { k: 'old' }); const used = this.everybody.map(q => q.seat), seat = [0, 1, 2, 3].find(s => !used.includes(s)); if (seat === undefined) return this.net.send(id, { k: 'full' });
      const n = this.add([id, seat, d.n, d.h, d.g, 0]); this.net.send(id, { k: 'you', id }); this.roster(); Sound.play('star', .8); this.g.say(`${n.name} is here!`, 2); if (this.phase === 'play') { n.start(); this.net.send(id, { k: 'go', P: this.plan() }); this.board(); } return;
    }
    if (!m) return; if (d.k === 'p') { if (d.q > (m.q || 0)) { m.q = d.q; m.put(d.p); } return; } if (this.phase !== 'play') return;
    if (d.k === 'take') { const l = S.loot.find(q => q.id === d.id); if (l && !m.P.out && Math.hypot(l.x - m.to.x, l.z - m.to.z) < 4.5) this.give(m, l); }
    else if (d.k === 'drop') { this.fall(m, d.L); this.net.all({ k: 'drop', who: id, L: d.L }, 0, id); }
    else if (d.k === 'bank') this.score(m, num(d.v, 0, 30000));
    else if (d.k === 'n') this.g.noise(num(d.n, 0, 60), num(d.x), num(d.z), { raw: d.r });
    else if (d.k === 'ram') this.push(m, d.to, num(d.x, -1, 1), num(d.z, -1, 1));
  }
  fromHost(d) {
    const S = this.g.S, who = d.who === this.me.id ? this.me : this.mates.get(d.who);
    if (d.k === 'you') this.me.id = String(d.id); else if (d.k === 'full' || d.k === 'old') { this.net.close(); this.ui.left(d.k); }
    else if (d.k === 'who') { for (const c of d.L.slice(0, SEATS)) { const id = String(c[0]); if (id === this.me.id) { this.me.seat = clamp(c[1] | 0, 0, 3); this.me.score = num(c[5], 0, MAXV); this.look(); } else if (!this.mates.has(id)) this.add(c); } if (this.phase === 'busy') this.phase = 'lobby'; this.show(); this.board(); }
    else if (d.k === 'bye') this.left(String(d.id)); else if (d.k === 'go') this.join(d.P);
    else if (this.phase !== 'play') return;
    else if (d.k === 's') { if (d.q <= this.last) return; this.last = d.q; if (this.queue) return; S.t = num(d.t, 0, 999); S.noise = num(d.n, 0, 100); S.quietT = 0; this.g.foes.unpack(d.f); for (const [id, ...p] of d.R) this.mates.get(id)?.put(p); }
    else if (d.k === 'got') { const l = S.loot.find(q => q.id === d.id) || S.fall.find(q => q.id === d.id); if (l && who) { const i = S.fall.indexOf(l); if (i >= 0) { S.fall.splice(i, 1); S.loot.push(l); } this.take(who, l); } }
    else if (d.k === 'drop') { if (who && who !== this.me) this.fall(who, d.L); } else if (d.k === 'score') { if (who) this.scored(who, num(d.v, 0, MAXV), num(d.s, 0, MAXV)); }
    else if (d.k === 'new') this.appear(d.L); else if (d.k === 'at') { const l = S.loot.find(q => q.id === d.id) || S.fall.find(q => q.id === d.id); if (l) { l.x = num(d.x); l.z = num(d.z); l.vx = l.vz = 0; l.mesh.position.x = l.x; l.mesh.position.z = l.z; } }
    else if (d.k === 'me') this.happen(d.w, d.a || []); else if (d.k === 'e') this.hear(d.L); else if (d.k === 'end') this.finish(d.L);
  }

  /* ---------- a round ---------- */
  start() { // host: pick a house and go
    if (!this.host || this.phase === 'play') return; const n = this.nr++, p = n ? pick([0, 1, 2, 3, 4].filter(q => q !== this.old)) : 0, w = n && Math.random() < .4 ? pick(['storm', 'dark']) : ''; this.old = p; for (const m of this.everybody) m.score = 0; this.phase = 'play'; this.queue = []; this.g.begin(rumble(p, w), null, () => { this.begun(); this.net.all({ k: 'go', P: this.plan() }); this.flush(); });
  }
  join(P) { if (!PLACES[P.p]) return; this.phase = 'play'; this.queue = []; this.last = -1; this.g.begin(rumble(P.p, P.w), P, () => { this.begun(); for (const m of this.mates.values()) for (const [id, type] of P.H[m.id] || []) if (LOOT[type]) { const l = this.g.thing(type, m.P.x, 1, m.P.z); l.id = id; this.stack(m, l); l.fly = 1; } this.flush(); }); }
  begun() { const [x, z] = spot(this.me.seat); Object.assign(this.g.P, { x, z, hid: 0, out: 0, safe: 0 }); for (const m of this.mates.values()) m.start(); this.warned = 0; this.refill = 3; this.tick = 0; this.events = []; this.show(); this.board(); this.g.say(this.g.touch() ? 'Loot to the green ring! Arrow = ram' : 'Loot to the green ring! E = ram friends', 5); }
  flush() { const q = this.queue || []; this.queue = null; for (const [id, d] of q) try { this.host ? this.fromMate(id, d) : this.fromHost(d); } catch { /* old news */ } }
  plan() { const S = this.g.S, H = {}; for (const m of this.mates.values()) H[m.id] = m.tower.items.map(l => [l.id, l.type]); H[this.me.id] = this.g.tower.items.map(l => [l.id, l.type]); return { p: S.l.p, w: S.l.w, t: r2(S.t), want: S.want, f: this.g.foes.seats(), L: [...S.loot, ...S.fall].map(l => [l.id, l.type, r2(l.x), S.fall.includes(l) ? 0 : r2(l.y), r2(l.z)]), H }; }
  finish(L) { // time is up
    if (this.phase !== 'play') return; if (this.host) { L = this.everybody.map(m => [m.id, m.score]); this.net.all({ k: 'end', L }); } for (const [id, s] of L) { const m = id === this.me.id ? this.me : this.mates.get(id); if (m) m.score = num(s, 0, MAXV); }
    this.phase = 'end'; const R = this.ranks; this.win = R[0].score > 0 && R[0].score === this.me.score; this.coins = Math.round(this.me.score / 5); this.g.over(this.coins, this.win); this.show(); Sound.play(this.win ? 'fanfare' : 'win', 1);
  }

  /* ---------- loot ---------- */
  want(l) { if (this.host) this.give(this.me, l); else if (!(l.asked > this.g.time)) { l.asked = this.g.time + .5; this.net.send('host', { k: 'take', id: l.id }); } }
  give(m, l) { this.net.all({ k: 'got', id: l.id, who: m.id }); this.take(m, l); }
  take(m, l) { if (m === this.me) { if (!this.g.P.out) this.g.grab(l); else { this.g.S.loot.splice(this.g.S.loot.indexOf(l), 1); this.g.trash(l); } return; } const L = this.g.S.loot, i = L.indexOf(l); if (i >= 0) L.splice(i, 1); this.g.calm(l); this.stack(m, l); this.g.fx.sparkle(l.fx, l.fy + .4, l.fz, 6); }
  stack(m, l) { const x = l.x, y = l.y, z = l.z; m.tower.push(l); l.fx = x; l.fy = y; l.fz = z; l.squash = 0; }
  dropped(L) { const d = { k: 'drop', who: this.me.id, L: L.map(l => [l.id, ...[l.x, l.y, l.z, l.vx, l.vy, l.vz, l.sx, l.sz].map(r3)]) }; this.host ? this.net.all(d) : this.net.send('host', d); }
  fall(m, L) { for (const [id, x, y, z, vx, vy, vz, sx, sz] of L.slice(0, 40)) { const T = m.tower.items, i = T.findIndex(q => q.id === id); if (i < 0) continue; const l = T[i]; T.splice(i, 1); Object.assign(l, { x: num(x), y: num(y, 0, 20), z: num(z), vx: num(vx, -12, 12), vy: num(vy, -12, 12), vz: num(vz, -12, 12), sx: num(sx), sz: num(sz), hits: 0 }); l.mesh.scale.setScalar(1); this.g.S.fall.push(l); } }
  settled(l) { if (this.host) this.net.all({ k: 'at', id: l.id, x: r2(l.x), z: r2(l.z) }); }
  bank() { const T = this.g.tower, v = this.g.value(); this.g.emptied(); if (this.host) this.score(this.me, v); else this.net.send('host', { k: 'bank', v }); }
  score(m, v) { this.scored(m, m.score + v, v); this.net.all({ k: 'score', who: m.id, v: m.score, s: v }); }
  scored(m, total, v) { m.score = total; if (m !== this.me) m.empty(); const mine = m === this.me; this.g.fx.confetti(STASH.x, 1, STASH.z); this.g.fx.word(`+${v}`, STASH.x, 2.4 + m.seat * .3, STASH.z, { c: COLORS[m.seat][0], s: 1, d: 1.6 }); Sound.play(mine ? 'buy' : 'coin', mine ? 1 : .6); this.board(); }
  appear(L) { for (const [id, type, x, y, z] of L.slice(0, 60)) if (LOOT[type] && !this.g.S.loot.some(q => q.id === id)) { const l = this.g.thing(type, num(x), num(y, 0, 4), num(z)); l.id = id; this.g.S.loot.push(l); this.g.fx.sparkle(l.x, l.y + .4, l.z, 14); } }
  restock() { // host: the house never runs empty
    const S = this.g.S, all = [this.g.P, ...[...this.mates.values()].map(m => m.P)]; if (S.loot.length + S.fall.length >= 11 + this.mates.size * 2) return; const type = pick(S.l.place.loot.filter(t => LOOT[t])), wide = LOOT[type].wide;
    const free = slots.filter(s => (!wide || s.floor || s.y < .7) && !S.loot.some(l => Math.hypot(l.x - s.x, l.z - s.z) < .8) && all.every(p => Math.hypot(p.x - s.x, p.z - s.z) > 4)); if (!free.length) return; const s = pick(free), L = [[this.g.id(), type, r2(s.x), r2(s.y), r2(s.z)]]; this.appear(L); this.net.all({ k: 'new', L });
  }

  /* ---------- trouble ---------- */
  target(m) { // which raccoon does this dog, person or camera care about?
    let best = AWAY, bd = 1e9; const chase = m.state === 'chase' || m.state === 'shock' || m.state === 'play'; for (const p of [this.g.P, ...[...this.mates.values()].map(q => q.P)]) { if (p.out || p.hid > 0 || p.safe > 0) continue; const d = Math.hypot(p.x - m.x, p.z - m.z) + (d => d > 9 || this.g.sees(m.x, m.z, p.x, p.z) ? 0 : 6)(Math.hypot(p.x - m.x, p.z - m.z)) - (chase && m.prey === p ? 3 : 0); if (d < bd) { bd = d; best = p; } } m.prey = best; return this.aim = best;
  }
  all() { return [this.g.P, ...[...this.mates.values()].map(q => q.P)].filter(p => !p.out && !(p.hid > 0) && !(p.safe > 0)); }
  hit(w, ...a) { const p = this.aim; if (p === this.g.P) return this.happen(w, a); const m = [...this.mates.values()].find(q => q.P === p); if (m) this.net.send(m.id, { k: 'me', w, a: a.map(r2) }); }
  caught(O) { this.g.fx.word('GOTCHA!', O.x, 3.1, O.z, { c: '#ff9f7a', s: 1.2, d: 1.6 }); this.tell('w', ['GOTCHA!', O.x, 3.1, O.z, { c: '#ff9f7a', s: 1.2, d: 1.6 }]); Object.assign(O, { state: 'search', goal: 'look', t: 2.4, search: 12, spot: 0, path: [], spd: 0, look_: 0, hurry: false }); this.hit('caught'); this.aim.safe = 5; this.aim = AWAY; } // back on their feet a few seconds later
  push(from, to, x, z) { const m = to === this.me.id ? this.me : this.mates.get(to); if (!m || m === from) return; if (m === this.me) this.happen('ram', [x, z]); else this.net.send(m.id, { k: 'me', w: 'ram', a: [x, z] }); }
  happen(w, a) { // something happens to my own raccoon
    const { g } = this, P = g.P, x = num(a[0]), z = num(a[1]); if (P.out) return;
    if (w === 'caught') { P.out = 2.3; P.vx = P.vz = P.spd = 0; if (g.tower.items.length) g.drop(0); Sound.play('hey', 1); Sound.play('lose', .7); g.shake(.3); g.say('Caught! Your pile is gone', 2); }
    else if (w === 'slurp') g.slurp({ x, z }); else if (w === 'shove') g.shove(x, z);
    else if (w === 'ram') { if (this.ramT > g.time || P.hid > 0) return; this.ramT = g.time + 1.2; const n = g.tower.items.length; Sound.play('bump', 1); g.shake(.3); P.vx += x * 9; P.vz += z * 9; P.panic = 1; if (n) g.drop(Math.floor(n / 2), x * 2.5, z * 2.5); g.tower.shove(x * 2, z * 2); g.fx.word('BAM!', P.x, 2.2, P.z, { c: '#ffd35c', s: 1 }); }
  }
  noise(n, x, z, o) { this.net.send('host', { k: 'n', n: r2(n), x: r2(x), z: r2(z), r: o.raw ? 1 : 0 }); }
  tell(k, a) { if (this.host && this.net.links.size && this.events.length < 40) this.events.push([k, ...a]); }
  hear(L) { const f = this.g.fx; for (const [k, ...a] of L.slice(0, 40)) { if (k === 'w') f.word(String(a[0]).slice(0, 30), num(a[1]), num(a[2]), num(a[3]), a[4] || {}); else if (k === 'p') f.puff(num(a[0]), num(a[1]), num(a[2]), num(a[3], 0, 12)); else if (k === 'k') f.sparkle(num(a[0]), num(a[1]), num(a[2]), num(a[3], 0, 20), num(a[4], 0, 0xffffff)); else if (k === 'r') f.ring(num(a[0]), num(a[1]), num(a[2], 0, 9), num(a[3], 0, 0xffffff)); else if (k === 's') Sound.play(String(a[0]), num(a[1], 0, 1.5), num(a[2] ?? 1, .3, 3)); } }

  /* ---------- every frame ---------- */
  step(dt) {
    const { g } = this, P = g.P, S = g.S, play = S.mode === 'play'; for (const m of this.mates.values()) m.step(dt, !play); if (this.ring) { this.ring.visible = true; this.ring.position.set(P.x, .045, P.z); }
    P.hid = Math.max(0, (P.hid || 0) - dt); P.safe = Math.max(0, (P.safe || 0) - dt); g.coon.root.visible = !(P.hid > 0 && Math.sin(g.time * 28) > .3); if (!play) return;
    if (P.out > 0) { P.out -= dt; g.limp(dt); if (P.out <= 0) { const [x, z] = spot(this.me.seat); Object.assign(P, { x, z, vx: 0, vz: 0, a: -.2, out: 0, hid: 2.2 }); g.tower.bx = null; g.coon.root.rotation.y = P.a; g.fx.puff(x, .4, z, 14, .3); Sound.play('whoosh', 1); } }
    else for (const m of this.mates.values()) { // bump into friends, or ram them
      const q = m.P; if (q.out) continue; const dx = P.x - q.x, dz = P.z - q.z, d = Math.hypot(dx, dz) || .01;
      if (S.dash > 0 && d < 1.25 && !(m.hot > g.time)) { m.hot = g.time + 1; S.dash = 0; const x = -dx / d, z = -dz / d; P.vx = -x * 3; P.vz = -z * 3; if (this.host) this.push(this.me, m.id, x, z); else this.net.send('host', { k: 'ram', to: m.id, x: r2(x), z: r2(z) }); Sound.play('bump', 1); g.shake(.2); g.fx.word('BAM!', q.x, 2.4, q.z, { c: '#ffd35c', s: 1 }); g.fx.puff(q.x, .6, q.z, 8); }
      else if (d < .72) { const k = (.72 - d) * .5 / d, h = collide(P.x + dx * k, P.z + dz * k, .34); P.x = h.x; P.z = h.z; }
    }
    if (this.host) { if ((this.refill -= dt) < 0) { this.refill = 1.4; this.restock(); } if (S.t >= TIME) return this.finish(); }
    const left = TIME - S.t; if (left < 30 && !this.warned) { this.warned = 1; Sound.play('rooster', .4); g.say('30 seconds left!', 2.2); } if (left < 10 && Math.ceil(left) !== this.beep) { this.beep = Math.ceil(left); if (left > 0) { Sound.play('tick', 1, 1.2); g.say(String(this.beep), .7); } }
    if ((this.tick += dt) >= RATE) { this.tick %= RATE; const p = [r2(P.x), r2(P.z), r2(P.a), r2(P.vx), r2(P.vz), r2(P.run), (P.out > 0 ? 1 : 0) | (P.hid > 0 ? 2 : 0), r2(clamp(P.panic))]; this.seq++; if (!this.host) this.net.send('host', { k: 'p', q: this.seq, p }, true); else { this.net.all({ k: 's', q: this.seq, t: r2(S.t), n: r2(S.noise), f: g.foes.pack(), R: [[this.me.id, ...p], ...[...this.mates.values()].map(m => [m.id, ...m.pack()])] }, true); if (this.events.length) { this.net.all({ k: 'e', L: this.events }); this.events = []; } } }
  }
  board() { this.ui.board(this.phase === 'play' ? this.ranks.map(m => ({ name: m.name, score: m.score, c: COLORS[m.seat][0], me: m === this.me })) : null); }
}
