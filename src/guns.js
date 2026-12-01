import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { Models } from './models.js';

// Weapon models, all oriented with the barrel along +z and the grip at the origin (metres).
const mats = {
  metal: new THREE.MeshStandardMaterial({ color: '#2a2d31', metalness: 0.85, roughness: 0.38 }),
  dark: new THREE.MeshStandardMaterial({ color: '#16181b', metalness: 0.5, roughness: 0.55 }),
  poly: new THREE.MeshStandardMaterial({ color: '#1e2124', metalness: 0.1, roughness: 0.75 }),
  wood: new THREE.MeshStandardMaterial({ color: '#6b4426', metalness: 0, roughness: 0.6 }),
  olive: new THREE.MeshStandardMaterial({ color: '#4d5a32', metalness: 0.2, roughness: 0.7 }),
  tan: new THREE.MeshStandardMaterial({ color: '#8a7a5a', metalness: 0.1, roughness: 0.8 }),
  steel: new THREE.MeshStandardMaterial({ color: '#8f969c', metalness: 0.95, roughness: 0.25 }),
};
const B = (w, h, d, x, y, z, rx = 0) => { const g = new THREE.BoxGeometry(w, h, d); if (rx) g.rotateX(rx); return g.translate(x, y, z); };
const Cyl = (r, len, x, y, z, seg = 10) => new THREE.CylinderGeometry(r, r, len, seg).rotateX(Math.PI / 2).translate(x, y, z);
function build(parts) {
  const g = new THREE.Group();
  const byMat = new Map();
  for (const [geo, mat] of parts) { if (!byMat.has(mat)) byMat.set(mat, []); byMat.get(mat).push(geo.index ? geo.toNonIndexed() : geo); }
  for (const [mat, geos] of byMat) {
    for (const x of geos) for (const k of Object.keys(x.attributes)) if (k !== 'position' && k !== 'normal') x.deleteAttribute(k);
    const m = new THREE.Mesh(mergeGeometries(geos), mat);
    m.castShadow = true;
    g.add(m);
  }
  return g;
}

const builders = {
  pistol: () => build([
    [B(0.032, 0.03, 0.2, 0, 0.055, 0.06), mats.metal],          // slide
    [B(0.03, 0.022, 0.17, 0, 0.03, 0.05), mats.dark],            // frame
    [B(0.028, 0.1, 0.045, 0, -0.025, -0.01, -0.25), mats.poly],  // grip
    [B(0.006, 0.03, 0.04, 0, 0.005, 0.035), mats.dark],          // trigger guard
    [Cyl(0.007, 0.02, 0, 0.055, 0.165), mats.dark],              // muzzle
    [B(0.008, 0.008, 0.01, 0, 0.074, 0.15), mats.dark],          // front sight
  ]),
  smg: () => build([
    [B(0.04, 0.05, 0.26, 0, 0.04, 0.08), mats.metal],            // receiver
    [Cyl(0.012, 0.12, 0, 0.045, 0.27), mats.dark],               // barrel
    [Cyl(0.019, 0.1, 0, 0.045, 0.27, 12), mats.poly],            // suppressor-ish shroud
    [B(0.03, 0.09, 0.04, 0, -0.03, 0.0, -0.2), mats.poly],       // grip
    [B(0.026, 0.13, 0.035, 0, -0.045, 0.1, 0.1), mats.dark],     // magazine
    [B(0.02, 0.025, 0.2, 0, 0.04, -0.12), mats.dark],            // folded stock
    [B(0.03, 0.06, 0.02, 0, 0.03, -0.22), mats.poly],            // butt plate
    [B(0.01, 0.02, 0.05, 0, 0.075, 0.05), mats.dark],            // sight rail
  ]),
  shotgun: () => build([
    [Cyl(0.016, 0.62, 0, 0.05, 0.36), mats.steel],               // barrel
    [Cyl(0.014, 0.5, 0, 0.022, 0.32), mats.dark],                // tube magazine
    [B(0.05, 0.06, 0.2, 0, 0.04, 0.03), mats.metal],             // receiver
    [B(0.05, 0.045, 0.16, 0, 0.022, 0.3), mats.wood],            // pump
    [B(0.04, 0.09, 0.05, 0, -0.03, -0.04, -0.3), mats.wood],     // grip
    [B(0.045, 0.08, 0.3, 0, -0.01, -0.22, 0.12), mats.wood],     // stock
  ]),
  rifle: () => build([
    [B(0.045, 0.07, 0.32, 0, 0.05, 0.06), mats.olive],           // receiver
    [Cyl(0.011, 0.34, 0, 0.055, 0.38), mats.dark],               // barrel
    [B(0.05, 0.055, 0.22, 0, 0.05, 0.3), mats.poly],             // handguard
    [B(0.012, 0.03, 0.03, 0, 0.1, 0.4), mats.dark],              // front sight
    [B(0.03, 0.035, 0.12, 0, 0.105, 0.08), mats.dark],           // optic
    [Cyl(0.017, 0.1, 0, 0.12, 0.08), mats.dark],                 // scope tube
    [B(0.032, 0.09, 0.045, 0, -0.03, -0.03, -0.25), mats.poly],  // grip
    [B(0.03, 0.15, 0.06, 0, -0.06, 0.12, 0.25), mats.dark],      // curved magazine
    [B(0.042, 0.07, 0.24, 0, 0.03, -0.24), mats.olive],          // stock
    [B(0.044, 0.1, 0.03, 0, 0.02, -0.36), mats.poly],            // butt pad
  ]),
  rpg: () => build([
    [Cyl(0.05, 1.05, 0, 0.09, 0.15, 14), mats.olive],            // launch tube
    [Cyl(0.065, 0.16, 0, 0.09, 0.65, 14), mats.tan],             // muzzle flare
    [Cyl(0.06, 0.12, 0, 0.09, -0.37, 14), mats.dark],            // rear venturi
    [B(0.03, 0.1, 0.045, 0, -0.01, 0.0, -0.2), mats.poly],       // grip
    [B(0.03, 0.09, 0.04, 0, -0.005, 0.25, -0.1), mats.poly],     // fore grip
    [B(0.02, 0.06, 0.1, 0.06, 0.16, 0.2), mats.dark],            // sight
    [new THREE.ConeGeometry(0.06, 0.2, 12).rotateX(Math.PI / 2).translate(0, 0.09, 0.82), mats.olive], // warhead
  ]),
  grenade: () => build([
    [new THREE.SphereGeometry(0.04, 12, 8).scale(1, 1.25, 1).translate(0, 0.03, 0), mats.olive],
    [Cyl(0.015, 0.03, 0, 0.085, 0).rotateX(Math.PI / 2), mats.steel],
    [B(0.01, 0.06, 0.016, 0.02, 0.06, 0), mats.steel],
  ]),
};

const cache = {};
// Returns a fresh Object3D for a weapon (downloaded model where available, procedural otherwise).
export function makeGunModel(id) {
  if (id === 'pistol' && Models.guns.pistol) { const m = Models.guns.pistol.clone(); m.scale.setScalar(0.7); return m; }
  if (id === 'shotgun' && Models.guns.shotgun) { const g = new THREE.Group(); const m = Models.guns.shotgun.clone(); m.scale.setScalar(2.9); m.position.z = -0.22; g.add(m); return g; }
  if (!builders[id]) return null;
  if (!cache[id]) cache[id] = builders[id]();
  return cache[id].clone();
}
export const GUN_IDS = ['pistol', 'smg', 'shotgun', 'rifle', 'rpg', 'grenade'];
