import * as THREE from 'three';
import { Peer } from 'peerjs';
import { createHuman, animateHuman } from './character.js';
import { Vehicle } from './vehicle.js';
import { Aircraft } from './aircraft.js';
import { WEAPON_ORDER } from './weapons.js';
import { angleDiff } from './utils.js';

// ---------------------------------------------------------------------------------------------
// Two-player co-op. One phone hosts and runs the city (traffic, people, police, missions); the
// other joins with a room code, simulates only its own character and the car it drives, and
// mirrors everything else from the host. Peer-to-peer over WebRTC (PeerJS), so no game server.
// ---------------------------------------------------------------------------------------------

const PREFIX = 'solanoheat-v1-';
const CODE_CHARS = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
export function makeCode() { let s = ''; for (let i = 0; i < 5; i++) s += CODE_CHARS[Math.floor(Math.random() * CODE_CHARS.length)]; return s; }

// ---- transports ------------------------------------------------------------------------------
class PeerTransport {
  host(code) {
    return new Promise((resolve, reject) => {
      const peer = this.peer = new Peer(PREFIX + code);
      peer.on('open', () => resolve());
      peer.on('connection', (conn) => {
        if (this.conn && this.conn.open) { conn.on('open', () => conn.close()); return; } // room is full
        this.attach(conn);
      });
      peer.on('error', (e) => { if (!this.conn) reject(e); else this.onError && this.onError(e); });
      peer.on('disconnected', () => { try { peer.reconnect(); } catch (e) { /* ignore */ } });
    });
  }
  join(code) {
    return new Promise((resolve, reject) => {
      const peer = this.peer = new Peer();
      const to = setTimeout(() => reject(new Error('timeout')), 20000);
      peer.on('open', () => {
        const conn = peer.connect(PREFIX + code, { reliable: true, serialization: 'json' });
        this.attach(conn, () => { clearTimeout(to); resolve(); });
      });
      peer.on('error', (e) => { clearTimeout(to); if (!this.conn || !this.conn.open) reject(e); });
    });
  }
  attach(conn, opened) {
    conn.on('open', () => { this.conn = conn; opened && opened(); this.onOpen && this.onOpen(); });
    conn.on('data', (d) => this.onData && this.onData(d));
    conn.on('close', () => this.onClose && this.onClose());
    conn.on('error', () => this.onClose && this.onClose());
  }
  send(m) { if (this.conn && this.conn.open) this.conn.send(m); }
  close() { try { this.conn && this.conn.close(); this.peer && this.peer.destroy(); } catch (e) { /* ignore */ } }
}

// claude.ai artifact pages can't use WebRTC, but they offer a "room": live messages between
// everyone who has the page open. Messages are small (4 KiB) and may drop, so big ones are split
// into parts and the protocol above tolerates losses.
const PART = 1800; // worst case doubles when quotes are escaped: still under 4 KiB
const enc = new TextEncoder();
class RoomTransport {
  constructor(room) { this.room = room; this.slow = true; this.parts = new Map(); this.seq = 0; }
  async open(code) {
    this.r = await this.room.join('sh-' + code.toLowerCase());
    this.r.on('net', (msg) => {
      if (msg.sameTab) return;
      let d = msg.data;
      if (!d || typeof d !== 'object') return;
      if (d.__p) { // one part of a split message
        const key = msg.peer + ':' + d.__p;
        let e = this.parts.get(key);
        if (!e) { e = { n: d.n, got: 0, s: [], t: performance.now() }; this.parts.set(key, e); }
        if (e.s[d.i] == null) { e.s[d.i] = d.s; e.got++; }
        if (e.got < e.n) { if (this.parts.size > 40) for (const [k, v] of this.parts) if (performance.now() - v.t > 3000) this.parts.delete(k); return; }
        this.parts.delete(key);
        try { d = JSON.parse(e.s.join('')); } catch (err) { return; }
      }
      this.handle(msg.peer, d);
    }, (e) => { console.warn('room', e); this.onClose && this.onClose(); });
    this.r.onPeers((ch) => { if (this.peer && ch.left.some((p) => p.peer === this.peer)) this.onClose && this.onClose(); });
  }
  async host(code) { this.isHost = true; await this.open(code); }
  join(code) {
    return new Promise((resolve, reject) => {
      this.onFirst = resolve;
      this.open(code).then(() => {
        let tries = 0;
        const hello = () => {
          if (this.welcomed) return;
          if (++tries > 12) { reject({ type: 'peer-unavailable' }); return; }
          this.r.emit('net', { __hello: 1 }).catch(() => {});
          setTimeout(hello, 1500);
        };
        hello();
      }, (e) => reject({ type: e && e.code === 'not_permitted' ? 'room-not-permitted' : 'network' }));
    });
  }
  handle(peer, d) {
    if (this.isHost) {
      if (d.__hello) {
        if (!this.peer) { this.peer = peer; this.onOpen && this.onOpen(); }
        else if (peer === this.peer) this.onRehello && this.onRehello();
        return;
      }
      if (peer !== this.peer) return;
    } else {
      if (d.__hello) return;
      if (!this.peer) { this.peer = peer; }
      if (peer !== this.peer) return;
      if (!this.welcomed) { this.welcomed = true; this.onFirst && this.onFirst(); this.onOpen && this.onOpen(); }
    }
    if (d.__bye) { this.onClose && this.onClose(); return; }
    this.onData && this.onData(d);
  }
  send(m) {
    if (!this.r || !this.peer) return;
    let txt = JSON.stringify(m);
    if (enc.encode(txt).length <= 3800) { this.r.emit('net', m).catch(() => {}); return; }
    // split: ASCII only, so a part's size in bytes is predictable even after JSON escaping
    txt = txt.replace(/[\u0080-\uffff]/g, (c) => '\\u' + c.charCodeAt(0).toString(16).padStart(4, '0'));
    const id = (++this.seq).toString(36), n = Math.ceil(txt.length / PART);
    for (let i = 0; i < n; i++) this.r.emit('net', { __p: id, i, n, s: txt.slice(i * PART, (i + 1) * PART) }).catch(() => {});
  }
  close() { try { this.r && this.r.emit('net', { __bye: 1 }); this.r && this.r.leave(); } catch (e) { /* ignore */ } }
}
async function roomOrNull() {
  try { return window.claude && window.claude.use ? await window.claude.use('room') : null; } catch (e) { return null; }
}

