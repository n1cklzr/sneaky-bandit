// Everybody and everything that can spoil the night: dogs, people with torches, cameras, lasers and a cat on a robot vacuum.
import { clamp, lerp, damp, angDamp, rnd, pick, shuffle } from './geo.js';
import { MAP, FOOT, slots, beds, baskets, collide, sees, findPath, basketMesh, START } from './level.js';
import { Dog, Owner } from './folk.js';
import { cameraMesh, laserMesh, vacMesh } from './things.js';
import { RULES as K } from './config.js';
import { Sound as Real } from './audio.js';

const Sound = { play(n, v, p) { Real.play(n, v, p); if (this.also) this.also(n, v, p); }, also: null }; // friends hear the same
export const alsoHear = f => { Sound.also = f; };
const STATES = ['sleep', 'wake', 'search', 'back', 'patrol', 'shock', 'chase', 'cough', 'go', 'play', 'eat'], c2 = v => Math.round(v * 100);

const segDist = (px, pz, x0, z0, x1, z1) => { const dx = x1 - x0, dz = z1 - z0, k = clamp(((px - x0) * dx + (pz - z0) * dz) / (dx * dx + dz * dz)); return Math.hypot(px - x0 - dx * k, pz - z0 - dz * k); };

export class Foes {
  // G = the game: { scene, fx, ui, P (player), S (this night), st (player's powers), noise(), drop(), caught(), shove(), shake(), puffAway(), time }
  constructor(G) { this.G = G; this.dogs = []; this.men = []; this.cams = []; this.lasers = []; this.vac = null; this.pool = {}; }
  model(key, make) { const m = this.pool[key] || (this.pool[key] = make()); (m.root || m).visible = true; return m; }
  show(root) { if (root.parent !== this.G.scene) this.G.scene.add(root); root.visible = true; }
  clear() { for (const k of Object.values(this.pool)) { (k.root || k).visible = false; if (k.blanket) k.blanket.visible = false; } for (const c of [...this.cams, ...this.lasers]) { this.G.scene.remove(c.mesh); c.mesh.traverse(o => { o.geometry?.dispose(); if (o.material?.isMeshBasicMaterial) o.material.dispose(); }); } this.dogs = []; this.men = []; this.cams = []; this.lasers = []; this.vac = null; }

  setup(l, first) { // who is here tonight?
    this.clear(); const D = MAP.def, look = l.place; let used = [];
    for (let i = 0; i < l.men.length; i++) {
      const kind = l.men[i], id = look.men[i % look.men.length], m = { r: .4, look: id, model: this.model('man' + i + id, () => new Owner(id)), spd: 0, path: [], t: 0, spot: 0, sleep: 0, snoreT: rnd(1, 2), torch: 0, search: 0, re: 0, look_: 0, goal: null, caught: false, stuck: 0, alert: false };
      if (kind === 's') { const b = first ? beds[0] : pick(beds.filter(q => !used.includes(q))); used.push(b); Object.assign(m, { state: 'sleep', bed: b, x: b.x, z: b.z, a: b.ry, sleep: 1 }); }
      else { const R = D.routes[i % D.routes.length], k = R.reduce((a, p, j) => Math.hypot(p[0] - START.x, p[1] - START.z) > Math.hypot(R[a][0] - START.x, R[a][1] - START.z) ? j : a, 0); Object.assign(m, { state: 'patrol', route: R, wp: k, dir: 1, x: R[k][0], z: R[k][1], a: rnd(6), torch: 1 }); }
      this.show(m.model.root); this.show(m.model.blanket); m.model.blanket.visible = !!m.bed?.blanket; if (m.bed) m.model.blanket.position.set(m.bed.x, m.bed.y + .12, m.bed.z + .1); m.model.root.rotation.x = 0; this.men.push(m);
    }
    const spots = first ? [baskets[3]] : shuffle(baskets.filter(b => !used.some(q => Math.hypot(b.x - q.x, b.z - q.z) < 5) && !(l.h < .1 && b.x > 5)));
    for (let i = 0; i < l.dogs; i++) { const b = spots[i] || spots[0] || baskets[i], id = look.dogs[i % look.dogs.length], d = { r: .36, look: id, model: this.model('dog' + i + id, () => new Dog(id)), basket: this.model('basket' + i, basketMesh), state: 'sleep', x: b.x, z: b.z, a: b.ry, home: b, spd: 0, path: [], t: 0, see: 0, bark: 0, calm: 0, sleep: 1, snoreT: rnd(1, 3), re: 0, stuck: 0 }; this.show(d.model.root); this.show(d.basket); d.basket.position.set(b.x, 0, b.z); this.dogs.push(d); }
    for (const [x, z, a, sw] of D.cams.slice(0, l.cams)) { const mesh = cameraMesh(); mesh.position.set(x, 0, z); this.G.scene.add(mesh); this.cams.push({ x, z, a0: a, a, sw, mesh, k: 0, cool: 0, p: rnd(6) }); }
    for (const [x0, z0, x1, z1] of D.lasers.slice(0, l.lasers)) { const mesh = laserMesh(x0, z0, x1, z1); this.G.scene.add(mesh); this.lasers.push({ q: [x0, z0, x1, z1], mesh, t: rnd(3), on: false, dead: 0 }); }
    if (l.vac && D.vac) { const mesh = this.model('vac', vacMesh); this.show(mesh); this.vac = { x: D.vac[0], z: D.vac[1], a: rnd(6.28), want: 0, mesh, cool: 0, hum: 0 }; this.vac.want = this.vac.a; }
  }
  get homes() { return [...this.dogs.map(d => d.home), ...this.men.filter(m => m.bed).map(m => ({ x: m.bed.outX, z: m.bed.outZ })), ...this.men.filter(m => m.bed).map(m => m.bed)]; }
  get chaser() { return this.men.find(m => m.state === 'chase' || m.state === 'shock'); }
  get dogState() { return ['chase', 'go', 'play', 'eat', 'back', 'wake'].find(s => this.dogs.some(d => d.state === s)) || 'sleep'; }
  get manState() { return ['chase', 'shock', 'cough', 'search', 'wake', 'back', 'patrol'].find(s => this.men.some(d => d.state === s)) || 'sleep'; }
  dist(m) { return Math.hypot(m.x - this.G.P.x, m.z - this.G.P.z); }
  vol(m) { return clamp(1.25 - this.dist(m) / 15, .12, 1); }
  hidden(m) { const S = this.G.S; return (this.G.P.hid ?? S.hid) > 0 || this.G.P.safe > 0 || S.box > 0 && this.G.P.spd < .4 && !(m && m.state === 'chase' && this.dist(m) < 3.2); }

