import * as THREE from 'three';
import { createHuman, animateHuman } from './character.js';
import { clamp, angleDiff, rand } from './utils.js';
import { circleVsAABB, circleVsOBB } from './physics.js';
import { WEAPONS, WEAPON_ORDER, traceShot } from './weapons.js';
import { WATER_Y } from './world.js';
import { buzz } from './input.js';
import { passengerSeat } from './net.js';

export class Player {
  constructor(game) {
    this.game = game;
    this.m = createHuman({ skin: '#b97a50', hair: '#1a120d', shirt: '#f2f2f2', pants: '#34507a', shoes: '#eeeeee', sleeves: '#b97a50', outfit: 'm_casual2', top: '#ececec', bottom: '#34507a' });
    game.scene.add(this.m.root);
    this.x = 0; this.z = 0; this.y = 0.15; this.h = 0;
    this.vx = 0; this.vz = 0; this.vy = 0;
    this.health = 100; this.maxHealth = 100; this.armor = 0;
    this.dead = false; this.deathT = 0;
    this.vehicle = null;
    this.owned = new Set(['fist']);
    this.ammo = {}; this.clip = {};
    this.weapon = 'fist';
    this.fireT = 0; this.reloadT = 0;
    this.aiming = false;
    this.speed = 0;
    this.grounded = true;
    this.swimming = false;
    this.punchAnim = 0;
    this.knocked = 0;
    this.enterT = 0; this.enterTarget = null;
    this.lastShot = { x: 0, z: 0, t: -99 };
    this.stamina = 1;
    this.radius = 0.35;
    this.player = true;
  }

  giveWeapon(id, ammo) {
    this.owned.add(id);
    this.ammo[id] = (this.ammo[id] || 0) + ammo;
    if (this.clip[id] == null) this.clip[id] = 0;
    this.autoReload(id);
  }
  autoReload(id) {
    const w = WEAPONS[id];
    if (!w.clip) return;
    const need = w.clip - this.clip[id];
    const take = Math.min(need, this.ammo[id] || 0);
    this.clip[id] += take; this.ammo[id] -= take;
  }
  totalAmmo(id) { return (this.ammo[id] || 0) + (this.clip[id] || 0); }
  cycleWeapon(dir) {
    const list = WEAPON_ORDER.filter((w) => this.owned.has(w) && (w === 'fist' || this.totalAmmo(w) > 0));
    let i = list.indexOf(this.weapon);
    i = (i + dir + list.length) % list.length;
    this.weapon = list[i];
    this.reloadT = 0;
    this.game.hud.weaponChanged();
  }
  lastShotNear(x, z, r) {
    return this.game.time - this.lastShot.t < 3 && Math.hypot(this.lastShot.x - x, this.lastShot.z - z) < r;
  }

  damage(amount, attacker) {
    if (amount > 2 && !this.dead) buzz(Math.min(80, 20 + amount));
    if (this.dead || this.game.godMode) return;
    if (this.armor > 0) {
      const a = Math.min(this.armor, amount * 0.75);
      this.armor -= a; amount -= a;
    }
    this.health -= amount;
    this.game.hud.flashDamage();
    if (attacker && attacker.x != null) this.game.hud.damageFrom(attacker.x, attacker.z);
    if (this.health <= 0) {
      this.health = 0;
      this.game.playerDied('wasted');
    }
  }

  get aimDir() { return this.game.rig.dir; }

  update(dt, input) {
    const g = this.game;
    if (this.dead) {
      this.deathT += dt;
      if (this.vehicle) this.exitVehicle(true);
      animateHuman(this.m, dt, 0, { dead: true });
      this.syncModel();
      return;
    }
    this.fireT -= dt;
    if (this.reloadT > 0) {
      this.reloadT -= dt;
      if (this.reloadT <= 0) this.autoReload(this.weapon);
    }
    // weapon switching
    if (input.wheel) this.cycleWeapon(input.wheel > 0 ? 1 : -1);
    if (input.hit('KeyE')) this.cycleWeapon(1);
    if (input.hit('KeyQ')) this.cycleWeapon(-1);
    for (let k = 1; k <= 7; k++) {
      if (input.hit('Digit' + k)) {
        const id = WEAPON_ORDER[k - 1];
        if (this.owned.has(id) && (id === 'fist' || this.totalAmmo(id) > 0)) { this.weapon = id; this.reloadT = 0; g.hud.weaponChanged(); }
      }
    }
    if (input.hit('KeyR') && !this.vehicle) this.reload();

    if (this.vehicle) this.updateVehicle(dt, input);
    else this.updateOnFoot(dt, input);
  }

