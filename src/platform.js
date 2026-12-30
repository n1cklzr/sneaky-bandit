// The ONLY place that talks to the outside world: saving, mute, ads, "the player is playing" signals.
// On CrazyGames all of it goes through their SDK (v3, loaded by the page in the CrazyGames build). Everywhere else the game simply works without it.
// a new number = everybody starts over (the old save stays on the device, untouched); only settings and the name come along
const KEY = 'raccoon-save-3', OLD = ['raccoon-save-2', 'raccoon-save-1'], keep = get => { const o = JSON.parse(OLD.map(get).find(Boolean) || null); return o && { ...(o.set && { set: o.set }), ...(o.nick && { nick: o.nick }), ...(o.mute && { mute: o.mute }) }; }, wait = ms => new Promise(r => setTimeout(r, ms));
let sdk = null, mem = null, cloud = false, ad = null, adOn = false, siteMute = false, loading = true, want = false, playing = false;
const muteListeners = [], tell = () => muteListeners.forEach(f => f(Platform.muted));
const call = f => { if (!sdk) return; try { const r = f(sdk); if (r && r.catch) r.catch(() => {}); return r; } catch { /* the game never stops because of the website around it */ } };

export const Platform = {
  touch: null, // true = phone or tablet, false = computer, null = the website does not say
  get noChat() { return !!call(s => s.game.settings.disableChat); }, // the website can switch chats off
  get muted() { return siteMute || adOn; }, // stronger than the player's own sound button

  async init() {
    const S = window.CrazyGames && window.CrazyGames.SDK; if (!S) return;
    try { if (await Promise.race([S.init().then(() => 1), wait(7000)]) !== 1 || S.environment === 'disabled') return; } catch { return; }
    sdk = S; call(s => s.game.loadingStart());
    try { mem = JSON.parse(S.data.getItem(KEY)) || keep(k => S.data.getItem(k)); cloud = true; } catch { /* progress saving is not switched on in the developer portal: save in the browser */ }
    const type = call(s => s.user.systemInfo.device.type); if (type) this.touch = type !== 'desktop';
    const heed = g => { siteMute = !!(g && g.muteAudio); tell(); }; call(s => { s.game.addSettingsChangeListener(heed); heed(s.game.settings); });
  },
  loadingDone() { loading = false; call(s => s.game.loadingStop()); this.signal(); },
  gameplayStart() { want = true; this.signal(); },
  gameplayStop() { want = false; this.signal(); },
  signal() { if (loading || want === playing) return; playing = want; call(s => playing ? s.game.gameplayStart() : s.game.gameplayStop()); },
  happy() { call(s => s.game.happytime()); }, // confetti on the website: only for really special moments
  progress(percent) { call(s => s.game.reportGameCompletedPercentage(percent)); },
  context(o) { call(s => o ? s.game.setGameContext(o) : s.game.clearGameContext()); }, // is sent along when a player reports a problem

  // playing with friends: the website shows an invite button, and people can come straight into a party
  room(code, open) { call(s => code ? s.game.updateRoom({ roomId: code, isJoinable: !!open, inviteParams: { party: code } }) : s.game.leftRoom()); },
  invited() { const p = sdk ? call(s => s.game.inviteParams) : null; return (p && p.party) || (sdk ? null : new URLSearchParams(location.search).get('party')); },
  instant() { return !!call(s => s.game.isInstantMultiplayer); },
  onInvite(fn) { call(s => s.game.addJoinRoomListener(p => { if (p && p.party) fn(p.party); })); },
  link(code) { return (sdk && call(s => s.game.inviteLink({ party: code }))) || location.origin + location.pathname + '?party=' + code; },
  async name() { if (!sdk) return ''; try { const u = await Promise.race([sdk.user.getUser(), wait(2500)]); return (u && u.username) || ''; } catch { return ''; } },

  load() { if (cloud) return mem; try { return JSON.parse(localStorage.getItem(KEY)) || mem || keep(k => localStorage.getItem(k)); } catch { return mem; } },
  save(data) { mem = data; const t = JSON.stringify(data); if (cloud) try { sdk.data.setItem(KEY, t); return; } catch { /* below */ } try { localStorage.setItem(KEY, t); } catch { /* private mode */ } },

  onOther(fn) { addEventListener('storage', e => { if (cloud || e.key !== KEY || !e.newValue) return; try { fn(JSON.parse(e.newValue)); } catch { /* not ours */ } }); }, // another tab saved something

  onMute(fn) { muteListeners.push(fn); fn(this.muted); },

  // Called between nights. Always resolves, ad or no ad, so the game can never get stuck here.
  breakAd() {
    if (!sdk) return Promise.resolve();
    return ad = ad || new Promise(done => {
      let begun = false; const end = () => { if (adOn) { adOn = false; tell(); } ad = null; done(); };
      setTimeout(() => { if (!begun) end(); }, 12000);
      try { sdk.ad.requestAd('midgame', { adStarted: () => { begun = true; adOn = true; tell(); }, adFinished: end, adError: end }); } catch { end(); }
    });
  },
};