  /* ---------- ears ---------- */
  sleepers(x, z) { return [...this.dogs, ...this.men].filter(s => s.state === 'sleep' && Math.hypot(s.x - x, s.z - z) < 3.6).length; }
  hear(x, z, n) { // a single loud noise: whoever is awake comes to look
    for (const m of this.men) {
      if (m.state === 'search' || m.state === 'back') { m.goal = null; this.go(m, x + rnd(-.6, .6), z + rnd(-.6, .6)); m.state = 'search'; m.search = 0; m.hurry = n > 6; }
      else if (m.state === 'patrol' && Math.hypot(m.x - x, m.z - z) < 4 + n * .8) this.investigate(m, x, z, n > 8);
    }
    for (const d of this.dogs) if (d.state === 'back' || d.state === 'go') { d.state = 'go'; this.go(d, x, z); }
  }
  investigate(m, x, z, hurry) { m.state = 'search'; m.search = 0; m.goal = null; m.hurry = hurry; m.look_ = 0; this.go(m, x + rnd(-.5, .5), z + rnd(-.5, .5)); this.G.fx.word('?', m.x, 3, m.z, { c: '#ffd35c', s: 1.1 }); Sound.play('huh', this.vol(m) * .8, this.pitch(m)); }
  pitch(m) { return m.look === 'lady' ? 1.7 : m.look === 'count' ? 1.25 : m.look === 'grandpa' ? 1 : .88; }
  level() { // the noise meter reached somebody's mark
    const S = this.G.S; this.dogs.forEach((d, i) => { if (d.state === 'sleep' && S.noise >= S.c.dogAt + i * 8) this.wakeDog(d); });
    this.men.forEach((m, i) => { if (m.state === 'sleep' && S.noise >= S.c.ownerAt) this.wakeMan(m); else if (m.state === 'patrol' && S.noise >= S.c.ownerAt && !m.alert) { m.alert = true; this.investigate(m, S.last.x, S.last.z, true); this.G.ui.wake('owner'); } });
  }
  calm() { const S = this.G.S; for (const m of this.men) if (m.alert && S.noise < S.c.ownerAt - 18) m.alert = false; }
  lure(x, z) { // something was thrown: everybody who is not looking straight at the raccoon runs there
    let n = 0; const { P } = this.G; for (const m of this.men) if (!['sleep', 'wake', 'cough'].includes(m.state) && !(m.state === 'chase' && this.dist(m) < 3) && m.state !== 'shock') { m.state = 'search'; m.search = 0; m.goal = null; m.hurry = true; m.spot = Math.min(m.spot, .3); m.look_ = 0; this.go(m, x, z); this.G.fx.word('?', m.x, 3, m.z, { c: '#ffd35c', s: 1.1 }); n++; }
    for (const d of this.dogs) if (['go', 'chase', 'back', 'play'].includes(d.state) && (this.dist(d) > 1.5 || d.state !== 'chase')) { d.state = 'go'; d.t = 4; d.calm = 2; this.go(d, x, z); n++; } return n;
  }
  meow() { let n = 0; for (const m of this.men) if (['search', 'back'].includes(m.state) && !m.goldAlarm) { m.goal = 'done'; m.t = 1.6; m.look_ = 0; m.path = []; this.G.fx.word(pick(['Just a cat…', 'Silly cat!', 'Aww, kitty']), m.x, 3, m.z, { s: .6, d: 2, rot: 0 }); n++; } return n; }
  scatter(R = 4) { // smoke: people cough, dogs lose the smell
    const { P, fx } = this.G; for (const m of this.men) if (!['sleep', 'wake', 'back'].includes(m.state) && (this.dist(m) < 8 || m.state === 'chase' || m.state === 'shock')) { m.state = 'cough'; m.t = 2.6; m.path = []; m.spot = 0; Sound.play('cough', this.vol(m)); fx.word('COUGH!', m.x, 3, m.z, { s: .8 }); }
    for (const d of this.dogs) if (d.state === 'chase' || d.state === 'go') { d.state = 'go'; d.t = 3; d.see = 0; this.go(d, P.x + rnd(-R, R), P.z + rnd(-R, R)); }
  }
  treat(x, z) { const L = this.dogs.filter(d => d.state !== 'sleep' && d.state !== 'eat').sort((a, b) => this.dist(a) - this.dist(b)); if (!L.length) return false; const d = L[0]; d.state = 'eat'; d.t = K.treatTime; d.munch = .4; this.go(d, x, z); return true; }
  everybodyUp() { for (const d of this.dogs) if (d.state === 'sleep') this.wakeDog(d); for (const m of this.men) if (m.state === 'sleep') this.wakeMan(m); else if (m.state === 'patrol' || m.state === 'back') this.investigate(m, this.G.S.last.x, this.G.S.last.z, true); }

