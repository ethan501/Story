import { Vehicle } from './vehicle.js';
import { NavAI, TrafficAI, startRoadRage } from './ai.js';
import { roadCoord, blockBounds, CURB } from './world.js';
import { rand, pick, formatMoney } from './utils.js';

// ---------------------------------------------------------------------------
// Base mission helper
// ---------------------------------------------------------------------------
class Mission {
  constructor(game, mm) {
    this.game = game; this.mm = mm;
    this.stage = 'intro';
    this.lines = []; this.lineT = 0;
    this.markers = []; this.vehicles = []; this.npcs = []; this.pickups = [];
    this.blipList = [];
    this.timeLeft = null;
    this.t = 0;
  }
  say(lines) { this.lines.push(...lines); }
  get talking() { return this.lines.length > 0 || this.lineT > 0; }
  marker(x, z, color = '#ffd34d', opts = {}) { const m = this.game.markers.add(x, z, color, opts); this.markers.push(m); return m; }
  removeMarker(m) { this.game.markers.remove(m); this.markers = this.markers.filter((x) => x !== m); }
  vehicle(type, x, z, h, color) {
    const v = new Vehicle(this.game, type, x, z, h, color);
    v.persistent = true; v.mission = this;
    this.game.vehicles.push(v);
    this.vehicles.push(v);
    return v;
  }
  npc(kind, x, z, look) {
    const n = this.game.npcs.spawn(kind, x, z, look);
    n.persistent = true; this.npcs.push(n);
    return n;
  }
  objective(t) { this.game.hud.objective(t); }
  get p() { return this.game.player; }
  get pv() { return this.game.player.vehicle; }
  pos() { const p = this.p; return p.vehicle ? { x: p.vehicle.x, z: p.vehicle.z } : { x: p.x, z: p.z }; }
  // co-op aware helpers: either player counts
  get partner() { const n = this.game.net; return n && n.connected ? n.remote : null; }
  inVeh(v) { if (!v) return false; const r = this.partner; return this.game.player.vehicle === v || !!(r && r.vehicle === v); }
  near(x, z, r) {
    const q = this.pos(); if (Math.hypot(q.x - x, q.z - z) < r) return true;
    const o = this.partner; if (!o || o.dead) return false;
    const ox = o.vehicle ? o.vehicle.x : o.x, oz = o.vehicle ? o.vehicle.z : o.z;
    return Math.hypot(ox - x, oz - z) < r;
  }
  ejectAll(v) { if (this.game.player.vehicle === v) this.game.player.exitVehicle(true); if (this.game.net) this.game.net.ejectRemote(v); }
  giveAll(id, ammo) { this.p.giveWeapon(id, ammo); if (this.game.net) this.game.net.give(id, ammo); }
  pass() { this.mm.pass(this); }
  fail(reason) { this.mm.fail(this, reason); }
  baseUpdate(dt) {
    this.t += dt;
    if (this.lineT > 0) this.lineT -= dt;
    else if (this.lines.length) {
      const [spk, text, dur] = this.lines.shift();
      const d = dur || Math.max(2.5, text.length * 0.055);
      this.game.hud.subtitle(text, d, spk);
      this.lineT = d;
    }
    if (this.timeLeft != null) {
      this.timeLeft -= dt;
      this.game.hud.timer(this.timeLeft);
      if (this.timeLeft <= 0) { this.fail("You ran out of time"); return false; }
    }
    return true;
  }
  cleanup() {
    for (const m of this.markers) this.game.markers.remove(m);
    for (const v of this.vehicles) { v.persistent = false; v.mission = null; v.blip = null; }
    for (const n of this.npcs) { n.persistent = false; n.blip = null; }
    for (const p of this.pickups) { this.game.scene.remove(p.grp); const i = this.game.pickups.list.indexOf(p); if (i >= 0) this.game.pickups.list.splice(i, 1); }
    this.game.hud.timer(null);
    this.game.hud.objective('');
    this.game.hud.counter('');
  }
  blips() { return this.blipList; }
  target() { return null; }
}

const roadSpot = (i, j, axis, t, lane = 6) => {
  // point on the road between node (i,j) and next node along axis at distance t, offset into lane
  if (axis === 'x') return { x: roadCoord(i) + t, z: roadCoord(j) + lane, h: Math.PI / 2 };
  return { x: roadCoord(i) - lane, z: roadCoord(j) + t, h: 0 };
};

// ---------------------------------------------------------------------------
// 1. Wheels Up
// ---------------------------------------------------------------------------
class WheelsUp extends Mission {
  static id = 'wheels'; static title = 'Wheels Up'; static giver = 'ines'; static requires = [];
  start() {
    const L = this.game.world.locations;
    this.say([
      ['Ines', "So you're Marco's cousin. Fresh off the ferry and already broke, huh?"],
      ['Ines', 'I got a buyer who wants a Furia GT. Red one, parked by the hotels on Coral Beach.'],
      ['Ines', "Bring it back here in one piece. Scratches come out of your cut."],
    ]);
    const b = blockBounds(10, 2);
    this.car = this.vehicle('sports', b.x1 - 30, b.z0 + 10, Math.PI / 2, '#d4141e');
    this.car.locked = false;
    this.garage = { x: L.ines.rx, z: L.ines.rz };
    this.stage = 'steal';
    this.objective('Steal the <b style="color:#4da3ff">Furia GT</b> from Coral Beach');
  }
  update(dt) {
    if (this.car.dead) return this.fail('The car was destroyed');
    if (this.stage === 'steal') {
      this.blipList = [{ x: this.car.x, z: this.car.z, color: '#4da3ff', size: 9, edge: true }];
      if (this.inVeh(this.car)) {
        this.stage = 'return';
        this.game.police.setLevel(1);
        this.game.hud.help('The alarm tripped! Lose the cops or just get the car to Ines.');
        this.objective('Take the car to <b style="color:#ffd34d">Ines\' Garage</b>');
        this.dest = this.marker(this.garage.x, this.garage.z, '#ffd34d', { radius: 3.5 });
      }
    } else if (this.stage === 'return') {
      this.blipList = [{ x: this.garage.x, z: this.garage.z, color: '#ffd34d', size: 9, edge: true }];
      if (!this.inVeh(this.car)) {
        this.blipList.push({ x: this.car.x, z: this.car.z, color: '#4da3ff', size: 9, edge: true });
        this.objective('Get back in the <b style="color:#4da3ff">Furia GT</b>');
      } else this.objective('Take the car to <b style="color:#ffd34d">Ines\' Garage</b>');
      if (this.inVeh(this.car) && this.game.markers.inside(this.dest, this.car.x, this.car.z, 1) && this.car.speed < 6) {
        const pct = this.car.health / this.car.maxHealth;
        this.reward = 1000 + Math.round(pct * 1000);
        this.ejectAll(this.car);
        this.car.locked = true;
        this.say([['Ines', pct > 0.8 ? 'Not a scratch. Maybe you are worth something.' : 'Looks like you drove it through a car wash made of rocks. Still, it runs.']]);
        this.pass();
      }
    }
  }
  target() { return this.stage === 'steal' ? { x: this.car.x, z: this.car.z, color: '#4da3ff' } : { ...this.garage, color: '#ffd34d' }; }
}