  reload() {
    const w = WEAPONS[this.weapon];
    if (!w.clip || this.reloadT > 0) return;
    if (this.clip[this.weapon] >= w.clip || !(this.ammo[this.weapon] > 0)) return;
    this.reloadT = w.reload;
    this.game.audio.reload();
  }

  findEnterableVehicle() {
    let best = null, bd = 4.5;
    for (const v of this.game.vehicles) {
      if (v.dead || v.removed || v.locked) continue;
      const d = Math.hypot(v.x - this.x, v.z - this.z) - v.spec.len * 0.3;
      if (d < bd && Math.abs(v.y - this.y) < 2) { bd = d; best = v; }
    }
    return best;
  }

  // co-op: ride along in the other player's car / aircraft (gunner in a chopper or jet)
  enterAsPassenger(v) {
    const g = this.game;
    this.vehicle = v; this.seat = 'pass';
    v.passenger = 'player';
    const sp = passengerSeat(v);
    v.model.add(this.m.root);
    this.m.root.position.set(sp[0], sp[1], sp[2]);
    this.m.root.rotation.set(0, 0, 0);
    animateHuman(this.m, 0.016, 0, { seated: true });
    this.aiming = false;
    if (g.net.role === 'guest') g.net.guestEnter(v, true);
    g.hud.vehicleName(v.spec.name);
    g.audio.enterCar();
    g.hud.help(v.isAircraft && v.spec.guns
      ? (this.game.input.isTouch ? 'You\'re the gunner! <b>GUNS</b> fires, <b>MSL</b> launches missiles. <b>BAIL</b> to jump out.' : 'You\'re the gunner! <b>LMB</b> machine guns, <b>RMB</b> missiles. <b>F</b> to jump out.')
      : (this.game.input.isTouch ? 'Riding shotgun. <b>SHOOT</b> for drive-bys.' : 'Riding shotgun. Hold <b>RMB</b> and click to shoot out the window.'), 5);
    if (g.rig) g.rig.idle = 2;
  }
  enterVehicle(v) {
    const g = this.game;
    this.seat = 'drive';
    if (v.driver && v.driver.npc) {
      const d = v.driver;
      g.npcs.exitVehicle(d, true);
      g.audio.punch(this);
      if (d.kind === 'cop' || v.type === 'police') g.police.crime('copcar', v.x, v.z);
      else g.police.crime('carjack', v.x, v.z);
      if (d.brawler) { d.state = 'attack'; d.target = this; }
    } else if (v.type === 'police') {
      g.police.crime('stealcop', v.x, v.z);
    }
    if (v.corpse && !v.corpse.removed) {
      // drag the dead driver out onto the street
      const c = v.corpse;
      v.corpse = null;
      if (c.m.root.parent) c.m.root.parent.remove(c.m.root);
      g.scene.add(c.m.root);
      const lx = Math.cos(v.h), lz = -Math.sin(v.h);
      c.x = v.x + lx * (v.spec.wid / 2 + 0.8); c.z = v.z + lz * (v.spec.wid / 2 + 0.8);
      c.y = g.world.groundHeight(c.x, c.z, v.y); c.h = v.h; c.vehicle = null;
      c.m.body.rotation.z = 0;
      c.syncModel();
    }
    this.vehicle = v; v.driver = 'player';
    if (v.ai) { v.ai = null; }
    const s = v.spec;
    v.model.add(this.m.root);
    if (v.seat) this.m.root.position.set(v.seat[0], v.seat[1], v.seat[2]);
    else this.m.root.position.set(s.wid * 0.22, s.hgt > 2 ? 0.28 : Math.min(-0.32, s.hgt - 1.78), s.len * (s.cabin[1] + 0.02));
    this.m.root.rotation.set(0, 0, 0);
    animateHuman(this.m, 0.016, 0, { seated: true });
    this.aiming = false;
    g.hud.vehicleName(s.name);
    g.audio.enterCar();
    g.onEnterVehicle && g.onEnterVehicle(v);
    if (g.rig) g.rig.idle = 2;
  }

