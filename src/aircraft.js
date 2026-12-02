import * as THREE from 'three';
import { clamp, angleDiff } from './utils.js';
import { WATER_Y } from './world.js';
import { traceShot } from './weapons.js';

// Arcade flight models for the airport's planes and helicopter.
export const AIR_SPECS = {
  skylark: { name: 'Skylark', kind: 'plane', len: 8.2, wid: 11, hgt: 2.6, mass: 1100, thrust: 15, drag: 0.0036, stall: 21, rotate: 25, pitchRate: 0.7, rollRate: 1.9, health: 700, seat: [0, 0.35, 1.0], color: '#f4f4f4', trim: '#d4141e' },
  vortex: { name: 'Vortex Jet', kind: 'plane', len: 13, wid: 9, hgt: 3.4, mass: 9000, thrust: 44, drag: 0.0017, stall: 40, rotate: 50, pitchRate: 1.1, rollRate: 3.2, health: 1000, seat: [0, 0.65, 2.4], color: '#4a525c', trim: '#ff7a1a', guns: [[-1.1, 1.3, 2.8], [1.1, 1.3, 2.8]], missiles: [[-3.4, 1.15, -2.5], [3.4, 1.15, -2.5]], missileAmmo: 16 },
  albatross: { name: 'Albatross Cargo', kind: 'plane', len: 30, wid: 34, hgt: 9, mass: 40000, thrust: 17, drag: 0.0012, stall: 46, rotate: 58, pitchRate: 0.38, rollRate: 0.8, health: 3200, seat: [0.6, 1.6, 12.5], color: '#f2f2f2', trim: '#1d4f9a' },
  hornet: { name: 'Hornet Heli', kind: 'heli', len: 11, wid: 2.4, hgt: 3.3, mass: 2500, health: 900, seat: [0.45, -0.1, 1.5], color: '#1f2a44', trim: '#ffd23d', guns: [[0, 0.75, 2.4]], missiles: [[-1.3, 1.0, 0.2], [1.3, 1.0, 0.2]], missileAmmo: 12 },
};

const physical = (color) => new THREE.MeshPhysicalMaterial({ color, metalness: 0.5, roughness: 0.3, clearcoat: 1, clearcoatRoughness: 0.08 });
const MAT = {
  glass: new THREE.MeshPhysicalMaterial({ color: '#0b1218', metalness: 0.3, roughness: 0.03, envMapIntensity: 1.8 }),
  dark: new THREE.MeshStandardMaterial({ color: '#1c1d1f', roughness: 0.6, metalness: 0.3 }),
  metal: new THREE.MeshStandardMaterial({ color: '#b8bcc0', metalness: 1, roughness: 0.3 }),
  tire: new THREE.MeshStandardMaterial({ color: '#141414', roughness: 0.9 }),
  glow: new THREE.MeshBasicMaterial({ color: new THREE.Color(3, 1.4, 0.4), transparent: true, opacity: 0.9, blending: THREE.AdditiveBlending, depthWrite: false }),
  red: new THREE.MeshBasicMaterial({ color: new THREE.Color(3, 0.1, 0.1) }),
  green: new THREE.MeshBasicMaterial({ color: new THREE.Color(0.1, 3, 0.2) }),
  burnt: new THREE.MeshStandardMaterial({ color: '#141414', roughness: 1 }),
};

// Lathe a round fuselage from [radius, z] pairs (tail -> nose) along +z.
function fuselage(profile, segs = 18) {
  const g = new THREE.LatheGeometry(profile.map(([r, z]) => new THREE.Vector2(r, z)), segs);
  g.rotateX(Math.PI / 2); // lathe axis y -> z, nose towards +z
  g.computeVertexNormals();
  return g;
}
// Flat planform (x across, z forward) extruded downwards.
function planform(pts, thick) {
  const shape = new THREE.Shape(pts.map(([x, z]) => new THREE.Vector2(x, z)));
  const g = new THREE.ExtrudeGeometry(shape, { depth: thick, bevelEnabled: true, bevelThickness: thick * 0.3, bevelSize: thick * 0.4, bevelSegments: 1 });
  g.rotateX(Math.PI / 2); // planform y -> forward z, thickness downwards
  return g;
}

