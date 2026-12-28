// Geometry toolkit + the cartoon material everything is drawn with (all of it runs on the graphics chip).
import * as THREE from 'three';
import { mergeGeometries, mergeVertices } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

export const LM = { x0: -18, z0: -14, w: 36, h: 32 }; // world area covered by the light map
export const U = {
  lightMap: { value: null }, player: { value: new THREE.Vector3(0, 0, 99) }, time: { value: 0 }, lampOff: { value: 0 }, pixels: { value: 600 }, beam: { value: .2 },
  sky: { value: new THREE.Color() }, earth: { value: new THREE.Color() }, moon: { value: new THREE.Color() }, moonDir: { value: new THREE.Vector3(-.42, .88, .23) }, fog: { value: new THREE.Color(0x1a3050) }, fogAt: { value: new THREE.Vector2(24, 48) },
  sMap: { value: null }, sMat: { value: new THREE.Matrix4() }, sPx: { value: 1 / 2048 }, dMap: { value: null }, dMat: { value: new THREE.Matrix4() }, dPx: { value: 1 / 1024 },
};

const _c = new THREE.Color(), _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _e = new THREE.Euler();

// A box with round edges. Every corner point exists only once, so the graphics chip has 6x less to do than with the standard one.
const boxes = {};
export const detail = { k: 1 }; // below 1 = rounder things get fewer corners (used for small copies)
const few = (n, min) => Math.max(min, Math.round(n * detail.k));
function roundBox(w, h, d, seg, r) {
  let t = boxes[seg]; if (!t) { const N = seg * 2 + 1; let g = new THREE.BoxGeometry(1, 1, 1, N, N, N); g.deleteAttribute('uv'); g.deleteAttribute('normal'); g = mergeVertices(g, 1e-4); t = boxes[seg] = { p: g.attributes.position.array, i: Array.from(g.index.array), f: .5 / N }; }
  const n = t.p.length, P = new Float32Array(n), M = new Float32Array(n), H = [w / 2 - r, h / 2 - r, d / 2 - r];
  for (let i = 0; i < n; i += 3) { let l = 0; for (let k = 0; k < 3; k++) { const v = t.p[i + k]; l += (M[i + k] = v - Math.sign(v) * t.f) ** 2; } l = Math.sqrt(l); for (let k = 0; k < 3; k++) { M[i + k] /= l; P[i + k] = H[k] * Math.sign(t.p[i + k]) + M[i + k] * r; } }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.BufferAttribute(M, 3)); g.setIndex(t.i); return g;
}

