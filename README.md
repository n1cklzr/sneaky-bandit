# Raccoon Overload (working title)
Cheeky raccoon, sleeping house, wobbly pile of loot. Plain JavaScript + three.js; all models, sounds and music are made in code.

- `npm install`, then `node build.mjs` builds the finished game into `docs/` (served by GitHub Pages).
- `node build.mjs crazy` builds the CrazyGames version (same game plus their SDK) into `crazygames/raccoon-overload.zip`. That folder also has the covers, the preview videos and the upload guide.
- `node build.mjs dev` builds a version with test hooks into `.dev/`.

The game: 5 places with 5 nights each, 3 stars per night. Stars open new places and pay for the skill tree, coins buy upgrades, hats and things for the den. The last night of every place is a heist for a piece of the Golden Trash Can.

| File | What it is |
|---|---|
| `src/config.js` | name, balance numbers, upgrades, skill tree, den items and prices |
| `src/levels.js` | places, nights, missions, difficulty curve, daily and endless nights, story texts |
| `src/maps.js` | the layout of every place |
| `src/level.js`, `src/furniture.js` | builds a place: walls, furniture, collisions, path finding |
| `src/foes.js` | dogs, guards, cameras, lasers and the cat on the vacuum |
| `src/folk.js`, `src/things.js` | models + animation of everybody, models of traps and safe |
| `src/loot.js`, `src/hats.js` | things to steal, hats |
| `src/tower.js` | the wobbly pile |
| `src/main.js` | the rules of a night, skills, the den |
| `src/goals.js` | goals and their rewards |
| `src/geo.js` | builds the models and the cartoon look (runs on the graphics chip) |
| `src/light.js`, `src/shadow.js` | lamps, moonlight, torches, camera light; shadows |
| `src/ambient.js`, `src/fx.js` | halos, dust, fireflies, moonbeams; puffs, sparkles, comic words |
| `src/gfx.js` | graphics quality: Low, Medium, High and Auto |
| `src/ui.js`, `src/icons.js`, `src/index.html` | meters, menus, map, skill tree, settings, results |
| `src/audio.js` | all sound and music |
| `src/start.js` | shows the logo, gets the saved game, starts `main.js` |
| `src/party.js` | Raccoon Rumble: 2 to 4 friends in one house |
| `src/twists.js` | the 8 twists, mystery boxes, items and awards |
| `src/bots.js` | computer raccoons for free seats |
| `src/net.js` | connects friends by party code (WebRTC, through PeerJS's free meeting point) |
| `src/platform.js` | the only place for saving, ads and the CrazyGames SDK |
| `src/*.webp` | small pictures of loot, hats, den items and places (rendered from the game itself) |
| `src/logo.js`, `brand/` | logo and icon |
