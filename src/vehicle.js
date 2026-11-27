import * as THREE from 'three';
import { clamp, pick, rand } from './utils.js';
import { circleVsAABB } from './physics.js';
import { WATER_Y } from './world.js';

export const SPECS = {
  compact: { name: 'Pico', len: 3.8, wid: 1.75, hgt: 1.45, mass: 900, accel: 11, maxSpeed: 38, grip: 7, steer: 0.62, brake: 24, health: 700, cabin: [0.55, -0.15] },
  sedan: { name: 'Meridian', len: 4.6, wid: 1.9, hgt: 1.45, mass: 1300, accel: 12.5, maxSpeed: 45, grip: 7.5, steer: 0.55, brake: 26, health: 900, cabin: [0.5, -0.1] },
  taxi: { name: 'Solano Cab', len: 4.6, wid: 1.9, hgt: 1.45, mass: 1300, accel: 12.5, maxSpeed: 44, grip: 7.5, steer: 0.55, brake: 26, health: 900, cabin: [0.5, -0.1] },
  sports: { name: 'Furia GT', len: 4.4, wid: 1.98, hgt: 1.15, mass: 1200, accel: 20, maxSpeed: 66, grip: 9.5, steer: 0.55, brake: 34, health: 800, cabin: [0.42, -0.2] },
  muscle: { name: 'Stallion', len: 4.8, wid: 2.0, hgt: 1.3, mass: 1500, accel: 17, maxSpeed: 56, grip: 6.2, steer: 0.52, brake: 26, health: 1000, cabin: [0.42, -0.15] },
  police: { name: 'Interceptor', len: 4.7, wid: 1.95, hgt: 1.45, mass: 1500, accel: 17, maxSpeed: 58, grip: 8.5, steer: 0.55, brake: 32, health: 1200, cabin: [0.5, -0.1] },
  suv: { name: 'Ranger', len: 4.8, wid: 2.05, hgt: 1.85, mass: 2000, accel: 12, maxSpeed: 42, grip: 7, steer: 0.5, brake: 24, health: 1300, cabin: [0.6, -0.1] },
  van: { name: 'Mule Van', len: 5.4, wid: 2.1, hgt: 2.4, mass: 2300, accel: 9, maxSpeed: 35, grip: 6.5, steer: 0.5, brake: 22, health: 1400, cabin: [0.8, 0.0] },
  truck: { name: 'Hauler', len: 7.2, wid: 2.4, hgt: 3.1, mass: 5500, accel: 6.5, maxSpeed: 31, grip: 6, steer: 0.45, brake: 18, health: 2200, cabin: [0.3, 0.3] },
  armored: { name: 'Strongbox', len: 6.2, wid: 2.4, hgt: 2.7, mass: 6500, accel: 8, maxSpeed: 36, grip: 7, steer: 0.45, brake: 20, health: 3500, cabin: [0.3, 0.3] },
};

const CAR_COLORS = ['#c0392b', '#2980b9', '#ecf0f1', '#2c3e50', '#16a085', '#f39c12', '#8e44ad', '#7f8c8d', '#d35400', '#27ae60', '#111', '#bdc3c7', '#e84393', '#0b3d91', '#6d4c41'];

