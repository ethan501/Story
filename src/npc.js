import * as THREE from 'three';
import { createHuman, animateHuman, randomLook } from './character.js';
import { clamp, rand, pick, angleDiff, chance } from './utils.js';
import { circleVsAABB, circleVsOBB } from './physics.js';
import { blockBounds, N, CURB, WATER_Y, districtOf, blockIdx } from './world.js';
import { WEAPONS } from './weapons.js';

const COP_LOOK = () => ({ skin: randomLook().skin, hair: '#222', shirt: '#1d3b6e', pants: '#14213d', shoes: '#111', cap: '#14213d', sleeves: '#1d3b6e', outfit: chance(0.25) ? 'f_casual' : 'm_casual2', top: '#1d3b6e', bottom: '#14213d' });
const SWAT_LOOK = () => ({ skin: randomLook().skin, hair: '#222', shirt: '#2b2b2b', pants: '#1f1f1f', shoes: '#111', cap: '#111', vest: '#3a3a3a', sleeves: '#2b2b2b', outfit: 'm_swat' });
const GANG_LOOK = () => ({ ...randomLook(), shirt: pick(['#b3122e', '#8e0e22', '#d11a3a']), cap: chance(0.5) ? '#b3122e' : null, pants: '#1f1f1f', outfit: pick(['m_punk', 'm_casual', 'm_casual2', 'f_punk']), top: pick(['#b3122e', '#8e0e22', '#d11a3a']), bottom: '#1f1f1f' });
const HOOD_LOOK = () => ({ ...randomLook(), shirt: pick(['#e0821f', '#f2f2f2', '#c8711a']), cap: chance(0.6) ? '#e0821f' : null, pants: pick(['#2b3a55', '#1f1f1f', '#5a5a5a']), longHair: false, skirt: null, outfit: pick(['m_casual', 'm_casual2', 'm_beach']), top: pick(['#e0821f', '#c8711a', '#f2f2f2']), bottom: pick(['#2b3a55', '#1f1f1f', '#5a5a5a']) });

let nid = 1;

export class NPC {
  constructor(game, kind, x, z, look) {
    this.id = nid++;
    this.npc = true;
    this.game = game;
    this.kind = kind;
    const lk = look || (kind === 'cop' ? COP_LOOK() : kind === 'swat' ? SWAT_LOOK() : kind === 'gang' ? GANG_LOOK() : randomLook());
    this.m = createHuman(lk);
    game.scene.add(this.m.root);
    this.x = x; this.z = z; this.y = game.world.groundHeight(x, z); this.h = rand(0, 6.28);
    this.vx = 0; this.vz = 0; this.vy = 0;
    this.health = kind === 'swat' ? 160 : kind === 'cop' ? 110 : kind === 'gang' ? 100 : 80;
    this.state = 'wander';
    this.vehicle = null;
    this.weapon = kind === 'cop' ? 'pistol' : kind === 'swat' ? 'smg' : kind === 'gang' ? (chance(0.5) ? 'pistol' : 'smg') : null;
    this.fireT = rand(0.5, 1.5);
    this.dead = false; this.deadT = 0;
    this.speed = 0;
    this.fleeT = 0; this.fleeX = 0; this.fleeZ = 0;
    this.persistent = false;
    this.hostile = kind === 'cop' || kind === 'swat' ? false : false;
    // personality: most people avoid trouble; a rare few are hotheads who fight back or chase you down
    this.temper = kind === 'civ' ? (chance(0.07) ? 'hothead' : 'calm') : null;
    this.brawler = this.temper === 'hothead';
    this.bumpT = 0;
    this.walkSpeed = rand(1.2, 1.8);
    this.punchT = 0; this.punchAnim = 0;
    this.knocked = 0;
    this.radius = 0.35;
    this.target = null;
    this.reactT = 0;
    this.home = { x, z };
    this.surrender = 0;
    this.initPath();
  }

