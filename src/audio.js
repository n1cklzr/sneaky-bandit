// All sound is made by the computer itself: no files to download.
import { clamp } from './geo.js';
let ac = null, master, sfx, music, wet, noiseBuf, muted = false, next = 0, stepN = 0, tension = 0, chase = 0, playing = false, key = 0, volM = .8, volS = .8, ducked = false, rainG = null, wantRain = false;
const now = () => ac.currentTime;

export const Sound = {
  get muted() { return muted; },
  unlock() {
    if (!ac) {
      const C = window.AudioContext || window.webkitAudioContext; if (!C) return; ac = new C();
      const comp = ac.createDynamicsCompressor(); comp.threshold.value = -14; comp.connect(ac.destination);
      master = ac.createGain(); master.gain.value = muted ? 0 : .8; master.connect(comp); sfx = ac.createGain(); sfx.gain.value = 1.125 * volS; sfx.connect(master); music = ac.createGain(); music.gain.value = .525 * volM; music.connect(master);
      noiseBuf = ac.createBuffer(1, ac.sampleRate * 2, ac.sampleRate); const d = noiseBuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
      const ir = ac.createBuffer(2, ac.sampleRate * .9, ac.sampleRate); for (let c = 0; c < 2; c++) { const q = ir.getChannelData(c); for (let i = 0; i < q.length; i++) q[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / q.length, 3.2); } const cv = ac.createConvolver(); cv.buffer = ir; wet = ac.createGain(); wet.gain.value = .16; wet.connect(cv); cv.connect(master);
      sfx.connect(wet); music.connect(wet); next = now() + .1; setInterval(tick, 60); if (wantRain) this.rain(true);
    }
    if (ac.state !== 'running') ac.resume().catch(() => {});
  },
  mute(v) { muted = v; if (ac) master.gain.setTargetAtTime(v ? 0 : .8, now(), .03); },
  hidden(h) { if (ac) h ? ac.suspend() : ac.resume().catch(() => {}); },
  volume(m, s) { volM = m; volS = s; if (ac) { sfx.gain.setTargetAtTime(1.125 * s, now(), .05); this.duck(ducked); } }, // both 0..1
  duck(on) { ducked = on; if (ac) music.gain.setTargetAtTime((on ? .19 : .525) * volM, now(), .1); },
  key(k) { key = k; }, // every place plays the tune a bit higher or lower
  mood(t, c, on) { tension = t; chase = c; playing = on; },
  rain(on) { if (!ac) { wantRain = on; return; } wantRain = on; if (on && !rainG) { const s = ac.createBufferSource(), f = ac.createBiquadFilter(); rainG = ac.createGain(); s.buffer = noiseBuf; s.loop = true; f.type = 'bandpass'; f.frequency.value = 1400; f.Q.value = .4; rainG.gain.value = 0; s.connect(f); f.connect(rainG); rainG.connect(sfx); s.start(); } if (rainG) rainG.gain.setTargetAtTime(on ? .09 : 0, now(), .5); },
  play(name, v = 1, p = 1) { if (ac && ac.state === 'running' && !muted && v > .02 && S[name]) S[name](now(), v, p); },
};

function tone(t, f0, f1, dur, vol, type = 'sine', out = sfx, att = .005) { const o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.setValueAtTime(f0, t); if (f1 !== f0) o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + dur); g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(vol, t + att); g.gain.exponentialRampToValueAtTime(.0008, t + dur); o.connect(g); g.connect(out); o.start(t); o.stop(t + dur + .02); return [o, g]; }
function hiss(t, dur, vol, type, f, q = 1, f1 = f, out = sfx, att = .004) { const s = ac.createBufferSource(), b = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = noiseBuf; b.type = type; b.Q.value = q; b.frequency.setValueAtTime(f, t); if (f1 !== f) b.frequency.exponentialRampToValueAtTime(f1, t + dur); g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(vol, t + att); g.gain.exponentialRampToValueAtTime(.0008, t + dur); s.connect(b); b.connect(g); g.connect(out); s.start(t, Math.random()); s.stop(t + dur + .02); }
const R = (a, b) => a + Math.random() * (b - a);
// a cartoon voice: buzz through two mouth-shaped filters
function voice(t, f0, f1, dur, vol, a, b, a1 = a, b1 = b) { const o = ac.createOscillator(), g = ac.createGain(); o.type = 'sawtooth'; o.frequency.setValueAtTime(f0, t); o.frequency.linearRampToValueAtTime(f1, t + dur); g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(vol, t + .04); g.gain.setValueAtTime(vol, t + dur * .7); g.gain.linearRampToValueAtTime(.0001, t + dur); for (const [x, y] of [[a, a1], [b, b1]]) { const q = ac.createBiquadFilter(); q.type = 'bandpass'; q.Q.value = 6; q.frequency.setValueAtTime(x, t); q.frequency.linearRampToValueAtTime(y, t + dur); o.connect(q); q.connect(g); } g.connect(sfx); o.start(t); o.stop(t + dur + .02); }