const paintCache = new Map();
function paint(hex) {
  let m = paintCache.get(hex);
  if (!m) { m = new THREE.MeshPhongMaterial({ color: hex, shininess: 70, specular: '#555' }); paintCache.set(hex, m); }
  return m;
}
const M = {
  glass: new THREE.MeshPhongMaterial({ color: '#1d2a36', shininess: 120, specular: '#aac' }),
  tire: new THREE.MeshLambertMaterial({ color: '#151515' }),
  rim: new THREE.MeshLambertMaterial({ color: '#b5b5b5' }),
  dark: new THREE.MeshLambertMaterial({ color: '#222' }),
  head: new THREE.MeshBasicMaterial({ color: '#fff8dd' }),
  tail: new THREE.MeshBasicMaterial({ color: '#d01010' }),
  red: new THREE.MeshBasicMaterial({ color: '#ff1a1a' }),
  blue: new THREE.MeshBasicMaterial({ color: '#1a5cff' }),
  off: new THREE.MeshBasicMaterial({ color: '#333' }),
  yellow: new THREE.MeshLambertMaterial({ color: '#ffd21a' }),
  burnt: new THREE.MeshLambertMaterial({ color: '#1a1a1a' }),
  white: new THREE.MeshLambertMaterial({ color: '#eeeeee' }),
  steel: new THREE.MeshPhongMaterial({ color: '#8f969c', shininess: 60 }),
};
const wheelGeo = new THREE.CylinderGeometry(0.36, 0.36, 0.26, 12).rotateZ(Math.PI / 2);
const rimGeo = new THREE.CylinderGeometry(0.2, 0.2, 0.28, 8).rotateZ(Math.PI / 2);

function box(w, h, d, material, x, y, z, parent) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), material);
  m.position.set(x, y, z);
  m.castShadow = true;
  parent.add(m);
  return m;
}