// ---------------------------------------------------------------------------
// 2. Collections
// ---------------------------------------------------------------------------
class Collections extends Mission {
  static id = 'collections'; static title = 'Collections'; static giver = 'ines'; static requires = ['wheels'];
  start() {
    this.say([
      ['Ines', 'Benny Rocha owes me eight grand and keeps "forgetting".'],
      ['Ines', 'He hangs out in Northgate Park with a couple of his boys. Remind him.'],
      ['Ines', "Here, take my old pistol. Try not to shoot yourself."],
    ]);
    this.giveAll('pistol', 48);
    this.p.weapon = 'pistol';
    const b = blockBounds(5, 0);
    const cx = (b.x0 + b.x1) / 2, cz = (b.z0 + b.z1) / 2;
    this.benny = this.npc('target', cx + 6, cz + 6, { skin: '#d9a77a', hair: '#2a1a10', shirt: '#f5d142', pants: '#2b2b2b', shoes: '#fff', outfit: 'm_beach', top: '#f5d142', bottom: '#2b2b2b' });
    this.benny.state = 'idle'; this.benny.weapon = 'pistol'; this.benny.health = 140;
    this.guards = [this.npc('gang', cx + 3, cz + 9), this.npc('gang', cx + 9, cz + 3)];
    for (const g of this.guards) { g.guard = true; g.home = { x: g.x, z: g.z }; g.state = 'wander'; }
    this.car = this.vehicle('muscle', cx, b.z1 + 5, Math.PI / 2, '#f5d142');
    this.stage = 'find';
    this.objective('Find <b style="color:#ff4d4d">Benny</b> in Northgate Park');
    this.escapeT = 0;
  }
  update(dt) {
    const B = this.benny;
    if (B.dead) {
      this.say([['Ines', "Benny's not going to forget again. Good work."]]);
      this.reward = 3000;
      return this.pass();
    }
    const bx = B.vehicle ? B.vehicle.x : B.x, bz = B.vehicle ? B.vehicle.z : B.z;
    this.blipList = [{ x: bx, z: bz, color: '#ff4d4d', size: 9, edge: true }];
    for (const g of this.guards) if (!g.dead) this.blipList.push({ x: g.x, z: g.z, color: '#ff8080', size: 5 });
    if (this.stage === 'find') {
      if (this.near(bx, bz, 28) || B.health < 140) {
        this.stage = 'flee';
        this.say([['Benny', "Ines sent you? Tell her she can wait! Boys, handle this!"]]);
        for (const g of this.guards) { g.hostile = true; g.state = 'attack'; g.target = this.p; }
        B.state = 'runToCar';
        this.objective('Take out <b style="color:#ff4d4d">Benny</b>');
      }
    } else if (this.stage === 'flee') {
      if (!B.vehicle && B.state === 'runToCar' && !this.car.dead && this.car.driver == null) {
        // run to the car
        const dx = this.car.x - B.x, dz = this.car.z - B.z;
        B.state = 'idle';
        B.move(dt, dx, dz, 5.5);
        B.state = 'runToCar';
        if (Math.hypot(dx, dz) < 3) {
          this.game.npcs.putInVehicle(B, this.car);
          new NavAI(this.game, this.car, { mode: 'flee', speedF: 0.75, target: () => this.pos() });
          this.game.hud.help("He's getting away! Wreck his car or shoot him out of it.");
        }
      } else if (!B.vehicle && B.state === 'runToCar') {
        B.state = 'attack'; B.hostile = true; B.target = this.p;
      }
      if (B.vehicle && (B.vehicle.health < B.vehicle.maxHealth * 0.4 || B.vehicle.sinking)) {
        this.game.npcs.exitVehicle(B, false);
        B.state = 'attack'; B.hostile = true; B.target = this.p;
      }
      const d = Math.hypot(bx - this.pos().x, bz - this.pos().z);
      if (d > 320) { this.escapeT += dt; this.game.hud.help('Benny is getting away!', 1); if (this.escapeT > 8) return this.fail('Benny got away'); }
      else this.escapeT = 0;
    }
  }
  target() { const B = this.benny; return { x: B.vehicle ? B.vehicle.x : B.x, z: B.vehicle ? B.vehicle.z : B.z, color: '#ff4d4d' }; }
}

// ---------------------------------------------------------------------------
// 3. Hot Package
// ---------------------------------------------------------------------------
class HotPackage extends Mission {
  static id = 'package'; static title = 'Hot Package'; static giver = 'dex'; static requires = ['wheels'];
  start() {
    const L = this.game.world.locations;
    this.say([
      ['Dex', "Ines says you can drive. Let's find out."],
      ['Dex', "Van's out front. Package goes up to the observatory on top of Vista Heights."],
      ['Dex', "Cops are already watching this place. Don't you dare lead them to the drop."],
    ]);
    this.van = this.vehicle('van', L.dex.rx, L.dex.rz + 10, 0, '#e8e8e8');
    this.drop = this.game.world.observatory ? { ...this.game.world.observatory } : { x: roadCoord(0) + 2, z: roadCoord(0) - 22 };
    this.stage = 'getin';
    this.objective('Get in the <b style="color:#4da3ff">van</b>');
  }
  update(dt) {
    if (this.van.dead) return this.fail('The van was destroyed');
    if (this.stage === 'getin') {
      this.blipList = [{ x: this.van.x, z: this.van.z, color: '#4da3ff', size: 9, edge: true }];
      if (this.inVeh(this.van)) {
        this.stage = 'drive';
        this.game.police.setLevel(2);
        this.timeLeft = 240;
        this.dest = this.marker(this.drop.x, this.drop.z, '#ffd34d', { radius: 4 });
        this.game.hud.help('Police are on you! Lose your wanted level before reaching the drop.');
      }
    } else if (this.stage === 'drive') {
      const wanted = this.game.police.level > 0;
      this.blipList = [{ x: this.drop.x, z: this.drop.z, color: '#ffd34d', size: 9, edge: true }];
      if (!this.inVeh(this.van)) {
        this.blipList.push({ x: this.van.x, z: this.van.z, color: '#4da3ff', size: 9, edge: true });
        this.objective('Get back in the <b style="color:#4da3ff">van</b>');
      } else this.objective(wanted ? '<b style="color:#ff6060">Lose the cops</b>, then go to the <b style="color:#ffd34d">drop</b>' : 'Deliver the package to the <b style="color:#ffd34d">drop</b>');
      if (this.inVeh(this.van) && this.game.markers.inside(this.dest, this.van.x, this.van.z, 1.5)) {
        if (wanted) { this.game.hud.help('Not with the cops on your tail!', 2); return; }
        if (this.van.speed < 6) {
          this.reward = 4000 + Math.max(0, Math.round(this.timeLeft * 5));
          this.say([['Dex', "Clean drop. You're hired."]]);
          this.pass();
        }
      }
    }
  }
  target() { return this.stage === 'getin' ? { x: this.van.x, z: this.van.z, color: '#4da3ff' } : { ...this.drop, color: '#ffd34d' }; }
}

