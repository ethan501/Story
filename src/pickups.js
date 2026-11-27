import * as THREE from 'three';
import { WEAPONS } from './weapons.js';
import { formatMoney, rand } from './utils.js';

const geoCash = new THREE.BoxGeometry(0.5, 0.25, 0.3);
const geoBox = new THREE.BoxGeometry(0.45, 0.45, 0.45);
const geoPkg = new THREE.BoxGeometry(0.6, 0.6, 0.6);
const geoCross = (() => {
  const a = new THREE.BoxGeometry(0.6, 0.2, 0.2), b = new THREE.BoxGeometry(0.2, 0.6, 0.2);
  return [a, b];
})();
const MAT = {
  cash: new THREE.MeshLambertMaterial({ color: '#3ecf5a', emissive: '#0d4a1a' }),
  ammo: new THREE.MeshLambertMaterial({ color: '#c9a227', emissive: '#3a2a00' }),
  health: new THREE.MeshLambertMaterial({ color: '#ff3b3b', emissive: '#550000' }),
  armor: new THREE.MeshLambertMaterial({ color: '#3b7bff', emissive: '#001a55' }),
  weapon: new THREE.MeshLambertMaterial({ color: '#dddddd', emissive: '#333' }),
  package: new THREE.MeshLambertMaterial({ color: '#b07a3a', emissive: '#4a2a00' }),
};

export class Pickups {
  constructor(game) {
    this.game = game;
    this.list = [];
    this.glowMat = new THREE.MeshBasicMaterial({ map: game.world.glowTex, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0.6 });
    this.glowGeo = new THREE.PlaneGeometry(1.6, 1.6).rotateX(-Math.PI / 2);
  }
  spawn(type, x, z, value, opts = {}) {
    const g = this.game;
    const grp = new THREE.Group();
    let mesh;
    if (type === 'health') {
      mesh = new THREE.Group();
      for (const geo of geoCross) mesh.add(new THREE.Mesh(geo, MAT.health));
    } else if (type === 'cash') mesh = new THREE.Mesh(geoCash, MAT.cash);
    else if (type === 'package') mesh = new THREE.Mesh(geoPkg, MAT.package);
    else mesh = new THREE.Mesh(geoBox, MAT[type] || MAT.weapon);
    mesh.position.y = 0.7;
    grp.add(mesh);
    const glow = new THREE.Mesh(this.glowGeo, this.glowMat);
    glow.position.y = 0.05;
    grp.add(glow);
    const y = g.world.groundHeight(x, z);
    grp.position.set(x, y, z);
    g.scene.add(grp);
    const p = { type, x, z, y, value, grp, mesh, t: rand(0, 6), life: opts.life ?? (type === 'cash' || type === 'ammo' ? 40 : Infinity), respawn: opts.respawn || 0, onTake: opts.onTake, blip: opts.blip };
    this.list.push(p);
    return p;
  }
  update(dt) {
    const g = this.game, pl = g.player;
    const px = pl.vehicle ? pl.vehicle.x : pl.x, pz = pl.vehicle ? pl.vehicle.z : pl.z, py = pl.vehicle ? pl.vehicle.y : pl.y;
    for (let i = this.list.length - 1; i >= 0; i--) {
      const p = this.list[i];
      if (p.hiddenT > 0) {
        p.hiddenT -= dt;
        if (p.hiddenT <= 0) p.grp.visible = true;
        continue;
      }
      p.t += dt;
      p.life -= dt;
      p.mesh.rotation.y = p.t * 2;
      p.mesh.position.y = 0.7 + Math.sin(p.t * 3) * 0.12;
      if (p.life <= 0) { g.scene.remove(p.grp); this.list.splice(i, 1); continue; }
      const r = pl.vehicle ? 2.8 : 1.4;
      if (!pl.dead && Math.abs(px - p.x) < r && Math.abs(pz - p.z) < r && Math.abs(py - p.y) < 2.5) {
        if (this.take(p)) {
          if (p.respawn) { p.hiddenT = p.respawn; p.grp.visible = false; }
          else { g.scene.remove(p.grp); this.list.splice(i, 1); }
        }
      }
    }
  }
  take(p) {
    const g = this.game, pl = g.player;
    switch (p.type) {
      case 'cash': g.addMoney(p.value); g.audio.cash(); g.effects.money(p.x, p.y + 0.8, p.z); return true;
      case 'health':
        if (pl.health >= pl.maxHealth) return false;
        pl.health = pl.maxHealth; g.audio.pickup(); g.hud.popup('Health restored'); return true;
      case 'armor':
        if (pl.armor >= 100) return false;
        pl.armor = 100; g.audio.pickup(); g.hud.popup('Body armor'); return true;
      case 'ammo': {
        const id = p.value;
        const w = WEAPONS[id];
        if (!pl.owned.has(id)) pl.giveWeapon(id, Math.ceil(w.ammoPack / 2));
        else pl.giveWeapon(id, Math.ceil(w.ammoPack / 3));
        g.audio.pickup(); g.hud.popup(`${w.name} ammo`); return true;
      }
      case 'weapon': {
        const w = WEAPONS[p.value];
        pl.giveWeapon(p.value, w.ammoPack);
        if (pl.weapon === 'fist') pl.weapon = p.value;
        g.audio.pickup(); g.hud.popup(`Picked up: ${w.name}`); return true;
      }
      case 'package':
        g.audio.passed();
        p.onTake && p.onTake();
        return true;
    }
    return false;
  }
}

