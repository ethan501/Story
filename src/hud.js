import * as THREE from 'three';
import { formatMoney, formatTime, clamp } from './utils.js';
const _v3 = new THREE.Vector3();
import { WEAPONS } from './weapons.js';
import { roadCoord, N, nearestIdx } from './world.js';

const $ = (id) => document.getElementById(id);

export class HUD {
  constructor(game) {
    this.game = game;
    this.mm = $('minimap'); this.mmc = this.mm.getContext('2d');
    this.fm = $('fullmap'); this.fmc = this.fm.getContext('2d');
    this.msgT = 0; this.subT = 0; this.helpT = 0; this.popT = 0; this.radioT = 0; this.distT = 0;
    this.lastDistrict = '';
    this.mapOpen = false;
    this.moneyShown = 0;
    this.dmgFlash = 0;
    this.waypoint = null;
    this.mapT = 0;
    this.helpQueue = [];
    this.fmZoom = 1; this.fmCx = 0; this.fmCz = 0; // full-map view: zoom and centre (world metres)
    this.mmZoom = 1;
    // tap the minimap (phones) to cycle its zoom; + / - keys do the same on a keyboard
    $('mmwrap').addEventListener('pointerdown', (e) => { e.stopPropagation(); this.cycleMinimapZoom(); });
    this.setupMapControls();
    this.fm.addEventListener('contextmenu', (e) => { e.preventDefault(); this.waypoint = null; });
  }

  // ---------- messages ----------
  msg(text, sub = '', dur = 3, color = '#ffd34d') {
    const el = $('bigmsg');
    el.innerHTML = `<div class="big" style="color:${color}">${text}</div>${sub ? `<div class="bigsub">${sub}</div>` : ''}`;
    el.style.opacity = 1;
    this.msgT = dur;
  }
  subtitle(text, dur = 4, speaker = '') {
    const el = $('subtitle');
    el.innerHTML = speaker ? `<span class="spk">${speaker}:</span> ${text}` : text;
    el.style.opacity = 1;
    this.subT = dur;
  }
  help(text, dur = 5) {
    const el = $('help');
    el.innerHTML = text;
    el.style.opacity = 1;
    this.helpT = dur;
  }
  objective(text) {
    const el = $('objective');
    el.innerHTML = text || '';
    el.style.display = text ? 'block' : 'none';
  }
  timer(sec, label = '') {
    const el = $('timer');
    if (sec == null) { el.style.display = 'none'; return; }
    el.style.display = 'block';
    el.innerHTML = `${label ? `<small>${label}</small> ` : ''}${formatTime(sec)}`;
    el.classList.toggle('urgent', sec < 10);
  }
  counter(text) {
    const el = $('counter');
    if (!text) { el.style.display = 'none'; return; }
    el.style.display = 'block'; el.innerHTML = text;
  }
  popup(text) {
    const el = $('popup');
    el.innerHTML = text; el.style.opacity = 1; this.popT = 2.5;
  }
  vehicleName(n) { this.popup(n); }
  radio(st) {
    const el = $('radio');
    el.innerHTML = st ? `<b>${st.name}</b><br><small>${st.genre}</small>` : '<b>RADIO OFF</b>';
    el.style.opacity = 1; this.radioT = 2.5;
  }
  flashDamage() { this.dmgFlash = 0.5; }
  damageFrom(x, z) {
    const p = this.game.player, yaw = this.game.rig.yaw;
    const a = Math.atan2(x - p.x, z - p.z) - yaw;
    const el = $('dmgdir');
    el.style.transform = `translate(-50%,-50%) rotate(${-a}rad)`;
    el.style.opacity = 1;
    this.dmgDirT = 1;
  }
  weaponChanged() { this.wpnPulse = 0.3; }
  wantedUp() { this.game.audio.wanted(); this.starPulse = 1; }
  wantedCleared() { this.popup('Wanted level cleared'); }