// Collects coloured primitives and merges them into a single mesh.
export class Geo {
  constructor(seg = 2) { this.parts = []; this.base = new THREE.Matrix4(); this.seg = seg; this.spots = null; }
  at(x = 0, y = 0, z = 0, ry = 0) { this.base.makeRotationY(ry).setPosition(x, y, z); return this; }
  // o: p position, r rotation, s scale, glow 0..1, gloss 0..1, sway 0..1 (moves in the wind), water 0/1, paint(x,y,z)->hex (object space, after scale/pos)
  add(g, color, o = {}) {
    if (!g.index) g.setIndex(Array.from({ length: g.attributes.position.count }, (_, i) => i));
    for (const k of Object.keys(g.attributes)) if (k !== 'position' && k !== 'normal') g.deleteAttribute(k);
    const p = o.p || [0, 0, 0], r = o.r || [0, 0, 0], s = o.s || [1, 1, 1];
    _m.compose(new THREE.Vector3(...p), _q.setFromEuler(_e.set(...r)), Array.isArray(s) ? new THREE.Vector3(...s) : new THREE.Vector3(s, s, s));
    g.applyMatrix4(_m);
    // small numbers (one byte each) instead of big ones: half the memory. Colours are stored as square roots so dark tones stay smooth
    const pos = g.attributes.position, n = pos.count, col = new Uint8Array(n * 4), mat = new Uint8Array(n * 4), B = v => Math.round(Math.max(0, Math.min(1, v)) * 255);
    _c.set(color);
    for (let i = 0; i < n; i++) {
      if (o.paint) _c.set(o.paint(pos.getX(i), pos.getY(i), pos.getZ(i)) ?? color);
      col[i * 4] = B(Math.sqrt(_c.r)); col[i * 4 + 1] = B(Math.sqrt(_c.g)); col[i * 4 + 2] = B(Math.sqrt(_c.b)); col[i * 4 + 3] = B(o.gloss || 0);
      mat[i * 4] = B(o.glow || 0); mat[i * 4 + 1] = B(o.sway || 0); mat[i * 4 + 2] = o.water ? 255 : 0;
    }
    g.setAttribute('aCol', new THREE.BufferAttribute(col, 4, true));
    g.setAttribute('aMat', new THREE.BufferAttribute(mat, 4, true));
    g.applyMatrix4(this.base);
    if (this.spots && o.glow > .93 && o.glow < .97) { const c = new THREE.Vector3(...p).applyMatrix4(this.base); _c.set(color); this.spots.push([c.x, c.y, c.z, _c.r, _c.g, _c.b]); } // a lamp: gets a soft halo
    const nm = g.attributes.normal, N8 = new Int8Array(n * 4); for (let i = 0; i < n; i++) { N8[i * 4] = Math.round(nm.getX(i) * 127); N8[i * 4 + 1] = Math.round(nm.getY(i) * 127); N8[i * 4 + 2] = Math.round(nm.getZ(i) * 127); } g.setAttribute('normal', new THREE.BufferAttribute(N8, 4, true));
    this.parts.push(g);
    return this;
  }
  box(w, h, d, color, x = 0, y = 0, z = 0, o = {}) { // y = bottom
    const r = Math.min(o.rad ?? 0.06, w / 2.01, h / 2.01, d / 2.01);
    return this.add(r < 0.012 ? new THREE.BoxGeometry(w, h, d) : roundBox(w, h, d, detail.k < 1 ? 1 : this.seg, r), color, { ...o, p: [x, y + h / 2, z] });
  }
  ball(rx, ry, rz, color, x = 0, y = 0, z = 0, o = {}) { // y = centre
    return this.add(new THREE.SphereGeometry(1, few(o.ws || 16, 5), few(o.hs || 10, 4)), color, { ...o, p: [x, y, z], s: [rx, ry, rz] });
  }
  cyl(rt, rb, h, color, x = 0, y = 0, z = 0, o = {}) { // y = bottom unless rotated/centred
    return this.add(new THREE.CylinderGeometry(rt, rb, h, few(o.rs || 18, 5), 1), color, { ...o, p: [x, o.c ? y : y + h / 2, z] });
  }
  cap(r, len, color, x = 0, y = 0, z = 0, o = {}) {
    return this.add(new THREE.CapsuleGeometry(r, len, few(4, 2), few(10, 6)), color, { ...o, p: [x, y, z] });
  }
  torus(R, r, color, x = 0, y = 0, z = 0, o = {}) {
    return this.add(new THREE.TorusGeometry(R, r, few(7, 4), few(o.ts || 22, 5), o.arc || Math.PI * 2), color, { ...o, p: [x, y, z] });
  }
  lathe(pts, color, x = 0, y = 0, z = 0, o = {}) {
    return this.add(new THREE.LatheGeometry(pts.map(p => new THREE.Vector2(...p)), few(o.rs || 24, 8)), color, { ...o, p: [x, y, z] });
  }
  geometry(parts = this.parts) { const g = mergeGeometries(parts); if (parts === this.parts) this.parts = []; g.computeBoundingSphere(); return g; }
  // a thing that moves around (casts a live shadow: layer 1)
  mesh(outline = 0, mat = toon) {
    const m = new THREE.Mesh(this.geometry(), mat); m.layers.enable(1);
    if (outline) { const o = new THREE.Mesh(m.geometry, outline === 2 ? new OutlineMaterial() : outlineMat); m.add(o); m.userData.outline = o; }
    return m;
  }
  // scenery that never moves (its shadow is drawn only once: layer 2), cut into squares so only the squares in view are drawn
  scenery(mat, group, size = 9) {
    const cells = {}; for (const g of this.parts) { g.computeBoundingBox(); const b = g.boundingBox, k = Math.floor((b.min.x + b.max.x) / 2 / size) + '_' + Math.floor((b.min.z + b.max.z) / 2 / size); (cells[k] = cells[k] || []).push(g); }
    for (const L of Object.values(cells)) { const m = new THREE.Mesh(this.geometry(L), mat); m.layers.enable(2); m.matrixAutoUpdate = false; group.add(m); } this.parts = [];
  }
}