export function createCarModel(type, color) {
  const s = SPECS[type];
  const g = new THREE.Group();
  const body = new THREE.Group();
  g.add(body);
  const L = s.len, W = s.wid, H = s.hgt;
  const p = paint(color);
  const parts = { body, wheels: [], frontPivots: [], paintMeshes: [], lightbar: null };
  const clearance = 0.32;
  if (type === 'van' || type === 'armored') {
    parts.paintMeshes.push(box(W, H - clearance - 0.1, L, p, 0, clearance + (H - clearance) / 2, 0, body));
    box(W - 0.1, 0.55, 0.05, M.glass, 0, H - 0.75, L / 2 + 0.01, body);
    box(0.05, 0.5, 1.0, M.glass, W / 2 + 0.01, H - 0.75, L / 2 - 0.8, body);
    box(0.05, 0.5, 1.0, M.glass, -W / 2 - 0.01, H - 0.75, L / 2 - 0.8, body);
    if (type === 'armored') {
      box(W + 0.04, 0.12, L * 0.6, M.steel, 0, H * 0.55, -L * 0.15, body);
      box(0.6, 0.6, 0.06, M.steel, 0.5, H * 0.5, -L / 2 - 0.02, body);
      box(0.6, 0.6, 0.06, M.steel, -0.5, H * 0.5, -L / 2 - 0.02, body);
    }
  } else if (type === 'truck') {
    const cabL = 2.2;
    parts.paintMeshes.push(box(W, 2.0, cabL, p, 0, clearance + 1.15, L / 2 - cabL / 2, body));
    box(W - 0.1, 0.7, 0.05, M.glass, 0, 2.6, L / 2 + 0.01, body);
    box(W + 0.1, H - 0.9, L - cabL - 0.3, M.white, 0, clearance + 0.6 + (H - 0.9) / 2, -cabL / 2 - 0.1, body);
    box(W * 0.9, 0.4, L - 0.2, M.dark, 0, clearance + 0.25, 0, body);
  } else {
    const lowH = s.hgt * 0.45;
    parts.paintMeshes.push(box(W, lowH, L, p, 0, clearance + lowH / 2, 0, body));
    const cabLen = L * s.cabin[0], cabZ = L * s.cabin[1];
    const cabH = H - clearance - lowH;
    parts.paintMeshes.push(box(W * 0.86, cabH, cabLen, p, 0, clearance + lowH + cabH / 2, cabZ, body));
    // windows
    box(W * 0.8, cabH * 0.75, 0.05, M.glass, 0, clearance + lowH + cabH * 0.48, cabZ + cabLen / 2 + 0.02, body);
    box(W * 0.8, cabH * 0.7, 0.05, M.glass, 0, clearance + lowH + cabH * 0.48, cabZ - cabLen / 2 - 0.02, body);
    box(0.05, cabH * 0.65, cabLen * 0.85, M.glass, W * 0.43 + 0.02, clearance + lowH + cabH * 0.48, cabZ, body);
    box(0.05, cabH * 0.65, cabLen * 0.85, M.glass, -W * 0.43 - 0.02, clearance + lowH + cabH * 0.48, cabZ, body);
    // bumpers
    box(W + 0.04, 0.18, 0.15, M.dark, 0, clearance + 0.1, L / 2 + 0.02, body);
    box(W + 0.04, 0.18, 0.15, M.dark, 0, clearance + 0.1, -L / 2 - 0.02, body);
    if (type === 'sports') box(W * 0.9, 0.06, 0.35, M.dark, 0, clearance + lowH + 0.25, -L / 2 + 0.2, body); // spoiler
    if (type === 'muscle') box(0.5, 0.12, L * 0.3, M.dark, 0, clearance + lowH + 0.05, L * 0.28, body); // scoop
    if (type === 'taxi') {
      box(0.7, 0.22, 0.3, M.yellow, 0, H + 0.11, cabZ, body);
      box(W + 0.02, 0.12, L * 0.6, M.dark, 0, clearance + lowH * 0.6, 0, body);
    }
    if (type === 'police') {
      box(W + 0.02, lowH * 0.5, L * 0.5, M.white, 0, clearance + lowH * 0.5, 0, body);
      const bar = new THREE.Group();
      bar.position.set(0, H + 0.08, cabZ);
      const r = box(0.55, 0.14, 0.25, M.red, 0.32, 0, 0, bar);
      const b = box(0.55, 0.14, 0.25, M.blue, -0.32, 0, 0, bar);
      body.add(bar);
      parts.lightbar = { r, b };
    }
  }
  // lights
  const fy = clearance + 0.32;
  box(0.32, 0.14, 0.05, M.head, W / 2 - 0.3, fy, L / 2 + 0.06, body);
  box(0.32, 0.14, 0.05, M.head, -W / 2 + 0.3, fy, L / 2 + 0.06, body);
  parts.tails = [
    box(0.32, 0.14, 0.05, M.tail, W / 2 - 0.3, fy, -L / 2 - 0.06, body),
    box(0.32, 0.14, 0.05, M.tail, -W / 2 + 0.3, fy, -L / 2 - 0.06, body),
  ];
  // wheels
  const wz = L / 2 - (type === 'truck' ? 1.2 : 0.85);
  const positions = [[W / 2 - 0.1, wz, true], [-W / 2 + 0.1, wz, true], [W / 2 - 0.1, -wz, false], [-W / 2 + 0.1, -wz, false]];
  if (type === 'truck') positions.push([W / 2 - 0.1, -wz + 1.0, false], [-W / 2 + 0.1, -wz + 1.0, false]);
  mergeByMaterial(body, parts);
  for (const [x, z, front] of positions) {
    const pivot = new THREE.Group();
    pivot.position.set(x, 0.36, z);
    const wheel = new THREE.Group();
    const t = new THREE.Mesh(wheelGeo, M.tire); t.castShadow = true;
    wheel.add(t);
    pivot.add(wheel);
    g.add(pivot);
    parts.wheels.push(wheel);
    if (front) parts.frontPivots.push(pivot);
  }
  return { group: g, parts };
}

