import * as THREE from 'three';
import { Vehicle } from './vehicle.js';
import { NavAI } from './ai.js';
import { rand, clamp, pick, angleDiff } from './utils.js';
import { N, roadCoord, nearestIdx } from './world.js';

const THRESH = [0, 10, 45, 110, 230, 420];
const CRIMES = {
  shoot: { heat: 12, needCop: true, radius: 45 },
  assault: { heat: 6, needCop: true, radius: 35 },
  kill: { heat: 30, needCop: false },
  runover: { heat: 14, needCop: false },
  hurtcop: { cop: true, heat: 30, needCop: false },
  killcop: { cop: true, heat: 70, needCop: false },
  carjack: { heat: 12, needCop: true, radius: 40 },
  copcar: { cop: true, heat: 25, needCop: false },
  stealcop: { cop: true, heat: 30, needCop: false },
  property: { heat: 4, needCop: true, radius: 30 },
  explode: { heat: 25, needCop: false },
};

class Helicopter {
  constructor(game) {
    this.game = game;
    const g = new THREE.Group();
    const body = new THREE.Mesh(new THREE.BoxGeometry(2.2, 2, 5), new THREE.MeshPhongMaterial({ color: '#1b2a4a', shininess: 60 }));
    body.position.y = 0;
    const glass = new THREE.Mesh(new THREE.BoxGeometry(2, 1.3, 1.4), new THREE.MeshPhongMaterial({ color: '#1d2a36', shininess: 120 }));
    glass.position.set(0, 0.2, 2.6);
    const tail = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.6, 5), new THREE.MeshPhongMaterial({ color: '#1b2a4a' }));
    tail.position.set(0, 0.4, -4.5);
    const fin = new THREE.Mesh(new THREE.BoxGeometry(0.15, 1.6, 0.9), new THREE.MeshPhongMaterial({ color: '#eee' }));
    fin.position.set(0, 1, -6.8);
    const skidMat = new THREE.MeshLambertMaterial({ color: '#333' });
    const sk1 = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.15, 4.5), skidMat); sk1.position.set(1, -1.3, 0);
    const sk2 = sk1.clone(); sk2.position.x = -1;
    this.rotor = new THREE.Mesh(new THREE.BoxGeometry(11, 0.08, 0.4), new THREE.MeshLambertMaterial({ color: '#222' }));
    this.rotor.position.y = 1.3;
    const r2 = this.rotor.clone(); r2.rotation.y = Math.PI / 2; this.rotor.add(r2); r2.position.set(0, 0, 0);
    this.tailRotor = new THREE.Mesh(new THREE.BoxGeometry(0.08, 1.8, 0.2), new THREE.MeshLambertMaterial({ color: '#222' }));
    this.tailRotor.position.set(0.3, 0.8, -6.8);
    g.add(body, glass, tail, fin, sk1, sk2, this.rotor, this.tailRotor);
    body.castShadow = true;
    // searchlight cone
    const cone = new THREE.Mesh(new THREE.ConeGeometry(6, 40, 16, 1, true).translate(0, -20, 0), new THREE.MeshBasicMaterial({ color: '#fffbe0', transparent: true, opacity: 0.08, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }));
    this.cone = cone;
    g.add(cone);
    this.group = g;
    game.scene.add(g);
    const p = game.player;
    const a = rand(0, Math.PI * 2);
    this.x = p.x + Math.cos(a) * 200; this.z = p.z + Math.sin(a) * 200; this.y = 60;
    this.h = 0; this.vx = 0; this.vz = 0;
    this.health = 600; this.dead = false;
    this.fireT = 2; this.orbit = rand(0, 6.28);
  }
  damage(d) {
    if (this.dead) return;
    this.health -= d;
    if (this.health <= 0) {
      this.dead = true; this.fallV = 0;
      this.game.police.crime('explode', this.x, this.z);
      this.game.stats.helis = (this.game.stats.helis || 0) + 1;
    }
  }
  update(dt) {
    const g = this.game, p = g.player;
    this.rotor.rotation.y += dt * 30;
    this.tailRotor.rotation.x += dt * 40;
    if (this.dead) {
      this.fallV += 15 * dt;
      this.y -= this.fallV * dt;
      this.h += dt * 4;
      g.effects.fire(this.x, this.y, this.z);
      const gh = g.world.groundHeight(this.x, this.z);
      if (this.y < gh + 1 || g.world.query(this.x, this.z, 2).some((c) => c.maxY > this.y)) {
        g.explosion(this.x, this.y, this.z, 9, 300, null);
        this.remove();
        return 'gone';
      }
    } else {
      const tx = (p.vehicle ? p.vehicle.x : p.x), tz = (p.vehicle ? p.vehicle.z : p.z);
      this.orbit += dt * 0.25;
      const ox = tx + Math.cos(this.orbit) * 30, oz = tz + Math.sin(this.orbit) * 30;
      const dx = ox - this.x, dz = oz - this.z;
      const d = Math.hypot(dx, dz);
      const sp = Math.min(40, d * 0.8);
      this.vx += ((dx / (d || 1)) * sp - this.vx) * Math.min(1, dt * 1.2);
      this.vz += ((dz / (d || 1)) * sp - this.vz) * Math.min(1, dt * 1.2);
      this.x += this.vx * dt; this.z += this.vz * dt;
      // keep above buildings
      let maxH = 0;
      for (const c of g.world.query(this.x, this.z, 15)) maxH = Math.max(maxH, c.maxY);
      const ty = Math.max(45, maxH + 18);
      this.y += (ty - this.y) * Math.min(1, dt * 0.8);
      const face = Math.atan2(tx - this.x, tz - this.z);
      this.h += angleDiff(this.h, face) * Math.min(1, dt * 2);
      // shoot
      const pd = Math.hypot(tx - this.x, tz - this.z);
      this.fireT -= dt;
      if (this.fireT <= 0 && pd < 70 && !p.dead) {
        this.fireT = 0.25;
        this.burst = (this.burst || 0) + 1;
        if (this.burst > 6) { this.burst = 0; this.fireT = 2.5; }
        const py = (p.vehicle ? p.vehicle.y : p.y) + 1;
        if (g.world.lineOfSight(this.x, this.y - 2, this.z, tx, py, tz)) {
          const hit = Math.random() < 0.25;
          const ex = tx + (hit ? 0 : rand(-3, 3)), ez = tz + (hit ? 0 : rand(-3, 3));
          g.effects.tracer(this.x, this.y - 1.5, this.z, ex, py, ez);
          g.audio.gunshot('rifle', this);
          if (hit) { if (p.vehicle) p.vehicle.damage(25); else p.damage(9, this); }
          else g.effects.impact(ex, g.world.groundHeight(ex, ez) + 0.1, ez);
        }
      }
      this.cone.visible = g.nightFactor > 0.3;
      if (this.cone.visible) {
        // point cone at player
        const dy = this.y - ((p.vehicle ? p.vehicle.y : p.y));
        const ang = Math.atan2(pd, dy);
        this.cone.rotation.set(0, 0, 0);
        this.cone.lookAt(tx, (p.vehicle ? p.vehicle.y : p.y), tz);
        this.cone.rotateX(-Math.PI / 2);
        this.cone.scale.set(1, Math.hypot(pd, dy) / 40, 1);
        void ang;
      }
    }
    this.group.position.set(this.x, this.y, this.z);
    this.group.rotation.set(clamp(Math.hypot(this.vx, this.vz) * 0.008, 0, 0.25), this.h, 0, 'YXZ');
  }
  remove() { this.game.scene.remove(this.group); this.removed = true; }
}

