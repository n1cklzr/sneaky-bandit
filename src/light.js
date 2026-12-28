// Lamp light, moonlight and the torch are drawn into one small top-down picture.
// Every surface in the game reads its light from that picture: lovely light, almost free on cheap phones.
import * as THREE from 'three';
import { LM, U } from './geo.js';
import { lamps, windows, ray } from './level.js';

const RAYS = 44, W = 288, H = 256;
export class Lights {
  constructor(renderer, scene) {
    this.r = renderer;
    this.rt = new THREE.WebGLRenderTarget(W, H, { depthBuffer: false, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter });
    U.lightMap.value = this.rt.texture;
    this.scene = new THREE.Scene();
    this.cam = new THREE.OrthographicCamera(LM.x0, LM.x0 + LM.w, -LM.z0, -(LM.z0 + LM.h), -10, 10); // x right, y = -z
    const bg = new THREE.Mesh(new THREE.PlaneGeometry(LM.w, LM.h).translate(LM.x0 + LM.w / 2, -(LM.z0 + LM.h / 2), 0), this.bgMat = new THREE.MeshBasicMaterial({ depthTest: false, depthWrite: false }));
    bg.renderOrder = 0; this.scene.add(bg);
    // light cones: a fan of rays that stops at walls. The lit shape is exactly what a guard or camera can see.
    this.fans = Array.from({ length: 7 }, () => this.fan(scene));
    // gentle glow so the player is always readable
    const glowMat = (r, g, b, s) => new THREE.ShaderMaterial({ transparent: true, depthTest: false, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor, uniforms: { k: { value: 1 } }, vertexShader: 'varying vec2 u; void main(){ u=uv*2.-1.; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }', fragmentShader: `uniform float k; varying vec2 u; void main(){ float a=1.-smoothstep(0.,1.,length(u)); gl_FragColor=vec4(vec3(${r},${g},${b})*a*${s}*k,1.); }` });
    this.glow = new THREE.Mesh(new THREE.PlaneGeometry(7, 7), glowMat('.55', '.62', '.95', '.34')); this.glow.renderOrder = 2; this.scene.add(this.glow);
    this.stash = new THREE.Mesh(new THREE.PlaneGeometry(6.5, 6.5), glowMat('.35', '1.', '.55', '.55')); this.stash.renderOrder = 2; this.scene.add(this.stash);
  }
  use(map) { if (!map.light) map.light = [this.bake(1), this.bake(.1)]; [this.on, this.off] = map.light; this.power(true); }
  power(on) { this.bgMat.map = on ? this.on : this.off; this.bgMat.needsUpdate = true; U.lampOff.value = on ? 0 : 1; }
  bake(power) {
    const S = 16, c = document.createElement('canvas'); c.width = LM.w * S; c.height = LM.h * S; const x = c.getContext('2d');
    x.fillStyle = '#000'; x.fillRect(0, 0, c.width, c.height); x.scale(S, S); x.translate(-LM.x0, -LM.z0); x.globalCompositeOperation = 'lighter';
    const J = 10; // several slightly moved copies = soft shadow edges
    for (const l of lamps) for (let j = 0; j < J; j++) {
      const a0 = j / J * 6.283, ox = l.x + Math.cos(a0) * .16, oz = l.z + Math.sin(a0) * .16;
      x.beginPath(); for (let i = 0; i <= 96; i++) { const a = i / 96 * 6.2832, d = ray(ox, oz, Math.cos(a), Math.sin(a), l.r) + .3; x.lineTo(ox + Math.cos(a) * d, oz + Math.sin(a) * d); } x.closePath();
      const g = x.createRadialGradient(ox, oz, 0, ox, oz, l.r), col = k => `rgba(${l.c.map(v => Math.round(v * 255 * k * power)).join()},${1 / J})`;
      g.addColorStop(0, col(.95)); g.addColorStop(.35, col(.52)); g.addColorStop(.7, col(.16)); g.addColorStop(1, col(0)); x.fillStyle = g; x.fill();
    }
    // moonlight falling through the windows
    const moon = (px, pz, dx, dz, wx, wz) => { for (let j = 0; j < 5; j++) { const e = j * .05; x.fillStyle = 'rgba(70,95,190,.12)'; for (const s of [-.45, .45]) { const ax = px + wx * s, az = pz + wz * s; x.beginPath(); x.moveTo(ax - wx * (.4 - e), az - wz * (.4 - e)); x.lineTo(ax + wx * (.4 - e), az + wz * (.4 - e)); x.lineTo(ax + wx * (.5 - e) + dx, az + wz * (.5 - e) + dz); x.lineTo(ax - wx * (.3 - e) + dx, az - wz * (.3 - e) + dz); x.fill(); } } };
    for (const [wx, wz, ry] of windows) ry ? moon(wx + .3, wz, 3.3, .8, 0, .95) : moon(wx, wz + .4, .9, 3.4, .95, 0);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.NoColorSpace; return t;
  }
  fan(scene) {
    const g = new THREE.BufferGeometry(), pos = new Float32Array((RAYS + 1) * 3); g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const idx = []; for (let i = 1; i < RAYS; i++) idx.push(0, i, i + 1); g.setIndex(idx);
    const u = { o: { value: new THREE.Vector2() }, d: { value: new THREE.Vector2(0, 1) }, len: { value: 7 }, ca: { value: .8 }, k: { value: 0 }, c: { value: new THREE.Color(1, .93, .62) } };
    const m = new THREE.Mesh(g, new THREE.ShaderMaterial({
      uniforms: u, transparent: true, depthTest: false, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor, side: THREE.DoubleSide,
      vertexShader: 'varying vec2 p; void main(){ p=vec2(position.x,-position.y); gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }',
      fragmentShader: `varying vec2 p; uniform vec2 o,d; uniform float len,ca,k; uniform vec3 c; void main(){ vec2 v=p-o; float r=length(v); float a=dot(v/max(r,.001),d);
        float e=max(smoothstep(ca-.012,ca+.05,a),1.-smoothstep(.3,.7,r)); float f=(1.-smoothstep(len*.55,len,r))*.75+.25*(1.-r/len); float ring=.86+.14*sin(r*5.); gl_FragColor=vec4(c*e*f*ring*k*.85,1.); }`,
    })); m.frustumCulled = false; m.renderOrder = 1; m.visible = false; this.scene.add(m);
    // the same shape again as a thin coloured sheet on the floor, so it is easy to read on bright floors too
    const f = { o: u.o, d: u.d, len: u.len, ca: u.ca, k: u.k, c: { value: new THREE.Color() }, s: { value: 0 }, t: U.time }, floor = new THREE.Mesh(g, new THREE.ShaderMaterial({
      uniforms: f, transparent: true, depthWrite: false, side: THREE.DoubleSide, vertexShader: 'varying vec2 p; void main(){ p=vec2(position.x,-position.y); gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
      fragmentShader: `varying vec2 p; uniform vec2 o,d; uniform float len,ca,k,s,t; uniform vec3 c; void main(){ vec2 v=p-o; float r=length(v); float a=dot(v/max(r,.001),d); if(a<ca||r>len) discard;
        float edge=1.-smoothstep(0.,.05,(acos(clamp(a,-1.,1.))-acos(ca))*-r*.6); float wave=smoothstep(.8,1.,sin(r*4.-t*5.)); float end=smoothstep(len-.12,len-.04,r); gl_FragColor=vec4(c,(s*(.55+wave*.3)*(1.-r/len*.45)+max(edge,end)*s*1.5)*min(k,1.)); }`,
    })); floor.rotation.x = -Math.PI / 2; floor.position.y = .05; floor.frustumCulled = false; floor.visible = false; floor.renderOrder = 1; scene.add(floor); return { m, u, pos, floor, f };
  }
  // cones: [{ x, z, a, len, half, k, hot, eye }] (eye = a camera, cyan instead of yellow)
  update(px, pz, cones, stashK) {
    this.glow.position.set(px, -pz, 0); this.stash.material.uniforms.k.value = stashK;
    this.fans.forEach((f, n) => {
      const t = cones[n]; f.floor.visible = f.m.visible = !!t && t.k > .01; if (!f.m.visible) return; const u = f.u; u.o.value.set(t.x, t.z); u.d.value.set(Math.sin(t.a), Math.cos(t.a)); u.len.value = t.len; u.ca.value = Math.cos(t.half); u.k.value = t.k;
      t.hot ? u.c.value.setRGB(1, .45, .35) : t.eye ? u.c.value.setRGB(.3, .95, .95) : u.c.value.setRGB(1, .93, .62);
      f.f.s.value = t.eye ? .95 : t.hot ? .42 : .26; t.hot ? f.f.c.value.setRGB(1, .16, .12) : t.eye ? f.f.c.value.setRGB(.05, .62, 1) : f.f.c.value.setRGB(1, .74, .12);
      const p = f.pos, w = t.half + .06; p[0] = t.x; p[1] = -t.z;
      for (let i = 0; i < RAYS; i++) { const a = t.a - w + 2 * w * i / (RAYS - 1), dx = Math.sin(a), dz = Math.cos(a), d = ray(t.x, t.z, dx, dz, t.len) + .25; p[(i + 1) * 3] = t.x + dx * d; p[(i + 1) * 3 + 1] = -(t.z + dz * d); }
      f.m.geometry.attributes.position.needsUpdate = true;
    });
    const cs = this.r.shadowMap.autoUpdate; this.r.shadowMap.autoUpdate = false;
    this.r.setRenderTarget(this.rt); this.r.render(this.scene, this.cam); this.r.setRenderTarget(null); this.r.shadowMap.autoUpdate = cs;
  }
  setStash(x, z) { this.stash.position.set(x, -z, 0); }
}
