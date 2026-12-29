// Raccoon Rumble: 2 to 4 friends rob the same house at the same time. The most loot in the trash cans wins.
// The host's game decides about people, dogs, noise and who gets which loot; everybody moves their own raccoon and balances their own pile.
import * as THREE from 'three';
import { clamp, damp, angDamp, lerp, rnd, pick } from './geo.js';
import { Net, SEATS } from './net.js';
import { Raccoon } from './folk.js';
import { Tower } from './tower.js';
import { HATS, hatMesh } from './hats.js';
import { clean } from './chat.js';
import { LOOT } from './loot.js';
import { PLACES, rumble } from './levels.js';
import { STASH, START, slots, collide } from './level.js';
import { Sound } from './audio.js';
import { Fun, TWISTS, ITEMS, AWARDS, RUSH, FREEZE } from './twists.js';
import { Brain } from './bots.js';

export const TIME = 120, COLORS = [['#ff6a5e', 0xe8433f, 0x3e63d6], ['#6db4ff', 0x2f7bf0, 0x2f7bf0], ['#6fe89a', 0x25b562, 0x25b562], ['#ffd94a', 0xffc02a, 0xf0a010]]; // text, scarf, backpack
for (const L of [LOOT, HATS, TWISTS, ITEMS]) Object.setPrototypeOf(L, null); // a made-up name in a message finds nothing
const HOME = { ...STASH }, CUP = 3, count = () => ({ ram: 0, king: 0, pig: 0, slip: 0, boom: 0, caught: 0, hit: 0, item: 0, best: 0, zero: 1 }), V = 2, RATE = 1 / 15, AWAY = { x: 99, z: 99, vx: 0, vz: 0, spd: 0, run: 0, panic: 0, hid: 1, out: 0 }, MAXV = 100000;
const num = (v, lo = -99, hi = 99) => Number.isFinite(v) ? clamp(v, lo, hi) : 0, r2 = v => Math.round(v * 100) / 100, r3 = v => Math.round(v * 1000) / 1000;
const nick = t => String(t ?? '').replace(/[^\w .-]/g, '').trim().slice(0, 20) || 'Raccoon', FIRST = ['Sneaky', 'Chubby', 'Fluffy', 'Wobbly', 'Speedy', 'Sleepy', 'Greedy', 'Cheeky', 'Tiny', 'Sticky'], LAST = ['Bandit', 'Biscuit', 'Paws', 'Pickle', 'Noodle', 'Waffle', 'Button', 'Muffin', 'Pebble', 'Nugget'];
export const randomName = () => pick(FIRST) + ' ' + pick(LAST);

