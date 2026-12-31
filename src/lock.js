// "Password to play". The game only holds a lock code made on admin.html, never the password itself:
// password -> key (slow on purpose) -> sha256(key) = the code. A device that got in remembers the key.
// This keeps visitors out, it is not a vault: the website has no server that could check anything.
const b64 = b => btoa(String.fromCharCode(...new Uint8Array(b))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=/g, ''), raw = s => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0));
const KEEP = 'raccoon-key', sha = async key => b64(await crypto.subtle.digest('SHA-256', raw(key)));
async function derive(pw, salt) { const k = await crypto.subtle.importKey('raw', new TextEncoder().encode(pw.normalize('NFKC').trim()), 'PBKDF2', false, ['deriveBits']); return b64(await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: raw(salt), iterations: 600000 }, k, 256)); }
export async function makeCode(pw) { const salt = b64(crypto.getRandomValues(new Uint8Array(16))); return `RO1.${salt}.${await sha(await derive(pw, salt))}`; }
export async function gate(code) { // comes back when this visitor may play
  if (!code) return; const [, salt, want] = code.split('.'); let kept = ''; try { kept = localStorage.getItem(KEEP) || ''; if (kept && await sha(kept) === want) return; } catch { /* ask again */ }
  const box = document.createElement('form'); box.id = 'lock'; box.innerHTML = '<h2>Members only!</h2><p>This raccoon hideout needs a password.</p><input type="password" id="lpw" autocomplete="current-password" placeholder="Password" aria-label="Password" enterkeyhint="go"><button>Let me in</button><p id="lmsg" role="status"></p>'; document.body.append(box);
  const f = box.querySelector('input'), b = box.querySelector('button'), m = box.querySelector('#lmsg'); f.focus();
  await new Promise(done => box.addEventListener('submit', async e => {
    e.preventDefault(); if (b.disabled || !f.value) return; b.disabled = true; m.textContent = 'Checking...';
    try { const key = await derive(f.value, salt); if (await sha(key) === want) { try { localStorage.setItem(KEEP, key); } catch { /* private mode */ } f.blur(); box.remove(); return done(); } m.textContent = 'Wrong password. Try again!'; f.select(); } catch { m.textContent = 'This browser is too old for the lock.'; }
    b.disabled = false;
  }));
}