  // ---------- frame update ----------
  update(dt) {
    const g = this.game, p = g.player;
    const fade = (key, el) => {
      if (this[key] > 0) { this[key] -= dt; if (this[key] <= 0) $(el).style.opacity = 0; }
    };
    fade('msgT', 'bigmsg'); fade('subT', 'subtitle'); fade('helpT', 'help'); fade('popT', 'popup'); fade('radioT', 'radio'); fade('distT', 'district');
    if (this.dmgDirT > 0) { this.dmgDirT -= dt; $('dmgdir').style.opacity = Math.max(0, this.dmgDirT); }
    // money ticks up
    this.moneyShown += (g.money - this.moneyShown) * Math.min(1, dt * 6);
    if (Math.abs(g.money - this.moneyShown) < 1) this.moneyShown = g.money;
    $('money').textContent = formatMoney(this.moneyShown);
    // clock
    const hrs = Math.floor(g.clock) % 24, mins = Math.floor((g.clock % 1) * 60);
    $('clock').textContent = `${hrs < 10 ? '0' : ''}${hrs}:${mins < 10 ? '0' : ''}${mins}`;
    // health/armor
    $('hpbar').style.width = clamp(p.health / p.maxHealth, 0, 1) * 100 + '%';
    $('hpbar').classList.toggle('low', p.health < 30);
    $('arbar').style.width = clamp(p.armor / 100, 0, 1) * 100 + '%';
    $('arwrap').style.display = p.armor > 0 ? 'block' : 'none';
    // weapon
    const w = WEAPONS[p.weapon];
    let ammoTxt = '';
    if (w.clip) ammoTxt = p.reloadT > 0 ? 'RELOADING' : `${p.clip[p.weapon] || 0} <small>/ ${p.ammo[p.weapon] || 0}</small>`;
    $('weapon').innerHTML = `<span class="wicon">${w.icon}</span><span class="wname">${w.name}</span><span class="ammo">${ammoTxt}</span>`;
    // stars
    const lvl = g.police.level;
    const flashing = lvl > 0 && !g.police.seen && Math.floor(g.police.flash * 3) % 2 === 0;
    let s = '';
    for (let i = 1; i <= 5; i++) s += `<span class="star ${i <= lvl ? (flashing ? 'on dim' : 'on') : ''}">★</span>`;
    $('stars').innerHTML = s;
    // crosshair
    const armed = p.vehicle && p.vehicle.isAircraft && p.vehicle.spec.guns && !p.vehicle.dead;
    const showX = armed || (!p.vehicle ? (!w.melee && !p.swimming) : p.aiming);
    const xh = $('crosshair');
    xh.style.display = showX && !p.dead ? 'block' : 'none';
    xh.classList.toggle('aim', p.aiming);
    xh.classList.toggle('air', !!armed);
    const lockEl = $('lock');
    if (armed) {
      // gunsight follows the aircraft's nose
      const v = p.vehicle, [fx, fy, fz] = v.forward();
      _v3.set(v.x + fx * 300, v.y + fy * 300, v.z + fz * 300).project(g.camera);
      xh.style.left = ((_v3.x + 1) / 2) * 100 + '%'; xh.style.top = ((1 - _v3.y) / 2) * 100 + '%';
      this.lockT = (this.lockT || 0) - dt;
      if (this.lockT <= 0) { this.lockT = 0.15; this.lockTarget = v.findLock(); }
      const t = this.lockTarget;
      if (t && !t.dead && !t.removed) {
        _v3.set(t.x, (t.y || 0) + 1.5, t.z).project(g.camera);
        lockEl.style.display = _v3.z < 1 ? 'block' : 'none';
        lockEl.style.left = ((_v3.x + 1) / 2) * 100 + '%'; lockEl.style.top = ((1 - _v3.y) / 2) * 100 + '%';
      } else lockEl.style.display = 'none';
    } else {
      xh.style.left = '50%'; xh.style.top = '50%';
      lockEl.style.display = 'none';
    }
    // speedo
    const sp = $('speedo');
    if (p.vehicle && p.vehicle.isAircraft) {
      const v = p.vehicle;
      sp.style.display = 'block';
      const thr = (v.spec.kind === 'heli' ? '' : `<div class="fl">THR ${Math.round(v.thr * 100)}%</div>`) + (v.spec.missiles ? `<div class="fl">MSL ${v.missileAmmo}</div>` : '');
      sp.innerHTML = `${Math.round(Math.hypot(v.vx, v.vy, v.vz) * 3.6)}<small> km/h</small><div class="fl">ALT ${Math.max(0, Math.round(v.altitude))} m</div>${thr}<div class="vhp"><div style="width:${clamp(v.health / v.maxHealth, 0, 1) * 100}%"></div></div>`;
    } else if (p.vehicle) {
      sp.style.display = 'block';
      sp.innerHTML = `${Math.round(Math.abs(p.vehicle.forwardSpeed) * 3.6)}<small> km/h</small><div class="vhp"><div style="width:${clamp(p.vehicle.health / p.vehicle.maxHealth, 0, 1) * 100}%"></div></div>`;
    } else sp.style.display = 'none';
    // damage vignette
    if (this.dmgFlash > 0) this.dmgFlash -= dt;
    const low = p.health < 25 && !p.dead ? 0.35 + Math.sin(g.time * 6) * 0.15 : 0;
    $('vignette').style.opacity = Math.max(this.dmgFlash * 1.5, low);
    // district name
    const d = g.world.districtAt(p.x, p.z);
    if (d !== this.lastDistrict) {
      this.lastDistrict = d;
      const el = $('district'); el.textContent = d; el.style.opacity = 1; this.distT = 3;
    }
    // stamina
    $('stamina').style.width = p.stamina * 100 + '%';
    $('stamwrap').style.opacity = p.stamina < 0.99 && !p.vehicle ? 1 : 0;
    this.mapT -= dt;
    if (this.mapT <= 0) { this.mapT = 1 / 30; this.drawMinimap(); }
    if (this.mapOpen) this.drawFullMap();
  }

