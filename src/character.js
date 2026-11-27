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
  return { skin: pick(SKIN), hair: pick(HAIR), shirt: pick(SHIRT), pants: pick(PANTS), shoes: pick(['#222', '#eee', '#5a3a28']) };
}

export function createHuman(look = randomLook()) {
  const root = new THREE.Group();
  const body = new THREE.Group(); // tilts when dead
  root.add(body);
  const add = (geo, color, parent, x, y, z) => {
    const m = new THREE.Mesh(geo, mat(color));
    m.position.set(x, y, z);
    m.castShadow = true;
    parent.add(m);
    return m;
  };
  const torso = add(G.torso, look.shirt, body, 0, 0.8, 0);
  if (look.vest) add(G.vest, look.vest, torso, 0, 0.05, 0);
  const headPivot = new THREE.Group(); headPivot.position.set(0, 1.42, 0); body.add(headPivot);
  add(G.head, look.skin, headPivot, 0, 0, 0);
  if (look.cap) add(G.cap, look.cap, headPivot, 0, 0, 0);
  else add(G.hair, look.hair, headPivot, 0, 0, 0);
  const mkLimb = (geo, color, x, y) => {
    const pivot = new THREE.Group(); pivot.position.set(x, y, 0); body.add(pivot);
    add(geo, color, pivot, 0, 0, 0);
    return pivot;
  };
  const armL = mkLimb(G.arm, look.sleeves || look.skin, 0.32, 1.38);
  const armR = mkLimb(G.arm, look.sleeves || look.skin, -0.32, 1.38);
  const legL = mkLimb(G.leg, look.pants, 0.12, 0.8);
  const legR = mkLimb(G.leg, look.pants, -0.12, 0.8);
  add(G.shoe, look.shoes || '#222', legL, 0, 0, 0);
  add(G.shoe, look.shoes || '#222', legR, 0, 0, 0);
  const gun = add(G.gun, '#222', armR, 0, 0, 0);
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
