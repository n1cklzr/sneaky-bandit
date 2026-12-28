// The numbers that decide how the game feels. Everything worth tuning lives here.
export const NAME = 'Raccoon Overload';
export const RULES = {
  sneak: 2.25, run: 5, dogAt: 35, ownerAt: 71, sunrise: 150, warnAt: 30,
  greed: .1,   // every extra item in the pile makes the whole pile worth 10% more
  want: 3,     // tonight's wanted item is worth this many times more
  owner: { walk: 2.25, hurry: 3.1, chase: 4.35, view: 6.8, half: .5 },
  dog: { walk: 2.7, chase: 4.45, view: 6.3 },
  // danger stars: one more for every escape in a row, gone when you get caught
  maxStars: 5, starPay: .1, star: { dogAt: -2.4, ownerAt: -4, chase: .13, view: .34, walk: .1, spot: .15, ears: .13 },
  smokeTime: 3.4, treatTime: 11,
};
export const UPGRADES = {
  pack: { name: 'Backpack', text: 'Carry more, wobble less', icon: 'pack', cost: [60, 150, 320, 600, 1000] },
  paws: { name: 'Soft paws', text: 'Make less noise', icon: 'paw', cost: [50, 130, 280, 520, 900] },
  legs: { name: 'Fast legs', text: 'Sneak and run faster', icon: 'legs', cost: [50, 130, 280, 520, 900] },
};
export const GADGETS = {
  smoke: { name: 'Smoke bomb', text: 'Nobody can see you', icon: 'smoke', cost: 60, max: 3, key: 'Q' },
  treat: { name: 'Dog treat', text: 'Keeps the dog busy', icon: 'treat', cost: 40, max: 3, key: 'F' },
};
export const stats = l => ({ cap: 10 + l.pack * 5, quiet: 1 - l.paws * .1, speed: 1 + l.legs * .07 });
