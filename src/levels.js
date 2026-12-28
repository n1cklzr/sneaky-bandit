// The five places, their 25 nights, the missions (stars) and the story.
import { LOOT } from './loot.js';
import { clamp } from './geo.js';

export const PLACES = [
  { id: 'cottage', name: 'Cozy Cottage', boss: 'Grandpa', pay: 1, need: 0, piece: 'Golden Lid', dogs: ['beagle'], men: ['grandpa'], legends: ['toilet', 'disco'], loot: ['duck', 'pizza', 'teddy', 'toaster', 'fish', 'guitar', 'vase', 'trophy', 'painting', 'tv', 'cake', 'cactus', 'skate', 'piggy', 'console'] },
  { id: 'mart', name: 'Snack Mart', boss: 'the guard', pay: 1.5, need: 7, piece: 'Golden Handles', dogs: ['beagle'], men: ['guard'], legends: ['gumball', 'disco'], loot: ['melon', 'cheese', 'cereal', 'icecream', 'donut', 'pizza', 'cake', 'cactus', 'toaster', 'fish', 'tv', 'console', 'piggy', 'duck'] },
  { id: 'villa', name: 'Villa Flamingo', boss: 'Lady Flamingo', pay: 2.2, need: 16, piece: 'Golden Top', dogs: ['poodle', 'poodle2'], men: ['lady'], legends: ['flamingo', 'toilet'], loot: ['handbag', 'perfume', 'speaker', 'painting', 'vase', 'guitar', 'tv', 'console', 'trophy', 'cactus', 'cake', 'teddy', 'skate', 'duck'] },
  { id: 'museum', name: 'Museum of Wow', boss: 'the guard', pay: 3, need: 26, piece: 'Golden Bottom', dogs: [], men: ['keeper', 'keeper'], legends: ['dino', 'crown'], loot: ['helmet', 'mummy', 'mask', 'gem', 'painting', 'vase', 'trophy', 'guitar', 'teapot', 'fish', 'harp', 'helmet', 'mummy', 'teddy'] },
  { id: 'palace', name: 'Castle Fancypants', boss: 'the Count', pay: 4, need: 38, piece: 'Golden Paw', dogs: ['royal', 'royal'], men: ['count', 'royal'], legends: ['throne', 'crown'], loot: ['teapot', 'egg', 'harp', 'mask', 'gem', 'helmet', 'painting', 'vase', 'handbag', 'perfume', 'cake', 'cheese', 'piggy', 'trophy'] },
];
// ch = what the third star asks for. dogs: how many. men: s = sleeping, p = walking around with a torch.
const N = (name, t, ch, o = {}) => ({ name, t, ch, dogs: 1, men: 's', cams: 0, lasers: 0, ...o });
const NIGHTS = [
  N('Pizza night', [15, 120], ['dog']), N('Most wanted', [120, 400], ['want']), N('Loud thunder', [180, 450], ['n', 4], { w: 'storm' }), N('Power cut', [220, 500], ['time', 70], { w: 'dark' }), N('Steal the lid', [0, 450], ['owner'], { piece: 1 }),
  N('Midnight snacks', [250, 700], ['n', 5]), N('The night cleaner', [330, 800], ['nodrop'], { vac: 1 }), N('Say cheese', [400, 850], ['unseen'], { cams: 2 }), N('Too much coffee', [350, 800], ['want'], { men: 'p', dogs: 0, vac: 1 }), N('Steal the handles', [0, 900], ['time', 110], { piece: 1, men: 'p', cams: 3, dogs: 0 }),
  N('Beauty sleep', [600, 1500], ['owner'], { vac: 1 }), N('Double fluff', [700, 1600], ['dog'], { dogs: 2 }), N('Red hot lasers', [800, 1800], ['walk'], { lasers: 2 }), N('Stormy glamour', [900, 2000], ['n', 7], { w: 'storm', dogs: 2, cams: 2 }), N('Steal the top', [0, 1700], ['unseen'], { piece: 1, cams: 2, lasers: 3, dogs: 1 }),
  N('After closing time', [900, 2400], ['want'], { men: 'p', dogs: 0, cams: 2 }), N('Laser dance', [1100, 2600], ['nodrop'], { men: 'p', dogs: 0, lasers: 4 }), N('Lights out', [1200, 2800], ['time', 100], { w: 'dark', men: 'pp', dogs: 0 }), N('Double trouble', [1500, 3200], ['legend'], { men: 'pp', dogs: 0, cams: 3, vac: 1 }), N('Steal the bottom', [0, 3200], ['n', 6], { piece: 1, men: 'p', dogs: 0, cams: 2, lasers: 2, easy: .3 }),
  N('Uninvited guest', [2000, 4500], ['unseen'], { men: 'sp', dogs: 0 }), N('Royal thunder', [2400, 5500], ['n', 8], { w: 'storm', men: 'sp', dogs: 1, cams: 2 }), N('Candles out', [2800, 6000], ['walk'], { w: 'dark', men: 'sp', dogs: 2 }), N('Fit for a king', [3200, 7000], ['legend'], { men: 'sp', dogs: 1, cams: 3, lasers: 2 }), N('The last piece', [0, 6500], ['n', 5], { piece: 1, men: 'sp', dogs: 1, cams: 4, lasers: 4, vac: 1 }),
];
export const COUNT = NIGHTS.length;
const make = (id, p, base, h, o = {}) => ({ id, p, place: PLACES[p], h, pay: PLACES[p].pay, ...base, ...o });
export const level = i => make(i, Math.floor(i / 5), NIGHTS[i], i / (COUNT - 1), { n: i % 5 });

