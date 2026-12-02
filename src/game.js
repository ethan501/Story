import * as THREE from 'three';
import { World, roadCoord, N, CELL, HALF, CURB, WATER_Y, blockBounds } from './world.js';
import { Effects } from './effects.js';
import { Audio } from './audio.js';
import { Input, setupTouch, setTouchMode, buzz } from './input.js';
import { HUD } from './hud.js';
import { Police } from './police.js';
import { NPCManager } from './npc.js';
import { Vehicle, collideVehicles, SPECS } from './vehicle.js';
import { TrafficAI } from './ai.js';
import { Pickups, Markers } from './pickups.js';
import { Projectiles, WEAPONS, traceShot } from './weapons.js';
import { MissionManager, STORY } from './missions.js';
import { Player } from './player.js';
import { CameraRig } from './camera.js';
import { TrafficLights } from './lights.js';
import { Weather } from './weather.js';
import { Aircraft } from './aircraft.js';
import { RenderPipeline } from './render.js';
import { Net, makeCode } from './net.js';
import { rand, pick, clamp, formatMoney, lerp } from './utils.js';

const SAVE_KEY = 'solanoHeat.save.v1';
const TRAFFIC_TYPES = [['sedan', 30], ['compact', 20], ['taxi', 10], ['suv', 12], ['van', 7], ['muscle', 6], ['sports', 5], ['truck', 4], ['police', 4]];
function weighted(list) {
  let t = 0; for (const [, w] of list) t += w;
  let r = Math.random() * t;
  for (const [k, w] of list) { r -= w; if (r <= 0) return k; }
  return list[0][0];
}

export class Game {
  constructor(container) {
    this.container = container;
    const touch = matchMedia('(pointer: coarse)').matches || 'ontouchstart' in window;
    let q = null;
    try { q = localStorage.getItem('solanoHeat.quality'); } catch (e) { /* ignore */ }
    this.quality = q || (touch ? 'low' : 'high');
    const high = this.quality === 'high';
    const renderer = this.renderer = new THREE.WebGLRenderer({ antialias: high, powerPreference: 'high-performance' });
    renderer.setPixelRatio(Math.min(devicePixelRatio, high ? 1.75 : 1));
    renderer.setSize(innerWidth, innerHeight);
    renderer.shadowMap.enabled = high;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.domElement.id = 'game';
    container.prepend(renderer.domElement);

    const scene = this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(70, innerWidth / innerHeight, 0.6, 2600);
    scene.fog = new THREE.Fog('#a9d0f5', high ? 260 : 160, high ? 950 : 600);
    this.hemi = new THREE.HemisphereLight('#cfe6ff', '#5a5040', 0.9);
    scene.add(this.hemi);
    this.sun = new THREE.DirectionalLight('#fff3e0', 2.2);
    this.sun.castShadow = high;
    this.sun.shadow.mapSize.set(2048, 2048);
    const sc = this.sun.shadow.camera;
    sc.left = -120; sc.right = 120; sc.top = 120; sc.bottom = -120; sc.near = 10; sc.far = 600;
    this.sun.shadow.bias = -0.0004;
    this.sun.shadow.radius = 3;
    this.sun.shadow.normalBias = 0.05;
    scene.add(this.sun, this.sun.target);
    this.buildSky();

    this.world = new World(scene, this.quality);
    this.lights = new TrafficLights(this);
    this.headlightMat = new THREE.MeshBasicMaterial({ map: this.world.glowTex, color: '#fff2c8', transparent: true, opacity: 0.5, blending: THREE.AdditiveBlending, depthWrite: false });
    this.effects = new Effects(scene, this.world.glowTex);
    this.audio = new Audio(this);
    this.input = new Input(renderer.domElement);
    this.hud = new HUD(this);
    this.police = new Police(this);
    this.npcs = new NPCManager(this);
    this.vehicles = [];
    this.pickups = new Pickups(this);
    this.markers = new Markers(this);
    this.projectiles = new Projectiles(this);
    this.missions = new MissionManager(this);
    this.player = new Player(this);
    this.rig = new CameraRig(this.camera, this);
    this.weather = new Weather(this);
    this.timeScale = 1;
    if (!high) { this.npcs.maxCiv = 18; }
    this.maxTraffic = high ? 26 : 16;

    this.time = 0; this.clock = 15.5; this.money = 250;
    this.stats = { kills: 0, shots: 0, missions: 0, packages: 0, stunts: 0, helis: 0 };
    this.nightFactor = 0;
    this.paused = true; this.started = false;
    this.trafficT = 0;
    this.stuntsDone = new Set();
    this.packagesTaken = new Set();
    this.godMode = false;
    this.Vehicle = Vehicle; // handy for debugging from the console
    this.__trace = traceShot; this.__traffic = (g, v, i, j, di, dj) => new TrafficAI(g, v, i, j, di, dj); // test hooks

    this.setupWorldStuff();
    this.Aircraft = Aircraft;
    this.net = new Net(this);
    this.spawnAircraft();
    if (this.input.isTouch) this.touchEl = setupTouch(this.input, document.getElementById('ui'));
    addEventListener('resize', () => this.onResize());
    this.setupMenus();
    const sh = this.world.locations.safehouse;
    this.placePlayerAt({ x: sh.x + 5, z: sh.z }, Math.PI);
    this.last = performance.now();
    this.renderer.setAnimationLoop(() => this.frame());
  }