  initPath() {
    const g = this.game;
    const bx = clamp(blockIdx(this.x), 0, N - 1);
    const bz = clamp(blockIdx(this.z), 0, N - 1);
    this.bx = bx; this.bz = bz;
    // nearest corner
    let best = 0, bd = Infinity;
    for (let c = 0; c < 4; c++) {
      const p = this.cornerPos(c);
      const d = Math.hypot(p.x - this.x, p.z - this.z);
      if (d < bd) { bd = d; best = c; }
    }
    this.corner = best;
    this.cdir = chance(0.5) ? 1 : -1;
    this.goal = this.cornerPos(best);
  }
  cornerPos(c, bx = this.bx, bz = this.bz) {
    const b = blockBounds(bx, bz);
    const ins = 2;
    const xs = [b.x0 + ins, b.x1 - ins, b.x1 - ins, b.x0 + ins];
    const zs = [b.z0 + ins, b.z0 + ins, b.z1 - ins, b.z1 - ins];
    return { x: xs[c], z: zs[c] };
  }
  nextCorner() {
    // maybe cross the street to a neighbouring block
    if (chance(0.25)) {
      const c = this.corner;
      const opts = [];
      // [neighbour dx, dz, new corner]
      const map = { 0: [[-1, 0, 1], [0, -1, 3]], 1: [[1, 0, 0], [0, -1, 2]], 2: [[1, 0, 3], [0, 1, 1]], 3: [[-1, 0, 2], [0, 1, 0]] };
      for (const [dx, dz, nc] of map[c]) {
        const nbx = this.bx + dx, nbz = this.bz + dz;
        if (nbx >= 0 && nbz >= 0 && nbx < N && nbz < N) opts.push([nbx, nbz, nc]);
      }
      if (opts.length) {
        const [nbx, nbz, nc] = pick(opts);
        this.bx = nbx; this.bz = nbz; this.corner = nc;
        this.goal = this.cornerPos(nc);
        return;
      }
    }
    this.corner = (this.corner + this.cdir + 4) % 4;
    this.goal = this.cornerPos(this.corner);
  }

  damage(amount, attacker, hx, hz, weapon) {
    if (this.dead) return;
    if (this.kind === 'swat') amount *= 0.7;
    this.health -= amount;
    this.game.effects.blood(this.x, this.y + 1.2, this.z);
    if (attacker === 'player') {
      this.lastAttacker = 'player';
      const police = this.game.police;
      if (this.kind === 'cop' || this.kind === 'swat') police.crime('hurtcop', this.x, this.z);
      else if (this.kind === 'civ') police.crime('assault', this.x, this.z);
    }
    if (this.health <= 0) { this.die(attacker, weapon); return; }
    if (this.state === 'phone') this.endCall();
    if (this.vehicle) { if (this.vehicle.ai && this.vehicle.ai.onAttacked) this.vehicle.ai.onAttacked(); this.game.audio && this.game.audio.hurt(this); return; }
    // reactions
    if (this.kind === 'civ') {
      if (this.brawler && weapon === 'fist') { this.state = 'attack'; this.target = attacker === 'player' ? this.game.player : null; }
      else this.startFlee(hx ?? this.x, hz ?? this.z, 12);
    } else if (this.kind === 'gang' || this.kind === 'target') {
      if (attacker === 'player') { this.hostile = true; this.state = 'attack'; this.target = this.game.player; }
    }
    this.game.audio && this.game.audio.hurt(this);
  }

