// Everything on top of the 3D picture: noise meter, missions, hints, menus, results.
import { UPGRADES, GADGETS, SKILLS, BRANCHES, DEN, RULES, NAME, gadgetMax, canUpgrade, skillState, spent } from './config.js';
import { PLACES, COUNT, level, daily, missions, today, starsOf, allStars, placeStars, pieces, placeOpen, levelOpen, finished, nextLevel, lockText, tipFor } from './levels.js';
import { HATS } from './hats.js';
import { GOALS, openGoals } from './goals.js';
import { LOGO, LOGO_CSS } from './logo.js';
import { I, manFace, dogFace, canPic, COUNT as COUNTPIC } from './icons.js';
import { LOOT, ALL, TYPES } from './loot.js';
import { clamp } from './geo.js';
import sheet from './thumbs.webp';
import hatSheet from './hats.webp';
import denSheet from './den.webp';
import mapSheet from './maps.webp';

const $ = id => document.getElementById(id);
const cut = (src, list, cls = 'th') => t => `<i class="${cls}" style="background-image:url(${src});background-size:${list.length * 100}% 100%;background-position:${list.indexOf(t) / (list.length - 1) * 100}% 0"></i>`;
const HK = Object.keys(HATS), DK = Object.keys(DEN), thumb = cut(sheet, ALL), hatPic = cut(hatSheet, HK), denPic = cut(denSheet, DK), mapPic = cut(mapSheet, PLACES.map(p => p.id), 'mp');
const key = k => `<kbd>${k}</kbd>`, star = c => `<i class="st ${c}">${I.star}</i>`;
const threeStars = b => [1, 2, 4].map(k => star(b & k ? 'f' : '')).join('');
const cap = t => t[0].toUpperCase() + t.slice(1), ACTIVE = Object.entries(SKILLS).filter(([, s]) => s.key);
const fit = e => { e.style.zoom = 1; const h = e.offsetHeight, w = e.offsetWidth; e.style.zoom = Math.min(1, (innerHeight - 14) / h, (innerWidth - 14) / w); }; // never bigger than the screen
const nope = b => { b.classList.remove('nope'); void b.offsetWidth; b.classList.add('nope'); };

export class UI {
  constructor(save) {
    this.save = save; this.on = {}; this.c = {}; this.sel = null; document.title = NAME; const css = document.createElement('style'); css.textContent = LOGO_CSS; document.head.append(css); $('load').innerHTML = LOGO; $('mlogo').innerHTML = LOGO;
    $('dogI').innerHTML = I.dog; $('ownI').innerHTML = I.owner; $('home').innerHTML = I.home + '<b></b>'; $('mute').innerHTML = save.mute ? I.off : I.on; $('pauseB').innerHTML = I.pause; $('gear').innerHTML = I.gear;
    const click = (id, f) => $(id).addEventListener('click', () => { $(id).blur(); f(); }), press = (el, f) => el.addEventListener('pointerdown', e => { e.preventDefault(); e.stopPropagation(); f(); });
    click('pauseB', () => this.on.pause(true)); click('resume', () => this.on.pause(false)); click('retry', () => this.on.retry()); click('quit', () => this.on.menu()); click('mute', () => { $('mute').innerHTML = this.on.mute() ? I.off : I.on; });
    for (const b of ['gear', 'pset']) click(b, () => { this.on.sound('tap', 1); this.sheet('set'); });
    click('play', () => this.play()); click('close', () => { this.on.sound('tap', 1); this.sheet(null); }); click('again', () => this.leave('again')); click('next', () => this.leave('next')); click('tomenu', () => this.leave('menu')); click('sgo', () => this.storyEnd());
    for (const [id, ic, t] of [['map', 'map', 'Map'], ['skills', 'tree', 'Skills'], ['ups', 'up', 'Upgrades'], ['den', 'den', 'Den'], ['hats', 'hat', 'Hats'], ['goals', 'goal', 'Goals'], ['coll', 'book', 'Collection'], ['daily', 'day', 'Daily']]) { const b = document.createElement('button'); b.id = 'b' + id; b.innerHTML = I[ic] + `<span>${t}</span>`; b.addEventListener('click', () => { b.blur(); this.on.sound('tap', 1); this.sel = null; this.sheet(id); }); $('mrow').append(b); }
    const tool = (id, ic, k, f, n) => { const b = document.createElement('button'); b.id = 'g' + id; b.tabIndex = -1; b.innerHTML = `${I[ic]}<u></u>${n ? '<b></b>' : ''}<kbd>${k}</kbd>`; press(b, f); $('gads').append(b); }; for (const [id, g] of Object.entries(GADGETS)) tool(id, g.icon, g.key, () => this.on.gadget(id), 1); for (const [id, s] of ACTIVE) tool(id, id, s.key, () => this.on.skill(id));
    press($('grab'), () => this.on.grab()); press($('bubble'), () => this.on.grab()); this.marks = Array.from({ length: 5 }, () => { const m = document.createElement('div'); m.className = 'mk hide'; $('hud').prepend(m); return m; });
    addEventListener('resize', () => { this.fit(); if (this.open) fit($('panel')); });
    addEventListener('keydown', e => { if (e.repeat || !/^(Space|Enter)$/.test(e.code)) return; if (this.telling) { e.preventDefault(); if (performance.now() - this.tellAt > 500) this.storyEnd(); return; } if (this.inMenu && !this.sh) { e.preventDefault(); this.play(); return; } if (this.open && performance.now() - this.openAt > 700) { e.preventDefault(); this.leave($('next').classList.contains('hide') ? 'again' : 'next'); } });
  }

