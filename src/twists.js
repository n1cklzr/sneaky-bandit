// The silly part of Raccoon Rumble: every round has a twist, and mystery boxes hold items to use on each other.
// The host decides what happens (who holds the clock, where the pig runs); everybody shows it.
import { Geo, clamp, damp, angDamp, rnd, pick } from './geo.js';
import { STASH, START, collide, findPath, slots } from './level.js';
import { LOOT } from './loot.js';
import { RULES as K } from './config.js';
import { Sound } from './audio.js';

export const TWISTS = {
  loot: { name: 'Raining loot', text: 'Stuff falls from the sky. Mind your head!' },
  pig: { name: 'Golden piggy', text: 'Dash into the golden pig for coins!' },
  bin: { name: 'Runaway trash can', text: 'The trash can grew legs. Follow the green ring!' },
  potato: { name: 'Hot alarm clock', text: 'Touch a friend to pass it on before it rings!' },
  king: { name: 'King Raccoon', text: 'The crown pays every second. Ram the king!' },
  ice: { name: 'Frozen floor', text: 'Everything is slippery. Good luck stopping!' },
  swap: { name: 'Switcheroo', text: 'Every few seconds everybody swaps places!' },
  dark: { name: 'Blackout', text: 'Nobody can see much, but loot pays double!' },
};
export const ITEMS = {
  banana: { name: 'Banana peel', text: 'Drop it. Somebody will slip!' }, magnet: { name: 'Loot magnet', text: 'Steals from the nearest pile!' }, ghost: { name: 'Ghost sheet', text: 'Nobody can see or ram you!' }, rocket: { name: 'Rocket skates', text: 'Super fast. Ram everybody!' },
  fart: { name: 'Whoopee cushion', text: 'Makes the leader VERY loud!' }, glue: { name: 'Super glue', text: 'Your pile cannot fall!' }, swap: { name: 'Pile swapper', text: 'Take the biggest pile, give yours!' },
};
export const RUSH = 20, FREEZE = 3.8; // the last seconds pay double; the start waits for the twist card
export const AWARDS = [['ram', 2, 'Bulldozer', 'rams'], ['king', 5, 'King Raccoon', 'seconds as king'], ['pig', 2, 'Pig hunter', 'pig hits'], ['slip', 1, 'Banana tester', 'slips'], ['boom', 1, 'Human alarm', 'rings'], ['caught', 2, "Everybody's friend", 'times caught'], ['hit', 2, 'Punching bag', 'times rammed'], ['item', 3, 'Gadget master', 'items used'], ['best', 1, 'Biggest haul', 'coins'], ['zero', 0, 'Good sport', '']];