  die(attacker, weapon) {
    if (this.state === 'phone') this.endCall();
    this.dead = true; this.state = 'dead'; this.health = 0; this.deadT = 0;
    if (this.vehicle) {
      // shot at the wheel: slump over and let the car roll on
      const v = this.vehicle;
      v.driver = null; v.corpse = this;
      if (v.ai) v.ai.deadDriver = true;
      v.ctl.throttle = Math.random() < 0.5 ? 0.35 : 0; v.ctl.steer = (Math.random() - 0.5) * 0.5; v.ctl.handbrake = 0;
    }
    const g = this.game;
    g.effects.blood(this.x, this.y + 0.5, this.z, 14);
    if (attacker === 'player') {
      if (this.kind === 'cop' || this.kind === 'swat') g.police.crime('killcop', this.x, this.z);
      else if (this.kind === 'civ') g.police.crime('kill', this.x, this.z);
      g.stats.kills++;
    }
    // drops
    if (this.kind === 'civ') g.pickups.spawn('cash', this.x, this.z, Math.floor(rand(5, 60)));
    else if (this.kind === 'cop') g.pickups.spawn('ammo', this.x, this.z, 'pistol');
    else if (this.kind === 'swat') g.pickups.spawn('ammo', this.x, this.z, 'smg');
    else if (this.kind === 'gang') {
      if (chance(0.5)) g.pickups.spawn('ammo', this.x, this.z, this.weapon || 'pistol');
      else g.pickups.spawn('cash', this.x, this.z, Math.floor(rand(40, 150)));
    }
    if (this.onDeath) this.onDeath(attacker);
    g.noise(this.x, this.z, 25, 'death');
  }

  // ---- witnesses: run a few steps, then phone the police unless stopped
  startCall(type, x, z) {
    this.state = 'phone'; this.call = { type, x, z, t: 0 };
    this.fleeX = x; this.fleeZ = z;
    if (!this.phoneIcon) {
      const g = this.game;
      this.phoneIcon = g.npcs.makePhoneIcon();
      this.m.root.add(this.phoneIcon);
    }
    this.phoneIcon.visible = true;
    this.m.setProp && this.m.setProp('phone');
  }
  endCall() {
    this.call = null;
    if (this.phoneIcon) this.phoneIcon.visible = false;
    this.m.setProp && this.m.setProp(null);
    if (this.state === 'phone') this.state = 'wander';
  }
  // the player walked into us
  bumped(player) {
    if (this.bumpT > 0 || this.state === 'attack' || this.state === 'phone') return;
    this.bumpT = 3;
    const g = this.game;
    if (this.temper === 'hothead') {
      this.state = 'attack'; this.target = player;
      g.hud.subtitle(pick(['You got a problem?!', 'Watch where you\'re going!', 'Oh, you wanna go?', 'Big mistake, pal.']), 2.2, 'Pedestrian');
    } else {
      if (chance(0.4)) g.hud.subtitle(pick(['Hey, watch it!', 'Excuse YOU.', 'Ugh, tourists...', 'Sorry! Sorry!']), 1.8, 'Pedestrian');
      // step back out of the way, then carry on
      this.state = 'flee'; this.fleeT = 1.5; this.fleeX = player.x; this.fleeZ = player.z; this.calmFlee = true;
    }
  }

  startFlee(fx, fz, t) {
    if (this.dead || this.vehicle) return;
    if (this.state === 'phone') return;
    if (this.kind !== 'civ') return;
    this.state = 'flee';
    this.fleeX = fx; this.fleeZ = fz;
    this.fleeT = t + rand(0, 4);
    if (chance(0.3)) this.game.audio && this.game.audio.scream(this);
  }

  hearNoise(x, z, kind) {
    if (this.dead || this.vehicle) return;
    if (this.kind === 'civ') {
      if (this.state !== 'attack' && this.state !== 'phone') this.startFlee(x, z, 10);
    } else if (this.kind === 'gang' && kind === 'shot' && Math.hypot(x - this.x, z - this.z) < 30) {
      if (this.persistent || this.game.player.lastShotNear(this.x, this.z, 30)) { this.hostile = true; this.state = 'attack'; this.target = this.game.player; }
    }
  }

  hitByVehicle(v, speed) {
    const dmg = speed * 7;
    const nx = v.vx / (speed || 1), nz = v.vz / (speed || 1);
    this.vx = v.vx * 0.9 + rand(-1, 1); this.vz = v.vz * 0.9 + rand(-1, 1);
    this.vy = 3 + speed * 0.25;
    this.knocked = 1.6;
    this.game.audio && this.game.audio.thud(this);
    if (v.driver === 'player' || v.remoteDriven) {
      this.lastAttacker = 'player';
      if (this.kind === 'civ') this.game.police.crime('runover', this.x, this.z);
      if (this.kind === 'cop' || this.kind === 'swat') this.game.police.crime('hurtcop', this.x, this.z);
    }
    this.health -= dmg;
    if (this.health <= 0) this.die(v.driver === 'player' || v.remoteDriven ? 'player' : null, 'car');
    else if (this.kind === 'civ') this.startFlee(this.x - nx, this.z - nz, 10);
  }