  /* ---------- walking ---------- */
  go(m, x, z) { m.path = findPath(m.x, m.z, x, z); m.re = .35; m.stuck = 0; }
  walk(m, spd, dt, turn = 9) {
    const t = m.path[0]; if (!t) { m.spd = damp(m.spd, 0, 12, dt); return true; }
    const dx = t[0] - m.x, dz = t[1] - m.z, d = Math.hypot(dx, dz); if (d < .22) { m.path.shift(); return !m.path.length; }
    m.a = angDamp(m.a, Math.atan2(dx, dz), turn, dt); m.spd = damp(m.spd, spd, 8, dt); const s = Math.min(d, m.spd * dt), ox = m.x, oz = m.z, h = collide(m.x + dx / d * s, m.z + dz / d * s, m.r); m.x = h.x; m.z = h.z;
    m.stuck = Math.hypot(m.x - ox, m.z - oz) < s * .25 ? m.stuck + dt : 0; if (m.stuck > .6) { m.path.shift(); m.stuck = 0; } return false;
  }
  update(dt) { const g = this.G; for (const d of this.dogs) { g.aim(d); this.dog(d, dt); } for (const m of this.men) { g.aim(m); this.man(m, dt); } if (g.S.mode === 'play') { this.camsUp(dt); this.lasersUp(dt); if (this.vac) this.vacUp(dt); this.calm(); } }