// Merge the static meshes of a car body into one mesh per material (far fewer draw calls).
function mergeByMaterial(body, parts) {
  const keep = new Set(parts.tails);
  const groups = new Map();
  body.updateMatrixWorld(true);
  for (const m of [...body.children]) {
    if (!m.isMesh || keep.has(m)) continue;
    const key = m.material;
    if (!groups.has(key)) groups.set(key, []);
    const g = m.geometry.clone();
    m.updateMatrix();
    g.applyMatrix4(m.matrix);
    groups.get(key).push(g.index ? g.toNonIndexed() : g);
    body.remove(m);
  }
  const isPaint = new Set(parts.paintMeshes.map((m) => m.material));
  parts.paintMeshes = [];
  for (const [material, geos] of groups) {
    let n = 0;
    for (const g of geos) n += g.attributes.position.count;
    const pos = new Float32Array(n * 3), nor = new Float32Array(n * 3);
    let o = 0;
    for (const g of geos) { pos.set(g.attributes.position.array, o * 3); nor.set(g.attributes.normal.array, o * 3); o += g.attributes.position.count; }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    geo.setAttribute('normal', new THREE.BufferAttribute(nor, 3));
    geo.computeBoundingSphere();
    const mesh = new THREE.Mesh(geo, material);
    mesh.castShadow = true;
    body.add(mesh);
    if (isPaint.has(material)) parts.paintMeshes.push(mesh);
  }
}

let nextId = 1;

export class Vehicle {
  constructor(game, type, x, z, h, color) {
    this.id = nextId++;
    this.game = game;
    this.type = type;
    this.spec = SPECS[type];
    this.color = color || (type === 'taxi' ? '#f5c518' : type === 'police' ? '#15171c' : type === 'armored' ? '#4a5560' : pick(CAR_COLORS));
    const { group, parts } = createCarModel(type, this.color);
    this.model = group; this.parts = parts;
    game.scene.add(group);
    this.x = x; this.z = z; this.h = h;
    this.y = game.world.groundHeight(x, z);
    this.vx = 0; this.vz = 0; this.vy = 0; this.spin = 0;
    this.steerAngle = 0; this.forwardSpeed = 0;
    this.ctl = { throttle: 0, steer: 0, handbrake: 0 };
    this.health = this.spec.health; this.maxHealth = this.spec.health;
    this.driver = null; // 'player' or npc
    this.dead = false;
    this.burnTimer = -1;
    this.sirenOn = false;
    this.sinking = 0;
    this.airTime = 0;
    this.grounded = true;
    this.lastCrash = 0;
    this.ai = null;
    this.persistent = false;
    this.mission = null;
    this.smokeT = 0;
    this.horn = 0;
    this.radius = Math.hypot(this.spec.len, this.spec.wid) / 2;
    // headlight glow on the ground
    const glow = new THREE.Mesh(
      new THREE.PlaneGeometry(5, 9).rotateX(-Math.PI / 2).translate(0, 0.06, this.spec.len / 2 + 4.5),
      game.headlightMat,
    );
    glow.visible = false;
    group.add(glow);
    this.glow = glow;
    this.syncModel(0);
  }

  get speed() { return Math.hypot(this.vx, this.vz); }

  circles() {
    const s = this.spec;
    const r = s.wid / 2;
    const fx = Math.sin(this.h), fz = Math.cos(this.h);
    const d = s.len / 2 - r;
    const out = [
      { x: this.x + fx * d, z: this.z + fz * d, r, ox: fx * d, oz: fz * d },
      { x: this.x - fx * d, z: this.z - fz * d, r, ox: -fx * d, oz: -fz * d },
    ];
    if (s.len > 5) out.push({ x: this.x, z: this.z, r, ox: 0, oz: 0 });
    return out;
  }

  damage(amount, source) {
    if (this.dead) return;
    this.health -= amount;
    if (this.health <= 0 && this.burnTimer < 0) {
      this.health = 0;
      this.burnTimer = 3.5 + Math.random() * 1.5;
    }
    if (source === 'player' && this.ai && this.ai.onAttacked) this.ai.onAttacked();
  }