const model = f => { const g = new Geo(2); f(g); const m = g.mesh(1); m.layers.disable(1); return m; };
const MODELS = {
  gift: g => g.box(.62, .5, .62, 0x8f5bff, 0, 0, 0, { rad: .06, glow: .25 }).box(.7, .16, .7, 0xa87bff, 0, .44, 0, { rad: .05, glow: .25 }).box(.16, .63, .72, 0xffd94a, 0, -.01, 0, { rad: .02, glow: .3 }).box(.72, .63, .16, 0xffd94a, 0, -.01, 0, { rad: .02, glow: .3 }).torus(.13, .05, 0xffd94a, -.13, .7, 0, { r: [0, 0, .6], glow: .3 }).torus(.13, .05, 0xffd94a, .13, .7, 0, { r: [0, 0, -.6], glow: .3 }),
  peel: g => { g.cap(.07, .12, 0xffdf3a, 0, .24, 0, { glow: .15 }).ball(.05, .05, .05, 0x7a5a2a, 0, .4, 0); for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2 + .4; g.ball(.3, .05, .11, 0xffdf3a, Math.cos(a) * .26, .08, Math.sin(a) * .26, { r: [0, -a, 0], glow: .15 }); } },
  clock: g => { g.cyl(.34, .34, .2, 0xff4a3a, 0, .4, 0, { c: 1, r: [Math.PI / 2, 0, 0], rs: 28, gloss: .5 }).cyl(.27, .27, .22, 0xfff6e6, 0, .4, 0, { c: 1, r: [Math.PI / 2, 0, 0], rs: 28, glow: .3 }).box(.045, .2, .03, 0x1b1530, 0, .4, .12).box(.14, .045, .03, 0x1b1530, .05, .38, .12); for (const s of [-1, 1]) g.ball(.14, .11, .14, 0xffd94a, s * .23, .74, 0, { r: [0, 0, -s * .6], gloss: .6 }).box(.07, .18, .07, 0x3a3560, s * .2, 0, 0, { rad: .02 }); g.cap(.03, .1, 0x3a3560, 0, .78, 0); },
  crown: g => { const o = { gloss: 1.1, glow: .25 }; g.cyl(.37, .33, .24, 0xffbe1a, 0, 0, 0, { ...o, rs: 28 }).torus(.35, .04, 0xffd976, 0, .03, 0, { r: [Math.PI / 2, 0, 0], ...o }).cyl(.3, .3, .02, 0xb02f55, 0, .235, 0, { rs: 28 }); for (let i = 0; i < 6; i++) { const a = i / 6 * 6.283, c = Math.cos(a), s = Math.sin(a); g.cyl(.015, .15, .24, 0xffbe1a, c * .3, .2, s * .3, { ...o, rs: 12 }).ball(.065, .065, .065, i % 2 ? 0xff5a7a : 0x5ab4ff, c * .3, .47, s * .3, { glow: .5 }); } },
  pig: g => { const o = { gloss: 1.1, glow: .2 }, c = 0xffc22a; g.ball(.42, .4, .54, c, 0, .52, 0, o).ball(.3, .29, .28, c, 0, .68, .46, o).cyl(.13, .13, .1, 0xffd976, 0, .64, .74, { c: 1, r: [Math.PI / 2, 0, 0] }); for (const s of [-1, 1]) { g.ball(.035, .045, .03, 0x9a5a10, s * .05, .64, .8).ball(.05, .065, .04, 0x1b1530, s * .13, .78, .69).ball(.1, .13, .05, 0xffa81a, s * .2, .96, .4, { r: [.4, 0, -s * .5] }); for (const z of [-.26, .26]) g.cyl(.1, .09, .24, 0xf0a010, s * .22, 0, z); } g.torus(.08, .03, 0xffa81a, 0, .66, -.56); },
  bin: g => { const o = { gloss: .5 }; g.cyl(.5, .42, .85, 0x8793b8, 0, .42, 0, { ...o, rs: 28 }).torus(.5, .05, 0xaab4d6, 0, 1.27, 0, { r: [Math.PI / 2, 0, 0] }).cyl(.45, .45, .03, 0x3a3560, 0, 1.25, 0, { rs: 28 }); for (const s of [-1, 1]) g.ball(.12, .14, .08, 0xffffff, s * .17, 1, .42).ball(.055, .07, .04, 0x1b1530, s * .16, .99, .5).cyl(.07, .07, .4, 0xff8a4c, s * .2, .05, 0).ball(.15, .08, .22, 0xff8a4c, s * .2, .07, .07); g.box(.3, .05, .04, 0x1b1530, 0, .77, .43, { rad: .02 }); },
};

