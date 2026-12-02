import { clamp, angleDiff, pick, rand } from './utils.js';
import { N, roadCoord, roadW, lanesFor, nearestIdx, blockIdx, RC } from './world.js';

const DIRS = [[1, 0], [-1, 0], [0, 1], [0, -1]];

class DriverBase {
  constructor(game, v) {
    this.game = game; this.v = v; v.ai = this;
    this.stuckT = 0; this.reverseT = 0; this.reverseSteer = 0;
    this.ignoreT = 0; this.blockedT = 0;
  }
  // driver was shot: foot slips off the pedal, the car drifts and rolls to a stop
  coast(dt) {
    this.coastT = (this.coastT || 0) + dt;
    if (this.coastT > 2.5) { this.v.ctl.throttle = 0; this.v.ctl.handbrake = Math.min(0.4, (this.coastT - 2.5) * 0.1); }
  }
  steerTo(tx, tz) {
    const v = this.v;
    const want = Math.atan2(tx - v.x, tz - v.z);
    const err = angleDiff(v.h, want);
    this.angErr = err;
    return clamp(err * 2.6, -1, 1);
  }
  drive(dt, tx, tz, desired) {
    const v = this.v;
    let steer = this.steerTo(tx, tz);
    desired *= clamp(1.2 - Math.abs(this.angErr) / 1.4, 0.3, 1);
    let throttle = clamp((desired - v.forwardSpeed) * 0.35, -1, 1);
    // big heading error when slow: allow tighter turn by slowing down
    if (Math.abs(this.angErr) > 1.3 && v.forwardSpeed > 8) throttle = -0.6;
    // stuck detection
    if (this.reverseT > 0) {
      this.reverseT -= dt;
      v.ctl.throttle = -1; v.ctl.steer = this.reverseSteer; v.ctl.handbrake = 0;
      return;
    }
    if (throttle > 0.3 && Math.abs(v.forwardSpeed) < 0.8) {
      this.stuckT += dt;
      if (this.stuckT > 1.4) { this.stuckT = 0; this.reverseT = 1.1; this.reverseSteer = -Math.sign(steer || 1); }
    } else this.stuckT = Math.max(0, this.stuckT - dt);
    // target behind us: reverse-turn
    if (Math.abs(this.angErr) > 2.4 && Math.abs(v.forwardSpeed) < 4 && desired > 2) {
      this.reverseT = 0.9; this.reverseSteer = -Math.sign(this.angErr);
    }
    v.ctl.throttle = throttle; v.ctl.steer = steer; v.ctl.handbrake = 0;
  }
  // distance to the nearest obstacle in our lane ahead (Infinity if none)
  obstacleAhead(range, laneHalf = 1.8) {
    const v = this.v, g = this.game;
    const fx = Math.sin(v.h), fz = Math.cos(v.h), rx = -fz, rz = fx;
    let best = Infinity;
    const test = (x, z, w) => {
      const dx = x - v.x, dz = z - v.z;
      const along = dx * fx + dz * fz;
      if (along <= 0 || along > range) return;
      const lat = Math.abs(dx * rx + dz * rz);
      if (lat < laneHalf + w) best = Math.min(best, along);
    };
    for (const o of g.vehicles) {
      if (o === v || o.removed) continue;
      if (Math.abs(o.x - v.x) > range + 5 || Math.abs(o.z - v.z) > range + 5) continue;
      test(o.x, o.z, o.spec.wid / 2);
    }
    const p = g.player;
    if (!p.vehicle && !p.dead) test(p.x, p.z, 0.4);
    for (const n of g.npcs) {
      if (n.dead || n.vehicle) continue;
      if (Math.abs(n.x - v.x) > range || Math.abs(n.z - v.z) > range) continue;
      test(n.x, n.z, 0.4);
    }
    return best;
  }
}

