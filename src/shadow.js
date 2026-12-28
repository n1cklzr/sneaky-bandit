// Shadows, in two parts. The house never moves, so its shadow is drawn once when you arrive.
// Only the raccoon, guards, dogs and loot are drawn again every frame. On "Low" those get simple round shadows instead.
import * as THREE from 'three';
import { LM, U, quality } from './geo.js';

const MAX = 60, half = new THREE.Matrix4().set(.5, 0, 0, .5, 0, .5, 0, .5, 0, 0, .5, .5, 0, 0, 0, 1), _d = new THREE.Object3D();
export class Shadows {
  constructor(renderer, scene) {
    this.r = renderer; this.scene = scene; this.mat = new THREE.ShaderMaterial({ side: THREE.BackSide, colorWrite: false, vertexShader: 'void main(){ gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }', fragmentShader: 'void main(){ gl_FragColor=vec4(1.); }' });
    this.sCam = new THREE.Camera(); this.sCam.layers.set(2); this.dCam = new THREE.Camera(); this.dCam.layers.set(1);
    const g = new THREE.PlaneGeometry(2, 2).rotateX(-Math.PI / 2); this.blobs = new THREE.InstancedMesh(g, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2, vertexShader: 'varying vec2 u; void main(){ u=uv*2.-1.; gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.); }', fragmentShader: 'varying vec2 u; void main(){ gl_FragColor=vec4(.07,.04,.16,.5*(1.-smoothstep(.35,1.,length(u)))); }' }), MAX); this.blobs.frustumCulled = false; this.blobs.count = 0; this.blobs.renderOrder = -1; scene.add(this.blobs);
    this.size();
  }
  target(n) { const t = new THREE.WebGLRenderTarget(n, n, { format: THREE.RedFormat, depthBuffer: true }); const d = t.depthTexture = new THREE.DepthTexture(n, n, THREE.UnsignedIntType); d.compareFunction = THREE.LessEqualCompare; d.minFilter = d.magFilter = THREE.LinearFilter; return t; }
  size() { // sizes that fit the chosen quality
    const q = quality.value, a = q ? 2048 : 1024, b = q > 1 ? 1024 : 512; if (this.sT?.width !== a) { this.sT?.dispose(); this.sT = this.target(a); U.sMap.value = this.sT.depthTexture; U.sPx.value = 1 / a; } if (this.dT?.width !== b) { this.dT?.dispose(); this.dT = this.target(b); U.dMap.value = this.dT.depthTexture; U.dPx.value = 1 / b; } this.dirty = true;
  }
  draw(cam, target) { const r = this.r, s = this.scene, m = s.overrideMaterial; s.overrideMaterial = this.mat; r.setRenderTarget(target); r.clear(); r.render(s, cam); r.setRenderTarget(null); s.overrideMaterial = m; }
  // Looks along the moonlight, but keeps the picture lined up with the walls: straight shadow edges stay perfectly straight.
  aim(cam, out, x, z, w, h) {
    const d = U.moonDir.value, kx = d.x / d.y, kz = d.z / d.y, y0 = 6, H = 7; cam.projectionMatrix.set(1 / w, -kx / w, 0, -x / w, 0, kz / h, -1 / h, z / h, 0, -1 / H, 0, y0 / H, 0, 0, 0, 1); cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert(); out.value.multiplyMatrices(half, cam.projectionMatrix);
  }
  setMoon(x, y, z) { U.moonDir.value.set(x, y, z).normalize(); this.aim(this.sCam, U.sMat, LM.x0 + LM.w / 2, LM.z0 + LM.h / 2, LM.w / 2, LM.h / 2); this.dirty = true; } // where the moon stands
  update(x, z, list) {
    const q = quality.value, r = this.r, clear = r.getClearColor(_c), alpha = r.getClearAlpha(); if (this.dirty) { this.dirty = false; this.draw(this.sCam, this.sT); }
    if (q > 0) { // follows the player in whole pixels, so shadows never shimmer
      const c = this.dCam, W = 12, H = 10, n = this.dT.width / 2, sx = W / n, sz = H / n; this.aim(c, U.dMat, Math.round(x / sx) * sx, Math.round(z / sz) * sz, W, H); this.draw(c, this.dT); this.blobs.count = 0;
    } else { let n = 0; for (const o of list) { if (n >= MAX) break; _d.position.set(o.x, o.y + .03, o.z); _d.scale.set(o.r, 1, o.r * .8); _d.updateMatrix(); this.blobs.setMatrixAt(n++, _d.matrix); } this.blobs.count = n; this.blobs.instanceMatrix.needsUpdate = true; }
    r.setClearColor(clear, alpha);
  }
}
const _c = new THREE.Color();
