// The raccoon, the dog and the owner: models and how they move their bodies. No game rules in here.
import * as THREE from 'three';
import { Geo, clamp, lerp, damp } from './geo.js';

const G = () => new Geo(2), grp = (p, x = 0, y = 0, z = 0) => { const g = new THREE.Group(); g.position.set(x, y, z); p.add(g); return g; };
const part = (p, build, x = 0, y = 0, z = 0) => { const g = G(); build(g); const m = g.mesh(1), h = grp(p, x, y, z); h.add(m); h.mesh = m; return h; };
const INK = 0x1b1530;

/* ================= RACCOON ================= */
const FUR = 0x8b93ab, FUR2 = 0x747c96, MASK = 0x2c2740, PALE = 0xf6efe2;
export class Raccoon {
  constructor() {
    const r = this.root = new THREE.Group(), b = this.body = grp(r, 0, .4, 0); r.scale.setScalar(1.18);
    this.torso = part(b, g => this.wearing(g, 0xe8433f, 0x3e63d6));
    this.head = part(b, g => {
      g.ball(.4, .35, .35, FUR, 0, .3, .02, {
        ws: 48, hs: 36, paint: (x, y, z) => {
          y -= .3; const ax = Math.abs(x); if (z < .02) return ax > .3 && y < .05 ? 0xb9bfd0 : FUR;
          const eye = Math.hypot((ax - .16) / .17, (y - .015 + (ax - .16) * .35) / .105);
          if (eye < 1) return MASK; if (ax < .055 && y > -.02) return y > .12 ? FUR2 : MASK;
          if (eye < 1.42 && y > -.02) return PALE; if (y < -.03 && ax < .3) return PALE; if (ax > .27 && y < .08) return 0xd5d9e6; return FUR;
        },
      });
      g.ball(.15, .11, .15, PALE, 0, .2, .33).ball(.055, .042, .045, INK, 0, .25, .475, { gloss: 1 });
      g.torus(.06, .011, INK, .05, .185, .465, { arc: Math.PI * .8, r: [.1, .3, Math.PI * 1.1], ts: 10 }).torus(.05, .011, INK, -.045, .19, .466, { arc: Math.PI * .7, r: [.1, -.3, Math.PI * 1.15], ts: 10 });
      for (const s of [-1, 1]) {
        g.ball(.13, .15, .06, FUR2, s * .27, .59, -.02, { r: [0, 0, -s * .35] }).ball(.08, .095, .04, 0xf2b6bd, s * .27, .585, .025, { r: [0, 0, -s * .35] });
        g.add(new THREE.ConeGeometry(.07, .2, 8), 0xd5d9e6, { p: [s * .39, .2, .02], r: [0, 0, -s * 2.1] }).add(new THREE.ConeGeometry(.06, .17, 8), 0xb9bfd0, { p: [s * .37, .29, -.02], r: [0, 0, -s * 1.7] });
      }
    }, 0, .34, .04);
    // eyes sit in groups so they can blink, widen and look around
    this.eyes = [-1, 1].map(s => {
      const e = grp(this.head, s * .155, .325, .335), g = G(); g.ball(.085, .1, .05, 0xffffff, 0, 0, 0, { glow: .55, ws: 16, hs: 12 }); const w = g.mesh(); w.layers.disable(1); e.add(w);
      const g2 = G(); g2.ball(.048, .06, .03, INK, 0, 0, 0, { ws: 14, hs: 10 }).ball(.018, .02, .012, 0xffffff, .016, .024, .025, { glow: 1, ws: 8, hs: 6 }); const p = g2.mesh(); p.layers.disable(1); p.position.z = .037; e.add(p); e.rotation.y = s * .3; e.pupil = p; return e;
    });
    this.brows = [-1, 1].map(s => { const q = grp(this.head, s * .16, .46, .35), g = G(); g.cap(.018, .09, 0x4a4462, 0, 0, 0, { r: [0, 0, Math.PI / 2] }); const m = g.mesh(); m.layers.disable(1); q.add(m); return q; });
    const arm = s => part(b, g => g.cap(.07, .2, FUR2, 0, -.12, 0).ball(.085, .085, .095, MASK, 0, -.27, .02).ball(.03, .03, .05, MASK, s * -.05, -.3, .08, { ws: 8, hs: 6 }), s * .27, .3, .06);
    this.armL = arm(-1); this.armR = arm(1);
    const leg = s => part(r, g => g.cap(.09, .12, FUR2, 0, -.08, 0).ball(.105, .07, .16, MASK, 0, -.25, .06), s * .14, .33, 0);
    this.legL = leg(-1); this.legR = leg(1);
    // big ringed tail: a chain where every piece trails the one before
    this.tail = []; let t = grp(b, 0, .02, -.2); this.tailRoot = t; const R = [.11, .17, .22, .255, .26, .23, .15];
    for (let i = 0; i < R.length; i++) { const seg = grp(t, 0, i ? .05 : 0, i ? -.185 : -.05), g = G(), q = R[i], c = i % 2 ? MASK : (i === 6 ? MASK : 0xc3cade); g.ball(q, q, .165, c, 0, 0, -.06, { ws: 16, hs: 12 }); seg.add(g.mesh(1)); this.tail.push(seg); t = seg; }
    this.t = Math.random() * 9; this.phase = 0; this.blink = 2; this.turnV = 0; this.lastRy = 0; this.dance = 0; this.wide = 0; this.packY = 1.05;
  }
  wearing(g, scarf, pack) { // the body with its scarf and backpack
    const c = new THREE.Color(pack), light = c.clone().lerp(new THREE.Color(0xffffff), .18).getHex(), dark = c.clone().multiplyScalar(.62).getHex();
  g.ball(.3, .34, .27, FUR, 0, .14, 0, { ws: 28, hs: 22, paint: (x, y, z) => z > .1 && Math.abs(x) < .19 - (y - .14) * .12 ? PALE : FUR });
  g.torus(.215, .055, scarf, 0, .4, .02, { r: [Math.PI / 2 - .15, 0, 0], ts: 22 }).add(new THREE.ConeGeometry(.12, .24, 4), scarf, { p: [0, .29, .24], r: [Math.PI - .25, 0, 0], s: [1.2, 1, .4] });
  // backpack
  g.box(.5, .46, .26, pack, 0, .05, -.33, { rad: .11 }).box(.36, .22, .12, light, 0, .07, -.47, { rad: .05 }).box(.54, .1, .3, dark, 0, .47, -.33, { rad: .045 }).box(.08, .12, .05, 0xffd35c, 0, .22, -.54, { rad: .02 });
  for (const s of [-1, 1]) g.torus(.2, .035, dark, s * .2, .2, -.03, { r: [0, Math.PI / 2, 0], ts: 18 });
  g.box(.62, .06, .4, 0xb87444, 0, .55, -.35, { rad: .03 }); for (const s of [-.2, 0, .2]) g.box(.1, .03, .4, 0x95572f, s, .61, -.35, { rad: .01 });
  }
  tint(scarf = 0xe8433f, pack = 0x3e63d6) { const g = G(), t = this.torso; this.wearing(g, scarf, pack); t.remove(t.mesh); t.mesh.geometry.dispose(); t.mesh = g.mesh(1); t.add(t.mesh); } // every player has a colour
  goldTail(on = true) { if (!on) { if (this.gold) this.tail.forEach((seg, i) => { for (const c of [...seg.children]) if (c.isMesh) seg.remove(c); seg.add(...this.fur[i]); }); this.gold = false; return; } if (this.gold) return; this.gold = true; this.fur = this.tail.map(s => s.children.filter(c => c.isMesh)); const R = [.11, .17, .22, .255, .26, .23, .15]; this.tail.forEach((seg, i) => { for (const c of [...seg.children]) if (c.isMesh) seg.remove(c); const g = G(), q = R[i]; g.ball(q, q, .165, i % 2 ? 0xd98a12 : 0xffc93c, 0, 0, -.06, { ws: 16, hs: 12, gloss: 1 }); seg.add(g.mesh(1)); }); }
  // s: { speed, run 0..1, load, stress, panic, mode: 'play'|'dance'|'caught', lookX, lookZ }
  update(dt, s) {
    this.t += dt; const t = this.t, mv = clamp(s.speed / 1.2), run = s.run, B = this.body, sneak = mv * (1 - run);
    const prev = Math.sin(this.phase); this.phase += dt * (s.speed * lerp(2.9, 2.75, run) + .001); const ph = this.phase, sn = Math.sin(ph), cs = Math.cos(ph);
    this.step = mv > .3 && Math.sign(prev) !== Math.sign(sn);
    let hy = .4, lean = 0, roll = 0, headX = 0, headY = 0, headZ = 0, aL = [0, 0, 0], aR = [0, 0, 0], tailUp = .35, tailSw = Math.sin(t * 1.7) * .16;
    const load = Math.min(s.load, 1.8);
    if (s.mode === 'dance') {
      const q = t * 9.4, hop = Math.abs(Math.sin(q)); this.root.position.y = hop * .22; hy = .4 - (1 - hop) * .05; roll = Math.sin(q) * .2; headZ = -Math.sin(q) * .28; headX = -.15;
      aL = [0, 0, -2.5 + Math.sin(q * 2) * .45]; aR = [0, 0, 2.5 + Math.sin(q * 2) * .45]; this.legL.rotation.set(Math.max(0, Math.sin(q)) * -.9, 0, -.15); this.legR.rotation.set(Math.max(0, -Math.sin(q)) * -.9, 0, .15); this.legL.position.y = this.legR.position.y = .33; tailUp = .9; tailSw = Math.sin(q) * .5; this.spin = (this.spin || 0) + dt * (Math.sin(t * 2.2) > .2 ? 9 : 0); B.rotation.y = this.spin; this.legL.position.z = this.legR.position.z = 0;
    } else if (s.mode === 'caught') {
      this.root.position.y = 0; hy = .36; aL = [-2.7, 0, -.35]; aR = [-2.7, 0, .35]; headX = -.2; headZ = Math.sin(t * 22) * .03; B.rotation.y = 0; this.legL.rotation.set(0, 0, 0); this.legR.rotation.set(0, 0, 0); tailUp = -.5; tailSw = Math.sin(t * 20) * .06;
    } else {
      this.root.position.y = 0; B.rotation.y = 0; this.spin = 0;
      const lift = lerp(.13, .1, run), stride = lerp(.17, .27, run);
      this.legL.position.y = .33 + Math.max(0, cs) * lift * mv; this.legR.position.y = .33 + Math.max(0, -cs) * lift * mv; this.legL.position.z = sn * stride * mv; this.legR.position.z = -sn * stride * mv;
      this.legL.rotation.set(-Math.max(0, cs) * lerp(.5, 1, run) * mv, 0, 0); this.legR.rotation.set(-Math.max(0, -cs) * lerp(.5, 1, run) * mv, 0, 0);
      // tiptoe: crouched, paws held up like a cartoon thief, big slow bounces. Run: leaning in, arms flailing.
      hy = .4 + Math.abs(cs) * lerp(.055, .09, run) * mv - sneak * .02 - load * .03 + (1 - mv) * Math.sin(t * 2.4) * .008;
      lean = sneak * .24 + run * mv * .34 + load * .1; roll = sn * lerp(.07, .1, run) * mv; headX = -lean * .7 + (1 - mv) * Math.sin(t * 1.1) * .04; headY = (1 - mv) * Math.sin(t * .8) * Math.sin(t * .31) * .7 + sneak * Math.sin(ph * .25) * .3; headZ = -roll * .7;
      const hold = clamp(load * 1.4) * (1 - run * .6), px = -1.25 + Math.sin(ph + .5) * .16 * mv, py = .3;
      aL = [lerp(px * sneak, -2.2 - Math.sin(ph * 2) * .55, run * mv), 0, -lerp(.12 + sneak * .1, .75, run * mv)]; aR = [lerp((px - .05 - Math.cos(ph) * .16) * sneak, -2.2 + Math.sin(ph * 2) * .55, run * mv), 0, lerp(.12 + sneak * .1, .75, run * mv)];
      if (hold > .3) { aL = [lerp(aL[0], .75, hold * .7), 0, lerp(aL[2], -.5, hold * .7)]; aR = [lerp(aR[0], .75, hold * .7), 0, lerp(aR[2], .5, hold * .7)]; }
      tailUp = lerp(.45 + sneak * .25 + Math.sin(ph) * .08 * mv, .95, run * mv); tailSw += sn * .13 * mv;
    }
    const k = 1 - Math.exp(-dt * 16), L = (o, a) => { o.rotation.x += (a[0] - o.rotation.x) * k; o.rotation.y += (a[1] - o.rotation.y) * k; o.rotation.z += (a[2] - o.rotation.z) * k; };
    B.position.y += (hy - B.position.y) * k; B.rotation.x += (lean - B.rotation.x) * k; B.rotation.z += (roll - B.rotation.z) * k; L(this.head, [headX, headY, headZ]); L(this.armL, aL); L(this.armR, aR);
    // tail trails behind turns
    let dr = this.root.rotation.y - this.lastRy; dr = Math.atan2(Math.sin(dr), Math.cos(dr)); this.lastRy = this.root.rotation.y; this.turnV = damp(this.turnV, clamp(dr / Math.max(dt, .001), -9, 9), 7, dt);
    const sw = tailSw - this.turnV * .045; this.tail.forEach((q, i) => { q.rotation.y = damp(q.rotation.y, sw * (i ? .62 : 1.3) + Math.sin(t * 2.1 - i * .5) * .05, 10 - i, dt); q.rotation.x = damp(q.rotation.x, (i === 0 ? tailUp * .5 - .62 : (i < 5 ? .1 + tailUp * .1 : -.1)), 10 - i, dt); });
    // face
    this.blink -= dt; if (this.blink < -.12) this.blink = 1.5 + Math.random() * 3; const shut = this.blink < 0 ? .1 : 1, fear = Math.max(s.panic, clamp((s.stress - .55) * 2.2)); this.wide = damp(this.wide, s.mode === 'caught' ? 1 : fear, 10, dt);
    this.eyes.forEach((e, i) => { const sd = i ? 1 : -1; e.scale.set(1 + this.wide * .22, (s.mode === 'dance' ? .28 : shut * (.82 + this.wide * .5)), 1); e.pupil.position.x = damp(e.pupil.position.x, clamp((s.lookX || 0) * .03, -.03, .03) - sd * .012, 8, dt); e.pupil.position.y = damp(e.pupil.position.y, (s.lookY || 0) * .025, 8, dt); e.pupil.scale.setScalar(1 - this.wide * .35); });
    this.brows.forEach((q, i) => { const sd = i ? 1 : -1; q.rotation.z = lerp(sd * .32, -sd * .45, this.wide); q.position.y = .465 + this.wide * .06; });
  }
}