  update(dt) {
    const game = this.game, world = game.world, s = this.spec;
    const c = this.dead || this.sinking > 0 ? { throttle: 0, steer: 0, handbrake: 1 } : this.ctl;
    const ground = world.groundHeight(this.x, this.z);
    this.grounded = this.y <= ground + 0.08;
    const fx = Math.sin(this.h), fz = Math.cos(this.h), rx = -fz, rz = fx;
    let vf = this.vx * fx + this.vz * fz;
    let vr = this.vx * rx + this.vz * rz;
    const healthFactor = this.health < this.maxHealth * 0.25 ? 0.6 : 1;
    if (this.grounded) {
      this.airTime = 0;
      if (c.throttle > 0) {
        if (vf < -1) vf += s.brake * dt * c.throttle;
        else vf += s.accel * healthFactor * c.throttle * dt * Math.max(0, 1 - Math.max(0, vf) / s.maxSpeed);
      } else if (c.throttle < 0) {
        if (vf > 1) vf -= s.brake * dt * -c.throttle;
        else vf -= s.accel * 0.6 * -c.throttle * dt * Math.max(0, 1 - Math.max(0, -vf) / (s.maxSpeed * 0.3));
      } else {
        vf -= Math.sign(vf) * Math.min(Math.abs(vf), 2.2 * dt);
      }
      if (c.handbrake) vf -= Math.sign(vf) * Math.min(Math.abs(vf), 9 * dt);
      const wet = game.weather ? 1 - game.weather.rain * 0.22 : 1;
      const grip = (c.handbrake ? s.grip * 0.16 : s.grip * (Math.abs(vr) > 7 ? 0.55 : 1)) * wet;
      vr -= vr * Math.min(1, grip * dt);
      const speedF = Math.min(1, Math.abs(vf) / s.maxSpeed);
      const target = c.steer * s.steer * (1 - 0.6 * speedF);
      this.steerAngle += (target - this.steerAngle) * Math.min(1, 10 * dt);
      let yaw = (vf * Math.tan(this.steerAngle)) / (s.len * 0.6);
      if (c.handbrake && Math.abs(vf) > 5) yaw *= 1.4;
      this.h += (yaw + this.spin) * dt;
    } else {
      this.airTime += dt;
      this.h += this.spin * dt;
      this.vy -= 22 * dt;
    }
    this.spin *= Math.exp(-3.5 * dt);
    this.vx = fx * vf + rx * vr;
    this.vz = fz * vf + rz * vr;
    this.forwardSpeed = vf;
    this.lateralSpeed = vr;
    this.x += this.vx * dt;
    this.z += this.vz * dt;

    const g2 = world.groundHeight(this.x, this.z);
    if (this.grounded) {
      if (g2 >= ground - 0.35) {
        this.vy = Math.min(14, (g2 - this.y) / Math.max(dt, 1e-3));
        if (this.vy < 0) this.vy = 0;
        this.y = g2;
      } else {
        this.y += this.vy * dt;
      }
    } else {
      this.y += this.vy * dt;
      if (this.y <= g2) {
        if (this.vy < -9) {
          this.damage((-this.vy - 9) * 25);
          game.audio && game.audio.crash(Math.min(1, -this.vy / 20), this);
        }
        this.y = g2; this.vy = 0;
      }
    }

    // water
    if (world.isWater(this.x, this.z) && this.y < WATER_Y + 0.3) {
      this.sinking += dt;
      this.vx *= Math.exp(-2 * dt); this.vz *= Math.exp(-2 * dt);
      if (this.sinking > 0.1 && !this.splashed) { this.splashed = true; game.effects.splash(this.x, WATER_Y, this.z); }
      if (this.sinking > 4 && !this.dead) { this.dead = true; this.health = 0; }
    }

    // fire / explosion
    if (this.burnTimer >= 0 && !this.dead) {
      this.burnTimer -= dt;
      this.smokeT -= dt;
      if (this.smokeT < 0) { this.smokeT = 0.05; game.effects.fire(this.x + rand(-0.5, 0.5), this.y + 1, this.z + rand(-0.5, 0.5)); }
      if (this.burnTimer <= 0) this.explode();
    } else if (!this.dead && this.health < this.maxHealth * 0.3) {
      this.smokeT -= dt;
      if (this.smokeT < 0) {
        this.smokeT = this.health < this.maxHealth * 0.15 ? 0.08 : 0.18;
        const fx2 = Math.sin(this.h) * s.len * 0.4, fz2 = Math.cos(this.h) * s.len * 0.4;
        game.effects.smoke(this.x + fx2, this.y + s.hgt * 0.6, this.z + fz2, this.health < this.maxHealth * 0.15 ? 0.25 : 0.6);
      }
    }
    this.syncModel(dt);
  }