function buildModel(type) {
  const s = AIR_SPECS[type];
  const g = new THREE.Group();
  const body = new THREE.Group(); g.add(body);
  const paint = physical(s.color), trim = physical(s.trim);
  const parts = { body, paintMeshes: [], spinners: [], burner: null, rotor: null, tailRotor: null, wheels: [] };
  const add = (geo, mat, x = 0, y = 0, z = 0, parent = body) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = true; parent.add(m); if (mat === paint || mat === trim) parts.paintMeshes.push(m); return m; };
  const gear = (x, z, r, len) => {
    add(new THREE.CylinderGeometry(0.06, 0.06, len, 6), MAT.metal, x, -len / 2, z);
    add(new THREE.CylinderGeometry(r, r, r * 0.8, 12).rotateZ(Math.PI / 2), MAT.tire, x, -len, z);
  };
  if (type === 'skylark') {
    const L = s.len;
    add(fuselage([[0.02, -L / 2], [0.22, -L / 2 + 0.4], [0.42, -1.2], [0.62, 0.6], [0.66, 1.8], [0.55, L / 2 - 0.7], [0.32, L / 2 - 0.15], [0.02, L / 2]]), paint, 0, 0.9, 0);
    add(new THREE.SphereGeometry(0.6, 16, 10).scale(0.95, 0.75, 1.9), MAT.glass, 0, 1.3, 1.0);
    add(new THREE.BoxGeometry(11, 0.16, 1.55), paint, 0, 1.62, 0.9);
    add(new THREE.BoxGeometry(1.2, 0.17, 1.56), trim, 5.0, 1.62, 0.9); add(new THREE.BoxGeometry(1.2, 0.17, 1.56), trim, -5.0, 1.62, 0.9);
    add(new THREE.BoxGeometry(0.1, 1.5, 1.2), trim, 0, 1.8, -L / 2 + 0.8);
    add(new THREE.BoxGeometry(3.6, 0.1, 0.9), paint, 0, 1.05, -L / 2 + 0.7);
    add(new THREE.BoxGeometry(1.36, 0.08, L * 0.7), trim, 0, 0.95, 0.3).scale.set(1, 1, 1);
    const prop = new THREE.Group(); prop.position.set(0, 0.9, L / 2 + 0.05); body.add(prop);
    add(new THREE.ConeGeometry(0.25, 0.5, 12).rotateX(Math.PI / 2), MAT.metal, 0, 0, 0.1, prop);
    add(new THREE.BoxGeometry(0.16, 2.1, 0.06), MAT.dark, 0, 0, 0, prop);
    parts.spinners.push(prop);
    gear(1.1, 1.4, 0.28, 0.6); gear(-1.1, 1.4, 0.28, 0.6); gear(0, -L / 2 + 0.9, 0.18, 0.4);
    for (const m of body.children) m.position.y += 0.15;
  } else if (type === 'vortex') {
    const L = s.len;
    add(fuselage([[0.05, -L / 2], [0.7, -L / 2 + 0.4], [0.85, -2.5], [0.9, 0.5], [0.78, 3], [0.45, 5], [0.04, L / 2]]), paint, 0, 1.4, 0);
    add(new THREE.SphereGeometry(0.55, 16, 10).scale(0.9, 0.8, 2.4), MAT.glass, 0, 2.05, 2.4);
    add(planform([[-0.6, 2.2], [-4.5, -3.4], [-4.5, -4.6], [4.5, -4.6], [4.5, -3.4], [0.6, 2.2]], 0.16), paint, 0, 1.3, 0);
    for (const sx of [-1, 1]) {
      const f = add(new THREE.BoxGeometry(0.12, 2.0, 1.8), trim, sx * 1.0, 2.6, -L / 2 + 1.4); f.rotation.z = sx * 0.35;
    }
    add(new THREE.BoxGeometry(4.2, 0.1, 1.1), paint, 0, 1.4, -L / 2 + 0.8);
    add(new THREE.CylinderGeometry(0.5, 0.45, 1.0, 14).rotateX(Math.PI / 2), MAT.dark, 0, 1.4, -L / 2 - 0.1);
    parts.burner = add(new THREE.ConeGeometry(0.45, 3, 12).rotateX(-Math.PI / 2), MAT.glow, 0, 1.4, -L / 2 - 1.9);
    gear(1.3, -1, 0.32, 0.9); gear(-1.3, -1, 0.32, 0.9); gear(0, 3.5, 0.24, 0.9);
    for (const m of body.children) m.position.y += 0.25;
  } else if (type === 'albatross') {
    const L = s.len;
    add(fuselage([[0.1, -L / 2], [1.1, -L / 2 + 2], [2.2, -7], [2.4, 0], [2.3, 9], [1.6, L / 2 - 1.5], [0.4, L / 2]], 20), paint, 0, 3.6, 0);
    add(new THREE.BoxGeometry(2.2, 0.7, 1.2), MAT.glass, 0, 4.9, L / 2 - 2.2);
    add(new THREE.BoxGeometry(34, 0.5, 4.2), paint, 0, 5.6, 1.5);
    for (const ex of [-11, -5.5, 5.5, 11]) {
      add(new THREE.CylinderGeometry(0.75, 0.6, 3.6, 14).rotateX(Math.PI / 2), paint, ex, 5.0, 2.6);
      const prop = new THREE.Group(); prop.position.set(ex, 5.0, 4.5); body.add(prop);
      add(new THREE.BoxGeometry(0.22, 3.6, 0.08), MAT.dark, 0, 0, 0, prop);
      parts.spinners.push(prop);
    }
    add(new THREE.BoxGeometry(0.3, 6.5, 4.2), trim, 0, 8.2, -L / 2 + 2.5);
    add(new THREE.BoxGeometry(11, 0.3, 2.8), trim, 0, 11.3, -L / 2 + 2.2);
    add(new THREE.BoxGeometry(4.9, 0.3, L * 0.86), trim, 0, 3.0, 0);
    gear(2.2, 0, 0.6, 1.6); gear(-2.2, 0, 0.6, 1.6); gear(2.2, -2, 0.6, 1.6); gear(-2.2, -2, 0.6, 1.6); gear(0, L / 2 - 4, 0.45, 1.6);
    for (const m of body.children) m.position.y += 0.5;
  } else {
    // helicopter
    add(fuselage([[0.1, -2.2], [0.9, -1.8], [1.15, -0.2], [1.1, 1.2], [0.8, 2.2], [0.1, 2.6]]), paint, 0, 1.5, 0);
    add(new THREE.SphereGeometry(1.05, 16, 10, 0, Math.PI * 2, 0, Math.PI * 0.6).scale(0.95, 0.85, 1.25), MAT.glass, 0, 1.55, 1.25).rotation.x = Math.PI / 2.2;
    add(new THREE.CylinderGeometry(0.22, 0.35, 5.5, 10).rotateX(Math.PI / 2), paint, 0, 1.75, -4.4);
    add(new THREE.BoxGeometry(0.12, 1.5, 0.9), trim, 0, 2.3, -7.0);
    add(new THREE.BoxGeometry(1.8, 0.1, 0.6), trim, 0, 1.8, -6.6);
    add(new THREE.BoxGeometry(2.3, 0.12, 2.6), trim, 0, 1.0, 0.0);
    add(new THREE.CylinderGeometry(0.18, 0.25, 0.6, 10), MAT.dark, 0, 2.85, 0);
    for (const sx of [-0.85, 0.85]) {
      add(new THREE.CylinderGeometry(0.06, 0.06, 3.6, 6).rotateX(Math.PI / 2), MAT.metal, sx, 0.05, 0.2);
      for (const sz of [-0.8, 1.0]) add(new THREE.CylinderGeometry(0.05, 0.05, 0.75, 6), MAT.metal, sx, 0.4, sz);
    }
    const rotor = new THREE.Group(); rotor.position.set(0, 3.15, 0); body.add(rotor);
    add(new THREE.BoxGeometry(10.5, 0.07, 0.35), MAT.dark, 0, 0, 0, rotor);
    add(new THREE.BoxGeometry(0.35, 0.07, 10.5), MAT.dark, 0, 0, 0, rotor);
    parts.rotor = rotor;
    const tr = new THREE.Group(); tr.position.set(0.18, 2.3, -7.0); body.add(tr);
    add(new THREE.BoxGeometry(0.05, 1.6, 0.18), MAT.dark, 0, 0, 0, tr);
    parts.tailRotor = tr;
  }
  // nav lights
  const half = s.wid / 2;
  if (s.kind === 'plane') {
    const y = type === 'albatross' ? 6.1 : type === 'skylark' ? 1.77 : 1.6;
    add(new THREE.SphereGeometry(0.12, 6, 4), MAT.red, -half + 0.1, y, type === 'vortex' ? -4.4 : 0.9);
    add(new THREE.SphereGeometry(0.12, 6, 4), MAT.green, half - 0.1, y, type === 'vortex' ? -4.4 : 0.9);
  }
  return { group: g, parts };
}