// Same-device transport (two tabs of the same browser): used for testing.
class LocalTransport {
  host(code) {
    this.ch = new BroadcastChannel('solano-' + code);
    this.ch.onmessage = (e) => {
      const m = e.data;
      if (m && m.__hello) { if (!this.open) { this.open = true; this.ch.postMessage({ __welcome: 1 }); this.onOpen && this.onOpen(); } return; }
      if (m && m.__bye) { this.onClose && this.onClose(); return; }
      if (this.open) this.onData && this.onData(m);
    };
    return Promise.resolve();
  }
  join(code) {
    this.ch = new BroadcastChannel('solano-' + code);
    return new Promise((resolve) => {
      this.ch.onmessage = (e) => {
        const m = e.data;
        if (m && m.__welcome) { if (!this.open) { this.open = true; resolve(); this.onOpen && this.onOpen(); } return; }
        if (m && m.__bye) { this.onClose && this.onClose(); return; }
        if (this.open) this.onData && this.onData(m);
      };
      this.ch.postMessage({ __hello: 1 });
    });
  }
  send(m) { if (this.open) this.ch.postMessage(m); }
  close() { try { this.ch.postMessage({ __bye: 1 }); this.ch.close(); } catch (e) { /* ignore */ } }
}

// ---- seats -----------------------------------------------------------------------------------
export function driverSeat(v) {
  if (v.seat) return v.seat;
  const s = v.spec;
  return [s.wid * 0.22, s.hgt > 2 ? 0.28 : Math.min(-0.32, s.hgt - 1.78), s.len * (s.cabin[1] + 0.02)];
}
export function passengerSeat(v) {
  const d = driverSeat(v);
  if (v.isAircraft) return Math.abs(d[0]) > 0.1 ? [-d[0], d[1], d[2]] : [d[0], d[1] + 0.15, d[2] - 1.3];
  return [-d[0], d[1], d[2]];
}

// ---- the other player's character ------------------------------------------------------------
const P2_LOOK = { outfit: 'm_casual', top: '#d1342c', bottom: '#20242c', skin: '#9a6545', hair: '#1c1410', shirt: '#d1342c', pants: '#20242c', shoes: '#111' };
const P1_LOOK = { outfit: 'm_casual2', top: '#ececec', bottom: '#34507a', skin: '#b97a50', hair: '#1a120d', shirt: '#f2f2f2', pants: '#34507a', shoes: '#eee' };
function nameTag(text, color) {
  const c = document.createElement('canvas'); c.width = 256; c.height = 64;
  const x = c.getContext('2d');
  x.fillStyle = 'rgba(0,0,0,0.55)'; x.beginPath(); x.roundRect(8, 8, 240, 48, 20); x.fill();
  x.fillStyle = color; x.font = 'bold 32px sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(text, 128, 34);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, depthTest: false, transparent: true }));
  sp.scale.set(1.6, 0.4, 1); sp.position.y = 2.35; sp.renderOrder = 6;
  return sp;
}

export class RemotePlayer {
  constructor(game, look, label, color) {
    this.game = game;
    this.isRemote = true;
    this.m = createHuman(look);
    this.m.root.add(nameTag(label, color));
    game.scene.add(this.m.root);
    this.x = 0; this.y = 0; this.z = 0; this.h = 0; this.vx = 0; this.vz = 0; this.vy = 0;
    this.tx = 0; this.ty = 0; this.tz = 0; this.speed = 0;
    this.dead = false; this.health = 100; this.vehicle = null; this.seat = null;
    this.aim = false; this.weapon = 'fist'; this.knocked = 0; this.radius = 0.35;
  }
  apply(s, vehicle) {
    this.tx = s.x; this.ty = s.y; this.tz = s.z; this.vx = s.vx || 0; this.vz = s.vz || 0;
    if (this.first !== false) { this.x = s.x; this.y = s.y; this.z = s.z; this.first = false; }
    this.th = s.h; this.speed = s.sp || 0; this.aim = !!(s.f & 1); this.dead = !!(s.f & 2); this.swim = !!(s.f & 4);
    this.weapon = WEAPON_ORDER[s.w] || 'fist';
    this.health = s.hp;
    this.setVehicle(vehicle, s.seat);
  }
  setVehicle(v, seat) {
    if (v === this.vehicle && seat === this.seat) return;
    const g = this.game;
    if (this.vehicle) {
      if (this.vehicle.passenger === this) this.vehicle.passenger = null;
      this.vehicle.model.remove(this.m.root);
      g.scene.add(this.m.root);
    }
    this.vehicle = v || null; this.seat = v ? seat : null;
    if (v) {
      v.model.add(this.m.root);
      const p = seat === 'p' ? passengerSeat(v) : driverSeat(v);
      this.m.root.position.set(p[0], p[1], p[2]);
      this.m.root.rotation.set(0, 0, 0);
      if (seat === 'p') v.passenger = this;
    }
  }
  update(dt) {
    if (this.vehicle) {
      this.x = this.vehicle.x; this.y = this.vehicle.y; this.z = this.vehicle.z;
      animateHuman(this.m, dt, 0, { seated: true, dead: false });
      return;
    }
    // smooth toward the latest state, nudged forward by velocity
    const k = Math.min(1, dt * 12);
    this.tx += this.vx * dt; this.tz += this.vz * dt;
    this.x += (this.tx - this.x) * k; this.y += (this.ty - this.y) * k; this.z += (this.tz - this.z) * k;
    this.h += angleDiff(this.h, this.th || 0) * k;
    this.m.setWeapon(this.weapon === 'fist' ? null : this.weapon);
    animateHuman(this.m, dt, this.speed, { dead: this.dead, aim: this.aim, gun: this.weapon !== 'fist', swim: this.swim, twoHanded: ['smg', 'shotgun', 'rifle', 'rpg'].includes(this.weapon) });
    this.m.root.position.set(this.x, this.y, this.z);
    this.m.root.rotation.y = this.h;
  }
  // only meaningful on the host: hurt the guest's character
  damage(amount, attacker) {
    const net = this.game.net;
    if (!net || net.role !== 'host' || this.dead) return;
    net.send({ t: 'dmg', a: amount, x: attacker && attacker.x, z: attacker && attacker.z });
  }
  remove() { if (this.m.root.parent) this.m.root.parent.remove(this.m.root); }
}