export class Fun {
  constructor(party, id, X) { // X = what the host already put in the house (for people who come in later)
    this.t = party; this.g = party.g; this.id = TWISTS[id] ? id : 'loot'; this.boxes = []; this.peels = []; this.mesh = {}; this.pay = this.g.S.l.place.pay; this.wait = 2.5; this.next = 1; this.ice = this.id === 'ice'; this.o = null; this.to = null; this.last = ''; this.beep = 0;
    for (const m of party.everybody) m.item = null; const q = this.id; if (q === 'potato') this.add('clock'); if (q === 'king') this.add('crown'); if (q === 'pig') this.add('pig'); if (q === 'bin') this.add('bin');
    if (party.host) { this.spots = []; const floor = slots.filter(s => s.floor); for (let i = 0; i < 60 && this.spots.length < 14; i++) { const s = i % 3 ? pick(floor) : null, x = s ? s.x + rnd(-1, 1) : rnd(-12, 12), z = s ? s.z + rnd(-1, 1) : rnd(10.6, 14); if (!collide(x, z, .6).any && findPath(START.x, START.z, x, z).length) this.spots.push([x, z]); } if (!this.spots.length) this.spots.push([START.x, START.z]);
      if (q === 'king') { const L = [...this.spots].sort((a, b) => Math.hypot(a[0] - START.x, a[1] - START.z) - Math.hypot(b[0] - START.x, b[1] - START.z)), s = L[Math.floor(L.length * .4)]; this.o = { who: '', x: s[0], z: s[1], t: 0 }; } if (q === 'pig') { const s = this.far(START.x, START.z); this.o = { x: s[0], z: s[1], a: 0, v: 0, path: [], cool: 0, fast: 0 }; } if (q === 'bin') this.o = { path: [], t: 5 }; if (q === 'swap') this.wait = 13; for (let i = 0; i < 2; i++) this.newBox(); }
    if (X) { this.putBoxes(X.b || []); for (const p of X.p || []) this.putPeel(...p); for (const [i, it] of X.h || []) { const m = party.by(i); if (m && ITEMS[it]) m.item = it; } }
  }
  add(k) { const m = this.mesh[k] = model(MODELS[k]); m.visible = false; this.g.scene.add(m); return m; }
  gone(m) { this.g.scene.remove(m); m.traverse(o => o.geometry && o.geometry.dispose()); }
  close() { for (const m of [...Object.values(this.mesh), ...this.boxes.map(b => b.m), ...this.peels.map(b => b.m)]) this.gone(m); this.mesh = {}; this.boxes = []; this.peels = []; }
  state() { return { b: this.boxes.map(b => [b.id, b.x, b.z]), p: this.peels.map(p => [p.id, p.x, p.z, p.who]), h: this.t.everybody.filter(m => m.item).map(m => [m.id, m.item]) }; }
  far(x, z) { return [...this.spots].sort((a, b) => Math.hypot(b[0] - x, b[1] - z) - Math.hypot(a[0] - x, a[1] - z))[Math.floor(rnd(Math.min(4, this.spots.length)))]; }
  get mult() { const S = this.g.S; return 1 + (this.id === 'dark' ? 1 : 0) + (S.t > S.c.sunrise - RUSH ? 1 : 0); }
  get up() { return this.t.everybody.filter(m => !this.t.body(m).out); }
  dist(m, x, z) { const P = this.t.body(m); return Math.hypot(P.x - x, P.z - z); }
  all(text, d = 1.6) { this.g.say(text, d); this.t.tell('y', [text, d]); }
  word(...a) { this.g.fx.word(...a); this.t.tell('w', a); }