  // on-foot movement with collisions
  move(dt, dx, dz, speed) {
    const g = this.game, world = g.world;
    const l = Math.hypot(dx, dz);
    if (l > 0.01) {
      const tvx = (dx / l) * speed, tvz = (dz / l) * speed;
      this.vx += (tvx - this.vx) * Math.min(1, dt * 8);
      this.vz += (tvz - this.vz) * Math.min(1, dt * 8);
      const want = Math.atan2(dx, dz);
      this.h += angleDiff(this.h, want) * Math.min(1, dt * 10);
    } else {
      this.vx *= Math.exp(-dt * 10); this.vz *= Math.exp(-dt * 10);
    }
    this.x += this.vx * dt; this.z += this.vz * dt;
    const cand = world.query(this.x, this.z, 1);
    for (const c of cand) {
      if (c.maxY < this.y + 0.5 || c.minY > this.y + 1.7) continue;
      const res = circleVsAABB(this.x, this.z, this.radius, c);
      if (res) { this.x += res.nx * res.pen; this.z += res.nz * res.pen; this.blocked = true; }
    }
    this.speed = Math.hypot(this.vx, this.vz);
  }

  update(dt) {
    const g = this.game, world = g.world, player = g.player;
    if (this.vehicle) {
      animateHuman(this.m, dt, 0, { seated: true, gun: false, headPitch: this.dead ? 0.9 : 0 });
      if (this.dead) { this.deadT += dt; this.m.body.rotation.z = 0.35; }
      return;
    }
    // knocked into the air
    if (this.knocked > 0) {
      this.knocked -= dt;
      this.vy -= 20 * dt;
      this.x += this.vx * dt; this.z += this.vz * dt; this.y += this.vy * dt;
      const gh = world.groundHeight(this.x, this.z, this.y);
      if (this.y <= gh) { this.y = gh; this.vy = 0; this.vx *= 0.6; this.vz *= 0.6; }
      for (const c of world.query(this.x, this.z, 1)) {
        const res = circleVsAABB(this.x, this.z, this.radius, c);
        if (res && c.maxY > this.y) { this.x += res.nx * res.pen; this.z += res.nz * res.pen; this.vx *= -0.3; this.vz *= -0.3; }
      }
      this.m.body.rotation.x -= dt * 9;
      this.syncModel();
      if (this.knocked <= 0 && !this.dead) this.m.body.rotation.x = 0;
      return;
    }
    if (this.dead) {
      this.deadT += dt;
      animateHuman(this.m, dt, 0, { dead: true });
      this.y = world.groundHeight(this.x, this.z, this.y);
      this.syncModel();
      return;
    }
    this.reactT -= dt;
    this.punchT -= dt;
    this.punchAnim = Math.max(0, this.punchAnim - dt * 3);
    let mx = 0, mz = 0, sp = 0, aim = false;
    const pd = Math.hypot(player.x - this.x, player.z - this.z);

    // dodge the player's car
    if (player.vehicle && pd < 12 && this.state !== 'attack' && this.kind === 'civ') {
      const v = player.vehicle;
      const s = v.speed;
      if (s > 6) {
        const rx = this.x - v.x, rz = this.z - v.z;
        const along = (rx * v.vx + rz * v.vz) / s;
        const lat = Math.abs(rx * v.vz - rz * v.vx) / s;
        if (along > 0 && along < s * 1.2 && lat < 2.5 && this.reactT <= 0) {
          this.reactT = 1;
          this.state = 'flee'; this.fleeT = 3; this.fleeX = v.x; this.fleeZ = v.z;
          // dive sideways
          const side = (rx * v.vz - rz * v.vx) > 0 ? 1 : -1;
          this.vx = (v.vz / s) * side * 6; this.vz = (-v.vx / s) * side * 6;
        }
      }
    }

    // police behaviour
    if ((this.kind === 'cop' || this.kind === 'swat') && g.police.level > 0 && !g.allPlayersDead()) {
      // go after whichever player is closest
      if (this.state !== 'attack' || !this.target || this.target.dead || (this.retargetT = (this.retargetT || 0) - dt) <= 0) { this.retargetT = 2; this.target = g.nearestPlayer(this.x, this.z); }
      this.state = 'attack';
    } else if ((this.kind === 'cop' || this.kind === 'swat') && this.state === 'attack') {
      this.state = 'wander'; this.initPath();
    }

    this.bumpT -= dt;
    if (this.kind === 'civ' && !player.vehicle && !player.dead && pd < 0.9 && player.speed > 1.2) this.bumped(player);

    switch (this.state) {
      case 'phone': {
        const c = this.call;
        if (!c) { this.state = 'wander'; this.initPath(); break; }
        c.t += dt;
        const cd = Math.hypot(this.x - c.x, this.z - c.z);
        if (c.t < 2.2 && cd < 14) { mx = this.x - c.x; mz = this.z - c.z; sp = 4.6; } // get some distance first
        else {
          this.h += angleDiff(this.h, Math.atan2(c.x - this.x, c.z - this.z)) * Math.min(1, dt * 4);
          if (!c.dialing) { c.dialing = true; c.t = Math.max(c.t, 2.2); }
        }
        // a gun pointed at you ends the call
        if (player.aiming && !player.vehicle && pd < 28 && player.aimDir) {
          const ax = (this.x - player.x) / (pd || 1), az = (this.z - player.z) / (pd || 1);
          if (ax * player.aimDir.x + az * player.aimDir.z > 0.93) {
            this.endCall(); this.surrender = 2.5; this.startFlee(player.x, player.z, 12);
            g.hud.subtitle(pick(['Okay, okay! No cops!', "I didn't see nothing!", 'Please! I hung up!']), 2, 'Witness');
            break;
          }
        }
        if (c.t > 6.5) { // call connected
          g.police.report(c.type, c.x, c.z);
          g.hud.help('A witness <b>reported you</b> to the police.', 3);
          this.endCall(); this.startFlee(player.x, player.z, 8);
        }
        break;
      }
      case 'wander': {
        const dx = this.goal.x - this.x, dz = this.goal.z - this.z;
        if (Math.hypot(dx, dz) < 1.2) this.nextCorner();
        mx = dx; mz = dz; sp = this.walkSpeed;
        // turf gangs don't like guns pointed at them
        if (this.kind === 'gang' && !this.hostile && pd < 16 && player.aiming && !player.vehicle) {
          this.hostile = true; this.state = 'attack'; this.target = player;
          if (chance(0.5)) this.game.hud.subtitle(pick(["You lost, homie?", 'Wrong block, fool!', "Point that somewhere else!"]), 2.2, 'Southside');
        }
        if (this.kind === 'gang' && this.guard) {
          // guards loiter near home
          const hx = this.home.x - this.x, hz = this.home.z - this.z;
          if (Math.hypot(hx, hz) > 4) { mx = hx; mz = hz; sp = 1.5; } else { mx = 0; mz = 0; sp = 0; }
          if (pd < 18 && (player.aiming || this.persistent)) { this.hostile = true; this.state = 'attack'; this.target = player; }
        }
        break;
      }
      case 'idle': mx = 0; mz = 0; break;
      case 'flee': {
        this.fleeT -= dt;
        mx = this.x - this.fleeX; mz = this.z - this.fleeZ;
        // bias toward sidewalk corners to avoid walls
        if (this.blocked) { const t = mx; mx = -mz; mz = t; }
        sp = this.calmFlee ? 2.6 : 5.2;
        if (this.fleeT <= 0) { this.state = 'wander'; this.calmFlee = false; this.initPath(); }
        break;
      }
      case 'attack': {
        const t = this.target;
        if (!t || t.dead) { this.state = this.kind === 'civ' ? 'wander' : 'wander'; this.initPath(); break; }
        const tx = t.vehicle ? t.vehicle.x : t.x, tz = t.vehicle ? t.vehicle.z : t.z;
        const dx = tx - this.x, dz = tz - this.z;
        const d = Math.hypot(dx, dz);
        const wanted = g.police.level;
        const isCop = this.kind === 'cop' || this.kind === 'swat';
        const los = d < 60 && world.lineOfSight(this.x, this.y + 1.5, this.z, tx, (t.y || 0) + 1.2, tz);
        if (isCop && wanted <= 1) {
          // try to arrest: approach
          if (d > 1.3) { mx = dx; mz = dz; sp = 5.5; }
          else { mx = 0; mz = 0; this.h = Math.atan2(dx, dz); }
          aim = d < 15;
        } else if (!this.weapon) {
          // melee
          if (d > 1.2) { mx = dx; mz = dz; sp = 5; }
          else {
            this.h = Math.atan2(dx, dz);
            if (this.punchT <= 0) {
              this.punchT = 0.8; this.punchAnim = 1;
              if (!t.vehicle) t.damage(8, this);
              g.audio && g.audio.punch(this);
            }
          }
          if (d > 50) { this.state = 'wander'; this.initPath(); }
        } else {
          const range = this.weapon === 'shotgun' ? 10 : 28;
          if (!los || d > range) { mx = dx; mz = dz; sp = 5.5; }
          else if (d < 6) { mx = -dx; mz = -dz; sp = 2; }
          else { mx = 0; mz = 0; }
          if (los && d < range + 10) {
            aim = true;
            this.h += angleDiff(this.h, Math.atan2(dx, dz)) * Math.min(1, dt * 12);
            this.fireT -= dt;
            if (this.fireT <= 0) {
              const w = WEAPONS[this.weapon];
              this.fireT = w.rate * (this.kind === 'swat' ? 2.2 : 3.5) + rand(0.1, 0.6);
              this.shootAt(t, tx, tz, d);
            }
          }
        }
        break;
      }
    }
    this.blocked = false;
    // walk away from other peds (light separation)
    this.move(dt, mx, mz, sp);
    // vehicles push / hit
    for (const v of g.vehicles) {
      if (Math.abs(v.x - this.x) > 6 || Math.abs(v.z - this.z) > 6) continue;
      const res = circleVsOBB(this.x, this.z, this.radius, v.x, v.z, v.h, v.spec.wid / 2, v.spec.len / 2);
      if (!res) continue;
      const s = v.speed;
      if (s > 5 && Math.abs(v.y - this.y) < 1.5) { this.hitByVehicle(v, s); return; }
      this.x += res.nx * res.pen; this.z += res.nz * res.pen;
    }
    // water: civilians drown slowly
    const gh = world.groundHeight(this.x, this.z, this.y);
    this.y = gh < WATER_Y ? WATER_Y - 0.9 : gh;
    this.m.setWeapon(this.weapon);
    this.lastAim = aim;
    if (this.surrender > 0) this.surrender -= dt;
    animateHuman(this.m, dt, this.speed, { phone: this.state === 'phone' && this.call && this.call.dialing, aim, gun: !!this.weapon && (aim || this.m.skinned), punch: this.punchAnim, handsUp: this.surrender > 0, twoHanded: !!(this.weapon && WEAPONS[this.weapon] && WEAPONS[this.weapon].twoHanded) });
    this.syncModel();
  }