// ---- mirrored pedestrians on the guest ---------------------------------------------------------
class NPCPuppet {
  constructor(game, id, kind, look) {
    this.game = game; this.netId = id; this.kind = kind; this.npc = true; this.puppet = true;
    this.m = createHuman(look || {});
    game.scene.add(this.m.root);
    this.x = this.y = this.z = this.h = 0; this.tx = this.ty = this.tz = 0; this.th = 0;
    this.speed = 0; this.flags = 0; this.weapon = null; this.vehicle = null; this.dead = false; this.knocked = 0;
    this.health = 100; this.first = true;
  }
  apply(r) {
    // [id, x, y, z, h, speed, flags, weaponIdx, vehicleId]
    this.tx = r[1]; this.ty = r[2]; this.tz = r[3]; this.th = r[4]; this.speed = r[5]; this.flags = r[6];
    this.weapon = r[7] >= 0 ? WEAPON_ORDER[r[7]] : null;
    this.dead = !!(this.flags & 1);
    if (this.first) { this.x = this.tx; this.y = this.ty; this.z = this.tz; this.h = this.th; this.first = false; }
    const v = r[8] ? this.game.net.vehicleById(r[8]) : null;
    if (v !== this.vehicle) {
      if (this.m.root.parent) this.m.root.parent.remove(this.m.root);
      this.vehicle = v;
      if (v) { v.model.add(this.m.root); const p = driverSeat(v); this.m.root.position.set(p[0], p[1], p[2]); this.m.root.rotation.set(0, 0, 0); this.m.body.rotation.set(0, 0, 0); }
      else { this.game.scene.add(this.m.root); this.x = this.tx; this.y = this.ty; this.z = this.tz; }
      this.m.root.visible = true; this.hiddenFor = null;
    }
  }
  update(dt) {
    const f = this.flags;
    if (this.vehicle) {
      animateHuman(this.m, dt, 0, { seated: true, headPitch: this.dead ? 0.9 : 0 });
      return;
    }
    const k = Math.min(1, dt * 10);
    this.x += (this.tx - this.x) * k; this.y += (this.ty - this.y) * k; this.z += (this.tz - this.z) * k;
    this.h += angleDiff(this.h, this.th) * k;
    if (f & 32) { this.m.body.rotation.x -= dt * 9; } // tumbling
    else if (!this.dead && this.m.body.rotation.x < -0.01 && !(f & 1)) this.m.body.rotation.x = 0;
    this.m.setWeapon(this.weapon);
    const phone = !!(f & 8);
    if (phone && !this.phoneIcon) { this.phoneIcon = this.game.npcs.makePhoneIcon(); this.m.root.add(this.phoneIcon); }
    if (this.phoneIcon) this.phoneIcon.visible = phone;
    if (phone !== !!this.hasPhone) { this.hasPhone = phone; this.m.setProp && this.m.setProp(phone ? 'phone' : null); }
    animateHuman(this.m, dt, this.speed, {
      dead: this.dead, aim: !!(f & 2), handsUp: !!(f & 4), phone, punch: f & 16 ? 0.6 : 0,
      gun: !!(f & 64) && !!this.weapon, twoHanded: ['smg', 'shotgun', 'rifle', 'rpg'].includes(this.weapon),
    });
    this.m.root.position.set(this.x, this.y, this.z);
    this.m.root.rotation.y = this.h;
  }
  // a hit on the guest's screen is sent to the host, which owns the real person
  damage(amount, attacker, hx, hz, weapon) {
    if (this.dead) return;
    if (attacker !== 'player') return;
    this.game.net.send({ t: 'hit', k: 'n', id: this.netId, a: amount, x: hx, z: hz, w: weapon });
    this.game.effects.blood(this.x, this.y + 1.2, this.z);
  }
  remove() { if (this.m.root.parent) this.m.root.parent.remove(this.m.root); this.removed = true; }
  hearNoise() {}
  startFlee() {}
}

// ---------------------------------------------------------------------------------------------
const FX = ['tracer', 'flash', 'explosion', 'impact', 'blood', 'sparks'];
const r2 = (v) => Math.round(v * 100) / 100;

export class Net {
  constructor(game) {
    this.game = game;
    this.role = null; // 'host' | 'guest'
    this.connected = false;
    this.remote = null;
    this.nextId = 1;
    this.sendT = 0; this.stateT = 0;
    this.known = { v: new Set(), n: new Set() };
    this.byId = new Map();     // host: netId -> entity
    this.pv = new Map();       // guest: netId -> puppet vehicle
    this.pn = new Map();       // guest: netId -> puppet npc
    this.fxQueue = [];
    this.mute = 0;
    this.hud = {};
  }
  get isGuest() { return this.connected && this.role === 'guest'; }
  get isHost() { return this.connected && this.role === 'host'; }

  // ---- lobby ----
  // claude.ai page: its room; anywhere else: WebRTC through PeerJS
  async transport(local) {
    if (local) return new LocalTransport();
    const room = await roomOrNull();
    if (room) return new RoomTransport(room);
    if (typeof RTCPeerConnection === 'undefined') throw { type: 'browser-incompatible' };
    return new PeerTransport();
  }
  async host(code, local) {
    this.role = 'host'; this.code = code;
    this.t = await this.transport(local);
    this.wire();
    await this.t.host(code);
  }
  async join(code, local) {
    this.role = 'guest'; this.code = code;
    this.t = await this.transport(local);
    this.wire();
    await this.t.join(code);
  }
  wire() {
    this.t.onOpen = () => this.opened();
    this.t.onData = (m) => { try { this.receive(m); } catch (e) { console.error('net', e); } };
    this.t.onClose = () => this.closed();
    this.t.onRehello = () => { if (this.welcomeMsg) this.send(this.welcomeMsg); };
    // slower links (the claude.ai room) get fewer, smaller updates
    this.snapRate = this.t.slow ? 1 / 7 : 1 / 12;
    this.stateRate = this.t.slow ? 1 / 10 : 1 / 15;
  }
  send(m) { if (this.t) this.t.send(m); }
  leave() { if (this.t) this.t.close(); this.connected = false; }

