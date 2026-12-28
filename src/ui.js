// Everything on top of the 3D picture: noise meter, pile value, hints, results + shop.
import { UPGRADES, GADGETS, RULES, NAME } from './config.js';
import { HATS } from './hats.js';
import { GOALS, openGoals } from './goals.js';
import { LOGO, LOGO_CSS } from './logo.js';
import hatSheet from './hats.webp';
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
  smoke: '<svg viewBox="0 0 48 48"><path d="M30 12c2-6 8-7 11-4" stroke="#8a5a2a" stroke-width="3.500" fill="none" stroke-linecap="round"/><path d="M41 3l1.500 3.500L46 8l-3.500 1.500L41 13l-1.500-3.500L36 8l3.500-1.500z" fill="#ffb02f"/><circle cx="21" cy="28" r="16" fill="#3a3163"/><rect x="24" y="9" width="10" height="9" rx="2.500" transform="rotate(35 29 13)" fill="#5a4f8c"/><path d="M11 25c1-5 4-8 9-9" stroke="#a99be8" stroke-width="3.500" fill="none" stroke-linecap="round"/></svg>',
  treat: '<svg viewBox="0 0 48 48"><path d="M13 17c-7-4-3-13 4-10 4 2 4 6 3 9l12 12c3-1 7-1 9 3 3 7-6 11-10 4-4 7-13 3-10-4 1-2 1-3 0-4l-7-7c-1-1-1-2-1-3z" transform="rotate(4 24 24)" fill="#e8a45c" stroke="#a5642a" stroke-width="2.500" stroke-linejoin="round"/></svg>',
  hat: '<svg viewBox="0 0 48 48"><ellipse cx="24" cy="38" rx="21" ry="5.500" fill="#2a2440"/><path d="M12 37L10 11c0-6 28-6 28 0l-2 26c-5 3-19 3-24 0z" fill="#3d3560"/><path d="M11.500 29l.6 7c5 3 18.500 3 23.800 0l.6-7c-6 3-19 3-25 0z" fill="#e8433f"/></svg>',
  book: '<svg viewBox="0 0 48 48"><path d="M15 8h18v13c0 7-4 11-9 11s-9-4-9-11z" fill="#ffc21f"/><path d="M15 12H7c0 8 3 12 9 12M33 12h8c0 8-3 12-9 12" stroke="#ffc21f" stroke-width="4" fill="none"/><rect x="21" y="31" width="6" height="7" fill="#e8961a"/><rect x="13" y="37" width="22" height="6" rx="2" fill="#7a4326"/><path d="M24 12l2 4 4.500.6-3.300 3 .8 4.400-4-2.100-4 2.100.8-4.400-3.300-3L22 16z" fill="#fff"/></svg>',
  goal: '<svg viewBox="0 0 48 48"><circle cx="24" cy="24" r="19" fill="#ff6a4a"/><circle cx="24" cy="24" r="13" fill="#fff"/><circle cx="24" cy="24" r="7.500" fill="#ff6a4a"/><path d="M24 24L41 7" stroke="#1b1530" stroke-width="3.500" stroke-linecap="round"/><path d="M36 4v8h8l-4 5-8-1v-8z" fill="#ffd35c"/></svg>',
  star: '<svg viewBox="0 0 48 48"><path d="M24 4l6 13 14 2-10 10 3 14-13-7-13 7 3-14L4 19l14-2z" fill="currentColor" stroke="#1b1530" stroke-width="3" stroke-linejoin="round"/></svg>',
  pause: '<svg viewBox="0 0 48 48"><rect x="12" y="9" width="9" height="30" rx="3" fill="#fff"/><rect x="27" y="9" width="9" height="30" rx="3" fill="#fff"/></svg>',
  home: '<svg viewBox="0 0 48 48"><path d="M12 16h24l-3 26H15z" fill="#a9b6dc"/><path d="M19 21l1 16M24 21v16M29 21l-1 16" stroke="#6f7a9c" stroke-width="2.500" stroke-linecap="round"/><rect x="8" y="10" width="32" height="7" rx="3.500" fill="#d3dcf7"/><rect x="19" y="5" width="10" height="6" rx="3" fill="#a9b6dc"/></svg>',
  on: '<svg viewBox="0 0 48 48"><path d="M8 18h8l11-9v30l-11-9H8z" fill="#fff"/><path d="M33 17c4 4 4 10 0 14M38 12c7 7 7 17 0 24" stroke="#fff" stroke-width="3.500" fill="none" stroke-linecap="round"/></svg>',
  off: '<svg viewBox="0 0 48 48"><path d="M8 18h8l11-9v30l-11-9H8z" fill="#fff"/><path d="M33 19l10 10M43 19L33 29" stroke="#ff9f8a" stroke-width="4" stroke-linecap="round"/></svg>',
};
const thumb = t => `<i class="th" style="background-image:url(${sheet});background-size:${TYPES.length * 100}% 100%;background-position:${TYPES.indexOf(t) / (TYPES.length - 1) * 100}% 0"></i>`;
const HK = Object.keys(HATS), hatPic = h => `<i class="th" style="background-image:url(${hatSheet});background-size:${HK.length * 100}% 100%;background-position:${HK.indexOf(h) / (HK.length - 1) * 100}% 0"></i>`;
const stars = n => Array.from({ length: RULES.maxStars }, (_, i) => `<i class="${i < n ? 'f' : ''}">${I.star}</i>`).join('');
const key = k => `<kbd>${k}</kbd>`;

