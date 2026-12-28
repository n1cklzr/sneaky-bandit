// Geometry toolkit + the one shared cartoon material everything is drawn with.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

export const LM = { x0: -18, z0: -14, w: 36, h: 32 }; // world area covered by the light map
export const U = {
  lightMap: { value: null }, player: { value: new THREE.Vector3(0, 0, 99) }, time: { value: 0 }, lampOff: { value: 0 },
};

const _c = new THREE.Color(), _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _e = new THREE.Euler();

// Collects coloured primitives and merges them into a single mesh.
export class Geo {
  constructor(seg = 2) { this.parts = []; this.base = new THREE.Matrix4(); this.seg = seg; }
  at(x = 0, y = 0, z = 0, ry = 0) { this.base.makeRotationY(ry).setPosition(x, y, z); return this; }
  // o: p position, r rotation, s scale, glow 0..1, gloss 0..1, paint(x,y,z)->hex (object space, after scale/pos)
  add(g, color, o = {}) {
    if (g.index) g = g.toNonIndexed();
    g.deleteAttribute('uv');
    const p = o.p || [0, 0, 0], r = o.r || [0, 0, 0], s = o.s || [1, 1, 1];
    _m.compose(new THREE.Vector3(...p), _q.setFromEuler(_e.set(...r)), Array.isArray(s) ? new THREE.Vector3(...s) : new THREE.Vector3(s, s, s));
    g.applyMatrix4(_m);
    const pos = g.attributes.position, n = pos.count, col = new Float32Array(n * 3), mat = new Float32Array(n * 2);
    _c.set(color);
    for (let i = 0; i < n; i++) {
      if (o.paint) _c.set(o.paint(pos.getX(i), pos.getY(i), pos.getZ(i)) ?? color);
      col[i * 3] = _c.r; col[i * 3 + 1] = _c.g; col[i * 3 + 2] = _c.b;
      mat[i * 2] = o.glow || 0; mat[i * 2 + 1] = o.gloss || 0;
    }
    g.setAttribute('color', new THREE.BufferAttribute(col, 3));
    g.setAttribute('aMat', new THREE.BufferAttribute(mat, 2));
    g.applyMatrix4(this.base);
    this.parts.push(g);
    return this;
  }
  box(w, h, d, color, x = 0, y = 0, z = 0, o = {}) { // y = bottom
    const r = Math.min(o.rad ?? 0.06, w / 2.01, h / 2.01, d / 2.01);
    return this.add(r < 0.012 ? new THREE.BoxGeometry(w, h, d) : new RoundedBoxGeometry(w, h, d, this.seg, r), color, { ...o, p: [x, y + h / 2, z] });
  }
  ball(rx, ry, rz, color, x = 0, y = 0, z = 0, o = {}) { // y = centre
    return this.add(new THREE.SphereGeometry(1, o.ws || 16, o.hs || 10), color, { ...o, p: [x, y, z], s: [rx, ry, rz] });
  }
  cyl(rt, rb, h, color, x = 0, y = 0, z = 0, o = {}) { // y = bottom unless rotated/centred
    return this.add(new THREE.CylinderGeometry(rt, rb, h, o.rs || 18, 1), color, { ...o, p: [x, o.c ? y : y + h / 2, z] });
  }
  cap(r, len, color, x = 0, y = 0, z = 0, o = {}) {
    return this.add(new THREE.CapsuleGeometry(r, len, 4, 10), color, { ...o, p: [x, y, z] });
  }
  torus(R, r, color, x = 0, y = 0, z = 0, o = {}) {
    return this.add(new THREE.TorusGeometry(R, r, 7, o.ts || 22, o.arc || Math.PI * 2), color, { ...o, p: [x, y, z] });
  }
  lathe(pts, color, x = 0, y = 0, z = 0, o = {}) {
    return this.add(new THREE.LatheGeometry(pts.map(p => new THREE.Vector2(...p)), o.rs || 24), color, { ...o, p: [x, y, z] });
  }
  geometry() { const g = mergeGeometries(this.parts); this.parts.length = 0; g.computeBoundingSphere(); return g; }
  mesh(outline = 0, mat = toon) {
    const m = new THREE.Mesh(this.geometry(), mat);
    m.castShadow = m.receiveShadow = true;
    if (outline) { const o = new THREE.Mesh(m.geometry, outline === 2 ? new OutlineMaterial() : outlineMat); m.add(o); m.userData.outline = o; }
    return m;
  }
}