  opened() {
    const g = this.game;
    this.connected = true;
    if (!this.fxHooked) { this.fxHooked = true; this.hookEffects(); }
    if (this.role === 'host') {
      this.remote = new RemotePlayer(g, P2_LOOK, 'PLAYER 2', '#ff6b5e');
      const p = g.player;
      // drop the guest next to us
      const sx = p.x + Math.cos(p.h) * 2.5, sz = p.z - Math.sin(p.h) * 2.5;
      this.remote.apply({ x: sx, y: p.y, z: sz, h: p.h, f: 0, w: 0, hp: 100 }, null);
      this.welcomeMsg = { t: 'welcome', x: sx, y: p.y, z: sz, h: p.h, clock: g.clock };
      this.send(this.welcomeMsg);
      if (!this.hostHooked) { this.hostHooked = true; this.hookHost(); }
      this.known.v.clear(); this.known.n.clear(); this.lastMk = this.lastMs = null;
      g.hud.msg('PLAYER 2 JOINED', 'Co-op: jobs start when you both stand in the circle', 4, '#ff6b5e');
      this.onConnected && this.onConnected();
    }
  }
  closed() {
    if (!this.connected) { this.onFail && this.onFail(new Error('closed')); return; }
    this.connected = false;
    const g = this.game;
    if (this.role === 'host') {
      if (this.remote) {
        const v = this.remote.vehicle;
        if (v && v.remoteDriven) { v.remoteDriven = false; v.driver = null; }
        if (v && v.passenger === this.remote) v.passenger = null;
        this.remote.remove(); this.remote = null;
      }
      g.hud.msg('PLAYER 2 LEFT', '', 3, '#ff6b5e');
    } else {
      g.hud.msg('CONNECTION LOST', 'The host left the game', 4, '#ff4d4d');
      setTimeout(() => location.reload(), 3500);
    }
  }

  // forward local effects to the other player (and mute while applying theirs)
  hookEffects() {
    const g = this.game, fx = g.effects;
    for (const name of FX) {
      const orig = fx[name].bind(fx);
      fx[name] = (...args) => {
        orig(...args);
        if (this.mute || !this.connected) return;
        const [x, , z] = args;
        const o = this.focus();
        if (o && Math.abs(x - o.x) + Math.abs(z - o.z) > 320) return;
        this.fxQueue.push([name, ...args.map((a) => (typeof a === 'number' ? r2(a) : a))]);
      };
    }
    const pr = g.projectiles;
    const rocket = pr.rocket.bind(pr), grenade = pr.grenade.bind(pr);
    pr.rocket = (x, y, z, dx, dy, dz, owner, opts = {}) => {
      rocket(x, y, z, dx, dy, dz, owner, opts);
      if (this.mute || !this.connected || opts.visual) return;
      const tid = opts.target ? this.idOf(opts.target) : 0;
      this.fxQueue.push(['rocket', r2(x), r2(y), r2(z), r2(dx), r2(dy), r2(dz), opts.speed || 70, opts.scale || 1, opts.life || 5, tid]);
    };
    pr.grenade = (x, y, z, vx, vy, vz, owner) => {
      grenade(x, y, z, vx, vy, vz, owner);
      if (this.mute || !this.connected) return;
      this.fxQueue.push(['grenade', r2(x), r2(y), r2(z), r2(vx), r2(vy), r2(vz)]);
    };
  }
  // where the other player is (to cull messages they can't see)
  focus() {
    if (this.role === 'host') return this.remote ? { x: this.remote.x, z: this.remote.z } : null;
    const p = this.game.player; return { x: p.x, z: p.z };
  }
  playFx(list) {
    const g = this.game, fx = g.effects;
    this.mute++;
    try {
      for (const [name, ...a] of list) {
        if (name === 'rocket') {
          const target = a[9] ? this.entityById(a[9]) : null;
          g.projectiles.rocket(a[0], a[1], a[2], a[3], a[4], a[5], 'net', { speed: a[6], scale: a[7], life: a[8], target, visual: true });
          g.audio.gunshot('rpg', { x: a[0], z: a[2] });
        } else if (name === 'grenade') g.projectiles.grenade(a[0], a[1], a[2], a[3], a[4], a[5], 'net', true);
        else if (name === 'explosion') { fx.explosion(...a); g.audio.explosion({ x: a[0], z: a[2] }); }
        else {
          fx[name](...a);
          if (name === 'tracer') g.audio.gunshot('pistol', { x: a[0], z: a[2] });
        }
      }
    } finally { this.mute--; }
  }

  // ---- ids ----
  idOf(e) {
    if (!e) return 0;
    if (this.role === 'guest') return e.netId || 0;
    if (!e.netId) { e.netId = this.nextId++; }
    this.byId.set(e.netId, e);
    return e.netId;
  }
  vehicleById(id) { return this.role === 'guest' ? this.pv.get(id) : this.byId.get(id); }
  entityById(id) { return this.role === 'guest' ? (this.pv.get(id) || this.pn.get(id)) : this.byId.get(id); }

  // ---- per-frame ----
  update(dt) {
    if (!this.connected) return;
    if (this.role === 'host') this.hostUpdate(dt); else this.guestUpdate(dt);
  }