  /* ---------- mystery boxes and items ---------- */
  newBox() { const s = this.spots.filter(s => this.boxes.every(b => Math.hypot(b.x - s[0], b.z - s[1]) > 3) && this.up.every(m => this.dist(m, ...s) > 2.5)); if (!s.length) return; const [x, z] = pick(s), L = [[this.g.id(), Math.round(x * 100) / 100, Math.round(z * 100) / 100]]; this.putBoxes(L); this.t.net.all({ k: 'bx', L }); }
  putBoxes(L) { for (const [id, x, z] of L.slice(0, 8)) if (Number.isFinite(x + z) && !this.boxes.some(b => b.id === id)) { const m = model(MODELS.gift); m.position.set(x, .3, z); this.g.scene.add(m); this.boxes.push({ id, x, z, m }); this.g.fx.sparkle(x, .6, z, 14, 0xc9a8ff); } }
  open(m, id) { // host
    const b = this.boxes.find(q => q.id === id); if (!b || m.item || this.dist(m, b.x, b.z) > 3) return; const R = this.t.ranks, back = R.indexOf(m) / Math.max(1, R.length - 1), L = ['banana', 'banana', 'glue', 'ghost', 'fart', 'magnet', 'rocket']; if (back >= .5) L.push('swap', 'swap', 'rocket', 'magnet'); else L.splice(4, 1); // whoever is behind gets the better stuff
    const it = pick(L); this.t.net.all({ k: 'bg', id, who: m.id, it }); this.got(m, id, it);
  }
  got(m, id, it) { const i = this.boxes.findIndex(b => b.id === id); if (i >= 0) { const b = this.boxes[i]; this.g.fx.sparkle(b.x, .7, b.z, 22, 0xffd94a); this.gone(b.m); this.boxes.splice(i, 1); } if (!ITEMS[it]) return; m.item = it; if (m === this.t.me) { Sound.play('learn', .8); this.g.item(it); this.g.say(`${ITEMS[it].name}! ${ITEMS[it].text}`, 2.6); } }
  press() { const m = this.t.me; if (!m.item || this.g.P.out > 0 || this.g.S.t < 0 || this.hold > this.g.time) { if (!m.item) Sound.play('no', .5); return; } this.hold = this.g.time + .3; if (this.t.host) this.use(m); else this.t.net.send('host', { k: 'use' }); }
  use(m) { // host
    const it = m.item, t = this.t, P = t.body(m), R = this.up.filter(q => q !== m); if (!it || P.out) return; const no = s => t.hurt(m, 'say', [s]); let to = null;
    const near = () => { this.g.S.loot.slice().sort((a, b) => Math.hypot(a.x - P.x, a.z - P.z) - Math.hypot(b.x - P.x, b.z - P.z)).filter(l => Math.hypot(l.x - P.x, l.z - P.z) < 7 && !l.def.legendary).slice(0, 2).forEach(l => t.give(m, l)); };
    if (it === 'magnet') { to = R.filter(q => t.pile(q).length && !(t.body(q).glue > 0) && this.dist(q, P.x, P.z) < 9).sort((a, b) => this.dist(a, P.x, P.z) - this.dist(b, P.x, P.z))[0]; if (!to && !this.g.S.loot.some(l => Math.hypot(l.x - P.x, l.z - P.z) < 7 && !l.def.legendary)) return no('Nothing near enough!'); }
    if (it === 'swap') { to = R.filter(q => t.pile(q).length).sort((a, b) => this.g.worth(t.pile(b)) - this.g.worth(t.pile(a)))[0]; if (!to) return no('Nobody has a pile yet!'); }
    if (it === 'fart') { to = t.ranks.find(q => q !== m && !t.body(q).out); if (!to) return no('Nobody to prank right now!'); }
    m.item = null; m.n.item++; t.net.all({ k: 'used', who: m.id, it, to: to ? to.id : '' }); this.used(m, it, to);
    if (it === 'banana') { const p = [this.g.id(), Math.round((P.x - Math.sin(P.a) * .7) * 100) / 100, Math.round((P.z - Math.cos(P.a) * .7) * 100) / 100, m.id]; this.putPeel(...p); t.net.all({ k: 'peel', p }); }
    if (it === 'fart') { const q = t.body(to); this.g.noise(26, q.x, q.z, { raw: 1 }); }
    if (it === 'magnet') { if (to) { const L = t.pile(to).slice(-2).map(l => [l.id, m.id]); t.move(L); } else near(); }
    if (it === 'swap') t.move([...t.pile(to).map(l => [l.id, m.id]), ...t.pile(m).map(l => [l.id, to.id])]);
  }
  used(m, it, to) { // everybody
    if (!ITEMS[it]) return; const P = this.t.body(m), fx = this.g.fx, me = m === this.t.me, y = 2.4; m.item = null; if (me) this.g.item(null);
    if (it === 'ghost') { if (me || m.brain) P.hid = 6; Sound.play('smoke', .7); fx.word('BOO!', P.x, y, P.z, { c: '#e8dcff', s: .9 }); } else if (it === 'rocket') { if (me || m.brain) P.boost = 5; Sound.play('dash', 1); Sound.play('whoosh', 1); fx.word('WROOM!', P.x, y, P.z, { c: '#ff9f5a', s: 1 }); }
    else if (it === 'glue') { P.glue = 11; Sound.play('box', 1); fx.word('STICKY!', P.x, y, P.z, { c: '#9ff0a0', s: .8 }); } else if (it === 'banana') Sound.play('throw', .8);
    else if (it === 'magnet') { Sound.play('zap', 1); fx.word('ZZZIP!', P.x, y, P.z, { c: '#8fe6ff', s: .9 }); if (to === this.t.me) this.g.say(`${m.name} pulled your loot!`, 1.8); }
    else if (it === 'swap') { Sound.play('slow', 1); fx.word('SWAP!', P.x, y, P.z, { c: '#ffa0d8', s: 1.1 }); if (to === this.t.me) this.g.say(`${m.name} swapped piles with you!`, 2.2); }
    else if (it === 'fart' && to) { const q = this.t.body(to); Sound.play('fart', 1); fx.word('PFFFRRRT!', q.x, y, q.z, { c: '#b7e07a', s: 1.1, d: 1.6 }); fx.puff(q.x, .6, q.z, 16, .4, 0xb7e07a); if (to === this.t.me) this.g.say(`${m.name} put a whoopee cushion under you!`, 2.2); }
  }
  putPeel(id, x, z, who) { if (!Number.isFinite(x + z) || this.peels.length > 12) return; const m = model(MODELS.peel); m.position.set(x, 0, z); m.rotation.y = rnd(6); this.g.scene.add(m); this.peels.push({ id, x, z, who, at: this.g.time, m }); }
  slipOn(id, m) { const i = this.peels.findIndex(p => p.id === id); if (i < 0) return; const p = this.peels[i]; this.gone(p.m); this.peels.splice(i, 1); if (this.t.host) { this.t.net.all({ k: 'pz', id }); if (m) m.n.slip++; } }
  peelAt(m) { const P = this.t.body(m); return P.hid > 0 ? null : this.peels.find(p => Math.hypot(p.x - P.x, p.z - P.z) < .5 && !(p.who === m.id && this.g.time - p.at < 1.5)); }