  // GPS: L-shaped route along the road grid to (tx,tz)
  route(px, pz, tx, tz) {
    const ni = (x) => nearestIdx(x);
    const a = [ni(px), ni(pz)], b = [ni(tx), ni(tz)];
    const pts = [[px, pz], [roadCoord(a[0]), roadCoord(a[1])]];
    // choose order that starts along the road we're on
    const onVertical = Math.abs(px - roadCoord(a[0])) < Math.abs(pz - roadCoord(a[1]));
    if (onVertical) pts.push([roadCoord(a[0]), roadCoord(b[1])]);
    else pts.push([roadCoord(b[0]), roadCoord(a[1])]);
    pts.push([roadCoord(b[0]), roadCoord(b[1])], [tx, tz]);
    return pts;
  }

  drawMinimap() {
    const g = this.game, p = g.player, c = this.mmc, W = this.mm.width, H = this.mm.height;
    const cx = W / 2, cy = H / 2, R = W / 2 - 4;
    const px = p.vehicle ? p.vehicle.x : p.x, pz = p.vehicle ? p.vehicle.z : p.z;
    const speed = p.vehicle ? p.vehicle.speed : 0;
    const scale = (W / 220) * (p.vehicle ? clamp(0.85 - speed * 0.008, 0.45, 0.85) : 1.0) * this.mmZoom; // px per metre
    const rot = g.rig.yaw + Math.PI;
    const map = g.world.mapCanvas, ext = g.world.mapExt;
    const k = map.width / (ext * 2);
    c.save();
    c.clearRect(0, 0, W, H);
    c.beginPath(); c.arc(cx, cy, R, 0, Math.PI * 2); c.clip();
    c.fillStyle = '#1b4e66'; c.fillRect(0, 0, W, H);
    c.translate(cx, cy); c.rotate(rot);
    const s = scale / k;
    c.drawImage(map, -(px + ext) * k * s, -(pz + ext) * k * s, map.width * s, map.height * s);
    // GPS route
    const tgt = g.gpsTarget();
    if (tgt) {
      const pts = this.route(px, pz, tgt.x, tgt.z);
      c.strokeStyle = tgt.color || '#c04dff'; c.lineWidth = 4; c.lineJoin = 'round';
      c.beginPath();
      pts.forEach(([x, z], i) => { const X = (x - px) * scale, Z = (z - pz) * scale; i ? c.lineTo(X, Z) : c.moveTo(X, Z); });
      c.stroke();
    }
    c.restore();
    // blips
    const cos = Math.cos(rot), sin = Math.sin(rot);
    for (const b of g.blips()) {
      let x = (b.x - px) * scale, z = (b.z - pz) * scale;
      let X = x * cos - z * sin, Y = x * sin + z * cos;
      const d = Math.hypot(X, Y);
      let edge = false;
      if (d > R - 8) { if (!b.edge) continue; X *= (R - 8) / d; Y *= (R - 8) / d; edge = true; }
      this.drawBlip(c, cx + X, cy + Y, b, edge);
    }
    // player arrow
    c.save();
    c.translate(cx, cy);
    const ph = p.vehicle ? p.vehicle.h : p.h;
    c.rotate(rot - ph + Math.PI);
    c.fillStyle = '#fff'; c.strokeStyle = '#000'; c.lineWidth = 1.5;
    c.beginPath(); c.moveTo(0, -9); c.lineTo(6, 7); c.lineTo(0, 3); c.lineTo(-6, 7); c.closePath();
    c.fill(); c.stroke();
    c.restore();
    // north marker
    const nx = -Math.sin(rot) * 0 + 0, ny = -1;
    const NX = nx * cos - ny * sin, NY = nx * sin + ny * cos;
    c.fillStyle = '#fff'; c.font = 'bold 12px sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillText('N', cx + NX * (R - 10), cy + NY * (R - 10));
    // ring
    c.strokeStyle = g.police.level > 0 ? (Math.floor(g.time * 4) % 2 ? '#ff2b2b' : '#2b6bff') : 'rgba(0,0,0,0.6)';
    c.lineWidth = 4;
    c.beginPath(); c.arc(cx, cy, R, 0, Math.PI * 2); c.stroke();
  }