  // ================================= HOST ==================================
  hookHost() {
    const g = this.game, hud = g.hud;
    const sub = hud.subtitle.bind(hud), msg = hud.msg.bind(hud);
    const story = /^(Ines|Dex|Robber|Owner|Tower|Angry driver)$/;
    hud.subtitle = (text, dur, spk) => { sub(text, dur, spk); if (this.connected && (g.missions.active || story.test(spk || ''))) this.send({ t: 'sub', s: text, d: dur, k: spk }); };
    hud.msg = (text, s, d, c) => { msg(text, s, d, c); if (this.connected && !/PLAYER 2/.test(text)) this.send({ t: 'msg', s: text, b: s, d, c }); };
    for (const k of ['objective', 'timer', 'counter']) {
      const o = hud[k].bind(hud);
      hud[k] = (...a) => { o(...a); this.hud[k] = a[0] == null ? null : (typeof a[0] === 'number' ? Math.ceil(a[0]) : a[0]); };
    }
    const mm = g.missions, pass = mm.pass.bind(mm);
    mm.pass = (m) => { const r = m.reward || 0; pass(m); if (this.connected && r) this.send({ t: 'money', a: r }); };
  }
  hostUpdate(dt) {
    const g = this.game;
    if (this.remote) this.remote.update(dt);
    // remote-driven vehicles follow the guest's simulation
    for (const v of g.vehicles) if (v.remoteDriven && v.net) this.follow(v, v.net, dt);
    this.sendT -= dt;
    if (this.sendT > 0) return;
    this.sendT = this.snapRate;
    const o = this.remote ? { x: this.remote.x, z: this.remote.z } : { x: g.player.x, z: g.player.z };
    const msgs = [];
    // vehicles
    const vs = [], seenV = new Set();
    for (const v of g.vehicles) {
      if (v.removed) continue;
      const d = Math.abs(v.x - o.x) + Math.abs(v.z - o.z);
      if (d > 340 && v !== this.remote?.vehicle) continue;
      const id = this.idOf(v);
      seenV.add(id);
      if (!this.known.v.has(id)) { this.known.v.add(id); msgs.push({ t: 'sv', id, ty: v.type, c: v.color, air: v.isAircraft ? 1 : 0, x: r2(v.x), z: r2(v.z), h: r2(v.h) }); }
      let f = 0;
      if (v.dead) f |= 1; if (v.exploded) f |= 2; if (v.sirenOn) f |= 4;
      if (v.driver === 'player') f |= 8; if (v.passenger === 'player') f |= 16; if (v.driver) f |= 32;
      if (v.remoteDriven) f |= 64; if (v.burnTimer >= 0 && !v.exploded) f |= 128;
      if (v.locked) f |= 256;
      const row = [id, r2(v.x), r2(v.y), r2(v.z), r2(v.h), r2(v.vx), r2(v.vz), r2(v.vy || 0), f, Math.round(100 * v.health / v.maxHealth)];
      if (v.isAircraft) row.push(r2(v.pitch), r2(v.roll), r2(v.thr), r2(v.rotorSpin || 0), v.missileAmmo || 0);
      else row.push(r2(v.steerAngle || 0));
      vs.push(row);
    }
    for (const id of this.known.v) if (!seenV.has(id)) { this.known.v.delete(id); msgs.push({ t: 'dv', id }); }
    // people
    const ns = [], seenN = new Set();
    for (const n of g.npcs.list) {
      if (n.removed) continue;
      const nx = n.vehicle ? n.vehicle.x : n.x, nz = n.vehicle ? n.vehicle.z : n.z;
      if (Math.abs(nx - o.x) + Math.abs(nz - o.z) > 260) continue;
      const id = this.idOf(n);
      seenN.add(id);
      if (!this.known.n.has(id)) { this.known.n.add(id); msgs.push({ t: 'sn', id, k: n.kind, l: n.m.spec || null }); }
      let f = 0;
      if (n.dead) f |= 1; if (n.lastAim) f |= 2; if (n.surrender > 0) f |= 4;
      if (n.state === 'phone' && n.call && n.call.dialing) f |= 8; if (n.punchAnim > 0.2) f |= 16;
      if (n.knocked > 0) f |= 32; if (n.weapon && (n.lastAim || n.m.skinned)) f |= 64;
      ns.push([id, r2(n.x), r2(n.y), r2(n.z), r2(n.h), r2(n.speed || 0), f, n.weapon ? WEAPON_ORDER.indexOf(n.weapon) : -1, n.vehicle ? this.idOf(n.vehicle) : 0]);
    }
    for (const id of this.known.n) if (!seenN.has(id)) { this.known.n.delete(id); msgs.push({ t: 'dn', id }); }
    // spawns and despawns travel together in one message per update
    if (msgs.length) {
      const b = { t: 'b', sv: [], sn: [], dv: [], dn: [] };
      for (const m of msgs) { if (m.t === 'sv') b.sv.push(m); else if (m.t === 'sn') b.sn.push(m); else if (m.t === 'dv') b.dv.push(m.id); else b.dn.push(m.id); }
      this.send(b);
    }
    // markers (mission circles), sent when they change
    const mk = g.markers.list.filter((m) => !m.local).map((m) => [r2(m.x), r2(m.z), m.color, r2(m.r), (m.opts && m.opts.label) || '', m.opts && m.opts.y != null ? r2(m.opts.y) : null]);
    const mkKey = JSON.stringify(mk);
    const p = g.player;
    const snap = {
      t: 's', c: r2(g.clock), wl: g.police.level, rain: g.weather ? r2(g.weather.target) : 0,
      p: this.playerState(p), v: vs, n: ns, fx: this.fxQueue.splice(0),
    };
    // mission state is re-sent every couple of seconds too, in case an update was lost
    const now = performance.now(), refresh = now - (this.refreshAt || 0) > 2000;
    if (refresh) this.refreshAt = now;
    if (mkKey !== this.lastMk || refresh) { this.lastMk = mkKey; snap.mk = mk; }
    const mission = { o: this.hud.objective || '', tm: this.hud.timer ?? null, ct: this.hud.counter || '', tg: g.missions.target(), b: g.missions.blips(), gv: Object.keys(g.missions.giverMarkers).filter((k) => g.missions.giverMarkers[k]) };
    const msKey = JSON.stringify(mission);
    if (msKey !== this.lastMs || refresh) { this.lastMs = msKey; snap.ms = mission; }
    this.send(snap);
  }
  playerState(p) {
    const v = p.vehicle;
    let f = 0;
    if (p.aiming) f |= 1; if (p.dead) f |= 2; if (p.swimming) f |= 4;
    const s = { x: r2(p.x), y: r2(p.y), z: r2(p.z), h: r2(p.h), vx: r2(p.vx || 0), vz: r2(p.vz || 0), sp: r2(p.speed || 0), f, w: WEAPON_ORDER.indexOf(p.weapon), hp: Math.round(p.health), v: v ? this.idOf(v) : 0, seat: p.seat === 'pass' ? 'p' : 'd' };
    return s;
  }
  // smoothly track a vehicle state sent by its owner
  follow(v, s, dt) {
    const age = Math.min(0.3, (performance.now() - s.at) / 1000);
    const tx = s.x + s.vx * age, tz = s.z + s.vz * age, ty = s.y + (s.vy || 0) * age;
    const k = Math.min(1, dt * 14);
    const jump = Math.abs(tx - v.x) + Math.abs(tz - v.z) > 12;
    v.x = jump ? tx : v.x + (tx - v.x) * k; v.z = jump ? tz : v.z + (tz - v.z) * k; v.y = jump ? ty : v.y + (ty - v.y) * k;
    v.h += angleDiff(v.h, s.h) * k;
    v.vx = s.vx; v.vz = s.vz; v.vy = s.vy || 0;
    const fx = Math.sin(v.h), fz = Math.cos(v.h);
    v.forwardSpeed = v.vx * fx + v.vz * fz;
    v.steerAngle = s.st || 0;
    if (v.isAircraft) { v.pitch += (s.p - v.pitch) * k; v.roll += (s.r - v.roll) * k; v.thr = s.thr; v.rotorSpin = s.rs; v.v = Math.hypot(v.vx, v.vz, v.vy || 0); if (s.ma != null) v.missileAmmo = s.ma; }
    const ground = this.game.world.groundHeight(v.x, v.z, v.y);
    v.grounded = v.y <= ground + 0.1;
    v.syncModel(dt);
  }
  hostReceive(m) {
    const g = this.game, r = this.remote;
    switch (m.t) {
      case 'st': {
        if (!r) return;
        const v = m.v ? this.byId.get(m.v) : null;
        // they left a car we still think they're driving (lost "exit")
        const was = r.vehicle;
        if (was && was !== v && was.remoteDriven) this.release(was, null);
        if (v && m.seat === 'd' && !v.remoteDriven && v.driver !== 'player') this.takeOver(v);
        r.apply(m, v);
        if (v && m.vs && v.remoteDriven) {
          v.net = { ...m.vs, at: performance.now() };
          v.health = m.vs.hp; if (m.vs.dead && !v.dead) { v.dead = true; v.health = 0; }
          if (m.vs.ex && !v.exploded) this.visualExplode(v);
        }
        break;
      }
      case 'enter': {
        const v = this.byId.get(m.id);
        if (!v || !r) return;
        if (m.pass) { v.passenger = r; r.setVehicle(v, 'p'); }
        else this.takeOver(v);
        break;
      }
      case 'exit': {
        const v = this.byId.get(m.id);
        if (!v || !r) return;
        if (v.passenger === r) v.passenger = null;
        if (v.remoteDriven) this.release(v, m.vs);
        r.setVehicle(null);
        break;
      }
      case 'hit': {
        const e = this.byId.get(m.id);
        if (m.k === 'n' && e && e.npc && !e.dead) {
          e.damage(m.a, 'player', m.x, m.z, m.w);
          if (!e.dead && !e.vehicle) { e.vx = (e.vx || 0); }
        } else if (m.k === 'v' && e && !e.dead) {
          e.lastAttacker = 'player';
          e.damage(m.a, 'player');
          if (e.type === 'police') g.police.crime('copcar', e.x, e.z);
        } else if (m.k === 'h' && g.police.heli && !g.police.heli.dead) g.police.heli.damage(m.a);
        break;
      }
      case 'need': for (const id of m.v || []) this.known.v.delete(id); for (const id of m.n || []) this.known.n.delete(id); break;
      case 'crime': g.police.crime(m.c, m.x, m.z); break;
      case 'noise': g.noise(m.x, m.z, m.r, m.k); break;
      case 'airfire': {
        const v = r && r.vehicle;
        if (v && v.isAircraft && r.seat === 'p' && !v.dead) { if (m.w === 'm') v.fireMissile(); else v.fireGuns(); }
        break;
      }
      case 'clearwanted': g.police.clear && g.police.clear(); break;
    }
  }
  // the guest got out: the host simulates this vehicle again
  release(v, vs) {
    v.remoteDriven = false; v.driver = null; v.net = null;
    if (vs) { Object.assign(v, { x: vs.x, y: vs.y, z: vs.z, h: vs.h, vx: vs.vx, vz: vs.vz, vy: vs.vy || 0 }); v.health = vs.hp; }
    v.ctl.throttle = 0; v.ctl.steer = 0; v.ctl.handbrake = 1;
    if (v.isAircraft) { v.ctl.pitch = 0; v.ctl.roll = 0; v.ctl.lift = 0; }
  }
  // the guest got in the driver's seat: the host stops simulating this vehicle
  takeOver(v) {
    const g = this.game, r = this.remote;
    if (v.driver && v.driver.npc) {
      const d = v.driver;
      g.npcs.exitVehicle(d, true);
      g.police.crime(d.kind === 'cop' || v.type === 'police' ? 'copcar' : 'carjack', v.x, v.z);
      if (d.brawler) { d.state = 'attack'; d.target = r; }
    }
    if (v.corpse && !v.corpse.removed) { const c = v.corpse; v.corpse = null; if (c.m.root.parent) c.m.root.parent.remove(c.m.root); g.scene.add(c.m.root); c.vehicle = null; c.x = v.x + Math.cos(v.h) * 2; c.z = v.z - Math.sin(v.h) * 2; c.y = g.world.groundHeight(c.x, c.z, v.y); c.m.body.rotation.z = 0; c.syncModel(); }
    if (v.airportSlot && !v.stolen) { v.stolen = true; g.police.setLevel(Math.max(1, g.police.level)); }
    v.ai = null; v.driver = r; v.remoteDriven = true; v.parkedSpot && (v.parkedSpot.v = null, v.parkedSpot = null);
    v.persistent = true; v.netOwnedOnce = true;
    r.setVehicle(v, 'd');
  }
  // guest's vehicle blew up on their side: show it here without dealing damage twice
  visualExplode(v) {
    const g = this.game;
    g.visualOnly = (g.visualOnly || 0) + 1; this.mute++;
    try { v.dead = false; v.exploded = false; v.explode(); } finally { g.visualOnly--; this.mute--; }
  }
  // kick the guest out of a vehicle (missions)
  ejectRemote(v) { if (this.connected && this.remote && this.remote.vehicle === v) this.send({ t: 'eject', id: this.idOf(v) }); }
  give(id, ammo) { if (this.connected) this.send({ t: 'give', w: id, a: ammo }); }

