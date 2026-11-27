import * as THREE from 'three';
import { rand, clamp } from './utils.js';

// Rain that comes and goes. Streaks live in a box that follows the camera.
export class Weather {
  constructor(game) {
    this.game = game;
    this.rain = 0;          // current intensity 0..1
    this.target = 0;        // where intensity is heading
    this.nextChange = rand(150, 300);
    this.count = game.quality === 'high' ? 2600 : 1200;
    const pos = new Float32Array(this.count * 6);
    this.offsets = new Float32Array(this.count * 3);
    for (let i = 0; i < this.count; i++) {
      this.offsets[i * 3] = rand(-40, 40);
      this.offsets[i * 3 + 1] = rand(0, 30);
      this.offsets[i * 3 + 2] = rand(-40, 40);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3).setUsage(THREE.DynamicDrawUsage));
    this.mat = new THREE.LineBasicMaterial({ color: '#aac4e0', transparent: true, opacity: 0, depthWrite: false });
    this.lines = new THREE.LineSegments(geo, this.mat);
    this.lines.frustumCulled = false;
    this.lines.visible = false;
    game.scene.add(this.lines);
  }
  setRain(v) { this.target = v; this.rain = v; }
  update(dt) {
    const g = this.game;
    this.nextChange -= dt;
    if (this.nextChange <= 0) {
      // roughly a third of the time it rains
      this.target = Math.random() < 0.35 ? rand(0.5, 1) : 0;
      this.nextChange = this.target > 0 ? rand(90, 200) : rand(180, 400);
      if (this.target > 0 && g.started) g.hud.popup('Rain rolling in');
    }
    this.rain += clamp(this.target - this.rain, -dt * 0.08, dt * 0.08);
    const r = this.rain;
    this.lines.visible = r > 0.02;
    this.mat.opacity = r * 0.45;
    if (this.lines.visible) {
      const cam = g.camera.position;
      const pos = this.lines.geometry.attributes.position.array;
      const fall = 26 * dt;
      const n = Math.floor(this.count * r);
      for (let i = 0; i < this.count; i++) {
        const k = i * 3;
        this.offsets[k + 1] -= fall;
        if (this.offsets[k + 1] < -6) this.offsets[k + 1] += 36;
        const x = cam.x + this.offsets[k], y = cam.y + this.offsets[k + 1], z = cam.z + this.offsets[k + 2];
        const o = i * 6;
        if (i < n) { pos[o] = x; pos[o + 1] = y; pos[o + 2] = z; pos[o + 3] = x + 0.08; pos[o + 4] = y + 0.9; pos[o + 5] = z + 0.05; }
        else pos.fill(0, o, o + 6);
      }
      this.lines.geometry.attributes.position.needsUpdate = true;
    }
    // grey out the sky and pull the fog in
    const f = g.scene.fog;
    const high = g.quality === 'high';
    f.near = (high ? 180 : 120) * (1 - r * 0.6);
    f.far = (high ? 700 : 450) * (1 - r * 0.55);
    if (r > 0.01) {
      const grey = new THREE.Color('#5c6670').multiplyScalar(1 - g.nightFactor * 0.8);
      f.color.lerp(grey, r * 0.8);
      g.skyU.top.value.lerp(grey, r * 0.85);
      g.skyU.horizon.value.lerp(grey, r * 0.85);
      g.sun.intensity *= 1 - r * 0.7;
    }
    g.audio.setRain && g.audio.setRain(r);
  }
}