class Mate { // another player's raccoon
  constructor(g, i) {
    Object.assign(this, i); this.g = g; this.P = { x: START.x, z: START.z, vx: 0, vz: 0, a: 0, spd: 0, run: 0, panic: 0, hid: 0, out: 0, safe: 0 }; this.to = { x: START.x, z: START.z, a: 0 }; this.tower = new Tower(); this.tower.cap = 20; this.base = new THREE.Vector3(); this.hot = 0; this.wins = this.wins || 0; this.n = count(); this.item = null; this.up = 0;
    const c = this.coon = new Raccoon(); c.tint(COLORS[i.seat][1], COLORS[i.seat][2]); if (i.gold) c.goldTail(); if (HATS[i.hat]) { const h = hatMesh(i.hat); h.position.set(0, .645, -.02); h.rotation.x = -.14; c.head.add(h); } c.root.visible = false; g.scene.add(c.root); this.ring = ringMesh(COLORS[i.seat][1]); g.scene.add(this.ring);
  }
  empty() { for (const l of this.tower.items) this.g.trash(l); this.tower.reset(); }
  start() { this.empty(); const [x, z] = spot(this.seat); Object.assign(this.P, { x, z, vx: 0, vz: 0, a: 0, spd: 0, run: 0, panic: 0, hid: 0, out: 0, safe: 0 }); Object.assign(this.to, { x, z, a: 0 }); this.tower.reset(); }
  gone() { this.empty(); this.g.scene.remove(this.coon.root, this.ring); this.coon.root.traverse(o => o.isMesh && o.geometry.dispose()); this.ring.geometry.dispose(); this.ring.material.dispose(); }
  put(p) { const [x, z, a, vx, vz, run, f, panic] = p, P = this.P, t = this.to; t.x = num(x); t.z = num(z); t.a = num(a); P.vx = num(vx, -14, 14); P.vz = num(vz, -14, 14); P.run = num(run, 0, 1); P.panic = num(panic, 0, 1); P.hid = f & 2 ? 1 : 0; const out = f & 1; if (P.out && !out) { P.x = t.x; P.z = t.z; } P.out = out; }
  pack() { const P = this.P, t = this.to; return [r2(t.x), r2(t.z), r2(t.a), r2(P.vx), r2(P.vz), r2(P.run), (P.out ? 1 : 0) | (P.hid ? 2 : 0), r2(P.panic)]; }
  step(dt, party) {
    const P = this.P, t = this.to, c = this.coon; P.safe = Math.max(0, P.safe - dt); t.x += P.vx * dt; t.z += P.vz * dt; if (Math.hypot(t.x - P.x, t.z - P.z) > 4) { this.tower.carry(t.x - P.x, t.z - P.z); P.x = t.x; P.z = t.z; } P.x = damp(P.x, t.x, 14, dt); P.z = damp(P.z, t.z, 14, dt); P.a = angDamp(P.a, t.a, 14, dt); P.spd = damp(P.spd, Math.hypot(P.vx, P.vz), 14, dt);
    c.root.visible = !(P.hid && Math.sin(this.g.time * 28) > .3); c.root.position.set(P.x, P.out ? .55 : 0, P.z); c.root.rotation.y = P.a; const T = this.tower; c.update(dt, { speed: P.spd, run: P.run, load: T.load, stress: T.stress, panic: P.panic, mode: party ? 'dance' : P.out ? 'caught' : 'play', lookX: 0, lookY: 0 }); if (P.out) c.root.position.y = .55;
    if (c.step && P.run > .35 && !party) this.g.fx.puff(P.x, .06, P.z, 2, .13); this.g.basePoint(c, P, this.base); T.update(dt, this.base, P.a, Math.sin(c.phase) * lerp(.035, .085, P.run) * clamp(P.spd / 1.5)); // its own game decides when it falls
    this.ring.visible = true; this.ring.position.set(P.x, .045, P.z);
  }
}
const ringMesh = c => { const m = new THREE.Mesh(new THREE.RingGeometry(.52, .66, 28).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: .75, depthWrite: false })); m.visible = false; return m; };
const spot = seat => [START.x + [0, -1.1, 1.1, -2.2][seat], START.z + [0, .3, .3, 0][seat]];

export class Party {
  // g = the game (see main.js), me = { name, hat, gold }, ui = what to show: { state(view), left(why) }
  constructor(g, me, ui) { this.g = g; this.me = { id: 'host', seat: 0, score: 0, wins: 0, n: count(), item: null, ...me }; this.ui = ui; this.mates = new Map(); this.phase = 'busy'; this.queue = null; this.tick = 0; this.seq = 0; this.last = -1; this.events = []; this.aim = AWAY; this.coins = 0; }
  get host() { return this.net.host; } get code() { return this.net.code; }
  get everybody() { return [this.me, ...this.mates.values()].sort((a, b) => a.seat - b.seat); }
  get ranks() { return this.everybody.sort((a, b) => b.score - a.score || a.seat - b.seat); }
  by(id) { return id === this.me.id ? this.me : this.mates.get(id); }
  body(m) { return m === this.me ? this.g.P : m.P; }
  pile(m) { return (m === this.me ? this.g.tower : m.tower).items; }
  get people() { return this.everybody.filter(m => !m.bot).length; }
  home(m) { const [x, z] = spot(m.seat); Object.assign(m.P, { x, z, vx: 0, vz: 0 }); Object.assign(m.to, { x, z, a: 0 }); }
  tidy() { if (this.fun) this.fun.close(); this.fun = null; Object.assign(STASH, HOME); Object.assign(this.g.P, { boost: 0, glue: 0, slip: 0 }); this.g.item(null); }
  /* ---------- computer raccoons ---------- */
  addBot() { if (!this.host || this.phase === 'play' || this.mates.size >= SEATS - 1) return; const used = this.everybody.map(q => q.seat), seat = [0, 1, 2, 3].find(s => !used.includes(s)), names = this.everybody.map(m => m.name), L = LAST.map(n => 'Bot ' + n).filter(n => !names.includes(n)); const m = this.add(['bot' + this.g.id(), seat, pick(L), pick(Object.keys(HATS).filter(h => !HATS[h].secret)), 0, 0, 0, 1]); m.brain = new Brain(this, m); this.roster(); }
  dropBot(id) { const m = id ? this.mates.get(id) : [...this.mates.values()].filter(m => m.bot).pop(); if (!this.host || !m || !m.bot) return false; m.gone(); this.mates.delete(m.id); this.net.all({ k: 'bye', id: m.id }); this.show(); this.board(); return true; }
  open(code) { this.net = new Net({ open: () => this.opened(), join: () => {}, msg: (id, d) => this.msg(id, d), left: id => this.left(id), fail: why => this.ui.left(why) }); this.net.open(code); this.show(); }
  opened() { if (this.host) { this.phase = 'lobby'; this.look(); } else this.net.send('host', { k: 'hi', v: V, n: this.me.name, h: this.me.hat, g: this.me.gold ? 1 : 0 }); this.show(); }
  show() { this.ui.state(this); }
  look() { this.g.tint(COLORS[this.me.seat]); if (!this.ring) { this.ring = ringMesh(0xffffff); this.g.scene.add(this.ring); } this.ring.material.color.setHex(COLORS[this.me.seat][1]); }
  close() { if (this.shut) return; this.shut = true; this.tidy(); this.net.close(); for (const m of this.mates.values()) m.gone(); this.mates.clear(); if (this.ring) { this.g.scene.remove(this.ring); this.ring.geometry.dispose(); this.ring.material.dispose(); } this.g.tint(null); for (const k of ['hid', 'out', 'safe']) delete this.g.P[k]; }