  // ================================= GUEST =================================
  beginGuest(m) {
    const g = this.game;
    if (this.begun) return;
    this.begun = true;
    // our own world is only scenery: clear the local traffic, people and mission markers
    for (const v of g.vehicles) v.remove();
    g.vehicles.length = 0;
    for (const n of g.npcs.list) n.remove();
    g.npcs.list.length = 0;
    for (const mk of [...g.markers.list]) if (!mk.local) g.markers.remove(mk);
    for (const k of Object.keys(g.missions.giverMarkers)) g.missions.giverMarkers[k] = null;
    g.missions.target = () => this.mTarget || null;
    g.missions.blips = () => this.mBlips || [];
    g.missions.refreshGivers = () => {};
    g.noPolice = false;
    this.remote = new RemotePlayer(g, P1_LOOK, 'PLAYER 1', '#4da3ff');
    const p = g.player;
    p.x = m.x; p.y = m.y; p.z = m.z; p.h = m.h;
    g.clock = m.clock;
    g.beginAsGuest();
    // our character wears player 2's colours
    p.restyle && p.restyle(P2_LOOK);
    g.hud.msg('CO-OP', 'Jobs start when you both stand in the circle', 4, '#ff6b5e');
    this.onConnected && this.onConnected();
  }
  guestReceive(m) {
    const g = this.game;
    switch (m.t) {
      case 'welcome': this.beginGuest(m); break;
      case 'sv': {
        if (this.pv.has(m.id)) return;
        if (!this.begun) return;
        const v = m.air ? new Aircraft(g, m.ty, m.x, m.z, m.h) : new Vehicle(g, m.ty, m.x, m.z, m.h, m.c);
        v.netId = m.id; v.netPuppet = true; v.persistent = true; v.first = true;
        g.vehicles.push(v); this.pv.set(m.id, v);
        break;
      }
      case 'dv': {
        const v = this.pv.get(m.id);
        if (!v) return;
        if (g.player.vehicle === v) return; // still using it
        this.pv.delete(m.id);
        v.remove(); const i = g.vehicles.indexOf(v); if (i >= 0) g.vehicles.splice(i, 1);
        break;
      }
      case 'sn': { if (this.begun && !this.pn.has(m.id)) { const n = new NPCPuppet(g, m.id, m.k, m.l); this.pn.set(m.id, n); g.npcs.list.push(n); } break; }
      case 'dn': {
        const n = this.pn.get(m.id);
        if (!n) return;
        this.pn.delete(m.id); n.remove();
        const i = g.npcs.list.indexOf(n); if (i >= 0) g.npcs.list.splice(i, 1);
        break;
      }
      case 's': this.applySnapshot(m); break;
      case 'b':
        for (const x of m.sv) this.guestReceive(x);
        for (const x of m.sn) this.guestReceive(x);
        for (const id of m.dv) this.guestReceive({ t: 'dv', id });
        for (const id of m.dn) this.guestReceive({ t: 'dn', id });
        break;
      case 'dmg': g.player.damage(m.a, m.x != null ? { x: m.x, z: m.z } : null); break;
      case 'vdmg': { const v = g.player.vehicle; if (v && v.netId === m.id && !v.netPuppet) { v.netDamage = true; v.damage(m.a, 'net'); v.netDamage = false; } break; }
      case 'eject': { const v = g.player.vehicle; if (v && v.netId === m.id) g.player.exitVehicle(true); break; }
      case 'money': g.addMoney(m.a); break;
      case 'give': g.player.giveWeapon(m.w, m.a); break;
      case 'sub': g.hud.subtitle(m.s, m.d, m.k); break;
      case 'msg': g.hud.msg(m.s, m.b, m.d, m.c); break;
      case 'help': g.hud.help(m.s, m.d || 3); break;
    }
  }
  applySnapshot(m) {
    const g = this.game;
    g.clock = m.c;
    g.police.level = m.wl;
    if (g.weather) { g.weather.target = m.rain; g.weather.nextChange = 1e9; }
    const now = performance.now();
    const needV = [], needN = [];
    for (const r of m.v) {
      const v = this.pv.get(r[0]);
      if (!v) { needV.push(r[0]); continue; }
      v.lastSeen = now;
      v.net = { r, at: now };
      v.hostDriven = !!(r[8] & 8); v.hostPassenger = !!(r[8] & 16); v.ownedByMe = !!(r[8] & 64); v.locked = !!(r[8] & 256);
      if (v.first) { v.x = r[1]; v.y = r[2]; v.z = r[3]; v.h = r[4]; v.first = false; }
    }
    for (const r of m.n) { const n = this.pn.get(r[0]); if (n) { n.lastSeen = now; n.apply(r); } else needN.push(r[0]); }
    // a lost "spawn" message: ask again; a lost "despawn": drop what the host stopped sending
    if ((needV.length || needN.length) && now - (this.needAt || 0) > 1000) { this.needAt = now; this.send({ t: 'need', v: needV.slice(0, 40), n: needN.slice(0, 40) }); }
    for (const [id, v] of this.pv) if (now - (v.lastSeen || now) > 4000 && g.player.vehicle !== v) { this.pv.delete(id); v.remove(); const i = g.vehicles.indexOf(v); if (i >= 0) g.vehicles.splice(i, 1); }
    for (const [id, n] of this.pn) if (now - (n.lastSeen || now) > 4000) { this.pn.delete(id); n.remove(); const i = g.npcs.list.indexOf(n); if (i >= 0) g.npcs.list.splice(i, 1); }
    // the host's character
    const hp = m.p;
    const hv = hp.v ? this.pv.get(hp.v) : null;
    this.remote.apply(hp, hv);
    const mine = g.player.vehicle;
    if (mine && !mine.netPuppet) mine.passenger = hv === mine && hp.seat === 'p' ? 'remote' : null;
    if (m.mk) this.mirrorMarkers(m.mk);
    if (m.ms) {
      g.hud.objective(m.ms.o); g.hud.timer(m.ms.tm); g.hud.counter(m.ms.ct);
      this.mTarget = m.ms.tg; this.mBlips = m.ms.b || [];
      for (const k of ['ines', 'dex']) g.missions.giverMarkers[k] = m.ms.gv.includes(k) ? true : null;
    }
    if (m.fx && m.fx.length) this.playFx(m.fx);
  }
  mirrorMarkers(list) {
    const g = this.game;
    const key = JSON.stringify(list);
    if (key === this.mkKey) return;
    this.mkKey = key;
    for (const mk of [...g.markers.list]) if (!mk.local) g.markers.remove(mk);
    for (const [x, z, color, r, label, y] of list) g.markers.add(x, z, color, { radius: r, label: label || undefined, y: y ?? undefined });
  }
  guestUpdate(dt) {
    const g = this.game, p = g.player;
    this.remote.update(dt);
    this.mute++;
    try {
      for (const v of this.pv.values()) if (v.netPuppet && v.net) this.puppetVehicle(v, dt);
      for (const n of this.pn.values()) n.update(dt);
    } finally { this.mute--; }
    // our own state, ~15 times a second
    this.stateT -= dt;
    if (this.stateT <= 0) {
      this.stateT = this.stateRate;
      const s = { t: 'st', ...this.playerState(p) };
      const v = p.vehicle;
      if (v && !v.netPuppet && p.seat !== 'pass') {
        s.vs = { x: r2(v.x), y: r2(v.y), z: r2(v.z), h: r2(v.h), vx: r2(v.vx), vz: r2(v.vz), vy: r2(v.vy || 0), st: r2(v.steerAngle || 0), hp: Math.round(v.health), dead: v.dead ? 1 : 0, ex: v.exploded ? 1 : 0 };
        if (v.isAircraft) Object.assign(s.vs, { p: r2(v.pitch), r: r2(v.roll), thr: r2(v.thr), rs: r2(v.rotorSpin || 0), ma: v.missileAmmo });
      }
      if (this.fxQueue.length) s.fx = this.fxQueue.splice(0);
      this.send(s);
    }
  }
  puppetVehicle(v, dt) {
    const r = v.net.r, age = Math.min(0.3, (performance.now() - v.net.at) / 1000);
    const tx = r[1] + r[5] * age, tz = r[3] + r[6] * age, ty = r[2] + r[7] * age;
    const k = Math.min(1, dt * 12);
    const jump = Math.abs(tx - v.x) + Math.abs(tz - v.z) > 15;
    v.x = jump ? tx : v.x + (tx - v.x) * k; v.z = jump ? tz : v.z + (tz - v.z) * k; v.y = jump ? ty : v.y + (ty - v.y) * k;
    v.h += angleDiff(v.h, r[4]) * k;
    v.vx = r[5]; v.vz = r[6]; v.vy = r[7];
    v.forwardSpeed = v.vx * Math.sin(v.h) + v.vz * Math.cos(v.h);
    const f = r[8];
    v.sirenOn = !!(f & 4);
    v.driver = f & 32 ? (f & 8 ? this.remote : 'net') : null;
    v.health = (r[9] / 100) * v.maxHealth;
    if (f & 128) this.game.effects.fire(v.x, v.y + 1, v.z);
    if (v.isAircraft) { v.pitch += (r[10] - v.pitch) * k; v.roll += (r[11] - v.roll) * k; v.thr = r[12]; v.rotorSpin = r[13]; v.missileAmmo = r[14]; }
    else v.steerAngle = r[10];
    if ((f & 2) && !v.exploded) {
      const g = this.game;
      g.visualOnly = (g.visualOnly || 0) + 1;
      try { v.dead = false; v.explode(); } finally { g.visualOnly--; }
    }
    v.dead = !!(f & 1);
    const ground = this.game.world.groundHeight(v.x, v.z, v.y);
    v.grounded = v.y <= ground + 0.1;
    v.syncModel(dt);
  }
  // guest got into a mirrored vehicle
  guestEnter(v, pass) {
    if (pass) { this.send({ t: 'enter', id: v.netId, pass: 1 }); return; }
    v.netPuppet = false; v.net = null;
    v.ai = null;
    // a person at the wheel is the host's problem; hide their puppet until the host moves them out
    for (const n of this.pn.values()) if (n.vehicle === v) { n.m.root.visible = false; n.hiddenFor = v; }
    this.send({ t: 'enter', id: v.netId });
  }
  guestExit(v, pass) {
    const s = { t: 'exit', id: v.netId };
    if (!pass && !v.netPuppet) {
      s.vs = { x: r2(v.x), y: r2(v.y), z: r2(v.z), h: r2(v.h), vx: r2(v.vx), vz: r2(v.vz), vy: r2(v.vy || 0), hp: Math.round(v.health) };
      v.netPuppet = true;
    }
    this.send(s);
  }

  receive(m) {
    if (this.role === 'host') {
      this.hostReceive(m);
      if (m.fx && m.fx.length) this.playFx(m.fx);
    } else this.guestReceive(m);
  }
}
