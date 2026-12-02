import * as THREE from 'three';
import { rayOBB, raySphere } from './physics.js';
import { rand } from './utils.js';

export const WEAPONS = {
  fist: { name: 'Fists', damage: 14, rate: 0.42, melee: true, icon: '✊' },
  pistol: { name: 'Pistol', damage: 30, rate: 0.26, clip: 12, spread: 0.012, range: 140, price: 300, ammoPrice: 60, ammoPack: 36, icon: '🔫', reload: 1.1 },
  smg: { name: 'SMG', damage: 17, rate: 0.085, clip: 30, spread: 0.035, range: 110, auto: true, price: 1200, ammoPrice: 120, ammoPack: 90, icon: '▤', reload: 1.4, twoHanded: true },
  shotgun: { name: 'Shotgun', damage: 15, pellets: 8, rate: 0.9, clip: 6, spread: 0.075, range: 45, price: 1800, ammoPrice: 120, ammoPack: 18, icon: '═', reload: 1.8, twoHanded: true },
  rifle: { name: 'Assault Rifle', damage: 32, rate: 0.11, clip: 30, spread: 0.018, range: 200, auto: true, price: 3500, ammoPrice: 200, ammoPack: 90, icon: '╤', reload: 1.6, twoHanded: true },
  rpg: { name: 'Rocket Launcher', damage: 0, rate: 1.2, clip: 1, spread: 0, range: 300, projectile: 'rocket', price: 9000, ammoPrice: 600, ammoPack: 3, icon: '🚀', reload: 1.6, twoHanded: true },
  grenade: { name: 'Grenades', damage: 0, rate: 0.8, clip: 1, thrown: true, price: 800, ammoPrice: 300, ammoPack: 5, icon: '●', reload: 0.4 },
};
export const WEAPON_ORDER = ['fist', 'pistol', 'smg', 'shotgun', 'rifle', 'rpg', 'grenade'];

const _seat = new THREE.Vector3();
// Find the closest thing hit by a ray. ignore = entity to skip.
export function traceShot(game, ox, oy, oz, dx, dy, dz, maxT, ignore) {
  let best = maxT, hit = null;
  const wh = game.world.raycast(ox, oy, oz, dx, dy, dz, maxT);
  if (wh) { best = wh.t; hit = { type: 'world', t: wh.t }; }
  for (const v of game.vehicles) {
    if (v === ignore || v.removed) continue;
    const t = rayOBB(ox, oy, oz, dx, dy, dz, v.x, v.y, v.z, v.h, v.spec.wid / 2, v.spec.hgt / 2, v.spec.len / 2, best);
    if (t < best) { best = t; hit = { type: 'vehicle', v, t }; }
  }
  for (const n of game.npcs) {
    if (n === ignore || n.removed) continue;
    let cx = n.x, cy = n.y, cz = n.z;
    if (n.vehicle) {
      // someone at the wheel: test the seated body itself, through the glass of their own car
      n.m.root.getWorldPosition(_seat);
      const lim = hit && hit.type === 'vehicle' && hit.v === n.vehicle ? hit.t + 3 : best;
      const tH = raySphere(ox, oy, oz, dx, dy, dz, _seat.x, _seat.y + 1.6, _seat.z, 0.24, lim);
      const tB = raySphere(ox, oy, oz, dx, dy, dz, _seat.x, _seat.y + 1.2, _seat.z, 0.34, lim);
      const t = Math.min(tH, tB);
      if (t < lim) {
        best = t; hit = { type: 'npc', n, t, head: tH <= tB && !n.dead, dead: n.dead, inCar: true };
        if (n.vehicle.spec.hgt <= 2) n.vehicle.glassHit = true;
      }
      continue;
    }
    if (n.dead) {
      const t = raySphere(ox, oy, oz, dx, dy, dz, cx, cy + 0.2, cz, 0.45, best);
      if (t < best) { best = t; hit = { type: 'npc', n, t, dead: true }; }
      continue;
    }
    let t = raySphere(ox, oy, oz, dx, dy, dz, cx, cy + 1.62, cz, 0.2, best);
    if (t < best) { best = t; hit = { type: 'npc', n, t, head: true }; }
    t = raySphere(ox, oy, oz, dx, dy, dz, cx, cy + 1.12, cz, 0.36, best);
    if (t < best) { best = t; hit = { type: 'npc', n, t, head: false }; }
    t = raySphere(ox, oy, oz, dx, dy, dz, cx, cy + 0.5, cz, 0.3, best);
    if (t < best) { best = t; hit = { type: 'npc', n, t, head: false }; }
  }
  if (game.police.heli && !game.police.heli.dead) {
    const h = game.police.heli;
    const t = raySphere(ox, oy, oz, dx, dy, dz, h.x, h.y, h.z, 3, best);
    if (t < best) { best = t; hit = { type: 'heli', heli: h, t }; }
  }
  if (!hit) return { type: 'none', t: maxT, x: ox + dx * maxT, y: oy + dy * maxT, z: oz + dz * maxT };
  hit.x = ox + dx * hit.t; hit.y = oy + dy * hit.t; hit.z = oz + dz * hit.t;
  return hit;
}