/* ---------- the cartoon material ---------- */
// QUALITY 0 = low, 1 = medium, 2 = high
export const quality = { value: 2 };
const mats = [];
const VERT = `
  attribute vec4 aCol, aMat; varying vec3 vC, vM, vW, vN, vS, vD; uniform mat4 sMat, dMat; uniform vec3 player; uniform float time;
  #ifdef GROUND
    varying vec2 vUv;
  #endif
  void main(){
    vec3 p=position, n=normal.xyz;
    #ifdef GROUND
      vUv=uv; vC=vec3(1.); vM=vec3(0.);
    #else
      vC=aCol.rgb*aCol.rgb; vM=vec3(aCol.a,aMat.x,aMat.z);
    #endif
    #ifdef SINK
      vec2 d=p.xz-player.xz; float k=smoothstep(.05,.55,d.y)*(1.-smoothstep(2.3,3.3,d.y))*(1.-smoothstep(1.5,2.9,abs(d.x)));
      if(p.y>.35) p.y=mix(p.y,.35+(p.y-.35)*.1,k);
    #endif
    #ifdef STATIC
      if(aMat.y>0.){ float a=time*1.25+p.x*.55+p.z*.4, h=aMat.y*clamp(p.y,0.,2.5); p.x+=(sin(a)+.45*sin(a*2.3+1.))*.09*h; p.z+=cos(a*.8)*.05*h; }
    #endif
    vec4 w=modelMatrix*vec4(p,1.); vW=w.xyz; vN=normalize(mat3(modelMatrix)*n);
    vec3 b=vW+vN*.035; vS=(sMat*vec4(b,1.)).xyz; vD=(dMat*vec4(b,1.)).xyz;
    gl_Position=projectionMatrix*viewMatrix*w;
  }`, FRAG = `
  uniform sampler2D light; uniform highp sampler2DShadow sMap, dMap; uniform float sPx, dPx, lampOff, time; uniform vec3 sky, earth, moon, moonDir, fog; uniform vec2 fogAt;
  varying vec3 vC, vM, vW, vN, vS, vD;
  #ifdef GROUND
    uniform sampler2D map; varying vec2 vUv;
  #endif
  float soft(highp sampler2DShadow m, vec3 p, float t){
    #if QUALITY > 1
      return (texture(m,p)+texture(m,p+vec3(-.9,-.35,0.)*t)+texture(m,p+vec3(.35,-.9,0.)*t)+texture(m,p+vec3(.9,.35,0.)*t)+texture(m,p+vec3(-.35,.9,0.)*t))*.2;
    #else
      return texture(m,p);
    #endif
  }
  void main(){
    vec3 c=vC, n=normalize(vN), v=normalize(cameraPosition-vW);
    #ifdef GROUND
      c=texture2D(map,vUv).rgb;
    #endif
    float nl=max(dot(n,moonDir),0.), sh=1.;
    if(nl>0.){ sh=soft(sMap,vS-vec3(0.,0.,.0009),sPx);
      #if QUALITY > 0
        vec2 q=abs(vD.xy-.5); if(max(q.x,q.y)<.495&&vD.z<1.) sh=min(sh,soft(dMap,vD-vec3(0.,0.,.0012),dPx));
      #endif
    }
    vec3 lm=texture2D(light,vec2((vW.x-(${LM.x0.toFixed(1)}))/${LM.w.toFixed(1)}, 1.-(vW.z-(${LM.z0.toFixed(1)}))/${LM.h.toFixed(1)})).rgb;
    #ifdef STATIC
      c*=.7+.3*smoothstep(-.05,.6,vW.y); // corners near the floor are a little darker
    #endif
    vec3 o=c*(mix(earth,sky,n.y*.5+.5)+moon*nl*sh+lm*1.5*(.62+.38*n.y));
    #if QUALITY > 0
      float rim=pow(1.-max(dot(n,v),0.),3.); o+=c*rim*(vec3(.275,.33,.55)+lm*.8);
      if(vM.x>0.){ vec3 rf=reflect(-v,n); float s=smoothstep(.55,.95,dot(rf,vec3(-.45,.8,.35))); o+=vM.x*(s*vec3(1.,.97,.9)*.75+c*(.5+.5*sin(rf.y*7.+rf.x*3.))*.35+rim*.35); }
    #else
      o*=1.06; if(vM.x>0.) o+=vM.x*smoothstep(.6,.95,dot(reflect(-v,n),vec3(-.45,.8,.35)))*.6;
    #endif
    float g=vM.y; if(g>.93&&g<.97) g*=1.-lampOff;
    if(vM.z>.5){ vec2 a=vW.xz*2.6; a+=sin(a.yx*1.3+time*vec2(.9,1.1))*.55; float r=pow(abs(sin(a.x+time*.5)*cos(a.y-time*.4)),.35); o+=vec3(.75,.95,1.)*smoothstep(.62,.2,r)*.3; g*=.7; } // water: slow bright ripples
    o=mix(o,c*1.15,g);
    float m=max(o.r,max(o.g,o.b)); if(m>.55) o*=(.55+.4*(1.-exp((.55-m)/.55)))/m; // bright spots keep their colour instead of turning white
    o=mix(o,fog,smoothstep(fogAt.x,fogAt.y,length(cameraPosition-vW)));
    gl_FragColor=vec4(o,1.);
    #include <colorspace_fragment>
    #if QUALITY > 1
      gl_FragColor.rgb+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)-.5)/255.;
    #endif
  }`;
