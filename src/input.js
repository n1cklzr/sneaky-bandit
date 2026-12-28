// Keyboard, mouse and touch all end up as one thing: a direction, a "run" amount and "grab".
import { clamp } from './geo.js'; import { Platform } from './platform.js';
export class Input {
  constructor(el, toGround) {
    this.keys = new Set(); this.x = this.z = 0; this.run = false; this.grabQ = 0; this.touch = Platform.touch ?? matchMedia('(pointer:coarse) and (hover:none)').matches; this.ptr = null; this.onFirst = null; this.toGround = toGround; this.used = false;
    const first = () => { this.onFirst && this.onFirst(); };
    addEventListener('keydown', e => { if (e.ctrlKey || e.metaKey) return; first(); if (e.target.tagName === 'INPUT') return; if (/^(Arrow|Space)/.test(e.code)) e.preventDefault(); if (e.repeat) return; this.keys.add(e.code); if (/^(Space|Enter)$/.test(e.code)) this.grabQ = .18; if (this.touch) this.setTouch(false); });
    addEventListener('keyup', e => { this.keys.delete(e.code); if (e.key === 'Shift') { this.keys.delete('ShiftLeft'); this.keys.delete('ShiftRight'); } });
    addEventListener('blur', () => { this.keys.clear(); this.ptr = null; this.drawStick(); });
    el.addEventListener('pointerdown', e => { first(); if (e.button === 2) { this.grabQ = .18; return; } if (this.ptr) return; const t = e.pointerType === 'touch' || e.pointerType === 'pen'; this.setTouch(t); this.ptr = { id: e.pointerId, t, x0: e.clientX, y0: e.clientY, x: e.clientX, y: e.clientY, at: performance.now(), moved: 0 }; this.drawStick(); });
    addEventListener('pointermove', e => { const p = this.ptr; if (!p || p.id !== e.pointerId) return; p.moved += Math.hypot(e.clientX - p.x, e.clientY - p.y); p.x = e.clientX; p.y = e.clientY; if (p.t) { const R = this.R(), d = Math.hypot(p.x - p.x0, p.y - p.y0); if (d > R * 1.25) { const k = 1 - R * 1.25 / d; p.x0 += (p.x - p.x0) * k; p.y0 += (p.y - p.y0) * k; } this.drawStick(); } });
    const up = e => { const p = this.ptr; if (!p || p.id !== e.pointerId) return; if (!p.t && performance.now() - p.at < 190 && p.moved < 8) this.grabQ = .18; this.ptr = null; this.drawStick(); }; addEventListener('pointerup', up); addEventListener('pointercancel', up); addEventListener('contextmenu', e => e.preventDefault()); addEventListener('wheel', e => { for (let n = e.target; n && n.nodeType === 1; n = n.parentElement) if (n.scrollHeight > n.clientHeight + 1 && /auto|scroll/.test(getComputedStyle(n).overflowY)) return; e.preventDefault(); }, { passive: false }); // the wheel never scrolls the website around the game
    this.stick = document.getElementById('stick'); this.knob = document.getElementById('knob'); this.setTouch(this.touch);
  }
  R() { return clamp(innerHeight * .15, 42, 90); }
  setTouch(t) { this.touch = t; document.body.classList.toggle('touch', t); }
  drawStick() { const p = this.ptr, on = p && p.t; this.stick.style.display = on ? 'block' : 'none'; if (on) { const R = this.R(); this.stick.style.transform = `translate(${p.x0}px,${p.y0}px)`; this.stick.style.setProperty('--r', R + 'px'); const dx = p.x - p.x0, dy = p.y - p.y0, d = Math.hypot(dx, dy), k = d > R ? R / d : 1; this.knob.style.transform = `translate(${dx * k}px,${dy * k}px)`; this.stick.classList.toggle('hot', d > R * .78); } }
  update(dt, px, pz) {
    this.grabQ = Math.max(0, this.grabQ - dt); const k = this.keys, h = (...c) => c.some(q => k.has(q)); let x = 0, z = 0, m = 0; this.run = false;
    if (h('KeyA', 'ArrowLeft')) x--; if (h('KeyD', 'ArrowRight')) x++; if (h('KeyW', 'ArrowUp')) z--; if (h('KeyS', 'ArrowDown')) z++;
    if (x || z) { const l = Math.hypot(x, z); x /= l; z /= l; m = 1; this.run = h('ShiftLeft', 'ShiftRight'); }
    else if (this.ptr) {
      const p = this.ptr;
      if (p.t) { const R = this.R(), dx = p.x - p.x0, dy = p.y - p.y0, d = Math.hypot(dx, dy); if (d > R * .16) { x = dx / d; z = dy / d; m = clamp((d / R - .1) / .5); this.run = d > R * .78; } }
      else if (performance.now() - p.at > 120) { const g = this.toGround(p.x, p.y), dx = g.x - px, dz = g.z - pz, d = Math.hypot(dx, dz); if (d > .3) { x = dx / d; z = dz / d; m = clamp(d / .8); this.run = d > 3.6; } }
    }
    this.x = x * m; this.z = z * m; if (m > .2) this.used = true;
  }
}