// ---------------------------------------------------------------------------
// 4. Night Race
// ---------------------------------------------------------------------------
class NightRace extends Mission {
  static id = 'race'; static title = 'Street Race'; static giver = 'dex'; static requires = ['package'];
  start() {
    this.say([
      ['Dex', 'Rich kids run a street race through downtown on the weekends.'],
      ['Dex', "I put your name down. Win, and the purse is yours. I brought you something fast."],
    ]);
    const route = [[4, 3], [8, 3], [8, 6], [10, 6], [10, 9], [6, 9], [6, 7], [3, 7], [3, 4], [4, 3]];
    this.cps = route.map(([i, j]) => ({ x: roadCoord(i), z: roadCoord(j) }));
    const sx = roadCoord(4) - 60, sz = roadCoord(3);
    this.startPos = { x: sx, z: sz };
    this.stage = 'goto';
    this.startMarker = this.marker(sx, sz + 2, '#ffd34d', { radius: 5 });
    this.myCar = this.vehicle('sports', sx - 30, sz + 5, Math.PI / 2, '#20e3ff');
    this.objective('Go to the <b style="color:#ffd34d">race start</b>');
  }
  setupRace() {
    const g = this.game;
    this.removeMarker(this.startMarker);
    const v = this.pv;
    v.x = this.startPos.x; v.z = this.startPos.z + 2.5; v.h = Math.PI / 2; v.vx = v.vz = 0; v.spin = 0;
    this.racers = [];
    const types = [['sports', '#ff2e88'], ['muscle', '#ffe03a'], ['sports', '#9d4dff']];
    types.forEach(([t, c], k) => {
      const lane = [-2.5, 2.5, -2.5][k];
      const back = k === 2 ? -8 : k === 1 ? -8 : 0;
      const rv = this.vehicle(t, this.startPos.x + back, this.startPos.z + lane - (k === 0 ? 0 : 0), Math.PI / 2, c);
      if (k === 0) { rv.z = this.startPos.z - 2.5; }
      rv.health = rv.maxHealth = rv.maxHealth * 2;
      const d = this.npc('civ', rv.x, rv.z);
      d.health = 400;
      g.npcs.putInVehicle(d, rv);
      const r = { v: rv, cp: 0, done: false };
      new NavAI(g, rv, { mode: 'goto', speedF: [0.86, 0.82, 0.8][k], avoid: false, target: () => this.cps[Math.min(r.cp, this.cps.length - 1)] });
      rv.ai.frozen = true;
      this.racers.push(r);
    });
    this.myCp = 0;
    this.count = 4;
    this.stage = 'countdown';
    this.objective('Get ready...');
  }
  update(dt) {
    const g = this.game;
    if (this.stage === 'goto') {
      this.blipList = [{ x: this.startPos.x, z: this.startPos.z, color: '#ffd34d', size: 9, edge: true }];
      if (!this.myCar.dead) this.blipList.push({ x: this.myCar.x, z: this.myCar.z, color: '#4da3ff', size: 7 });
      if (this.pv && this.game.markers.inside(this.startMarker, this.pv.x, this.pv.z, 2)) {
        if (this.pv.spec.maxSpeed < 50) { g.hud.help('You need something faster. Grab the car Dex left nearby.', 2); return; }
        this.setupRace();
      } else if (!this.pv) this.objective('Get a fast car and go to the <b style="color:#ffd34d">race start</b>');
      else this.objective('Go to the <b style="color:#ffd34d">race start</b>');
      return;
    }
    if (this.stage === 'countdown') {
      const prev = Math.ceil(this.count);
      this.count -= dt;
      const now = Math.ceil(this.count);
      if (this.pv) { this.pv.vx = this.pv.vz = 0; }
      for (const r of this.racers) { r.v.ctl.throttle = 0; r.v.vx = r.v.vz = 0; }
      if (now !== prev && now > 0 && now < 4) { g.hud.msg(String(now), '', 0.9, '#fff'); g.audio.beep(); }
      if (this.count <= 0) {
        g.hud.msg('GO!', '', 1, '#3dff8a'); g.audio.checkpoint();
        this.stage = 'race';
        for (const r of this.racers) r.v.ai.frozen = false;
        this.cpMarker = this.marker(this.cps[0].x, this.cps[0].z, '#ffd34d', { radius: 8, height: 4 });
        this.raceT = 0;
      }
      return;
    }
    if (this.stage === 'race') {
      this.raceT += dt;
      if (!this.pv || this.pv.dead) { this.offT = (this.offT || 0) + dt; g.hud.help('Get back in a car!', 1); if (this.offT > 15) return this.fail('You abandoned the race'); }
      else this.offT = 0;
      for (const r of this.racers) {
        if (r.done || r.v.dead) continue;
        const c = this.cps[r.cp];
        if (Math.hypot(r.v.x - c.x, r.v.z - c.z) < 14) { r.cp++; if (r.cp >= this.cps.length) { r.done = true; r.finishT = this.raceT; r.v.ai.frozen = true; } }
      }
      const c = this.cps[this.myCp];
      const q = this.pos();
      if (Math.hypot(q.x - c.x, q.z - c.z) < 10) {
        this.myCp++;
        g.audio.checkpoint();
        this.removeMarker(this.cpMarker);
        if (this.myCp >= this.cps.length) {
          const ahead = this.racers.filter((r) => r.done).length;
          if (ahead === 0) { this.reward = 5000; g.hud.subtitle('First place! The purse is yours.', 3); return this.pass(); }
          return this.fail(`You finished ${['1st', '2nd', '3rd', '4th'][ahead]}`);
        }
        const n = this.cps[this.myCp];
        this.cpMarker = this.marker(n.x, n.z, '#ffd34d', { radius: 8, height: 4 });
      }
      // position
      const myScore = this.myCp * 10000 - Math.hypot(q.x - c.x, q.z - c.z);
      let pos = 1;
      for (const r of this.racers) {
        const rc = this.cps[Math.min(r.cp, this.cps.length - 1)];
        const s = r.done ? 1e9 : r.cp * 10000 - Math.hypot(r.v.x - rc.x, r.v.z - rc.z);
        if (s > myScore) pos++;
      }
      g.hud.counter(`POS <b>${pos}/4</b> &nbsp; CP <b>${this.myCp}/${this.cps.length}</b>`);
      this.objective('Win the race!');
      this.blipList = [{ x: c.x, z: c.z, color: '#ffd34d', size: 9, edge: true }];
      const nn = this.cps[this.myCp + 1];
      if (nn) this.blipList.push({ x: nn.x, z: nn.z, color: '#ffd34d', size: 5 });
      for (const r of this.racers) this.blipList.push({ x: r.v.x, z: r.v.z, color: '#4da3ff', size: 6 });
    }
  }
  target() {
    if (this.stage === 'goto') return { ...this.startPos, color: '#ffd34d' };
    if (this.stage === 'race') return { ...this.cps[this.myCp], color: '#ffd34d' };
    return null;
  }
}