  exitVehicle(force = false) {
    const v = this.vehicle;
    if (!v) return;
    const g = this.game;
    if (this.seat === 'pass') {
      if (v.passenger === 'player') v.passenger = null;
      if (g.net.role === 'guest' && g.net.connected) g.net.guestExit(v, true);
      v.model.remove(this.m.root);
      g.scene.add(this.m.root);
      this.vehicle = null; this.seat = null;
      const lx = Math.cos(v.h), lz = -Math.sin(v.h), off = v.spec.wid / 2 + 0.7;
      this.x = v.x - lx * off; this.z = v.z - lz * off; this.y = Math.max(v.y, g.world.groundHeight(this.x, this.z, v.y)); this.h = v.h;
      this.vx = v.vx * 0.5; this.vz = v.vz * 0.5; this.vy = 0;
      if (v.isAircraft && !v.grounded) { this.x = v.x; this.z = v.z; this.y = v.y - 2; this.grounded = false; g.hud.help('Bailed out! Your parachute opens automatically.', 3); }
      else if (v.speed > 12 && !force) { this.knocked = 1.0; this.damage(Math.min(30, v.speed * 0.8)); }
      return;
    }
    if (g.net.role === 'guest' && g.net.connected && v.netId) g.net.guestExit(v, false);
    this.seat = null;
    const fast = v.speed > 12;
    v.driver = null;
    v.ctl.throttle = 0; v.ctl.steer = 0; v.ctl.handbrake = fast ? 0 : 1;
    v.model.remove(this.m.root);
    g.scene.add(this.m.root);
    this.vehicle = null;
    const lx = Math.cos(v.h), lz = -Math.sin(v.h);
    let side = 1;
    const off = v.spec.wid / 2 + 0.7;
    const tryPos = (s) => {
      const x = v.x + lx * off * s, z = v.z + lz * off * s;
      return g.world.query(x, z, 0.4).every((c) => !circleVsAABB(x, z, 0.4, c) || c.maxY < v.y + 0.5) ? { x, z } : null;
    };
    let pos = tryPos(1) || (side = -1, tryPos(-1)) || { x: v.x, z: v.z };
    if (!pos) pos = { x: v.x, z: v.z };
    this.x = pos.x; this.z = pos.z; this.y = Math.max(v.y, g.world.groundHeight(this.x, this.z, v.y));
    this.h = v.h;
    this.vx = fast ? v.vx * 0.5 : 0; this.vz = fast ? v.vz * 0.5 : 0; this.vy = 0;
    if (v.isAircraft && !v.grounded) {
      this.x = v.x; this.z = v.z; this.y = v.y - 2; this.vx = v.vx * 0.4; this.vz = v.vz * 0.4; this.vy = 0;
      this.grounded = false;
      g.hud.help('Bailed out! Your parachute opens automatically.', 3);
    } else if (fast && !force) {
      this.knocked = 1.0;
      this.damage(Math.min(30, v.speed * 0.8));
    }
    g.onExitVehicle && g.onExitVehicle(v);
  }