  shootAt(t, tx, tz, d) {
    const g = this.game;
    const w = WEAPONS[this.weapon];
    let acc = clamp(0.6 - d / 50, 0.08, 0.45);
    const lvl = g.police.level;
    if (this.kind === 'cop' || this.kind === 'swat') acc *= [1, 0.6, 0.7, 0.85, 1, 1.1][lvl] || 1;
    if (t.vehicle) acc *= 0.8;
    if (t.speed > 5) acc *= 0.6;
    if (g.difficulty) acc *= g.difficulty;
    const hit = Math.random() < acc;
    const ox = this.x + Math.sin(this.h) * 0.5 - Math.cos(this.h) * 0.3, oz = this.z + Math.cos(this.h) * 0.5 + Math.sin(this.h) * 0.3;
    const oy = this.y + 1.35;
    const ex = hit ? tx : tx + rand(-2.5, 2.5), ez = hit ? tz : tz + rand(-2.5, 2.5);
    const ey = (t.y || 0) + (hit ? 1.1 : rand(0.3, 2.5));
    g.effects.tracer(ox, oy, oz, ex, ey, ez);
    g.effects.flash(ox, oy, oz);
    g.audio && g.audio.gunshot(this.weapon, this);
    if (hit) {
      if (t.vehicle) { t.vehicle.damage(w.damage * 0.8, 'npc'); if (Math.random() < 0.25) t.damage(w.damage * 0.3, this); }
      else t.damage(w.damage * 0.35, this);
    } else g.effects.impact(ex, ey, ez);
  }