let nid = 90000;
export class Aircraft {
  constructor(game, type, x, z, h) {
    this.id = nid++;
    this.game = game; this.type = type; this.isAircraft = true;
    this.spec = AIR_SPECS[type];
    const { group, parts } = buildModel(type);
    this.model = group; this.parts = parts;
    game.scene.add(group);
    this.x = x; this.z = z; this.h = h;
    this.y = game.world.groundHeight(x, z);
    this.vx = this.vy = this.vz = 0;
    this.v = 0; this.pitch = 0; this.roll = 0; this.thr = 0; this.spin = 0;
    this.forwardSpeed = 0; this.lateralSpeed = 0; this.steerAngle = 0;
    this.ctl = { throttle: 0, pitch: 0, roll: 0, lift: 0, steer: 0, handbrake: 0 };
    this.health = this.spec.health; this.maxHealth = this.spec.health;
    this.driver = null; this.dead = false; this.persistent = true; this.grounded = true;
    this.sinking = 0; this.airTime = 0; this.radius = Math.max(this.spec.len, this.spec.wid) / 2;
    this.rotorSpin = 0; this.burnTimer = -1;
    this.seat = this.spec.seat;
    this.missileAmmo = this.spec.missileAmmo;
    this.parts.tails = [];
    this.syncModel(0);
  }
  get speed() { return Math.hypot(this.vx, this.vz); }
  get altitude() { return this.y - this.game.world.groundHeight(this.x, this.z, this.y); }
  circles() {
    const r = Math.min(1.6, this.spec.wid / 2);
    const fx = Math.sin(this.h), fz = Math.cos(this.h), d = this.spec.len * 0.3;
    return [
      { x: this.x + fx * d, z: this.z + fz * d, r, ox: fx * d, oz: fz * d },
      { x: this.x - fx * d, z: this.z - fz * d, r, ox: -fx * d, oz: -fz * d },
    ];
  }
  damage(amount, source) {
    if (this.dead) return;
    const net = this.game.net;
    if (this.netPuppet) { if (source === 'player' && net && !net.mute) net.send({ t: 'hit', k: 'v', id: this.netId, a: amount }); return; }
    if (this.remoteDriven) { if (source !== undefined && net) net.send({ t: 'vdmg', id: net.idOf(this), a: amount }); return; }
    this.health -= amount;
    if (source === 'player') this.lastAttacker = 'player';
    if (this.health <= 0) { this.health = 0; this.burnTimer = this.grounded ? 3 : 0.01; }
  }
  onImpact(imp) { this.damage(imp * imp * 0.5); if (imp > 8) this.game.effects.sparks(this.x, this.y + 1, this.z, 10); }
  explode() {
    if (this.exploded) return;
    this.dead = true; this.exploded = true; this.health = 0;
    for (const m of this.parts.paintMeshes) m.material = MAT.burnt;
    if (this.parts.burner) this.parts.burner.visible = false;
    this.game.explosion(this.x, this.y + 1, this.z, this.spec.kind === 'heli' ? 9 : Math.min(14, 6 + this.spec.len * 0.25), 300, this.lastAttacker || null, this);
    this.v = 0; this.vx *= 0.3; this.vz *= 0.3;
  }
  crash() { this.damage(this.maxHealth * 2); this.explode(); }

