import * as THREE from 'three';
import { pick } from './utils.js';

const G = {
  torso: new THREE.BoxGeometry(0.5, 0.62, 0.28).translate(0, 0.31, 0),
  head: new THREE.BoxGeometry(0.26, 0.28, 0.26).translate(0, 0.14, 0),
  hair: new THREE.BoxGeometry(0.28, 0.09, 0.28).translate(0, 0.3, -0.01),
  arm: new THREE.BoxGeometry(0.13, 0.6, 0.13).translate(0, -0.28, 0),
  leg: new THREE.BoxGeometry(0.17, 0.8, 0.18).translate(0, -0.4, 0),
  shoe: new THREE.BoxGeometry(0.18, 0.1, 0.26).translate(0, -0.78, 0.04),
  gun: new THREE.BoxGeometry(0.07, 0.16, 0.34).translate(0, -0.6, 0.12),
  cap: new THREE.BoxGeometry(0.3, 0.08, 0.36).translate(0, 0.3, 0.04),
  vest: new THREE.BoxGeometry(0.54, 0.4, 0.32).translate(0, 0.3, 0),
  hairLong: new THREE.BoxGeometry(0.29, 0.42, 0.1).translate(0, 0.08, -0.14),
  skirt: new THREE.BoxGeometry(0.46, 0.34, 0.3).translate(0, -0.12, 0),
};

const matCache = new Map();
export function mat(hex) {
  let m = matCache.get(hex);
  if (!m) { m = new THREE.MeshLambertMaterial({ color: hex }); matCache.set(hex, m); }
  return m;
}

const SKIN = ['#f1c9a5', '#e0ac82', '#c68a5e', '#8d5a3b', '#6b4229', '#f6d8bf'];
const HAIR = ['#1c1410', '#3b2a1e', '#6b4a2a', '#b08850', '#d9c08a', '#555', '#8a3a22'];
const SHIRT = ['#d94f4f', '#4f7fd9', '#f2f2f2', '#2d2d2d', '#5fb36b', '#f2c14f', '#9b59b6', '#e67e22', '#1abc9c', '#ff7eb3', '#7f8c8d'];
const PANTS = ['#2c3e50', '#34495e', '#1f1f1f', '#6b5b45', '#4a6fa5', '#8c7a5b', '#3d3d3d'];

export function randomLook() {
  const long = Math.random() < 0.4;
  return { skin: pick(SKIN), hair: pick(HAIR), shirt: pick(SHIRT), pants: pick(PANTS), shoes: pick(['#222', '#eee', '#5a3a28']), longHair: long, skirt: long && Math.random() < 0.4 ? pick(['#2c3e50', '#8e44ad', '#c0392b', '#f2f2f2', '#16a085']) : null };
}

const VC_MAT = new THREE.MeshLambertMaterial({ vertexColors: true });
const _c = new THREE.Color();
// clone a geometry, offset it and paint it a flat vertex colour
function part(geo, color, x = 0, y = 0, z = 0) {
  const g = geo.clone();
  g.translate(x, y, z);
  _c.set(color);
  const n = g.attributes.position.count;
  const cols = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) { cols[i * 3] = _c.r; cols[i * 3 + 1] = _c.g; cols[i * 3 + 2] = _c.b; }
  g.setAttribute('color', new THREE.BufferAttribute(cols, 3));
  return g;
}
function mergeParts(list) {
  let total = 0, idx = 0;
  for (const g of list) { total += g.attributes.position.count; idx += g.index.count; }
  const pos = new Float32Array(total * 3), nor = new Float32Array(total * 3), col = new Float32Array(total * 3);
  const index = new Uint16Array(idx);
  let vo = 0, io = 0;
  for (const g of list) {
    pos.set(g.attributes.position.array, vo * 3);
    nor.set(g.attributes.normal.array, vo * 3);
    col.set(g.attributes.color.array, vo * 3);
    const ia = g.index.array;
    for (let i = 0; i < ia.length; i++) index[io + i] = ia[i] + vo;
    vo += g.attributes.position.count; io += ia.length;
  }
  const out = new THREE.BufferGeometry();
  out.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  out.setAttribute('normal', new THREE.BufferAttribute(nor, 3));
  out.setAttribute('color', new THREE.BufferAttribute(col, 3));
  out.setIndex(new THREE.BufferAttribute(index, 1));
  out.computeBoundingSphere();
  return out;
}
function vcMesh(geo) { const m = new THREE.Mesh(geo, VC_MAT); m.castShadow = true; return m; }