export class Projectiles {
  constructor(game) {
    this.game = game;
    this.list = [];
    this.rocketGeo = new THREE.CylinderGeometry(0.08, 0.08, 0.7, 6).rotateX(Math.PI / 2);
    this.rocketMat = new THREE.MeshLambertMaterial({ color: '#556b2f' });
    this.nadeGeo = new THREE.SphereGeometry(0.12, 8, 6);
    this.nadeMat = new THREE.MeshLambertMaterial({ color: '#3d4a2a' });
  }
  rocket(x, y, z, dx, dy, dz, owner, opts = {}) {
    const m = new THREE.Mesh(this.rocketGeo, this.rocketMat);
    m.position.set(x, y, z);
    m.lookAt(x + dx, y + dy, z + dz);
    if (opts.scale) m.scale.setScalar(opts.scale);
    this.game.scene.add(m);
    const sp = opts.speed || 70;
    this.list.push({ kind: 'rocket', m, x, y, z, vx: dx * sp, vy: dy * sp, vz: dz * sp, life: opts.life || 5, owner, target: opts.target || null, ignore: opts.ignore || null, visual: !!opts.visual });
  }
  grenade(x, y, z, vx, vy, vz, owner, visual = false) {
    const m = new THREE.Mesh(this.nadeGeo, this.nadeMat);
    m.position.set(x, y, z);
    this.game.scene.add(m);
    this.list.push({ kind: 'grenade', m, x, y, z, vx, vy, vz, life: 2.6, owner, visual });
  }
  update(dt) {
    const g = this.game, world = g.world;
    for (let i = this.list.length - 1; i >= 0; i--) {
      const p = this.list[i];
      p.life -= dt;
      let boom = p.life <= 0;
      if (p.kind === 'rocket') {
        let sp = Math.hypot(p.vx, p.vy, p.vz);
        // homing missiles steer towards their locked target
        const T = p.target;
        if (T && !T.dead && !T.removed) {
          const ty = (T.y || 0) + (T.spec ? T.spec.hgt * 0.5 : 0);
          let wx = T.x - p.x, wy = ty - p.y, wz = T.z - p.z; const wl = Math.hypot(wx, wy, wz) || 1;
          wx /= wl; wy /= wl; wz /= wl;
          const k = Math.min(1, dt * 3.2);
          p.vx += (wx * sp - p.vx) * k; p.vy += (wy * sp - p.vy) * k; p.vz += (wz * sp - p.vz) * k;
          sp = Math.hypot(p.vx, p.vy, p.vz);
          p.m.lookAt(p.x + p.vx, p.y + p.vy, p.z + p.vz);
        }
        const dx = p.vx / sp, dy = p.vy / sp, dz = p.vz / sp;
        const step = sp * dt;
        const hit = traceShot(g, p.x, p.y, p.z, dx, dy, dz, step, p.ignore || (p.owner === 'player' && g.player.vehicle ? g.player.vehicle : null));
        if (hit.type !== 'none') { p.x = hit.x - dx * 0.3; p.y = hit.y - dy * 0.3; p.z = hit.z - dz * 0.3; boom = true; }
        else { p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt; }
        g.effects.smoke(p.x, p.y, p.z, 0.3);
        g.effects.fireSmall(p.x, p.y, p.z);
      } else {
        p.vy -= 18 * dt;
        let nx = p.x + p.vx * dt, ny = p.y + p.vy * dt, nz = p.z + p.vz * dt;
        const gh = world.groundHeight(nx, nz, ny);
        if (ny < gh + 0.12) { ny = gh + 0.12; p.vy = Math.abs(p.vy) * 0.35; p.vx *= 0.6; p.vz *= 0.6; }
        for (const c of world.query(nx, nz, 0.3)) {
          if (nx > c.minX && nx < c.maxX && nz > c.minZ && nz < c.maxZ && ny < c.maxY) {
            // bounce off walls: reflect the dominant axis
            if (p.x <= c.minX || p.x >= c.maxX) p.vx *= -0.5; else p.vz *= -0.5;
            nx = p.x; nz = p.z;
          }
        }
        p.x = nx; p.y = ny; p.z = nz;
        p.m.rotation.x += dt * 8;
      }
      p.m.position.set(p.x, p.y, p.z);
      if (boom) {
        g.scene.remove(p.m);
        this.list.splice(i, 1);
        if (!p.visual) g.explosion(p.x, p.y, p.z, 7, 260, p.owner); // mirrored ones: the owner's blast arrives over the network
      }
    }
  }
}

export { rand };
