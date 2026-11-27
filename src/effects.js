import * as THREE from 'three';
import { rand } from './utils.js';

class Pool {
  constructor(scene, max, geo, material) {
    this.max = max;
    this.mesh = new THREE.InstancedMesh(geo, material, max);
    this.mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.mesh.frustumCulled = false;
    this.mesh.count = max;
    const col = new THREE.Color(1, 1, 1);
    for (let i = 0; i < max; i++) this.mesh.setColorAt(i, col);
    this.p = new Float32Array(max * 3);
    this.v = new Float32Array(max * 3);
    this.life = new Float32Array(max);
    this.maxLife = new Float32Array(max);
    this.size = new Float32Array(max);
    this.grow = new Float32Array(max);
    this.grav = new Float32Array(max);
    this.drag = new Float32Array(max);
    this.next = 0;
    this.m4 = new THREE.Matrix4();
    this.zero = new THREE.Matrix4().makeScale(0, 0, 0);
    for (let i = 0; i < max; i++) this.mesh.setMatrixAt(i, this.zero);
    scene.add(this.mesh);
    this.tmpC = new THREE.Color();
  }
  spawn(x, y, z, vx, vy, vz, life, size, grow, grav, color, drag = 0) {
    const i = this.next; this.next = (this.next + 1) % this.max;
    this.p[i * 3] = x; this.p[i * 3 + 1] = y; this.p[i * 3 + 2] = z;
    this.v[i * 3] = vx; this.v[i * 3 + 1] = vy; this.v[i * 3 + 2] = vz;
    this.life[i] = life; this.maxLife[i] = life;
    this.size[i] = size; this.grow[i] = grow; this.grav[i] = grav; this.drag[i] = drag;
    this.mesh.setColorAt(i, this.tmpC.set(color));
    this.mesh.instanceColor.needsUpdate = true;
  }
  update(dt) {
    const m4 = this.m4;
    let any = false;
    for (let i = 0; i < this.max; i++) {
      if (this.life[i] <= 0) continue;
      any = true;
      this.life[i] -= dt;
      if (this.life[i] <= 0) { this.mesh.setMatrixAt(i, this.zero); continue; }
      const k = i * 3;
      const dr = Math.exp(-this.drag[i] * dt);
      this.v[k] *= dr; this.v[k + 1] = this.v[k + 1] * dr - this.grav[i] * dt; this.v[k + 2] *= dr;
      this.p[k] += this.v[k] * dt; this.p[k + 1] += this.v[k + 1] * dt; this.p[k + 2] += this.v[k + 2] * dt;
      const t = 1 - this.life[i] / this.maxLife[i];
      let s = this.size[i] + this.grow[i] * t;
      s *= Math.min(1, (1 - t) * 3); // fade by shrinking at the end
      m4.makeScale(s, s, s);
      m4.setPosition(this.p[k], this.p[k + 1], this.p[k + 2]);
      this.mesh.setMatrixAt(i, m4);
    }
    if (any) this.mesh.instanceMatrix.needsUpdate = true;
  }
}