  /* ---------- moving between screens ---------- */
  play(id = nextLevel(this.save)) { if (!this.inMenu) return; this.inMenu = false; this.sheet(null); $('menu').classList.add('hide'); document.body.classList.remove('menu'); this.on.play(id); }
  menu() { this.inMenu = true; this.sheet(null); document.body.classList.remove('end'); document.body.classList.add('menu'); $('menu').classList.remove('hide'); this.introOff(); $('say').classList.remove('on'); this.menuInfo(); }
  menuInfo() {
    const s = this.save, n = nextLevel(s), l = level(n), pts = allStars(s) - spent(s); $('mcoins').innerHTML = `${I.coin}<b>${s.coins}</b>`; $('mst').innerHTML = `${star('f')}<b>${allStars(s)}</b>/${COUNT * 3}`; $('mfl').innerHTML = s.stars ? `${I.flame}<span>${s.stars} in a row: loot +${Math.round(s.stars * RULES.starPay * 100)}%</span>` : '';
    $('play').innerHTML = `PLAY<small>${l.place.name}, night ${l.n + 1}</small>`; const mark = (id, on) => $('b' + id).classList.toggle('new', !!on);
    mark('ups', canUpgrade(s)); mark('skills', Object.keys(SKILLS).some(k => skillState(s, k, pts) === 'can')); mark('den', DK.some(k => !s.den[k] && DEN[k].cost <= s.coins)); mark('daily', this.dailyOpen() && s.day !== today());
  }
  dailyOpen() { return allStars(this.save) >= 5; }
  leave(how) { if (!this.open) return; this.open = false; this.on.sound('tap', 1); this.on[how](); }
  travel(l, go) { const t = $('trip'); t.innerHTML = `<div>${mapPic(l.place.id)}<h2>${l.place.name}</h2><p>${typeof l.id === 'number' ? `Night ${l.n + 1}: ` : ''}${l.name}</p></div>`; t.classList.remove('gone', 'hide'); setTimeout(() => { go(); setTimeout(() => t.classList.add('gone'), 250); setTimeout(() => t.classList.add('hide'), 700); }, 90); }
  story(k, have, then) { this.telling = then; this.tellAt = performance.now(); $('stpic').innerHTML = k.pic === 'count' ? COUNTPIC + canPic([1, 1, 1, 1, 1]) : canPic(have); $('sth').textContent = k.title; $('stt').innerHTML = k.text.map(t => `<p>${t}</p>`).join(''); $('sgo').textContent = k.btn || 'Next'; $('story').classList.remove('hide'); $('stpic').className = k.pic || ''; this.on.sound(k.pic ? 'hmph' : 'fanfare', 1); }
  storyEnd() { const f = this.telling; if (!f) return; this.telling = null; $('story').classList.add('hide'); this.on.sound('tap', 1); f(); }
  pause(on) { if (!on && this.sh) this.sheet(null); $('paused').classList.toggle('hide', !on); if (on) $('pmis').innerHTML = this.missionRows(this.S.l, this.S.prog, this.save.lv[this.S.l.id] || 0); }
  missionRows(l, p = [0, 0, 0], old = 0) { return missions(l).map((t, i) => `<div class="mi ${p[i] < 0 ? 'bad' : ''}">${star(p[i] === 1 || old >> i & 1 ? 'f' : '')}<span>${t}</span></div>`).join(''); }

