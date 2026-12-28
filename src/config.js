// The numbers that decide how the game feels. Everything worth tuning lives here.
export const NAME = 'Raccoon Overload';
export const RULES = {
  sneak: 2.25, run: 5, dogAt: 35, ownerAt: 71, sunrise: 150, warnAt: 30,
  greed: .1,   // every extra item in the pile makes the whole pile worth 10% more
  want: 3,     // tonight's wanted item is worth this many times more
  owner: { walk: 2.25, hurry: 3.1, chase: 4.35, view: 6.8, half: .5 },
  dog: { walk: 2.7, chase: 4.45, view: 6.3 },
  // danger stars: one more for every escape in a row, gone when you get caught
  maxStars: 7, starPay: .1, star: { dogAt: -2.4, ownerAt: -4, chase: .13, view: .34, walk: .1, spot: .15, ears: .13 },
  smokeTime: 3.4, treatTime: 11,
};
export const UPGRADES = {
  pack: { name: 'Backpack', text: 'Carry more weight', icon: 'pack', cost: [60, 150, 320, 600, 1000] },
  paws: { name: 'Soft paws', text: 'Make less noise', icon: 'paw', cost: [50, 130, 280, 520, 900] },
  legs: { name: 'Fast legs', text: 'Always move faster', icon: 'legs', cost: [50, 130, 280, 520, 900] },
  glue: { name: 'Sticky pads', text: 'Pile falls less easily', icon: 'glue', cost: [80, 180, 360, 650, 1100] },
  arms: { name: 'Long arms', text: 'Grab further, quieter', icon: 'arms', cost: [60, 140, 300, 550, 900] },
  shadow: { name: 'Shadow fur', text: 'Harder to spot', icon: 'shadow', cost: [80, 180, 360, 650, 1100] },
  dog: { name: 'Dog whisperer', text: 'Dog sleeps deeper', icon: 'dog', cost: [70, 160, 340, 600, 1000] },
  wind: { name: 'Panic power', text: 'Run faster when chased', icon: 'wind', cost: [80, 180, 360, 650, 1100] },
  owl: { name: 'Night owl', text: 'Sunrise comes later', icon: 'owl', cost: [40, 100, 220, 400, 700] },
  charm: { name: 'Smooth seller', text: 'Loot sells for 5% more', icon: 'charm', cost: [150, 350, 700, 1300, 2200] },
  belt: { name: 'Gadget belt', text: 'Carry 1 more of each', icon: 'belt', cost: [150, 350, 700] },
  slip: { name: 'Slippery fur', text: 'Slip free once a night', icon: 'slip', cost: [600, 1300, 2400] }, // level 1 drops the pile, 2 drops half, 3 drops one thing
};
export const GADGETS = {
  smoke: { name: 'Smoke bomb', text: 'Nobody can see you', icon: 'smoke', cost: 60, max: 3, key: 'Q' },
  treat: { name: 'Dog treat', text: 'Keeps the dog busy', icon: 'treat', cost: 40, max: 3, key: 'F' },
};
export const NOUP = Object.fromEntries(Object.keys(UPGRADES).map(k => [k, 0]));
export const stats = l => ({
  cap: 10 + l.pack * 5, quiet: 1 - l.paws * .1, speed: 1 + l.legs * .07, grip: 1 + l.glue * .09, reach: l.arms * .2, hands: 1 - l.arms * .12,
  unseen: 1 - l.shadow * .12, dogAt: l.dog * 2.4, wind: 1 + l.wind * .045, sunrise: RULES.sunrise + l.owl * 12, sell: 1 + l.charm * .05, slip: l.slip,
});
export const gadgetMax = (id, up) => GADGETS[id].max + up.belt;
export const canUpgrade = s => Object.entries(UPGRADES).some(([k, u]) => u.cost[s.up[k]] <= s.coins);