// Lane-following civilian driver
export class TrafficAI extends DriverBase {
  constructor(game, v, i, j, di, dj) {
    super(game, v);
    this.kind = 'traffic';
    this.i = i; this.j = j; this.di = di; this.dj = dj;
    this.lane = pick(lanesFor(di !== 0 ? j : i));
    this.next = null;
    this.cruise = rand(10, 14);
    this.panic = 0;
    this.honkT = 0;
  }
  static spawnOnRoad(game, v, i, j, di, dj, t) {
    const ai = new TrafficAI(game, v, i, j, di, dj);
    const A = game.world.nodePos(i, j);
    const rx = -dj, rz = di;
    v.x = A.x + di * t + rx * ai.lane;
    v.z = A.z + dj * t + rz * ai.lane;
    v.h = Math.atan2(di, dj);
    v.y = game.world.groundHeight(v.x, v.z);
    v.vx = di * ai.cruise * 0.7; v.vz = dj * ai.cruise * 0.7;
    return ai;
  }
  chooseNext() {
    const bi = this.i + this.di, bj = this.j + this.dj;
    const opts = [];
    for (const [di, dj] of DIRS) {
      if (di === -this.di && dj === -this.dj) continue;
      const ni = bi + di, nj = bj + dj;
      if (ni < 0 || nj < 0 || ni > N || nj > N) continue;
      const w = di === this.di && dj === this.dj ? 2 : 1;
      for (let k = 0; k < w; k++) opts.push([di, dj]);
    }
    if (!opts.length) opts.push([-this.di, -this.dj]);
    this.next = pick(opts);
  }
  onAttacked() {
    this.panic = 12;
    if (this.v.driver && this.v.driver.npc && Math.random() < 0.35 && this.v.speed < 6) {
      this.game.npcs.exitVehicle(this.v.driver, true);
    }
  }
  onRammed(imp, byPlayer) {
    const d = this.v.driver;
    // a rare hothead takes it personally and comes after you
    if (byPlayer && imp > 2.5 && d && d.npc && d.temper === 'hothead' && !this.v.isPolice) { startRoadRage(this.game, this.v); return; }
    if (imp > 5 || (byPlayer && imp > 2.5)) this.panic = 12; // everyone else floors it and gets away
  }
  update(dt) {
    const v = this.v;
    if (this.deadDriver) { this.coast(dt); return; }
    if (!v.driver || v.dead) { v.ctl.throttle = 0; v.ctl.steer = 0; v.ctl.handbrake = v.dead ? 1 : 0.5; return; }
    this.panic = Math.max(0, this.panic - dt);
    const world = this.game.world;
    const A = world.nodePos(this.i, this.j);
    const B = world.nodePos(this.i + this.di, this.j + this.dj);
    const rx = -this.dj, rz = this.di;
    const t = (v.x - A.x) * this.di + (v.z - A.z) * this.dj;
    const L = Math.abs(B.x - A.x) + Math.abs(B.z - A.z);
    const bi = this.i + this.di, bj = this.j + this.dj;
    const crossHalf = roadW(this.di !== 0 ? bi : bj) / 2; // half-width of the road we're about to cross
    const stopT = L - crossHalf - 4.5;
    if (t > L - crossHalf - 10 && !this.next) { this.chooseNext(); const [ndi] = this.next; this.nextLane = pick(lanesFor(ndi !== 0 ? bj : bi)); }
    let tx, tz;
    const look = 6 + Math.abs(v.forwardSpeed) * 0.5;
    let desired = this.panic > 0 ? 24 : this.cruise;
    if (t < L - crossHalf - 3) {
      const tt = Math.min(t + look, L - crossHalf - 1);
      tx = A.x + this.di * tt + rx * this.lane;
      tz = A.z + this.dj * tt + rz * this.lane;
    } else {
      const [ndi, ndj] = this.next;
      const nrx = -ndj, nrz = ndi;
      const exit = roadW(ndi !== 0 ? bi : bj) / 2 + 2;
      const lane = this.nextLane || this.lane;
      tx = B.x + ndi * exit + nrx * lane;
      tz = B.z + ndj * exit + nrz * lane;
      if (ndi !== this.di || ndj !== this.dj) desired = Math.min(desired, this.panic > 0 ? 12 : 7);
      const tn = (v.x - B.x) * ndi + (v.z - B.z) * ndj;
      if (tn > exit - 1 || t > L + 10) {
        this.i = bi; this.j = bj;
        this.di = ndi; this.dj = ndj; this.next = null;
        this.lane = lane;
      }
    }
    // traffic lights: stop before the line unless already committed to the junction
    const lights = this.game.lights;
    if (lights && this.panic <= 0 && t > stopT - 28 && t < stopT + 1.5) {
      const st = lights.state(bi, bj, this.di !== 0 ? 'x' : 'z');
      if (st === 'red' || (st === 'yellow' && t < stopT - 7)) {
        desired = Math.min(desired, Math.max(0, (stopT - 1 - t) * 0.9));
        if (desired < 1) this.blockedT = 0;
      }
    }
    // obstacle avoidance
    if (this.ignoreT > 0) this.ignoreT -= dt;
    else {
      const obs = this.obstacleAhead(this.panic > 0 ? 10 : 22);
      if (obs < Infinity) {
        desired = Math.min(desired, Math.max(0, (obs - 6.5) * 0.9));
        if (desired < 1) {
          this.blockedT += dt;
          if (this.blockedT > 2.5 && this.honkT <= 0) { this.honkT = 3; this.game.audio && this.game.audio.horn(v); }
          if (this.blockedT > 6) { this.ignoreT = 2; this.blockedT = 0; }
        }
      } else this.blockedT = 0;
    }
    this.honkT -= dt;
    this.drive(dt, tx, tz, desired);
    if (desired < 0.5 && v.forwardSpeed < 2 && this.reverseT <= 0) { v.ctl.throttle = v.forwardSpeed > 0.2 ? -1 : 0; v.ctl.handbrake = 1; this.stuckT = 0; }
  }
}

