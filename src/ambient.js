// Small things that make a place feel alive: halos around lamps, dust in the light, fireflies, moonbeams through the windows.
// One picture each, and all movement happens on the graphics chip.
import * as THREE from 'three';
import { U, rnd, pick } from './geo.js';

export function ambient(D, spots, lamps, windows) {
  const P = [], C = [], K = [], add = (x, y, z, r, g, b, size, kind) => { P.push(x, y, z); C.push(r, g, b, size); K.push(kind, rnd(100)); }, green = /garden|castle|pool|forest/.test(D.yard);
  const lit = []; for (const [x, y, z, r, g, b] of spots) { if (lit.some(q => Math.hypot(q[0] - x, q[1] - y, q[2] - z) < 1.6)) continue; lit.push([x, y, z]); add(x, y, z, r, g, b, 2.6, 0); } // lamps close together share one halo
  for (const l of lamps) for (let i = 0; i < 5; i++) { const a = rnd(6.28), q = Math.sqrt(rnd()) * l.r * .6; add(l.x + Math.cos(a) * q, rnd(.3, 2.2), l.z + Math.sin(a) * q, l.c[0], l.c[1], l.c[2], rnd(.05, .1), 1); }
  if (green) for (let i = 0; i < 34; i++) { const x = rnd(-15.5, 15.5), z = D.yard === 'forest' ? rnd(-4, 12) : pick([rnd(9.2, 15.5), rnd(9.2, 15.5), rnd(-12, -10)]); add(x, rnd(.5, 1.9), z, .75, 1, .35, rnd(.2, .34), 2); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('c', new THREE.Float32BufferAttribute(C, 4)); g.setAttribute('k', new THREE.Float32BufferAttribute(K, 2));
  const m = new THREE.Points(g, points); m.frustumCulled = false; m.renderOrder = 4; const out = new THREE.Group(); out.add(m);
  if (windows.length) { const V = [], A = [], quad = (a, b, c, d) => { for (const [p, k] of [[a, 1], [b, 1], [c, 0], [a, 1], [c, 0], [d, 0]]) { V.push(...p); A.push(k); } };
    for (const [x, z, ry] of windows) for (const s of [-.42, .06]) for (const y of [1.75, 1.2]) ry ? quad([x + .22, y, z + s], [x + .22, y, z + s + .36], [x + 2.2 + y * .8, .05, z + s + 1.2], [x + 2.2 + y * .8, .05, z + s + .75]) : quad([x + s, y, z + .22], [x + s + .36, y, z + .22], [x + s + 1.2, .05, z + 2.2 + y * .8], [x + s + .75, .05, z + 2.2 + y * .8]);
    const b = new THREE.BufferGeometry(); b.setAttribute('position', new THREE.Float32BufferAttribute(V, 3)); b.setAttribute('a', new THREE.Float32BufferAttribute(A, 1)); const w = new THREE.Mesh(b, beams); w.renderOrder = 3; w.frustumCulled = false; out.add(w); out.userData.beams = w; }
  return out;
}
const add = { transparent: true, depthWrite: false, blending: THREE.AdditiveBlending };
const points = new THREE.ShaderMaterial({ ...add, uniforms: { t: U.time, off: U.lampOff, h: U.pixels }, vertexShader: `attribute vec4 c; attribute vec2 k; uniform float t,off,h; varying vec3 v; varying float s;
  void main(){ vec3 p=position; float a=1.; if(k.x>1.5){ p.x+=sin(t*.5+k.y)*1.1; p.z+=cos(t*.37+k.y*2.)*.9; p.y+=sin(t*.8+k.y*3.)*.35; a=smoothstep(.1,.9,sin(t*1.4+k.y*5.))*.95; }
    else if(k.x>.5){ p.x+=sin(t*.16+k.y)*.5; p.z+=cos(t*.13+k.y*1.7)*.4; p.y=mod(p.y+t*.05+k.y,2.2)+.1; a=(.35+.35*sin(t*.7+k.y*4.))*(1.-off); } else a=.3*(1.-off);
    s=k.x; v=c.rgb*a; vec4 q=modelViewMatrix*vec4(p,1.); gl_Position=projectionMatrix*q; gl_PointSize=c.a*h*1.6/-q.z; }`,
fragmentShader: `varying vec3 v; varying float s; void main(){ float r=length(gl_PointCoord*2.-1.); float a=max(0.,1.-r); a*=a; if(s>1.5) a+=1.-smoothstep(.1,.24,r); gl_FragColor=vec4(v*a,1.); 
  #include <colorspace_fragment>
  }` });
const beams = new THREE.ShaderMaterial({ ...add, side: THREE.DoubleSide, uniforms: { t: U.time, k: U.beam }, vertexShader: 'attribute float a; varying float v; varying vec3 p; void main(){ v=a; p=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }', fragmentShader: `varying float v; varying vec3 p; uniform float t,k; void main(){ gl_FragColor=vec4(vec3(.3,.42,.9)*v*v*k*(.85+.15*sin(p.x*3.+p.z*2.+t*.5)),1.);
  #include <colorspace_fragment>
  }` });