  drawBlip(c, x, y, b, edge) {
    c.save();
    c.translate(x, y);
    const sz = b.size || 6;
    if (edge && b.shape !== 'partner') {
      c.fillStyle = b.color; c.strokeStyle = '#000'; c.lineWidth = 1;
      c.beginPath(); c.arc(0, 0, sz * 0.8, 0, Math.PI * 2); c.fill(); c.stroke();
    } else if (b.icon) {
      c.fillStyle = '#111'; c.beginPath(); c.arc(0, 0, sz + 3, 0, Math.PI * 2); c.fill();
      c.fillStyle = b.color; c.font = `bold ${sz * 1.7}px sans-serif`; c.textAlign = 'center'; c.textBaseline = 'middle';
      c.fillText(b.icon, 0, 1);
    } else if (b.shape === 'partner') {
      // the other player: a green ring with a dot, pulsing
      const pulse = 1 + 0.15 * Math.sin(performance.now() / 180);
      c.lineWidth = Math.max(2, sz * 0.28);
      c.strokeStyle = '#0b2a12'; c.beginPath(); c.arc(0, 0, sz * pulse, 0, Math.PI * 2); c.stroke();
      c.lineWidth = Math.max(1.5, sz * 0.2);
      c.strokeStyle = '#3dff6e'; c.beginPath(); c.arc(0, 0, sz * pulse, 0, Math.PI * 2); c.stroke();
      c.fillStyle = '#3dff6e'; c.beginPath(); c.arc(0, 0, sz * 0.35, 0, Math.PI * 2); c.fill();
    } else if (b.shape === 'square') {
      c.fillStyle = b.color; c.strokeStyle = '#000'; c.fillRect(-sz / 2, -sz / 2, sz, sz); c.strokeRect(-sz / 2, -sz / 2, sz, sz);
    } else {
      c.fillStyle = b.color; c.strokeStyle = '#000'; c.lineWidth = 1;
      c.beginPath(); c.arc(0, 0, sz / 2, 0, Math.PI * 2); c.fill(); c.stroke();
    }
    c.restore();
  }