const S = {
  tip: (t, v, p) => { hiss(t, .05, .1 * v, 'lowpass', 700 * p * p); tone(t, 170 * p, 90, .05, .06 * v); },
  run: (t, v, p) => { hiss(t, .07, .32 * v, 'lowpass', 1100 * p * p); tone(t, 150 * p, 60, .09, .32 * v); },
  cricket: (t, v) => { const f = R(3900, 4600); for (let i = 0; i < 9; i++) if (i % 3 < 2 || i > 5) tone(t + i * .055, f, f * 1.02, .035, .022 * v, 'triangle'); },
  creak: (t, v) => { for (let i = 0; i < 15; i++) { const u = t + i * .026 + R(0, .008), f = 330 + Math.sin(i / 14 * 3) * 260; tone(u, f, f * 1.1, .035, .13 * v, 'sawtooth'); hiss(u, .02, .14 * v, 'bandpass', f * 3, 5); } },
  bump: (t, v) => { tone(t, 130, 45, .2, .75 * v); hiss(t, .1, .4 * v, 'lowpass', 800); tone(t + .02, 420, 380, .12, .14 * v, 'triangle'); },
  clatter: (t, v, p) => { for (let i = 0; i < 9; i++) { const u = t + Math.pow(i / 9, 1.4) * .75 + R(0, .02), k = v * (1 - i / 11); tone(u, R(500, 1900) * p, R(400, 1500) * p, R(.08, .25), .16 * k, 'triangle'); tone(u, R(2100, 4200) * p, R(2100, 4200) * p, .1, .05 * k); hiss(u, .04, .3 * k, 'bandpass', R(900, 3200), 2); } tone(t, 110, 50, .22, .55 * v); },
  clang: (t, v) => { for (const f of [311, 466, 742, 1109, 1567]) tone(t, f, f * .995, 1.3, .12 * v, 'triangle'); hiss(t, .05, .4 * v, 'highpass', 1500); },
  grab: (t, v, p) => { tone(t, 380 * p, 720 * p, .09, .25 * v, 'triangle'); tone(t + .09, 760 * p, 1140 * p, .13, .22 * v, 'triangle'); hiss(t, .12, .1 * v, 'highpass', 2500); },
  land: (t, v, p) => { tone(t, 300 * p, 170 * p, .09, .3 * v, 'triangle'); hiss(t, .04, .16 * v, 'lowpass', 1500); },
  squeak: (t, v) => { tone(t, 750, 1500, .09, .22 * v, 'square'); tone(t + .1, 1450, 800, .12, .18 * v, 'square'); },
  bark: (t, v, p) => { for (const d of [0, .19]) { voice(t + d, 330 * p, 170 * p, .13, 1.1 * v, 650, 1300, 380, 900); hiss(t + d, .09, .3 * v, 'bandpass', 900, 1.5); } },
  yip: (t, v, p) => { voice(t, 480 * p, 720 * p, .13, .8 * v, 900, 1900); voice(t + .16, 520 * p, 800 * p, .15, .8 * v, 900, 1900); },
  whine: (t, v) => voice(t, 420, 620, .4, .5 * v, 700, 1500),
  snore: (t, v, p) => { hiss(t, .95, .5 * v, 'bandpass', 170 * p, 3, 330 * p, sfx, .5); for (let i = 0; i < 15; i++) tone(t + .1 + i * .052, 74 * p, 66 * p, .05, .3 * v * Math.sin(i / 14 * 3.1), 'sawtooth'); hiss(t + 1.25, .8, .16 * v, 'bandpass', 1300, 5, 600, sfx, .2); tone(t + 1.3, 720, 480, .55, .035 * v, 'sine', sfx, .15); },
  dogsnore: (t, v) => { hiss(t, .5, .4 * v, 'bandpass', 420, 4, 620, sfx, .25); hiss(t + .75, .45, .18 * v, 'bandpass', 900, 5, 500, sfx, .12); },
  huh: (t, v, p) => voice(t, 125 * p, 235 * p, .42, 1.6 * v, 620, 1100, 700, 1500),
  hey: (t, v, p) => { voice(t, 215 * p, 300 * p, .16, 1.9 * v, 480, 1900); voice(t + .15, 300 * p, 170 * p, .36, 1.9 * v, 500, 2000, 350, 2300); },
  hmph: (t, v, p) => { voice(t, 135 * p, 100 * p, .24, 1.3 * v, 380, 900); voice(t + .32, 110 * p, 85 * p, .4, 1.1 * v, 330, 800); },
  alert: (t, v) => { for (const f of [523, 622, 880]) tone(t, f, f, .42, .13 * v, 'sawtooth'); tone(t, 98, 98, .5, .35 * v, 'triangle'); },
  coin: (t, v, p) => { tone(t, 988 * p, 988 * p, .07, .15 * v, 'square'); tone(t + .06, 1319 * p, 1319 * p, .22, .13 * v, 'square'); },
  buy: (t, v) => { [523, 659, 784, 1047].forEach((f, i) => tone(t + i * .06, f, f, .22, .2 * v, 'triangle')); hiss(t + .2, .35, .1 * v, 'highpass', 5000); },
  no: (t, v) => { tone(t, 200, 150, .14, .22 * v, 'square'); },
  fart: (t, v) => { for (let i = 0; i < 11; i++) tone(t + i * .055, 120 - i * 5 + R(-14, 14), 70 - i * 2, .06, .5 * v * (1 - i / 14), 'sawtooth'); hiss(t, .6, .3 * v, 'bandpass', 420, 2, 180); },
  boing: (t, v) => { for (let i = 0; i < 5; i++) tone(t + i * .09, 260 + i * 90, 620 + i * 90, .09, .2 * v, 'triangle'); tone(t + .5, 900, 120, .3, .25 * v, 'triangle'); },
  tap: (t, v) => tone(t, 520, 700, .06, .2 * v, 'triangle'),
  win: (t, v) => { [[0, 523], [.12, 659], [.24, 784], [.36, 1047], [.56, 880], [.68, 1047], [.84, 1319]].forEach(([d, f]) => { tone(t + d, f, f, .3, .2 * v, 'square'); tone(t + d, f / 2, f / 2, .3, .24 * v, 'triangle'); }); for (const f of [262, 330, 392]) tone(t + .84, f, f, .9, .14 * v, 'triangle'); },
  lose: (t, v) => { [[0, 311, 311], [.32, 294, 294], [.64, 277, 277], [.96, 262, 233]].forEach(([d, f, e], i) => { const l = i === 3 ? 1.1 : .3; for (const m of [1, 2.003]) { const o = tone(t + d, f * m / 1, e * m, l, .13 * v / m, 'sawtooth', sfx, .03)[0]; if (i === 3) { const w = ac.createOscillator(), g = ac.createGain(); w.frequency.value = 6; g.gain.value = 9; w.connect(g); g.connect(o.frequency); w.start(t + d); w.stop(t + d + l); } } }); },
  rooster: (t, v) => { voice(t, 420, 620, .16, 1.2 * v, 900, 1700); voice(t + .2, 560, 700, .18, 1.2 * v, 1000, 1900); voice(t + .42, 720, 860, .5, 1.4 * v, 1100, 2100, 900, 1700); voice(t + .92, 820, 480, .4, 1.1 * v, 1000, 1800, 600, 1300); },
  thunder: (t, v) => { hiss(t, .12, .9 * v, 'highpass', 900, .7, 2500); hiss(t + .03, 2.6, 1.5 * v, 'lowpass', 420, .8, 70, sfx, .06); tone(t, 70, 28, 1.8, .9 * v); hiss(t + .5, 1.6, .7 * v, 'lowpass', 200, 1, 60, sfx, .3); },
  smoke: (t, v) => { tone(t, 260, 60, .16, .6 * v); hiss(t, .9, .7 * v, 'lowpass', 2600, .8, 300, sfx, .02); },
  cough: (t, v) => { for (const d of [0, .22, .5]) { voice(t + d, 190, 120, .12, 1.3 * v, 550, 1100); hiss(t + d, .1, .35 * v, 'bandpass', 1200, 1.2); } },
  nom: (t, v) => { for (let i = 0; i < 4; i++) { hiss(t + i * .17, .07, .5 * v, 'bandpass', 1500, 2, 600); tone(t + i * .17, 190, 120, .06, .3 * v, 'triangle'); } },
  alarm: (t, v) => { for (let i = 0; i < 6; i++) { tone(t + i * .26, 880, 880, .12, .2 * v, 'square'); tone(t + i * .26 + .13, 660, 660, .12, .2 * v, 'square'); } },
  disco: (t, v, p) => { tone(t, 120, 45, .12, .6 * v); tone(t, 523 * p, 523 * p, .1, .14 * v, 'square'); tone(t + .12, 784 * p, 784 * p, .1, .12 * v, 'square'); hiss(t + .24, .05, .2 * v, 'highpass', 7000); },
  oink: (t, v) => { voice(t, 210, 330, .1, 1.2 * v, 700, 1500); voice(t + .13, 260, 180, .16, 1.2 * v, 600, 1300); },
  star: (t, v) => [784, 988, 1319].forEach((f, i) => tone(t + i * .08, f, f, .25, .18 * v, 'triangle')),
  meow: (t, v, p) => { voice(t, 480 * p, 700 * p, .16, 1.3 * v, 500, 1700, 950, 1900); voice(t + .15, 700 * p, 420 * p, .38, 1.3 * v, 950, 1900, 480, 1000); },
  dash: (t, v) => { hiss(t, .26, .5 * v, 'bandpass', 700, 1, 3400, sfx, .03); tone(t, 260, 880, .16, .16 * v, 'triangle'); },
  box: (t, v, p) => { hiss(t, .09, .7 * v, 'lowpass', 900 * p); tone(t, 170 * p, 90, .12, .5 * v); hiss(t + .1, .06, .4 * v, 'bandpass', 1500 * p, 1.5); },
  slow: (t, v) => { tone(t, 880, 110, 1.1, .2 * v, 'sine', sfx, .05); tone(t, 1320, 165, 1.1, .1 * v, 'triangle', sfx, .05); hiss(t, 1, .2 * v, 'lowpass', 3000, 1, 200, sfx, .1); },
  throw: (t, v) => { hiss(t, .22, .4 * v, 'bandpass', 900, 1.2, 2600, sfx, .08); tone(t, 420, 900, .18, .1 * v, 'sine'); },
  beep: (t, v, p) => tone(t, 1250 * p, 1250 * p, .08, .13 * v, 'square'),
  hum: (t, v) => { tone(t, 95, 100, .3, .14 * v, 'sawtooth', sfx, .06); tone(t, 1900, 2100, .12, .03 * v, 'sine'); },
  zap: (t, v) => { for (let i = 0; i < 7; i++) tone(t + i * .035, R(500, 2400), R(200, 900), .05, .16 * v, 'sawtooth'); hiss(t, .3, .5 * v, 'highpass', 2500); for (let i = 0; i < 4; i++) { tone(t + .3 + i * .24, 940, 940, .11, .17 * v, 'square'); tone(t + .42 + i * .24, 700, 700, .11, .17 * v, 'square'); } },
  vac: (t, v) => { hiss(t, .62, .22 * v, 'bandpass', 520, 1.4, 560, sfx, .1); tone(t, 118, 118, .6, .1 * v, 'sawtooth', sfx, .1); },
  tick: (t, v, p) => { tone(t, 1500 * p, 1300 * p, .03, .2 * v, 'square'); hiss(t, .02, .3 * v, 'highpass', 3500); },
  fanfare: (t, v) => { [[0, 392], [.13, 523], [.26, 659], [.42, 784], [.68, 659], [.8, 1047]].forEach(([d, f]) => { for (const m of [1, 1.005, .5]) tone(t + d, f * m, f * m, .34, .11 * v, 'sawtooth', sfx, .02); }); for (const f of [523, 659, 784, 1047]) tone(t + .82, f, f, 1.2, .09 * v, 'triangle'); hiss(t + .8, .9, .18 * v, 'highpass', 5500); },
  learn: (t, v) => { [523, 622, 784, 932, 1047, 1568].forEach((f, i) => tone(t + i * .055, f, f, .3, .17 * v, 'triangle')); hiss(t + .2, .6, .12 * v, 'highpass', 6000, 1, 9000, sfx, .2); },
  whoosh: (t, v) => hiss(t, .3, .22 * v, 'bandpass', 500, 1.2, 2200, sfx, .12),
};