  updateVehicle(dt, input) {
    const v = this.vehicle, g = this.game;
    if (v.dead && v.exploded) { this.exitVehicle(true); return; }
    if (v.sinking > 1.2) { this.exitVehicle(true); return; }
    if (this.seat === 'pass') {
      // passenger: no driving; shoot out the window, or work the guns in an armed aircraft
      if (input.hit('KeyF')) { this.exitVehicle(); return; }
      if (input.hit('KeyR')) g.audio.nextStation();
      if (v.isAircraft) {
        if (v.spec.guns && !v.dead) {
          const wantGuns = input.fire(), wantMsl = input.aimHit() || input.hit('ControlLeft') || input.hit('KeyX');
          if (g.net.role === 'guest' && v.netPuppet) {
            this.gunSendT = (this.gunSendT || 0) - dt;
            if (wantGuns && this.gunSendT <= 0) { this.gunSendT = 0.07; g.net.send({ t: 'airfire', w: 'g' }); buzz(10); }
            if (wantMsl) g.net.send({ t: 'airfire', w: 'm' });
          } else {
            if (wantGuns) { v.fireGuns(); buzz(10); }
            if (wantMsl) v.fireMissile();
          }
        }
      } else {
        const w = WEAPONS[this.weapon];
        this.aiming = (input.aim() || (input.isTouch && input.fire())) && !w.melee && !w.thrown && this.weapon !== 'rpg';
        if (this.aiming && input.fire()) this.tryFire(input);
      }
      this.x = v.x; this.z = v.z; this.y = v.y; this.speed = v.speed;
      return;
    }
    if (v.isAircraft) {
      // planes: W/S pitch (stick), A/D roll, Shift throttle up, Space throttle down
      // helicopter: W/S tilt, A/D turn, Shift climb, Space descend
      const up = input.down('ShiftLeft') || input.down('ShiftRight') ? 1 : 0;
      const down = input.down('Space') ? 1 : 0;
      if (v.spec.kind === 'heli') { v.ctl.pitch = input.axisY(); v.ctl.roll = input.axisX(); v.ctl.lift = up - down; }
      else { v.ctl.pitch = -input.axisY(); v.ctl.roll = input.axisX(); v.ctl.throttle = up - down; }
      if (input.hit('KeyR')) g.audio.nextStation();
      if (input.hit('KeyF')) { this.exitVehicle(); return; }
      // weapons: fire = machine gun, aim / right click / Ctrl = missile
      if (v.spec.guns && !v.dead && !v.passenger) {
        if (input.fire()) { v.fireGuns(); buzz(10); }
        if (input.aimHit() || input.hit('ControlLeft') || input.hit('KeyX')) v.fireMissile();
      }
      this.x = v.x; this.z = v.z; this.y = v.y;
      this.speed = v.speed;
      return;
    }
    const thr = input.axisY();
    v.ctl.throttle = thr;
    v.ctl.steer = -input.axisX();
    v.ctl.handbrake = input.down('Space') ? 1 : 0;
    if (input.hit('KeyH') || (input.isTouch && input.hit('ShiftLeft'))) g.audio.horn(v);
    if (input.hit('KeyR')) g.audio.nextStation();
    if (input.hit('KeyF') && v.speed < 30) { this.exitVehicle(); return; }
    // siren toggle for police cars
    if (v.type === 'police' && input.hit('KeyG')) v.sirenOn = !v.sirenOn;
    this.x = v.x; this.z = v.z; this.y = v.y;
    this.speed = v.speed;
    // drive-by
    const w = WEAPONS[this.weapon];
    this.aiming = (input.aim() || (input.isTouch && input.fire())) && !w.melee && !w.thrown && this.weapon !== 'rpg';
    if (this.aiming && input.fire()) this.tryFire(input);
  }