  // Full map: scroll wheel / pinch to zoom, drag to pan, tap to set a waypoint.
  setupMapControls() {
    const fm = this.fm, ptrs = new Map();
    let moved = 0, pinch = 0;
    const toCanvas = (e) => { const r = fm.getBoundingClientRect(); return { mx: ((e.clientX - r.left) / r.width) * fm.width, my: ((e.clientY - r.top) / r.height) * fm.height }; };
    const zoomAt = (f, e) => {
      const { mx, my } = toCanvas(e);
      const before = this.mapToWorld(mx, my);
      this.fmZoom = clamp(this.fmZoom * f, 1, 8);
      const after = this.mapToWorld(mx, my);
      this.fmCx += before.x - after.x; this.fmCz += before.z - after.z;
      this.clampMapView();
    };
    fm.addEventListener('wheel', (e) => { e.preventDefault(); zoomAt(Math.exp(-Math.sign(e.deltaY) * Math.min(Math.abs(e.deltaY), 120) * 0.002), e); }, { passive: false });
    fm.addEventListener('pointerdown', (e) => { fm.setPointerCapture(e.pointerId); ptrs.set(e.pointerId, { x: e.clientX, y: e.clientY }); moved = 0; if (ptrs.size === 2) { const [a, b] = [...ptrs.values()]; pinch = Math.hypot(a.x - b.x, a.y - b.y); } });
    fm.addEventListener('pointermove', (e) => {
      const prev = ptrs.get(e.pointerId);
      if (!prev) return;
      const cur = { x: e.clientX, y: e.clientY };
      if (ptrs.size === 1) {
        const r = fm.getBoundingClientRect(), ext = this.game.world.mapExt;
        const mpp = (ext * 2) / this.fmZoom / r.width; // metres per CSS pixel
        this.fmCx -= (cur.x - prev.x) * mpp; this.fmCz -= (cur.y - prev.y) * mpp;
        this.clampMapView();
      } else if (ptrs.size === 2) {
        ptrs.set(e.pointerId, cur);
        const [a, b] = [...ptrs.values()];
        const d = Math.hypot(a.x - b.x, a.y - b.y);
        if (pinch > 0) zoomAt(d / pinch, { clientX: (a.x + b.x) / 2, clientY: (a.y + b.y) / 2 });
        pinch = d;
      }
      moved += Math.abs(cur.x - prev.x) + Math.abs(cur.y - prev.y);
      ptrs.set(e.pointerId, cur);
    });
    const up = (e) => {
      const wasTap = ptrs.size === 1 && moved < 8 && e.type === 'pointerup' && e.button !== 2;
      ptrs.delete(e.pointerId);
      if (ptrs.size < 2) pinch = 0;
      if (wasTap) this.onMapClick(e);
    };
    fm.addEventListener('pointerup', up);
    fm.addEventListener('pointercancel', up);
  }
  cycleMinimapZoom(dir = 0) {
    const steps = [0.6, 1, 1.6, 2.4];
    let i = steps.findIndex((z) => Math.abs(z - this.mmZoom) < 0.01);
    i = dir ? Math.max(0, Math.min(steps.length - 1, i + dir)) : (i + 1) % steps.length;
    this.mmZoom = steps[i];
    this.popup && this.popup(`Minimap zoom ${this.mmZoom}x`);
  }
  clampMapView() {
    const ext = this.game.world.mapExt, half = ext / this.fmZoom;
    this.fmCx = clamp(this.fmCx, -ext + half, ext - half);
    this.fmCz = clamp(this.fmCz, -ext + half, ext - half);
  }
  toggleMap(open) {
    this.mapOpen = open ?? !this.mapOpen;
    $('mapwrap').style.display = this.mapOpen ? 'flex' : 'none';
    if (this.mapOpen) {
      const s = Math.min(innerWidth, innerHeight) * 0.86;
      this.fm.width = this.fm.height = Math.floor(s * Math.min(devicePixelRatio, 2));
      this.fm.style.width = this.fm.style.height = s + 'px';
    }
  }
  mapToWorld(mx, my) {
    const ext = this.game.world.mapExt, span = (ext * 2) / this.fmZoom;
    return { x: this.fmCx + (mx / this.fm.width - 0.5) * span, z: this.fmCz + (my / this.fm.height - 0.5) * span };
  }
  worldToMap(x, z) {
    const ext = this.game.world.mapExt, k = (this.fm.width * this.fmZoom) / (ext * 2);
    return [(x - this.fmCx) * k + this.fm.width / 2, (z - this.fmCz) * k + this.fm.height / 2];
  }
  onMapClick(e) {
    const r = this.fm.getBoundingClientRect();
    const mx = ((e.clientX - r.left) / r.width) * this.fm.width, my = ((e.clientY - r.top) / r.height) * this.fm.height;
    const w = this.mapToWorld(mx, my);
    this.waypoint = this.waypoint && Math.hypot(this.waypoint.x - w.x, this.waypoint.z - w.z) < 25 ? null : w;
  }
  drawFullMap() {
    const g = this.game, c = this.fmc, W = this.fm.width;
    const ext = g.world.mapExt;
    const map = g.world.mapCanvas, mk = map.width / (ext * 2);
    const span = (ext * 2) / this.fmZoom;
    c.fillStyle = '#1b4e66'; c.fillRect(0, 0, W, W);
    c.drawImage(map, (this.fmCx - span / 2 + ext) * mk, (this.fmCz - span / 2 + ext) * mk, span * mk, span * mk, 0, 0, W, W);
    c.fillStyle = 'rgba(0,0,0,0.15)'; c.fillRect(0, 0, W, W);
    const P = (x, z) => this.worldToMap(x, z);
    const p = g.player;
    const tgt = g.gpsTarget();
    if (tgt) {
      const pts = this.route(p.x, p.z, tgt.x, tgt.z);
      c.strokeStyle = tgt.color || '#c04dff'; c.lineWidth = 4;
      c.beginPath();
      pts.forEach(([x, z], i) => { const [X, Z] = P(x, z); i ? c.lineTo(X, Z) : c.moveTo(X, Z); });
      c.stroke();
    }
    for (const b of g.blips(true)) { const [X, Z] = P(b.x, b.z); this.drawBlip(c, X, Z, { ...b, size: (b.size || 6) * W / 700 * Math.min(2, Math.sqrt(this.fmZoom)) }, false); }
    // labels for districts
    c.fillStyle = 'rgba(255,255,255,0.75)'; c.font = `bold ${W / 50}px sans-serif`; c.textAlign = 'center';
    const lab = [['WEST PALMS', -320, 0], ['DOWNTOWN', 0, -40], ['MIDTOWN', 180, -300], ['CORAL BEACH', 450, -250], ['THE DOCKS', 470, 300], ['MIDTOWN', 0, 360]];
    for (const [t, x, z] of lab) { const [X, Z] = P(x, z); c.fillText(t, X, Z); }
    // zoom hint
    c.fillStyle = 'rgba(255,255,255,0.6)'; c.font = `${W / 60}px sans-serif`; c.textAlign = 'left';
    c.fillText(this.fmZoom > 1.05 ? `Zoom ${this.fmZoom.toFixed(1)}x` : 'Scroll or pinch to zoom, drag to move', W * 0.02, W * 0.97);
    c.save();
    const [PX, PZ] = P(p.vehicle ? p.vehicle.x : p.x, p.vehicle ? p.vehicle.z : p.z);
    c.translate(PX, PZ);
    c.rotate(Math.PI - (p.vehicle ? p.vehicle.h : p.h));
    c.fillStyle = '#fff'; c.strokeStyle = '#000'; c.lineWidth = 2;
    const a = W / 90;
    c.beginPath(); c.moveTo(0, -a); c.lineTo(a * 0.7, a); c.lineTo(0, a * 0.4); c.lineTo(-a * 0.7, a); c.closePath(); c.fill(); c.stroke();
    c.restore();
  }

  showShop(title, items, onBuy, onClose) {
    const el = $('shop');
    el.style.display = 'block';
    const render = () => {
      el.innerHTML = `<h2>${title}</h2><div class="shopmoney">${formatMoney(this.game.money)}</div>` +
        items.map((it, i) => `<div class="shopitem ${it.disabled ? 'dis' : ''}" data-i="${i}"><span class="k">${i + 1}</span><span class="n">${it.name}</span><span class="d">${it.desc || ''}</span><span class="p">${it.price ? formatMoney(it.price) : ''}</span></div>`).join('') +
        `<div class="shopclose">Walk away or press <b>Esc</b> / tap here to close</div>`;
      el.querySelectorAll('.shopitem').forEach((d) => d.addEventListener('click', () => { onBuy(+d.dataset.i); render(); }));
      el.querySelector('.shopclose').addEventListener('click', () => onClose());
    };
    render();
    this.shopRender = render;
    this.shopOpen = true;
  }
  hideShop() { $('shop').style.display = 'none'; this.shopOpen = false; }
}