  /* ---------- panels of the main menu ---------- */
  sheet(id) {
    this.sh = id; $('sheet').className = id ? 'k-' + id : 'hide'; $('scoins').innerHTML = ''; if (!id) return; const s = this.save, B = $('sbody'), n = TYPES.filter(t => s.seen[t]).length;
    $('stitle').textContent = { map: 'Where to?', skills: 'Skill tree', ups: 'Upgrades', den: 'Your den', hats: 'Hats', coll: `Collection ${n}/${TYPES.length}`, goals: 'Goals', daily: 'Daily heist', set: 'Settings' }[id]; if (['ups', 'den', 'hats'].includes(id)) $('scoins').innerHTML = I.coin + s.coins;
    if (id === 'map') this.mapSheet(); if (id === 'set') this.settings(); if (id === 'skills') this.skillSheet(); if (id === 'ups') this.shop();
    if (id === 'den') { const k = DK.filter(q => s.den[q]).length; B.innerHTML = `<p class="note">Every thing makes all loot worth 3% more. Now: <b>+${k * 3}%</b></p><div class="grid">` + DK.map(d => `<button class="hat ${s.den[d] ? 'on' : s.coins >= DEN[d].cost ? '' : 'poor'}" data-d="${d}">${denPic(d)}<span>${DEN[d].name}</span><em>${s.den[d] ? 'Yours' : I.coin + DEN[d].cost}</em></button>`).join('') + '</div>'; B.querySelectorAll('.hat').forEach(b => b.addEventListener('click', () => { if (s.den[b.dataset.d]) return; if (this.on.den(b.dataset.d)) { this.menuInfo(); this.sheet('den'); } else nope(b); })); }
    if (id === 'hats') { B.innerHTML = '<div class="grid">' + HK.map(h => `<button class="hat ${s.hat === h ? 'on' : ''} ${s.hats[h] || s.coins >= HATS[h].cost ? '' : 'poor'}" data-h="${h}">${hatPic(h)}<span>${HATS[h].name}</span><em>${s.hat === h ? 'Wearing' : s.hats[h] ? 'Wear' : I.coin + HATS[h].cost}</em></button>`).join('') + '</div>'; B.querySelectorAll('.hat').forEach(b => b.addEventListener('click', () => { if (this.on.hat(b.dataset.h)) { this.menuInfo(); this.sheet('hats'); } else nope(b); })); }
    if (id === 'coll') B.innerHTML = TYPES.map(t => `<div class="col ${s.seen[t] ? '' : 'no'} ${LOOT[t].legendary ? 'leg' : ''}">${thumb(t)}<span>${s.seen[t] ? LOOT[t].name : '???'}</span></div>`).join('');
    if (id === 'goals') { const o = openGoals(s), d = GOALS.filter(g => s.goalsDone[g.id]).length; B.innerHTML = o.map(g => { const v = g.set ? Math.min(g.set(s), g.n) : s.goals[g.id] || 0; return `<div class="goal"><div><span>${g.text}</span><div class="bar"><i style="width:${v / g.n * 100}%"></i></div></div><small>${v}/${g.n}</small><em>${I.coin}${g.coins}</em></div>`; }).join('') + `<p>${o.length ? `${d} of ${GOALS.length} goals done` : 'All goals done. You are a legend!'}</p>`; }
    if (id === 'daily') {
      const open = this.dailyOpen(), l = daily(s), done = s.day === today(); B.innerHTML = open ? `<div class="day">${mapPic(l.place.id)}<div><h3>${l.place.name}</h3><p>${{ storm: 'Stormy night', dark: 'Power cut' }[l.w] || 'Quiet night'}. A new heist every day!</p>${this.missionRows(l, [done ? 1 : 0])}<p class="note">${done ? 'Done for today. Play again for fun!' : 'First win today pays <b>DOUBLE</b>'}</p></div></div><button class="go">GO!</button>` : `<div class="day"><div><p>Win 5 mission stars first. You have ${allStars(s)}.</p></div></div>`; B.querySelector('.go')?.addEventListener('click', () => this.play('daily'));
    }
    this.fit();
  }
  settings() {
    const v = this.save.set, B = $('sbody'), L = ['Low', 'Medium', 'High'], g = this.on.gfx(), touch = document.body.classList.contains('touch'), sw = (k, t, d) => `<button class="sw ${v[k] ? 'on' : ''}" data-k="${k}" role="switch" aria-checked="${!!v[k]}"><span>${t}<small>${d}</small></span><i></i></button>`, sl = (k, ic, t) => `<label class="sl">${I[ic]}<span>${t}</span><input type="range" min="0" max="10" step="1" value="${Math.round(v[k] * 10)}" data-k="${k}" style="--v:${v[k] * 100}%"></label>`;
    B.innerHTML = `<div class="two"><div><h3>Graphics</h3><div class="seg">${[['auto', 'Auto'], [0, L[0]], [1, L[1]], [2, L[2]]].map(([q, t]) => `<button data-q="${q}" class="${String(v.q) === String(q) ? 'on' : ''}">${t}</button>`).join('')}</div><p class="note ${g.software ? 'warn' : ''}">${g.software ? 'Your browser is not using the graphics chip. Turn on "hardware acceleration" in the browser settings: the game gets much faster.' : v.q === 'auto' ? `Finds the best look for your device. Now: <b>${L[g.level]}</b>` : v.q === 0 ? 'Fastest. Best for old devices.' : v.q === 1 ? 'A good mix of looks and speed.' : 'Best looking. For newer devices.'}</p><h3>Sound</h3>${sl('music', 'note', 'Music')}${sl('sfx', 'on', 'Sounds')}</div><div>${sw('shake', 'Screen shake', 'The picture shakes when things crash')}${sw('eco', 'Save battery', 'Runs slower, phone stays cool')}${touch ? sw('left', 'Left-handed', 'GRAB button on the left side') : ''}${sw('fps', 'Show speed', 'See how smooth the game runs')}<button class="wipe">Start all over</button></div></div>`;
    B.querySelectorAll('.seg button').forEach(b => b.addEventListener('click', () => { this.on.set('q', b.dataset.q === 'auto' ? 'auto' : +b.dataset.q); this.on.sound('tap', 1); this.settings(); }));
    B.querySelectorAll('.sw').forEach(b => b.addEventListener('click', () => { const k = b.dataset.k; this.on.set(k, v[k] ? 0 : 1); b.classList.toggle('on', !!v[k]); b.setAttribute('aria-checked', !!v[k]); this.on.sound('tap', 1); if (k === 'fps') $('fps').textContent = ''; if (k === 'left' && this.S && !this.inMenu) this.place(this.S.l); }));
    B.querySelectorAll('input').forEach(e => { e.addEventListener('input', () => { e.style.setProperty('--v', e.value * 10 + '%'); this.on.set(e.dataset.k, e.value / 10); }); e.addEventListener('change', () => { if (e.dataset.k === 'sfx') this.on.sound('coin', 1); e.blur(); }); });
    const w = B.querySelector('.wipe'); let sure = 0; w.addEventListener('click', () => { if (!sure) { sure = 1; this.on.sound('no', 1); w.textContent = 'Sure? Everything will be gone! Tap again'; w.classList.add('sure'); setTimeout(() => { sure = 0; if (w.isConnected) { w.textContent = 'Start all over'; w.classList.remove('sure'); } }, 4000); } else this.on.reset(); }); this.fit();
  }
  speed(g) { $('fps').textContent = `${Math.round(g.fps)} FPS, ${['Low', 'Medium', 'High'][g.level]}`; }
  fit() { if (this.sh) fit($('sheet').firstElementChild); }
  mapSheet() {
    const s = this.save, B = $('sbody'); if (!this.sel) { const n = nextLevel(s); this.sel = { p: Math.floor(n / 5), n: n % 5 }; } const { p, n } = this.sel, id = p * 5 + n, l = level(id), open = placeOpen(s, p), have = pieces(s); $('scoins').innerHTML = star('f') + `${allStars(s)}<small>/${COUNT * 3}</small>`;
    B.innerHTML = `<div class="plc">${PLACES.map((q, i) => `<button data-p="${i}" class="${i === p ? 'on' : ''} ${placeOpen(s, i) ? '' : 'shut'}">${mapPic(q.id)}<h3>${q.name}</h3><em>${placeOpen(s, i) ? `${star('f')}${placeStars(s, i)}/15` : i && !have[i - 1] ? I.lock : `${I.lock}${star('f')}${q.need}`}</em></button>`).join('')}</div>
<div class="nts">${[0, 1, 2, 3, 4].map(i => { const k = p * 5 + i, o = levelOpen(s, k); return `<button data-n="${i}" class="${i === n ? 'on' : ''} ${o ? '' : 'shut'} ${i === 4 ? 'heist' : ''}"><b>${!o ? I.lock : i === 4 ? canPic([0, 1, 2, 3, 4].map(q => q === p)) : i + 1}</b><span>${threeStars(s.lv[k] || 0)}</span></button>`; }).join('')}<div class="mycan">${canPic(have)}</div></div>
<div class="inf"><div><h3>${open ? `Night ${n + 1}: ${l.name}` : l.place.name}</h3>${open ? this.missionRows(l, [0, 0, 0], s.lv[id] || 0) : `<p>${lockText(s, p)}</p>`}</div>${finished(s) ? `<button class="go end">${I.inf}Endless</button>` : ''}<button class="go one ${levelOpen(s, id) ? '' : 'off'}">${levelOpen(s, id) ? 'GO!' : 'Locked'}</button></div>`;
    B.querySelectorAll('.plc button').forEach(b => b.addEventListener('click', () => { const q = +b.dataset.p; let k = 0; for (let i = 0; i < 5; i++) if (levelOpen(s, q * 5 + i)) k = i; this.sel = { p: q, n: k }; this.on.sound('tap', 1); this.mapSheet(); })); B.querySelectorAll('.nts button').forEach(b => b.addEventListener('click', () => { this.sel = { p, n: +b.dataset.n }; this.on.sound('tap', 1); this.mapSheet(); }));
    B.querySelector('.one').addEventListener('click', e => { if (levelOpen(s, id)) this.play(id); else { this.on.sound('no', 1); nope(e.currentTarget); } }); B.querySelector('.end')?.addEventListener('click', () => this.play('endless'));
  }
  skillSheet() {
    const s = this.save, pts = allStars(s) - spent(s), B = $('sbody'), k = this.pick = this.pick || BRANCHES.flatMap(b => b.skills).find(q => skillState(s, q, pts) === 'can') || 'meow', S = SKILLS[k], st = skillState(s, k, pts); $('scoins').innerHTML = star('f') + `${pts}<small> points</small>`;
    const node = (id, c) => `<button data-k="${id}" style="--c:${c}" class="sk ${skillState(s, id, pts)} ${id === k ? 'on' : ''}"><b>${I[id]}</b>${s.sk[id] ? '' : `<u>${star('f')}${SKILLS[id].cost}</u>`}<span>${SKILLS[id].name}</span></button>`;
    B.innerHTML = `<div class="tree"><div>${BRANCHES.map(b => `<div class="br" style="--c:${b.color}"><h3>${b.name}</h3>${b.skills.map(q => node(q, b.color)).join('')}</div>`).join('')}</div><div class="top">${node('master', '#ffb81f')}<p>${Object.keys(s.sk).length}/${SKILLS.master.needs} skills</p></div></div>
<div class="inf"><i class="big">${I[k]}</i><div><h3>${S.name}${S.key ? ` ${key(S.key)}` : ''}</h3><p>${S.text}</p></div><button class="go learn ${st === 'can' ? '' : 'off'}">${st === 'has' ? 'Learned' : `Learn<small>${star('f')}${S.cost}</small>`}</button></div>`;
    B.querySelectorAll('.sk').forEach(b => b.addEventListener('click', () => { this.pick = b.dataset.k; this.on.sound('tap', 1); this.skillSheet(); })); B.querySelector('.learn').addEventListener('click', e => { if (st === 'has') return; if (this.on.learn(k)) { this.menuInfo(); this.skillSheet(); B.querySelector('.sk.on').classList.add('got'); } else { nope(e.currentTarget); B.querySelector('.inf p').textContent = st === 'locked' ? (k === 'master' ? `Learn ${S.needs} other skills first.` : 'Learn the skill before this one first.') : `You need ${S.cost} points. Win more mission stars!`; } });
  }
  shop() {
    const B = $('sbody'), s = this.save; B.innerHTML = '<div id="shop"></div>'; $('scoins').innerHTML = I.coin + s.coins; this.menuInfo();
    for (const [id, u] of Object.entries(UPGRADES)) { const l = s.up[id], c = u.cost[l], b = document.createElement('button'); b.className = 'card' + (c === undefined ? ' max' : s.coins >= c ? ' can' : ''); b.innerHTML = `${I[u.icon]}<div><h3>${u.name}</h3><p>${u.text}</p><div class="low"><span class="pips">${u.cost.map((_, i) => `<i class="${i < l ? 'f' : ''}"></i>`).join('')}</span><span class="cost">${c === undefined ? 'MAX' : I.coin + c}</span></div></div>`; b.addEventListener('click', () => { if (c === undefined) return; if (this.on.buy(id, c)) { this.shop(); $('shop').children[Object.keys(UPGRADES).indexOf(id)].classList.add('got'); } else nope(b); b.blur(); }); $('shop').append(b); }
    const row = document.createElement('div'); row.className = 'grow'; for (const [id, g] of Object.entries(GADGETS)) { const n = s.gad[id], mx = gadgetMax(id, s.up), full = n >= mx, b = document.createElement('button'); b.className = 'card g' + (full ? ' max' : s.coins >= g.cost ? ' can' : ''); b.innerHTML = `${I[g.icon]}<div><h3>${g.name}</h3><p>${g.text}</p></div><span class="cost">${full ? 'FULL' : I.coin + g.cost}</span><b class="cnt">${n}/${mx}</b>`; b.addEventListener('click', () => { if (full) return; if (this.on.gad(id)) this.shop(); else nope(b); }); row.append(b); } B.append(row);
  }