// Road rage: chase and ram the player for a while, get out and fight if they're on foot nearby.
const RAGE_LINES = ['You hit my car?! You\'re DEAD!', 'Oh, you\'re gonna pay for that!', 'Come back here, maniac!', 'I just got this car detailed!'];
export function startRoadRage(game, v) {
  const p = game.player;
  const ai = new NavAI(game, v, {
    mode: 'chase', ram: true, speedF: 0.95,
    target: () => { const t = game.nearestPlayer(v.x, v.z); return t.vehicle ? { x: t.vehicle.x, z: t.vehicle.z, vx: t.vehicle.vx, vz: t.vehicle.vz, veh: true } : { x: t.x, z: t.z }; },
  });
  ai.rage = 40;
  ai.kind = 'rage';
  v.roadRage = true;
  game.audio && game.audio.horn(v);
  game.hud.subtitle(RAGE_LINES[Math.floor(Math.random() * RAGE_LINES.length)], 2.5, 'Angry driver');
  game.hud.help('That driver is <b>out for revenge</b>. Lose them, or deal with them.', 3);
  return ai;
}

// Grid-navigating driver. mode: 'chase' | 'flee' | 'goto'
export class NavAI extends DriverBase {
  constructor(game, v, opts) {
    super(game, v);
    this.kind = opts.kind || 'nav';
    this.mode = opts.mode || 'chase';
    this.getTarget = opts.target; // () => {x,z,vx,vz}
    this.speedF = opts.speedF || 1;
    this.ram = !!opts.ram;
    this.avoid = opts.avoid !== false;
    this.wp = null; this.wpT = 0;
    this.arriveDist = opts.arriveDist || 6;
    this.stopAtTarget = !!opts.stopAtTarget;
  }
  roadInfo(x, z) {
    const ri = nearestIdx(x), rj = nearestIdx(z);
    const lx = Math.abs(x - RC[ri]), lz = Math.abs(z - RC[rj]);
    const hx = roadW(ri) / 2 + 2, hz = roadW(rj) / 2 + 2;
    if (lx < hx && lz < hz) return { type: 'node', i: ri, j: rj };
    if (lx < hx) { const j0 = clamp(blockIdx(z), 0, N - 1); return { type: 'v', i: ri, a: [ri, j0], b: [ri, j0 + 1] }; }
    if (lz < hz) { const i0 = clamp(blockIdx(x), 0, N - 1); return { type: 'h', j: rj, a: [i0, rj], b: [i0 + 1, rj] }; }
    return { type: 'off', i: ri, j: rj };
  }
  score(node, tgt) {
    const p = roadCoord(node[0]), q = roadCoord(node[1]);
    if (this.mode === 'flee') return -Math.hypot(p - tgt.x, q - tgt.z) + rand(0, 30);
    return Math.abs(p - tgt.x) + Math.abs(q - tgt.z);
  }
  pickWaypoint(tgt) {
    const v = this.v;
    const info = this.roadInfo(v.x, v.z);
    const fx = Math.sin(v.h), fz = Math.cos(v.h);
    const behindPenalty = (node) => {
      const dx = roadCoord(node[0]) - v.x, dz = roadCoord(node[1]) - v.z;
      const d = Math.hypot(dx, dz) || 1;
      return (dx * fx + dz * fz) / d < -0.3 ? 60 : 0;
    };
    let cands;
    if (info.type === 'node') {
      cands = [];
      for (const [di, dj] of DIRS) {
        const ni = info.i + di, nj = info.j + dj;
        if (ni < 0 || nj < 0 || ni > N || nj > N) continue;
        cands.push([ni, nj]);
      }
    } else if (info.type === 'off') {
      const rp = this.game.world.nearestRoadPoint(v.x, v.z);
      return { x: rp.x, z: rp.z };
    } else cands = [info.a, info.b];
    let best = null, bs = Infinity;
    for (const c of cands) {
      const s = this.score(c, tgt) + behindPenalty(c);
      if (s < bs) { bs = s; best = c; }
    }
    return { x: roadCoord(best[0]), z: roadCoord(best[1]), node: best };
  }
  update(dt) {
    const v = this.v, game = this.game;
    if (this.deadDriver) { this.coast(dt); return; } // nobody at the wheel
    if (!v.driver || v.dead || this.frozen) { v.ctl.throttle = 0; v.ctl.steer = 0; v.ctl.handbrake = 1; return; }
    if (this.rage != null) {
      const p = game.player;
      this.rage -= dt;
      const px = p.vehicle ? p.vehicle.x : p.x, pz = p.vehicle ? p.vehicle.z : p.z;
      const d = Math.hypot(px - v.x, pz - v.z);
      // you got out: they get out too and come at you with their fists
      if (!p.vehicle && !p.dead && d < 9 && v.speed < 4 && v.driver && v.driver.npc) {
        const n = v.driver;
        game.npcs.exitVehicle(n, false);
        n.state = 'attack'; n.target = p; n.temper = 'hothead'; n.brawler = true;
        game.hud.subtitle('Get over here!', 1.8, 'Angry driver');
        return;
      }
      if (this.rage <= 0 || d > 220 || p.dead) { this.rage = null; this.mode = 'flee'; this.ram = false; this.speedF = 0.75; v.roadRage = false; }
    }
    const tgt = this.getTarget(this);
    if (!tgt) { v.ctl.throttle = 0; v.ctl.handbrake = 1; return; }
    const dx = tgt.x - v.x, dz = tgt.z - v.z;
    const d = Math.hypot(dx, dz);
    let tx, tz;
    let desired = v.spec.maxSpeed * this.speedF;
    const direct = this.mode !== 'flee' && d < 45 && game.world.lineOfSight(v.x, v.y + 1, v.z, tgt.x, (tgt.y || 0) + 1, tgt.z);
    if (direct) {
      const lead = this.ram && tgt.veh ? Math.min(1.2, d / 25) : 0;
      tx = tgt.x + (tgt.vx || 0) * lead; tz = tgt.z + (tgt.vz || 0) * lead;
      const ramming = this.ram && tgt.veh;
      if (this.mode === 'chase' && !ramming) {
        // approach at a speed we can still stop from
        const stopD = 9;
        desired = Math.min(desired, Math.sqrt(Math.max(0, 2 * v.spec.brake * 0.5 * (d - stopD))));
      }
      if (this.stopAtTarget && d < 30) desired = Math.min(desired, Math.max(3, d * 0.6));
      this.wp = null;
    } else {
      this.wpT -= dt;
      if (!this.wp || this.wpT <= 0 || Math.hypot(this.wp.x - v.x, this.wp.z - v.z) < 9) {
        this.wp = this.pickWaypoint(tgt);
        this.wpT = 1.5;
      }
      tx = this.wp.x; tz = this.wp.z;
      const wd = Math.hypot(tx - v.x, tz - v.z);
      // slow down for upcoming turns
      const ax = (tx - v.x) / (wd || 1), az = (tz - v.z) / (wd || 1);
      const bx = tgt.x - tx, bz = tgt.z - tz, bl = Math.hypot(bx, bz) || 1;
      const straight = (ax * bx + az * bz) / bl;
      if (straight < 0.7 && wd < 40) desired = Math.min(desired, 13 + wd * 0.4);
    }
    if (this.avoid && !this.ram) {
      const obs = this.obstacleAhead(14, 1.5);
      if (obs < Infinity && this.ignoreT <= 0) {
        desired = Math.min(desired, Math.max(2, obs - 5));
        this.blockedT += dt;
        if (this.blockedT > 3) { this.ignoreT = 2; this.blockedT = 0; }
      } else this.blockedT = 0;
      this.ignoreT -= dt;
    }
    this.drive(dt, tx, tz, desired);
  }
}