  /* ---------- dogs ---------- */
  wakeDog(D) { D.state = 'wake'; D.t = .9; this.G.S.dogWoke = true; this.G.fx.word('!', D.x, 1.5, D.z, { c: '#ffd35c', s: .9 }); Sound.play('yip', this.vol(D)); this.G.ui.wake('dog'); }
  dog(D, dt) {
    const { S, P, fx, ui } = this.G, d = this.dist(D), can = S.mode === 'play' && !this.hidden(D) && !(D.calm > 0) && D.state !== 'sleep' && D.state !== 'eat' && d < K.dog.view && sees(D.x, D.z, P.x, P.z), fluffy = D.look.startsWith('poodle'); D.t -= dt; D.re -= dt; D.calm -= dt; let happy = false, sniff = false;
    if (D.state === 'sleep') { D.sleep = damp(D.sleep, 1, 6, dt); D.spd = 0; D.snoreT -= dt; if (D.snoreT < 0) { D.snoreT = 2.7; Sound.play('dogsnore', this.vol(D) * .6); fx.word('z', D.x + .3, .9, D.z, { s: .42, d: 1.8, up: 1, dx: .5, c: '#bfe0ff' }); } }
    else D.sleep = damp(D.sleep, 0, 7, dt);
    if (D.state === 'wake' && D.t < 0) { D.state = 'go'; this.go(D, S.last.x, S.last.z); D.t = 6; }
    else if (D.state === 'go') { sniff = D.spd < 1; const there = this.walk(D, K.dog.walk, dt); if (can) { D.state = 'chase'; D.see = 0; D.bark = .1; } else if (there && D.t < 0) { D.state = 'back'; this.go(D, D.home.x, D.home.z); } else if (there && !D.path.length && D.t > 1 && D.re < 0) { this.go(D, D.x + rnd(-2.5, 2.5), D.z + rnd(-2.5, 2.5)); D.re = 1.2; } }
    else if (D.state === 'chase') {
      if (can) { D.see = 0; if (D.re < 0) this.go(D, P.x, P.z); if (d < 1.6) D.path = [[P.x, P.z]]; } else D.see += dt;
      this.walk(D, S.c.dogChase, dt, 12); D.bark -= dt; if (D.bark < 0 && D.see < 1) { D.bark = rnd(.85, 1.25); D.model.bark(); Sound.play(fluffy ? 'yip' : 'bark', this.vol(D), fluffy ? 1.2 : D.look === 'royal' ? .8 : 1); fx.word(pick(fluffy ? ['YIP!', 'YAP!', 'YIP YAP!'] : ['WOOF!', 'BARK!', 'WOOF!', 'ARF!']), D.x, 1.6, D.z, { c: '#ffd35c', s: .6 }); this.G.noise(6.5, D.x, D.z, { raw: 1 }); }
      if (d < .85 && S.mode === 'play') { this.G.slurp(D); Sound.play('yip', 1); D.state = 'play'; D.t = 3.2; D.path = []; } // boing! the dog only wants to play
      if (D.see > 3) { D.state = 'go'; D.t = 3.5; this.go(D, P.x + rnd(-3, 3), P.z + rnd(-3, 3)); }
    } else if (D.state === 'play') { happy = true; D.spd = damp(D.spd, 0, 10, dt); D.a = angDamp(D.a, Math.atan2(P.x - D.x, P.z - D.z), 5, dt); if (D.t < 0) { D.state = 'go'; D.t = 2; this.go(D, P.x, P.z); } }
    else if (D.state === 'eat') { // a treat keeps the dog happy, then it goes for a nap
      const there = this.walk(D, 3.6, dt, 12); if (there || !D.path.length) { sniff = true; D.munch = (D.munch || 0) - dt; if (D.munch < 0) { D.munch = 1.1; Sound.play('nom', this.vol(D) * .7); fx.word('nom nom', D.x, 1.3, D.z, { s: .45, c: '#ffd0a0' }); } } happy = !sniff; if (D.t < 0) { D.state = 'back'; this.go(D, D.home.x, D.home.z); D.calm = 9; S.noise = Math.min(S.noise, S.c.dogAt - 8); fx.word('yawn…', D.x, 1.3, D.z, { s: .45, c: '#bfe0ff' }); } }
    else if (D.state === 'back') { if (can) { D.state = 'chase'; D.see = 0; D.bark = .1; } else if (this.walk(D, 1.7, dt) || Math.hypot(D.x - D.home.x, D.z - D.home.z) < .35) { D.x = D.home.x; D.z = D.home.z; if (S.noise < S.c.dogAt - 6) { D.state = 'sleep'; D.path = []; ui.sleep(); } } }
    this.poseDog(D, dt, happy, sniff);
  }
  poseDog(D, dt, happy, sniff) { const r = D.model.root; r.position.set(D.x, lerp(0, .1, D.sleep), D.z); r.rotation.y = D.a; D.model.update(dt, { speed: D.spd, sleep: D.sleep, happy, sniff }); }