// a small random generator that gives everybody the same daily heist
const seeded = s => () => { s = (s * 16807 + 11) % 2147483647; return s / 2147483647; };
export const today = () => { const d = new Date(); return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`; };
function special(id, r, p, h, name) {
  const w = r() < .3 ? 'storm' : r() < .4 ? 'dark' : '', q = NIGHTS[p * 5 + 1 + Math.floor(r() * 3)], t = q.t[1] * (id === 'daily' ? .7 : .8 + h * .5), men = p > 2 ? NIGHTS[p * 5 + 3].men : r() < .5 ? 's' : 'p';
  return make(id, p, N(name, [Math.round(t / 10) * 10], ['want'], { w, men, dogs: PLACES[p].dogs.length ? 1 + (PLACES[p].dogs.length > 1 && r() < .4) : 0, cams: w !== 'dark' && p ? Math.floor(r() * 3) : 0, lasers: w !== 'dark' && p > 1 ? Math.floor(r() * 4) : 0, vac: r() < .5 ? 1 : 0 }), h, { n: 0 });
}
export function daily(save) { let s = 7; for (const c of today()) s = (s * 31 + c.charCodeAt(0)) % 2147483647; const r = seeded(s); r(); r(); const open = PLACES.filter((_, p) => placeOpen(save, p)).length; const p = Math.floor(r() * open); return special('daily', r, p, clamp((p * 5 + 3) / 24), 'Daily heist'); }
// a round with friends: p = which place, w = the weather
export const rumble = (p, w = '') => make('rumble', p, N('Raccoon Rumble', [0], ['want'], { w, pay: 1, men: ['s', 'p', 's', 'p', 's'][p], dogs: [1, 0, 1, 0, 1][p], cams: w === 'dark' ? 0 : [0, 1, 1, 1, 1][p], lasers: w === 'dark' ? 0 : [0, 0, 1, 1, 1][p], vac: [0, 1, 0, 1, 0][p] }), .3, { n: 0 });
export const endless = save => special('endless', Math.random, Math.floor(Math.random() * 5), clamp(.5 + save.stars * .08), `Endless night ${save.stars + 1}`);

/* ---------- missions ---------- */
export const missions = l => {
  const P = l.place, [k, v] = l.ch, out = [l.piece ? `Steal the ${P.piece}` : `Get ${l.t[0]} coins`]; if (typeof l.id !== 'number') return out;
  return [...out, `Get ${l.t[1]} coins`, { dog: 'Let the dogs sleep', owner: `Let ${P.boss} sleep`, want: 'Bring the wanted item', walk: 'Never run', time: `Escape in ${v} seconds`, n: `Bring ${v} things at once`, unseen: 'Never get spotted', legend: 'Bring the legendary', nodrop: 'Never drop anything' }[k]].map(t => k === 'dog' && P.dogs.length < 2 ? t.replace('dogs', 'dog') : t);
};
// how the three missions look right now: 1 = good, 0 = not yet, -1 = failed.  r: { n, value, dogWoke, ownWoke, ran, t, wanted, legend, piece, spotted, dropped }
export function progress(l, r) {
  const [k, v] = l.ch, has = r.n > 0, keep = bad => bad ? -1 : has ? 1 : 0;
  return [(l.piece ? r.piece : r.value >= l.t[0]) ? 1 : 0, r.value >= l.t[1] ? 1 : 0, { dog: () => keep(r.dogWoke), owner: () => keep(r.ownWoke), want: () => +!!r.wanted, walk: () => keep(r.ran), time: () => keep(r.t > v), n: () => +(r.n >= v), unseen: () => keep(r.spotted), legend: () => +!!r.legend, nodrop: () => keep(r.dropped) }[k]()].slice(0, typeof l.id === 'number' ? 3 : 1);
}
const bits = b => (b & 1) + (b >> 1 & 1) + (b >> 2 & 1);
export const starsOf = (s, i) => bits(s.lv[i] || 0);
export const allStars = s => Object.values(s.lv).reduce((a, b) => a + bits(b), 0);
export const placeStars = (s, p) => [0, 1, 2, 3, 4].reduce((a, n) => a + starsOf(s, p * 5 + n), 0);
export const pieces = s => PLACES.map((_, p) => !!((s.lv[p * 5 + 4] || 0) & 1));
export const placeOpen = (s, p) => p === 0 || !!(pieces(s)[p - 1] && allStars(s) >= PLACES[p].need);
export const levelOpen = (s, i) => placeOpen(s, Math.floor(i / 5)) && (i % 5 === 0 || !!((s.lv[i - 1] || 0) & 1));
export const finished = s => pieces(s).every(Boolean);
export function nextLevel(s, from = -1) { // the night right after this one if it is open, otherwise the first one that still has no star, otherwise one with stars to win
  if (from >= 0 && from + 1 < COUNT && levelOpen(s, from + 1) && !starsOf(s, from + 1)) return from + 1; for (let i = 0; i < COUNT; i++) if (levelOpen(s, i) && !starsOf(s, i)) return i;
  for (let i = 0; i < COUNT; i++) if (levelOpen(s, i) && starsOf(s, i) < 3) return i; return COUNT - 1;
}
// why the next place is still closed
export const lockText = (s, p) => !pieces(s)[p - 1] ? `Steal the ${PLACES[p - 1].piece} first` : `Needs ${PLACES[p].need} stars. You have ${allStars(s)}`;

// the numbers that make a night harder. h = 0 (first night) .. 1 (last night), streak = wins in a row
export function tune(l, st, streak, K) {
  const h = Math.max(0, l.h - (l.easy || 0)), k = streak / K.maxStars;
  return { dogAt: 36 - 13 * h - 4 * k + st.dogAt, ownerAt: 72 - 18 * h - 5 * k, chase: K.owner.chase + .75 * h + .25 * k, dogChase: K.dog.chase + .45 * h, view: K.owner.view + 1.3 * h + .5 * k, walk: .5 * h + .2 * k, spot: (1 + .7 * h + .3 * k) * st.unseen, ears: 1 + 1.7 * h + .2 * k, sunrise: st.sunrise + 12 * Math.min(l.p, 3) - 18 * h };
}

// one line of advice when something new shows up
export const tipFor = l => ({ 2: 'Thunder hides your noise!', 3: 'It is dark, but loot pays 25% more!', 4: 'Follow the arrow to the golden piece', 6: 'Do not bump into the cat on the vacuum!', 7: 'Stay out of the blue camera light', 8: 'The guard walks around. Avoid his light!', 11: 'Two dogs tonight. Tiptoe!', 12: 'Wait until the lasers blink off', 17: 'Two guards, no light, 25% more coins', 21: 'Thunder hides your noise!', 24: 'Grabbing it wakes the whole castle!' })[l.id] || { storm: 'Thunder hides your noise!', dark: 'Dark house, 25% more coins!' }[l.w] || (l.piece ? 'Follow the arrow to the golden piece' : '');

/* ---------- story ---------- */
export const STORY = {
  start: { pic: 'count', title: 'Stolen!', text: ['Count Fancypants stole the Golden Trash Can, the treasure of all raccoons!', 'He hid its 5 pieces in 5 rich places. Only you can bring them home.'], btn: "Let's go!" },
  p0: { title: 'The Golden Lid!', text: ['One piece is back in your den. A baby raccoon moved in to guard it!', 'The next one is at the Snack Mart, somewhere behind the freezers.'] },
  p1: { title: 'The Golden Handles!', text: ['The whole forest is cheering for you.', 'Lady Flamingo keeps the next piece in her bedroom. Mind the poodles!'] },
  p2: { title: 'The Golden Top!', text: ['It already looks like a real trash can. Almost.', 'The Museum of Wow locked the next piece away behind lasers.'] },
  p3: { title: 'The Golden Bottom!', text: ['Only one piece is missing, and the Count knows you are coming.', 'He keeps the Golden Paw right in front of his throne.'] },
  p4: { title: 'The can is whole!', text: ['You did it! The Golden Trash Can shines over the den again.', 'Raccoons sing about you all night. Now try the ENDLESS nights!'], btn: 'Hooray!' },
};
export const lootFor = l => [...new Set(l.place.loot)].filter(t => LOOT[t]);