  /* ---------- who is here ---------- */
  card(m) { return [m.id, m.seat, m.name, m.hat || '', m.gold ? 1 : 0, m.score, m.wins, m.bot ? 1 : 0]; }
  roster() { this.net.all({ k: 'who', L: this.everybody.map(m => this.card(m)), p: this.phase === 'play' ? 'play' : this.phase }); this.show(); }
  add(c) { const [id, seat, name, hat, gold, score, wins, bot] = c, m = new Mate(this.g, { id: String(id), seat: clamp(seat | 0, 0, SEATS - 1), name: nick(name), hat: HATS[hat] ? hat : '', gold: !!gold, score: num(score, 0, MAXV), wins: num(wins, 0, CUP), bot: !!bot }); this.mates.set(m.id, m); return m; }
  left(id) { const m = this.mates.get(id); if (!m) return; m.gone(); this.mates.delete(id); if (this.host) { this.net.all({ k: 'bye', id }); Sound.play('no', .6); } if (!m.bot) this.g.say(`${m.name} left`, 2); this.show(); this.board(); }

  /* ---------- chat ---------- */
  say(t) { t = clean(t); if (!t || this.phase !== 'play') return; const now = performance.now(); if (now - (this.saidAt || -9e3) < 700) return; this.saidAt = now; this.heard(this.me, t); this.host ? this.net.all({ k: 'chat', who: this.me.id, t }) : this.net.send('host', { k: 'chat', t }); }
  heard(m, t) { t = clean(t); if (t) this.ui.chat(m === this.me ? 'You' : m.name, COLORS[m.seat][0], t, m === this.me); }

