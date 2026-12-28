// Decides how pretty the picture can be on this device. "Auto" starts with a guess and then watches the real speed.
import { lerp, setQuality } from './geo.js';

export const LEVELS = ['Low', 'Medium', 'High'], CAP = [1, 1.5, 2], SCALE = [1, .85, .72];
export class Gfx {
  constructor(renderer, onChange) { this.r = renderer; this.onChange = onChange; this.mode = 'auto'; this.level = 2; this.step = 0; this.slow = 1 / 60; this.n = 0; this.fps = 60; this.wait = 0; this.detect(); }
  detect() {
    const gl = this.r.getContext(); let name = ''; try { const x = gl.getExtension('WEBGL_debug_renderer_info'); name = String(gl.getParameter(x ? x.UNMASKED_RENDERER_WEBGL : gl.RENDERER) || ''); } catch { /* hidden by the browser */ }
    this.software = /swiftshader|llvmpipe|softpipe|software|basic render/i.test(name); // no graphics chip in use: the browser setting "hardware acceleration" is off
    const phone = matchMedia('(pointer:coarse)').matches, cores = navigator.hardwareConcurrency || 8, mem = navigator.deviceMemory || 8;
    const old = /mali-(4|t|g31|g51)|adreno\D*([2-4]\d\d|50\d)\b|powervr|videocore|tegra|intel\W.*(gma|[^u]hd graphics( [2-5]\d{3})?( |\)|$)(?!\d{3}))/i.test(name) || mem <= 2, middle = /intel/i.test(name) || cores <= 4 || phone && !/apple/i.test(name);
    this.guess = this.software || old ? 0 : middle ? 1 : 2;
  }
  // mode: 'auto', 0, 1 or 2. learned = what Auto found out last time
  set(mode, learned) { this.mode = mode; this.level = mode === 'auto' ? Math.min(learned ?? this.guess, 2) : mode; this.step = 0; this.n = 0; this.slow = 1 / 60; this.wait = 1.5; this.apply(); }
  apply() { setQuality(this.level); this.onChange(this); }
  get dpr() { return Math.max(.6, Math.min(devicePixelRatio || 1, CAP[this.level]) * SCALE[this.step]); }
  pause() { this.wait = 1.2; } // loading a new place is always slow: do not count it
  tick(dt, limit) { // limit = seconds per frame we want to reach
    if (document.hidden || dt > .4) return false; this.fps = lerp(this.fps, 1 / Math.max(dt, .001), .05); if ((this.wait -= dt) > 0) { this.slow = limit; this.n = 0; return false; }
    this.slow = lerp(this.slow, dt, .04); if (++this.n < 80 || this.slow < limit * 1.32) return false; // smooth enough
    this.n = 0; this.slow = limit; this.wait = .8; if (this.mode === 'auto' && this.level > 0 && this.step > 0) { this.level--; this.step = 0; } else if (this.step < 2 && (this.mode === 'auto' || this.level === 0)) this.step++; else return false; this.apply(); return true;
  }
}