  /* ---------- the twists, on the host ---------- */
  rules(dt) {
    const o = this.o, { g, t } = this, S = g.S, id = this.id; if ((this.next -= dt) < 0) { this.next = 4; if (this.boxes.length < 2 + (t.mates.size > 1 ? 1 : 0)) this.newBox(); }
    for (const m of g.foes.men) if (['chase', 'search', 'patrol', 'back'].includes(m.state)) { const p = this.peels.find(p => Math.hypot(p.x - m.x, p.z - m.z) < .55); if (p) { this.slipOn(p.id); Object.assign(m, { state: 'cough', t: 2.6, path: [], spot: 0 }); this.word('WHOOPSIE!', m.x, 3, m.z, { c: '#ffe25c', s: 1 }); Sound.play('bump', 1); Sound.play('huh', 1); } }
    if (id === 'loot' && (this.wait -= dt) < 0) { this.wait = 1.5; if (S.loot.length + S.fall.length < 22) { const s = pick(this.spots), L = [[g.id(), pick(S.l.place.loot.filter(q => LOOT[q])), Math.round((s[0] + rnd(-.8, .8)) * 100) / 100, Math.round((s[1] + rnd(-.8, .8)) * 100) / 100]]; t.sky(L); t.net.all({ k: 'sky', L }); } }
    if (id === 'potato') {
      if (!o) { if ((this.wait -= dt) < 0 && this.up.length) this.o = { who: pick(this.up).id, t: rnd(10, 15), cool: 1 }; return; } const m = t.by(o.who); if (!m) { this.o = null; this.wait = 2; return; } const P = t.body(m); if (P.out) return; o.t -= dt; o.cool -= dt;
      if (o.cool < 0) { const q = this.up.find(q => q !== m && this.dist(q, P.x, P.z) < 1.05); if (q) { o.who = q.id; o.cool = 1.1; o.t = Math.max(o.t, 2.5); this.word('YOUR TURN!', P.x, 2.6, P.z, { c: '#ff9f7a', s: .8 }); } }
      if (o.t < 0) { m.n.boom++; g.noise(20, P.x, P.z, { raw: 1 }); this.word('RRRRING!', P.x, 2.8, P.z, { c: '#ff6a5a', s: 1.4, d: 1.7 }); Sound.play('alarm', 1); t.tell('s', ['alarm', 1]); t.hurt(m, 'boom'); this.o = null; this.wait = 4; }
    }
    if (id === 'king') {
      const m = o.who && t.by(o.who); if (o.who && (!m || t.body(m).out)) this.loose(o.who, 1); else if (m) { const P = t.body(m); o.x = P.x; o.z = P.z; if ((o.t += dt) >= 1) { o.t -= 1; m.n.king++; t.bonus(m, Math.round(6 * this.pay), 1); } } else { const q = this.up.find(q => !(q.id === o.lost && o.till > g.time) && this.dist(q, o.x, o.z) < 1); if (q) { o.who = q.id; o.t = 0; this.word('NEW KING!', o.x, 2.8, o.z, { c: '#ffd35c', s: 1.1 }); Sound.play('fanfare', .7); t.tell('s', ['fanfare', .7]); } }
    }
    if (id === 'pig') {
      o.cool -= dt; o.fast -= dt; const n = this.up.sort((a, b) => this.dist(a, o.x, o.z) - this.dist(b, o.x, o.z))[0], d = n ? this.dist(n, o.x, o.z) : 99; if (!o.path.length || (d < 4 && (o.re = (o.re || 0) - dt) < 0)) { o.re = 1.1; const P = n ? t.body(n) : START, s = d < 5 ? this.far(P.x, P.z) : pick(this.spots); o.path = findPath(o.x, o.z, ...s); }
      while (o.path.length && Math.hypot(o.path[0][0] - o.x, o.path[0][1] - o.z) < .3) o.path.shift(); const q = o.path[0], v = o.fast > 0 ? 5.6 : d < 4.5 ? 3.3 : 1.3; o.v = damp(o.v, q ? v : 0, 6, dt); if (q) { const dx = q[0] - o.x, dz = q[1] - o.z, l = Math.hypot(dx, dz) || 1, h = collide(o.x + dx / l * o.v * dt, o.z + dz / l * o.v * dt, .36); o.x = h.x; o.z = h.z; o.a = angDamp(o.a, Math.atan2(dx, dz), 10, dt); }
    }
    if (id === 'bin') { if (!o.path.length) { if ((o.t -= dt) < 0) { o.t = 6; o.path = findPath(STASH.x, STASH.z, ...this.far(STASH.x, STASH.z)); this.all('The trash can is running!', 1.6); Sound.play('clatter', .7); t.tell('s', ['clatter', .7]); } } else { const q = o.path[0], dx = q[0] - STASH.x, dz = q[1] - STASH.z, l = Math.hypot(dx, dz); if (l < .15) o.path.shift(); else { const v = Math.min(l, 2.1 * dt); STASH.x += dx / l * v; STASH.z += dz / l * v; } } }
    if (id === 'swap') { const was = Math.ceil(this.wait); this.wait -= dt; const now = Math.ceil(this.wait); if (now !== was && now > 0 && now < 4) { this.all(`Swap in ${now}`, .8); Sound.play('tick', 1); t.tell('s', ['tick', 1]); } if (this.wait < 0) { this.wait = 13; const L = this.up, k = 1 + Math.floor(rnd(L.length - 1)); if (L.length > 1) { const at = L.map(m => { const P = t.body(m); return [P.x, P.z]; }), W = L.map((m, i) => [m.id, ...at[(i + k) % L.length].map(v => Math.round(v * 100) / 100)]); t.net.all({ k: 'tp', L: W }); this.teleport(W); } } }
  }
  loose(id, far) { const o = this.o; if (this.id !== 'king' || !o || o.who !== id) return; const h = collide(o.x + rnd(-1, 1) * (far ? 1.5 : 1), o.z + rnd(-1, 1), .5); Object.assign(o, { who: '', x: h.x, z: h.z, lost: id, till: this.g.time + 1.6 }); } // the crown rolls away
  hitPig(m) { const o = this.o; if (this.id !== 'pig' || !o || o.cool > 0 || this.dist(m, o.x, o.z) > 3.5) return; o.cool = .9; o.fast = 1.7; o.path = []; m.n.pig++; this.t.bonus(m, Math.round(45 * this.pay)); this.word('OINK!', o.x, 1.9, o.z, { c: '#ffd35c', s: 1.1 }); Sound.play('oink', 1); this.t.tell('s', ['oink', 1]); this.g.fx.sparkle(o.x, .8, o.z, 20); this.t.tell('k', [o.x, .8, o.z, 20]); }
  teleport(L) { Sound.play('whoosh', 1); for (const [id, x, z] of L) { const m = this.t.by(id); if (!m || !Number.isFinite(x + z)) continue; const P = this.t.body(m), dx = x - P.x, dz = z - P.z; this.g.fx.puff(P.x, .6, P.z, 9, .3, 0xffa0d8); P.x = x; P.z = z; if (m === this.t.me) { P.vx = P.vz = 0; this.g.tower.carry(dx, dz); this.g.snap(); } else { m.to.x = x; m.to.z = z; m.tower.carry(dx, dz); if (m.brain) m.brain.goal = null; } } this.g.say('SWAP!', 1); }

