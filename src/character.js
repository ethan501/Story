import * as THREE from 'three';
import { pick } from './utils.js';
import { Models, makeCharacter, Rig } from './models.js';
import { makeGunModel } from './guns.js';

function mergeIdx(geos) {
  let off = 0; const pos = [], nor = [], idx = [];
  for (const g of geos) {
    const p = g.attributes.position, n = g.attributes.normal;
    for (let i = 0; i < p.count; i++) { pos.push(p.getX(i), p.getY(i), p.getZ(i)); nor.push(n.getX(i), n.getY(i), n.getZ(i)); }
    for (let i = 0; i < g.index.count; i++) idx.push(g.index.getX(i) + off);
    off += p.count;
  }
  const out = new THREE.BufferGeometry();
  out.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  out.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
  out.setIndex(idx);
  return out;
}
// Rounded body parts. Torso spans y 0..0.62 in its pivot; limbs hang down from their pivots.
function shaped(geo, fn) { const p = geo.attributes.position; for (let i = 0; i < p.count; i++) { const v = fn(p.getX(i), p.getY(i), p.getZ(i)); p.setXYZ(i, v[0], v[1], v[2]); } geo.computeVertexNormals(); return geo; }
const G = {
  // tapered torso: broad shoulders, narrower waist
  torso: shaped(new THREE.CapsuleGeometry(0.17, 0.34, 4, 12), (x, y, z) => { const t = (y + 0.34) / 0.68; const w = 1.05 + 0.4 * Math.min(1, t * 1.3); return [x * w, y * 0.92 + 0.31, z * 0.72]; }),
  neck: new THREE.CylinderGeometry(0.055, 0.06, 0.12, 8).translate(0, -0.02, 0),
  head: new THREE.SphereGeometry(0.125, 16, 12).scale(0.95, 1.12, 1.02).translate(0, 0.13, 0.01),
  nose: new THREE.BoxGeometry(0.03, 0.05, 0.04).translate(0, 0.12, 0.13),
  hair: mergeIdx([
    new THREE.SphereGeometry(0.134, 14, 6, 0, Math.PI * 2, 0, Math.PI * 0.4).scale(1, 1.05, 1.08).translate(0, 0.16, -0.012),
    new THREE.SphereGeometry(0.136, 12, 6, Math.PI, Math.PI, Math.PI * 0.3, Math.PI * 0.36).scale(1, 1.08, 1.08).translate(0, 0.14, -0.01),
  ]),
  hairLong: new THREE.CapsuleGeometry(0.11, 0.2, 3, 10).scale(1.15, 1, 0.55).translate(0, 0.04, -0.09),
  cap: new THREE.SphereGeometry(0.138, 14, 8, 0, Math.PI * 2, 0, Math.PI * 0.5).translate(0, 0.17, 0),
  visor: new THREE.BoxGeometry(0.2, 0.02, 0.12).translate(0, 0.18, 0.15),
  arm: new THREE.CapsuleGeometry(0.058, 0.42, 3, 8).translate(0, -0.27, 0),
  hand: new THREE.SphereGeometry(0.058, 8, 6).scale(0.9, 1.2, 0.75).translate(0, -0.55, 0.01),
  leg: shaped(new THREE.CapsuleGeometry(0.082, 0.6, 3, 10), (x, y, z) => { const t = (y + 0.38) / 0.76; return [x * (0.78 + 0.32 * t), y - 0.38, z * (0.85 + 0.2 * t)]; }),
  shoe: new THREE.CapsuleGeometry(0.06, 0.13, 3, 8).rotateX(Math.PI / 2).scale(1.15, 0.85, 1).translate(0, -0.77, 0.05),
  gun: new THREE.BoxGeometry(0.06, 0.13, 0.3).translate(0, -0.58, 0.12),
  vest: shaped(new THREE.CapsuleGeometry(0.18, 0.2, 4, 12), (x, y, z) => [x * 1.45, y + 0.33, z * 0.85]),
  skirt: new THREE.CylinderGeometry(0.2, 0.27, 0.36, 12).translate(0, -0.1, 0),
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

const VC_MAT = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.75 });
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