export class Police {
  constructor(game) {
    this.game = game;
    this.heat = 0;
    this.level = 0;
    this.seen = false;
    this.unseenT = 0;
    this.lastSeen = { x: 0, z: 0 };
    this.cars = [];
    this.heli = null;
    this.spawnT = 0;
    this.arrestT = 0;
    this.flash = 0;
    this.chaseTarget = (ai) => {
      if (this.level === 0) return null;
      // each car chases whichever player is closest to it
      const pl = ai && ai.v ? this.game.nearestPlayer(ai.v.x, ai.v.z) : this.game.player;
      if (pl.isRemote) { const rv = pl.vehicle; return rv ? { x: rv.x, z: rv.z, vx: rv.vx, vz: rv.vz, y: rv.y, veh: true } : { x: pl.x, z: pl.z, vx: pl.vx, vz: pl.vz, y: pl.y }; }
      if (this.seen) return pl.vehicle ? { x: pl.vehicle.x, z: pl.vehicle.z, vx: pl.vehicle.vx, vz: pl.vehicle.vz, y: pl.vehicle.y, veh: true } : { x: pl.x, z: pl.z, vx: pl.vx, vz: pl.vz, y: pl.y };
      return { x: this.lastSeen.x, z: this.lastSeen.z };
    };
  }
  setLevel(l) {
    l = clamp(l, 0, 5);
    if (l > this.level) {
      this.level = l;
      this.heat = Math.max(this.heat, THRESH[l]);
      this.unseenT = 0;
      this.game.hud.wantedUp();
      const p = this.game.player;
      this.lastSeen = { x: p.x, z: p.z };
    }
  }
  clear() {
    this.level = 0; this.heat = 0; this.unseenT = 0;
    for (const c of this.cars) { c.sirenOn = false; c.policeRelease = true; }
    this.cars = [];
    this.game.hud.wantedCleared && this.game.hud.wantedCleared();
  }
  copNear(x, z, r) {
    for (const n of this.game.npcs) {
      if ((n.kind === 'cop' || n.kind === 'swat') && !n.dead) {
        const nx = n.vehicle ? n.vehicle.x : n.x, nz = n.vehicle ? n.vehicle.z : n.z;
        if (Math.hypot(nx - x, nz - z) < r) return true;
      }
    }
    return false;
  }
  crime(type, x, z) {
    const c = CRIMES[type];
    if (!c) return;
    // the guest's crimes are judged by the host
    const net = this.game.net;
    if (net && net.isGuest) { if (!net.mute) net.send({ t: 'crime', c: type, x, z }); return; }
    if (this.game.noPolice) return;
    // Not wanted yet and no cop around: only a witness phoning it in brings the police.
    // Crimes against the police themselves are always seen.
    if (this.level === 0 && !c.cop && !this.copNear(x, z, c.radius || 40)) {
      this.game.npcs.callWitness(type, x, z, c.heat);
      return;
    }
    this.addHeat(c, x, z);
  }
  // a witness got through to dispatch
  report(type, x, z) {
    const c = CRIMES[type];
    if (!c || this.game.noPolice) return;
    this.addHeat(c, x, z);
    if (this.level === 0 && c.heat >= 6) this.setLevel(1);
  }
  addHeat(c, x, z) {
    this.heat += c.heat;
    let l = 0;
    for (let i = 1; i <= 5; i++) if (this.heat >= THRESH[i]) l = i;
    if (l > this.level) this.setLevel(l);
    if (this.level > 0) { this.unseenT = 0; this.lastSeen = { x, z }; }
  }