  // ---------------------------------------------------------------- sky
  buildSky() {
    this.pipeline = new RenderPipeline(this);
    // stars
    const pts = [];
    for (let i = 0; i < 1500; i++) {
      const u = Math.random() * Math.PI * 2, v = Math.random() * 0.9 + 0.05;
      const r = 1300;
      pts.push(Math.cos(u) * Math.sqrt(1 - v * v) * r, v * r, Math.sin(u) * Math.sqrt(1 - v * v) * r);
    }
    const sg = new THREE.BufferGeometry(); sg.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3));
    this.starMat = new THREE.PointsMaterial({ color: '#ffffff', size: 1.6, sizeAttenuation: false, transparent: true, opacity: 0, fog: false, depthWrite: false });
    this.stars = new THREE.Points(sg, this.starMat);
    this.scene.add(this.stars);
  }

  updateDayNight(dt) {
    this.clock = (this.clock + dt / 60) % 24;
    const a = ((this.clock - 6) / 24) * Math.PI * 2;
    const sunDir = new THREE.Vector3(Math.cos(a), Math.sin(a), 0.35).normalize();
    const sh = sunDir.y;
    const day = THREE.MathUtils.smoothstep(sh, -0.1, 0.25);
    const night = 1 - day;
    const sunset = Math.exp(-Math.pow((sh - 0.06) * 5, 2));
    const rain = this.weather ? this.weather.rain : 0;
    this.nightFactor = night;
    const C = (h) => new THREE.Color(h);
    this.pipeline.setSun(sunDir, night, rain);
    if (this.started || this.titleT !== undefined) this.pipeline.updateEnv(dt || 0.016);
    // haze colour that blends buildings into the sky near the horizon
    const fog = C('#0d1324').lerp(C('#8fb0d4'), day).lerp(C('#f2b48a'), sunset * 0.7).lerp(C('#7d8790').multiplyScalar(1 - night * 0.8), rain * 0.8);
    this.scene.fog.color.copy(fog);
    this.world.mountainMat.color.copy(fog).lerp(C('#3d4f63').multiplyScalar(1 - night * 0.85), 0.35);
    this.starMat.opacity = Math.max(0, night - 0.3) * 1.2 * (1 - rain);
    const p = this.player;
    const px = p.vehicle ? p.vehicle.x : p.x, pz = p.vehicle ? p.vehicle.z : p.z;
    const lightDir = sh > -0.05 ? sunDir : new THREE.Vector3(-sunDir.x, -sunDir.y, sunDir.z);
    // snap shadow camera to texels to reduce shimmer
    const snap = 240 / 2048;
    const sx = Math.round(px / snap) * snap, sz = Math.round(pz / snap) * snap;
    this.sun.position.set(sx + lightDir.x * 220, lightDir.y * 220, sz + lightDir.z * 220);
    this.sun.target.position.set(sx, 0, sz);
    this.sun.intensity = (sh > -0.05 ? 0.6 + day * 5.6 : 0.9) * (1 - rain * 0.75);
    this.scene.environmentIntensity = 0.55 + night * 0.25 + rain * 0.3;
    this.sun.color.copy(C('#8fa6ff').lerp(C('#fff1dc'), day).lerp(C('#ffa45c'), sunset * 0.75));
    this.hemi.intensity = (0.3 + day * 0.15) * (1 + rain * 0.8);
    this.hemi.color.copy(C('#4a5c99').lerp(C('#d6e8ff'), day));
    this.hemi.groundColor.copy(C('#1e1c26').lerp(C('#6b5e4a'), day));
    this.world.setNight(night, rain);
    this.headlightMat.opacity = night * 0.55;
    this.pipeline.follow(this.camera);
    this.stars.position.copy(this.camera.position);
  }

  // ---------------------------------------------------------------- world setup
  setupWorldStuff() {
    const L = this.world.locations;
    const m = this.markers;
    this.shopMarkers = [];
    for (const key of ['gunshop', 'gunshop2']) this.shopMarkers.push({ kind: 'gun', mk: m.add(L[key].x, L[key].z, '#e0e0e0', { label: 'G', radius: 1.3 }) });
    for (const key of ['respray', 'respray2']) this.shopMarkers.push({ kind: 'respray', mk: m.add(L[key].x, L[key].z, '#c77dff', { label: 'R', radius: 4, height: 3 }) });
    this.shopMarkers.push({ kind: 'save', mk: m.add(L.safehouse.x, L.safehouse.z, '#3ddc84', { label: 'H', radius: 1.3 }) });
    for (const s of this.shopMarkers) s.mk.local = true; // every player has their own shops
    // healing + armor
    this.pickups.spawn('health', L.hospital.x + 3, L.hospital.z, 0, { respawn: 60 });
    this.pickups.spawn('armor', L.police.x + 3, L.police.z, 0, { respawn: 120 });
    this.pickups.spawn('health', L.safehouse.x - 3, L.safehouse.z, 0, { respawn: 90 });
    // weapon pickups around the city
    const bb = (i, j) => blockBounds(i, j);
    const spots = [
      ['pistol', bb(2, 7).x0 + 2, bb(2, 7).z0 + 2],
      ['smg', (bb(2, 3).x0 + bb(2, 3).x1) / 2 + 8, (bb(2, 3).z0 + bb(2, 3).z1) / 2 + 8],
      ['shotgun', bb(10, 9).x0 + 2, bb(10, 9).z1 - 2],
      ['rifle', 560, -420],
      ['grenade', bb(11, 7).x1 - 2, bb(11, 7).z0 + 2],
      ['pistol', bb(6, 2).x1 - 2, bb(6, 2).z1 - 2],
      ['smg', bb(4, 9).x0 + 2, bb(4, 9).z1 - 2],
    ];
    for (const [w, x, z] of spots) this.pickups.spawn('weapon', x, z, w, { respawn: 300 });
    for (let i = 0; i < 6; i++) this.pickups.spawn('armor', ...this.randomSidewalk(), 0, { respawn: 400 });
    for (let i = 0; i < 8; i++) this.pickups.spawn('health', ...this.randomSidewalk(), 0, { respawn: 300 });
    this.spawnPackages();
  }
  // Planes and a helicopter parked at Solano International; destroyed ones come back when you're away.
  spawnAircraft() {
    for (const slot of this.world.planeSlots || []) {
      if (slot.v && !slot.v.removed && !slot.v.dead) continue;
      const a = new Aircraft(this, slot.type, slot.x, slot.z, slot.h);
      a.airportSlot = slot; slot.v = a;
      this.vehicles.push(a);
    }
  }
  spawnPackages() {
    for (const p of this.pickups.list.filter((p) => p.type === 'package' && p.hidden)) this.scene.remove(p.grp);
    this.pickups.list = this.pickups.list.filter((p) => !(p.type === 'package' && p.hidden));
    this.world.packages.forEach((pk, i) => {
      if (this.packagesTaken.has(i)) return;
      const p = this.pickups.spawn('package', pk.x, pk.z, 0, {
        onTake: () => {
          this.packagesTaken.add(i);
          this.stats.packages = this.packagesTaken.size;
          this.addMoney(250);
          const n = this.packagesTaken.size;
          this.hud.msg('HIDDEN PACKAGE', `${n} of ${this.world.packages.length} found  +$250`, 3, '#ffb84d');
          if (n === this.world.packages.length) { this.addMoney(10000); this.hud.help('All packages found! +$10,000 and armor stashed at your safehouse.'); }
          this.save();
        },
      });
      p.hidden = true;
    });
  }
  randomSidewalk() {
    const i = Math.floor(rand(0, N)), j = Math.floor(rand(0, N));
    const b = blockBounds(i, j);
    return [b.x0 + 2 + Math.random() * (b.x1 - b.x0 - 4), b.z0 + 2];
  }

  placePlayerAt(loc, h = 0) {
    const p = this.player;
    p.x = loc.x; p.z = loc.z; p.y = this.world.groundHeight(p.x, p.z); p.h = h;
    p.vx = p.vz = p.vy = 0;
    this.rig.yaw = h;
    p.syncModel();
  }

  makeBoat(x, z) {
    const g = new THREE.Group();
    const hull = new THREE.Mesh(new THREE.BoxGeometry(4, 1.4, 11), new THREE.MeshPhongMaterial({ color: '#f4f4f4', shininess: 80 }));
    hull.position.y = 0.3;
    const stripe = new THREE.Mesh(new THREE.BoxGeometry(4.05, 0.3, 11.05), new THREE.MeshLambertMaterial({ color: '#1d6fd6' }));
    stripe.position.y = 0.2;
    const cabin = new THREE.Mesh(new THREE.BoxGeometry(3, 1.4, 4), new THREE.MeshPhongMaterial({ color: '#dddddd' }));
    cabin.position.set(0, 1.6, -0.5);
    const glass = new THREE.Mesh(new THREE.BoxGeometry(2.8, 0.7, 0.1), new THREE.MeshPhongMaterial({ color: '#1d2a36', shininess: 120 }));
    glass.position.set(0, 1.9, 1.55);
    g.add(hull, stripe, cabin, glass);
    g.position.set(x, WATER_Y + 0.2, z);
    g.rotation.y = Math.PI / 2;
    this.scene.add(g);
    this.boat = g;
    return g;
  }

  // ---------------------------------------------------------------- menus
  setupMenus() {
    const $ = (id) => document.getElementById(id);
    let hasSave = false;
    try { hasSave = !!localStorage.getItem(SAVE_KEY); } catch (e) { /* ignore */ }
    $('btnContinue').style.display = hasSave ? 'block' : 'none';
    $('btnContinue').onclick = () => this.begin(false);
    $('btnNew').onclick = () => this.begin(true);
    $('btnResume').onclick = () => this.setPaused(false);
    $('btnSave').onclick = () => { this.save(); $('btnSave').textContent = 'Saved!'; setTimeout(() => ($('btnSave').textContent = 'Save Game'), 1200); };
    $('btnQuit').onclick = () => location.reload();
    $('volume').oninput = (e) => this.audio.setVolume(+e.target.value);
    $('music').oninput = (e) => (this.audio.musicVolume = +e.target.value);
    $('sens').oninput = (e) => (this.rig.sens = +e.target.value);
    $('invert').onchange = (e) => (this.rig.invert = e.target.checked);
    $('quality').value = this.quality;
    $('quality').onchange = (e) => { try { localStorage.setItem('solanoHeat.quality', e.target.value); } catch (er) { /* ignore */ } $('qnote').style.display = 'block'; };
    $('btnTime').onclick = () => { this.clock = (this.clock + 6) % 24; };
    $('game').addEventListener('click', () => { if (this.started && !this.paused && !this.input.locked && !this.input.lockFailed) this.input.lock(); });
    document.addEventListener('pointerlockchange', () => {
      if (!document.pointerLockElement && this.started && !this.paused && !this.input.isTouch && !this.hud.mapOpen && !this.hud.shopOpen) this.setPaused(true);
    });
    document.addEventListener('pointerlockerror', () => {
      if (this.started && !this.input.isTouch) this.hud.help('Mouse capture is blocked here, so <b>hold a mouse button and drag</b> to look around.', 6);
    });
    $('mapclose').onclick = () => this.hud.toggleMap(false);
    this.setupLobby();
  }
  // ---- co-op lobby (title screen + pause menu)
  setupLobby() {
    const $ = (id) => document.getElementById(id);
    const local = /[?&]mplocal/.test(location.search); // same-device test mode
    const status = (h) => { $('mpStatus').innerHTML = h; };
    let hasSave = false;
    try { hasSave = !!localStorage.getItem(SAVE_KEY); } catch (e) { /* ignore */ }
    $('btnHostSave').style.display = hasSave ? '' : 'none';
    $('btnMulti').onclick = () => { const p = $('mpPanel'); p.style.display = p.style.display === 'none' ? 'flex' : 'none'; };
    const badge = (t) => { $('roomBadge').textContent = t; };
    const host = async (fresh, where) => {
      for (let tries = 0; tries < 3; tries++) {
        const code = makeCode();
        where(`Creating a room...`);
        try {
          await this.net.host(code, local);
          this.roomCode = code;
          where(`Your room code<span class="code">${code}</span>Send it to your friend. They can join any time.`);
          badge(`CO-OP ROOM ${code} · waiting for player 2`);
          this.net.onConnected = () => badge(`CO-OP · ROOM ${code}`);
          return true;
        } catch (e) {
          if (e && e.type === 'unavailable-id') continue;
          where(e && e.type === 'browser-incompatible' ? 'This browser can\'t do online play here. Open the game\'s own web page (not inside another app) and try again.' : `Couldn't create a room (${(e && (e.type || e.message)) || 'network error'}). Check your connection and try again.`);
          return false;
        }
      }
      return false;
    };
    $('btnHostNew').onclick = async () => { if (await host(true, status)) setTimeout(() => this.begin(true), 1200); };
    $('btnHostSave').onclick = async () => { if (await host(false, status)) setTimeout(() => this.begin(false), 1200); };
    $('btnInvite').onclick = async () => {
      if (this.net.role) { $('inviteInfo').innerHTML = this.roomCode ? `Room code<span class="code">${this.roomCode}</span>` : ''; return; }
      await host(false, (h) => { $('inviteInfo').innerHTML = h; });
    };
    $('joinCode').addEventListener('keydown', (e) => { e.stopPropagation(); if (e.key === 'Enter') $('btnJoin').click(); });
    $('btnJoin').onclick = async () => {
      const code = $('joinCode').value.trim().toUpperCase();
      if (code.length < 4) { status('Enter the code your friend sees on their screen.'); return; }
      status('Connecting...');
      this.net.onFail = () => status('Lost the connection. Try again.');
      try {
        await this.net.join(code, local);
        status('Connected! Loading your friend\'s city...');
        badge(`CO-OP · ROOM ${code}`);
      } catch (e) {
        const t = e && e.type;
        status(t === 'room-not-permitted' ? 'This page won\'t let you join: ask your friend to share it with you as <b>Contributor</b> or <b>Editor</b>.' : t === 'peer-unavailable' ? 'No game with that code. Check it and try again.' : t === 'network' || t === 'server-error' ? 'Can\'t reach the matchmaking server. Check your connection.' : 'Couldn\'t connect. Make sure your friend is hosting and try again.');
        this.net.role = null;
      }
    };
  }
  // joining a friend's game: no save, no local missions, the host's world streams in
  beginAsGuest() {
    const $ = (id) => document.getElementById(id);
    $('title').style.display = 'none';
    $('hud').style.display = 'block';
    this.audio.init();
    this.started = true;
    this.setPaused(false);
    this.hud.help(this.input.isTouch ? 'You joined your friend. Walk into a job circle together to start a mission.' : 'You joined your friend. Stand in a job circle together to start a mission. <b>F</b> next to their car to ride along.', 7);
  }
  begin(fresh) {
    const $ = (id) => document.getElementById(id);
    $('title').style.display = 'none';
    $('hud').style.display = 'block';
    this.audio.init();
    if (!fresh) this.load(); else { try { localStorage.removeItem(SAVE_KEY); } catch (e) { /* ignore */ } }
    this.started = true;
    this.setPaused(false);
    this.missions.refreshGivers();
    if (fresh || this.missions.completed.size === 0) {
      setTimeout(() => {
        this.hud.subtitle('Port Solano. Sun, sea and a whole lot of trouble.', 4);
        this.hud.help(this.input.isTouch
          ? 'Left side: move. Right side: look. Head to the <b style="color:#ffb000">I</b> marker on your map to meet Ines.'
          : '<b>WASD</b> move, <b>Mouse</b> look, <b>Shift</b> sprint, <b>F</b> enter/exit cars, <b>LMB</b> attack, <b>RMB</b> aim, <b>M</b> map.<br>Follow the purple GPS line to the <b style="color:#ffb000">I</b> marker to meet Ines.', 12);
        this.hud.waypoint = { x: this.world.locations.ines.x, z: this.world.locations.ines.z };
      }, 800);
    } else this.hud.help(`Welcome back. ${formatMoney(this.money)} in the bank.`, 4);
  }
  setPaused(p) {
    const $ = (id) => document.getElementById(id);
    this.paused = p;
    $('pause').style.display = p && this.started ? 'flex' : 'none';
    if (p) {
      $('stats').innerHTML = `Jobs done: <b>${this.missions.completed.size}/${STORY.length}</b><br>Hidden packages: <b>${this.packagesTaken.size}/${this.world.packages.length}</b><br>Unique stunts: <b>${this.stuntsDone.size}/${this.world.stuntJumps.length}</b><br>Kills: <b>${this.stats.kills}</b> &nbsp; Shots fired: <b>${this.stats.shots}</b><br>Helicopters downed: <b>${this.stats.helis || 0}</b>`;
      if (document.pointerLockElement) document.exitPointerLock();
    } else if (!this.input.isTouch) this.input.lock();
    this.audio.pauseAll(p);
  }

  // ---------------------------------------------------------------- save/load
  save() {
    if (this.net.isGuest) return; // the host's game is the one that gets saved
    const p = this.player;
    const data = {
      money: this.money, clock: this.clock, completed: [...this.missions.completed],
      owned: [...p.owned], ammo: p.ammo, clip: p.clip, armor: p.armor,
      packages: [...this.packagesTaken], stunts: [...this.stuntsDone], stats: this.stats,
    };
    try { localStorage.setItem(SAVE_KEY, JSON.stringify(data)); } catch (e) { /* ignore */ }
  }
  load() {
    let d;
    try { d = JSON.parse(localStorage.getItem(SAVE_KEY)); } catch (e) { return; }
    if (!d) return;
    const p = this.player;
    this.money = d.money ?? this.money; this.clock = d.clock ?? this.clock;
    this.missions.completed = new Set(d.completed || []);
    p.owned = new Set(d.owned || ['fist']); p.ammo = d.ammo || {}; p.clip = d.clip || {}; p.armor = d.armor || 0;
    this.packagesTaken = new Set(d.packages || []);
    this.stuntsDone = new Set(d.stunts || []);
    this.stats = { ...this.stats, ...(d.stats || {}) };
    this.hud.moneyShown = this.money;
    this.spawnPackages();
  }

  // ---------------------------------------------------------------- events
  addMoney(n) { this.money = Math.max(0, this.money + n); }
  camShake(s) { this.rig.shake = Math.min(1.2, this.rig.shake + s); }
  noise(x, z, r, kind) {
    if (this.net.isGuest) { if (!this.net.mute) this.net.send({ t: 'noise', x, z, r, k: kind }); return; }
    this.npcs.noise(x, z, r, kind);
  }
  // ---- co-op helpers: where the players are, and who is nearest
  focusPoints() {
    const p = this.player, out = [{ x: p.vehicle ? p.vehicle.x : p.x, z: p.vehicle ? p.vehicle.z : p.z }];
    const r = this.net.connected && this.net.remote;
    if (r) out.push({ x: r.vehicle ? r.vehicle.x : r.x, z: r.vehicle ? r.vehicle.z : r.z });
    return out;
  }
  nearestPlayer(x, z) {
    const p = this.player, r = this.net.connected && this.net.remote;
    if (!r || r.dead) return p;
    if (p.dead) return r;
    const pp = p.vehicle || p, rp = r.vehicle || r;
    return Math.hypot(pp.x - x, pp.z - z) <= Math.hypot(rp.x - x, rp.z - z) ? p : r;
  }
  allPlayersDead() { const r = this.net.connected && this.net.remote; return this.player.dead && (!r || r.dead); }

  explosion(x, y, z, r, dmg, owner, srcVehicle) {
    this.effects.explosion(x, y, z, r);
    this.audio.explosion({ x, z });
    if (this.visualOnly) return; // mirrored from the other player: they already dealt the damage
    const rem = this.net.isHost && this.net.remote;
    if (rem && !rem.dead) {
      const rx = rem.vehicle ? rem.vehicle.x : rem.x, rz = rem.vehicle ? rem.vehicle.z : rem.z;
      const rd = Math.hypot(rx - x, rz - z), R0 = r * 1.6;
      if (rd < R0) { const f = 1 - rd / R0; if (rem.vehicle && rem.seat === 'd') rem.vehicle.damage(dmg * f * 2, owner || 'npc'); else if (!rem.vehicle) rem.damage(dmg * f * 0.6, { x, z }); }
    }
    const p = this.player;
    const pd = Math.hypot((p.vehicle ? p.vehicle.x : p.x) - x, (p.vehicle ? p.vehicle.z : p.z) - z);
    if (pd < 40) buzz(pd < 15 ? 90 : 40);
    this.camShake(clamp(1.2 - pd / 60, 0, 1));
    const R = r * 1.6;
    for (const n of this.npcs.list) {
      if (n.dead && n.knocked <= 0) continue;
      const nx = n.vehicle ? n.vehicle.x : n.x, nz = n.vehicle ? n.vehicle.z : n.z;
      const d = Math.hypot(nx - x, nz - z);
      if (d > R) continue;
      const f = 1 - d / R;
      if (n.vehicle) { n.damage(dmg * f * 0.5, owner, x, z, 'explosion'); continue; }
      n.damage(dmg * f, owner, x, z, 'explosion');
      const dx = (nx - x) / (d || 1), dz = (nz - z) / (d || 1);
      n.vx = dx * 12 * f; n.vz = dz * 12 * f; n.vy = 6 * f + 2; n.knocked = 1.5;
    }
    if (!p.dead && pd < R) {
      const f = 1 - pd / R;
      if (p.vehicle) p.vehicle.damage(dmg * f * 2);
      else {
        p.damage(dmg * f * 0.6);
        const dx = (p.x - x) / (pd || 1), dz = (p.z - z) / (pd || 1);
        p.vx = dx * 10 * f; p.vz = dz * 10 * f; p.vy = 5 * f; p.knocked = 1;
      }
    }
    for (const v of this.vehicles) {
      if (v === srcVehicle) continue;
      const d = Math.hypot(v.x - x, v.z - z);
      if (d > R + 2) continue;
      const f = 1 - d / (R + 2);
      if (owner === 'player') v.lastAttacker = 'player';
      v.damage(dmg * f * 3, owner);
      const dx = (v.x - x) / (d || 1), dz = (v.z - z) / (d || 1);
      const k = (8000 * f) / v.spec.mass;
      v.vx += dx * k; v.vz += dz * k; v.vy += k * 0.6; v.y += 0.05; v.spin += rand(-1, 1) * f * 2;
      if (v.type === 'police' && owner === 'player') this.police.crime('copcar', v.x, v.z);
    }
    const h = this.police.heli;
    if (h && !h.dead && Math.hypot(h.x - x, h.y - y, h.z - z) < R * 1.5) h.damage(dmg * 2);
    if (owner === 'player') this.police.crime('explode', x, z);
    this.noise(x, z, 80, 'explosion');
  }

  playerDied(kind) {
    const p = this.player;
    if (p.dead) return;
    p.dead = true; p.deathT = 0;
    this.deathKind = kind;
    if (kind === 'busted' && p.vehicle) p.exitVehicle(true);
    this.missions.abort(kind === 'busted' ? 'You were arrested' : 'You died');
    if (kind === 'busted') this.hud.msg('ARRESTED', 'The cops took you in', 4, '#4d8dff');
    else this.hud.msg('FLATLINED', 'Patched up at Solano General', 4, '#ff3b3b');
    this.audio.failed();
    this.timeScale = 0.35;
    this.renderer.domElement.style.filter = kind === 'busted' ? 'saturate(0.3) brightness(0.9)' : 'grayscale(0.85) contrast(1.1)';
    setTimeout(() => this.respawn(), 4500);
  }
  respawn() {
    const p = this.player, L = this.world.locations;
    const busted = this.deathKind === 'busted';
    this.timeScale = 1;
    this.renderer.domElement.style.filter = '';
    const fee = Math.min(this.money, busted ? 500 : 300);
    this.money -= fee;
    p.dead = false; p.health = p.maxHealth; p.knocked = 0;
    if (busted) { p.armor = 0; }
    p.m.body.rotation.x = 0; p.m.body.position.y = 0;
    this.police.clear();
    if (this.police.heli) { this.police.heli.remove(); this.police.heli = null; }
    this.placePlayerAt(busted ? L.police : L.hospital, 0);
    this.hud.help(`${busted ? 'Bail' : 'Hospital bill'}: ${formatMoney(fee)}`, 4);
  }
  finale() {
    const $ = (id) => document.getElementById(id);
    setTimeout(() => {
      $('credits').style.display = 'flex';
      setTimeout(() => ($('credits').style.display = 'none'), 11000);
    }, 3500);
  }
  onEnterVehicle(v) {
    if (v.isAircraft) {
      if (this.input.isTouch) this.hud.help(v.spec.kind === 'heli'
        ? '<b>UP / DOWN</b> climb and descend, stick to tilt and turn. <b>BAIL</b> jumps out.' + (v.spec.guns ? ' <b>GUNS</b> fires, <b>MSL</b> launches a homing missile.' : '')
        : '<b>THR+</b> to speed down the runway, pull the stick <b>down</b> to climb, left/right to roll. <b>BAIL</b> = parachute.' + (v.spec.guns ? ' <b>GUNS</b> fires, <b>MSL</b> launches a homing missile at the boxed target.' : ''), 9);
      else this.hud.help(v.spec.kind === 'heli'
        ? '<b>Shift</b> climb, <b>Space</b> descend, <b>W/S</b> tilt forward/back, <b>A/D</b> turn. <b>F</b> to jump out.' + (v.spec.guns ? ' <b>LMB</b> guns, <b>RMB</b> homing missile.' : '')
        : '<b>Shift</b> throttle up, <b>Space</b> throttle down / brake, <b>A/D</b> roll (steer on the ground), <b>S</b> pull up, <b>W</b> nose down. Take off from the runway. <b>F</b> bails out with a parachute.' + (v.spec.guns ? ' <b>LMB</b> guns, <b>RMB</b> homing missile at the boxed target.' : ''), 9);
      if (v.airportSlot && !v.stolen) {
        v.stolen = true;
        this.hud.subtitle('Unauthorized aircraft movement on the apron. Security is on the way!', 3.5, 'Tower');
        this.police.setLevel(Math.max(1, this.police.level));
      }
      return;
    }
    if (v.type === 'taxi' && !this.missions.active) this.hud.help('Press <b>T</b> (or JOB) to start taxi fares.', 4);
    else if (v.type === 'police' && !this.missions.active) this.hud.help('Press <b>T</b> (or JOB) for vigilante missions, <b>G</b> to toggle the siren.', 4);
    const st = this.audio.currentStation();
    if (st) this.hud.radio(st);
  }

  // ---------------------------------------------------------------- map helpers
  gpsTarget() {
    const t = this.missions.target();
    if (t) return t;
    if (this.hud.waypoint) return { ...this.hud.waypoint, color: '#c04dff' };
    return null;
  }
  blips(full = false) {
    const out = [];
    const L = this.world.locations;
    for (const key of ['ines', 'dex']) if (this.missions.giverMarkers[key]) out.push({ x: L[key].x, z: L[key].z, color: '#ffb000', icon: key === 'ines' ? 'I' : 'D', size: 7, edge: true });
    out.push({ x: L.safehouse.x, z: L.safehouse.z, color: '#3ddc84', icon: 'H', size: 6 });
    if (L.airport) out.push({ x: L.airport.x, z: L.airport.z + 40, color: '#9fd3ff', icon: '✈', size: 7, edge: full });
    if (full || this.police.level === 0) {
      out.push({ x: L.gunshop.x, z: L.gunshop.z, color: '#e0e0e0', icon: 'G', size: 6 }, { x: L.gunshop2.x, z: L.gunshop2.z, color: '#e0e0e0', icon: 'G', size: 6 });
      out.push({ x: L.hospital.x, z: L.hospital.z, color: '#ff4d6d', icon: '+', size: 6 }, { x: L.police.x, z: L.police.z, color: '#4d8dff', icon: 'P', size: 6 });
    }
    out.push({ x: L.respray.x, z: L.respray.z, color: '#c77dff', icon: 'R', size: 6 }, { x: L.respray2.x, z: L.respray2.z, color: '#c77dff', icon: 'R', size: 6 });
    if (this.hud.waypoint) out.push({ x: this.hud.waypoint.x, z: this.hud.waypoint.z, color: '#c04dff', size: 9, edge: true, shape: 'square' });
    out.push(...this.missions.blips());
    // your co-op partner: a green circle
    const r = this.net && this.net.connected && this.net.remote;
    if (r) out.push({ x: r.vehicle ? r.vehicle.x : r.x, z: r.vehicle ? r.vehicle.z : r.z, color: '#3dff6e', size: 14, edge: true, shape: 'partner' });
    if (this.police.level > 0) {
      const ph = Math.floor(this.time * 4) % 2;
      for (const v of this.vehicles) if (v.isPolice && !v.dead) out.push({ x: v.x, z: v.z, color: ph ? '#ff3030' : '#3060ff', size: 7, shape: 'square' });
      for (const n of this.npcs.list) if ((n.kind === 'cop' || n.kind === 'swat') && !n.dead && !n.vehicle) out.push({ x: n.x, z: n.z, color: '#5fa0ff', size: 5 });
      if (this.police.heli && !this.police.heli.dead) out.push({ x: this.police.heli.x, z: this.police.heli.z, color: '#ff3030', size: 9, icon: '✚' });
    }
    return out;
  }

  // ---------------------------------------------------------------- traffic
  updateTraffic(dt) {
    const p = this.player;
    const focus = this.focusPoints();
    // spawn around one player at a time (alternating in co-op)
    this.spawnSide = (this.spawnSide || 0) + 1;
    const fi = this.spawnSide % focus.length;
    const { x: px, z: pz } = focus[fi];
    const camDir = fi === 0 ? this.rig.dir : { x: 0, z: 0 };
    const rem = this.net.connected && this.net.remote;
    // despawn
    for (let i = this.vehicles.length - 1; i >= 0; i--) {
      const v = this.vehicles[i];
      let d = Infinity;
      for (const f of focus) d = Math.min(d, Math.hypot(v.x - f.x, v.z - f.z));
      const keep = v.persistent || v === p.vehicle || (rem && v === rem.vehicle) || (v.isPolice && this.police.level > 0 && d < 400);
      const tooFar = d > 230 || (v.parkedSpot && v.driver == null && d > 160) || (v.dead && d > 100) || (v.sinking > 6);
      if (!keep && tooFar) {
        if (v.driver && v.driver.npc) v.driver.remove();
        v.remove();
        this.vehicles.splice(i, 1);
        if (v.parkedSpot) v.parkedSpot.v = null;
      }
    }
    // spawn moving traffic
    this.trafficT -= dt;
    let moving = 0;
    for (const v of this.vehicles) if (v.ai && v.ai.kind === 'traffic') moving++;
    if (this.trafficT <= 0 && moving < this.maxTraffic * (focus.length > 1 ? 1.5 : 1)) {
      this.trafficT = 0.25;
      const i = Math.floor(rand(0, N + 1)), j = Math.floor(rand(0, N + 1));
      const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]].filter(([di, dj]) => i + di >= 0 && i + di <= N && j + dj >= 0 && j + dj <= N);
      const [di, dj] = pick(dirs);
      const segLen = Math.abs(roadCoord(i + di) - roadCoord(i)) + Math.abs(roadCoord(j + dj) - roadCoord(j));
      const t = rand(14, segLen - 24);
      const x = roadCoord(i) + di * t, z = roadCoord(j) + dj * t;
      const d = Math.hypot(x - px, z - pz);
      const inView = ((x - px) * camDir.x + (z - pz) * camDir.z) / (d || 1) > 0.5;
      if (d > 70 && d < 200 && !(inView && d < 130)) {
        const clear = this.vehicles.every((o) => Math.abs(o.x - x) + Math.abs(o.z - z) > 14);
        if (clear) {
          const type = weighted(TRAFFIC_TYPES);
          const v = new Vehicle(this, type, x, z, 0);
          TrafficAI.spawnOnRoad(this, v, i, j, di, dj, t);
          const drv = this.npcs.spawn(type === 'police' ? 'cop' : 'civ', v.x, v.z);
          this.npcs.putInVehicle(drv, v);
          if (type === 'police') v.isPatrol = true;
          this.vehicles.push(v);
        }
      }
    }
    // put destroyed aircraft back once the player is far from the airport
    if (focus.every((f) => Math.hypot(f.x, f.z - 700) > 500)) {
      for (const slot of this.world.planeSlots || []) if (slot.v && (slot.v.dead || slot.v.removed) && slot.v !== p.vehicle) {
        if (!slot.v.removed) { slot.v.remove(); this.vehicles.splice(this.vehicles.indexOf(slot.v), 1); }
        slot.v = null;
      }
      this.spawnAircraft();
    }
    // parked cars near the player
    for (const s of this.world.parkedSpots) {
      if (s.v) continue;
      let d = Infinity;
      for (const f of focus) d = Math.min(d, Math.hypot(s.x - f.x, s.z - f.z));
      if (d < 130 && d > 50) {
        const v = new Vehicle(this, weighted(s.types || [['sedan', 30], ['compact', 25], ['suv', 15], ['muscle', 10], ['sports', 8], ['van', 6]]), s.x, s.z, s.h + rand(-0.03, 0.03));
        v.parkedSpot = s; s.v = v;
        this.vehicles.push(v);
      }
    }
  }

  // ---------------------------------------------------------------- shops
  updateShops(dt) {
    const p = this.player, g = this;
    for (const s of this.shopMarkers) {
      const px = p.vehicle ? p.vehicle.x : p.x, pz = p.vehicle ? p.vehicle.z : p.z;
      const inside = this.markers.inside(s.mk, px, pz);
      if (!inside) { if (s.used) s.used = false; if (s.open) { s.open = false; this.hud.hideShop(); } continue; }
      if (s.used || p.dead) continue;
      if (s.kind === 'gun' && !p.vehicle) {
        s.used = true; s.open = true;
        this.openGunShop(s);
      } else if (s.kind === 'respray' && p.vehicle && p.vehicle.speed < 4) {
        s.used = true;
        const cost = 250;
        if (this.money < cost) { this.hud.help(`A respray costs ${formatMoney(cost)}. Come back with some cash.`, 3); continue; }
        if (this.police.seen && this.police.level > 0) { this.hud.help("Not while they're watching you!", 2); s.used = false; continue; }
        this.addMoney(-cost);
        const v = p.vehicle;
        v.health = v.maxHealth; v.burnTimer = -1;
        const col = pick(['#c0392b', '#2980b9', '#ecf0f1', '#16a085', '#f39c12', '#8e44ad', '#111', '#e84393', '#27ae60']);
        for (const m of v.parts.paintMeshes) {
          if (Array.isArray(m.material)) { m.material = m.material.slice(); m.material[0] = m.material[0].clone(); m.material[0].color.set(col); }
          else { m.material = m.material.clone(); m.material.color.set(col); }
        }
        this.police.clear();
        this.audio.cash();
        this.hud.msg('FRESH COAT', `New paint, no heat. ${formatMoney(cost)}`, 3, '#c77dff');
      } else if (s.kind === 'save' && !p.vehicle) {
        s.used = true;
        p.health = p.maxHealth;
        if (this.packagesTaken.size === this.world.packages.length) p.armor = 100;
        this.save();
        this.hud.msg('GAME SAVED', 'Rested at your safehouse', 2.5, '#3ddc84');
        this.audio.pickup();
      }
    }
  }
  openGunShop(s) {
    const p = this.player;
    const ids = ['pistol', 'smg', 'shotgun', 'rifle', 'grenade', 'rpg'];
    const items = () => [
      ...ids.map((id) => {
        const w = WEAPONS[id];
        const owned = p.owned.has(id);
        return { id, name: w.name, desc: owned ? `ammo +${w.ammoPack}` : `with ${w.ammoPack} rounds`, price: owned ? w.ammoPrice : w.price };
      }),
      { id: 'armor', name: 'Body Armor', desc: p.armor >= 100 ? 'full' : 'absorbs damage', price: 500, disabled: p.armor >= 100 },
    ];
    let list = items();
    const buy = (i) => {
      const it = list[i];
      if (!it || it.disabled) return;
      if (this.money < it.price) { this.audio.click(); this.hud.help("You can't afford that.", 2); return; }
      this.addMoney(-it.price);
      if (it.id === 'armor') p.armor = 100;
      else { p.giveWeapon(it.id, WEAPONS[it.id].ammoPack); p.weapon = it.id; }
      this.audio.cash();
      this.hud.moneyShown = this.money;
      list.splice(0, list.length, ...items());
    };
    this.shopBuy = buy;
    this.hud.showShop('IRON &amp; LEAD', list, buy, () => { s.open = false; this.hud.hideShop(); });
  }

  // ---------------------------------------------------------------- stunts
  updateStunts(dt) {
    const v = this.player.vehicle;
    if (!v || v.isAircraft) { this.stunt = null; return; }
    const w = this.world;
    if (v.grounded) {
      if (this.stunt && this.stunt.air > 1.0) {
        const dist = Math.hypot(v.x - this.stunt.x, v.z - this.stunt.z);
        const idx = this.stunt.ramp;
        const unique = idx != null && !this.stuntsDone.has(idx);
        let bonus = Math.round(dist * 4 + this.stunt.air * 60);
        if (unique) { bonus += 500; this.stuntsDone.add(idx); this.stats.stunts = this.stuntsDone.size; this.save(); }
        this.addMoney(bonus);
        this.hud.msg(unique ? 'UNIQUE STUNT BONUS' : 'STUNT BONUS', `${Math.round(dist)}m, ${this.stunt.air.toFixed(1)}s air  +${formatMoney(bonus)}`, 2.5, '#3dff8a');
        this.audio.cash();
      }
      this.stunt = null;
      // on a ramp?
      for (let i = 0; i < w.ramps.length; i++) {
        const r = w.ramps[i];
        const rx = v.x - r.x, rz = v.z - r.z;
        const u = rx * r.dx + rz * r.dz, vv = -rx * r.dz + rz * r.dx;
        if (u >= 0 && u <= r.len + 0.5 && Math.abs(vv) <= r.w / 2 + 0.5) this.lastRamp = { i, t: this.time };
      }
    } else {
      if (!this.stunt) this.stunt = { x: v.x, z: v.z, air: 0, ramp: this.lastRamp && this.time - this.lastRamp.t < 1 ? this.lastRamp.i : null };
      this.stunt.air = v.airTime;
    }
  }

  // ---------------------------------------------------------------- loop
  onResize() {
    this.camera.aspect = innerWidth / innerHeight;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(innerWidth, innerHeight);
    this.pipeline.resize(innerWidth, innerHeight);
  }
  frame() {
    const now = performance.now();
    const dt = Math.min(0.05, (now - this.last) / 1000) * this.timeScale;
    this.last = now;
    if (this.started) this.handleGlobalKeys();
    if (this.started && (!this.paused || this.net.connected)) {
      if (this.paused) { const i = this.input; i.keys.clear(); i.virtual.clear(); i.mouse = [false, false, false]; i.joy.active = false; i.pressed.clear(); }
      this.update(dt);
    } else if (this.net.connected) this.net.update(dt);
    else if (!this.started) this.titleUpdate(dt);
    this.pipeline.render();
    this.input.endFrame();
  }
  // Debug/testing helper: advance the simulation without rendering.
  simulate(seconds, step = 1 / 30) {
    for (let t = 0; t < seconds; t += step) { this.update(step); this.input.endFrame(); }
  }
  titleUpdate(dt) {
    // slow orbit around downtown for the title screen
    this.titleT = (this.titleT || 0) + dt * 0.04;
    const r = 260;
    this.camera.position.set(Math.cos(this.titleT) * r, 120, Math.sin(this.titleT) * r);
    this.camera.lookAt(0, 30, 0);
    this.updateDayNight(0);
    this.world.setNight(this.nightFactor);
  }
  handleGlobalKeys() {
    const inp = this.input;
    if (inp.hit('Escape') || inp.hit('KeyP')) {
      if (this.hud.mapOpen) this.hud.toggleMap(false);
      else if (this.hud.shopOpen) { this.hud.hideShop(); for (const s of this.shopMarkers) s.open = false; }
      else this.setPaused(!this.paused);
    }
    if (inp.hit('KeyM') && !this.paused) {
      this.hud.toggleMap();
      if (this.hud.mapOpen && document.pointerLockElement) document.exitPointerLock();
      if (!this.hud.mapOpen && !inp.isTouch) inp.lock();
    }
    if (this.hud.shopOpen) for (let k = 1; k <= 7; k++) if (inp.hit('Digit' + k)) { this.shopBuy(k - 1); this.hud.shopRender(); }
    this.checkCheats(inp);
  }
  checkCheats(inp) {
    for (const code of inp.pressed) {
      if (!code.startsWith('Key')) continue;
      this.cheatBuf = ((this.cheatBuf || '') + code.slice(3)).slice(-12);
      const p = this.player;
      const hit = (word) => this.cheatBuf.endsWith(word);
      let msg = null;
      if (hit('GUNSMITH')) { for (const id of ['pistol', 'smg', 'shotgun', 'rifle', 'rpg', 'grenade']) p.giveWeapon(id, WEAPONS[id].ammoPack * 3); msg = 'All weapons'; }
      else if (hit('PATCHUP')) { p.health = p.maxHealth; p.armor = 100; msg = 'Health and armor'; }
      else if (hit('COOLDOWN')) { this.police.clear(); msg = 'Wanted level cleared'; }
      else if (hit('MOREHEAT')) { this.police.setLevel(this.police.level + 1); msg = 'More heat'; }
      else if (hit('BIGBUCKS')) { this.addMoney(25000); msg = '+$25,000'; }
      else if (hit('NITRO') && !p.vehicle) {
        const v = new Vehicle(this, 'sports', p.x + Math.sin(p.h) * 5, p.z + Math.cos(p.h) * 5, p.h);
        this.vehicles.push(v); msg = 'Furia GT delivered';
      }
      if (msg) { this.cheatBuf = ''; this.cheated = true; this.hud.popup('CHEAT: ' + msg); this.audio.pickup(); }
    }
  }
  update(dt) {
    this.time += dt;
    const inp = this.input;
    if (this.hud.mapOpen) { inp.dx = inp.dy = 0; inp.wheel = 0; } // the wheel zooms the map instead
    if (inp.hit('Equal') || inp.hit('NumpadAdd')) this.hud.cycleMinimapZoom(1);
    if (inp.hit('Minus') || inp.hit('NumpadSubtract')) this.hud.cycleMinimapZoom(-1);
    const p = this.player;
    // suppress weapon switching keys while shop is open
    if (this.hud.shopOpen) for (let k = 1; k <= 7; k++) inp.pressed.delete('Digit' + k);
    p.update(dt, inp);
    if (this.touchEl) setTouchMode(this.touchEl, !p.vehicle ? 'foot' : p.vehicle.isAircraft ? (p.vehicle.spec.kind === 'heli' ? 'heli' : 'air') : 'car');
    const guest = this.net.isGuest;
    if (!guest) this.missions.update(dt);
    for (const v of this.vehicles) if (v.ai && v.driver !== 'player' && !v.remoteDriven) v.ai.update(dt);
    const focus = this.focusPoints();
    const active = [];
    for (const v of this.vehicles) {
      if (v.removed) continue;
      if (v.netPuppet || v.remoteDriven) { active.push(v); continue; } // moved by the network
      let d = Infinity;
      for (const f of focus) d = Math.min(d, Math.abs(v.x - f.x) + Math.abs(v.z - f.z));
      if (d > 320 && !v.persistent) continue;
      v.update(dt);
      if (v.speed > 0.05 || v.driver || !v.grounded) v.collideStatic();
      active.push(v);
    }
    collideVehicles(active, this);
    if (!guest) { this.npcs.update(dt); this.police.update(dt); }
    this.projectiles.update(dt);
    this.pickups.update(dt);
    this.markers.update(dt);
    this.lights.update(dt);
    this.world.update(dt);
    // burning barrels in Southside
    this.fireT = (this.fireT || 0) - dt;
    if (this.fireT <= 0 && this.world.fires) {
      this.fireT = 0.09;
      const p = this.player;
      for (const f of this.world.fires) if (Math.abs(f.x - p.x) < 70 && Math.abs(f.z - p.z) < 70) this.effects.fire(f.x + rand(-0.2, 0.2), f.y, f.z + rand(-0.2, 0.2));
    }
    this.effects.update(dt);
    if (!guest) this.updateTraffic(dt);
    this.net.update(dt);
    this.updateShops(dt);
    this.updateStunts(dt);
    this.rig.update(dt, inp);
    this.updateDayNight(dt);
    this.weather.update(dt);
    this.hud.update(dt);
    this.audio.update(dt);
    // cheat-ish dev helper: hold ` to see FPS
    if (inp.hit('Backquote')) this.showFps = !this.showFps;
    if (this.showFps) {
      this.fpsAcc = (this.fpsAcc || 0) * 0.95 + (1 / Math.max(dt, 0.001)) * 0.05;
      document.getElementById('fps').textContent = `${this.fpsAcc.toFixed(0)} fps | ${this.renderer.info.render.calls} calls | ${this.vehicles.length} cars | ${this.npcs.length} peds`;
    } else document.getElementById('fps').textContent = '';
  }
}

export { SPECS, lerp, CURB, HALF, CELL };