  /* ---------- people ---------- */
  wakeMan(O) { this.G.S.ownWoke = true; O.state = 'wake'; O.t = 1.7; Sound.play('huh', this.vol(O) * 1.1, this.pitch(O)); this.G.fx.word('HUH?!', O.x, 2.6, O.z, { c: '#ff9f7a', s: .85, d: 1.4 }); this.G.ui.wake('owner'); }
  somewhere() { const { S, P } = this.G; if (Math.random() < (S.dawn ? .8 : .33)) return [P.x + rnd(-3, 3), Math.min(P.z + rnd(-3, 3), 9)]; const s = pick(slots); return [s.x + rnd(-1, 1), s.z + rnd(-1, 1)]; } // where to look next: a random spot, with a nose for where the raccoon is
  man(O, dt) {
    const { S, P, fx, ui, time } = this.G, d = this.dist(O), cfg = K.owner, vol = this.vol(O), up = O.state !== 'sleep' && O.state !== 'wake'; O.t -= dt; O.re -= dt; let angry = 0, sp = false;
    if (up && O.state !== 'cough' && !this.hidden(O) && S.mode === 'play' && d < S.c.view + .4) { const a = Math.atan2(P.x - O.x, P.z - O.z) - (O.a + O.look_), da = Math.abs(Math.atan2(Math.sin(a), Math.cos(a))); sp = (da < cfg.half + .08 || d < 1.35) && sees(O.x, O.z, P.x, P.z); }
    if (up && S.box > 0 && d < 2.6 && !sp && !O.huh && S.mode === 'play') { O.huh = 1; fx.word(pick(['Hm. A box.', 'Did we order this?', 'Nice box!']), O.x, 3, O.z, { s: .55, d: 1.8, rot: 0 }); }
    if (O.state === 'sleep') { O.sleep = damp(O.sleep, 1, 5, dt); O.snoreT -= dt; if (O.snoreT < 0) { O.snoreT = 3.1; Sound.play('snore', vol * .75, this.pitch(O)); const hx = O.bed.lie ? -Math.sin(O.bed.ry) * 1.7 : 0, hz = O.bed.lie ? -Math.cos(O.bed.ry) * 1.7 : 0; for (let i = 0; i < 2; i++) fx.word('Z', O.x + hx + .2 + i * .4, 1.8 + i * .5, O.z + hz, { s: .5 + i * .16, d: 2.1, up: 1.1, dx: .6, c: '#bfd4ff' }); } }
    else if (O.state === 'wake') { O.sleep = damp(O.sleep, 0, 3, dt); if (O.t < 0) { O.state = 'search'; O.search = 0; O.x = O.bed.outX; O.z = O.bed.outZ; O.model.blanket.visible = false; O.sleep = 0; O.hurry = true; this.go(O, S.last.x, S.last.z); fx.puff(O.x, .3, O.z, 8); } }
    else {
      O.torch = damp(O.torch, 1, 6, dt);
      if (O.state !== 'chase' && O.state !== 'shock' && O.state !== 'cough') {
        const calm = O.state === 'patrol' || O.state === 'back' || O.route && O.state === 'search' && !O.hurry; O.spot = clamp(O.spot + (sp ? dt * S.c.spot * (d < 2.6 ? (calm ? 2.6 : 4.5) : calm ? 1.05 : 2) : -dt * .8)); if (sp && calm && !O.hm && O.spot > .12) { O.hm = 1; fx.word('?', O.x, 3, O.z, { c: '#ffd35c', s: 1.2, d: 1 }); Sound.play('beep', .5, .5); } else if (!sp && O.spot <= 0) O.hm = 0;
        if (O.spot >= 1) {
          if (S.vanish) { S.vanish = false; O.spot = 0; this.G.puffAway(); return; }
          O.state = 'shock'; O.t = .5; O.spd = 0; S.spotted = true; Sound.play('alert', 1); Sound.play('hey', 1, this.pitch(O)); fx.word('!', O.x, 3, O.z, { c: '#ff5c4a', s: 1.5, d: .9, rot: 0 }); this.G.shake(.15); for (const m of this.men) if (m !== O && ['patrol', 'search', 'back'].includes(m.state) && Math.hypot(m.x - O.x, m.z - O.z) < 13) this.investigate(m, P.x, P.z, false);
        }
      }
      if (O.state === 'cough') { O.spd = damp(O.spd, 0, 12, dt); O.look_ = Math.sin(time * 9) * .5; if (O.t < 0) { O.state = 'search'; O.goal = 'look'; O.t = 1.8; O.search = 8; O.spot = 0; O.look_ = 0; fx.word('?', O.x, 3, O.z, { c: '#ffd35c', s: 1.1 }); } }
      else if (O.state === 'shock') { S.chased = true; angry = 1; O.a = angDamp(O.a, Math.atan2(P.x - O.x, P.z - O.z), 12, dt); O.look_ = 0; if (O.t < 0) { O.state = 'chase'; O.lost = 0; O.re = 0; } }
      else if (O.state === 'chase') {
        angry = 1; O.look_ = 0; S.noise = Math.max(S.noise, 88); if (sp || d < 2.2 && !this.hidden(O)) { O.lost = 0; S.last.x = P.x; S.last.z = P.z; } else O.lost += dt;
        if (O.lost < .7 && O.re < 0) this.go(O, P.x, P.z); if (d < 1.7 && !O.lost && sees(O.x, O.z, P.x, P.z, false)) O.path = [[P.x, P.z]]; const there = this.walk(O, S.c.chase * (S.dawn ? 1.08 : 1), dt, 10);
        if (d < .95 && S.mode === 'play' && !(S.box > 0 && O.lost > .3)) { this.G.caught(O); return; } if (O.lost > .7 && (there || O.lost > 4)) { O.state = 'search'; O.search = 0; O.spot = .3; O.t = 1.6; O.goal = 'look'; O.hurry = false; fx.word('?', O.x, 3, O.z, { c: '#ffd35c', s: 1.1 }); Sound.play('huh', vol, this.pitch(O)); }
      } else if (O.state === 'search') {
        O.search += dt; if (O.goal === 'done') { O.spd = damp(O.spd, 0, 10, dt); if (O.t < 0) this.rest(O, true); }
        else if (O.goal === 'look') { O.spd = damp(O.spd, 0, 10, dt); O.look_ = Math.sin(O.t * 3.6) * .85; if (O.t < 0) { O.goal = null; O.look_ = 0; const [x, z] = this.somewhere(); this.go(O, x, z); O.hurry = false; } }
        else { O.look_ = Math.sin(time * 2.1) * .3; if (this.walk(O, (O.hurry ? cfg.hurry : cfg.walk) + S.c.walk, dt, 6)) { O.goal = 'look'; O.t = 1.7; } }
        if (O.search > (O.route ? 9 : 22) && S.noise < (O.route ? 45 : 30) && !S.dawn && O.spot <= 0 && O.goal !== 'done') this.rest(O);
      } else if (O.state === 'patrol' && sp) { O.spd = damp(O.spd, 0, 9, dt); O.a = angDamp(O.a, Math.atan2(P.x - O.x, P.z - O.z), 3, dt); O.look_ = damp(O.look_, 0, 6, dt); }
      else if (O.state === 'patrol') {
        if (O.pause > 0) { O.pause -= dt; O.spd = damp(O.spd, 0, 10, dt); O.look_ = Math.sin(O.pause * 3.2) * .8; if (O.pause <= 0) O.look_ = 0; }
        else { O.look_ = Math.sin(time * 1.6 + O.wp) * .28; if (this.walk(O, cfg.patrol + S.c.walk, dt, 5)) { const n = O.route.length; O.wp += O.dir; if (O.wp < 0 || O.wp >= n) { O.dir *= -1; O.wp += O.dir * 2; } if (Math.random() < .4) O.pause = 1.9; this.go(O, ...O.route[O.wp]); } }
      } else if (O.state === 'back') { if (this.walk(O, 1.8, dt, 6)) { if (O.route) { O.state = 'patrol'; O.pause = 1; } else { O.state = 'sleep'; O.x = O.bed.x; O.z = O.bed.z; O.a = O.bed.ry; O.spd = 0; O.model.blanket.visible = !!O.bed.blanket; ui.sleep(); } } }
    }
    if (O.state === 'sleep' || O.state === 'wake') O.torch = damp(O.torch, 0, 8, dt);
    this.poseMan(O, dt, angry);
  }
  poseMan(O, dt, angry) {
    const lying = O.state === 'sleep' || O.state === 'wake', b = O.bed || { y: 0 }, r = O.model.root; r.rotation.order = 'YXZ'; r.rotation.y = O.a;
    if (lying && b.lie) { const k = O.sleep; r.rotation.x = -Math.PI / 2 * k; r.position.set(O.x, b.y * k + (1 - k) * .55, O.z); if (O.state === 'wake') r.position.y += Math.max(0, Math.sin(O.t * 9)) * .1; } else { r.rotation.x = damp(r.rotation.x, 0, 14, dt); r.position.set(O.x, lying ? b.y - .33 : 0, O.z); }
    O.model.update(dt, { speed: O.spd, sleep: O.sleep > .5 ? 1 : 0, lie: b.lie, angry, look: O.look_, caught: O.caught });
  }
  rest(O, quiet) { // nothing found: back to bed, or back to the round
    O.state = 'back'; O.look_ = 0; O.goal = null; if (O.route) { let k = 0, bd = 1e9; O.route.forEach((p, i) => { const q = Math.hypot(p[0] - O.x, p[1] - O.z); if (q < bd) { bd = q; k = i; } }); O.wp = k; this.go(O, ...O.route[k]); } else this.go(O, O.bed.outX, O.bed.outZ);
    if (!quiet) { Sound.play('hmph', this.vol(O), this.pitch(O)); this.G.fx.word('Must be the wind…', O.x, 3, O.z, { s: .55, d: 2.2, rot: 0 }); }
  }