  /* ---------- messages ---------- */
  msg(id, d) { if (this.queue && d.k !== 's') { if (this.queue.length < 400) this.queue.push([id, d]); return; } this.host ? this.fromMate(id, d) : this.fromHost(d); }
  fromMate(id, d) {
    const m = this.mates.get(id), S = this.g.S;
    if (d.k === 'hi') {
      if (m) return; if (d.v !== V) return this.net.send(id, { k: 'old' }); if (this.mates.size >= SEATS - 1) this.dropBot(); const used = this.everybody.map(q => q.seat), seat = [0, 1, 2, 3].find(s => !used.includes(s)); if (seat === undefined) return this.net.send(id, { k: 'full' });
      const n = this.add([id, seat, d.n, d.h, d.g, 0]); this.net.send(id, { k: 'you', id }); this.roster(); Sound.play('star', .8); this.g.say(`${n.name} is here!`, 2); if (this.phase === 'play') { n.start(); this.net.send(id, { k: 'go', P: this.plan() }); this.board(); } return;
    }
    if (!m) return; if (d.k === 'p') { if (d.q > (m.q || 0)) { m.q = d.q; m.put(d.p); } return; } if (this.phase !== 'play') return;
    if (d.k === 'take') { const l = S.loot.find(q => q.id === d.id); if (l && !m.P.out && Math.hypot(l.x - m.to.x, l.z - m.to.z) < 4.5) this.give(m, l); }
    else if (d.k === 'drop') { this.fall(m, d.L); this.net.all({ k: 'drop', who: id, L: d.L }, 0, id); }
    else if (d.k === 'chat') { const now = performance.now(), t = clean(d.t); if (!t || now - (m.saidAt || -9e3) < 500) return; m.saidAt = now; this.heard(m, t); this.net.all({ k: 'chat', who: id, t }, 0, id); }
    else if (d.k === 'bank') this.score(m, num(d.v, 0, 30000));
    else if (d.k === 'use') this.fun.use(m); else if (d.k === 'box') this.fun.open(m, d.id); else if (d.k === 'slip') this.fun.slipOn(d.id, m); else if (d.k === 'pig') this.fun.hitPig(m);
    else if (d.k === 'n') this.g.noise(num(d.n, 0, 60), num(d.x), num(d.z), { raw: d.r });
    else if (d.k === 'ram') this.push(m, d.to, num(d.x, -1, 1), num(d.z, -1, 1));
  }
  fromHost(d) {
    const S = this.g.S, who = d.who === this.me.id ? this.me : this.mates.get(d.who);
    if (d.k === 'you') this.me.id = String(d.id); else if (d.k === 'full' || d.k === 'old') { this.net.close(); this.ui.left(d.k); }
    else if (d.k === 'who') { for (const c of d.L.slice(0, SEATS)) { const id = String(c[0]); if (id === this.me.id) { this.me.seat = clamp(c[1] | 0, 0, 3); this.me.score = num(c[5], 0, MAXV); this.me.wins = num(c[6], 0, CUP); this.look(); } else if (!this.mates.has(id)) this.add(c); } if (this.phase === 'busy') this.phase = 'lobby'; this.show(); this.board(); }
    else if (d.k === 'bye') this.left(String(d.id)); else if (d.k === 'go') this.join(d.P);
    else if (this.phase !== 'play') return;
    else if (d.k === 's') { if (d.q <= this.last) return; this.last = d.q; if (this.queue) return; S.t = num(d.t, -9, 999); if (this.fun) this.fun.unpack(d.T); S.noise = num(d.n, 0, 100); S.quietT = 0; this.g.foes.unpack(d.f); for (const [id, ...p] of d.R) this.mates.get(id)?.put(p); }
    else if (d.k === 'got') { const l = S.loot.find(q => q.id === d.id) || S.fall.find(q => q.id === d.id); if (l && who) { const i = S.fall.indexOf(l); if (i >= 0) { S.fall.splice(i, 1); S.loot.push(l); } this.take(who, l); } }
    else if (d.k === 'drop') { if (who && who !== this.me) this.fall(who, d.L); } else if (d.k === 'score') { if (who) this.scored(who, num(d.v, 0, MAXV), num(d.s, 0, MAXV)); }
    else if (d.k === 'plus') { if (who) this.plus(who, num(d.v, 0, MAXV), num(d.s, 0, MAXV), d.q); } else if (d.k === 'bx') this.fun.putBoxes(d.L); else if (d.k === 'bg') { if (who) this.fun.got(who, d.id, d.it); } else if (d.k === 'used') { if (who) this.fun.used(who, d.it, this.by(d.to)); } else if (d.k === 'peel') this.fun.putPeel(...d.p); else if (d.k === 'pz') this.fun.slipOn(d.id); else if (d.k === 'move') this.moved(d.L); else if (d.k === 'tp') this.fun.teleport(d.L); else if (d.k === 'sky') this.sky(d.L);
    else if (d.k === 'new') this.appear(d.L); else if (d.k === 'at') { const l = S.loot.find(q => q.id === d.id) || S.fall.find(q => q.id === d.id); if (l) { l.x = num(d.x); l.z = num(d.z); l.vx = l.vz = 0; l.mesh.position.x = l.x; l.mesh.position.z = l.z; } }
    else if (d.k === 'chat') { if (who && who !== this.me) this.heard(who, d.t); } else if (d.k === 'me') this.happen(d.w, d.a || []); else if (d.k === 'e') this.hear(d.L); else if (d.k === 'end') this.finish(d.L);
  }

