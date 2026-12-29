// The small party chat: four ready-made lines (one tap, good on phones) and a text field. Only for people in the same party.
import { Platform } from './platform.js';
const MAX = 60, QUICK = ['Haha!', 'Run!', 'That was mine!', 'Good game!'], $ = id => document.getElementById(id);
const BAD = /^(f+u+c+k+\w*|\w*fuck\w*|s+h+i+t+\w*|bullshit|bitch\w*|cunts?|dicks?|cocks?|pussy|pussies|ass|asses|asshole\w*|bastards?|sluts?|whores?|nigg\w+|fag|fags|faggot\w*|retard\w*|rape\w*|rapist\w*|porn\w*|penis|vagina|sex|sexy|nazi\w*|kys|wank\w*|twat\w*)$/, LEET = { 0: 'o', 1: 'i', 3: 'e', 4: 'a', 5: 's', 7: 't', '@': 'a', $: 's', '!': 'i' };
// one line, short, no links, rude words become stars. Done by the sender and again by everybody who receives it
export const clean = t => (typeof t === 'string' ? t : '').slice(0, 400).replace(/[\p{C}\p{Zl}\p{Zp}]/gu, ' ').replace(/\p{M}{3,}/gu, '').replace(/\s+/g, ' ').trim().split(' ').map(w => {
  if (/:\/\/|^www\.|\w\.(com|net|org|gg|io|me|tv|co|ru|de|xyz|link|app)\b/i.test(w)) return '***';
  const plain = q => q.toLowerCase().replace(/[^a-z]/g, ''); return BAD.test(plain(w)) || BAD.test(plain(w.replace(/[013457@$!](?=.)/g, c => LEET[c]))) ? '*'.repeat(Math.min(w.length, 8)) : w;
}).join(' ').slice(0, MAX).trim();
export class Chat {
  constructor(on) { // on.send(text), on.can(), on.open()
    this.on = on; const f = $('ctext'); f.maxLength = MAX; $('cquick').innerHTML = QUICK.map(q => `<button>${q}</button>`).join('');
    for (const b of $('cquick').children) b.addEventListener('click', () => this.send(b.textContent)); $('csend').addEventListener('click', () => this.send(f.value)); $('chatB').addEventListener('click', () => this.open ? this.close() : this.show());
    f.addEventListener('keydown', e => { e.stopPropagation(); if (e.isComposing) return; if (e.key === 'Enter') this.send(f.value); else if (e.key === 'Escape') this.close(); });
    addEventListener('keydown', e => { if (e.code === 'KeyT' && !e.repeat && !e.ctrlKey && !e.metaKey && !e.altKey && !this.open && this.on.can()) { e.preventDefault(); this.show(1); } else if (e.key === 'Escape' && this.open) this.close(); });
    $('game').addEventListener('pointerdown', () => this.close());
  }
  get open() { return !$('chat').classList.contains('hide'); }
  show(keys) { if (Platform.noChat || !this.on.can()) return; this.on.open(); $('chat').classList.remove('hide'); $('ctext').value = ''; if (keys || !document.body.classList.contains('touch')) $('ctext').focus(); }
  close() { if (!this.open) return; $('ctext').blur(); $('chat').classList.add('hide'); }
  send(t) { t = clean(t); this.close(); if (t) this.on.send(t); }
  add(name, color, text) { // the newest four, each for a few seconds
    if (Platform.noChat) return; const L = $('clog'), d = document.createElement('div'), b = document.createElement('b'); b.textContent = name + ':'; b.style.color = color; d.append(b, ' ' + text); L.append(d); while (L.children.length > 4) L.firstChild.remove(); setTimeout(() => d.remove(), 8000);
  }
  clear() { this.close(); $('clog').textContent = ''; }
}