  /* ---------- during the night ---------- */
  set(id, k, v, f) { if (this.c[id + k] !== v) { this.c[id + k] = v; f($(id), v); } }
  text(id, v) { this.set(id, 't', v, (e, x) => { e.textContent = x; }); }
  show(id, v) { this.set(id, 's', v, (e, x) => e.classList.toggle('hide', !x)); }
  cls(id, c, v) { this.set(id, c, v, (e, x) => e.classList.toggle(c, x)); }
  introOff() { clearTimeout(this.inT); $('intro').classList.remove('on'); $('mis').classList.remove('wait'); }
  say(t, d = 2) { this.introOff(); $('say').textContent = t; $('say').classList.add('on'); clearTimeout(this.sayT); this.sayT = setTimeout(() => $('say').classList.remove('on'), d * 1000); }
  bumpNoise() { const m = $('meter'); m.classList.remove('hit'); void m.offsetWidth; m.classList.add('hit'); }
  wake(w) { this.say(w === 'dog' ? 'The dog is awake!' : cap(this.S.l.place.boss) + (this.S.l.men.includes('s') ? ' is coming!' : ' heard you!'), 1.8); }
  sleep() { this.say('Back to sleep. Phew!', 1.8); }
  gadgets(s) { for (const id of Object.keys(GADGETS)) { const b = $('g' + id); b.querySelector('b').textContent = s.gad[id]; b.classList.toggle('none', !s.gad[id]); } }
  place(l) { // the round buttons around GRAB (mirrored for left-handed players)
    const side = this.save.set.left && document.body.classList.contains('touch') ? -1 : 1;
    const st = this.st, L = [...Object.keys(GADGETS), ...ACTIVE.map(a => a[0])].filter(id => { const on = GADGETS[id] ? id === 'smoke' || l.dogs > 0 : !!st.sk[id]; $('g' + id).classList.toggle('hide', !on); return on; }), A = [[182, 6.3], [147, 6.3], [112, 6.3], [80, 7], [170, 10.2], [147, 10.4], [124, 10.6]]; L.forEach((id, i) => { const [a, r] = A[i], e = $('g' + id).style; e.setProperty('--x', Math.cos(a / 57.3) * r * side + 'rem'); e.setProperty('--y', -Math.sin(a / 57.3) * r + 'rem'); });
  }
  round(S, st) {
    this.S = S; this.st = st; const l = S.l, s = this.save; document.body.classList.remove('end'); $('dogI').style.left = S.c.dogAt + '%'; $('ownI').style.left = S.c.ownerAt + '%'; $('dogI').classList.toggle('hide', !l.dogs); $('ownI').innerHTML = manFace(l.men[0] === 's' || l.place.men.length < 2 ? l.place.men[0] : l.place.men[1]); $('dogI').innerHTML = dogFace(l.place.dogs[0]); this.gadgets(s); $('gads').classList.toggle('hide', S.first); document.body.classList.toggle('gd', !S.first);
    this.place(l);
    $('stars').innerHTML = S.stars ? `${I.flame}<b>${S.stars}</b>` : ''; $('want').classList.toggle('hide', !S.want); if (S.want) $('want').innerHTML = `${thumb(S.want)}<b>x${RULES.want}</b>`; this.c.misk = null; $('mis').classList.toggle('hide', S.first);
    const el = $('intro'), tip = tipFor(l); clearTimeout(this.inT); $('mis').classList.remove('wait'); if (S.first) el.classList.remove('on'); else { el.innerHTML = `<h2>${typeof l.id === 'number' ? `Night ${l.n + 1}: ` : ''}${l.name}</h2><div class="two"><div>${this.missionRows(l, [0, 0, 0], s.lv[l.id] || 0)}</div>${S.want ? `<div class="wn">${thumb(S.want)}<span>WANTED<small>pays x${RULES.want}</small></span></div>` : ''}</div>${tip ? `<p>${tip}</p>` : ''}`; el.classList.add('on'); $('mis').classList.add('wait'); this.inT = setTimeout(() => { el.classList.remove('on'); $('mis').classList.remove('wait'); }, 5200); }
    this.pile(0, 0, 0, null, st); clearTimeout(this.sayT); $('say').classList.remove('on');
  }
  pile(v, n, load, d, st) { this.text('val', v); $('mult').textContent = n > 1 ? `x${(1 + st.greed * (n - 1)).toFixed(1)}` : ''; $('pile').classList.toggle('hide', !n); if (d) { const p = $('pile'); p.classList.remove('pop'); void p.offsetWidth; p.classList.add('pop'); } }
  end(m) { document.body.classList.add('end'); this.say(m === 'win' ? 'Clean getaway!' : 'Busted!', 2.2); }
  frame(f) {
    const S = f.S, n = Math.round(f.noise * 2) / 2, hunt = f.owner === 'chase' || f.owner === 'shock'; this.set('fill', 'w', n, (e, v) => { e.style.transform = `scaleX(${v / 100})`; e.style.setProperty('--h', Math.round(130 - v * 1.3)); });
    this.cls('dogI', 'awake', f.dog !== 'sleep'); this.cls('ownI', 'awake', f.owner !== 'sleep' && f.owner !== 'patrol'); this.cls('ownI', 'walk', f.owner === 'patrol'); this.cls('meter', 'mad', f.owner === 'chase'); this.set('moon', 'l', Math.round(f.left * 100), (e, v) => { e.style.setProperty('--p', 1 - v / 100); }); this.cls('clock', 'late', f.left < .19); this.cls('pile', 'wob', f.stress > .68);
    // missions: three stars and the next thing to do
    const p = S.prog, m = missions(S.l), i = p.findIndex(q => q === 0), k = p.join() + S.l.id; if (!S.first) this.set('mis', 'k', k, e => { const was = this.lit || 0, lit = p.filter(q => q === 1).length; this.lit = lit; e.innerHTML = p.map(q => star(q === 1 ? 'f' : q < 0 ? 'x' : '')).join('') + `<span>${p[0] === 0 ? m[0] : i > 0 ? m[i] : 'Now get out!'}</span>`; if (lit > was && S.mode === 'play' && S.t > .5) { this.on.sound('star', .6); e.classList.remove('pop'); void e.offsetWidth; e.classList.add('pop'); } });
    // bubble above the thing you can grab, or the safe
    const b = f.near; this.show('bubble', !!b); if (b) { const w = b.l && S.want === b.l.type, q = b.safe !== undefined ? 'safe' + b.can + Math.round(b.safe * 20) : b.l.type + f.touch + w; this.set('bubble', 'c', q, e => { e.innerHTML = b.safe !== undefined ? (b.can ? `<span>${b.safe > 0 ? 'Opening…' : 'Stand still'}</span><div class="bar"><i style="width:${b.safe * 100}%"></i></div>` : `${I.lock.replaceAll('#cfc6f2', '#6a5f9c')}<span>Skill needed: Safe cracker</span>`) : `${f.touch ? '' : key('SPACE')}<span>${b.l.def.name}</span><em>${I.coin}${b.val}</em>`; e.classList.toggle('leg', !!(b.l && (b.l.def.legendary || w))); }); $('bubble').style.transform = `translate(${b.p.x | 0}px,${b.p.y | 0}px) translate(-50%,-100%)`; }
    this.cls('grab', 'ready', !!(b && b.l)); this.cls('meter', 'thun', f.thunder); this.cls('vig', 'hid', f.hid); this.cls('vig', 'slow', S.slow > 0); this.cls('gsmoke', 'use', hunt); this.cls('gtreat', 'use', f.dog === 'chase');
    for (const [id, s] of ACTIVE) if (f.st.sk[id]) { const c = Math.ceil((S.cd[id] || 0) / s.cd * 40) / 40; this.set('g' + id, 'cd', c, (e, v) => { e.style.setProperty('--c', v); e.classList.toggle('wait', v > 0); }); }
    const W = innerWidth, H = innerHeight, r = H * .13, LH = f.touch && this.save.set.left, edge = (q, x0, x1, y0, y1) => ({ x: clamp(q.x, x0, W - x1), y: clamp(q.y, y0, H - y1) });
    // markers at the edge never hide behind the round buttons
    const g = $('gads').getBoundingClientRect(), gx = (f.touch ? W - r * 4.4 : g.width ? g.left : W) - r * .6, gy = (f.touch ? H - r * 4.6 : g.height ? g.top : H) - r * .6, dodge = (c, q) => { const cx = LH ? W - c.x : c.x; if (cx > gx && c.y > gy) { if (q.y - H > (LH ? -q.x : q.x - W)) c.x = LH ? W - gx : gx; else c.y = gy; } };
    // cat eyes: everybody who is off the screen gets a marker at the edge
    this.marks.forEach((e, j) => { const q = f.foes[j], on = q && (q.p.off || q.p.x < 0 || q.p.x > W || q.p.y < r || q.p.y > H); e.classList.toggle('hide', !on); if (!on) return; const c = edge(q.p, r * .6, r * .6, r * 1.5, r * .5); if (c.y < r * 3.2 && (c.x < r * 2.6 || c.x > W - r * 2)) c.y = r * 3.2; dodge(c, q.p); const t = q.look + q.state; if (e.t !== t) { e.t = t; e.innerHTML = q.man ? manFace(q.look) : dogFace(q.look); e.className = 'mk ' + (q.state === 'sleep' ? '' : 'awake ') + (q.state === 'chase' ? 'hot' : ''); } e.style.transform = `translate(${c.x | 0}px,${c.y | 0}px) translate(-50%,-50%)`; });
    // the way home, at the edge of the screen when it is out of view
    const hm = f.home, out = hm && (hm.off || hm.x < r * .5 || hm.x > W - r * .5 || hm.y > H - r * .3 || hm.y < 0); this.show('home', !!out); if (out) { const c = edge(hm, r, r, r * 1.5, r * (this.c.hinth ? 1.6 : .75)); dodge(c, hm); const a = Math.atan2(hm.y - c.y, hm.x - c.x); $('home').style.transform = `translate(${c.x | 0}px,${c.y | 0}px) translate(-50%,-50%)`; $('home').lastElementChild.style.transform = `rotate(${a}rad) translateX(2.1rem)`; }
    // first round: show, don't tell
    let h = ''; if (S.mode === 'play') { if (S.tut === 0) h = f.touch ? '<i class="thumb"></i><span>Drag to sneak</span>' : `<div class="wasd">${key('W')}${key('A')}${key('S')}${key('D')}</div><span>or hold the mouse to sneak</span>`; else if (S.tut === 1) h = '<span>Follow the arrow. Pizza time!</span>'; else if (S.tut === 2) h = f.touch ? '<span>Tap GRAB</span>' : `${key('SPACE')}<span>to grab it</span>`; else if (S.tut === 3) { S.tutT = (S.tutT || 0) + 1 / 60; h = S.tutT < 5 ? '<span>Take it to the trash cans, or grab one more?</span>' : S.tutT < 10 ? (f.touch ? '<span>Drag further to run. Running is LOUD!</span>' : `${key('SHIFT')}<span>to run. Running is LOUD!</span>`) : ''; } }
    const sv = this.save, tip = (id, on, t, max = 200) => { if (h || !on || sv.tips[id] >= max) return; sv.tips[id] = (sv.tips[id] || 0) + 1; h = t; }, K = (id, k) => f.touch ? I[id] : key(k);
    if (S.mode === 'play' && !S.first) { tip('smoke', f.owner === 'chase' && sv.gad.smoke, `${K('smoke', 'Q')}<span>Smoke bomb! Nobody can see you</span>`); tip('treat', f.dog === 'chase' && sv.gad.treat, `${K('treat', 'F')}<span>Throw a treat to the dog</span>`); tip('thunder', f.thunder, '<span>Thunder! Nobody hears you. RUN!</span>'); tip('hide', f.owner === 'search', '<span>Stay out of the light and behind walls</span>'); for (const [id, s] of ACTIVE) tip('sk_' + id, f.st.sk[id] && S.t > 6 && !(S.cd[id] > 0), `${K(id, s.key)}<span>New: ${s.name}</span>`, 260); }
    this.set('hint', 'h', h, (e, v) => { if (v) e.innerHTML = v; e.classList.toggle('hide', !v); });
  }