  explode() {
    if (this.dead && this.exploded) return;
    this.dead = true; this.exploded = true; this.health = 0; this.burnTimer = -1;
    for (const m of this.parts.paintMeshes) m.material = M.burnt;
    this.vy = 7; this.y += 0.1; this.spin += rand(-2, 2);
    this.game.explosion(this.x, this.y + 0.8, this.z, 8, 220, this.lastAttacker || null, this);
  }

  syncModel(dt) {
    const g = this.model;
    g.position.set(this.x, this.y, this.z);
    g.rotation.y = this.h;
    const body = this.parts.body;
    const roll = clamp((this.lateralSpeed || 0) * 0.012, -0.08, 0.08);
    const pitch = this.grounded ? clamp(-(this.ctl.throttle || 0) * 0.02, -0.04, 0.04) : clamp(-this.vy * 0.025, -0.35, 0.35);
    body.rotation.z = THREE.MathUtils.lerp(body.rotation.z, roll, Math.min(1, dt * 6));
    body.rotation.x = THREE.MathUtils.lerp(body.rotation.x, pitch, Math.min(1, dt * 5));
    if (this.sinking > 0) g.rotation.x = Math.min(0.4, this.sinking * 0.1);
    const spinAmt = ((this.forwardSpeed || 0) * dt) / 0.36;
    for (const w of this.parts.wheels) w.rotation.x += spinAmt;
    for (const p of this.parts.frontPivots) p.rotation.y = this.steerAngle;
    const braking = !this.dead && ((this.ctl.throttle < 0 && this.forwardSpeed > 0.5) || this.ctl.handbrake);
    for (const t of this.parts.tails) t.scale.setScalar(braking ? 1.4 : 1);
    if (this.parts.lightbar) {
      const on = this.sirenOn && !this.dead;
      const ph = Math.floor(performance.now() / 160) % 2;
      this.parts.lightbar.r.material = on && ph ? M.red : M.off;
      this.parts.lightbar.b.material = on && !ph ? M.blue : M.off;
    }
    this.glow.visible = !this.dead && this.game.nightFactor > 0.35 && (this.driver != null);
  }

  // Collision against static world. Returns impact speed.
  collideStatic() {
    const world = this.game.world;
    let maxImpact = 0;
    for (const c of this.circles()) {
      const cand = world.query(c.x, c.z, c.r + 0.2);
      for (const col of cand) {
        if (col.maxY < this.y + 0.3) continue;
        const res = circleVsAABB(c.x, c.z, c.r, col);
        if (!res) continue;
        if (col.type === 'lamp' && this.speed > 7) {
          world.knockLamp(col.lamp, this.vx, this.vz);
          this.vx *= 0.82; this.vz *= 0.82;
          this.game.audio && this.game.audio.crash(0.4, this);
          if (this.driver === 'player') this.game.police.crime('property', this.x, this.z);
          continue;
        }
        this.x += res.nx * res.pen; this.z += res.nz * res.pen;
        c.x += res.nx * res.pen; c.z += res.nz * res.pen;
        const vn = this.vx * res.nx + this.vz * res.nz;
        if (vn < 0) {
          const jx = -vn * res.nx * 1.3, jz = -vn * res.nz * 1.3;
          this.vx += jx; this.vz += jz;
          // tangential friction
          this.vx *= 0.97; this.vz *= 0.97;
          this.spin += (c.oz * jx - c.ox * jz) * 0.06;
          maxImpact = Math.max(maxImpact, -vn);
        }
      }
    }
    if (maxImpact > 4) this.onImpact(maxImpact);
    return maxImpact;
  }