// Painted face texture on the head (eyes, brows, mouth), cached per skin tone + variant.
const faceCache = new Map();
function faceMaterial(skin, hair, variant) {
  const key = skin + hair + variant;
  if (faceCache.has(key)) return faceCache.get(key);
  const c = document.createElement('canvas'); c.width = 256; c.height = 128;
  const g = c.getContext('2d');
  g.fillStyle = skin; g.fillRect(0, 0, 256, 128);
  // face centre sits at u = 0.25 on the sphere (facing +z)
  const fx = 64, ey = 58;
  const eyeDX = 11 + (variant % 2), brow = hair;
  for (const sx of [-1, 1]) {
    g.fillStyle = '#f4f1ec'; g.beginPath(); g.ellipse(fx + sx * eyeDX, ey, 6.2, 4.2, 0, 0, Math.PI * 2); g.fill();
    g.fillStyle = ['#3b2a1a', '#2a4a6a', '#3a5a2a', '#1a1a1a'][variant % 4]; g.beginPath(); g.arc(fx + sx * eyeDX, ey + 0.4, 3.2, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#0a0a0a'; g.beginPath(); g.arc(fx + sx * eyeDX, ey + 0.4, 1.5, 0, Math.PI * 2); g.fill();
    g.strokeStyle = brow; g.lineWidth = 3.2; g.beginPath(); g.moveTo(fx + sx * (eyeDX - 6), ey - 8 + (variant % 3 === 0 ? 1 : 0)); g.lineTo(fx + sx * (eyeDX + 6), ey - 9.5); g.stroke();
  }
  g.strokeStyle = 'rgba(0,0,0,0.25)'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(fx, ey + 2); g.lineTo(fx - 2, ey + 12); g.lineTo(fx + 2, ey + 13); g.stroke();
  g.strokeStyle = '#7a3a32'; g.lineWidth = 2.4; g.beginPath();
  if (variant % 3 === 1) g.arc(fx, ey + 16, 6, 0.2, Math.PI - 0.2); else { g.moveTo(fx - 6, ey + 20); g.quadraticCurveTo(fx, ey + 22, fx + 6, ey + 20); }
  g.stroke();
  if (variant % 5 === 4) { g.fillStyle = hair; g.globalAlpha = 0.55; g.beginPath(); g.ellipse(fx, ey + 22, 14, 9, 0, 0, Math.PI); g.fill(); g.globalAlpha = 1; } // stubble / beard
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  const m = new THREE.MeshStandardMaterial({ map: t, roughness: 0.7 });
  faceCache.set(key, m);
  return m;
}
const headGeo = new THREE.SphereGeometry(0.125, 18, 14).scale(0.95, 1.12, 1.02);

const L2 = {
  thigh: shaped(new THREE.CapsuleGeometry(0.088, 0.3, 3, 10), (x, y, z) => [x * (0.9 + 0.2 * (y + 0.24) / 0.48), y - 0.22, z]),
  shin: shaped(new THREE.CapsuleGeometry(0.07, 0.3, 3, 10), (x, y, z) => [x, y - 0.21, z * (1 + 0.15 * (y + 0.22) / 0.44)]),
  shoe: new THREE.CapsuleGeometry(0.06, 0.13, 3, 8).rotateX(Math.PI / 2).scale(1.15, 0.85, 1).translate(0, -0.42, 0.05),
  upper: new THREE.CapsuleGeometry(0.06, 0.2, 3, 8).translate(0, -0.15, 0),
  fore: new THREE.CapsuleGeometry(0.052, 0.18, 3, 8).translate(0, -0.13, 0),
  hand: new THREE.SphereGeometry(0.056, 8, 6).scale(0.9, 1.2, 0.75).translate(0, -0.29, 0.01),
  belt: new THREE.CylinderGeometry(0.205, 0.205, 0.06, 14).scale(1.12, 1, 0.74).translate(0, 0.02, 0),
  collar: new THREE.TorusGeometry(0.075, 0.02, 6, 12).rotateX(Math.PI / 2).translate(0, 0.62, 0.01),
};

export function createHuman(look = randomLook()) {
  if (Models.ready && look.model !== false) {
    try { return createSkinned(look); } catch (e) { console.warn('skinned character failed', e); }
  }
  const root = new THREE.Group();
  const body = new THREE.Group(); // tilts when dead / leans when running
  root.add(body);
  const torsoParts = [part(G.torso, look.shirt), part(L2.belt, '#2a2420'), part(L2.collar, look.shirt)];
  if (look.skirt) torsoParts.push(part(G.skirt, look.skirt));
  if (look.vest) torsoParts.push(part(G.vest, look.vest, 0, 0.05, 0));
  const torso = vcMesh(mergeParts(torsoParts));
  torso.position.set(0, 0.86, 0);
  body.add(torso);
  const headPivot = new THREE.Group(); headPivot.position.set(0, 1.48, 0); body.add(headPivot);
  const variant = Math.floor(Math.random() * 20);
  const head = new THREE.Mesh(headGeo, faceMaterial(look.skin, look.hair, variant));
  head.position.y = 0.13; head.castShadow = true;
  headPivot.add(head);
  const hairParts = [part(G.neck, look.skin), part(G.nose, look.skin), look.cap ? part(G.cap, look.cap) : part(G.hair, look.hair)];
  if (look.cap) hairParts.push(part(G.visor, look.cap));
  if (look.longHair && !look.cap) hairParts.push(part(G.hairLong, look.hair));
  headPivot.add(vcMesh(mergeParts(hairParts)));
  const sleeve = look.sleeves || look.skin;
  const pants = look.skirt ? look.skin : look.pants;
  // two-segment limbs: hip -> knee, shoulder -> elbow
  const limb = (parent, x, y, upperGeos, lowerGeos, lowerY) => {
    const top = new THREE.Group(); top.position.set(x, y, 0); parent.add(top);
    top.add(vcMesh(mergeParts(upperGeos)));
    const joint = new THREE.Group(); joint.position.y = lowerY; top.add(joint);
    joint.add(vcMesh(mergeParts(lowerGeos)));
    return [top, joint];
  };
  const [legL, kneeL] = limb(body, 0.11, 0.88, [part(L2.thigh, look.skirt ? look.skin : look.pants)], [part(L2.shin, pants), part(L2.shoe, look.shoes || '#222')], -0.45);
  const [legR, kneeR] = limb(body, -0.11, 0.88, [part(L2.thigh, look.skirt ? look.skin : look.pants)], [part(L2.shin, pants), part(L2.shoe, look.shoes || '#222')], -0.45);
  const [armL, elbowL] = limb(body, 0.29, 1.42, [part(L2.upper, look.shirt)], [part(L2.fore, sleeve), part(L2.hand, look.skin)], -0.3);
  const [armR, elbowR] = limb(body, -0.29, 1.42, [part(L2.upper, look.shirt)], [part(L2.fore, sleeve), part(L2.hand, look.skin)], -0.3);
  const gun = new THREE.Mesh(G.gun, mat('#222'));
  gun.position.y = 0.3; // sits in the right hand
  elbowR.add(gun);
  gun.visible = false;
  const m = { root, body, torso, headPivot, armL, armR, legL, legR, kneeL, kneeR, elbowL, elbowR, gun, phase: Math.random() * 6, look };
  m.spec = { ...look, model: false };
  m.setWeapon = (id) => {
    if (m.weaponId === id) return;
    m.weaponId = id;
    if (m.gunModel) elbowR.remove(m.gunModel);
    m.gunModel = id ? makeGunModel(id) : null;
    if (m.gunModel) { m.gunModel.rotation.x = Math.PI / 2; m.gunModel.position.set(0, -0.31, 0.02); elbowR.add(m.gunModel); }
    gun.geometry = G.gun;
  };
  m.setProp = (id) => {
    if (m.prop) elbowR.remove(m.prop);
    m.prop = makeProp(id);
    if (m.prop) { m.prop.rotation.x = Math.PI / 2; m.prop.position.set(0, -0.31, 0.02); elbowR.add(m.prop); }
  };
  return m;
}

// A phone for witnesses (held in the right hand like a weapon, screen facing the head)
const phoneGeo = new THREE.BoxGeometry(0.075, 0.012, 0.15).translate(0, 0, 0.04);
const phoneMat = new THREE.MeshStandardMaterial({ color: '#111318', roughness: 0.3, metalness: 0.6 });
function makeProp(id) { return id === 'phone' ? new THREE.Mesh(phoneGeo, phoneMat) : null; }

// ---------------------------------------------------------------------------------------------
// Skinned characters (downloaded CC0 models). The procedural animation below drives invisible
// pivot objects with the same names, and the rig turns those joint angles into bone rotations.
const SKINS = ['#f3cfb0', '#e3b08a', '#c98f66', '#9a6545', '#6e452c', '#f8dcc4', '#b77b55'];
const HAIRS = ['#1c1410', '#2e2018', '#5a3a22', '#9a7040', '#d6b57a', '#4a4a4a', '#7a2f1a', '#111111'];
// which original materials are the shirt / trousers / jacket on each model
export const OUTFITS = {
  m_casual: { top: ['Purple'], bottom: ['LightBlue'], female: false },
  m_casual2: { top: ['LightBrown'], bottom: ['LightBlue'], female: false },
  m_suit: { top: ['Suit'], bottom: [], female: false },
  m_swat: { top: [], bottom: [], female: false },
  m_punk: { top: ['Black'], bottom: ['LightBlue'], female: false },
  m_beach: { top: ['LightBrown'], bottom: ['Red_Dark'], female: false },
  m_worker: { top: [], bottom: [], female: false },
  f_casual: { top: ['White'], bottom: ['Orange'], female: true },
  f_formal: { top: ['LimeGreen'], bottom: [], female: true },
  f_punk: { top: [], bottom: ['Black'], female: true },
  f_suit: { top: ['Black'], bottom: [], female: true },
  f_adventurer: { top: ['LightGreen'], bottom: ['Brown_02'], female: true },
};
const CIV_M = ['m_casual', 'm_casual', 'm_casual2', 'm_casual2', 'm_suit', 'm_beach', 'm_worker', 'm_punk'];
const CIV_F = ['f_casual', 'f_casual', 'f_formal', 'f_suit', 'f_adventurer', 'f_punk'];

function outfitFor(look) {
  if (look.outfit && Models.chars[look.outfit]) return look.outfit;
  let key = look.longHair || look.skirt ? pick(CIV_F) : pick(CIV_M);
  if (!Models.chars[key]) key = Object.keys(Models.chars)[0];
  return key;
}

function createSkinned(look) {
  const key = outfitFor(look);
  const o = OUTFITS[key] || { top: [], bottom: [] };
  const clothes = {};
  const top = look.top || (look.outfit ? null : look.shirt), bottom = look.bottom || (look.outfit ? null : look.pants);
  if (top) for (const n of o.top) clothes[n] = top;
  if (bottom) for (const n of o.bottom) clothes[n] = bottom;
  Object.assign(clothes, look.clothes || {});
  const skin = look.skin && SKINS.includes(look.skin) ? look.skin : look.skin || pick(SKINS);
  const hair = look.hair || pick(HAIRS);
  const ch = makeCharacter(key, { skin, hair, clothes });
  const root = new THREE.Group();
  const body = new THREE.Group();
  root.add(body);
  body.add(ch.root);
  const rig = new Rig(root);
  const P = () => new THREE.Object3D();
  const m = {
    root, body, rig, skinned: true, key,
    torso: P(), headPivot: P(), armL: P(), armR: P(), legL: P(), legR: P(), kneeL: P(), kneeR: P(), elbowL: P(), elbowR: P(),
    gun: { visible: false }, phase: Math.random() * 6, look,
  };
  // everything needed to rebuild this exact person on another device
  m.spec = { outfit: key, top: top || undefined, bottom: bottom || undefined, clothes: look.clothes, skin, hair, shirt: look.shirt, pants: look.pants, longHair: look.longHair };
  m.setWeapon = (id) => {
    if (m.weaponId === id) return;
    m.weaponId = id;
    if (m.gunModel && m.gunModel.parent) m.gunModel.parent.remove(m.gunModel);
    m.gunModel = id ? makeGunModel(id) : null;
    if (m.gunModel) { m.gunModel.visible = m.gun.visible; rig.holdInHand(m.gunModel); }
  };
  m.setProp = (id) => {
    if (m.prop && m.prop.parent) m.prop.parent.remove(m.prop);
    m.prop = makeProp(id);
    if (m.prop) rig.holdInHand(m.prop);
  };
  return m;
}

function driveRig(m) {
  const r = (o, a) => o.rotation[a];
  m.rig.apply({
    legL: r(m.legL, 'x'), legR: r(m.legR, 'x'), kneeL: r(m.kneeL, 'x'), kneeR: r(m.kneeR, 'x'),
    armL: r(m.armL, 'x'), armR: r(m.armR, 'x'), armLy: r(m.armL, 'y'), armRy: r(m.armR, 'y'),
    armLz: r(m.armL, 'z'), armRz: r(m.armR, 'z'),
    elbowL: r(m.elbowL, 'x'), elbowR: r(m.elbowR, 'x'),
    twist: r(m.torso, 'y'), head: r(m.headPivot, 'x'),
  });
  if (m.gunModel) m.gunModel.visible = m.gun.visible;
}

// speed in m/s; state flags
export function animateHuman(m, dt, speed, o = {}) {
  animateJoints(m, dt, speed, o);
  if (m.rig) driveRig(m);
  else if (m.gunModel) { m.gunModel.visible = m.gun.visible; m.gun.visible = m.gun.visible && !m.gunModel; }
}
function animateJoints(m, dt, speed, o) {
  const k = Math.min(1, dt * 12);
  const set = (obj, ax, v) => { obj.rotation[ax] += (v - obj.rotation[ax]) * k; };
  if (o.dead) {
    m.body.rotation.x = THREE.MathUtils.lerp(m.body.rotation.x, -Math.PI / 2, Math.min(1, dt * 8));
    m.body.position.y = THREE.MathUtils.lerp(m.body.position.y, 0.18, Math.min(1, dt * 8));
    m.legL.rotation.x = 0.1; m.legR.rotation.x = -0.15; m.kneeL.rotation.x = 0.3; m.kneeR.rotation.x = 0.1;
    m.armL.rotation.z = 0.9; m.armR.rotation.z = -0.9; m.armL.rotation.x = m.armR.rotation.x = 0;
    m.elbowL.rotation.x = -0.4; m.elbowR.rotation.x = -0.2;
    m.gun.visible = false;
    return;
  }
  m.body.rotation.x = 0;
  m.armL.rotation.z = 0.06; m.armR.rotation.z = -0.06;
  if (o.seated) {
    m.body.position.y = 0;
    m.legL.rotation.x = m.legR.rotation.x = -1.45;
    m.kneeL.rotation.x = m.kneeR.rotation.x = 1.4;
    m.armL.rotation.x = m.armR.rotation.x = -0.75;
    m.elbowL.rotation.x = m.elbowR.rotation.x = -0.7;
    return;
  }
  const amt = Math.min(1, speed / 6);
  const run = Math.max(0, Math.min(1, (speed - 3) / 4));
  m.phase += dt * (3 + speed * 1.55);
  const ph = m.phase, sn = Math.sin(ph);
  const s = sn * amt * (0.75 + run * 0.25);
  // legs: thigh swings, knee bends as the leg comes forward and pushes off
  set(m.legL, 'x', s);
  set(m.legR, 'x', -s);
  set(m.kneeL, 'x', Math.max(0, -Math.sin(ph - 0.9)) * (0.25 + amt * 0.95) + run * 0.15);
  set(m.kneeR, 'x', Math.max(0, Math.sin(ph - 0.9)) * (0.25 + amt * 0.95) + run * 0.15);
  // arms counter-swing, elbows bend more when running
  set(m.armL, 'x', -s * 0.75);
  set(m.armR, 'x', s * 0.75);
  set(m.elbowL, 'x', -0.15 - run * 1.1 - Math.max(0, s) * 0.3);
  set(m.elbowR, 'x', -0.15 - run * 1.1 - Math.max(0, -s) * 0.3);
  // lean into a run, bob with each step, sway the hips
  m.body.rotation.x = run * 0.16;
  m.body.position.y = Math.abs(Math.sin(ph)) * 0.05 * amt;
  m.torso.rotation.y = sn * 0.12 * amt;
  if (o.airborne) { set(m.legL, 'x', -0.7); set(m.legR, 'x', 0.2); set(m.kneeL, 'x', 1.2); set(m.kneeR, 'x', 0.6); set(m.armL, 'x', -2.4); set(m.armR, 'x', -2.4); }
  if (o.swim) { m.legL.rotation.x = s * 0.5; m.legR.rotation.x = -s * 0.5; m.armL.rotation.x = -2.6 + s; m.armR.rotation.x = -2.6 - s; m.elbowL.rotation.x = m.elbowR.rotation.x = -0.2; }
  if (o.punch > 0) {
    const pp = Math.sin(Math.min(1, o.punch) * Math.PI);
    m.armR.rotation.x = -Math.PI / 2 * pp; m.elbowR.rotation.x = -1.6 * (1 - pp);
  }
  if (o.aim) {
    m.armR.rotation.x = -Math.PI / 2 + (o.aimPitch || 0); m.elbowR.rotation.x = 0;
    if (o.twoHanded) { m.armL.rotation.x = -Math.PI / 2 + (o.aimPitch || 0); m.armL.rotation.y = -0.55; m.elbowL.rotation.x = -0.25; }
    else m.armL.rotation.y = 0;
  } else m.armL.rotation.y = 0;
  // two-handed weapons are carried across the body when not aiming
  if (o.gun && o.twoHanded && !o.aim && !o.handsUp && !o.swim && !(o.punch > 0)) {
    const bob = Math.sin(m.phase) * 0.05 * amt;
    m.armR.rotation.x = -0.4 + bob; m.elbowR.rotation.x = -1.25;
    m.armL.rotation.x = -0.85 + bob; m.elbowL.rotation.x = -1.05; m.armL.rotation.y = -0.6;
  }
  // on the phone: hand up at the ear
  if (o.phone) {
    m.armR.rotation.x = -0.3; m.armR.rotation.z = -0.32; m.elbowR.rotation.x = -2.45;
    m.headPivot.rotation.z = 0.12;
  }
  if (o.handsUp) { m.armL.rotation.x = m.armR.rotation.x = -Math.PI; m.elbowL.rotation.x = m.elbowR.rotation.x = -0.3; }
  m.gun.visible = !!o.gun;
  m.headPivot.rotation.x = o.headPitch || 0;
  if (!o.phone) m.headPivot.rotation.z = 0;
}