  update(dt) {
    const w = this.game.world;
    const c = this.dead || !this.driver ? { throttle: -1, pitch: 0, roll: 0, lift: -1 } : this.ctl;
    const ground = w.groundHeight(this.x, this.z, this.y);
    const onGround = this.y <= ground + 0.06;
    this.grounded = onGround;
    if (this.burnTimer >= 0 && !this.exploded) {
      this.burnTimer -= dt;
      this.game.effects.fire(this.x, this.y + 1.5, this.z);
      if (this.burnTimer <= 0) this.explode();
    }
    if (this.dead) {
      // wreck falls and settles
      if (!onGround) { this.vy -= 20 * dt; this.y += this.vy * dt; this.x += this.vx * dt; this.z += this.vz * dt; }
      if (this.y < ground) { this.y = ground; this.vy = 0; this.vx *= 0.5; this.vz *= 0.5; }
      if (w.isWater(this.x, this.z) && this.y < WATER_Y) this.sinking += dt;
      this.syncModel(dt);
      return;
    }
    if (this.spec.missiles && this.missileAmmo < this.spec.missileAmmo) { this.rearm = (this.rearm || 0) + dt; if (this.rearm > 6) { this.rearm = 0; this.missileAmmo++; } }
    if (this.spec.kind === 'heli') this.updateHeli(dt, c, ground, onGround);
    else this.updatePlane(dt, c, ground, onGround);
    // hit buildings / terrain hard -> crash
    for (const col of w.query(this.x, this.z, 2.5)) {
      if (this.y + 0.5 > col.maxY || this.y + this.spec.hgt * 0.6 < col.minY) continue;
      if (this.x > col.minX - 1 && this.x < col.maxX + 1 && this.z > col.minZ - 1 && this.z < col.maxZ + 1) {
        const sp = Math.hypot(this.vx, this.vy, this.vz);
        if (sp > 12) { this.crash(); return; }
        // gentle bump: push back the way we came
        this.x -= this.vx * dt * 2; this.z -= this.vz * dt * 2; this.vx *= -0.2; this.vz *= -0.2; this.v *= 0.2;
      }
    }
    if (w.isWater(this.x, this.z) && this.y < WATER_Y + 0.6) { this.game.effects.splash(this.x, WATER_Y, this.z); this.crash(); this.sinking = 0.1; }
    this.syncModel(dt);
  }