  spawnCar() {
    const g = this.game, p = g.player;
    const px = p.vehicle ? p.vehicle.x : p.x, pz = p.vehicle ? p.vehicle.z : p.z;
    // pick a road node 110-200m away
    for (let tries = 0; tries < 12; tries++) {
      const i = Math.floor(rand(0, N + 1)), j = Math.floor(rand(0, N + 1));
      const x = roadCoord(i), z = roadCoord(j);
      const d = Math.hypot(x - px, z - pz);
      if (d < 100 || d > 220) continue;
      const type = this.level >= 4 && Math.random() < 0.4 ? 'suv' : 'police';
      const v = new Vehicle(g, type, x, z, Math.atan2(px - x, pz - z), type === 'suv' ? '#111' : undefined);
      g.vehicles.push(v);
      const kind = this.level >= 4 ? 'swat' : 'cop';
      const driver = g.npcs.spawn(kind, x, z);
      g.npcs.putInVehicle(driver, v);
      v.isPolice = true;
      v.sirenOn = true;
      const ai = new NavAI(g, v, {
        kind: 'police', mode: 'chase', ram: this.level >= 3,
        speedF: 0.85 + this.level * 0.03,
        target: this.chaseTarget,
      });
      ai.isCop = true;
      // passenger cop at 2+ stars
      if (this.level >= 2) v.passengerKind = kind;
      this.cars.push(v);
      return v;
    }
    return null;
  }