export class UI {
  constructor(save) {
    this.save = save; this.on = {}; this.c = {}; document.title = NAME; const css = document.createElement('style'); css.textContent = LOGO_CSS; document.head.append(css); $('load').innerHTML = LOGO; $('mlogo').innerHTML = LOGO;
    $('dogI').innerHTML = I.dog; $('ownI').innerHTML = I.owner; $('home').innerHTML = I.home + '<b></b>'; $('mute').innerHTML = save.mute ? I.off : I.on;
    $('pauseB').innerHTML = I.pause; $('pauseB').addEventListener('click', () => { $('pauseB').blur(); this.on.pause(true); }); $('resume').addEventListener('click', () => this.on.pause(false)); $('quit').addEventListener('click', () => this.on.menu()); $('tomenu').addEventListener('click', () => { if (this.open) { this.open = false; this.on.sound('tap', 1); this.on.menu(); } });
    $('play').addEventListener('click', () => this.play()); for (const [id, ic, t] of [['hats', 'hat', 'Hats'], ['coll', 'book', 'Collection'], ['goals', 'goal', 'Goals']]) { const b = document.createElement('button'); b.id = 'b' + id; b.innerHTML = I[ic] + `<span>${t}</span>`; b.addEventListener('click', () => { this.on.sound('tap', 1); this.sheet(id); }); $('mrow').append(b); } $('close').addEventListener('click', () => { this.on.sound('tap', 1); this.sheet(null); });
    for (const [id, g] of Object.entries(GADGETS)) { const b = document.createElement('button'); b.id = 'g' + id; b.tabIndex = -1; b.innerHTML = `${I[g.icon]}<b></b><kbd>${g.key}</kbd>`; b.addEventListener('pointerdown', e => { e.preventDefault(); e.stopPropagation(); this.on.gadget(id); }); $('gads').append(b); }
    const press = (el, f) => el.addEventListener('pointerdown', e => { e.preventDefault(); e.stopPropagation(); f(); }); press($('grab'), () => this.on.grab()); press($('bubble'), () => this.on.grab());
    $('mute').addEventListener('click', () => { $('mute').innerHTML = this.on.mute() ? I.off : I.on; $('mute').blur(); }); $('again').addEventListener('click', () => this.again()); addEventListener('keydown', e => { if (this.inMenu && !e.repeat && /^(Space|Enter)$/.test(e.code) && !this.sh) { e.preventDefault(); this.play(); return; } if (this.open && !e.repeat && /^(Space|Enter)$/.test(e.code) && performance.now() - this.openAt > 700) { e.preventDefault(); this.again(); } });
  }
  play() { if (!this.inMenu) return; this.inMenu = false; this.sheet(null); $('menu').classList.add('hide'); document.body.classList.remove('menu'); this.on.play(); }
  menu(save) { this.inMenu = true; document.body.classList.remove('end'); document.body.classList.add('menu'); $('menu').classList.remove('hide'); $('intro').classList.remove('on'); $('say').classList.remove('on'); this.menuInfo(); }
  menuInfo() { const s = this.save; $('mcoins').innerHTML = I.coin + `<b>${s.coins}</b>`; $('mstars').innerHTML = `${stars(s.stars)}<span>${s.stars ? `Danger level ${s.stars}. Loot is worth ${Math.round(s.stars * RULES.starPay * 100)}% more!` : 'Escape to raise the danger and the loot value'}</span>`; $('mbest').textContent = s.best ? `Best night: ${s.best}` : ''; }
  pause(on) { $('paused').classList.toggle('hide', !on); }
  gadgets(s) { for (const id of Object.keys(GADGETS)) { const b = $('g' + id); b.querySelector('b').textContent = s.gad[id]; b.classList.toggle('none', !s.gad[id]); } }
  // one panel for hats, collection and goals
  sheet(id) {
    this.sh = id; $('sheet').classList.toggle('hide', !id); $('sheet').className = id ? 'k-' + id : 'hide'; if (!id) return; const s = this.save, B = $('sbody'), n = Object.keys(s.seen).length; $('stitle').textContent = { hats: 'Hats', coll: `Collection ${n}/${TYPES.length}`, goals: 'Goals' }[id];
    if (id === 'hats') { B.innerHTML = HK.map(h => `<button class="hat ${s.hat === h ? 'on' : ''} ${s.hats[h] || s.coins >= HATS[h].cost ? '' : 'poor'}" data-h="${h}">${hatPic(h)}<span>${HATS[h].name}</span><em>${s.hat === h ? 'Wearing' : s.hats[h] ? 'Wear' : I.coin + HATS[h].cost}</em></button>`).join(''); B.querySelectorAll('.hat').forEach(b => b.addEventListener('click', () => { if (this.on.hat(b.dataset.h)) { this.menuInfo(); this.sheet('hats'); } else { b.classList.remove('nope'); void b.offsetWidth; b.classList.add('nope'); } })); }
    if (id === 'coll') B.innerHTML = TYPES.map(t => `<div class="col ${s.seen[t] ? '' : 'no'} ${LOOT[t].legendary ? 'leg' : ''}">${thumb(t)}<span>${s.seen[t] ? LOOT[t].name : '???'}</span></div>`).join('');
    if (id === 'goals') { const o = openGoals(s), d = GOALS.filter(g => s.goalsDone[g.id]).length; B.innerHTML = o.map(g => { const v = g.set ? Math.min(g.set(s), g.n) : s.goals[g.id] || 0; return `<div class="goal"><div><span>${g.text}</span><div class="bar"><i style="width:${v / g.n * 100}%"></i></div></div><small>${v}/${g.n}</small><em>${I.coin}${g.coins}</em></div>`; }).join('') + `<p>${o.length ? `${d} of ${GOALS.length} goals done` : 'All goals done. You are a legend!'}</p>`; }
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
  round(S) {
    document.body.classList.remove('end'); $('dogI').style.left = S.c.dogAt + '%'; $('ownI').style.left = S.c.ownerAt + '%'; this.gadgets(this.save); $('gads').classList.toggle('hide', S.first); $('stars').innerHTML = S.stars ? stars(S.stars) : '';
    $('want').classList.toggle('hide', !S.want); if (S.want) $('want').innerHTML = `${thumb(S.want)}<b>x${RULES.want}</b>`;
    const N = { storm: ['Stormy night', 'Thunder hides your noise!'], dark: ['Power cut', 'Dark house, 25% more coins!'], calm: [S.want ? 'Tonight' : '', ''] }[S.night], el = $('intro'); clearTimeout(this.inT); if (S.want) { el.innerHTML = `<h2>${N[0]}</h2>${N[1] ? `<p>${N[1]}</p>` : ''}<div>${thumb(S.want)}<span>WANTED: ${LOOT[S.want].name}<br><small>Worth ${RULES.want} times more</small></span></div>`; el.classList.add('on'); this.inT = setTimeout(() => el.classList.remove('on'), 3600); } else el.classList.remove('on');
 this.pile(0, 0, 0); $('say').classList.remove('on'); }
  pile(v, n, load, d) { this.text('val', v); $('mult').textContent = n > 1 ? `x${(1 + RULES.greed * (n - 1)).toFixed(1)}` : ''; $('pile').classList.toggle('hide', !n); if (d) { const p = $('pile'); p.classList.remove('pop'); void p.offsetWidth; p.classList.add('pop'); } }
  end(m) { document.body.classList.add('end'); this.say(m === 'win' ? 'Clean getaway!' : 'Busted!', 2.2); }
  frame(f) {
    const n = Math.round(f.noise * 2) / 2; this.set('fill', 'w', n, (e, v) => { e.style.transform = `scaleX(${v / 100})`; e.style.setProperty('--h', Math.round(130 - v * 1.3)); });
    this.cls('dogI', 'awake', f.dog !== 'sleep'); this.cls('ownI', 'awake', f.owner !== 'sleep'); this.cls('meter', 'mad', f.owner === 'chase'); this.set('moon', 'l', Math.round(f.left * 100), (e, v) => { e.style.setProperty('--p', 1 - v / 100); }); this.cls('clock', 'late', f.left < .19); this.cls('pile', 'wob', f.stress > .68);
    // bubble above the thing you can grab
    const b = f.near; this.show('bubble', !!b); if (b) { const d = b.l.def; const w = f.S.want === b.l.type; this.set('bubble', 'c', b.l.type + f.touch + w, e => { e.innerHTML = `${f.touch ? '' : key('SPACE')}<span>${d.name}</span><em>${I.coin}${d.value * (w ? RULES.want : 1)}</em>`; e.classList.toggle('leg', !!d.legendary || w); }); $('bubble').style.transform = `translate(${b.p.x | 0}px,${b.p.y | 0}px) translate(-50%,-100%)`; }
    this.cls('grab', 'ready', !!b); this.cls('meter', 'thun', f.thunder); this.cls('vig', 'hid', f.hid > 0); this.cls('gsmoke', 'use', f.owner === 'chase' || f.owner === 'shock'); this.cls('gtreat', 'use', f.dog === 'chase');
    // the way home, at the edge of the screen when it is out of view
    let hm = f.home; const W = innerWidth, H = innerHeight, m = H * .13; const out = hm && (hm.off || hm.x < m * .5 || hm.x > W - m * .5 || hm.y > H - m * .3 || hm.y < 0); this.show('home', !!out);
    if (out) { const x = clamp(hm.x, m, W - m * 3), y = clamp(hm.y, m * 1.5, H - m * (this.c.hinth ? 1.6 : .75)), a = Math.atan2(hm.y - y, hm.x - x); $('home').style.transform = `translate(${x | 0}px,${y | 0}px) translate(-50%,-50%)`; $('home').lastElementChild.style.transform = `rotate(${a}rad) translateX(2.1rem)`; }
    // first round: show, don't tell
    const S = f.S; let h = ''; if (S.mode === 'play') { if (S.tut === 0) h = f.touch ? '<i class="thumb"></i><span>Drag to sneak</span>' : `<div class="wasd">${key('W')}${key('A')}${key('S')}${key('D')}</div><span>or hold the mouse to sneak</span>`; else if (S.tut === 1) h = '<span>Follow the arrow. Pizza time!</span>'; else if (S.tut === 2) h = f.touch ? '<span>Tap GRAB</span>' : `${key('SPACE')}<span>to grab it</span>`; else if (S.tut === 3) { S.tutT = (S.tutT || 0) + 1 / 60; h = S.tutT < 5 ? '<span>Take it to the trash cans, or grab one more?</span>' : S.tutT < 10 ? (f.touch ? '<span>Drag further to run. Running is LOUD!</span>' : `${key('SHIFT')}<span>to run. Running is LOUD!</span>`) : ''; } }
    const sv = this.save, tip = (id, on, t) => { if (h || !on || sv.tips[id] >= 200) return; sv.tips[id] = (sv.tips[id] || 0) + 1; h = t; };
    if (S.mode === 'play' && !S.first) { tip('smoke', (f.owner === 'chase') && sv.gad.smoke, `${f.touch ? I.smoke : key('Q')}<span>Smoke bomb! He can't see you</span>`); tip('treat', f.dog === 'chase' && sv.gad.treat, `${f.touch ? I.treat : key('F')}<span>Throw a treat to the dog</span>`); tip('thunder', f.thunder, '<span>Thunder! Nobody hears you. RUN!</span>'); }
    this.set('hint', 'h', h, (e, v) => { if (v) e.innerHTML = v; e.classList.toggle('hide', !v); });
  }
  results(S) {
    const w = S.mode === 'win', el = $('panel'); this.open = true; this.openAt = performance.now(); $('res').classList.remove('hide'); $('res').classList.toggle('lost', !w);
    $('title').textContent = w ? (S.record ? 'New record!' : 'You got away!') : 'Busted!';
    const wv = t => LOOT[t].value * (t === S.want ? RULES.want : 1); $('haul').innerHTML = S.got.map((t, i) => `<div class="it ${t === S.want ? 'w' : ''}" style="animation-delay:${.15 + i * .09}s">${thumb(t)}<b>${wv(t)}</b></div>`).join('') || '<p>Empty paws. Even the pizza got away.</p>';
    $('sum').innerHTML = w ? `<small>${[S.got.length > 1 ? `x${(1 + RULES.greed * (S.got.length - 1)).toFixed(1)} big pile` : '', S.stars ? `x${(1 + RULES.starPay * S.stars).toFixed(1)} danger` : '', S.night === 'dark' ? 'x1.25 dark' : ''].filter(Boolean).join(' &nbsp; ')}</small><strong>${I.coin}+<span id="cnt">0</span></strong>` : (S.lost ? `<strong class="bad">${I.coin}${S.lost} lost</strong>` : '');
    if (w) { S.got.forEach((_, i) => setTimeout(() => this.on.sound('coin', .7, 1 + i * .06), 150 + i * 90)); const t0 = performance.now(), dur = 500 + S.got.length * 110, up = () => { const k = clamp((performance.now() - t0) / dur), e = $('cnt'); if (e) e.textContent = Math.round(S.value * k); if (k < 1 && this.open) requestAnimationFrame(up); }; up(); }
    const gs = S.goals || []; $('haul').classList.toggle('many', S.got.length > 5); $('done').innerHTML = gs.length ? `<div>${I.goal}<span>${gs.length > 1 ? `${gs.length} goals done!` : gs[0].text}</span><em>+${gs.reduce((q, g) => q + g.coins, 0)}</em></div>` : ''; if (S.goals?.length) setTimeout(() => this.on.sound('star', 1), 500);
    $('rstars').innerHTML = w ? stars(this.save.stars) : S.stars ? 'Danger level back to 0' : ''; this.shop();
  }
  shop() {
    $('coins').innerHTML = I.coin + `<b>${this.save.coins}</b>`; $('shop').innerHTML = '';
    for (const [id, u] of Object.entries(UPGRADES)) { const l = this.save.up[id], c = u.cost[l], b = document.createElement('button'); b.className = 'card' + (c === undefined ? ' max' : this.save.coins >= c ? ' can' : ''); b.innerHTML = `${I[u.icon]}<div><h3>${u.name}</h3><p>${u.text}</p><div class="pips">${u.cost.map((_, i) => `<i class="${i < l ? 'f' : ''}"></i>`).join('')}</div></div><span class="cost">${c === undefined ? 'MAX' : I.coin + c}</span>`; b.addEventListener('click', () => { if (c === undefined) return; if (this.on.buy(id, c)) { this.shop(); $('shop').children[Object.keys(UPGRADES).indexOf(id)].classList.add('got'); } else { b.classList.remove('nope'); void b.offsetWidth; b.classList.add('nope'); } b.blur(); }); $('shop').append(b); }
    const row = document.createElement('div'); row.className = 'grow'; for (const [id, g] of Object.entries(GADGETS)) { const n = this.save.gad[id], full = n >= g.max, b = document.createElement('button'); b.className = 'card g' + (full ? ' max' : this.save.coins >= g.cost ? ' can' : ''); b.innerHTML = `${I[g.icon]}<div><h3>${g.name}</h3><span class="cost">${full ? 'FULL' : I.coin + g.cost}</span></div><b class="cnt">${n}</b>`; b.addEventListener('click', () => { if (full) return; if (this.on.gad(id)) this.shop(); else { b.classList.remove('nope'); void b.offsetWidth; b.classList.add('nope'); } }); row.append(b); } $('shop').append(row);
  }
  hideResults() { this.open = false; $('res').classList.add('hide'); }
}