// ---------------------------------------------------------------------------
// 5. Dockside
// ---------------------------------------------------------------------------
class Dockside extends Mission {
  static id = 'docks'; static title = 'Red Tide'; static giver = 'dex'; static requires = ['package'];
  start() {
    this.say([
      ['Dex', 'The Red Tide crew jacked one of my trucks. It\'s sitting in their container yard down south.'],
      ['Dex', "Get it back and drive it to Ines. Take this, you'll need more than a pistol."],
    ]);
    this.giveAll('smg', 150);
    this.p.weapon = 'smg';
    const b = blockBounds(11, 11);
    const cx = (b.x0 + b.x1) / 2, cz = b.z1 + 5;
    this.truck = this.vehicle('truck', cx, cz, Math.PI / 2, '#3d6b9b');
    this.gang = [];
    for (let k = 0; k < 7; k++) {
      const n = this.npc('gang', cx - 14 + k * 4.5 + rand(-1, 1), cz + (k % 2 ? -4 : 4));
      n.guard = true; n.home = { x: n.x, z: n.z }; n.weapon = k % 3 === 0 ? 'smg' : 'pistol';
      n.state = 'wander';
      this.gang.push(n);
    }
    this.stage = 'yard';
    this.objective('Steal the <b style="color:#4da3ff">truck</b> from the Red Tide yard');
    this.L = this.game.world.locations;
  }
  update(dt) {
    const g = this.game;
    if (this.truck.dead) return this.fail('The truck was destroyed');
    const alive = this.gang.filter((n) => !n.dead);
    this.blipList = alive.map((n) => ({ x: n.x, z: n.z, color: '#ff4d4d', size: 5 }));
    if (this.stage === 'yard') {
      this.blipList.push({ x: this.truck.x, z: this.truck.z, color: '#4da3ff', size: 9, edge: true });
      if (this.near(this.truck.x, this.truck.z, 35)) {
        for (const n of alive) { n.hostile = true; if (n.state !== 'attack') { n.state = 'attack'; n.target = this.p; } }
      }
      if (this.inVeh(this.truck)) {
        this.stage = 'deliver';
        this.dest = this.marker(this.L.ines.rx, this.L.ines.rz, '#ffd34d', { radius: 4.5 });
        this.say([['Dex', "They'll come after you. Keep moving!"]]);
        // chasers
        for (let k = 0; k < 2; k++) {
          const v = this.vehicle(pick(['muscle', 'suv']), roadCoord(10) + 6, roadCoord(9 + k) + 20, 0, '#8e0e22');
          const d = this.npc('gang', v.x, v.z); d.weapon = 'smg';
          g.npcs.putInVehicle(d, v);
          new NavAI(g, v, { mode: 'chase', ram: true, speedF: 0.8, target: () => { const pv = this.game.player.vehicle; return pv ? { x: pv.x, z: pv.z, vx: pv.vx, vz: pv.vz, veh: true } : { x: this.p.x, z: this.p.z }; } });
          v.gangChaser = true;
        }
      }
    } else if (this.stage === 'deliver') {
      this.blipList.push({ x: this.L.ines.rx, z: this.L.ines.rz, color: '#ffd34d', size: 9, edge: true });
      for (const v of this.vehicles) if (v.gangChaser && !v.dead) {
        this.blipList.push({ x: v.x, z: v.z, color: '#ff4d4d', size: 7 });
        // gang drivers bail out and fight when the player is on foot nearby
        if (v.driver && v.driver.npc && !this.pv && Math.hypot(v.x - this.p.x, v.z - this.p.z) < 20 && v.speed < 5) {
          const d = v.driver; g.npcs.exitVehicle(d, false); d.hostile = true; d.state = 'attack'; d.target = this.p;
        }
      }
      if (!this.inVeh(this.truck)) {
        this.blipList.push({ x: this.truck.x, z: this.truck.z, color: '#4da3ff', size: 9, edge: true });
        this.objective('Get back in the <b style="color:#4da3ff">truck</b>');
      } else this.objective('Deliver the truck to <b style="color:#ffd34d">Ines\' Garage</b>');
      if (this.inVeh(this.truck) && g.markers.inside(this.dest, this.truck.x, this.truck.z, 2) && this.truck.speed < 6) {
        this.reward = 7000;
        this.say([['Ines', "Dex's truck, in my garage? You two are getting along. Good."]]);
        this.pass();
      }
    }
  }
  target() { return this.stage === 'yard' ? { x: this.truck.x, z: this.truck.z, color: '#4da3ff' } : { x: this.L.ines.rx, z: this.L.ines.rz, color: '#ffd34d' }; }
}

// ---------------------------------------------------------------------------
// 6. Finale: Solano Heat
// ---------------------------------------------------------------------------
class Finale extends Mission {
  static id = 'finale'; static title = 'Solano Heat'; static giver = 'ines'; static requires = ['collections', 'race', 'docks', 'repo', 'getaway', 'informant', 'sky'];
  start() {
    this.say([
      ['Ines', "This is the big one. Every night an armored truck moves casino money across downtown."],
      ['Ines', "We hit it, we split it, and you're on a boat out of Port Solano before sunrise."],
      ['Ines', "There's a rocket launcher in the trunk. Strongbox trucks don't stop for anything else."],
    ]);
    this.giveAll('rpg', 4);
    const g = this.game;
    this.truck = this.vehicle('armored', roadCoord(6) - 6, roadCoord(4) + 20, 0, '#4a5560');
    const d = this.npc('swat', this.truck.x, this.truck.z);
    g.npcs.putInVehicle(d, this.truck);
    const route = [[6, 8], [9, 8], [9, 3], [3, 3], [3, 8], [6, 8]];
    this.route = route.map(([i, j]) => ({ x: roadCoord(i), z: roadCoord(j) }));
    this.ri = 0;
    new NavAI(g, this.truck, { mode: 'goto', speedF: 0.55, avoid: true, target: () => this.route[this.ri % this.route.length] });
    // escort
    this.escort = this.vehicle('police', this.truck.x, this.truck.z - 14, 0);
    const e = this.npc('cop', this.escort.x, this.escort.z);
    g.npcs.putInVehicle(e, this.escort);
    new NavAI(g, this.escort, { mode: 'chase', speedF: 0.6, target: () => ({ x: this.truck.x, z: this.truck.z, vx: this.truck.vx, vz: this.truck.vz }) });
    this.stage = 'hit';
    this.objective('Stop the <b style="color:#ff4d4d">armored truck</b>');
    this.boat = { x: 628, z: 420 };
  }
  update(dt) {
    const g = this.game;
    if (this.stage === 'hit') {
      const t = this.truck;
      if (Math.hypot(t.x - this.route[this.ri % this.route.length].x, t.z - this.route[this.ri % this.route.length].z) < 12) this.ri++;
      this.blipList = [{ x: t.x, z: t.z, color: '#ff4d4d', size: 10, edge: true }];
      if (t.health < t.maxHealth * 0.45 || t.dead) {
        if (t.driver && t.driver.npc) { const d = t.driver; g.npcs.exitVehicle(d, false); d.state = 'attack'; d.target = this.p; }
        t.ai = null; t.ctl.throttle = 0; t.ctl.handbrake = 1;
        this.stage = 'loot';
        g.hud.help('The truck doors are open. Grab the cash!');
        const bx = t.x - Math.sin(t.h) * 5, bz = t.z - Math.cos(t.h) * 5;
        this.cash = g.pickups.spawn('package', bx, bz, 0, { onTake: () => { this.looted = true; } });
        this.pickups.push(this.cash);
        this.cashPos = { x: bx, z: bz };
        this.objective('Grab the <b style="color:#3dff8a">cash</b>');
        g.police.setLevel(3);
      }
    } else if (this.stage === 'loot') {
      this.blipList = [{ x: this.cashPos.x, z: this.cashPos.z, color: '#3dff8a', size: 9, edge: true }];
      if (this.looted) {
        this.pickups = [];
        g.police.setLevel(4);
        this.stage = 'escape';
        this.say([['Ines', "That's the whole city coming for you now. Get to the boat at the end of the south pier!"]]);
        this.dest = this.marker(this.boat.x, this.boat.z, '#3dff8a', { radius: 4, y: 0.4 });
        this.boatModel = this.game.makeBoat(this.boat.x + 10, this.boat.z);
      }
    } else if (this.stage === 'escape') {
      this.objective('Escape to the <b style="color:#3dff8a">boat</b> at the south pier');
      this.blipList = [{ x: this.boat.x, z: this.boat.z, color: '#3dff8a', size: 10, edge: true }];
      if (this.near(this.boat.x, this.boat.z, 5)) {
        this.reward = 50000;
        g.police.clear();
        this.pass();
        g.finale();
      }
    }
  }
  target() {
    if (this.stage === 'hit') return { x: this.truck.x, z: this.truck.z, color: '#ff4d4d' };
    if (this.stage === 'loot') return { ...this.cashPos, color: '#3dff8a' };
    return { ...this.boat, color: '#3dff8a' };
  }
}