  updatePlane(dt, c, ground, onGround) {
    const S = this.spec;
    this.thr = clamp(this.thr + c.throttle * 0.55 * dt, 0, 1);
    let v = this.v;
    if (onGround) {
      this.airTime = 0;
      this.roll *= Math.exp(-6 * dt);
      v += (S.thrust * this.thr - S.drag * v * v - (v > 0.1 ? 1.0 : 0)) * dt;
      if (c.throttle < 0 && this.thr === 0) v -= 9 * dt; // wheel brakes
      v = Math.max(0, v);
      this.h -= c.roll * 0.75 * Math.min(1, v / 6) * dt;
      const want = v > S.rotate && c.pitch > 0.2 ? 0.22 : 0;
      this.pitch += (want - this.pitch) * Math.min(1, 2.2 * dt);
    } else {
      this.airTime += dt;
      if (c.roll) this.roll += c.roll * S.rollRate * dt; else this.roll *= Math.exp(-1.1 * dt);
      this.roll = clamp(this.roll, -1.35, 1.35);
      const auth = clamp(v / S.stall, 0.15, 1);
      this.pitch += c.pitch * S.pitchRate * auth * dt;
      if (!c.pitch) this.pitch *= Math.exp(-0.35 * dt); // gentle hands-off levelling
      if (v < S.stall) this.pitch -= ((S.stall - v) / S.stall) * 1.1 * dt; // stall: nose drops
      this.pitch = clamp(this.pitch, -1.0, 0.95);
      this.h -= (9.8 * Math.tan(this.roll)) / Math.max(v, 18) * dt * 1.15;
      // climbing costs a lot of speed (arcade stand-in for induced drag); diving gains it
      const grav = this.pitch > 0 ? 2.4 : 1.2;
      v += (S.thrust * this.thr - S.drag * v * v - 9.8 * grav * Math.sin(this.pitch)) * dt;
      v = Math.max(0, v);
    }
    this.v = v;
    const cp = Math.cos(this.pitch);
    this.vx = Math.sin(this.h) * cp * v; this.vz = Math.cos(this.h) * cp * v; this.vy = Math.sin(this.pitch) * v;
    if (!onGround && v < S.stall) this.vy -= (S.stall - v) * 0.7;
    if (onGround && this.vy < 0) this.vy = 0;
    this.x += this.vx * dt; this.y += this.vy * dt; this.z += this.vz * dt;
    const g2 = this.game.world.groundHeight(this.x, this.z, this.y);
    if (onGround && this.y < g2 + 0.25 && !(this.pitch > 0.12 && v > S.rotate)) this.y = g2;
    else if (this.y < g2) {
      // touchdown
      if (this.vy < -7.5 || Math.abs(this.roll) > 0.55 || this.pitch < -0.3) { this.y = g2; this.crash(); return; }
      this.y = g2; this.pitch = Math.max(0, this.pitch * 0.3); this.roll = 0;
    }
    this.forwardSpeed = v;
  }