function patch(shader, sink) {
  Object.assign(shader.uniforms, { uLM: U.lightMap, uPlayer: U.player, uOff: U.lampOff });
  shader.vertexShader = shader.vertexShader
    .replace('#include <common>', `#include <common>
      attribute vec2 aMat; varying vec2 vMat; varying vec3 vW; varying vec3 vWN; uniform vec3 uPlayer;`)
    .replace('#include <begin_vertex>', `#include <begin_vertex>
      vMat=aMat; vWN=normalize(mat3(modelMatrix)*objectNormal);
      ${sink ? `{ vec2 d=position.xz-uPlayer.xz;
        float k=smoothstep(.05,.55,d.y)*(1.-smoothstep(2.3,3.3,d.y))*(1.-smoothstep(1.5,2.9,abs(d.x)));
        if(transformed.y>.35) transformed.y=mix(transformed.y,.35+(transformed.y-.35)*.1,k); }` : ''}
      vW=(modelMatrix*vec4(transformed,1.)).xyz;`);
  shader.fragmentShader = shader.fragmentShader
    .replace('#include <common>', `#include <common>
      uniform sampler2D uLM; uniform float uOff; varying vec2 vMat; varying vec3 vW; varying vec3 vWN;`)
    .replace('#include <opaque_fragment>', `
      vec3 wn=normalize(vWN), vd=normalize(cameraPosition-vW);
      vec2 luv=vec2((vW.x-(${LM.x0.toFixed(1)}))/${LM.w.toFixed(1)}, 1.-(vW.z-(${LM.z0.toFixed(1)}))/${LM.h.toFixed(1)});
      vec3 lm=texture2D(uLM,luv).rgb;
      outgoingLight+=diffuseColor.rgb*lm*1.75*(.62+.38*wn.y);
      float rim=pow(1.-max(dot(wn,vd),0.),3.);
      outgoingLight+=diffuseColor.rgb*rim*(vec3(.5,.6,1.)*.55+lm*.8);
      if(vMat.y>0.){ vec3 rf=reflect(-vd,wn);
        float s=smoothstep(.55,.95,dot(rf,normalize(vec3(-.45,.8,.35))));
        float b=.5+.5*sin(rf.y*7.+rf.x*3.);
        outgoingLight+=vMat.y*(s*vec3(1.,.97,.9)*.75+diffuseColor.rgb*b*.35+rim*.35); }
      float gl=vMat.x; if(gl>.93&&gl<.97) gl*=1.-uOff;
      outgoingLight=mix(outgoingLight,diffuseColor.rgb*1.15,gl);
      #include <opaque_fragment>`);
}
export function makeToon(opts = {}, sink = false) {
  const m = new THREE.MeshLambertMaterial({ vertexColors: true, ...opts });
  m.onBeforeCompile = s => patch(s, sink);
  m.customProgramCacheKey = () => 'toon' + sink;
  return m;
}
export const toon = makeToon();
export const toonHouse = makeToon({}, true);

export class OutlineMaterial extends THREE.ShaderMaterial {
  constructor(color = 0x171228, w = 0.02) {
    super({
      side: THREE.BackSide, uniforms: { c: { value: new THREE.Color(color) }, w: { value: w } },
      vertexShader: `uniform float w; void main(){ vec3 n=normalize(normalMatrix*normal); vec4 p=modelViewMatrix*vec4(position,1.); p.xyz+=n*w; gl_Position=projectionMatrix*p; }`,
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