// ---------------------------------------------------------------------------
// Repo Man (Ines): take back two cars from deadbeats. Their friends don't like it.
// ---------------------------------------------------------------------------
class RepoMan extends Mission {
  static id = 'repo'; static title = 'Repo Man'; static giver = 'ines'; static requires = ['wheels'];
  start() {
    const L = this.game.world.locations;
    this.say([
      ['Ines', 'Two clowns stopped paying for cars I sold them. Now they\'re my cars again.'],
      ['Ines', 'Bring them both back here. Their owners have short fuses, so watch your mirrors.'],
    ]);
    const a = roadSpot(4, 3, 'x', 40, 9), b = roadSpot(8, 5, 'z', 36, 9);
    this.cars = [this.vehicle('muscle', a.x, a.z, a.h, '#1f6fd1'), this.vehicle('suv', b.x, b.z, b.h, '#e6e6e6')];
    this.owners = this.cars.map((c) => {
      const n = this.npc('civ', c.x + Math.cos(c.h) * 3, c.z - Math.sin(c.h) * 3);
      n.temper = 'hothead'; n.brawler = true; n.state = 'idle';
      return n;
    });
    this.garage = { x: L.ines.rx, z: L.ines.rz };
    this.idx = 0; this.stage = 'take';
    this.timeLeft = 480;
  }
  update() {
    const g = this.game, car = this.cars[this.idx];
    if (car.dead) return this.fail('The car was wrecked');
    const label = this.idx === 0 ? 'blue Stallion' : 'white Ranger';
    if (this.stage === 'take') {
      this.objective(`Repossess the <b style="color:#4da3ff">${label}</b> (${this.idx + 1}/2)`);
      this.blipList = [{ x: car.x, z: car.z, color: '#4da3ff', size: 9, edge: true }];
      if (this.inVeh(car)) {
        this.stage = 'return';
        const o = this.owners[this.idx];
        if (!o.dead) { o.state = 'attack'; o.target = this.p; g.hud.subtitle(this.idx === 0 ? 'HEY! That\'s MY car!' : 'Get out of my ride!', 2.2, 'Owner'); }
        // the owner's buddy comes after you
        const back = 70, bx = car.x - Math.sin(car.h) * back, bz = car.z - Math.cos(car.h) * back;
        const rp = g.world.nearestRoadPoint(bx, bz);
        const chaser = this.vehicle(this.idx === 0 ? 'sedan' : 'muscle', rp.x, rp.z, car.h, '#3b3b3b');
        const d = this.npc('civ', rp.x, rp.z); d.temper = 'hothead';
        g.npcs.putInVehicle(d, chaser);
        startRoadRage(g, chaser).rage = 120;
        this.dest = this.marker(this.garage.x, this.garage.z, '#ffd34d', { radius: 3.5 });
      }
    } else if (this.stage === 'return') {
      this.blipList = [{ x: this.garage.x, z: this.garage.z, color: '#ffd34d', size: 9, edge: true }];
      if (!this.inVeh(car)) { this.blipList.push({ x: car.x, z: car.z, color: '#4da3ff', size: 9, edge: true }); this.objective(`Get back in the <b style="color:#4da3ff">${label}</b>`); }
      else this.objective('Bring it to <b style="color:#ffd34d">Ines\' Garage</b>');
      if (this.inVeh(car) && g.markers.inside(this.dest, car.x, car.z, 1) && car.speed < 6) {
        this.ejectAll(car); car.locked = true;
        this.removeMarker(this.dest);
        if (this.idx === 0) { this.idx = 1; this.stage = 'take'; this.say([['Ines', 'One down. The Ranger is parked over in Midtown.']]); }
        else {
          this.reward = 3500 + Math.round(Math.max(0, this.timeLeft) * 4);
          this.say([['Ines', 'Look at that, both back. You might have a future in customer service.']]);
          this.pass();
        }
      }
    }
  }
  target() { const car = this.cars[this.idx]; return this.stage === 'take' ? { x: car.x, z: car.z, color: '#4da3ff' } : { ...this.garage, color: '#ffd34d' }; }
}

// ---------------------------------------------------------------------------
// Getaway (Dex): drive for a jewellery-store crew and lose three stars.
// ---------------------------------------------------------------------------
class Getaway extends Mission {
  static id = 'getaway'; static title = 'Getaway Driver'; static giver = 'dex'; static requires = ['package'];
  start() {
    const L = this.game.world.locations;
    this.say([
      ['Dex', 'Some friends of mine are making a withdrawal at Gold Coast Jewelers downtown.'],
      ['Dex', 'You pick them up, you lose the heat, you drop them at the docks. Simple.'],
    ]);
    this.car = this.vehicle('muscle', L.dex.rx, L.dex.rz + 10, 0, '#151515');
    this.store = { x: roadCoord(7) - 7, z: roadCoord(3) + 30 };
    this.dropPt = { x: L.dex.rx, z: L.dex.rz - 14 };
    this.stage = 'getin';
    this.objective('Get in the <b style="color:#4da3ff">getaway car</b>');
  }
  update(dt) {
    const g = this.game, car = this.car;
    if (car.dead) return this.fail('The getaway car was destroyed');
    if (this.stage === 'getin') {
      this.blipList = [{ x: car.x, z: car.z, color: '#4da3ff', size: 9, edge: true }];
      if (this.inVeh(car)) {
        this.stage = 'drive';
        this.dest = this.marker(this.store.x, this.store.z, '#ffd34d', { radius: 4 });
        this.objective('Pull up outside <b style="color:#ffd34d">Gold Coast Jewelers</b>');
        this.timeLeft = 150;
      }
    } else if (this.stage === 'drive') {
      this.blipList = [{ x: this.store.x, z: this.store.z, color: '#ffd34d', size: 9, edge: true }];
      if (this.inVeh(car) && g.markers.inside(this.dest, car.x, car.z, 1.5) && car.speed < 4) {
        this.removeMarker(this.dest);
        this.timeLeft = null; g.hud.timer(null);
        this.stage = 'wait'; this.waitT = 9;
        this.say([['Robber', 'Go time. Keep the engine running!', 2.5]]);
        this.objective('Wait for the crew...');
        // the crew runs out of the store
        const fx = Math.cos(car.h), fz = -Math.sin(car.h);
        this.crew = [0, 1].map((k) => {
          const n = this.npc('gang', car.x + fx * 7 + k * 1.5, car.z + fz * 7, { outfit: k ? 'm_punk' : 'm_casual', top: '#111111', bottom: '#222222' });
          n.weapon = k ? 'smg' : 'shotgun'; n.state = 'idle'; return n;
        });
      }
    } else if (this.stage === 'wait') {
      this.waitT -= dt;
      for (const n of this.crew) if (!n.removed && !n.dead) { n.state = 'idle'; const dx = car.x - n.x, dz = car.z - n.z; n.move(dt, dx, dz, this.waitT < 4 ? 5 : 0); }
      if (this.waitT < 4 && !this.alarm) { this.alarm = true; g.hud.subtitle('*ALARM BELLS*', 2, ''); g.police.setLevel(2); }
      if (!this.inVeh(car)) return this.fail('You abandoned the crew');
      if (this.waitT <= 0) {
        for (const n of this.crew) n.remove();
        this.say([['Robber', 'GO GO GO!', 1.5], ['Dex', 'Cops all over the scanner. Shake them, then come to the docks.']]);
        g.police.setLevel(3);
        this.stage = 'escape';
        this.dest = this.marker(this.dropPt.x, this.dropPt.z, '#3dff8a', { radius: 4 });
      }
    } else if (this.stage === 'escape') {
      const wanted = g.police.level > 0;
      this.blipList = [{ x: this.dropPt.x, z: this.dropPt.z, color: '#3dff8a', size: 9, edge: true }];
      if (!this.inVeh(car)) return this.fail('You left the crew behind');
      this.objective(wanted ? '<b style="color:#ff6060">Lose the cops</b>, then drop the crew at the <b style="color:#3dff8a">docks</b>' : 'Drop the crew at the <b style="color:#3dff8a">docks</b>');
      if (g.markers.inside(this.dest, car.x, car.z, 1.5) && car.speed < 6) {
        if (wanted) { g.hud.help('Not with the cops on your tail!', 2); return; }
        this.reward = 6000 + Math.round(car.health / car.maxHealth * 2000);
        this.say([['Robber', 'Smooth driving. Here\'s your cut.']]);
        this.pass();
      }
    }
  }
  target() {
    if (this.stage === 'getin') return { x: this.car.x, z: this.car.z, color: '#4da3ff' };
    if (this.stage === 'drive' || this.stage === 'wait') return { ...this.store, color: '#ffd34d' };
    return { ...this.dropPt, color: '#3dff8a' };
  }
}

