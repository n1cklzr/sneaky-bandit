// Everything on top of the 3D picture: noise meter, pile value, hints, results + shop.
import { UPGRADES, RULES, NAME } from './config.js';
import { LOOT } from './loot.js';
import { clamp } from './geo.js';
import sheet from './thumbs.webp';
import { TYPES } from './loot.js';

const $ = id => document.getElementById(id);
const I = {
  dog: '<svg viewBox="0 0 48 48"><path d="M8 14c-5 2-6 14-2 18 3 2 6-1 7-5zM40 14c5 2 6 14 2 18-3 2-6-1-7-5z" fill="#7a4a34"/><ellipse cx="24" cy="24" rx="15" ry="16" fill="#e0a060"/><ellipse cx="24" cy="31" rx="10" ry="8" fill="#fff3df"/><ellipse cx="24" cy="27" rx="4" ry="3" fill="#1b1530"/><path d="M24 30v3m0 0c-2 2-4 2-5 0m5 0c2 2 4 2 5 0" stroke="#1b1530" stroke-width="1.8" fill="none" stroke-linecap="round"/><g class="open"><circle cx="17.500" cy="20" r="2.600" fill="#1b1530"/><circle cx="30.500" cy="20" r="2.600" fill="#1b1530"/></g><g class="shut" stroke="#1b1530" stroke-width="2" fill="none" stroke-linecap="round"><path d="M15 20c1 2 4 2 5 0M28 20c1 2 4 2 5 0"/></g></svg>',
  owner: '<svg viewBox="0 0 48 48"><path d="M10 18C12 6 26 2 38 8c4 2 6 7 5 11-3-3-5-4-7-3z" fill="#7a56d8"/><circle cx="42" cy="20" r="4" fill="#fff"/><circle cx="24" cy="27" r="14" fill="#ffc39a"/><rect x="8" y="14" width="30" height="6" rx="3" fill="#cdbcff"/><circle cx="24" cy="29" r="4" fill="#ffa27d"/><path d="M24 33c-4-3-9 0-11 4 4 1 8 1 11-1 3 2 7 2 11 1-2-4-7-7-11-4z" fill="#8a4a2c"/><g class="open"><circle cx="18" cy="25" r="2.300" fill="#1b1530"/><circle cx="30" cy="25" r="2.300" fill="#1b1530"/></g><g class="shut" stroke="#1b1530" stroke-width="2" fill="none" stroke-linecap="round"><path d="M15.500 25c1 2 4 2 5 0M27.500 25c1 2 4 2 5 0"/></g></svg>',
  coin: '<svg viewBox="0 0 48 48"><circle cx="24" cy="24" r="20" fill="#e8961a"/><circle cx="24" cy="22.500" r="18.500" fill="#ffcf3f"/><circle cx="24" cy="22.500" r="13" fill="#ffb81f"/><g fill="#fff0b0"><ellipse cx="24" cy="27" rx="6" ry="4.600"/><circle cx="16.500" cy="22" r="2.500"/><circle cx="21.500" cy="17.500" r="2.500"/><circle cx="27" cy="17.500" r="2.500"/><circle cx="31.500" cy="22" r="2.500"/></g></svg>',
  pack: '<svg viewBox="0 0 48 48"><path d="M16 12c0-10 16-10 16 0" stroke="#2c49a8" stroke-width="4" fill="none"/><rect x="9" y="10" width="30" height="33" rx="10" fill="#4f78ee"/><path d="M9 21c0-14 30-14 30 0v3H9z" fill="#2c49a8"/><rect x="15" y="28" width="18" height="11" rx="4" fill="#86a6ff"/><rect x="21" y="20" width="6" height="8" rx="2" fill="#ffd35c"/></svg>',
  paw: '<svg viewBox="0 0 48 48"><g fill="#8f7bff"><ellipse cx="24" cy="32" rx="12" ry="10"/><ellipse cx="9" cy="22" rx="5" ry="6.500"/><ellipse cx="18.500" cy="12.500" rx="5" ry="7"/><ellipse cx="29.500" cy="12.500" rx="5" ry="7"/><ellipse cx="39" cy="22" rx="5" ry="6.500"/></g><ellipse cx="24" cy="33" rx="7" ry="5.500" fill="#d9d0ff"/></svg>',
  legs: '<svg viewBox="0 0 48 48"><path d="M14 12h13l3 12 11 5c4 2 4 9 0 9H15c-3 0-4-2-4-5z" fill="#ff7d4f"/><path d="M11 33h33c0 3-1 6-4 6H15c-3 0-4-3-4-6z" fill="#fff"/><path d="M27 19l5-1M28 24l5-2" stroke="#fff" stroke-width="2.500" stroke-linecap="round"/><path d="M2 16h7M1 23h8M4 30h5" stroke="#ffd35c" stroke-width="3" stroke-linecap="round"/></svg>',
  home: '<svg viewBox="0 0 48 48"><path d="M12 16h24l-3 26H15z" fill="#a9b6dc"/><path d="M19 21l1 16M24 21v16M29 21l-1 16" stroke="#6f7a9c" stroke-width="2.500" stroke-linecap="round"/><rect x="8" y="10" width="32" height="7" rx="3.500" fill="#d3dcf7"/><rect x="19" y="5" width="10" height="6" rx="3" fill="#a9b6dc"/></svg>',
  on: '<svg viewBox="0 0 48 48"><path d="M8 18h8l11-9v30l-11-9H8z" fill="#fff"/><path d="M33 17c4 4 4 10 0 14M38 12c7 7 7 17 0 24" stroke="#fff" stroke-width="3.500" fill="none" stroke-linecap="round"/></svg>',
  off: '<svg viewBox="0 0 48 48"><path d="M8 18h8l11-9v30l-11-9H8z" fill="#fff"/><path d="M33 19l10 10M43 19L33 29" stroke="#ff9f8a" stroke-width="4" stroke-linecap="round"/></svg>',
};
const thumb = t => `<i class="th" style="background-image:url(${sheet});background-position:${TYPES.indexOf(t) / (TYPES.length - 1) * 100}% 0"></i>`;
const key = k => `<kbd>${k}</kbd>`;