  onImpact(imp, scale = 1) {
    const now = this.game.time;
    this.damage(imp * imp * 0.4 * scale);
    if (now - this.lastCrash > 0.25) {
      this.lastCrash = now;
      this.game.audio && this.game.audio.crash(Math.min(1, imp / 25), this);
      if (imp > 8) this.game.effects.sparks(this.x, this.y + 0.6, this.z, Math.min(20, imp | 0));
      if (this.driver === 'player') this.game.camShake(Math.min(0.6, imp * 0.02));
    }
  }

  remove() {
    this.game.scene.remove(this.model);
    this.removed = true;
  }
}

// pairwise vehicle collisions
export function collideVehicles(list, game) {
  for (let i = 0; i < list.length; i++) {
    const A = list[i];
    for (let j = i + 1; j < list.length; j++) {
      const B = list[j];
      const dx = A.x - B.x, dz = A.z - B.z;
      const rr = A.radius + B.radius;
      if (dx * dx + dz * dz > rr * rr) continue;
      if (Math.abs(A.y - B.y) > 2) continue;
      const ca = A.circles(), cb = B.circles();
      let done = false;
      for (const a of ca) {
        for (const b of cb) {
          const ddx = a.x - b.x, ddz = a.z - b.z;
          const d = Math.hypot(ddx, ddz);
          const rs = a.r + b.r;
          if (d >= rs || d < 1e-4) continue;
          const nx = ddx / d, nz = ddz / d, pen = rs - d;
          const mA = A.spec.mass * (A.dead ? 1.5 : 1), mB = B.spec.mass * (B.dead ? 1.5 : 1);
          const tA = mB / (mA + mB), tB = mA / (mA + mB);
          A.x += nx * pen * tA; A.z += nz * pen * tA;
          B.x -= nx * pen * tB; B.z -= nz * pen * tB;
          const rel = (A.vx - B.vx) * nx + (A.vz - B.vz) * nz;
          if (rel < 0) {
            const jImp = (-(1 + 0.25) * rel) / (1 / mA + 1 / mB);
            A.vx += (nx * jImp) / mA; A.vz += (nz * jImp) / mA;
            B.vx -= (nx * jImp) / mB; B.vz -= (nz * jImp) / mB;
            A.spin += ((a.oz * nx - a.ox * nz) * jImp) / mA * 0.05;
            B.spin -= ((b.oz * nx - b.ox * nz) * jImp) / mB * 0.05;
            const imp = -rel;
            if (imp > 3) {
              const involvesPlayer = A.driver === 'player' || B.driver === 'player';
              const sc = involvesPlayer ? 1 : 0.4;
              A.onImpact(imp * Math.sqrt(mB / mA) * 0.8, sc);
              B.onImpact(imp * Math.sqrt(mA / mB) * 0.8, sc);
              if (A.driver === 'player' || B.driver === 'player') {
                const other = A.driver === 'player' ? B : A;
                other.lastAttacker = 'player';
                if (other.ai && other.ai.onRammed) other.ai.onRammed(imp);
                if (other.type === 'police' && imp > 6) game.police.crime('copcar', other.x, other.z);
              }
              if (A.ai && A.ai.onRammed && B.driver !== 'player') A.ai.onRammed(imp * 0.3);
              if (B.ai && B.ai.onRammed && A.driver !== 'player') B.ai.onRammed(imp * 0.3);
            }
          }
          done = true;
          break;
        }
        if (done) break;
      }
    }
  }
}