// ---------------------------------------------------------------------------
// Loose Lips (Ines): an informant is driving to Police HQ. Stop him on the way.
// ---------------------------------------------------------------------------
class LooseLips extends Mission {
  static id = 'informant'; static title = 'Loose Lips'; static giver = 'ines'; static requires = ['collections'];
  start() {
    const g = this.game, L = g.world.locations;
    this.say([
      ['Ines', 'Teo Vance got picked up last week. Now he wants to trade what he knows about us.'],
      ['Ines', 'He\'s driving to Police HQ to make a statement. He doesn\'t get there.'],
      ['Ines', 'Take this. Shoot through the windshield if you have to.'],
    ]);
    this.giveAll('smg', 150);
    this.hq = g.world.nearestRoadPoint(L.police.x, L.police.z);
    // start him on a road node a good distance from HQ
    let best = null, bd = 0;
    for (let i = 0; i <= 12; i += 2) for (let j = 0; j <= 12; j += 2) {
      const x = roadCoord(i), z = roadCoord(j);
      const d = Math.hypot(x - this.hq.x, z - this.hq.z), dp = Math.hypot(x - this.pos().x, z - this.pos().z);
      if (d > 320 && d < 520 && dp > 120 && d + Math.random() * 60 > bd) { bd = d + Math.random() * 60; best = { x, z }; }
    }
    best = best || { x: roadCoord(1), z: roadCoord(1) };
    this.car = this.vehicle('sedan', best.x + 4, best.z, 0, '#8a8f96');
    this.teo = this.npc('civ', best.x, best.z, { outfit: 'm_suit', top: '#5a4a3a', skin: '#e3b08a', hair: '#2e2018' });
    g.npcs.putInVehicle(this.teo, this.car);
    new NavAI(g, this.car, { mode: 'goto', speedF: 0.55, avoid: true, target: () => this.hq });
    this.stage = 'hunt';
  }
  update() {
    const g = this.game, teo = this.teo, car = this.car;
    this.blipList = [{ x: teo.vehicle ? car.x : teo.x, z: teo.vehicle ? car.z : teo.z, color: '#ff4d4d', size: 10, edge: true }, { x: this.hq.x, z: this.hq.z, color: '#4d8dff', size: 7 }];
    this.objective('Stop <b style="color:#ff4d4d">Teo Vance</b> before he reaches <b style="color:#4d8dff">Police HQ</b>');
    if (teo.dead) {
      this.reward = 5000;
      this.say([['Ines', 'Heard on the scanner Teo never made it. Shame. Money\'s on the way.']]);
      return this.pass();
    }
    // spooked: floor it
    if (!this.spooked && (car.health < car.maxHealth * 0.97 || teo.health < 80)) {
      this.spooked = true;
      if (car.ai) car.ai.speedF = 0.8;
      g.hud.subtitle('He\'s spotted you! He\'s making a run for it!', 2.5, 'Ines');
    }
    const tx = teo.vehicle ? car.x : teo.x, tz = teo.vehicle ? car.z : teo.z;
    if (Math.hypot(tx - this.hq.x, tz - this.hq.z) < 22) return this.fail('Teo made it to Police HQ');
  }
  target() { return { x: this.teo.vehicle ? this.car.x : this.teo.x, z: this.teo.vehicle ? this.car.z : this.teo.z, color: '#ff4d4d' }; }
}

// ---------------------------------------------------------------------------
// Sky Pirate (Dex): steal the jet and blow up three Red Tide supply trucks.
// ---------------------------------------------------------------------------
class SkyPirate extends Mission {
  static id = 'sky'; static title = 'Sky Pirate'; static giver = 'dex'; static requires = ['docks'];
  start() {
    const g = this.game;
    this.say([
      ['Dex', 'Red Tide is moving their product in three trucks around the docks and the industrial park.'],
      ['Dex', 'There\'s a Vortex jet at the airport with guns and missiles. Borrow it.'],
      ['Dex', 'Leave nothing but scrap.'],
    ]);
    g.spawnAircraft();
    const slot = (g.world.planeSlots || []).find((s) => s.type === 'vortex');
    this.jet = slot && slot.v;
    const loops = [
      [[9, 5], [11, 5], [11, 8], [9, 8]],
      [[8, 9], [11, 9], [11, 11], [8, 11]],
      [[10, 2], [12, 2], [12, 6], [10, 6]],
    ];
    this.trucks = loops.map((loop, k) => {
      const route = loop.map(([i, j]) => ({ x: roadCoord(i), z: roadCoord(j) }));
      const t = this.vehicle('truck', route[0].x + 6, route[0].z, 0, '#b3122e');
      t.health = t.maxHealth = 1500;
      const d = this.npc('gang', t.x, t.z, { outfit: 'm_punk', top: '#b3122e', bottom: '#1f1f1f' });
      d.weapon = 'smg';
      g.npcs.putInVehicle(d, t);
      t.route = route; t.ri = 1;
      new NavAI(g, t, { mode: 'goto', speedF: 0.5 + k * 0.04, avoid: true, target: () => t.route[t.ri % t.route.length] });
      return t;
    });
    this.stage = 'jet';
    this.timeLeft = 480;
  }
  update() {
    const g = this.game;
    for (const t of this.trucks) if (!t.dead && Math.hypot(t.x - t.route[t.ri % t.route.length].x, t.z - t.route[t.ri % t.route.length].z) < 12) t.ri++;
    const left = this.trucks.filter((t) => !t.dead);
    g.hud.counter(`Trucks destroyed: ${3 - left.length} / 3`);
    if (!left.length) {
      this.reward = 9000 + Math.round(Math.max(0, this.timeLeft) * 6);
      this.say([['Dex', 'I could see the smoke from here. Beautiful.']]);
      return this.pass();
    }
    if (this.stage === 'jet' && this.jet && !this.jet.dead && !this.inVeh(this.jet)) {
      this.objective('Steal the <b style="color:#4da3ff">Vortex jet</b> at the airport (or get creative)');
      this.blipList = [{ x: this.jet.x, z: this.jet.z, color: '#4da3ff', size: 9, edge: true }, ...left.map((t) => ({ x: t.x, z: t.z, color: '#ff4d4d', size: 8 }))];
      return;
    }
    if (this.stage === 'jet') { this.stage = 'hunt'; g.hud.help('Lock on to a truck with the boxed sight and fire missiles (MSL / right mouse).', 5); }
    this.objective('Destroy the <b style="color:#ff4d4d">Red Tide trucks</b>');
    this.blipList = left.map((t) => ({ x: t.x, z: t.z, color: '#ff4d4d', size: 9, edge: true }));
  }
  target() {
    if (this.stage === 'jet' && this.jet && !this.jet.dead) return { x: this.jet.x, z: this.jet.z, color: '#4da3ff' };
    const t = this.trucks.find((x) => !x.dead);
    return t ? { x: t.x, z: t.z, color: '#ff4d4d' } : null;
  }
}

