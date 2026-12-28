// The ONLY place that talks to the outside world: saving, mute state, ads, "gameplay" signals.
// To add the CrazyGames SDK later, change this file and nothing else.
const KEY = 'raccoon-save-1';
let mem = null, busy = false;
const muteListeners = [];

export const Platform = {
  async init() { /* later: await window.CrazyGames.SDK.init() */ },
  loadingDone() { /* later: SDK.game.loadingStop() */ },
  gameplayStart() { /* later: SDK.game.gameplayStart() */ },
  gameplayStop() { /* later: SDK.game.gameplayStop() */ },
  happy() { /* later: SDK.game.happytime() */ },

  load() { try { return JSON.parse(localStorage.getItem(KEY)) || mem; } catch { return mem; } }, // later: SDK.data
  save(data) { mem = data; try { localStorage.setItem(KEY, JSON.stringify(data)); } catch { /* private mode */ } },

  onMute(fn) { muteListeners.push(fn); },
  setMute(on) { muteListeners.forEach(f => f(on)); },

  // Called between rounds. Always resolves, ad or no ad, so the game can never get stuck here.
  async breakAd() { if (busy) return; busy = true; /* later: SDK.ad.requestAd('midgame') */ busy = false; },
};