  /* ---------- after the night ---------- */
  results(S, st) {
    const w = S.mode === 'win', s = this.save, l = S.l, num = typeof l.id === 'number', p = S.prog; this.open = true; this.openAt = performance.now(); $('res').classList.remove('hide'); $('res').classList.toggle('lost', !w); $('panel').classList.toggle('few', !num);
    $('title').textContent = !w ? 'Busted!' : S.l.piece && S.story && S.story !== 'start' ? 'You got the piece!' : S.record ? 'New record!' : 'You got away!'; $('rstars').innerHTML = s.stars && w ? `${I.flame}${s.stars}` : '';
    const ok = w && p[0] === 1; $('rmis').innerHTML = missions(l).map((t, i) => { const got = ok && p[i] === 1, had = num && (S.old ?? (s.lv[l.id] || 0)) >> i & 1; return `<div class="${got ? 'got' : had ? 'had' : ''}" style="--d:${.35 + i * .28}s">${star(got || had ? 'f' : '')}<span>${t}</span></div>`; }).join(''); if (ok) p.forEach((q, i) => q === 1 && setTimeout(() => this.on.sound('star', 1, 1 + i * .12), 350 + i * 280));
    $('haul').innerHTML = S.got.map((t, i) => `<div class="it ${t === S.want ? 'w' : ''}" style="animation-delay:${.15 + i * .07}s">${thumb(t)}<b>${S.vals[i]}</b></div>`).join('') || '<p>Empty paws. Even the pizza got away.</p>'; $('haul').classList.toggle('many', S.got.length > 6);
    const mul = [S.got.length > 1 && [1 + st.greed * (S.got.length - 1), 'pile'], S.stars && [1 + RULES.starPay * S.stars, 'streak'], S.night === 'dark' && [1.25, 'dark'], st.sell * st.den * st.tail > 1 && [st.sell * st.den * st.tail, 'bonus']].filter(Boolean);
    $('sum').innerHTML = w ? `<small>${mul.map(([v, t]) => `<span>x${+v.toFixed(2)} ${t}</span>`).join('')}</small><strong>${I.coin}+<span id="cnt">0</span></strong>${S.bonus ? '<small class="dbl">Daily heist: paid DOUBLE!</small>' : ''}` : (S.lost ? `<strong class="bad">${I.coin}${S.lost} lost</strong>` : '');
    if (w) { const tot = S.value + S.bonus; S.got.forEach((_, i) => setTimeout(() => this.on.sound('coin', .6, 1 + i * .06), 150 + i * 90)); const t0 = performance.now(), dur = 500 + S.got.length * 110, up = () => { const k = clamp((performance.now() - t0) / dur), e = $('cnt'); if (e) e.textContent = Math.round(tot * k); if (k < 1 && this.open) requestAnimationFrame(up); }; up(); }
    const gs = S.goals || []; $('done').innerHTML = gs.length ? `<div>${I.goal}<span>${gs.length > 1 ? `${gs.length} goals done!` : gs[0].text}</span><em>+${gs.reduce((q, g) => q + g.coins, 0)}</em></div>` : '';
    $('total').innerHTML = `Total cash ${I.coin}<b>${s.coins}</b>`; $('msg').textContent = this.message(S, w); const pts = allStars(s) - spent(s); $('tomenu').classList.toggle('new', canUpgrade(s) || Object.keys(SKILLS).some(k => skillState(s, k, pts) === 'can'));
    const nx = S.next !== null && S.next !== undefined; $('next').classList.toggle('hide', !nx); $('again').classList.toggle('big', !nx); $('again').innerHTML = nx ? I.retry : 'GO AGAIN!'; fit($('panel'));
  }
  message(S, w) { // one short line that fits what just happened
    const s = this.save, n = S.got.length, l = S.l, pick = a => a[Math.floor(Math.random() * a.length)], boss = cap(l.place.boss);
    if (!w) return S.stars > 1 ? `Your winning streak of ${S.stars} is gone. Win it back!` : n >= 5 ? 'So greedy! Leave a little earlier next time.' : n ? pick(['So close! Try hiding behind a wall.', `${boss} heard you. Running is loud!`, 'Break the light with a wall and you are gone.']) : 'Not even a snack. Try again!';
    if (typeof l.id === 'number' && S.prog[0] !== 1) return l.piece ? 'Safe, but the golden piece is still in there!' : `You need ${l.t[0]} coins in one night for the first star.`;
    if (l.piece && l.p < 4 && !placeOpen(s, l.p + 1)) return `${lockText(s, l.p + 1)} for ${PLACES[l.p + 1].name}.`;
    if (S.gain) return `+${S.gain} skill point${S.gain > 1 ? 's' : ''}! Learn something in the skill tree.`; if (canUpgrade(s) && s.rounds % 2) return 'You can buy an upgrade in the menu!'; if (S.got.some(t => LOOT[t].legendary)) return 'LEGENDARY! The whole forest talks about you.';
    if (n >= 7) return 'That pile was ridiculous. Amazing!'; if (S.dogWoke || S.spotted) return pick(['That was close. Your tail is still shaking!', 'They almost had you!']); if (n === 1) return 'Nice snack. Dare to grab more next time?'; return pick(['Quiet as a mouse. Perfect job!', 'Nobody heard a thing.', 'Smooth! Could you carry one more?']);
  }
  hideResults() { this.open = false; $('res').classList.add('hide'); }
}