// ---------------------------------------------------------------------------
// Side job: taxi fares
// ---------------------------------------------------------------------------
class TaxiJob extends Mission {
  static id = 'taxi'; static title = 'Taxi Driver'; static side = true;
  start() {
    this.fares = 0; this.earned = 0;
    this.newFare();
    this.game.hud.help('Pick up the passenger, then drive them to their stop. Press <b>T</b> to quit.');
  }
  newFare() {
    const g = this.game;
    const q = this.pos();
    // pick a sidewalk point 80-250m away
    let px, pz;
    for (let k = 0; k < 30; k++) {
      const i = Math.floor(rand(0, 12)), j = Math.floor(rand(0, 12));
      const b = blockBounds(i, j);
      px = (b.x0 + b.x1) / 2; pz = b.z1 - 2;
      const d = Math.hypot(px - q.x, pz - q.z);
      if (d > 80 && d < 260) break;
    }
    this.ped = this.npc('civ', px, pz);
    this.ped.state = 'idle';
    this.pickupPos = { x: px, z: pz + 6 };
    this.stage = 'pickup';
    this.objective('Pick up the <b style="color:#4da3ff">passenger</b>');
  }
  update(dt) {
    const g = this.game, v = this.pv;
    if (!v || v.type !== 'taxi') {
      this.offT = (this.offT || 0) + dt;
      g.hud.help('Get back in your taxi!', 1);
      if (this.offT > 12) return this.end();
    } else this.offT = 0;
    if (g.input.hit('KeyT')) return this.end();
    if (this.stage === 'pickup') {
      if (this.ped.dead) { this.cleanupPed(); return this.newFare(); }
      this.blipList = [{ x: this.ped.x, z: this.ped.z, color: '#4da3ff', size: 9, edge: true }];
      if (v && Math.hypot(v.x - this.ped.x, v.z - this.ped.z) < 9 && v.speed < 2.5) {
        this.ped.remove();
        // destination
        const q = this.pos();
        let dx, dz;
        for (let k = 0; k < 30; k++) {
          const i = Math.floor(rand(0, 12)), j = Math.floor(rand(0, 12));
          dx = roadCoord(i) + 6; dz = roadCoord(j) + 40;
          const d = Math.hypot(dx - q.x, dz - q.z);
          if (d > 200 && d < 600) break;
        }
        this.dropPos = { x: dx, z: dz };
        const dist = Math.hypot(dx - q.x, dz - q.z);
        this.fareValue = Math.round(60 + dist * 0.9);
        this.timeLeft = 25 + dist / 11;
        this.dest = this.marker(dx, dz, '#ffd34d', { radius: 4 });
        this.stage = 'drop';
        g.hud.subtitle(pick(['Take me downtown, and step on it.', 'Coral Beach please. I have a reservation.', 'Just drive. Fast.', 'The meter better be honest, pal.', 'Follow that... no, just go.']), 3, 'Passenger');
      }
    } else if (this.stage === 'drop') {
      this.blipList = [{ x: this.dropPos.x, z: this.dropPos.z, color: '#ffd34d', size: 9, edge: true }];
      this.objective(`Drive the passenger to the <b style="color:#ffd34d">destination</b> &nbsp; fare ${formatMoney(this.fareValue)}`);
      if (v && g.markers.inside(this.dest, v.x, v.z, 1.5) && v.speed < 4) {
        const bonus = Math.round(Math.max(0, this.timeLeft) * 4);
        g.addMoney(this.fareValue + bonus);
        g.audio.cash();
        this.fares++; this.earned += this.fareValue + bonus;
        g.hud.popup(`Fare ${formatMoney(this.fareValue)} + tip ${formatMoney(bonus)}`);
        this.removeMarker(this.dest);
        this.timeLeft = null; g.hud.timer(null);
        g.hud.counter(`FARES <b>${this.fares}</b> &nbsp; EARNED <b>${formatMoney(this.earned)}</b>`);
        if (this.fares % 5 === 0) { g.addMoney(500); g.hud.msg('5 FARES IN A ROW', '+$500 bonus', 2.5); }
        this.newFare();
      }
    }
  }
  baseUpdate(dt) {
    this.t += dt;
    if (this.timeLeft != null) {
      this.timeLeft -= dt;
      this.game.hud.timer(this.timeLeft);
      if (this.timeLeft <= 0) { this.game.hud.help('The passenger got out. Too slow!', 3); this.removeMarker(this.dest); this.timeLeft = null; this.game.hud.timer(null); this.newFare(); }
    }
    return true;
  }
  cleanupPed() { if (this.ped && !this.ped.removed) this.ped.persistent = false; }
  end() {
    this.game.hud.msg('TAXI SHIFT OVER', `${this.fares} fares, ${formatMoney(this.earned)}`, 3, '#ffd34d');
    this.mm.endSide(this);
  }
  target() { return this.stage === 'pickup' ? { x: this.ped.x, z: this.ped.z, color: '#4da3ff' } : this.dropPos ? { ...this.dropPos, color: '#ffd34d' } : null; }
}