// Glowing cylinder markers (missions, shops, checkpoints)
export class Markers {
  constructor(game) {
    this.game = game;
    this.list = [];
    this.geo = new THREE.CylinderGeometry(1, 1, 1, 24, 1, true).translate(0, 0.5, 0);
    this.ringGeo = new THREE.RingGeometry(0.85, 1, 32).rotateX(-Math.PI / 2);
  }
  add(x, z, color, opts = {}) {
    const g = this.game;
    const r = opts.radius || 1.4, h = opts.height || 2.2;
    const mat = new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.35, side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending });
    const m = new THREE.Mesh(this.geo, mat);
    m.scale.set(r, h, r);
    const ring = new THREE.Mesh(this.ringGeo, new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.8, depthWrite: false, side: THREE.DoubleSide }));
    ring.scale.set(r, 1, r);
    ring.position.y = 0.08;
    const grp = new THREE.Group();
    grp.add(m, ring);
    let label = null;
    if (opts.label) {
      const c = document.createElement('canvas'); c.width = 128; c.height = 128;
      const x2 = c.getContext('2d');
      x2.fillStyle = 'rgba(0,0,0,0.6)'; x2.beginPath(); x2.arc(64, 64, 56, 0, 6.3); x2.fill();
      x2.fillStyle = color; x2.font = 'bold 72px sans-serif'; x2.textAlign = 'center'; x2.textBaseline = 'middle';
      x2.fillText(opts.label, 64, 68);
      const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
      label = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, depthTest: true, transparent: true }));
      label.scale.set(1.4, 1.4, 1);
      label.position.y = h + 1;
      grp.add(label);
    }
    const y = opts.y ?? g.world.groundHeight(x, z);
    grp.position.set(x, y, z);
    g.scene.add(grp);
    const mk = { x, z, y, r, grp, mat, color, opts, active: true, t: 0, label };
    this.list.push(mk);
    return mk;
  }
  remove(mk) {
    if (!mk) return;
    this.game.scene.remove(mk.grp);
    mk.active = false;
    const i = this.list.indexOf(mk);
    if (i >= 0) this.list.splice(i, 1);
  }
  inside(mk, x, z, extra = 0) {
    return mk && mk.active && Math.hypot(mk.x - x, mk.z - z) < mk.r + extra;
  }
  update(dt) {
    for (const m of this.list) {
      m.t += dt;
      m.mat.opacity = 0.25 + Math.sin(m.t * 3) * 0.1;
      if (m.label) m.label.position.y = (m.opts.height || 2.2) + 1 + Math.sin(m.t * 2) * 0.15;
    }
  }
}

export { formatMoney };
