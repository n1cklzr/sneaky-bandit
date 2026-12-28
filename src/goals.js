// Goals: always three open at a time. Each one looks at how a round ended.
// r: { win, n, types, value, dogWoke, ownWoke, ran, t, wanted, legend, stars, chased }   s: the save
export const GOALS = [
  { id: 'esc2', text: 'Escape 2 times', n: 2, coins: 40, add: r => r.win },
  { id: 'pile3', text: 'Escape with 3 things at once', n: 1, coins: 60, add: r => r.win && r.n >= 3 },
  { id: 'quiet', text: 'Escape with 3 things while the dog sleeps', n: 1, coins: 80, add: r => r.win && r.n >= 3 && !r.dogWoke },
  { id: 'want', text: 'Bring home a wanted item', n: 1, coins: 80, add: r => r.win && r.wanted },
  { id: 'pile5', text: 'Escape with 5 things at once', n: 1, coins: 120, add: r => r.win && r.n >= 5 },
  { id: 'awake', text: 'Escape while the owner is awake', n: 1, coins: 120, add: r => r.win && r.ownWoke },
  { id: 'tip', text: 'Escape with 4 things without running', n: 1, coins: 150, add: r => r.win && r.n >= 4 && !r.ran },
  { id: 'star2', text: 'Reach 2 danger stars', n: 1, coins: 150, add: r => r.stars >= 2 },
  { id: 'fast', text: 'Escape with 3 things in 40 seconds', n: 1, coins: 180, add: r => r.win && r.n >= 3 && r.t < 40 },
  { id: 'coll8', text: 'Have 8 kinds of loot in your collection', n: 8, coins: 200, set: s => Object.keys(s.seen).length },
  { id: 'val500', text: 'Get 500 coins in one night', n: 1, coins: 200, add: r => r.win && r.value >= 500 },
  { id: 'leg', text: 'Steal a legendary item', n: 1, coins: 300, add: r => r.win && r.legend },
  { id: 'esc15', text: 'Escape 15 times', n: 15, coins: 250, add: r => r.win },
  { id: 'pile7', text: 'Escape with 7 things at once', n: 1, coins: 350, add: r => r.win && r.n >= 7 },
  { id: 'star5', text: 'Reach 5 danger stars', n: 1, coins: 500, add: r => r.stars >= 5 },
  { id: 'star7', text: 'Reach 7 danger stars', n: 1, coins: 800, add: r => r.stars >= 7 },
  { id: 'val1500', text: 'Get 1500 coins in one night', n: 1, coins: 500, add: r => r.win && r.value >= 1500 },
  { id: 'legq', text: 'Steal a legendary while the owner sleeps', n: 1, coins: 600, add: r => r.win && r.legend && !r.ownWoke },
  { id: 'all', text: 'Fill your whole collection', n: 19, coins: 1500, set: s => Object.keys(s.seen).length },
];
export const openGoals = s => GOALS.filter(g => !s.goalsDone[g.id]).slice(0, 3);
export function checkGoals(r, s) { // returns the goals that were just finished
  const done = []; for (const g of openGoals(s)) { const v = g.set ? g.set(s) : (s.goals[g.id] || 0) + (g.add(r) ? 1 : 0); s.goals[g.id] = Math.min(v, g.n); if (v >= g.n) { s.goalsDone[g.id] = 1; s.coins += g.coins; done.push(g); } } return done;
}