  /* ---------- a round ---------- */
  start() { // host: pick a house and go
    if (!this.host || this.phase === 'play') return; if (this.mates.size === 0) { this.addBot(); this.addBot(); } const D = this.g.deck, first = !D.bag; D.bag = (D.bag || []).filter(k => TWISTS[k]); if (!D.bag.length) { D.bag = Object.keys(TWISTS).map(k => [Math.random(), k]).sort((a, b) => a[0] - b[0]).map(q => q[1]); if (first) D.bag.push(...D.bag.splice(D.bag.findIndex(k => ['loot', 'pig', 'bin'].includes(k)), 1)); else if (D.bag[7] === D.last) D.bag.reverse(); } /* like a deck of cards, remembered between parties: all 8 before one comes back */ this.twist = D.last = (__DEV__ && this.bag?.pop()) || D.bag.pop(); const n = first ? 0 : 1, p = n ? pick([0, 1, 2, 3, 4].filter(q => q !== D.old)) : 0, w = this.twist === 'dark' ? 'dark' : n && Math.random() < .25 ? 'storm' : ''; D.old = p; this.g.store(); const again = this.everybody.some(m => m.wins >= CUP); for (const m of this.everybody) { m.score = 0; m.n = count(); if (again) m.wins = 0; } this.tidy(); this.phase = 'play'; this.queue = []; this.g.begin(rumble(p, w), null, () => { this.begun(this.twist); this.g.S.t = -FREEZE; this.net.all({ k: 'go', P: this.plan() }); this.flush(); });
  }
  join(P) { if (!PLACES[P.p]) return; const again = this.everybody.some(m => m.wins >= CUP); for (const m of this.everybody) { m.award = null; if (again) m.wins = 0; } this.tidy(); this.phase = 'play'; this.queue = []; this.last = -1; this.g.begin(rumble(P.p, P.w), P, () => { for (const [id, s, w] of P.s || []) { const m = this.by(id); if (m) { m.score = num(s, 0, MAXV); m.wins = num(w, 0, CUP); } } this.begun(P.T, P.X); for (const m of this.mates.values()) for (const [id, type] of P.H[m.id] || []) if (LOOT[type]) { const l = this.g.thing(type, m.P.x, 1, m.P.z); l.id = id; this.stack(m, l); l.fly = 1; } this.flush(); }); }
  begun(twist, X) { const [x, z] = spot(this.me.seat); Object.assign(this.g.P, { x, z, hid: 0, out: 0, safe: 0 }); for (const m of this.mates.values()) { m.start(); if (m.brain) m.brain.reset(); } this.fun = new Fun(this, twist, X); this.go = false; this.g.twist(this.fun.id, X && this.g.S.t > 0); this.warned = 0; this.refill = 3; this.tick = 0; this.events = []; this.show(); this.board(); }
  flush() { const q = this.queue || []; this.queue = null; for (const [id, d] of q) try { this.host ? this.fromMate(id, d) : this.fromHost(d); } catch { /* old news */ } }
  plan() { const S = this.g.S, H = {}; for (const m of this.mates.values()) H[m.id] = m.tower.items.map(l => [l.id, l.type]); H[this.me.id] = this.g.tower.items.map(l => [l.id, l.type]); return { p: S.l.p, w: S.l.w, t: r2(S.t), want: S.want, f: this.g.foes.seats(), T: this.fun.id, X: this.fun.state(), s: this.everybody.map(m => [m.id, m.score, m.wins]), L: [...S.loot, ...S.fall].map(l => [l.id, l.type, r2(l.x), S.fall.includes(l) ? 0 : r2(l.y), r2(l.z)]), H }; }
  finish(L) { // time is up
    if (this.phase !== 'play') return; if (this.host) { const R = this.ranks; if (R[0].score > 0 && R[0].score !== R[1]?.score) R[0].wins++; const A = this.awards(); L = this.everybody.map(m => [m.id, m.score, m.wins, ...(A.get(m) || [AWARDS.length - 1, 0])]); this.net.all({ k: 'end', L }); } for (const [id, s, w, a, n] of L) { const m = this.by(id); if (m) { m.score = num(s, 0, MAXV); m.wins = num(w, 0, CUP); m.award = AWARDS[a | 0] ? [a | 0, num(n, 0, MAXV) | 0] : null; } }
    this.phase = 'end'; const R = this.ranks; this.win = R[0].score > 0 && R[0].score === this.me.score; this.champ = R.find(m => m.wins >= CUP) || null; const cup = this.champ === this.me ? 200 : 0; this.coins = this.me.score + cup; this.g.earn(cup); this.g.over(this.win); this.show(); Sound.play(this.win ? 'fanfare' : 'win', 1);
  }

  awards() { const out = new Map(), L = this.everybody; AWARDS.forEach(([k, min], i) => { let b = null; for (const m of L) if (!out.has(m) && m.n[k] >= Math.max(1, min) && (!b || m.n[k] > b.n[k])) b = m; if (b && k !== 'zero') out.set(b, [i, b.n[k]]); }); return out; } // one funny award each