  updateHeli(dt, c, ground, onGround) {
    this.rotorSpin = Math.min(1, this.rotorSpin + dt * 0.5);
    const power = this.rotorSpin;
    // yaw
    this.h -= c.roll * 1.5 * dt;
    // tilt forward/back to move
    const tilt = c.pitch; // + forward
    this.pitch += (-tilt * 0.32 - this.pitch) * Math.min(1, 3 * dt);
    this.roll += (c.roll * 0.18 - this.roll) * Math.min(1, 3 * dt);
    const fx = Math.sin(this.h), fz = Math.cos(this.h);
    const tvx = fx * tilt * 42, tvz = fz * tilt * 42;
    const k = Math.min(1, 1.1 * dt);
    this.vx += (tvx - this.vx) * k; this.vz += (tvz - this.vz) * k;
    const tvy = power > 0.75 ? c.lift * 10 : -6;
    this.vy += (tvy - this.vy) * Math.min(1, 2 * dt);
    if (onGround && this.vy < 0) { this.vy = 0; this.vx *= Math.exp(-4 * dt); this.vz *= Math.exp(-4 * dt); }
    this.x += this.vx * dt; this.y += this.vy * dt; this.z += this.vz * dt;
    const g2 = this.game.world.groundHeight(this.x, this.z, this.y);
    if (this.y < g2) {
      if (this.vy < -9 || Math.hypot(this.vx, this.vz) > 22) { this.y = g2; this.crash(); return; }
      this.y = g2; this.vy = 0;
    }
    this.v = Math.hypot(this.vx, this.vz);
    this.forwardSpeed = this.v;
  }

