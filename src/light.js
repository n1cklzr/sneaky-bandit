// Lamp light, moonlight and the torch are drawn into one small top-down picture.
// Every surface in the game reads its light from that picture: lovely light, almost free on cheap phones.
import * as THREE from 'three';
import { LM, U } from './geo.js';
import { lamps, ray } from './level.js';

const RAYS = 56, W = 288, H = 256;
export class Lights {
  constructor(renderer) {
    this.r = renderer;
    this.rt = new THREE.WebGLRenderTarget(W, H, { depthBuffer: false, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter });
    U.lightMap.value = this.rt.texture;
    this.scene = new THREE.Scene();
    this.cam = new THREE.OrthographicCamera(LM.x0, LM.x0 + LM.w, -LM.z0, -(LM.z0 + LM.h), -10, 10); // x right, y = -z
    const bg = new THREE.Mesh(new THREE.PlaneGeometry(LM.w, LM.h).translate(LM.x0 + LM.w / 2, -(LM.z0 + LM.h / 2), 0), this.bgMat = new THREE.MeshBasicMaterial({ map: this.on = this.bake(1), depthTest: false, depthWrite: false }));
    this.off = this.bake(.1); bg.renderOrder = 0; this.scene.add(bg);
    // torch: a fan of rays that stops at walls. The lit shape is exactly what the owner can see.
    const g = new THREE.BufferGeometry(); this.pos = new Float32Array((RAYS + 1) * 3); g.setAttribute('position', new THREE.BufferAttribute(this.pos, 3));
    const idx = []; for (let i = 1; i < RAYS; i++) idx.push(0, i, i + 1); g.setIndex(idx);
    this.torchU = { o: { value: new THREE.Vector2() }, d: { value: new THREE.Vector2(0, 1) }, len: { value: 7 }, ca: { value: .8 }, k: { value: 0 }, c: { value: new THREE.Color(1, .93, .62) } };
    this.torch = new THREE.Mesh(g, new THREE.ShaderMaterial({
      uniforms: this.torchU, transparent: true, depthTest: false, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor, side: THREE.DoubleSide,
      vertexShader: 'varying vec2 p; void main(){ p=vec2(position.x,-position.y); gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }',
      fragmentShader: `varying vec2 p; uniform vec2 o,d; uniform float len,ca,k; uniform vec3 c; void main(){ vec2 v=p-o; float r=length(v); float a=dot(v/max(r,.001),d);
        float e=max(smoothstep(ca-.012,ca+.05,a),1.-smoothstep(.3,.7,r)); float f=(1.-smoothstep(len*.55,len,r))*.75+.25*(1.-r/len); float ring=.86+.14*sin(r*5.); gl_FragColor=vec4(c*e*f*ring*k*.85,1.); }`,
    }));
    this.torch.frustumCulled = false; this.torch.renderOrder = 1; this.torch.visible = false; this.scene.add(this.torch);
    // gentle glow so the player is always readable
    const glowMat = (r, g, b, s) => new THREE.ShaderMaterial({ transparent: true, depthTest: false, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor, uniforms: { k: { value: 1 } }, vertexShader: 'varying vec2 u; void main(){ u=uv*2.-1.; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }', fragmentShader: `uniform float k; varying vec2 u; void main(){ float a=1.-smoothstep(0.,1.,length(u)); gl_FragColor=vec4(vec3(${r},${g},${b})*a*${s}*k,1.); }` });
    this.glow = new THREE.Mesh(new THREE.PlaneGeometry(7, 7), glowMat('.55', '.62', '.95', '.34')); this.glow.renderOrder = 2; this.scene.add(this.glow);
    this.stash = new THREE.Mesh(new THREE.PlaneGeometry(6.5, 6.5), glowMat('.35', '1.', '.55', '.55')); this.stash.renderOrder = 2; this.scene.add(this.stash);
  }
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
    for (const a of [-9.6, -.2, 8.6]) moon(a, -7.6, .9, 3.4, .95, 0);
    moon(-11.7, 4.6, 3.4, .8, 0, .95); moon(-11.7, -3.2, 3.2, .8, 0, .95);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.NoColorSpace; return t;
  }
  update(px, pz, torch, stashK) {
    this.glow.position.set(px, -pz, 0); this.stash.material.uniforms.k.value = stashK;
    this.torch.visible = torch.k > .01;
    if (this.torch.visible) {
      const u = this.torchU; u.o.value.set(torch.x, torch.z); u.d.value.set(Math.sin(torch.a), Math.cos(torch.a)); u.len.value = torch.len; u.ca.value = Math.cos(torch.half); u.k.value = torch.k; u.c.value.setRGB(1, torch.hot ? .55 : .93, torch.hot ? .4 : .62);
      const p = this.pos, w = torch.half + .06; p[0] = torch.x; p[1] = -torch.z;
      for (let i = 0; i < RAYS; i++) { const a = torch.a - w + 2 * w * i / (RAYS - 1), dx = Math.sin(a), dz = Math.cos(a), d = ray(torch.x, torch.z, dx, dz, torch.len) + .25; p[(i + 1) * 3] = torch.x + dx * d; p[(i + 1) * 3 + 1] = -(torch.z + dz * d); }
      this.torch.geometry.attributes.position.needsUpdate = true;
    }
    const cs = this.r.shadowMap.autoUpdate; this.r.shadowMap.autoUpdate = false;
    this.r.setRenderTarget(this.rt); this.r.render(this.scene, this.cam); this.r.setRenderTarget(null); this.r.shadowMap.autoUpdate = cs;
  }
  setStash(x, z) { this.stash.position.set(x, -z, 0); }
}
