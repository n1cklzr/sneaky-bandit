// The numbers that decide how the game feels. Everything worth tuning lives here (nights and missions: levels.js).
export const NAME = 'Raccoon Overload';
export const RULES = {
  sneak: 2.25, run: 5, sunrise: 150, warnAt: 30,
  greed: .1,   // every extra item in the pile makes the whole pile worth 10% more
  want: 3,     // tonight's wanted item is worth this many times more
  owner: { walk: 2.25, hurry: 3.1, chase: 4.35, view: 6.6, half: .5, patrol: 1.55 },
  dog: { walk: 2.7, chase: 4.45, view: 6.3 },
  cam: { view: 5.8, half: .36, noise: 26 }, laser: { on: 2.4, off: 2, noise: 34 },
  maxStars: 7, starPay: .05, // winning streak: one more for every escape in a row, gone when you get caught
  smokeTime: 3.4, treatTime: 11,
};
export const UPGRADES = {
  pack: { name: 'Backpack', text: 'Carry more weight', icon: 'pack', cost: [60, 180, 480, 1100, 2200] },
  paws: { name: 'Soft paws', text: 'Make less noise', icon: 'paw', cost: [50, 150, 420, 950, 2000] },
  legs: { name: 'Fast legs', text: 'Always move faster', icon: 'legs', cost: [50, 150, 420, 950, 2000] },
  glue: { name: 'Sticky pads', text: 'Pile falls less easily', icon: 'glue', cost: [80, 220, 600, 1300, 2600] },
  arms: { name: 'Long arms', text: 'Grab further, quieter', icon: 'arms', cost: [60, 170, 460, 1000, 2100] },
  shadow: { name: 'Shadow fur', text: 'Harder to spot', icon: 'shadow', cost: [80, 220, 600, 1300, 2600] },
  dog: { name: 'Dog whisperer', text: 'Dogs sleep deeper', icon: 'dog', cost: [70, 200, 520, 1200, 2400] },
  wind: { name: 'Panic power', text: 'Run faster when chased', icon: 'wind', cost: [80, 220, 600, 1300, 2600] },
  owl: { name: 'Night owl', text: 'Sunrise comes later', icon: 'owl', cost: [40, 120, 320, 750, 1500] },
  charm: { name: 'Smooth seller', text: 'Loot sells for 5% more', icon: 'charm', cost: [200, 600, 1500, 3200, 6000] },
  belt: { name: 'Gadget belt', text: 'Carry 1 more of each', icon: 'belt', cost: [200, 700, 1800] },
  slip: { name: 'Slippery fur', text: 'Slip free once a night', icon: 'slip', cost: [900, 2500, 6000] }, // level 1 drops the pile, 2 drops half, 3 drops one thing
};
export const GADGETS = {
  smoke: { name: 'Smoke bomb', text: 'Nobody can see you', icon: 'smoke', cost: 80, max: 3, key: 'Q' },
  treat: { name: 'Dog treat', text: 'Keeps a dog busy', icon: 'treat', cost: 50, max: 3, key: 'F' },
};
// Skill tree. One star = one skill point. Every skill needs the one before it. key + cd = a button you press during the night (cd = seconds to recharge).
export const BRANCHES = [
  { id: 'shadow', name: 'Shadow', color: '#8f7bff', skills: ['meow', 'eyes', 'box', 'light', 'vanish'] },
  { id: 'speed', name: 'Speed', color: '#ff8a4c', skills: ['dash', 'bounce', 'balance', 'limbo', 'slow'] },
  { id: 'tricks', name: 'Tricks', color: '#2fbf7a', skills: ['throw', 'nose', 'safe', 'fuse', 'greed'] },
];
export const SKILLS = {
  meow: { name: 'Meow', text: 'Pretend to be a cat. The noise meter drops and guards calm down.', cost: 1, key: 'R', cd: 22 },
  eyes: { name: 'Cat eyes', text: 'See where every guard and dog is, even far away.', cost: 2 },
  box: { name: 'Cardboard box', text: 'Hide in a box. Sit still and nobody will notice you.', cost: 4, key: 'C', cd: 16 },
  light: { name: 'Light feet', text: 'Creaky boards stay silent and heavy piles make no noise.', cost: 5 },
  vanish: { name: 'Vanish', text: 'The first time you get spotted, you go up in smoke.', cost: 6 },
  dash: { name: 'Dash', text: 'A quick, quiet jump forward. Your pile comes along.', cost: 1, key: 'E', cd: 5 },
  bounce: { name: 'Soft bumps', text: 'Bumping into things makes much less noise.', cost: 2 },
  balance: { name: 'Balance master', text: 'The first time your pile falls each night, it does not.', cost: 4 },
  limbo: { name: 'Laser limbo', text: 'Dash right through lasers.', cost: 5 },
  slow: { name: 'Slow motion', text: 'Everybody else moves in slow motion for 4 seconds.', cost: 6, key: 'X', cd: 40 },
  throw: { name: 'Throw', text: 'Throw the top thing of your pile. Everyone runs to look at it.', cost: 1, key: 'V', cd: 3 },
  nose: { name: 'Lucky nose', text: 'An arrow points to the wanted item and the legendary one.', cost: 2 },
  safe: { name: 'Safe cracker', text: 'Every place hides a safe. Stand still next to it to open it.', cost: 4 },
  fuse: { name: 'Fuse box', text: 'Cameras and lasers stay off for the first 45 seconds.', cost: 5 },
  greed: { name: 'Master of greed', text: 'Every extra thing makes the pile worth 16% more, not 10%.', cost: 6 },
  master: { name: 'Golden tail', text: 'The legend of the forest: a golden tail and 25% more coins.', cost: 10, needs: 9 },
};
// Things for the den. Each one makes all loot worth 3% more. at = [x, z, turn, size]
export const DEN = {
  campfire: { name: 'Campfire', cost: 150, at: [6.5, 3, 0, .9] }, logseat: { name: 'Log bench', cost: 300, at: [8.2, 3.9, -.9, 1] }, veggies: { name: 'Veggie patch', cost: 600, at: [-.5, 4.4, .25, 1] }, bigtv: { name: 'Big screen', cost: 1000, at: [-.3, 1.5, .5, .95] },
  hottub: { name: 'Hot tub', cost: 1600, at: [8.1, .1, 0, .95] }, slide: { name: 'Slide', cost: 2500, at: [10.6, 1.8, -.5, 1] }, piano: { name: 'Grand piano', cost: 4000, at: [9.8, 5.4, -.6, .9] }, goldpile: { name: 'Pile of gold', cost: 6000, at: [1.5, 2.3, 0, .65] }, statue: { name: 'Statue of you', cost: 9000, at: [6.1, .3, -.15, 1] }, rocket: { name: 'Moon rocket', cost: 14000, at: [-2.4, -.6, .2, 1] },
};
export const NOUP = Object.fromEntries(Object.keys(UPGRADES).map(k => [k, 0]));
export const stats = ({ up: l, sk = {}, den = {} }) => ({
  cap: 10 + l.pack * 5, quiet: 1 - l.paws * .09, speed: 1 + l.legs * .06, grip: 1 + l.glue * .09, reach: l.arms * .2, hands: 1 - l.arms * .12,
  unseen: 1 - l.shadow * .11, dogAt: l.dog * 2.2, wind: 1 + l.wind * .045, sunrise: RULES.sunrise + l.owl * 12, sell: 1 + l.charm * .05, slip: l.slip, greed: sk.greed ? .16 : RULES.greed, den: 1 + Object.keys(den).length * .03, tail: sk.master ? 1.25 : 1, sk,
});
export const gadgetMax = (id, up) => GADGETS[id].max + up.belt;
export const canUpgrade = s => Object.entries(UPGRADES).some(([k, u]) => u.cost[s.up[k]] <= s.coins);
// skill points: every star gives one
export const spent = s => Object.keys(s.sk).reduce((a, k) => a + SKILLS[k].cost, -(s.extra || 0)); // extra = skill stars from the secret menu
export const needs = id => { const b = BRANCHES.find(q => q.skills.includes(id)); return b ? b.skills[b.skills.indexOf(id) - 1] || null : null; };
export const skillState = (s, id, points) => s.sk[id] ? 'has' : (id === 'master' ? Object.keys(s.sk).length < SKILLS.master.needs : needs(id) && !s.sk[needs(id)]) ? 'locked' : points >= SKILLS[id].cost ? 'can' : 'poor';