  /* ---------- traps ---------- */
  camsUp(dt) {
    const { S, fx } = this.G; const off = S.fuse > S.t;
    for (const c of this.cams) {
      const P = this.G.aim(c);
      c.cool -= dt; c.a = c.a0 + (c.k > .15 ? Math.sin(c.p) : Math.sin(c.p += dt * .75)) * c.sw; const { h, eye } = c.mesh.userData; h.rotation.y = c.a; c.off = off;
      const d = this.dist(c); let sp = false; if (!off && c.cool < 0 && !this.hidden(c) && d < K.cam.view) { const a = Math.atan2(P.x - c.x, P.z - c.z) - c.a; sp = Math.abs(Math.atan2(Math.sin(a), Math.cos(a))) < K.cam.half + .05 && sees(c.x + Math.sin(c.a) * .5, c.z + Math.cos(c.a) * .5, P.x, P.z); }
      const was = c.k; c.k = clamp(c.k + (sp ? dt * 1.25 * S.c.spot : -dt * .7)); if (sp && Math.floor(was * 4) !== Math.floor(c.k * 4)) Sound.play('beep', .6 + c.k * .4, 1 + c.k * .5);
      eye.color.setHex(off ? 0x3a3560 : c.cool > 0 ? 0xff5a4a : c.k > .05 ? (Math.sin(c.k * 40) > 0 ? 0xffd35c : 0xff5a4a) : 0x5ff0f0);
      if (c.k >= 1) { c.k = 0; c.cool = 5; S.last.x = P.x; S.last.z = P.z; S.spotted = true; Sound.play('alarm', .8); fx.word('CLICK! ALARM!', c.x, 3, c.z, { c: '#ff7a5a', s: .8, d: 1.5 }); this.G.noise(K.cam.noise, P.x, P.z, { raw: 1 }); }
    }
  }
  lasersUp(dt) {
    const { S, fx, st } = this.G, off = S.fuse > S.t; this.G.aim(this.men[0] || START);
    for (const l of this.lasers) {
      l.t += dt; l.dead -= dt; const T = K.laser.on + K.laser.off, p = l.t % T, on = !off && l.dead <= 0 && p > K.laser.off, soon = !off && l.dead <= 0 && p > K.laser.off - .45 && !on; const { beams, m } = l.mesh.userData; beams.visible = on || soon && Math.sin(l.t * 60) > .2; m.opacity = on ? .85 + Math.sin(l.t * 30) * .1 : .3;
      if (on && !l.on && this.dist({ x: (l.q[0] + l.q[2]) / 2, z: (l.q[1] + l.q[3]) / 2 }) < 6) Sound.play('hum', .5); l.on = on;
      for (const P of this.G.all()) if (on && l.dead <= 0 && segDist(P.x, P.z, ...l.q) < .4 && !(S.dash > 0 && st.sk.limbo)) { l.dead = 4; Sound.play('zap', 1); S.last.x = P.x; S.last.z = P.z; fx.word('ZAP! ALARM!', P.x, 2.5, P.z, { c: '#ff5c6a', s: .95, d: 1.4 }); fx.sparkle(P.x, .8, P.z, 14, 0xff7a8a); this.G.shake(.25); P.panic = 1; this.G.noise(K.laser.noise, P.x, P.z, { raw: 1 }); }
    }
  }
  vacUp(dt) { // drives straight until it bumps into something. Nothing can stop the cat.
    const v = this.vac, P = this.G.aim(v), { S, fx } = this.G; v.cool -= dt; v.hum -= dt; v.a = angDamp(v.a, v.want, 4, dt); const sp = 1.15, nx = v.x + Math.sin(v.a) * sp * dt, nz = v.z + Math.cos(v.a) * sp * dt, h = collide(nx, nz, .55), out = nx < FOOT[0] + .7 || nx > FOOT[1] - .7 || nz < FOOT[2] + .7 || nz > FOOT[3] - .75;
    if ((h.any || out) && Math.abs(Math.atan2(Math.sin(v.want - v.a), Math.cos(v.want - v.a))) < .3) v.want = v.a + (Math.random() < .5 ? -1 : 1) * rnd(1.2, 2.6); if (!out) { v.x = h.x; v.z = h.z; } else { v.x = clamp(h.x, FOOT[0] + .7, FOOT[1] - .7); v.z = clamp(h.z, FOOT[2] + .7, FOOT[3] - .76); }
    if (v.hum < 0) { v.hum = .5; Sound.play('vac', this.vol(v) * .5); } v.mesh.position.set(v.x, 0, v.z); v.mesh.rotation.y = v.a; v.mesh.userData.cat.rotation.z = Math.sin(this.G.time * 2.4) * .05; v.mesh.userData.cat.scale.y = 1 + Math.sin(this.G.time * 3) * .03;
    if (this.dist(v) < .92 && v.cool < 0) { v.cool = 2.6; v.want = Math.atan2(v.x - P.x, v.z - P.z); Sound.play('meow', 1); Sound.play('bump', .6); fx.word('MEOW!', v.x, 1.6, v.z, { c: '#ffb86a', s: .75 }); const d = Math.max(.1, this.dist(v)); this.G.shove((P.x - v.x) / d, (P.z - v.z) / d); this.G.noise(9, v.x, v.z); }
  }
  /* ---------- playing with friends: the host's foes, shown by everybody else ---------- */
  seats() { return { b: this.men.map(m => m.bed ? beds.indexOf(m.bed) : -1), d: this.dogs.map(d => baskets.indexOf(d.home)) }; }
  arrange(f) { this.men.forEach((m, i) => { const b = beds[f.b[i]]; if (!b) return; m.bed = b; m.x = b.x; m.z = b.z; m.a = b.ry; m.model.blanket.visible = !!b.blanket; m.model.blanket.position.set(b.x, b.y + .12, b.z + .1); }); this.dogs.forEach((d, i) => { const b = baskets[f.d[i]]; if (!b) return; d.home = b; d.x = b.x; d.z = b.z; d.a = b.ry; d.basket.position.set(b.x, 0, b.z); }); }
  pack() { return { m: this.men.map(m => [c2(m.x), c2(m.z), c2(m.a), STATES.indexOf(m.state), c2(m.torch), c2(m.look_), c2(m.spd), c2(m.sleep)]), d: this.dogs.map(d => [c2(d.x), c2(d.z), c2(d.a), STATES.indexOf(d.state), c2(d.spd), c2(d.sleep)]), c: this.cams.map(c => [c2(c.a), c2(c.k), c.cool > 0 ? 1 : 0]), l: this.lasers.map(l => l.mesh.userData.beams.visible ? (l.on ? 2 : 1) : 0), v: this.vac ? [c2(this.vac.x), c2(this.vac.z), c2(this.vac.a)] : 0 }; }
  unpack(f) { this.men.forEach((m, i) => { m.net = f.m[i]; }); this.dogs.forEach((d, i) => { d.net = f.d[i]; }); this.cams.forEach((c, i) => { c.net = f.c[i]; }); this.lasers.forEach((l, i) => { l.net = f.l[i]; }); if (this.vac && f.v) this.vac.net = f.v; }
  follow(m, n, dt) { const x = n[0] / 100, z = n[1] / 100, far = Math.hypot(x - m.x, z - m.z) > 3; m.x = far ? x : damp(m.x, x, 12, dt); m.z = far ? z : damp(m.z, z, 12, dt); m.a = angDamp(m.a, n[2] / 100, 12, dt); }
  mirror(dt) {
    for (const m of this.men) { const n = m.net; if (n) { this.follow(m, n, dt); const s = STATES[n[3]] || 'search'; if (s !== m.state) { m.state = s; m.t = 0; } m.t += dt; m.torch = n[4] / 100; m.look_ = damp(m.look_, n[5] / 100, 12, dt); m.spd = n[6] / 100; m.sleep = damp(m.sleep, n[7] / 100, 12, dt); m.model.blanket.visible = !!m.bed?.blanket && (s === 'sleep' || s === 'wake'); } this.poseMan(m, dt, m.state === 'chase' || m.state === 'shock' ? 1 : 0); }
    for (const d of this.dogs) { const n = d.net; if (n) { this.follow(d, n, dt); d.state = STATES[n[3]] || 'go'; d.spd = n[4] / 100; d.sleep = damp(d.sleep, n[5] / 100, 12, dt); } this.poseDog(d, dt, d.state === 'play' || d.state === 'eat', d.state === 'go' && d.spd < 1); }
    for (const c of this.cams) { const n = c.net; if (!n) continue; c.a = angDamp(c.a, n[0] / 100, 12, dt); c.k = n[1] / 100; c.cool = n[2]; const { h, eye } = c.mesh.userData; h.rotation.y = c.a; eye.color.setHex(c.cool ? 0xff5a4a : c.k > .05 ? 0xffd35c : 0x5ff0f0); }
    for (const l of this.lasers) { const { beams, m } = l.mesh.userData; beams.visible = l.net > 0; m.opacity = l.net > 1 ? .85 : .3; }
    if (this.vac?.net) { const v = this.vac; this.follow(v, v.net, dt); v.mesh.position.set(v.x, 0, v.z); v.mesh.rotation.y = v.a; }
  }
  // light cones for the light map
  cones() {
    const { S } = this.G, L = this.men.map(O => { const ta = O.a + O.look_; return { x: O.x + Math.sin(ta + .6) * .3, z: O.z + Math.cos(ta + .6) * .3, a: ta, len: S.c.view, half: K.owner.half, k: O.torch * (O.state === 'shock' ? 1.3 : 1), hot: O.state === 'chase' || O.state === 'shock' }; });
    for (const c of this.cams) if (!c.off) L.push({ x: c.x + Math.sin(c.a) * .5, z: c.z + Math.cos(c.a) * .5, a: c.a, len: K.cam.view, half: K.cam.half, k: .62, eye: 1, hot: c.k > .2 || c.cool > 0 }); return L;
  }
}