  // Park two cruisers across the road at the next junction ahead of the player.
  spawnRoadblock(pv) {
    const g = this.game;
    const sp = pv.speed || 1;
    const dx = pv.vx / sp, dz = pv.vz / sp;
    const alongX = Math.abs(dx) > Math.abs(dz);
    const ni = nearestIdx(pv.x), nj = nearestIdx(pv.z);
    for (let k = 2; k <= 3; k++) {
      const i = alongX ? ni + Math.sign(dx) * k : ni, j = alongX ? nj : nj + Math.sign(dz) * k;
      if (i < 0 || j < 0 || i > N || j > N) continue;
      const x = roadCoord(i), z = roadCoord(j);
      if (Math.hypot(x - pv.x, z - pv.z) < 110) continue;
      const h = alongX ? 0 : Math.PI / 2; // parked across the direction of travel
      for (const off of [-3, 3]) {
        const cx = alongX ? x - Math.sign(dx) * 10 : x + off, cz = alongX ? z + off : z - Math.sign(dz) * 10;
        const v = new Vehicle(g, this.level >= 4 ? 'suv' : 'police', cx, cz, h + (off > 0 ? 0.3 : -0.3), this.level >= 4 ? '#111' : undefined);
        v.isPolice = true; v.sirenOn = true; v.roadblock = true;
        g.vehicles.push(v);
        const cop = g.npcs.spawn(this.level >= 4 ? 'swat' : 'cop', cx - (alongX ? Math.sign(dx) * 3 : 0), cz - (alongX ? 0 : Math.sign(dz) * 3));
        cop.state = 'attack'; cop.target = g.player;
      }
      g.hud.help('Roadblock ahead!', 2);
      return;
    }
  }