export function createHuman(look = randomLook()) {
  const root = new THREE.Group();
  const body = new THREE.Group(); // tilts when dead
  root.add(body);
  // torso (+vest) as one mesh
  const torsoParts = [part(G.torso, look.shirt)];
  if (look.skirt) torsoParts.push(part(G.skirt, look.skirt));
  if (look.vest) torsoParts.push(part(G.vest, look.vest, 0, 0.05, 0));
  const torso = vcMesh(mergeParts(torsoParts));
  torso.position.set(0, 0.8, 0);
  body.add(torso);
  const headPivot = new THREE.Group(); headPivot.position.set(0, 1.42, 0); body.add(headPivot);
  const headParts = [part(G.head, look.skin), look.cap ? part(G.cap, look.cap) : part(G.hair, look.hair)];
  if (look.longHair && !look.cap) headParts.push(part(G.hairLong, look.hair));
  headPivot.add(vcMesh(mergeParts(headParts)));
  const mkLimb = (geos, x, y) => {
    const pivot = new THREE.Group(); pivot.position.set(x, y, 0); body.add(pivot);
    pivot.add(vcMesh(mergeParts(geos)));
    return pivot;
  };
  const sleeve = look.sleeves || look.skin;
  const armL = mkLimb([part(G.arm, sleeve)], 0.32, 1.38);
  const armR = mkLimb([part(G.arm, sleeve)], -0.32, 1.38);
  const legL = mkLimb([part(G.leg, look.pants), part(G.shoe, look.shoes || '#222')], 0.12, 0.8);
  const legR = mkLimb([part(G.leg, look.pants), part(G.shoe, look.shoes || '#222')], -0.12, 0.8);
  const gun = new THREE.Mesh(G.gun, mat('#222'));
  armR.add(gun);
  gun.visible = false;
  return { root, body, torso, headPivot, armL, armR, legL, legR, gun, phase: Math.random() * 6, look };
}

// speed in m/s; state flags
export function animateHuman(m, dt, speed, o = {}) {
  if (o.dead) {
    m.body.rotation.x = THREE.MathUtils.lerp(m.body.rotation.x, -Math.PI / 2, Math.min(1, dt * 8));
    m.body.position.y = THREE.MathUtils.lerp(m.body.position.y, 0.18, Math.min(1, dt * 8));
    m.legL.rotation.x = 0.1; m.legR.rotation.x = -0.15;
    m.armL.rotation.z = 0.9; m.armR.rotation.z = -0.9; m.armL.rotation.x = m.armR.rotation.x = 0;
    return;
  }
  m.body.rotation.x = 0;
  m.body.position.y = 0;
  m.armL.rotation.z = 0; m.armR.rotation.z = 0;
  if (o.seated) {
    m.legL.rotation.x = m.legR.rotation.x = -1.4;
    m.armL.rotation.x = m.armR.rotation.x = -1.1;
    return;
  }
  const amt = Math.min(1, speed / 6);
  m.phase += dt * (3 + speed * 1.6);
  const s = Math.sin(m.phase) * amt * 0.9;
  m.legL.rotation.x = s;
  m.legR.rotation.x = -s;
  m.armL.rotation.x = -s * 0.8;
  m.armR.rotation.x = s * 0.8;
  if (o.airborne) { m.legL.rotation.x = -0.5; m.legR.rotation.x = 0.3; m.armL.rotation.x = m.armR.rotation.x = -2.5; }
  if (o.swim) { m.legL.rotation.x = s * 0.5; m.legR.rotation.x = -s * 0.5; m.armL.rotation.x = -2.6 + s; m.armR.rotation.x = -2.6 - s; }
  if (o.punch > 0) {
    m.armR.rotation.x = -Math.PI / 2 * Math.sin(Math.min(1, o.punch) * Math.PI);
  }
  if (o.aim) {
    m.armR.rotation.x = -Math.PI / 2 + (o.aimPitch || 0);
    if (o.twoHanded) { m.armL.rotation.x = -Math.PI / 2 + (o.aimPitch || 0); m.armL.rotation.y = -0.5; }
    else m.armL.rotation.y = 0;
  } else m.armL.rotation.y = 0;
  if (o.handsUp) { m.armL.rotation.x = m.armR.rotation.x = -Math.PI; }
  m.gun.visible = !!o.gun;
  m.headPivot.rotation.x = o.headPitch || 0;
}