/* ---------- music: a sneaky plucked bass. More instruments and speed join in as the noise goes up ---------- */
const N = n => 55 * Math.pow(2, (n + key) / 12);
const BASS = [[0, , , 3, , , 5, , 6, , 5, , 3, , , ,], [0, , , 3, , , 5, , 10, , 9, , 6, , 5, ,], [5, , , 8, , , 10, , 11, , 10, , 8, , , ,], [7, , 6, , 5, , 3, , 0, , , , -2, , -1, ,]];
const MEL = [[, , , , 24, , 27, , , 30, , 29, , , , ,], [, , , , , , , , 27, , 24, , , 22, , ,], [, , , , 29, , 32, , , 35, , 34, , , , ,], [31, , , 30, , , 29, , , 27, , , 24, , , ,]];
function pluck(t, f, v, out = music) { tone(t, f, f, .28, v, 'triangle', out); tone(t, f * 2, f * 2, .1, v * .35, 'square', out); hiss(t, .015, v * .4, 'highpass', 1800, 1, 1800, out); }
function tick() {
  if (ac.state !== 'running') return; if (next < now() - .3) next = now() + .05;
  while (next < now() + .16) {
    const T = clamp(tension), s = stepN % 16, bar = (stepN >> 4) % 4, d = 60 / (92 + T * 34 + chase * 34) / 4;
    if (playing) {
      const b = BASS[bar][s]; if (b !== undefined) pluck(next, N(b) * (chase ? 1 : 1), .5);
      if (chase && s % 2 === 0) pluck(next, N((b ?? 0) + (s % 4 ? 12 : 0)), .32);
      const m = MEL[bar][s]; if (m !== undefined && !chase) { tone(next, N(m), N(m), .16, .1, 'square', music); tone(next, N(m) * 2, N(m) * 2, .1, .05, 'sine', music); }
      if (s % 8 === 4) hiss(next, .05, .13, 'bandpass', 1900, 3, 1900, music); // finger snap
      if (T > .2 && s % 2 === 0) hiss(next, .03, .05 + T * .08, 'highpass', 7000, 1, 7000, music);
      if (T > .4 && s % 4 === 0) tone(next, 95, 45, .13, .3 + T * .3, 'sine', music);
      if (T > .55) { const q = N(24 + [0, 3, 6, 3][s % 4] + (bar > 1 ? 1 : 0)); tone(next, q, q, d * .9, .035 + T * .045, 'sawtooth', music); }
      if (chase) { if (s % 8 === 4) hiss(next, .12, .4, 'bandpass', 1500, .8, 1500, music); if (s % 2) hiss(next, .02, .12, 'highpass', 8000, 1, 8000, music); }
    } else if (s % 4 === 0) { const c = [[0, 7, 15], [5, 8, 12], [3, 7, 10], [-2, 5, 10]][bar]; pluck(next, N(s === 0 ? c[0] : c[(s / 4) % 3] + 12), .3); if (s % 8 === 4) for (const q of c) tone(next, N(q + 24), N(q + 24), .16, .06, 'triangle', music); }
    next += d * (s % 2 ? .88 : 1.12); stepN++;
  }
}
