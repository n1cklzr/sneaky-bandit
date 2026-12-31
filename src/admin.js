import { makeCode } from './lock.js';
const $ = id => document.getElementById(id), say = t => { $('msg').textContent = t; };
$('see').addEventListener('change', () => { for (const i of ['p1', 'p2']) $(i).type = $('see').checked ? 'text' : 'password'; });
$('form').addEventListener('submit', async e => {
  e.preventDefault(); $('out').hidden = true; const a = $('p1').value.trim(); if (a.length < 10) return say('Please use at least 10 characters.'); if (a !== $('p2').value.trim()) return say('The two passwords are not the same.');
  $('make').disabled = true; say('Working...'); try { $('code').value = await makeCode(a); $('out').hidden = false; say(''); } catch { say('This browser is too old. Please try another one.'); } $('make').disabled = false;
});
$('copy').addEventListener('click', async () => { $('code').select(); try { await navigator.clipboard.writeText($('code').value); } catch { document.execCommand('copy'); } $('copy').textContent = 'Copied!'; setTimeout(() => { $('copy').textContent = 'Copy code'; }, 1500); });