  /* ---------- loot ---------- */
  bonus(m, v, quiet) { m.score += v; this.net.all({ k: 'plus', who: m.id, v: m.score, s: v, q: quiet ? 1 : 0 }); this.plus(m, m.score, v, quiet); }
  plus(m, total, v, quiet) { m.score = total; if (m === this.me) this.g.earn(v, quiet); const P = this.body(m); this.g.fx.word(`+${v}`, P.x + .5, 1.9, P.z, { c: COLORS[m.seat][0], s: quiet ? .5 : .9 }); Sound.play('coin', m === this.me ? .7 : .2); this.board(); }
  move(L) { if (!L.length) return; this.net.all({ k: 'move', L }); this.moved(L); } // loot flies from one pile to another
  pluck(id) { const S = this.g.S; for (const L of [S.loot, S.fall]) { const i = L.findIndex(l => l.id === id); if (i >= 0) { const l = L.splice(i, 1)[0]; this.g.calm(l); return l; } } for (const m of this.everybody) { const L = this.pile(m), i = L.findIndex(l => l.id === id); if (i >= 0) { const l = L.splice(i, 1)[0], p = l.mesh.position; Object.assign(l, { x: p.x, y: p.y, z: p.z }); l.mesh.scale.setScalar(1); if (m === this.me) this.g.refresh(); return l; } } return null; }
  moved(L) { for (const [id, to] of L.slice(0, 60).map(([id, to]) => [this.pluck(id), this.by(to)])) { if (!id) continue; if (!to) { this.g.S.loot.push(id); continue; } if (to === this.me) { this.g.S.loot.push(id); this.take(to, id); } else this.stack(to, id); } }
  sky(L) { for (const [id, type, x, z] of L.slice(0, 6)) if (LOOT[type]) { const l = this.g.thing(type, num(x), 13, num(z)); Object.assign(l, { id, sky: 1, hits: 0, sx: rnd(-4, 4), sz: rnd(-4, 4) }); this.g.S.fall.push(l); this.g.fx.ring(l.x, l.z, 1.3, 0xffd35c); } }
  want(l) { if (this.host) this.give(this.me, l); else if (!(l.asked > this.g.time)) { l.asked = this.g.time + .5; this.net.send('host', { k: 'take', id: l.id }); } }
  give(m, l) { this.net.all({ k: 'got', id: l.id, who: m.id }); this.take(m, l); }
  take(m, l) { if (m === this.me) { if (!this.g.P.out) this.g.grab(l); else { this.g.S.loot.splice(this.g.S.loot.indexOf(l), 1); this.g.trash(l); } return; } const L = this.g.S.loot, i = L.indexOf(l); if (i >= 0) L.splice(i, 1); this.g.calm(l); this.stack(m, l); this.g.fx.sparkle(l.fx, l.fy + .4, l.fz, 6); }
  stack(m, l) { const x = l.x, y = l.y, z = l.z; m.tower.push(l); l.fx = x; l.fy = y; l.fz = z; l.squash = 0; }
  dropped(L) { const d = { k: 'drop', who: this.me.id, L: L.map(l => [l.id, ...[l.x, l.y, l.z, l.vx, l.vy, l.vz, l.sx, l.sz].map(r3)]) }; this.host ? this.net.all(d) : this.net.send('host', d); }
  fall(m, L) { for (const [id, x, y, z, vx, vy, vz, sx, sz] of L.slice(0, 40)) { const T = m.tower.items, i = T.findIndex(q => q.id === id); if (i < 0) continue; const l = T[i]; T.splice(i, 1); Object.assign(l, { x: num(x), y: num(y, 0, 20), z: num(z), vx: num(vx, -12, 12), vy: num(vy, -12, 12), vz: num(vz, -12, 12), sx: num(sx), sz: num(sz), hits: 0 }); l.mesh.scale.setScalar(1); this.g.S.fall.push(l); } }
  settled(l) { if (this.host) this.net.all({ k: 'at', id: l.id, x: r2(l.x), z: r2(l.z) }); }
  bank() { const T = this.g.tower, v = this.g.value(); this.g.emptied(); if (this.host) this.score(this.me, v); else this.net.send('host', { k: 'bank', v }); }
  score(m, v) { m.n.best = Math.max(m.n.best, v); this.scored(m, m.score + v, v); this.net.all({ k: 'score', who: m.id, v: m.score, s: v }); }
  scored(m, total, v) { m.score = total; if (m === this.me) this.g.earn(v); else m.empty(); const mine = m === this.me; this.g.fx.confetti(STASH.x, 1, STASH.z); this.g.fx.word(`+${v}`, STASH.x, 2.4 + m.seat * .3, STASH.z, { c: COLORS[m.seat][0], s: 1, d: 1.6 }); Sound.play(mine ? 'buy' : 'coin', mine ? 1 : .6); this.board(); }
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
  hit(w, ...a) { const m = this.everybody.find(q => this.body(q) === this.aim); if (!m) return; if (w === 'caught') m.n.caught++; this.hurt(m, w, a.map(r2)); }
  hurt(m, w, a = []) { if (this.fun && ['caught', 'ram', 'slip', 'boom', 'slurp'].includes(w)) this.fun.loose(m.id); if (m === this.me) this.happen(w, a); else if (m.brain) m.brain.hurt(w, a); else this.net.send(m.id, { k: 'me', w, a }); }
  caught(O) { this.g.fx.word('GOTCHA!', O.x, 3.1, O.z, { c: '#ff9f7a', s: 1.2, d: 1.6 }); this.tell('w', ['GOTCHA!', O.x, 3.1, O.z, { c: '#ff9f7a', s: 1.2, d: 1.6 }]); Object.assign(O, { state: 'search', goal: 'look', t: 4.5, search: 5, spot: 0, path: [], spd: 0, look_: 0, hurry: false }); this.hit('caught'); for (const m of this.everybody) if (this.body(m) === this.aim) this.body(m).safe = 7; this.aim = AWAY; } // back on their feet a few seconds later
  push(from, to, x, z) { const m = this.by(to); if (!m || m === from || this.body(m).out || this.body(m).hid > 0) return; from.n.ram++; m.n.hit++; this.hurt(m, 'ram', [r2(x), r2(z)]); }
  happen(w, a) { // something happens to my own raccoon
    const { g } = this, P = g.P, x = num(a[0]), z = num(a[1]), n = g.tower.items.length; if (w === 'say') return g.say(String(a[0]).slice(0, 60), 1.8); if (P.out) return;
    if (w === 'boom') { g.shake(.5); P.panic = 1; g.fx.puff(P.x, .8, P.z, 18, .4); if (n) g.drop(0, rnd(-3, 3), rnd(-3, 3)); return; }
    if (w === 'slip') { P.slip = .9; P.panic = 1; Sound.play('boing', 1); g.shake(.2); g.fx.word('WHOOPSIE!', P.x, 2.3, P.z, { c: '#ffe25c', s: 1 }); if (n && !(P.glue > 0)) g.drop(Math.floor(n / 2)); return; }
    if (w === 'caught') { P.out = 2.3; P.vx = P.vz = P.spd = 0; if (g.tower.items.length) g.drop(0); Sound.play('hey', 1); Sound.play('lose', .7); g.shake(.3); g.say('Caught! Your pile is gone', 2); }
    else if (w === 'slurp') g.slurp({ x, z }); else if (w === 'shove') g.shove(x, z);
    else if (w === 'ram') { if (this.ramT > g.time || P.hid > 0) return; this.ramT = g.time + 1.2; if (P.glue > 0 || P.boost > 0) { g.fx.word('STUCK!', P.x, 2.4, P.z, { c: '#9ff0a0', s: .8 }); P.vx += x * 4; P.vz += z * 4; return; } Sound.play('bump', 1); g.shake(.3); P.vx += x * 9; P.vz += z * 9; P.panic = 1; if (n) g.drop(Math.floor(n / 2), x * 2.5, z * 2.5); g.tower.shove(x * 2, z * 2); g.fx.word('BAM!', P.x, 2.2, P.z, { c: '#ffd35c', s: 1 }); }
  }
  noise(n, x, z, o) { this.net.send('host', { k: 'n', n: r2(n), x: r2(x), z: r2(z), r: o.raw ? 1 : 0 }); }
  tell(k, a) { if (this.host && this.net.links.size && this.events.length < 40) this.events.push([k, ...a]); }
  hear(L) { const f = this.g.fx; for (const [k, ...a] of L.slice(0, 40)) { if (k === 'y') this.g.say(String(a[0]).slice(0, 60), num(a[1], 0, 4)); else if (k === 'w') f.word(String(a[0]).slice(0, 30), num(a[1]), num(a[2]), num(a[3]), a[4] || {}); else if (k === 'p') f.puff(num(a[0]), num(a[1]), num(a[2]), num(a[3], 0, 12)); else if (k === 'k') f.sparkle(num(a[0]), num(a[1]), num(a[2]), num(a[3], 0, 20), num(a[4], 0, 0xffffff)); else if (k === 'r') f.ring(num(a[0]), num(a[1]), num(a[2], 0, 9), num(a[3], 0, 0xffffff)); else if (k === 's') Sound.play(String(a[0]), num(a[1], 0, 1.5), num(a[2] ?? 1, .3, 3)); } }