  updateOnFoot(dt, input) {
    const g = this.game, world = g.world;
    // entering a car
    if (input.hit('KeyF')) {
      const v = this.findEnterableVehicle();
      if (v) {
        const net = g.net;
        if (net && net.connected) {
          const partnerDrives = net.role === 'host' ? v.driver === net.remote : v.netPuppet && v.hostDriven;
          const partnerRides = net.role === 'host' ? v.passenger === net.remote : (v.netPuppet ? v.hostPassenger : v.passenger === 'remote');
          if (partnerDrives) {
            if (partnerRides || v.passenger) { g.hud.help('No room in there.', 2); return; }
            this.enterAsPassenger(v); return;
          }
          if (net.role === 'guest' && v.netPuppet) {
            if (v.locked) return;
            net.guestEnter(v, false);
          }
        }
        this.enterVehicle(v); return;
      }
    }
    const w = WEAPONS[this.weapon];
    this.aiming = !this.swimming && input.aim() && !w.melee;
    const ax = input.axisX(), ay = input.axisY();
    const yaw = g.rig.yaw;
    const fx = Math.sin(yaw), fz = Math.cos(yaw), rx = -Math.cos(yaw), rz = Math.sin(yaw);
    let mx = fx * ay + rx * ax, mz = fz * ay + rz * ax;
    const ml = Math.hypot(mx, mz);
    if (ml > 1) { mx /= ml; mz /= ml; }
    const sprint = (input.down('ShiftLeft') || input.down('ShiftRight') || input.joy.run) && this.stamina > 0.05;
    let speed = this.swimming ? 2.6 : this.aiming ? 2.4 : sprint ? 7.8 : 4.6;
    if (sprint && ml > 0.1 && !this.swimming) this.stamina = Math.max(0, this.stamina - dt * 0.12);
    else this.stamina = Math.min(1, this.stamina + dt * 0.2);
    if (this.knocked > 0) { this.knocked -= dt; speed = 0; }
    const tvx = mx * speed, tvz = mz * speed;
    const accel = this.grounded || this.swimming ? 12 : 2;
    this.vx += (tvx - this.vx) * Math.min(1, dt * accel);
    this.vz += (tvz - this.vz) * Math.min(1, dt * accel);
    // facing
    if (this.aiming || (input.fire() && !w.melee)) {
      this.h += angleDiff(this.h, yaw) * Math.min(1, dt * 18);
    } else if (ml > 0.1) {
      this.h += angleDiff(this.h, Math.atan2(mx, mz)) * Math.min(1, dt * 12);
    }
    // jump
    if (input.hit('Space') && this.grounded && !this.swimming) { this.vy = 6.2; this.grounded = false; }
    this.vy -= 20 * dt;
    // parachute: opens automatically when falling from high up
    const below = this.y - world.groundHeight(this.x, this.z, this.y);
    if (!this.chute && !this.grounded && this.vy < -9 && below > 14) {
      this.chute = new THREE.Mesh(new THREE.SphereGeometry(3.2, 16, 8, 0, Math.PI * 2, 0, Math.PI * 0.42), new THREE.MeshStandardMaterial({ color: '#ff6a1a', side: THREE.DoubleSide, roughness: 0.7 }));
      this.chute.position.y = 6; this.chute.scale.y = 0.55; this.m.root.add(this.chute);
      g.audio.swing();
    }
    if (this.chute) {
      this.vy = Math.max(this.vy, -4.5);
      this.vx += (mx * 9 - this.vx) * Math.min(1, dt * 1.5); this.vz += (mz * 9 - this.vz) * Math.min(1, dt * 1.5);
      if (below < 0.4 || this.swimming) { this.m.root.remove(this.chute); this.chute = null; }
    }
    this.x += this.vx * dt; this.z += this.vz * dt; this.y += this.vy * dt;
    // world collisions
    for (const c of world.query(this.x, this.z, 1)) {
      if (c.minY > this.y + 1.7) continue;
      if (c.maxY < this.y + 0.3) {
        // can stand on low objects (containers, fountains)
        if (this.x > c.minX - 0.2 && this.x < c.maxX + 0.2 && this.z > c.minZ - 0.2 && this.z < c.maxZ + 0.2 && this.y < c.maxY + 0.05 && this.vy <= 0) {
          this.y = c.maxY; this.vy = 0; this.grounded = true; this.standingOn = c;
        }
        continue;
      }
      const res = circleVsAABB(this.x, this.z, this.radius, c);
      if (res) {
        if (c.type === 'container' && c.maxY - this.y < 1.2 && this.vy > 0) continue;
        this.x += res.nx * res.pen; this.z += res.nz * res.pen;
      }
    }
    // vehicles: stand on roofs, get pushed, get hit
    for (const v of g.vehicles) {
      if (Math.abs(v.x - this.x) > 6 || Math.abs(v.z - this.z) > 6) continue;
      const res = circleVsOBB(this.x, this.z, this.radius, v.x, v.z, v.h, v.spec.wid / 2, v.spec.len / 2);
      if (!res) continue;
      const top = v.y + v.spec.hgt;
      if (this.y > top - 0.4) {
        if (this.vy <= 0) { this.y = top; this.vy = 0; this.grounded = true; this.x += v.vx * dt; this.z += v.vz * dt; }
        continue;
      }
      const s = v.speed;
      if (s > 6 && v.driver !== null && this.knocked <= 0) {
        this.damage(s * 2.5, v.driver === 'player' ? null : v.driver);
        this.vx = v.vx * 0.8; this.vz = v.vz * 0.8; this.vy = 3 + s * 0.15; this.knocked = 1.2;
        g.audio.thud(this);
      }
      this.x += res.nx * res.pen; this.z += res.nz * res.pen;
    }
    // ground
    const gh = world.groundHeight(this.x, this.z, this.y);
    const inWater = world.isWater(this.x, this.z) && gh < WATER_Y;
    if (inWater && this.y < WATER_Y - 0.8) {
      this.swimming = true;
      this.y = WATER_Y - 0.9; this.vy = 0; this.grounded = false;
      this.aiming = false;
    } else {
      this.swimming = false;
      if (this.y <= gh) {
        if (this.vy < -13) this.damage((-this.vy - 13) * 8);
        this.y = gh; this.vy = 0; this.grounded = true;
      } else if (this.y > gh + 0.05 && this.vy < -0.5) this.grounded = this.grounded && this.y - gh < 0.1;
    }
    this.speed = Math.hypot(this.vx, this.vz);

    // shooting / punching
    if (!this.swimming && this.knocked <= 0) {
      if (w.auto ? input.fire() : input.fireHit()) this.tryFire(input);
    }
    this.punchAnim = Math.max(0, this.punchAnim - dt * 3.5);
    this.m.setWeapon(w.melee ? null : this.weapon);
    animateHuman(this.m, dt, this.speed, {
      aim: this.aiming || (this.fireT > -0.4 && !w.melee),
      aimPitch: -g.rig.pitch * 0.8,
      gun: !w.melee && (!w.thrown || this.m.skinned),
      punch: this.punchAnim,
      airborne: !this.grounded && !this.swimming && this.vy > 1,
      swim: this.swimming,
      twoHanded: w.twoHanded,
    });
    this.syncModel();
  }