/* ================= DOG ================= */
export const DOGS = {
  beagle: { C: 0xe0a060, W: 0xfff3df, D: 0x7a4a34, collar: 0x3e8ef0 },
  poodle: { C: 0xffb3d0, W: 0xfff0f6, D: 0xff8fbc, collar: 0xffd35c, puff: 0xffd9e8 },
  poodle2: { C: 0xbfd0ff, W: 0xf4f7ff, D: 0x9fb4f5, collar: 0xff7ac0, puff: 0xe4ebff },
  royal: { C: 0x6a5a78, W: 0xe9dff0, D: 0x4a3d58, collar: 0xffbe1a },
};
export class Dog {
  constructor(look = 'beagle') { const K = DOGS[look];
    const r = this.root = new THREE.Group(), b = this.body = grp(r, 0, .42, 0), { C, W, D, puff } = K;
    this.torso = part(b, g => { g.ball(.3, .28, .46, C, 0, 0, -.05, { ws: 24, hs: 18, paint: (x, y, z) => y < -.08 || z > .28 ? W : (Math.hypot(x - .15, z + .2) < .17 && y > 0 ? D : C) }).torus(.2, .05, K.collar, 0, .13, .34, { r: [.5, 0, 0], ts: 20 }).ball(.06, .07, .03, 0xffd35c, 0, -.06, .47, { gloss: 1, ws: 10, hs: 8 }); });
    this.head = part(b, g => {
      g.ball(.29, .26, .26, C, 0, .1, .08, { ws: 28, hs: 20, paint: (x, y, z) => Math.abs(x) < .055 && z > 0 ? W : (Math.hypot(x + .13, y - .16) < .11 && z > .1 ? D : C) }).ball(.19, .14, .17, W, 0, .02, .29).ball(.075, .055, .05, INK, 0, .1, .455, { gloss: 1 }).ball(.08, .1, .06, W, -.1, -.03, .37).ball(.08, .1, .06, W, .1, -.03, .37);
      for (const s of [-1, 1]) g.ball(.035, .045, .025, INK, s * .125, .19, .305, { gloss: 1, ws: 10, hs: 8 });
      if (puff) { g.ball(.24, .2, .22, puff, 0, .38, .02, { ws: 14, hs: 10 }); for (const [x, y, z] of [[.14, .34, .1], [-.14, .34, .1], [0, .5, .02]]) g.ball(.13, .12, .13, puff, x, y, z, { ws: 10, hs: 8 }); }
    }, 0, .24, .42);
    this.jaw = part(this.head, g => g.ball(.12, .05, .12, W, 0, 0, .07).ball(.055, .02, .11, 0xff7d8f, 0, .035, .1), 0, -.09, .26);
    this.ears = [-1, 1].map(s => part(this.head, g => g.ball(puff ? .12 : .07, .17, puff ? .13 : .1, puff || D, 0, -.13, 0), s * .25, .25, .05));
    this.legs = [[-.17, .24], [.17, .24], [-.17, -.32], [.17, -.32]].map(([x, z]) => part(r, g => g.cap(.075, .12, C, 0, -.12, 0).ball(.085, .06, .11, W, 0, -.27, .03).ball(puff ? .13 : .01, puff ? .1 : .01, puff ? .13 : .01, puff || C, 0, -.18, 0, { ws: 10, hs: 8 }), x, .33, z));
    this.tail = part(b, g => g.cap(.05, .2, C, 0, .12, 0).ball(puff ? .13 : .055, puff ? .13 : .055, puff ? .13 : .055, puff || W, 0, .25, 0), 0, .12, -.45); this.t = Math.random() * 9; this.ph = 0; this.barkT = 0;
  }
  bark() { this.barkT = .28; }
  update(dt, s) { // s: {speed, sleep 0..1, happy}
    this.t += dt; this.ph += dt * s.speed * 3.6; this.barkT = Math.max(0, this.barkT - dt); const t = this.t, mv = clamp(s.speed / 1.5) * (1 - s.sleep), sl = s.sleep, k = 1 - Math.exp(-dt * 12);
    const br = Math.sin(t * 1.9) * .5 + .5; this.body.position.y += (lerp(.42 + Math.abs(Math.sin(this.ph)) * .07 * mv, .3, sl) - this.body.position.y) * k; this.torso.scale.setScalar(1 + sl * br * .05);
    this.head.position.y = lerp(.24, .02, sl); this.head.rotation.x += (lerp(this.barkT > 0 ? -.45 : (s.sniff ? .5 + Math.sin(t * 14) * .05 : 0), .15, sl) - this.head.rotation.x) * k * 1.5; this.head.rotation.z += (sl * .35 + (s.happy ? Math.sin(t * 7) * .25 : 0) - this.head.rotation.z) * k;
    this.jaw.rotation.x = this.barkT > 0 ? .6 : (s.happy ? .3 : .08 + (1 - sl) * mv * .12);
    this.legs.forEach((l, i) => { const a = Math.sin(this.ph + (i === 1 || i === 2 ? Math.PI : 0)); l.rotation.x = lerp(a * .75 * mv, i < 2 ? -1.45 : 1.45, sl); l.position.y = lerp(.33, .16, sl); });
    this.ears.forEach((e, i) => { e.rotation.z = (i ? 1 : -1) * (.25 + mv * Math.abs(Math.sin(this.ph)) * .5 + (this.barkT > 0 ? .6 : 0)); }); this.tail.rotation.z = Math.sin(t * (s.happy ? 24 : 15)) * .6 * (1 - sl); this.tail.rotation.x = -.5 - sl * .9;
  }
}