export class Effects {
  constructor(scene, glowTex) {
    this.scene = scene;
    const sphere = new THREE.IcosahedronGeometry(0.5, 0);
    const smooth = new THREE.IcosahedronGeometry(0.5, 2);
    this.add = new Pool(scene, 500, sphere, new THREE.MeshBasicMaterial({ blending: THREE.AdditiveBlending, transparent: true, depthWrite: false, opacity: 0.95 }));
    this.norm = new Pool(scene, 700, sphere, new THREE.MeshLambertMaterial({ transparent: true, opacity: 0.75, depthWrite: false }));
    this.solid = new Pool(scene, 300, new THREE.BoxGeometry(0.5, 0.5, 0.5), new THREE.MeshLambertMaterial({}));
    this.big = new Pool(scene, 24, smooth, new THREE.MeshBasicMaterial({ blending: THREE.AdditiveBlending, transparent: true, depthWrite: false, opacity: 0.55 }));
    // tracers
    this.tMax = 64;
    const tg = new THREE.BufferGeometry();
    this.tPos = new Float32Array(this.tMax * 6);
    this.tCol = new Float32Array(this.tMax * 6);
    tg.setAttribute('position', new THREE.BufferAttribute(this.tPos, 3).setUsage(THREE.DynamicDrawUsage));
    tg.setAttribute('color', new THREE.BufferAttribute(this.tCol, 3).setUsage(THREE.DynamicDrawUsage));
    this.tLife = new Float32Array(this.tMax);
    this.tNext = 0;
    this.tracers = new THREE.LineSegments(tg, new THREE.LineBasicMaterial({ vertexColors: true, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false }));
    this.tracers.frustumCulled = false;
    scene.add(this.tracers);
    // explosion light
    this.light = new THREE.PointLight('#ffaa55', 0, 60, 1.5);
    scene.add(this.light);
    this.lightT = 0;
    this.flashLight = new THREE.PointLight('#ffd27a', 0, 14, 2);
    scene.add(this.flashLight);
  }
  tracer(x0, y0, z0, x1, y1, z1, color = [1, 0.85, 0.5]) {
    const i = this.tNext; this.tNext = (this.tNext + 1) % this.tMax;
    this.tPos.set([x0, y0, z0, x1, y1, z1], i * 6);
    this.tCol.set([color[0], color[1], color[2], color[0] * 0.4, color[1] * 0.4, color[2] * 0.4], i * 6);
    this.tLife[i] = 0.07;
  }
  flash(x, y, z) {
    this.add.spawn(x, y, z, 0, 0, 0, 0.06, 0.45, 0.2, 0, '#ffd27a');
    this.flashLight.position.set(x, y, z);
    this.flashLight.intensity = 30;
  }
  impact(x, y, z) {
    for (let i = 0; i < 4; i++) this.add.spawn(x, y, z, rand(-3, 3), rand(0, 4), rand(-3, 3), 0.2, 0.1, -0.05, 12, '#ffcc66');
    this.norm.spawn(x, y, z, 0, 0.5, 0, 0.5, 0.25, 0.4, 0, '#999');
  }
  blood(x, y, z, n = 6) {
    for (let i = 0; i < n; i++) this.norm.spawn(x, y, z, rand(-2, 2), rand(0, 3), rand(-2, 2), 0.5, 0.18, 0, 12, '#8a0a0a');
  }
  sparks(x, y, z, n = 10) {
    for (let i = 0; i < n; i++) this.add.spawn(x, y, z, rand(-6, 6), rand(1, 6), rand(-6, 6), 0.35, 0.09, 0, 15, '#ffb84d');
  }
  smoke(x, y, z, dark = 0.6) {
    const c = new THREE.Color().setScalar(dark * 0.5 + 0.1);
    this.norm.spawn(x, y, z, rand(-0.4, 0.4), rand(1.5, 2.5), rand(-0.4, 0.4), 2.2, 0.5, 2.2, -0.3, c, 0.5);
  }
  fire(x, y, z) {
    this.add.spawn(x, y, z, rand(-0.5, 0.5), rand(2, 4), rand(-0.5, 0.5), 0.6, 0.9, -0.5, -1, Math.random() < 0.5 ? '#ff7a1a' : '#ffbf3a');
    if (Math.random() < 0.3) this.smoke(x, y + 1, z, 0.15);
  }
  fireSmall(x, y, z) {
    this.add.spawn(x, y, z, 0, 0, 0, 0.12, 0.35, -0.2, 0, '#ffb04a');
  }
  splash(x, y, z) {
    for (let i = 0; i < 30; i++) this.norm.spawn(x + rand(-1.5, 1.5), y, z + rand(-1.5, 1.5), rand(-3, 3), rand(4, 9), rand(-3, 3), 1.2, 0.3, 0, 18, '#e8f6ff');
  }
  money(x, y, z) {
    for (let i = 0; i < 6; i++) this.add.spawn(x, y, z, rand(-1.5, 1.5), rand(2, 4), rand(-1.5, 1.5), 0.6, 0.15, 0, 9, '#4dff88');
  }
  explosion(x, y, z, r = 6) {
    this.big.spawn(x, y, z, 0, 0, 0, 0.3, r * 0.5, r * 1.2, 0, '#ffb35a');
    this.big.spawn(x, y + 0.5, z, 0, 2, 0, 0.5, r * 0.3, r * 0.9, 0, '#ff6a1a');
    for (let i = 0; i < 40; i++) {
      this.add.spawn(x, y, z, rand(-1, 1) * r * 2, rand(0, 1.5) * r * 1.5, rand(-1, 1) * r * 2, rand(0.5, 1.1), rand(0.8, 1.6), 1.5, 2, Math.random() < 0.5 ? '#ff6a00' : '#ffc23a', 3);
    }
    for (let i = 0; i < 26; i++) {
      this.norm.spawn(x + rand(-1, 1), y + rand(0, 2), z + rand(-1, 1), rand(-4, 4), rand(2, 7), rand(-4, 4), rand(2.5, 4.5), 1.2, 4, -0.4, new THREE.Color().setScalar(rand(0.08, 0.25)), 1.2);
    }
    for (let i = 0; i < 14; i++) {
      this.solid.spawn(x, y + 0.5, z, rand(-12, 12), rand(6, 16), rand(-12, 12), rand(1, 2), rand(0.2, 0.5), 0, 22, '#2a2a2a');
    }
    this.light.position.set(x, y + 2, z);
    this.light.intensity = 400;
    this.lightT = 0.6;
  }
  update(dt) {
    this.add.update(dt); this.norm.update(dt); this.solid.update(dt); this.big.update(dt);
    let dirty = false;
    for (let i = 0; i < this.tMax; i++) {
      if (this.tLife[i] <= 0) continue;
      this.tLife[i] -= dt; dirty = true;
      if (this.tLife[i] <= 0) this.tPos.fill(0, i * 6, i * 6 + 6);
    }
    if (dirty) { this.tracers.geometry.attributes.position.needsUpdate = true; this.tracers.geometry.attributes.color.needsUpdate = true; }
    if (this.lightT > 0) { this.lightT -= dt; this.light.intensity = Math.max(0, this.lightT / 0.6) * 400; }
    this.flashLight.intensity *= Math.exp(-dt * 40);
  }
}