export function makeToon(defines = {}, map = null) {
  const u = { light: U.lightMap, player: U.player, time: U.time, lampOff: U.lampOff, sky: U.sky, earth: U.earth, moon: U.moon, moonDir: U.moonDir, fog: U.fog, fogAt: U.fogAt, sMap: U.sMap, sMat: U.sMat, sPx: U.sPx, dMap: U.dMap, dMat: U.dMat, dPx: U.dPx }; if (map) u.map = { value: map };
  const m = new THREE.ShaderMaterial({ vertexShader: VERT, fragmentShader: FRAG, defines: { QUALITY: quality.value, ...defines }, uniforms: u }); mats.push(m); m.addEventListener('dispose', () => mats.splice(mats.indexOf(m), 1)); return m;
}
export function setQuality(q) { quality.value = q; for (const m of mats) if (m.defines.QUALITY !== q) { m.defines.QUALITY = q; m.needsUpdate = true; } }
export const toon = makeToon();
export const toonHouse = makeToon({ STATIC: 1, SINK: 1 }), toonYard = makeToon({ STATIC: 1 });

export class OutlineMaterial extends THREE.ShaderMaterial {
  constructor(color = 0x171228, w = 0.02) {
    super({
      side: THREE.BackSide, uniforms: { c: { value: new THREE.Color(color) }, w: { value: w } },
      vertexShader: `uniform float w; void main(){ vec3 n=normalize(normalMatrix*normal.xyz); vec4 p=modelViewMatrix*vec4(position,1.); p.xyz+=n*w; gl_Position=projectionMatrix*p; }`,
      fragmentShader: `uniform vec3 c; void main(){ gl_FragColor=vec4(c,1.); 
        #include <colorspace_fragment>
      }`,
    });
  }
}
export const outlineMat = new OutlineMaterial();

export const rnd = (a = 1, b) => b === undefined ? Math.random() * a : a + Math.random() * (b - a);
export const pick = a => a[Math.floor(Math.random() * a.length)];
export const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
export const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
export const lerp = (a, b, t) => a + (b - a) * t;
export const damp = (a, b, k, dt) => lerp(a, b, 1 - Math.exp(-k * dt));
export const angDamp = (a, b, k, dt) => { const d = ((b - a + Math.PI) % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2) - Math.PI; return a + d * (1 - Math.exp(-k * dt)); };
