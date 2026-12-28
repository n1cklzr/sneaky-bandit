// The numbers that decide how the game feels. Everything worth tuning lives here.
export const NAME = 'Raccoon Overload'; // working title, change here
export const RULES = {
  sneak: 2.25, run: 5, dogAt: 38, ownerAt: 76, sunrise: 165, warnAt: 30,
  greed: .1, // every extra item in the pile makes the whole pile worth 10% more
  owner: { walk: 2.1, hurry: 2.9, chase: 4.25, view: 6.6, half: .5 },
  dog: { walk: 2.6, chase: 4.4, view: 6 },
};
export const UPGRADES = {
  pack: { name: 'Backpack', text: 'Carry more, wobble less', icon: 'pack', cost: [60, 150, 320, 600, 1000] },
  paws: { name: 'Soft paws', text: 'Make less noise', icon: 'paw', cost: [50, 130, 280, 520, 900] },
  legs: { name: 'Fast legs', text: 'Sneak and run faster', icon: 'legs', cost: [50, 130, 280, 520, 900] },
};
export const stats = l => ({ cap: 10 + l.pack * 5, quiet: 1 - l.paws * .12, speed: 1 + l.legs * .07 });