  tryFire(input) {
    const g = this.game;
    const id = this.weapon, w = WEAPONS[id];
    if (this.fireT > 0 || this.reloadT > 0) return;
    if (w.melee) { this.punch(); return; }
    if (w.clip) {
      if (this.clip[id] <= 0) {
        if (this.ammo[id] > 0) this.reload();
        else { g.audio.click(); this.fireT = 0.3; if (this.totalAmmo(id) <= 0) this.cycleWeapon(1); }
        return;
      }
      this.clip[id]--;
    }
    this.fireT = w.rate;
    buzz(w.auto ? 8 : 18);
    const cam = g.camera;
    let dir = this.aimDir.clone();
    // muzzle position
    const h = this.vehicle ? Math.atan2(dir.x, dir.z) : this.h;
    const mx = (this.vehicle ? this.vehicle.x : this.x) + Math.sin(h) * 0.6 - Math.cos(h) * 0.3;
    const mz = (this.vehicle ? this.vehicle.z : this.z) + Math.cos(h) * 0.6 + Math.sin(h) * 0.3;
    const my = (this.vehicle ? this.vehicle.y + this.vehicle.spec.hgt * 0.8 : this.y) + (this.vehicle ? 0 : 1.4);
    // start the ray at the player's depth so we never hit things between camera and player
    const ox = cam.position.x, oy = cam.position.y, oz = cam.position.z;
    const t0 = Math.max(0, (mx - ox) * dir.x + (my - oy) * dir.y + (mz - oz) * dir.z);
    const sx = ox + dir.x * t0, sy = oy + dir.y * t0, sz = oz + dir.z * t0;
    // aim assist: nudge toward a nearby target close to the crosshair
    const assist = this.findAssistTarget(sx, sy, sz, dir, input && g.input.isTouch ? 0.12 : 0.045);
    if (assist) dir = assist;

    g.effects.flash(mx, my, mz);
    g.audio.gunshot(id, null);
    this.lastShot = { x: this.x, z: this.z, t: g.time };
    g.noise(this.x, this.z, 70, 'shot');
    g.police.crime('shoot', this.x, this.z);
    g.stats.shots++;
    g.camShake(id === 'shotgun' || id === 'rpg' ? 0.25 : 0.06);

    if (w.projectile === 'rocket') {
      const hit = traceShot(g, sx, sy, sz, dir.x, dir.y, dir.z, w.range, this.vehicle);
      const dx = hit.x - mx, dy = hit.y - my, dz = hit.z - mz, l = Math.hypot(dx, dy, dz) || 1;
      g.projectiles.rocket(mx + dx / l, my + dy / l, mz + dz / l, dx / l, dy / l, dz / l, 'player');
      return;
    }
    if (w.thrown) {
      g.projectiles.grenade(mx, my + 0.2, mz, dir.x * 15 + this.vx, dir.y * 15 + 5, dir.z * 15 + this.vz, 'player');
      if (this.totalAmmo(id) <= 0) this.cycleWeapon(1);
      return;
    }
    const pellets = w.pellets || 1;
    for (let k = 0; k < pellets; k++) {
      const sp = w.spread * (this.aiming ? 0.6 : 1) * (this.speed > 3 ? 1.6 : 1);
      const ddx = dir.x + rand(-sp, sp), ddy = dir.y + rand(-sp, sp), ddz = dir.z + rand(-sp, sp);
      const l = Math.hypot(ddx, ddy, ddz);
      const hit = traceShot(g, sx, sy, sz, ddx / l, ddy / l, ddz / l, w.range, this.vehicle);
      if (k < 3) g.effects.tracer(mx, my, mz, hit.x, hit.y, hit.z);
      this.applyHit(hit, w, ddx / l, ddz / l);
    }
    if (w.clip && this.clip[id] <= 0 && this.ammo[id] > 0) this.reload();
  }