export class UI {
  constructor(save) {
    this.save = save; this.on = {}; this.c = {}; document.title = NAME; $('load').firstElementChild.textContent = NAME;
    $('dogI').innerHTML = I.dog; $('ownI').innerHTML = I.owner; $('dogI').style.left = RULES.dogAt + '%'; $('ownI').style.left = RULES.ownerAt + '%'; $('home').innerHTML = I.home + '<b></b>'; $('mute').innerHTML = save.mute ? I.off : I.on;
    const press = (el, f) => el.addEventListener('pointerdown', e => { e.preventDefault(); e.stopPropagation(); f(); }); press($('grab'), () => this.on.grab()); press($('bubble'), () => this.on.grab());
    $('mute').addEventListener('click', () => { $('mute').innerHTML = this.on.mute() ? I.off : I.on; $('mute').blur(); }); $('again').addEventListener('click', () => this.again()); addEventListener('keydown', e => { if (this.open && !e.repeat && /^(Space|Enter)$/.test(e.code) && performance.now() - this.openAt > 700) { e.preventDefault(); this.again(); } });
  }
  again() { if (!this.open) return; this.open = false; this.on.sound('tap', 1); this.on.again(); }
  set(id, k, v, f) { if (this.c[id + k] !== v) { this.c[id + k] = v; f($(id), v); } }
  text(id, v) { this.set(id, 't', v, (e, x) => { e.textContent = x; }); }
  show(id, v) { this.set(id, 's', v, (e, x) => e.classList.toggle('hide', !x)); }
  cls(id, c, v) { this.set(id, c, v, (e, x) => e.classList.toggle(c, x)); }
  say(t, d = 2) { $('say').textContent = t; $('say').classList.add('on'); clearTimeout(this.sayT); this.sayT = setTimeout(() => $('say').classList.remove('on'), d * 1000); }
  bumpNoise(n) { const m = $('meter'); m.classList.remove('hit'); void m.offsetWidth; m.classList.add('hit'); }
  wake(w) { this.say(w === 'dog' ? 'The dog is awake!' : 'The owner is coming!', 1.8); }
  sleep() { this.say('Back to sleep. Phew!', 1.8); }
  round(S) { document.body.classList.remove('end'); this.pile(0, 0, 0); $('say').classList.remove('on'); }
  pile(v, n, load, d) { this.text('val', v); $('mult').textContent = n > 1 ? `x${(1 + RULES.greed * (n - 1)).toFixed(1)}` : ''; $('pile').classList.toggle('hide', !n); if (d) { const p = $('pile'); p.classList.remove('pop'); void p.offsetWidth; p.classList.add('pop'); } }
  end(m) { document.body.classList.add('end'); this.say(m === 'win' ? 'Clean getaway!' : 'Busted!', 2.2); }
  frame(f) {
    const n = Math.round(f.noise * 2) / 2; this.set('fill', 'w', n, (e, v) => { e.style.transform = `scaleX(${v / 100})`; e.style.setProperty('--h', Math.round(130 - v * 1.3)); });
    this.cls('dogI', 'awake', f.dog !== 'sleep'); this.cls('ownI', 'awake', f.owner !== 'sleep'); this.cls('meter', 'mad', f.owner === 'chase'); this.set('moon', 'l', Math.round(f.left * 100), (e, v) => { e.style.setProperty('--p', 1 - v / 100); }); this.cls('clock', 'late', f.left < .19); this.cls('pile', 'wob', f.stress > .68);
    // bubble above the thing you can grab
    const b = f.near; this.show('bubble', !!b); if (b) { const d = b.l.def; this.set('bubble', 'c', b.l.type + f.touch, e => { e.innerHTML = `${f.touch ? '' : key('SPACE')}<span>${d.name}</span><em>${I.coin}${d.value}</em>`; e.classList.toggle('leg', !!d.legendary); }); $('bubble').style.transform = `translate(${b.p.x | 0}px,${b.p.y | 0}px) translate(-50%,-100%)`; }
    this.cls('grab', 'ready', !!b);
    // the way home, at the edge of the screen when it is out of view
    let hm = f.home; const W = innerWidth, H = innerHeight, m = H * .13; const out = hm && (hm.off || hm.x < m * .5 || hm.x > W - m * .5 || hm.y > H - m * .3 || hm.y < 0); this.show('home', !!out);
    if (out) { const x = clamp(hm.x, m, W - m * (f.touch ? 3 : 1)), y = clamp(hm.y, m * 1.5, H - m * (this.c.hinth ? 1.6 : .75)), a = Math.atan2(hm.y - y, hm.x - x); $('home').style.transform = `translate(${x | 0}px,${y | 0}px) translate(-50%,-50%)`; $('home').lastElementChild.style.transform = `rotate(${a}rad) translateX(2.1rem)`; }
    // first round: show, don't tell
    const S = f.S; let h = ''; if (S.mode === 'play') { if (S.tut === 0) h = f.touch ? '<i class="thumb"></i><span>Drag to sneak</span>' : `<div class="wasd">${key('W')}${key('A')}${key('S')}${key('D')}</div><span>or hold the mouse to sneak</span>`; else if (S.tut === 1) h = '<span>Follow the arrow. Pizza time!</span>'; else if (S.tut === 2) h = f.touch ? '<span>Tap GRAB</span>' : `${key('SPACE')}<span>to grab it</span>`; else if (S.tut === 3) { S.tutT = (S.tutT || 0) + 1 / 60; h = S.tutT < 5 ? '<span>Take it to the trash cans, or grab one more?</span>' : S.tutT < 10 ? (f.touch ? '<span>Drag further to run. Running is LOUD!</span>' : `${key('SHIFT')}<span>to run. Running is LOUD!</span>`) : ''; } }
    this.set('hint', 'h', h, (e, v) => { if (v) e.innerHTML = v; e.classList.toggle('hide', !v); });
  }
  results(S) {
    const w = S.mode === 'win', el = $('panel'); this.open = true; this.openAt = performance.now(); $('res').classList.remove('hide'); $('res').classList.toggle('lost', !w);
    $('title').textContent = w ? (S.record ? 'New record!' : 'You got away!') : 'Busted!';
    const plain = S.got.reduce((a, t) => a + LOOT[t].value, 0); $('haul').innerHTML = S.got.map((t, i) => `<div class="it" style="animation-delay:${.15 + i * .09}s">${thumb(t)}<b>${LOOT[t].value}</b></div>`).join('') || '<p>Empty paws. Even the pizza got away.</p>';
    $('sum').innerHTML = w ? `${S.got.length > 1 ? `<small>${plain} x ${(1 + RULES.greed * (S.got.length - 1)).toFixed(1)} greed bonus</small>` : ''}<strong>${I.coin}+<span id="cnt">0</span></strong>` : (S.lost ? `<strong class="bad">${I.coin}${S.lost} lost</strong>` : '');
    if (w) { S.got.forEach((_, i) => setTimeout(() => this.on.sound('coin', .7, 1 + i * .06), 150 + i * 90)); const t0 = performance.now(), dur = 500 + S.got.length * 110, up = () => { const k = clamp((performance.now() - t0) / dur), e = $('cnt'); if (e) e.textContent = Math.round(S.value * k); if (k < 1 && this.open) requestAnimationFrame(up); }; up(); }
    this.shop();
  }
  shop() {
    $('coins').innerHTML = I.coin + `<b>${this.save.coins}</b>`; $('shop').innerHTML = '';
    for (const [id, u] of Object.entries(UPGRADES)) { const l = this.save.up[id], c = u.cost[l], b = document.createElement('button'); b.className = 'card' + (c === undefined ? ' max' : this.save.coins >= c ? ' can' : ''); b.innerHTML = `${I[u.icon]}<div><h3>${u.name}</h3><p>${u.text}</p><div class="pips">${u.cost.map((_, i) => `<i class="${i < l ? 'f' : ''}"></i>`).join('')}</div></div><span class="cost">${c === undefined ? 'MAX' : I.coin + c}</span>`; b.addEventListener('click', () => { if (c === undefined) return; if (this.on.buy(id, c)) { this.shop(); $('shop').children[Object.keys(UPGRADES).indexOf(id)].classList.add('got'); } else { b.classList.remove('nope'); void b.offsetWidth; b.classList.add('nope'); } b.blur(); }); $('shop').append(b); }
  }
  hideResults() { this.open = false; $('res').classList.add('hide'); }
}