// ---------------------------------------------------------------------------
// Side job: vigilante (in a police car)
// ---------------------------------------------------------------------------
class Vigilante extends Mission {
  static id = 'vigilante'; static title = 'Vigilante'; static side = true;
  start() {
    this.level = 0; this.earned = 0;
    this.game.hud.help('Take down the suspects before they escape. Press <b>T</b> to quit.');
    this.next();
  }
  next() {
    const g = this.game;
    this.level++;
    const q = this.pos();
    let x = 0, z = 0;
    for (let k = 0; k < 40; k++) {
      const i = Math.floor(rand(0, 13)), j = Math.floor(rand(0, 13));
      x = roadCoord(i); z = roadCoord(j);
      const d = Math.hypot(x - q.x, z - q.z);
      if (d > 120 && d < 260) break;
    }
    this.car = this.vehicle(pick(['muscle', 'sedan', 'suv', 'sports']), x, z, rand(0, 6.28), '#2b2b2b');
    this.crooks = [];
    const n = Math.min(3, 1 + Math.floor(this.level / 2));
    const d = this.npc('gang', x, z); d.weapon = 'pistol';
    g.npcs.putInVehicle(d, this.car);
    this.crooks.push(d);
    this.extra = n - 1; // passengers appear when the suspects bail out
    new NavAI(g, this.car, { mode: 'flee', speedF: 0.65 + Math.min(0.25, this.level * 0.03), target: () => this.pos() });
    this.timeLeft = 120;
    this.bailed = false;
    this.objective(`Level ${this.level}: take down the <b style="color:#ff4d4d">suspects</b>`);
  }
  update(dt) {
    const g = this.game, v = this.pv;
    if (g.input.hit('KeyT')) return this.end();
    if (!v || v.type !== 'police') { this.offT = (this.offT || 0) + dt; g.hud.help('Get back in a police car!', 1); if (this.offT > 15) return this.end(); }
    else this.offT = 0;
    // suspects bail out of a wrecked car and fight
    if (!this.bailed && (this.car.health < this.car.maxHealth * 0.35 || this.car.sinking || this.car.dead)) {
      this.bailed = true;
      for (let k = 0; k < this.extra; k++) {
        const c = this.npc('gang', this.car.x - Math.cos(this.car.h) * 2, this.car.z + Math.sin(this.car.h) * 2 + k);
        c.weapon = 'smg'; this.crooks.push(c);
      }
      for (const c of this.crooks) {
        if (c.vehicle) g.npcs.exitVehicle(c, false);
        c.hostile = true; c.state = 'attack'; c.target = this.p;
      }
    }
    const alive = this.crooks.filter((c) => !c.dead);
    this.blipList = this.bailed ? alive.map((c) => ({ x: c.x, z: c.z, color: '#ff4d4d', size: 7, edge: true })) : [{ x: this.car.x, z: this.car.z, color: '#ff4d4d', size: 9, edge: true }];
    if (!alive.length) {
      const pay = 250 * this.level;
      g.addMoney(pay); g.audio.cash(); this.earned += pay;
      g.hud.popup(`Suspects down +${formatMoney(pay)}`);
      g.hud.counter(`VIGILANTE LVL <b>${this.level}</b> &nbsp; EARNED <b>${formatMoney(this.earned)}</b>`);
      for (const vv of this.vehicles) { vv.persistent = false; }
      for (const c of this.crooks) c.persistent = false;
      this.vehicles = []; this.npcs = [];
      this.next();
      return;
    }
    if (!this.bailed && Math.hypot(this.car.x - this.pos().x, this.car.z - this.pos().z) > 420) return this.escape();
  }
  baseUpdate(dt) {
    this.t += dt;
    if (this.timeLeft != null) {
      this.timeLeft -= dt;
      this.game.hud.timer(this.timeLeft);
      if (this.timeLeft <= 0) { this.escape(); return false; }
    }
    return true;
  }
  escape() { this.game.hud.help('The suspects got away.', 3); this.end(); }
  end() {
    this.game.hud.msg('VIGILANTE OVER', `Reached level ${this.level}, earned ${formatMoney(this.earned)}`, 3, '#4d8dff');
    this.mm.endSide(this);
  }
  target() { const c = this.bailed ? this.crooks.find((x) => !x.dead) : null; return c ? { x: c.x, z: c.z, color: '#ff4d4d' } : { x: this.car.x, z: this.car.z, color: '#ff4d4d' }; }
}

export const STORY = [WheelsUp, Collections, HotPackage, RepoMan, NightRace, Getaway, Dockside, LooseLips, SkyPirate, Finale];

export class MissionManager {
  constructor(game) {
    this.game = game;
    this.active = null;
    this.completed = new Set();
    this.giverMarkers = {};
    this.cooldown = 0;
  }
  available(giver) {
    return STORY.filter((M) => M.giver === giver && !this.completed.has(M.id) && M.requires.every((r) => this.completed.has(r)));
  }
  refreshGivers() {
    const L = this.game.world.locations;
    for (const giver of ['ines', 'dex']) {
      const has = !this.active && this.available(giver).length > 0;
      if (has && !this.giverMarkers[giver]) {
        this.giverMarkers[giver] = this.game.markers.add(L[giver].x, L[giver].z, '#ffb000', { label: giver === 'ines' ? 'I' : 'D', radius: 1.3 });
      } else if (!has && this.giverMarkers[giver]) {
        this.game.markers.remove(this.giverMarkers[giver]);
        this.giverMarkers[giver] = null;
      }
    }
  }
  start(M) {
    const g = this.game;
    const m = new M(g, this);
    m.id = M.id; m.title = M.title; m.side = !!M.side;
    this.active = m;
    this.refreshGivers();
    if (!m.side) g.hud.msg(M.title.toUpperCase(), '', 3, '#fff');
    m.start();
  }
  pass(m) {
    const g = this.game;
    const reward = m.reward || 0;
    this.completed.add(m.id);
    g.addMoney(reward);
    g.audio.passed();
    g.hud.msg('JOB COMPLETE', `${formatMoney(reward)}`, 4, '#ffd34d');
    g.stats.missions = this.completed.size;
    this.finish(m);
    g.save();
    // hints for what's next
    setTimeout(() => {
      const next = STORY.filter((M) => !this.completed.has(M.id) && M.requires.every((r) => this.completed.has(r)));
      if (next.length) g.hud.help(`New job${next.length > 1 ? 's' : ''} available: ${next.map((M) => `<b>${M.title}</b> (${M.giver === 'ines' ? 'Ines' : 'Dex'})`).join(', ')}`, 7);
    }, 5000);
  }
  fail(m, reason) {
    const g = this.game;
    g.audio.failed();
    g.hud.msg('JOB FAILED', reason || '', 4, '#ff4d4d');
    this.finish(m);
  }
  endSide(m) { this.finish(m); }
  finish(m) {
    // keep the talking for a moment but clean up world state
    const lines = m.lines;
    m.cleanup();
    this.active = null;
    this.cooldown = 4;
    this.refreshGivers();
    if (lines && lines.length) {
      let delay = 0;
      for (const [spk, text] of lines) { setTimeout(() => this.game.hud.subtitle(text, 3.5, spk), delay); delay += 3600; }
    }
  }
  abort(reason) {
    if (this.active) {
      if (this.active.side) this.endSide(this.active);
      else this.fail(this.active, reason);
    }
  }
  update(dt) {
    const g = this.game, p = g.player;
    this.cooldown -= dt;
    if (this.active) {
      if (this.active.baseUpdate(dt) !== false && this.active) this.active.update(dt);
      return;
    }
    if (this.cooldown > 0 || p.dead) return;
    // giver markers: walk in on foot
    const net = g.net, r = net && net.connected ? net.remote : null;
    for (const giver of ['ines', 'dex']) {
      const mk = this.giverMarkers[giver];
      if (!mk) continue;
      const meIn = !p.vehicle && !p.dead && g.markers.inside(mk, p.x, p.z);
      const partnerIn = !!r && !r.vehicle && !r.dead && g.markers.inside(mk, r.x, r.z);
      if (!meIn && !partnerIn) continue;
      if (r && meIn !== partnerIn) {
        // co-op: both players have to stand in the circle
        this.waitT = (this.waitT || 0) - 1 / 60;
        if (meIn) g.hud.help('Waiting for your partner to step into the circle...', 1);
        else if (this.waitT <= 0) g.hud.help('Your partner is waiting in the job circle. Join them!', 1);
        if (this.waitT <= 0) { this.waitT = 1; net.send({ t: 'help', s: meIn ? 'Your partner is waiting in the job circle. Join them!' : 'Waiting for your partner to step into the circle...', d: 1.2 }); }
        continue;
      }
      if (!r && !meIn) continue;
      if (g.police.level > 0) { g.hud.help('Lose your wanted level first.', 2); if (r) net.send({ t: 'help', s: 'Lose your wanted level first.', d: 2 }); continue; }
      const M = this.available(giver)[0];
      if (M) this.start(M);
      return;
    }
    // taxi side job
    if (p.vehicle && p.vehicle.type === 'taxi' && g.input.hit('KeyT')) this.start(TaxiJob);
    if (p.vehicle && p.vehicle.type === 'police' && g.input.hit('KeyT')) {
      if (g.police.level > 0) g.hud.help('Lose your wanted level first.', 2);
      else this.start(Vigilante);
    }
  }
  target() { return this.active ? this.active.target() : null; }
  blips() { return this.active ? this.active.blips() : []; }
}

export { CURB };