  syncModel(dt) {
    const g = this.model;
    g.position.set(this.x, this.y, this.z);
    g.rotation.order = 'YXZ';
    g.rotation.y = this.h; g.rotation.x = -this.pitch; g.rotation.z = this.roll;
    if (this.sinking > 0) g.position.y -= Math.min(6, this.sinking);
    const p = this.parts;
    const spinRate = this.dead ? 0 : this.spec.kind === 'heli' ? this.rotorSpin * 28 : 8 + this.thr * 50;
    for (const sp of p.spinners) sp.rotation.z += spinRate * dt * (this.driver || this.thr > 0 ? 1 : 0);
    if (p.rotor) { p.rotor.rotation.y += spinRate * dt * (this.driver ? 1 : 0.15); p.tailRotor.rotation.x += spinRate * dt * 2; }
    if (p.burner) { p.burner.visible = !this.dead && this.thr > 0.05; p.burner.scale.set(1, 1, 0.3 + this.thr * 0.9); }
  }
  // ----- weapons (jet + helicopter) -----
  forward() {
    const cp = Math.cos(this.pitch);
    return [Math.sin(this.h) * cp, Math.sin(this.pitch), Math.cos(this.h) * cp];
  }
  local(p) {
    // local offset -> world (yaw + pitch)
    const [lx, ly, lz] = p, ch = Math.cos(this.h), sh = Math.sin(this.h), cp = Math.cos(this.pitch), sp = Math.sin(this.pitch);
    const y2 = ly * cp + lz * sp, z2 = -ly * sp + lz * cp;
    return [this.x + lx * ch + z2 * sh, this.y + y2, this.z - lx * sh + z2 * ch];
  }
  findLock() {
    const g = this.game, [fx, fy, fz] = this.forward();
    let best = null, bestScore = Infinity;
    const consider = (t, tx, ty, tz) => {
      const dx = tx - this.x, dy = ty - this.y, dz = tz - this.z, d = Math.hypot(dx, dy, dz);
      if (d < 15 || d > 750) return;
      const cos = (dx * fx + dy * fy + dz * fz) / d;
      if (cos < 0.94) return; // ~20 degree cone
      const score = d * (2 - cos);
      if (score < bestScore) { bestScore = score; best = t; }
    };
    for (const v of g.vehicles) if (v !== this && !v.dead && !v.removed) consider(v, v.x, v.y + 1, v.z);
    const h = g.police.heli; if (h && !h.dead) consider(h, h.x, h.y, h.z);
    return best;
  }
  fireGuns() {
    const g = this.game;
    if ((this.gunT || 0) > g.time || !this.spec.guns) return;
    this.gunT = g.time + 0.07;
    const [fx, fy, fz] = this.forward();
    const mz = this.gunSide = !this.gunSide;
    const muzzle = this.spec.guns[this.spec.guns.length > 1 && mz ? 1 : 0];
    const [ox, oy, oz] = this.local(muzzle);
    const s = 0.012;
    const dx = fx + (Math.random() - 0.5) * s, dy = fy + (Math.random() - 0.5) * s, dz = fz + (Math.random() - 0.5) * s;
    const l = Math.hypot(dx, dy, dz);
    const hit = traceShot(g, ox, oy, oz, dx / l, dy / l, dz / l, 450, this);
    g.effects.tracer(ox, oy, oz, hit.x, hit.y, hit.z, [1, 0.8, 0.35]);
    g.effects.flash(ox, oy, oz);
    g.audio.gunshot('smg', null);
    g.camShake(0.03);
    if (hit.type === 'npc') hit.n.damage(26, 'player', ox, oz, 'smg');
    else if (hit.type === 'vehicle') { hit.v.lastAttacker = 'player'; hit.v.damage(45, 'player'); g.effects.sparks(hit.x, hit.y, hit.z, 3); if (hit.v.type === 'police') g.police.crime('copcar', hit.v.x, hit.v.z); }
    else if (hit.type === 'heli') hit.heli.damage(40);
    else if (hit.type === 'world') g.effects.impact(hit.x, hit.y, hit.z);
    g.noise(hit.x, hit.z, 60, 'shot');
    g.police.crime('shoot', this.x, this.z);
  }
  fireMissile() {
    const g = this.game;
    if (!this.spec.missiles) return false;
    if (this.missileAmmo == null) this.missileAmmo = this.spec.missileAmmo;
    if (this.missileAmmo <= 0 || (this.msT || 0) > g.time) { if (this.missileAmmo <= 0) g.audio.click(); return false; }
    this.msT = g.time + 0.55;
    this.missileAmmo--;
    this.msSide = !this.msSide;
    const [ox, oy, oz] = this.local(this.spec.missiles[this.msSide ? 1 : 0]);
    const [fx, fy, fz] = this.forward();
    const target = this.findLock();
    g.projectiles.rocket(ox + fx * 2, oy + fy * 2, oz + fz * 2, fx, fy, fz, 'player', { speed: Math.max(90, this.v + 80), target, life: 6, ignore: this, scale: 1.6 });
    g.audio.gunshot('rpg', null);
    g.police.crime('shoot', this.x, this.z);
    return true;
  }
  collideStatic() { return 0; }
  remove() { this.game.scene.remove(this.model); this.removed = true; }
}

export { angleDiff };
