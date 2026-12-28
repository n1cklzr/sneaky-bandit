// Connects friends directly to each other (WebRTC). PeerJS's free meeting point only helps them find each other by code.
// One player hosts the party; everybody else talks to the host. Knows nothing about the game itself.
const ID = 'raccoon-overload-', ABC = 'BCDFGHJKLMNPQRSTVWXZ', QUIET = 12000; // no vowels: codes never spell words
export const SEATS = 4, cleanCode = t => String(t ?? '').toUpperCase().replace(/[^A-Z]/g, '').slice(0, 4);
const newCode = () => Array.from({ length: 4 }, () => ABC[Math.floor(Math.random() * ABC.length)]).join('');

export class Net {
  constructor(on) { this.on = on; this.links = new Map(); this.host = false; this.code = ''; this.over = false; this.beat = setInterval(() => this.pulse(), 2000); } // on: { open(code), join(id), msg(id, data), left(id), fail(why) }
  async open(code) { // without a code: start a new party
    let Peer; try { ({ Peer } = await import('peerjs')); } catch { return this.fail('offline'); } if (this.over) return; this.host = !code; this.code = code || newCode();
    const opt = (__DEV__ && window.__peer) || {}, peer = this.peer = this.host ? new Peer(ID + this.code, opt) : new Peer(opt); this.late = setTimeout(() => this.fail(this.host ? 'offline' : 'blocked'), 20000);
    peer.on('open', () => { if (this.over || this.ready) return; if (this.host) { clearTimeout(this.late); this.ready = true; this.on.open(this.code); } else this.link(peer.connect(ID + this.code, { reliable: true, serialization: 'json' })); });
    peer.on('connection', c => { if (this.host) this.link(c); else c.close(); });
    peer.on('disconnected', () => { if (!this.over && this.ready && this.host) setTimeout(() => { if (!this.over && peer.disconnected && !peer.destroyed) peer.reconnect(); }, 2500); }); // friends stay connected, only new ones need the meeting point
    peer.on('error', e => { if (this.over) return; if (e.type === 'unavailable-id' && this.host && !this.ready) { clearTimeout(this.late); peer.destroy(); this.open(); } else if (e.type === 'peer-unavailable') this.fail('nobody'); else if (!this.ready) this.fail('offline'); });
  }
  link(c) {
    const id = this.host ? c.peer : 'host', L = { id, c, fast: null, seen: Date.now(), up: false };
    c.on('open', () => {
      if (this.over) return; if (this.host && this.links.size >= SEATS - 1) { c.send({ k: 'full' }); setTimeout(() => c.close(), 800); return; }
      L.up = true; L.seen = Date.now(); this.links.set(id, L); // a second, faster channel for positions: a lost packet never holds up the next one
      try { L.fast = c.peerConnection.createDataChannel('fast', { negotiated: true, id: 101, ordered: false, maxRetransmits: 0 }); L.fast.onmessage = e => { L.seen = Date.now(); let d; try { d = JSON.parse(e.data); } catch { return; } this.hand(id, d); }; } catch { L.fast = null; }
      if (!this.host) { clearTimeout(this.late); this.ready = true; this.on.open(this.code); } else this.on.join(id);
    });
    c.on('data', d => { L.seen = Date.now(); if (!this.host && d && d.k === 'full') return this.fail('full'); if (L.up) this.hand(id, d); }); c.on('close', () => this.drop(id, L)); c.on('error', () => this.drop(id, L));
  }
  hand(id, d) { if (this.over || !d || typeof d !== 'object' || d.k === 'hb') return; try { this.on.msg(id, d); } catch (e) { if (__DEV__) console.error('message', JSON.stringify(d).slice(0, 200), e.stack); } } // a strange message never stops the game
  drop(id, L) { if (this.over || !L.up || this.links.get(id) !== L) return; L.up = false; this.links.delete(id); try { L.c.close(); } catch { /* gone */ } if (this.host) this.on.left(id); else this.fail('gone'); }
  pulse() { for (const [id, L] of [...this.links]) { this.put(L, { k: 'hb' }); if (Date.now() - L.seen > QUIET) this.drop(id, L); } }
  put(L, d, fast) { try { if (fast && L.fast && L.fast.readyState === 'open') { if (L.fast.bufferedAmount < 20000) L.fast.send(JSON.stringify(d)); } else L.c.send(d); } catch { /* closing */ } }
  send(id, d, fast) { const L = this.links.get(id); if (L) this.put(L, d, fast); }
  all(d, fast, not) { for (const [id, L] of this.links) if (id !== not) this.put(L, d, fast); }
  fail(why) { if (this.over) return; this.close(); this.on.fail(why); }
  close() { if (this.over) return; this.over = true; clearInterval(this.beat); clearTimeout(this.late); const p = this.peer; setTimeout(() => { try { p && p.destroy(); } catch { /* gone */ } }, 300); }
}