  /* ---------- sent 15 times a second ---------- */
  pack() { const o = this.o, r = v => Math.round(v * 100) / 100; if (this.id === 'potato') return o ? [o.who, r(o.t)] : 0; if (this.id === 'king') return [o.who, r(o.x), r(o.z)]; if (this.id === 'pig') return [r(o.x), r(o.z), r(o.a), r(o.v)]; if (this.id === 'bin') return [r(STASH.x), r(STASH.z)]; return 0; }
  unpack(d) { const id = this.id, n = i => Number.isFinite(d[i]) ? clamp(d[i], -50, 50) : 0; if (!Array.isArray(d)) { if (id === 'potato') this.o = null; return; } if (id === 'potato') this.o = { who: d[0], t: n(1) }; if (id === 'king') this.o = { who: d[0], x: n(1), z: n(2) }; if (id === 'pig') { const q = this.o || { x: n(0), z: n(1), a: n(2) }; this.o = { ...q, tx: n(0), tz: n(1), ta: n(2), v: n(3) }; } if (id === 'bin') this.to = [n(0), n(1)]; }

  /* ---------- every frame, for everybody ---------- */
  step(dt) {
    const { g, t } = this, P = g.P, S = g.S, me = t.me, go = S.t >= 0; if (t.host && go) this.rules(dt); const o = this.o, M = this.mesh, now = g.time; for (const k of ['boost', 'glue', 'slip']) P[k] = Math.max(0, (P[k] || 0) - dt); for (const m of t.mates.values()) if (!m.brain) m.P.glue = Math.max(0, (m.P.glue || 0) - dt);
    for (const b of this.boxes) { b.m.rotation.y += dt * 1.6; b.m.position.y = .3 + Math.sin(now * 3 + b.x) * .1; if (go && !me.item && !P.out && Math.hypot(b.x - P.x, b.z - P.z) < 1 && !(b.ask > now)) { b.ask = now + .4; if (t.host) { this.open(me, b.id); break; } t.net.send('host', { k: 'box', id: b.id }); } }
    if (go && !P.out && !(P.slip > 0)) { const p = this.peelAt(me); if (p) { if (t.host) this.slipOn(p.id, me); else { t.net.send('host', { k: 'slip', id: p.id }); this.slipOn(p.id); } t.happen('slip', []); } }
    for (const l of S.fall) if (l.sky && !l.bonk && !P.out && l.y < 2 && l.y > .3 && Math.hypot(l.x - P.x, l.z - P.z) < .65) { l.bonk = 1; l.vx = rnd(-3, 3); l.vz = rnd(-3, 3); l.vy = 3; Sound.play('bump', 1); g.shake(.3); P.panic = 1; g.tower.shove(l.vx * .5, l.vz * .5); g.fx.word('BONK!', P.x, 2.3, P.z, { c: '#ffd0a0', s: .9 }); }
    if (P.boost > 0) { g.fx.add({ x: P.x - Math.sin(P.a) * .4, y: .2, z: P.z - Math.cos(P.a) * .4, s: .5, d: .4, c: Math.random() < .5 ? 0xff9f3a : 0xffe25c, k: 1 }); } if (P.glue > 0 && Math.random() < dt * 5) g.fx.add({ x: P.x + rnd(-.4, .4), y: rnd(.8, 2), z: P.z + rnd(-.4, .4), s: .25, d: .6, c: 0x9ff0a0 });
    if (this.ice && Math.random() < dt * 40) g.fx.add({ x: P.x + rnd(-9, 9), y: rnd(3, 6), z: P.z + rnd(-7, 7), vy: -2, vx: rnd(-.4, .4), s: rnd(.12, .24), d: 1.6, c: 0xe8f6ff, drag: 0 });
    for (const m of t.everybody) m.up = 0; const over = (mesh, m) => { const q = t.body(m), h = m === me ? g.tower.height : m.tower.height; m.up = .8; mesh.position.set(q.x, 2 + h, q.z); mesh.visible = true; };
    if (M.clock) { const m = o && t.by(o.who); M.clock.visible = false; if (m) { over(M.clock, m); const f = clamp(1 - o.t / 12); M.clock.rotation.z = Math.sin(now * (18 + f * 30)) * (.08 + f * .3); M.clock.scale.setScalar(1 + f * .35); if ((this.beep -= dt) < 0) { this.beep = .18 + clamp(o.t / 12) * .6; Sound.play('tick', m === me ? 1 : .35, 1 + f * .5); } } const w = m ? m.id : ''; if (w !== this.last) { if (w === me.id) { Sound.play('alert', .8); g.say('You have the clock! Touch a friend!', 2.2); } else if (this.last === me.id && w) { Sound.play('star', .8); g.say('Phew! Run!', 1.3); } this.last = w; } }
    if (M.crown && o) { const m = o.who && t.by(o.who); if (m) over(M.crown, m); else { M.crown.visible = true; M.crown.position.set(o.x, .35 + Math.sin(now * 3) * .1, o.z); } M.crown.rotation.y += dt * 1.5; if (o.who !== this.last) { if (o.who === me.id) g.say('You are the king! Run!', 1.8); this.last = o.who; } }
    if (M.pig && o) { if (!t.host && o.tx !== undefined) { o.x = damp(o.x, o.tx, 12, dt); o.z = damp(o.z, o.tz, 12, dt); o.a = angDamp(o.a, o.ta, 12, dt); } M.pig.visible = true; M.pig.position.set(o.x, Math.abs(Math.sin(now * (4 + o.v * 3))) * .05 * o.v, o.z); M.pig.rotation.set(0, o.a, Math.sin(now * (4 + o.v * 3)) * .04 * o.v); if (Math.random() < dt * 6) g.fx.sparkle(o.x, .9, o.z, 1); if ((S.dash > 0 || P.boost > 0) && !P.out && Math.hypot(o.x - P.x, o.z - P.z) < 1.3 && !(this.oink > now)) { this.oink = now + 1; if (t.host) this.hitPig(me); else t.net.send('host', { k: 'pig' }); } }
    if (M.bin) { if (this.to) { STASH.x = damp(STASH.x, this.to[0], 12, dt); STASH.z = damp(STASH.z, this.to[1], 12, dt); } const x = M.bin.position.x, z = M.bin.position.z, v = Math.hypot(STASH.x - x, STASH.z - z) / Math.max(dt, .001), on = v > .4 && v < 9; M.bin.visible = true; if (on) M.bin.rotation.y = angDamp(M.bin.rotation.y, Math.atan2(STASH.x - x, STASH.z - z), 8, dt); M.bin.position.set(STASH.x, on ? Math.abs(Math.sin(now * 14)) * .12 : 0, STASH.z); M.bin.rotation.z = on ? Math.sin(now * 14) * .12 : 0; }
  }
}