  syncModel() {
    this.m.root.position.set(this.x, this.y, this.z);
    this.m.root.rotation.y = this.h;
  }

  remove() {
    if (this.m.root.parent) this.m.root.parent.remove(this.m.root);
    this.removed = true;
  }
}

export class NPCManager {
  constructor(game) {
    this.game = game;
    this.list = [];
    this.spawnT = 0;
    this.maxCiv = 34;
  }
  [Symbol.iterator]() { return this.list[Symbol.iterator](); }
  get length() { return this.list.length; }
  add(n) { this.list.push(n); return n; }

  spawn(kind, x, z, look) {
    return this.add(new NPC(this.game, kind, x, z, look));
  }

  putInVehicle(npc, v) {
    npc.vehicle = v; v.driver = npc;
    npc.state = 'driving';
    const s = v.spec;
    v.model.add(npc.m.root);
    npc.m.root.position.set(s.wid * 0.22, s.hgt > 2 ? 0.28 : Math.min(-0.32, s.hgt - 1.78), s.len * (s.cabin[1] + 0.02));
    npc.m.root.rotation.set(0, 0, 0);
  }

  exitVehicle(npc, flee) {
    const v = npc.vehicle;
    if (!v) return;
    v.driver = null;
    npc.vehicle = null;
    v.model.remove(npc.m.root);
    this.game.scene.add(npc.m.root);
    const lx = Math.cos(v.h), lz = -Math.sin(v.h);
    npc.x = v.x + lx * (v.spec.wid / 2 + 0.6);
    npc.z = v.z + lz * (v.spec.wid / 2 + 0.6);
    npc.y = this.game.world.groundHeight(npc.x, npc.z, v.y);
    npc.h = v.h;
    npc.state = 'wander';
    npc.initPath();
    if (flee) npc.startFlee(this.game.player.x, this.game.player.z, 14);
    npc.syncModel();
  }

