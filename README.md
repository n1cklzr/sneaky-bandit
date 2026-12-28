# Raccoon Overload (working title)
Cheeky raccoon, sleeping house, wobbly pile of loot. Plain JavaScript + three.js; all models, sounds and music are made in code.

- `npm install`, then `node build.mjs` builds the finished game into `docs/` (served by GitHub Pages; zip that folder for CrazyGames).
- `node build.mjs dev` builds a version with test hooks into `.dev/`.

| File | What it is |
|---|---|
| `src/config.js` | name, balance numbers, upgrades and prices |
| `src/platform.js` | the only place for saving, ads and the CrazyGames SDK |
| `src/audio.js` | all sound and music |
| `src/level.js` | the house: layout, furniture, collisions, path finding |
| `src/loot.js`, `src/hats.js` | things to steal, hats |
| `src/goals.js` | goals and their rewards |
| `src/logo.js`, `brand/` | logo and icon |
| `src/tower.js` | the wobbly pile |
| `src/folk.js` | raccoon, dog and owner models + animation |
| `src/light.js` | lamps, moonlight and torch |
| `src/main.js` | the rules of a round |
| `src/ui.js`, `src/index.html` | meters, hints, results + shop |