/* ================= OWNER ================= */
export const PEOPLE = {
  grandpa: { A: 0x7fb2ff, W: 0xf4f8ff, SK: 0xffc39a, hat: 'cap', cap: 0x7a56d8, mo: 0x8a4a2c, shoe: 0xff9fc0, bunny: 1, striped: 1, bed: 0xff8f7a },
  guard: { A: 0x3f5fb0, W: 0x3f5fb0, SK: 0xe8a878, hat: 'police', cap: 0x2f4690, mo: 0x3a2a28, shoe: 0x2a2440, leg: 0x2c3a70, badge: 1, bed: 0x3f5fb0 },
  lady: { A: 0xff8fc0, W: 0xffe3ef, SK: 0xffcfae, hat: 'curlers', cap: 0xffc93c, shoe: 0xffffff, bunny: 1, striped: 1, bed: 0xffffff },
  keeper: { A: 0x5a9f7a, W: 0x5a9f7a, SK: 0xc98a62, hat: 'police', cap: 0x3f7a5c, mo: 0xe8e2ee, shoe: 0x2a2440, leg: 0x3a4a58, badge: 1, bed: 0x5a9f7a },
  count: { A: 0x8a3fc0, W: 0xa45ad8, SK: 0xffd2b4, hat: 'crown', cap: 0xffbe1a, mo: 0x2a2440, thin: 1, shoe: 0xffd35c, fur: 1, bed: 0xffd35c },
  royal: { A: 0xd8385c, W: 0xd8385c, SK: 0xffc39a, hat: 'bear', cap: 0x2a2440, mo: 0x8a4a2c, shoe: 0x2a2440, leg: 0x2c2a50, badge: 1, bed: 0xd8385c },
};
export class Owner {
  constructor(look = 'grandpa') {
    const K = PEOPLE[look], r = this.root = new THREE.Group(), b = this.body = grp(r, 0, .62, 0), { SK, A, W } = K, LG = K.leg || A;
    const stripes = K.striped ? (x, y) => Math.sin(y * 34) > 0 ? A : W : () => A, legs = K.striped ? stripes : () => LG;
    this.torso = part(b, g => { g.lathe([[0, -.12], [.32, -.12], [.47, .05], [.5, .25], [.43, .5], [.3, .74], [.17, .86], [0, .88]], A, 0, 0, 0, { rs: 30, paint: (x, y, z) => K.leg && y < .08 ? LG : z > .1 && Math.abs(x) < .035 ? 0xffffff : W }); }); 
    // crisp stripes: thin rings round the belly
    if (K.badge) { const g = G(); g.cyl(.478, .47, .1, 0x2a2440, 0, .06, 0, { rs: 28 }).box(.16, .11, .05, 0xffd35c, 0, .055, .46, { rad: .02, gloss: .8 }).cyl(.09, .09, .04, 0xffd35c, .2, .52, .38, { c: 1, r: [Math.PI / 2 - .35, 0, 0], rs: 6, gloss: 1 }).box(.1, .26, .04, 0x1f2a50, 0, .42, .45, { rad: .02, r: [-.25, 0, 0] }); for (const s of [-1, 1]) g.box(.2, .05, .16, 0xffd35c, s * .3, .7, 0, { rad: .02, r: [0, 0, -s * .5] }); this.torso.add(g.mesh()); }
    else if (K.fur) { const g = G(); for (let i = 0; i < 12; i++) { const a = i * .5236; g.ball(.12, .1, .12, i % 2 ? 0xffffff : 0xf2eaf6, Math.cos(a) * .3, .72, Math.sin(a) * .26, { ws: 9, hs: 7 }); } g.torus(.47, .035, 0xffd35c, 0, .12, 0, { r: [Math.PI / 2, 0, 0], ts: 28 }).ball(.08, .08, .05, 0x4fd0ff, 0, .55, .42, { gloss: 1.2 }); this.torso.add(g.mesh()); }
    else { const g = G(); for (const [y, q] of [[.0, .425], [.16, .493], [.32, .49], [.48, .437], [.63, .37]]) g.cyl(q - .012, q + .004, .085, A, 0, y - .04, 0, { rs: 30 }); for (const y of [.12, .3, .47]) g.ball(.035, .035, .03, 0xffd35c, 0, y, .5 - Math.max(0, y - .2) * .28, { ws: 8, hs: 6 }); this.torso.add(g.mesh()); }
    this.head = part(b, g => {
      g.ball(.3, .3, .28, SK, 0, .2, .02, { ws: 24, hs: 18 }).ball(.085, .1, .1, 0xffa27d, 0, .17, .3).ball(.07, .08, .05, SK, -.3, .19, 0).ball(.07, .08, .05, SK, .3, .19, 0).ball(.07, .05, .03, 0xff9f8c, -.18, .11, .24).ball(.07, .05, .03, 0xff9f8c, .18, .11, .24);
      if (K.mo) for (const s of [-1, 1]) K.thin ? g.cap(.022, .16, K.mo, s * .12, .1, .3, { r: [0, 0, s * -1.2] }).torus(.05, .02, K.mo, s * .22, .17, .27, { arc: Math.PI * 1.2, r: [0, 0, s > 0 ? -1.6 : 1.6], ts: 10 }) : g.ball(.14, .065, .07, K.mo, s * .1, .075, .285, { r: [0, 0, s * -.35] }).ball(.05, .035, .04, K.mo, s * .23, .035, .25, { r: [0, 0, s * .5] });
      else g.ball(.075, .035, .03, 0xe8436f, 0, .06, .285);
      if (K.hat === 'cap') g.lathe([[.315, .3], [.325, .36], [.26, .5], [.14, .64]], K.cap, 0, 0, 0, { rs: 22 }).torus(.3, .055, 0xffffff, 0, .34, 0, { r: [Math.PI / 2, 0, 0], ts: 22 });
      if (K.hat === 'police') g.cyl(.3, .29, .12, 0x1f2a50, 0, .33, 0, { rs: 24 }).cyl(.4, .32, .16, K.cap, 0, .44, 0, { rs: 26 }).ball(.38, .07, .38, K.cap, 0, .6, 0).ball(.24, .03, .17, 0x1b1530, 0, .345, .27, { gloss: .6 }).cyl(.065, .065, .04, 0xffd35c, 0, .5, .36, { c: 1, r: [Math.PI / 2, 0, 0], rs: 6, gloss: 1 });
      if (K.hat === 'curlers') { g.ball(.33, .27, .3, K.cap, 0, .34, -.05, { ws: 20, hs: 14 }); for (let i = 0; i < 7; i++) { const a = -1.35 + i * .45; g.cyl(.075, .075, .2, i % 2 ? 0x6fd6ff : 0xff6fae, Math.sin(a) * .29, .46 + Math.cos(a) * .1, .12, { c: 1, r: [0, 0, Math.PI / 2 - a * .6], rs: 12 }); } g.cyl(.075, .075, .24, 0xff6fae, 0, .62, -.08, { c: 1, r: [0, 0, Math.PI / 2], rs: 12 }).ball(.13, .13, .13, K.cap, -.29, .1, -.1).ball(.13, .13, .13, K.cap, .29, .1, -.1); }
      if (K.hat === 'crown') { const o = { gloss: 1 }; g.ball(.31, .16, .29, K.mo, 0, .32, -.03).cyl(.27, .25, .14, K.cap, 0, .42, 0, { ...o, rs: 24 }).ball(.2, .12, .2, 0xb02f55, 0, .56, 0); for (let i = 0; i < 7; i++) { const a = i * .8976 + 1.57; g.add(new THREE.ConeGeometry(.07, .18, 8), K.cap, { p: [Math.cos(a) * .24, .63, Math.sin(a) * .24], ...o }).ball(.035, .035, .035, 0xff4f7d, Math.cos(a) * .245, .73, Math.sin(a) * .245, { ...o, ws: 8, hs: 6 }); } g.torus(.085, .014, 0xffd35c, .11, .26, .3, { ts: 18, gloss: 1 }); }
      if (K.hat === 'bear') g.ball(.31, .4, .3, K.cap, 0, .6, -.02, { ws: 20, hs: 14 }).torus(.3, .02, 0xffd35c, 0, .12, .04, { r: [.3, 0, 0], ts: 24 });
    }, 0, .84, .02);
    this.capTip = K.hat === 'cap' ? part(this.head, g => g.add(new THREE.ConeGeometry(.15, .42, 14), K.cap, { p: [0, .17, 0] }).ball(.09, .09, .09, 0xffffff, 0, .4, 0), 0, .6, 0) : new THREE.Group(); this.capTip.rotation.z = -1;
    this.eyes = [-1, 1].map(s => { const e = grp(this.head, s * .11, .26, .265), g = G(); g.ball(.06, .07, .03, 0xffffff, 0, 0, 0, { glow: .5 }).ball(.03, .038, .02, INK, 0, 0, .025, { ws: 10, hs: 8 }); const m = g.mesh(); m.layers.disable(1); e.add(m); return e; });
    this.lids = [-1, 1].map(s => { const g = G(); g.torus(.05, .013, INK, s * .11, .27, .285, { arc: Math.PI, r: [0, 0, Math.PI], ts: 10 }); const m = g.mesh(); m.layers.disable(1); this.head.add(m); return m; });
    this.brows = [-1, 1].map(s => { const q = grp(this.head, s * .12, .355, .285), g = G(); g.cap(.026, .1, K.mo || 0xc98a3c, 0, 0, 0, { r: [0, 0, Math.PI / 2] }); q.add(g.mesh()); return q; });
    const arm = s => part(b, g => g.cap(.105, .3, A, 0, -.18, 0, { paint: stripes }).ball(.095, .1, .095, SK, 0, -.42, 0), s * .4, .62, 0); this.armL = arm(-1); this.armR = arm(1);
    this.torch = part(this.armR, g => g.cyl(.055, .055, .3, 0x3a3560, 0, -.46, .18, { c: 1, r: [Math.PI / 2, 0, 0] }).cyl(.1, .06, .12, 0xffd35c, 0, -.46, .38, { c: 1, r: [Math.PI / 2, 0, 0] }).cyl(.085, .085, .02, 0xfff7cf, 0, -.46, .45, { c: 1, r: [Math.PI / 2, 0, 0], glow: 1 }));
    const leg = s => part(r, g => { g.cap(.13, .26, LG, 0, -.2, 0, { paint: legs }).ball(.16, .11, .23, K.shoe, 0, -.45, .07); if (K.bunny) g.ball(.03, .03, .02, INK, 0, -.41, .285, { ws: 6, hs: 5 }); if (K.bunny) for (const e of [-1, 1]) g.ball(.035, .1, .03, K.shoe, e * .06, -.32, .12, { r: [-.4, 0, -e * .25], ws: 8, hs: 6 }); }, s * .19, .56, 0); this.legL = leg(-1); this.legR = leg(1);
    { const g = G(); g.box(1.3, .34, 1.9, K.bed, 0, 0, 0, { rad: .16 }).box(1.32, .36, .3, 0xffffff, 0, 0, -.85, { rad: .13 }); this.blanket = g.mesh(); this.blanket.visible = false; }
    this.t = Math.random() * 9; this.ph = 0;
  }
  update(dt, s) { // s: {speed, sleep 0..1, lie, angry 0..1, look, caught}
    this.t += dt; this.ph += dt * s.speed * 2.5; const t = this.t, sl = s.sleep, mv = clamp(s.speed / 1.4) * (1 - sl), sn = Math.sin(this.ph), k = 1 - Math.exp(-dt * 11), an = s.angry, fast = clamp((s.speed - 2.6) / 1.4);
    this.body.position.y = .62 + Math.abs(Math.cos(this.ph)) * .07 * mv; this.body.rotation.z = sn * .07 * mv; this.body.rotation.x += (fast * .22 - this.body.rotation.x) * k;
    this.torso.scale.set(1 + sl * Math.sin(t * 1.6) * .035, 1, 1 + sl * Math.sin(t * 1.6) * .05);
    const sit = sl > .5 && !s.lie; this.legL.rotation.x = sit ? -1.4 : sn * .75 * mv; this.legR.rotation.x = sit ? -1.4 : -sn * .75 * mv; this.legL.position.y = this.legR.position.y = .56;
    const R = this.armR.rotation, L = this.armL.rotation; const rx = s.caught ? -2.3 : lerp(-1.25 + Math.sin(this.ph) * .06, sit ? -.5 : -.1, sl), lx = s.caught ? .2 : lerp(lerp(-sn * .6 * mv, -1.9 + Math.sin(t * 16) * .3, fast), sit ? -.5 : -.1, sl); R.x += (rx - R.x) * k; L.x += (lx - L.x) * k; R.z += ((sl ? .15 : .12) - R.z) * k; L.z += (-(sl ? .15 : .2 + fast * .4) - L.z) * k;
    this.torch.visible = sl < .5; this.head.rotation.y += ((s.look || 0) - this.head.rotation.y) * k; this.head.rotation.x = sit ? .28 : 0; this.head.rotation.z = sit ? .25 + Math.sin(t * 1.6) * .05 : Math.sin(this.ph) * .05 * mv;
    this.capTip.rotation.z = -1.0 + Math.sin(t * 1.6) * .12 * sl + Math.sin(this.ph * 2) * .22 * mv; const awake = sl < .5; this.eyes.forEach(e => { e.visible = awake; e.scale.setScalar(1 + an * .18); }); this.lids.forEach(e => { e.visible = !awake; }); this.brows.forEach((q, i) => { q.rotation.z = (i ? 1 : -1) * lerp(-.12, .5, an); });
  }
}