  update(dt) {
    const g = this.game;
    const focus = g.focusPoints();
    const { x: px, z: pz } = focus[Math.floor(Math.random() * focus.length)];
    const maxCiv = this.maxCiv * (focus.length > 1 ? 1.5 : 1);
    // spawn civilians near a player
    this.spawnT -= dt;
    let civs = 0;
    for (const n of this.list) if (n.kind === 'civ' && !n.vehicle) civs++;
    if (this.spawnT <= 0 && civs < maxCiv) {
      this.spawnT = 0.15;
      const a = rand(0, Math.PI * 2), r = rand(45, 100);
      const sx = px + Math.cos(a) * r, sz = pz + Math.sin(a) * r;
      const bx = blockIdx(sx), bz = blockIdx(sz);
      if (bx >= 0 && bz >= 0 && bx < N && bz < N) {
        const b = blockBounds(bx, bz);
        const side = Math.floor(rand(0, 4));
        let x, z;
        const t = rand(0.1, 0.9);
        if (side === 0) { x = b.x0 + 2 + (b.x1 - b.x0 - 4) * t; z = b.z0 + 2; }
        else if (side === 1) { x = b.x0 + 2 + (b.x1 - b.x0 - 4) * t; z = b.z1 - 2; }
        else if (side === 2) { x = b.x0 + 2; z = b.z0 + 2 + (b.z1 - b.z0 - 4) * t; }
        else { x = b.x1 - 2; z = b.z0 + 2 + (b.z1 - b.z0 - 4) * t; }
        const d = districtOf(bx, bz);
        if ((d === 'hood' || d === 'court') && chance(0.35)) {
          const n = this.spawn('gang', x, z, HOOD_LOOK());
          n.weapon = chance(0.55) ? 'pistol' : null; n.turf = true;
        } else if (d !== 'industrial' || chance(0.4)) {
          const n = this.spawn('civ', x, z);
          if (d === 'industrial' && chance(0.5)) { n.kind = 'gang'; n.weapon = chance(0.5) ? 'pistol' : null; }
        }
      }
    }
    for (let i = this.list.length - 1; i >= 0; i--) {
      const n = this.list[i];
      if (n.removed) { this.list.splice(i, 1); continue; }
      const nx = n.vehicle ? n.vehicle.x : n.x, nz = n.vehicle ? n.vehicle.z : n.z;
      let d2 = Infinity;
      for (const f of focus) { const dx = nx - f.x, dz = nz - f.z; d2 = Math.min(d2, dx * dx + dz * dz); }
      const far = d2 > 160 * 160;
      if (!n.persistent && ((far && !n.vehicle) || (n.dead && (n.deadT > 40 || d2 > 90 * 90)))) {
        n.remove(); this.list.splice(i, 1); continue;
      }
      if (n.vehicle && n.vehicle.removed) { n.remove(); this.list.splice(i, 1); continue; }
      if (d2 > 220 * 220 && !n.persistent) continue; // too far to simulate
      n.update(dt);
    }
  }