  update(dt) {
    const g = this.game, p = g.player;
    this.flash += dt;
    if (p.dead || g.inCutscene) return;
    // prune
    this.cars = this.cars.filter((c) => !c.removed && !c.dead);
    const px = p.vehicle ? p.vehicle.x : p.x, pz = p.vehicle ? p.vehicle.z : p.z, py = (p.vehicle ? p.vehicle.y : p.y) + 1.2;

    if (this.level > 0) {
      // is the player seen by any cop?
      const sight = 55 + this.level * 15;
      let seen = false;
      for (const n of g.npcs) {
        if (n.dead || (n.kind !== 'cop' && n.kind !== 'swat')) continue;
        const nx = n.vehicle ? n.vehicle.x : n.x, nz = n.vehicle ? n.vehicle.z : n.z;
        const d = Math.hypot(nx - px, nz - pz);
        if (d < 18 || (d < sight && g.world.lineOfSight(nx, (n.vehicle ? n.vehicle.y : n.y) + 1.5, nz, px, py, pz))) { seen = true; break; }
      }
      if (this.heli && !this.heli.dead) {
        const d = Math.hypot(this.heli.x - px, this.heli.z - pz);
        if (d < 90 && g.world.lineOfSight(this.heli.x, this.heli.y - 2, this.heli.z, px, py, pz)) seen = true;
      }
      this.seen = seen;
      if (seen) { this.unseenT = 0; this.lastSeen = { x: px, z: pz }; }
      else {
        this.unseenT += dt;
        if (this.unseenT > 8 + this.level * 4) this.clear();
      }
      // spawn reinforcements
      const want = [0, 1, 2, 3, 4, 6][this.level];
      this.spawnT -= dt;
      if (this.cars.length < want && this.spawnT <= 0) {
        this.spawnT = 3.5 - this.level * 0.4;
        this.spawnCar();
      }
      if (this.level >= 4 && !this.heli) this.heli = new Helicopter(g);
      this.roadblockT = (this.roadblockT ?? 12) - dt;
      if (this.level >= 3 && p.vehicle && p.vehicle.speed > 12 && this.roadblockT <= 0) {
        this.roadblockT = 30 - this.level * 3;
        this.spawnRoadblock(p.vehicle);
      }
      // nearby patrol cars join the chase
      for (const v of g.vehicles) {
        if (!v.isPatrol || v.isPolice || v.dead || !(v.driver && v.driver.npc)) continue;
        if (Math.hypot(v.x - px, v.z - pz) > 160 || this.cars.length >= 8) continue;
        v.isPolice = true; v.sirenOn = true;
        const ai = new NavAI(g, v, { kind: 'police', mode: 'chase', ram: this.level >= 3, speedF: 0.85, target: this.chaseTarget });
        ai.isCop = true;
        this.cars.push(v);
      }
      // cops get out when close
      for (const v of this.cars) {
        const d = Math.hypot(v.x - px, v.z - pz);
        if (v.driver && v.driver.npc && d < 16 && v.speed < 4 && (!p.vehicle || p.vehicle.speed < 5)) {
          const drv = v.driver;
          g.npcs.exitVehicle(drv, false);
          drv.state = 'attack'; drv.target = p;
          if (v.passengerKind) {
            const p2 = g.npcs.spawn(v.passengerKind, v.x - Math.cos(v.h) * 1.6, v.z + Math.sin(v.h) * 1.6);
            p2.state = 'attack'; p2.target = p; v.passengerKind = null;
          }
        }
      }
      // arrest
      if (!p.vehicle || p.vehicle.speed < 1) {
        let close = false;
        for (const n of g.npcs) {
          if ((n.kind === 'cop' || n.kind === 'swat') && !n.dead && !n.vehicle && Math.hypot(n.x - px, n.z - pz) < 1.6) { close = true; break; }
        }
        if (close && (this.level <= 1 || (p.vehicle == null && p.speed < 1.5 && this.level <= 2))) {
          this.arrestT += dt;
          if (this.arrestT > (p.vehicle ? 2 : 1.2)) { this.arrestT = 0; g.playerDied('busted'); }
        } else this.arrestT = Math.max(0, this.arrestT - dt);
      } else this.arrestT = 0;
    }
    if (this.heli) {
      if (this.level < 4 && !this.heli.dead) {
        // fly away
        this.heli.y += dt * 10; this.heli.x += dt * 30;
        this.heli.group.position.set(this.heli.x, this.heli.y, this.heli.z);
        if (this.heli.y > 140) { this.heli.remove(); this.heli = null; }
      } else if (this.heli.update(dt) === 'gone') this.heli = null;
    }
    // released police cars: just drive off / despawn when far
    for (const v of g.vehicles) {
      if (v.policeRelease && v.ai && v.ai.kind === 'police') {
        v.ai.getTarget = () => ({ x: g.player.x, z: g.player.z });
        v.ai.mode = 'flee';
        v.sirenOn = false;
      }
    }
  }
}