  /* ---------- every frame ---------- */
  step(dt) {
    const { g } = this, P = g.P, S = g.S, play = S.mode === 'play'; for (const m of this.mates.values()) { m.step(dt, !play); if (play && m.brain && this.fun) m.brain.step(dt); if (S.mode !== 'play') break; } if (this.ring) { this.ring.visible = true; this.ring.position.set(P.x, .045, P.z); }
    P.hid = Math.max(0, (P.hid || 0) - dt); P.safe = Math.max(0, (P.safe || 0) - dt); g.coon.root.visible = !(P.hid > 0 && Math.sin(g.time * 28) > .3); if (!play || S.mode !== 'play') return; if (!this.go && S.t >= 0) { this.go = true; this.board(); if (S.t < 2) { Sound.play('star', 1); g.say(g.touch() ? 'GO! Loot to the green ring. Arrow = ram' : 'GO! Loot to the green ring. E = ram', 3); } } if (this.fun) this.fun.step(dt);
    if (P.out > 0) { P.out -= dt; g.limp(dt); if (P.out <= 0) { const [x, z] = spot(this.me.seat); Object.assign(P, { x, z, vx: 0, vz: 0, a: -.2, out: 0, hid: 2.2 }); g.tower.bx = null; g.coon.root.rotation.y = P.a; g.fx.puff(x, .4, z, 14, .3); Sound.play('whoosh', 1); } }
    else for (const m of this.mates.values()) { // bump into friends, or ram them
      const q = m.P; if (q.out) continue; const dx = P.x - q.x, dz = P.z - q.z, d = Math.hypot(dx, dz) || .01;
      if ((S.dash > 0 || P.boost > 0) && d < 1.25 && !(q.hid > 0) && !(m.hot > g.time)) { m.hot = g.time + 1; S.dash = 0; const x = -dx / d, z = -dz / d; P.vx = -x * 3; P.vz = -z * 3; if (this.host) this.push(this.me, m.id, x, z); else this.net.send('host', { k: 'ram', to: m.id, x: r2(x), z: r2(z) }); Sound.play('bump', 1); g.shake(.2); g.fx.word('BAM!', q.x, 2.4, q.z, { c: '#ffd35c', s: 1 }); g.fx.puff(q.x, .6, q.z, 8); }
      else if (d < .72) { const k = (.72 - d) * .5 / d, h = collide(P.x + dx * k, P.z + dz * k, .34); P.x = h.x; P.z = h.z; }
    }
    if (this.host) { if ((this.refill -= dt) < 0) { this.refill = 1.4; this.restock(); } if (S.t >= TIME) return this.finish(); }
    const left = TIME - S.t; if (left < RUSH && !this.warned) { this.warned = 1; Sound.play('rooster', .5); Sound.play('fanfare', .5); g.say(`Last ${RUSH} seconds: loot pays DOUBLE!`, 2.6); g.refresh(); this.board(); } if (left < 10 && Math.ceil(left) !== this.beep) { this.beep = Math.ceil(left); if (left > 0) { Sound.play('tick', 1, 1.2); g.say(String(this.beep), .7); } }
    if ((this.tick += dt) >= RATE) { this.tick %= RATE; const p = [r2(P.x), r2(P.z), r2(P.a), r2(P.vx), r2(P.vz), r2(P.run), (P.out > 0 ? 1 : 0) | (P.hid > 0 ? 2 : 0), r2(clamp(P.panic))]; this.seq++; if (!this.host) this.net.send('host', { k: 'p', q: this.seq, p }, true); else { this.net.all({ k: 's', q: this.seq, t: r2(S.t), n: r2(S.noise), T: this.fun ? this.fun.pack() : 0, f: g.foes.pack(), R: [[this.me.id, ...p], ...[...this.mates.values()].map(m => [m.id, ...m.pack()])] }, true); if (this.events.length) { this.net.all({ k: 'e', L: this.events }); this.events = []; } } }
  }
  board() { this.ui.board(this.phase === 'play' ? this.ranks.map(m => ({ name: m.name, score: m.score, c: COLORS[m.seat][0], me: m === this.me })) : null, this.fun && this.go && { id: this.fun.id, name: this.warned ? 'Double coins!' : TWISTS[this.fun.id].name, hot: this.warned }); }
}