  // A crime nobody in uniform saw: the nearest civilian with a clear view may phone it in.
  callWitness(type, x, z, heat) {
    const g = this.game;
    for (const n of this.list) {
      if (n.state === 'phone' && n.call && Math.hypot(n.call.x - x, n.call.z - z) < 70) {
        // already calling about us: make it the worse crime
        if ((heat || 0) > (n.call.heat || 0)) { n.call.type = type; n.call.heat = heat; n.call.x = x; n.call.z = z; }
        return true;
      }
    }
    let best = null, bd = 45;
    for (const n of this.list) {
      if (n.kind !== 'civ' || n.dead || n.vehicle || n.state === 'attack' || n.knocked > 0 || n.surrender > 0) continue;
      const d = Math.hypot(n.x - x, n.z - z);
      if (d >= bd) continue;
      if (!g.world.lineOfSight(n.x, n.y + 1.6, n.z, x, g.world.groundHeight(x, z) + 1.2, z)) continue;
      best = n; bd = d;
    }
    if (!best) return false;
    best.startCall(type, x, z);
    best.call.heat = heat;
    g.hud.help('&#128241; A witness is <b>calling the police</b>! Stop them or get out of here.', 3);
    return true;
  }
  makePhoneIcon() {
    if (!this.phoneTex) {
      const c = document.createElement('canvas'); c.width = c.height = 64;
      const x = c.getContext('2d');
      x.fillStyle = '#ff3b3b'; x.beginPath(); x.arc(32, 32, 28, 0, Math.PI * 2); x.fill();
      x.fillStyle = '#fff'; x.fillRect(23, 14, 18, 34); x.fillStyle = '#ff3b3b'; x.fillRect(26, 18, 12, 22); x.fillStyle = '#fff'; x.fillRect(30, 43, 4, 3);
      this.phoneTex = new THREE.CanvasTexture(c); this.phoneTex.colorSpace = THREE.SRGBColorSpace;
    }
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: this.phoneTex, depthTest: false, transparent: true }));
    sp.scale.set(0.5, 0.5, 0.5); sp.position.y = 2.25; sp.renderOrder = 5;
    return sp;
  }

  noise(x, z, r, kind) {
    for (const n of this.list) {
      if (n.dead) continue;
      const d = Math.hypot(n.x - x, n.z - z);
      if (d < r) n.hearNoise(x, z, kind);
    }
  }
}