  findAssistTarget(sx, sy, sz, dir, cone) {
    const g = this.game;
    let best = null, bestAng = cone;
    for (const n of g.npcs) {
      if (n.dead || n.removed) continue;
      let tx = n.x, tz = n.z, ty = n.y + 1.15;
      if (n.vehicle) { const q = n.m.root.getWorldPosition(this._tmpV || (this._tmpV = new THREE.Vector3())); tx = q.x; ty = q.y + 1.25; tz = q.z; }
      const dx = tx - sx, dy = ty - sy, dz = tz - sz;
      const d = Math.hypot(dx, dy, dz);
      if (d > 60 || d < 0.5) continue;
      const cos = (dx * dir.x + dy * dir.y + dz * dir.z) / d;
      const ang = Math.acos(clamp(cos, -1, 1));
      // prefer hostiles
      const bias = n.kind === 'civ' ? 0.6 : 1;
      if (ang < bestAng * bias && g.world.lineOfSight(sx, sy, sz, tx, ty, tz)) { bestAng = ang; best = new THREE.Vector3(dx / d, dy / d, dz / d); }
    }
    return best;
  }

  applyHit(hit, w, dx, dz) {
    const g = this.game;
    if (hit.type === 'npc') {
      const n = hit.n;
      if (n.dead) { g.effects.blood(hit.x, hit.y, hit.z, 3); return; }
      const dmg = w.damage * (hit.head ? 2.5 : 1);
      n.damage(dmg, 'player', this.x, this.z, this.weapon);
      if (!n.dead) { n.vx += dx * 1.5; n.vz += dz * 1.5; }
    } else if (hit.type === 'vehicle') {
      hit.v.lastAttacker = 'player';
      hit.v.damage(w.damage * 1.2, 'player');
      g.effects.sparks(hit.x, hit.y, hit.z, 3);
      if (hit.v.type === 'police') g.police.crime('copcar', hit.v.x, hit.v.z);
      if (hit.v.driver && hit.v.driver.npc && Math.random() < 0.15) hit.v.driver.damage(w.damage * 0.8, 'player', this.x, this.z, this.weapon);
    } else if (hit.type === 'heli') {
      hit.heli.damage(w.damage);
      g.effects.sparks(hit.x, hit.y, hit.z, 4);
    } else if (hit.type === 'world') {
      g.effects.impact(hit.x, hit.y, hit.z);
    }
  }

  punch() {
    const g = this.game;
    this.fireT = WEAPONS.fist.rate;
    this.punchAnim = 1;
    g.audio.swing();
    const fx = Math.sin(this.h), fz = Math.cos(this.h);
    for (const n of g.npcs) {
      if (n.dead || n.vehicle) continue;
      const dx = n.x - this.x, dz = n.z - this.z;
      const d = Math.hypot(dx, dz);
      if (d < 1.8 && (dx * fx + dz * fz) / (d || 1) > 0.4) {
        n.damage(WEAPONS.fist.damage, 'player', this.x, this.z, 'fist');
        n.vx += fx * 4; n.vz += fz * 4;
        g.audio.punch(this);
        break;
      }
    }
  }

  // swap the character model (co-op: player 2 wears different clothes)
  restyle(look) {
    const parent = this.m.root.parent;
    if (parent) parent.remove(this.m.root);
    this.m = createHuman(look);
    (parent || this.game.scene).add(this.m.root);
  }
  syncModel() {
    if (this.vehicle) return;
    this.m.root.position.set(this.x, this.y, this.z);
    this.m.root.rotation.y = this.h;
  }
}
