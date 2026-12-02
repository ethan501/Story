import * as THREE from 'three';
import { clamp, pick, rand } from './utils.js';
import { circleVsAABB } from './physics.js';
import { mergeVertices, toCreasedNormals, mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { WATER_Y } from './world.js';

export const SPECS = {
  compact: { name: 'Pico', len: 3.8, wid: 1.75, hgt: 1.45, mass: 900, accel: 11, maxSpeed: 38, grip: 7, steer: 0.62, brake: 24, health: 700, cabin: [0.55, -0.15] },
  sedan: { name: 'Meridian', len: 4.6, wid: 1.9, hgt: 1.45, mass: 1300, accel: 12.5, maxSpeed: 45, grip: 7.5, steer: 0.55, brake: 26, health: 900, cabin: [0.5, -0.1] },
  taxi: { name: 'Solano Cab', len: 4.6, wid: 1.9, hgt: 1.45, mass: 1300, accel: 12.5, maxSpeed: 44, grip: 7.5, steer: 0.55, brake: 26, health: 900, cabin: [0.5, -0.1] },
  sports: { name: 'Furia GT', len: 4.4, wid: 1.98, hgt: 1.15, mass: 1200, accel: 20, maxSpeed: 66, grip: 9.5, steer: 0.55, brake: 34, health: 800, cabin: [0.42, -0.2] },
  muscle: { name: 'Stallion', len: 4.8, wid: 2.0, hgt: 1.3, mass: 1500, accel: 17, maxSpeed: 56, grip: 6.2, steer: 0.52, brake: 26, health: 1000, cabin: [0.42, -0.15] },
  police: { name: 'Interceptor', len: 4.7, wid: 1.95, hgt: 1.45, mass: 1500, accel: 17, maxSpeed: 58, grip: 8.5, steer: 0.55, brake: 32, health: 1200, cabin: [0.5, -0.1] },
  suv: { name: 'Ranger', len: 4.8, wid: 2.05, hgt: 1.85, mass: 2000, accel: 12, maxSpeed: 42, grip: 7, steer: 0.5, brake: 24, health: 1300, cabin: [0.6, -0.1] },
  van: { name: 'Mule Van', len: 5.4, wid: 2.1, hgt: 2.4, mass: 2300, accel: 9, maxSpeed: 35, grip: 6.5, steer: 0.5, brake: 22, health: 1400, cabin: [0.8, 0.0] },
  truck: { name: 'Hauler', len: 7.2, wid: 2.4, hgt: 3.1, mass: 5500, accel: 6.5, maxSpeed: 31, grip: 6, steer: 0.45, brake: 18, health: 2200, cabin: [0.3, 0.3] },
  armored: { name: 'Strongbox', len: 6.2, wid: 2.4, hgt: 2.7, mass: 6500, accel: 8, maxSpeed: 36, grip: 7, steer: 0.45, brake: 20, health: 3500, cabin: [0.3, 0.3] },
};

const CAR_COLORS = ['#c0392b', '#2980b9', '#ecf0f1', '#2c3e50', '#16a085', '#f39c12', '#8e44ad', '#7f8c8d', '#d35400', '#27ae60', '#111', '#bdc3c7', '#e84393', '#0b3d91', '#6d4c41'];

const paintCache = new Map();
function paint(hex) {
  let m = paintCache.get(hex);
  if (!m) {
    m = new THREE.MeshPhysicalMaterial({ color: hex, metalness: 0.55, roughness: 0.32, clearcoat: 1, clearcoatRoughness: 0.05, envMapIntensity: 1.4 });
    paintCache.set(hex, m);
  }
  return m;
}
const M = {
  glass: new THREE.MeshPhysicalMaterial({ color: '#16222c', metalness: 0.2, roughness: 0.02, envMapIntensity: 1.6, transparent: true, opacity: 0.52, depthWrite: false }),
  seat: new THREE.MeshStandardMaterial({ color: '#2b2a2c', roughness: 0.9 }),
  trimIn: new THREE.MeshStandardMaterial({ color: '#141516', roughness: 0.8 }),
  tire: new THREE.MeshStandardMaterial({ color: '#141414', roughness: 0.92 }),
  rim: new THREE.MeshStandardMaterial({ color: '#d0d4d8', metalness: 1, roughness: 0.22 }),
  chrome: new THREE.MeshStandardMaterial({ color: '#e6e8ea', metalness: 1, roughness: 0.12 }),
  dark: new THREE.MeshStandardMaterial({ color: '#1c1d1f', roughness: 0.6, metalness: 0.2 }),
  head: new THREE.MeshBasicMaterial({ color: new THREE.Color(2.2, 2.1, 1.8) }),
  tail: new THREE.MeshBasicMaterial({ color: new THREE.Color(1.4, 0.05, 0.05) }),
  amber: new THREE.MeshBasicMaterial({ color: new THREE.Color(1.6, 0.7, 0.05) }),
  red: new THREE.MeshBasicMaterial({ color: new THREE.Color(3, 0.1, 0.1) }),
  blue: new THREE.MeshBasicMaterial({ color: new THREE.Color(0.1, 0.4, 3) }),
  off: new THREE.MeshBasicMaterial({ color: '#333' }),
  yellow: new THREE.MeshStandardMaterial({ color: '#ffd21a', roughness: 0.4, emissive: '#3a2a00' }),
  burnt: new THREE.MeshStandardMaterial({ color: '#141414', roughness: 1 }),
  white: new THREE.MeshPhysicalMaterial({ color: '#f2f2f2', metalness: 0.2, roughness: 0.3, clearcoat: 1, clearcoatRoughness: 0.05 }),
  steel: new THREE.MeshStandardMaterial({ color: '#8f969c', metalness: 0.9, roughness: 0.35 }),
  cargo: new THREE.MeshStandardMaterial({ color: '#e8e8e8', roughness: 0.6 }),
};
const wheelGeo = new THREE.CylinderGeometry(0.36, 0.36, 0.27, 22).rotateZ(Math.PI / 2);
const rimGeo = new THREE.CylinderGeometry(0.235, 0.235, 0.29, 14).rotateZ(Math.PI / 2);

// Side profiles: [z fraction of length (rear -0.5 .. front 0.5), y fraction of body height].
// belt = window line, glassFrom = rearmost z (fraction) of side glass.
const PROFILES = {
  sedan: { belt: 0.58, pts: [[-0.47, 0], [-0.5, 0.12], [-0.5, 0.48], [-0.47, 0.56], [-0.37, 0.59], [-0.27, 0.62], [-0.19, 0.86], [-0.12, 0.96], [0.06, 0.98], [0.13, 0.94], [0.29, 0.62], [0.36, 0.58], [0.47, 0.52], [0.5, 0.42], [0.5, 0.12], [0.47, 0]] },
  sports: { belt: 0.6, pts: [[-0.47, 0], [-0.5, 0.15], [-0.5, 0.5], [-0.46, 0.6], [-0.32, 0.64], [-0.2, 0.82], [-0.06, 0.97], [0.07, 0.97], [0.15, 0.9], [0.31, 0.6], [0.43, 0.5], [0.5, 0.34], [0.5, 0.14], [0.47, 0]] },
  muscle: { belt: 0.62, pts: [[-0.47, 0], [-0.5, 0.12], [-0.5, 0.58], [-0.45, 0.62], [-0.29, 0.63], [-0.21, 0.92], [-0.15, 0.98], [0.06, 0.98], [0.12, 0.93], [0.24, 0.64], [0.47, 0.6], [0.5, 0.52], [0.5, 0.12], [0.47, 0]] },
  compact: { belt: 0.58, pts: [[-0.46, 0], [-0.5, 0.12], [-0.5, 0.62], [-0.48, 0.86], [-0.43, 0.97], [0.08, 0.98], [0.15, 0.93], [0.3, 0.62], [0.45, 0.55], [0.5, 0.42], [0.5, 0.12], [0.46, 0]] },
  suv: { belt: 0.6, pts: [[-0.46, 0], [-0.5, 0.1], [-0.5, 0.9], [-0.47, 0.98], [0.17, 0.98], [0.23, 0.94], [0.33, 0.64], [0.47, 0.59], [0.5, 0.46], [0.5, 0.1], [0.46, 0]] },
  van: { belt: 0.6, glassFrom: 0.2, pts: [[-0.47, 0], [-0.5, 0.06], [-0.5, 0.95], [-0.47, 0.99], [0.27, 0.99], [0.32, 0.95], [0.42, 0.63], [0.49, 0.56], [0.5, 0.42], [0.5, 0.06], [0.47, 0]] },
  armored: { belt: 0.66, glassFrom: 0.26, pts: [[-0.48, 0], [-0.5, 0.06], [-0.5, 0.96], [-0.48, 0.99], [0.3, 0.99], [0.34, 0.95], [0.42, 0.68], [0.49, 0.6], [0.5, 0.45], [0.5, 0.06], [0.48, 0]] },
};
PROFILES.taxi = PROFILES.sedan;
PROFILES.police = PROFILES.sedan;

// ---------------------------------------------------------------------------
// Parametric car body: a smooth shell shaped by roof-line, width and belt-line curves.
// Faces are sorted into paint / glass / dark trim by where they sit on the body.
// ---------------------------------------------------------------------------
const BODY = {
  sedan: { top: [[0, 0.5], [0.06, 0.58], [0.2, 0.62], [0.29, 0.86], [0.37, 0.98], [0.57, 1.0], [0.65, 0.93], [0.74, 0.64], [0.9, 0.57], [1, 0.48]], belt: 0.6, e: 0.24 },
  sports: { top: [[0, 0.5], [0.1, 0.6], [0.24, 0.66], [0.36, 0.9], [0.48, 0.99], [0.58, 0.93], [0.71, 0.62], [0.9, 0.46], [1, 0.36]], belt: 0.6, e: 0.36 },
  muscle: { top: [[0, 0.6], [0.14, 0.64], [0.25, 0.67], [0.31, 0.93], [0.4, 1.0], [0.57, 1.0], [0.63, 0.92], [0.71, 0.67], [1, 0.6]], belt: 0.64, e: 0.2 },
  compact: { top: [[0, 0.58], [0.03, 0.88], [0.1, 0.99], [0.58, 1.0], [0.67, 0.9], [0.76, 0.62], [0.92, 0.55], [1, 0.44]], belt: 0.58, e: 0.28 },
  suv: { top: [[0, 0.86], [0.05, 0.98], [0.66, 1.0], [0.72, 0.92], [0.78, 0.64], [0.93, 0.58], [1, 0.5]], belt: 0.6, e: 0.18 },
  van: { top: [[0, 0.95], [0.04, 1.0], [0.74, 1.0], [0.8, 0.93], [0.88, 0.63], [1, 0.55]], belt: 0.6, e: 0.14, glassFrom: 0.72 },
  armored: { top: [[0, 0.96], [0.04, 1.0], [0.76, 1.0], [0.82, 0.93], [0.9, 0.66], [1, 0.58]], belt: 0.66, e: 0.12, glassFrom: 0.78 },
};
BODY.taxi = BODY.sedan; BODY.police = BODY.sedan;
const spow = (t, e) => Math.sign(t) * Math.pow(Math.abs(t), e);
function curve(pts) {
  return (u) => {
    if (u <= pts[0][0]) return pts[0][1];
    for (let i = 1; i < pts.length; i++) {
      if (u <= pts[i][0]) {
        const [u0, v0] = pts[i - 1], [u1, v1] = pts[i];
        const t = (u - u0) / (u1 - u0), s = t * t * (3 - 2 * t);
        return v0 + (v1 - v0) * s;
      }
    }
    return pts[pts.length - 1][1];
  };
}
function parametricBody(type, L, W, H, clearance, wheelZ) {
  const B = BODY[type];
  const topF = curve(B.top);
  const widF = curve([[0, 0.9], [0.12, 0.99], [0.5, 1.0], [0.88, 0.99], [1, 0.9]]);
  const bh = H - clearance;
  const beltY = clearance + B.belt * bh;
  const nu = 44, nv = 30;
  const pos = [], us = [];
  for (let i = 0; i <= nu; i++) {
    const u = 0.5 - 0.5 * Math.cos((Math.PI * i) / nu); // denser near the bumpers
    const end = Math.pow(Math.max(0, 1 - Math.pow(Math.abs(2 * u - 1), 7)), 1 / 7);
    const z = (u - 0.5) * L;
    const top = clearance + topF(u) * bh, bot = clearance;
    const mid = (top + bot) / 2, hh = (top - bot) / 2;
    const hw = (W / 2) * widF(u);
    for (let j = 0; j < nv; j++) {
      const w = (j / nv) * Math.PI * 2;
      let x = hw * end * spow(Math.cos(w), B.e);
      let y = mid + hh * Math.pow(end, 0.3) * spow(Math.sin(w), B.e);
      if (y > beltY) x *= 1 - 0.16 * Math.min(1, (y - beltY) / Math.max(0.1, top - beltY)); // tumblehome
      // wheel arches: pull the lower sides in around each wheel
      for (const wz of [wheelZ, -wheelZ]) {
        const d = Math.hypot(z - wz, (y - 0.36) * 1.1);
        if (d < 0.5 && Math.abs(x) > hw * 0.55 && y < clearance + 0.55) x *= 0.78 + 0.22 * (d / 0.5) ** 4;
      }
      pos.push(x, y, z); us.push(u);
    }
  }
  const idx = { paint: [], glass: [], dark: [] };
  const P = (k) => [pos[k * 3], pos[k * 3 + 1], pos[k * 3 + 2]];
  const cabinLo = B.top.find(([, v]) => v > B.belt + 0.2)?.[0] ?? 0.3;
  for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) {
    const a = i * nv + j, b = i * nv + ((j + 1) % nv), c = (i + 1) * nv + j, d = (i + 1) * nv + ((j + 1) % nv);
    const pa = P(a), pb = P(b), pc = P(c), pd = P(d);
    const cx = (pa[0] + pb[0] + pc[0] + pd[0]) / 4, cy = (pa[1] + pb[1] + pc[1] + pd[1]) / 4, cz = (pa[2] + pb[2] + pc[2] + pd[2]) / 4;
    const u = (us[a] + us[c]) / 2;
    const e1 = [pc[0] - pa[0], pc[1] - pa[1], pc[2] - pa[2]], e2 = [pb[0] - pa[0], pb[1] - pa[1], pb[2] - pa[2]];
    let nx = e1[1] * e2[2] - e1[2] * e2[1], ny = e1[2] * e2[0] - e1[0] * e2[2], nz = e1[0] * e2[1] - e1[1] * e2[0];
    const nl = Math.hypot(nx, ny, nz) || 1; nx /= nl; ny /= nl; nz /= nl;
    const top = clearance + topF(u) * bh;
    let cls = 'paint';
    const inCabin = topF(u) > B.belt + 0.18 && (B.glassFrom == null || u > B.glassFrom);
    if (inCabin && cy > beltY + 0.03 && cy < top - 0.07 && Math.abs(ny) < 0.9) {
      cls = 'glass';
      const pillar = Math.abs(nx) > 0.42 && Math.abs(nz) > 0.32; // A / C pillars at the glass corners
      const bPillar = Math.abs(nx) > 0.6 && Math.abs(u - (cabinLo + 0.5) / 2 - 0.08) < 0.022;
      if (pillar || bPillar) cls = 'paint';
    }
    if (cy < clearance + 0.1) cls = 'dark';
    for (const wz of [wheelZ, -wheelZ]) if (Math.hypot(cz - wz, (cy - 0.36) * 1.1) < 0.47 && Math.abs(cx) > W * 0.3 && cy < clearance + 0.5) cls = 'dark';
    idx[cls].push(a, b, c, b, d, c);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  const all = [...idx.paint, ...idx.glass, ...idx.dark];
  g.setIndex(all);
  g.addGroup(0, idx.paint.length, 0);
  g.addGroup(idx.paint.length, idx.glass.length, 1);
  g.addGroup(idx.paint.length + idx.glass.length, idx.dark.length, 2);
  g.computeVertexNormals();
  // cabin extents (for the interior): where the roof is high and where the glasshouse is
  let g0 = 1, g1 = 0, r0 = 1, r1 = 0;
  for (let k = 0; k <= 200; k++) {
    const u = k / 200, t = topF(u);
    if (t > B.belt + 0.18) { g0 = Math.min(g0, u); g1 = Math.max(g1, u); }
    if (t > 0.9) { r0 = Math.min(r0, u); r1 = Math.max(r1, u); }
  }
  return { geo: g, beltY, cabin: { z0: (g0 - 0.5) * L, z1: (g1 - 0.5) * L, roof0: (r0 - 0.5) * L, roof1: (r1 - 0.5) * L, roofY: clearance + topF((r0 + r1) / 2) * bh } };
}

// Rounded tyre + spoked rim
const tyreGeo = new THREE.TorusGeometry(0.255, 0.105, 10, 24).rotateY(Math.PI / 2);
const rimGeo2 = (() => {
  const parts = [new THREE.CylinderGeometry(0.22, 0.22, 0.05, 18).rotateZ(Math.PI / 2).translate(0.1, 0, 0), new THREE.CylinderGeometry(0.06, 0.06, 0.12, 10).rotateZ(Math.PI / 2).translate(0.13, 0, 0)];
  for (let k = 0; k < 5; k++) {
    const sp = new THREE.BoxGeometry(0.04, 0.2, 0.05).translate(0, 0.1, 0);
    sp.rotateX((k / 5) * Math.PI * 2); sp.translate(0.14, 0, 0);
    parts.push(sp);
  }
  return mergeGeometries(parts.map((p) => (p.index ? p.toNonIndexed() : p)).map((p) => { p.deleteAttribute('uv'); return p; }));
})();

// Clip a closed polygon to the half-plane coord <= limit (below) or >= limit (above). axis 0 = z, 1 = y.
function clipY(pts, limit, below) { return clipAxis(pts, 1, limit, below); }
function clipAxis(pts, ax, limit, below) {
  const o = 1 - ax;
  const inside = (p) => (below ? p[ax] <= limit : p[ax] >= limit);
  const out = [];
  for (let i = 0; i < pts.length; i++) {
    const a = pts[i], b = pts[(i + 1) % pts.length];
    const ia = inside(a), ib = inside(b);
    if (ia) out.push(a);
    if (ia !== ib) {
      const t = (limit - a[ax]) / (b[ax] - a[ax]);
      const q = [0, 0]; q[ax] = limit; q[o] = a[o] + (b[o] - a[o]) * t;
      out.push(q);
    }
  }
  return out;
}

// Extrude a side profile across the car's width with rounded (bevelled) edges.
function extrudeProfile(pts, width, bevel, taper = null) {
  const shape = new THREE.Shape(pts.map(([z, y]) => new THREE.Vector2(z, y)));
  const depth = Math.max(0.05, width - bevel * 2);
  let g = new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: true, bevelThickness: bevel, bevelSize: bevel * 0.8, bevelSegments: 3, curveSegments: 4 });
  g.rotateY(-Math.PI / 2); // shape x -> +z (forward), extrusion -> -x
  g.translate(depth / 2, 0, 0);
  if (taper) {
    const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) { const y = p.getY(i); p.setX(i, p.getX(i) * taper(y)); }
  }
  g.deleteAttribute('uv');
  g = mergeVertices(g, 1e-4);
  return toCreasedNormals(g, 0.7);
}

export function createCarModel(type, color) {
  const s = SPECS[type];
  const g = new THREE.Group();
  const body = new THREE.Group();
  g.add(body);
  const L = s.len, W = s.wid, H = s.hgt;
  const p = paint(color);
  const parts = { body, wheels: [], frontPivots: [], paintMeshes: [], lightbar: null };
  const clearance = 0.3;
  const mesh = (geo, mat) => { const m = new THREE.Mesh(geo, mat); m.castShadow = true; body.add(m); return m; };
  const prof = PROFILES[type];
  let beltY = clearance + (H - clearance) * 0.6, frontZ = L / 2;
  const wheelZ = L / 2 - (type === 'truck' ? 1.2 : Math.min(0.95, L * 0.19));
  let bodyMesh = null;
  if (prof) {
    const bh = H - clearance;
    const roofY = clearance + 0.98 * bh;
    const built = parametricBody(type, L, W, H, clearance, wheelZ);
    beltY = built.beltY;
    bodyMesh = new THREE.Mesh(built.geo, [p, M.glass, M.dark]);
    bodyMesh.castShadow = true;
    const cz0 = -L * 0.2, cz1 = L * 0.25;
    // trim: dark sills, bumpers, grille, mirrors
    const grille = new THREE.BoxGeometry(W * 0.5, 0.18, 0.06); grille.translate(0, clearance + 0.25, L / 2 + 0.02);
    mesh(grille, M.dark);
    const bumperF = new THREE.BoxGeometry(W * 0.96, 0.12, 0.12); bumperF.translate(0, clearance + 0.1, L / 2 - 0.02);
    const bumperR = new THREE.BoxGeometry(W * 0.96, 0.12, 0.12); bumperR.translate(0, clearance + 0.1, -L / 2 + 0.02);
    mesh(bumperF, M.dark); mesh(bumperR, M.dark);
    for (const sx of [-1, 1]) {
      const mir = new THREE.BoxGeometry(0.2, 0.11, 0.14); mir.translate(sx * (W / 2 + 0.02), beltY + 0.08, cz1);
      parts.paintMeshes.push(mesh(mir, p));
    }
    const plate = new THREE.BoxGeometry(0.5, 0.12, 0.03); plate.translate(0, clearance + 0.22, -L / 2 - 0.005);
    mesh(plate, M.white);
    for (const sx of [-1, 1]) for (const dz of [0.25, -0.55]) { const hd = new THREE.BoxGeometry(0.04, 0.035, 0.16); hd.translate(sx * (W / 2 - 0.02), beltY - 0.08, dz); mesh(hd, M.chrome); }
    frontZ = L / 2;
    // ---- interior, visible through the tinted glass
    const cab = built.cabin;
    const seatX = W * 0.22;
    const rootY = H > 2 ? 0.28 : Math.min(-0.32, H - 1.78);
    const seatY = Math.max(clearance + 0.12, rootY + 0.5);
    const seatZ = L * (s.cabin[1] + 0.02);
    const inner = W / 2 - 0.16;
    const span = cab.z1 - cab.z0;
    const floor = new THREE.BoxGeometry(inner * 2, 0.04, span); floor.translate(0, clearance + 0.06, (cab.z0 + cab.z1) / 2); mesh(floor, M.trimIn);
    for (const sx of [-1, 1]) {
      const door = new THREE.BoxGeometry(0.04, beltY - clearance - 0.05, span * 0.92); door.translate(sx * inner, (beltY + clearance) / 2, (cab.z0 + cab.z1) / 2); mesh(door, M.trimIn);
    }
    const headliner = new THREE.BoxGeometry(inner * 1.9, 0.03, Math.max(0.3, cab.roof1 - cab.roof0)); headliner.translate(0, cab.roofY - 0.08, (cab.roof0 + cab.roof1) / 2); mesh(headliner, M.seat);
    const dashZ = Math.min(seatZ + 0.75, cab.z1 - 0.25);
    const dash = new THREE.BoxGeometry(inner * 2, 0.2, 0.38); dash.translate(0, beltY - 0.06, dashZ); mesh(dash, M.trimIn);
    const front = Math.abs(seatZ - cab.z0) > 1.1 || H > 2; // room for rear seats?
    for (const sx of [-1, 1]) {
      const cushion = new THREE.BoxGeometry(0.46, 0.12, 0.5); cushion.translate(sx * seatX, seatY, seatZ); mesh(cushion, M.seat);
      const top = Math.min(seatY + 0.66, cab.roofY - 0.28), bh2 = Math.max(0.2, top - seatY);
      const back = new THREE.BoxGeometry(0.46, bh2, 0.12); back.rotateX(-0.2); back.translate(sx * seatX, seatY + bh2 / 2 + 0.03, seatZ - 0.3); mesh(back, M.seat);
      if (top + 0.2 < cab.roofY - 0.08) { const rest = new THREE.BoxGeometry(0.24, 0.16, 0.1); rest.translate(sx * seatX, top + 0.1, seatZ - 0.37); mesh(rest, M.seat); }
    }
    if (front && H <= 2) {
      const rz = seatZ - 0.95;
      const bench = new THREE.BoxGeometry(inner * 1.8, 0.12, 0.48); bench.translate(0, seatY, rz); mesh(bench, M.seat);
      const bt = Math.max(0.2, Math.min(0.55, cab.roofY - 0.25 - seatY));
      const bback = new THREE.BoxGeometry(inner * 1.8, bt, 0.12); bback.rotateX(-0.2); bback.translate(0, seatY + bt / 2 + 0.03, rz - 0.28); mesh(bback, M.seat);
    }
    const wheelRing = new THREE.TorusGeometry(0.17, 0.025, 6, 18); wheelRing.rotateX(-0.45); wheelRing.translate(seatX, beltY - 0.02, dashZ - 0.26); mesh(wheelRing, M.dark);
    const column = new THREE.CylinderGeometry(0.03, 0.03, 0.3, 6); column.rotateX(Math.PI / 2 - 0.45); column.translate(seatX, beltY - 0.06, dashZ - 0.14); mesh(column, M.dark);
    // ---- exterior details: chrome window line, grille slats, exhausts, front plate, light housings
    for (const sx of [-1, 1]) {
      const strip = new THREE.BoxGeometry(0.02, 0.025, span * 0.9); strip.translate(sx * (W / 2 - 0.035 - (W * 0.08) * 0.5), beltY + 0.015, (cab.z0 + cab.z1) / 2); mesh(strip, M.chrome);
    }
    for (let k = 0; k < 3; k++) { const sl = new THREE.BoxGeometry(W * 0.48, 0.018, 0.02); sl.translate(0, clearance + 0.19 + k * 0.05, L / 2 + 0.055); mesh(sl, M.chrome); }
    const frame = new THREE.BoxGeometry(W * 0.54, 0.22, 0.04); frame.translate(0, clearance + 0.25, L / 2 + 0.005); mesh(frame, M.chrome);
    const fplate = new THREE.BoxGeometry(0.5, 0.12, 0.03); fplate.translate(0, clearance + 0.08, L / 2 + 0.07); mesh(fplate, M.white);
    for (const sx of type === 'sports' || type === 'muscle' ? [-0.35, -0.22, 0.22, 0.35] : [-0.4]) {
      const ex = new THREE.CylinderGeometry(0.045, 0.045, 0.2, 10); ex.rotateX(Math.PI / 2); ex.translate(sx * W * 0.5, clearance + 0.05, -L / 2 - 0.02); mesh(ex, M.chrome);
    }
  } else {
    // truck: cab + box trailer
    const cabL = 2.2;
    const cabPts = [[-cabL / 2, 0.3], [-cabL / 2, 2.4], [cabL / 2 - 0.3, 2.45], [cabL / 2, 2.1], [cabL / 2, 0.3]].map(([z, y]) => [z + L / 2 - cabL / 2, y]);
    parts.paintMeshes.push(mesh(extrudeProfile(cabPts, W, 0.1), p));
    const ws = new THREE.BoxGeometry(W * 0.86, 0.7, 0.05); ws.translate(0, 1.9, L / 2 - 0.12); ws.rotateX(0);
    mesh(ws, M.glass);
    const cargo = new THREE.BoxGeometry(W + 0.1, H - 0.9, L - cabL - 0.3); cargo.translate(0, clearance + 0.6 + (H - 0.9) / 2, -cabL / 2 - 0.1);
    mesh(cargo, M.cargo);
    const chassis = new THREE.BoxGeometry(W * 0.9, 0.4, L - 0.2); chassis.translate(0, clearance + 0.25, 0);
    mesh(chassis, M.dark);
    beltY = 1.6;
  }
  if (type === 'armored') {
    const plate = new THREE.BoxGeometry(W + 0.06, 0.1, L * 0.55); plate.translate(0, H * 0.45, -L * 0.15);
    mesh(plate, M.steel);
  }
  if (type === 'sports') {
    const sp = new THREE.BoxGeometry(W * 0.86, 0.05, 0.32); sp.translate(0, clearance + (H - clearance) * 0.66 + 0.18, -L / 2 + 0.22);
    mesh(sp, M.dark);
    for (const sx of [-0.6, 0.6]) { const st = new THREE.BoxGeometry(0.05, 0.18, 0.1); st.translate(sx, clearance + (H - clearance) * 0.64 + 0.08, -L / 2 + 0.25); mesh(st, M.dark); }
  }
  if (type === 'muscle') {
    for (const sx of [-0.18, 0.18]) { const st = new THREE.BoxGeometry(0.14, 0.01, L * 0.95); st.translate(sx, 0, 0); }
    const scoop = new THREE.BoxGeometry(0.55, 0.1, 0.7); scoop.translate(0, clearance + (H - clearance) * 0.62 + 0.04, L * 0.3);
    mesh(scoop, M.dark);
  }
  if (type === 'taxi') {
    const sign = new THREE.BoxGeometry(0.7, 0.2, 0.28); sign.translate(0, H + 0.1, -L * 0.05);
    mesh(sign, M.yellow);
  }
  if (type === 'police') {
    const door = new THREE.BoxGeometry(W + 0.03, 0.34, L * 0.42); door.translate(0, beltY - 0.25, 0);
    mesh(door, M.white);
    const bar = new THREE.Group();
    bar.position.set(0, H + 0.06, -L * 0.04);
    const r = box(0.55, 0.12, 0.25, M.red, 0.3, 0, 0, bar);
    const b = box(0.55, 0.12, 0.25, M.blue, -0.3, 0, 0, bar);
    body.add(bar);
    parts.lightbar = { r, b };
  }
  // lights (kept separate so they can glow / scale)
  const fy = clearance + (prof ? (beltY - clearance) * 0.62 : 0.4);
  for (const sx of [-1, 1]) {
    const hl = new THREE.BoxGeometry(0.36, 0.11, 0.06); hl.translate(sx * (W / 2 - 0.3), fy, frontZ + 0.01);
    mesh(hl, M.head);
    const hb = new THREE.BoxGeometry(0.42, 0.16, 0.05); hb.translate(sx * (W / 2 - 0.3), fy, frontZ - 0.005);
    mesh(hb, M.chrome);
    if (prof) { const ind = new THREE.BoxGeometry(0.1, 0.06, 0.05); ind.translate(sx * (W / 2 - 0.08), fy - 0.03, frontZ - 0.02); mesh(ind, M.amber); }
  }
  parts.tails = [
    box(0.5, 0.12, 0.05, M.tail, W / 2 - 0.34, fy, -L / 2 - 0.03, body),
    box(0.5, 0.12, 0.05, M.tail, -W / 2 + 0.34, fy, -L / 2 - 0.03, body),
  ];
  // wheels
  const wz = wheelZ;
  const positions = [[W / 2 - 0.12, wz, true], [-W / 2 + 0.12, wz, true], [W / 2 - 0.12, -wz, false], [-W / 2 + 0.12, -wz, false]];
  if (type === 'truck') positions.push([W / 2 - 0.12, -wz + 1.0, false], [-W / 2 + 0.12, -wz + 1.0, false]);
  mergeByMaterial(body, parts);
  if (bodyMesh) { body.add(bodyMesh); parts.paintMeshes.push(bodyMesh); }
  for (const [x, z, front] of positions) {
    const pivot = new THREE.Group();
    pivot.position.set(x, 0.36, z);
    const wheel = new THREE.Group();
    const t = new THREE.Mesh(tyreGeo, M.tire); t.castShadow = true;
    const r = new THREE.Mesh(rimGeo2, M.rim);
    if (x < 0) r.scale.x = -1; // spokes face outwards on both sides
    wheel.add(t, r);
    pivot.add(wheel);
    g.add(pivot);
    parts.wheels.push(wheel);
    if (front) parts.frontPivots.push(pivot);
  }
  return { group: g, parts };
}

function box(w, h, d, material, x, y, z, parent) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), material);
  m.position.set(x, y, z);
  m.castShadow = true;
  parent.add(m);
  return m;
}

// Merge the static meshes of a car body into one mesh per material (far fewer draw calls).
function mergeByMaterial(body, parts) {
  const keep = new Set(parts.tails);
  const groups = new Map();
  body.updateMatrixWorld(true);
  for (const m of [...body.children]) {
    if (!m.isMesh || keep.has(m)) continue;
    const key = m.material;
    if (!groups.has(key)) groups.set(key, []);
    const g = m.geometry.clone();
    m.updateMatrix();
    g.applyMatrix4(m.matrix);
    groups.get(key).push(g.index ? g.toNonIndexed() : g);
    body.remove(m);
  }
  const isPaint = new Set(parts.paintMeshes.map((m) => m.material));
  parts.paintMeshes = [];
  for (const [material, geos] of groups) {
    let n = 0;
    for (const g of geos) n += g.attributes.position.count;
    const pos = new Float32Array(n * 3), nor = new Float32Array(n * 3);
    let o = 0;
    for (const g of geos) { pos.set(g.attributes.position.array, o * 3); nor.set(g.attributes.normal.array, o * 3); o += g.attributes.position.count; }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    geo.setAttribute('normal', new THREE.BufferAttribute(nor, 3));
    geo.computeBoundingSphere();
    const mesh = new THREE.Mesh(geo, material);
    mesh.castShadow = true;
    body.add(mesh);
    if (isPaint.has(material)) parts.paintMeshes.push(mesh);
  }
}

let nextId = 1;

export class Vehicle {
  constructor(game, type, x, z, h, color) {
    this.id = nextId++;
    this.game = game;
    this.type = type;
    this.spec = SPECS[type];
    this.color = color || (type === 'taxi' ? '#f5c518' : type === 'police' ? '#15171c' : type === 'armored' ? '#4a5560' : pick(CAR_COLORS));
    const { group, parts } = createCarModel(type, this.color);
    this.model = group; this.parts = parts;
    game.scene.add(group);
    this.x = x; this.z = z; this.h = h;
    this.y = game.world.groundHeight(x, z);
    this.vx = 0; this.vz = 0; this.vy = 0; this.spin = 0;
    this.steerAngle = 0; this.forwardSpeed = 0;
    this.ctl = { throttle: 0, steer: 0, handbrake: 0 };
    this.health = this.spec.health; this.maxHealth = this.spec.health;
    this.driver = null; // 'player' or npc
    this.dead = false;
    this.burnTimer = -1;
    this.sirenOn = false;
    this.sinking = 0;
    this.airTime = 0;
    this.grounded = true;
    this.lastCrash = 0;
    this.ai = null;
    this.persistent = false;
    this.mission = null;
    this.smokeT = 0;
    this.horn = 0;
    this.radius = Math.hypot(this.spec.len, this.spec.wid) / 2;
    // headlight glow on the ground
    const glow = new THREE.Mesh(
      new THREE.PlaneGeometry(5, 9).rotateX(-Math.PI / 2).translate(0, 0.06, this.spec.len / 2 + 4.5),
      game.headlightMat,
    );
    glow.visible = false;
    group.add(glow);
    this.glow = glow;
    this.syncModel(0);
  }

  get speed() { return Math.hypot(this.vx, this.vz); }

  circles() {
    const s = this.spec;
    const r = s.wid / 2;
    const fx = Math.sin(this.h), fz = Math.cos(this.h);
    const d = s.len / 2 - r;
    const out = [
      { x: this.x + fx * d, z: this.z + fz * d, r, ox: fx * d, oz: fz * d },
      { x: this.x - fx * d, z: this.z - fz * d, r, ox: -fx * d, oz: -fz * d },
    ];
    if (s.len > 5) out.push({ x: this.x, z: this.z, r, ox: 0, oz: 0 });
    return out;
  }

  damage(amount, source) {
    if (this.dead) return;
    const net = this.game.net;
    // a mirrored car on the guest: report weapon hits to the host, ignore the rest
    if (this.netPuppet) { if (source === 'player' && net && !net.mute) net.send({ t: 'hit', k: 'v', id: this.netId, a: amount }); return; }
    // the car you're driving is tougher than everyone else's
    if ((this.driver === 'player' || this.remoteDriven) && source !== 'net') amount *= 0.45;
    // the guest owns this car: pass real damage on to them (crashes they work out themselves)
    if (this.remoteDriven) { if (source !== undefined && net) net.send({ t: 'vdmg', id: net.idOf(this), a: amount }); return; }
    this.health -= amount;
    if (this.health <= 0 && this.burnTimer < 0) {
      this.health = 0;
      this.burnTimer = 3.5 + Math.random() * 1.5;
    }
    if (source === 'player' && this.ai && this.ai.onAttacked) this.ai.onAttacked();
  }

  update(dt) {
    const game = this.game, world = game.world, s = this.spec;
    const c = this.dead || this.sinking > 0 ? { throttle: 0, steer: 0, handbrake: 1 } : this.ctl;
    const ground = world.groundHeight(this.x, this.z, this.y);
    this.grounded = this.y <= ground + 0.08;
    const fx = Math.sin(this.h), fz = Math.cos(this.h), rx = -fz, rz = fx;
    let vf = this.vx * fx + this.vz * fz;
    let vr = this.vx * rx + this.vz * rz;
    const healthFactor = this.health < this.maxHealth * 0.25 ? 0.6 : 1;
    if (this.grounded) {
      this.airTime = 0;
      if (c.throttle > 0) {
        if (vf < -1) vf += s.brake * dt * c.throttle;
        else vf += s.accel * healthFactor * c.throttle * dt * Math.max(0, 1 - Math.max(0, vf) / s.maxSpeed);
      } else if (c.throttle < 0) {
        if (vf > 1) vf -= s.brake * dt * -c.throttle;
        else vf -= s.accel * 0.6 * -c.throttle * dt * Math.max(0, 1 - Math.max(0, -vf) / (s.maxSpeed * 0.3));
      } else {
        vf -= Math.sign(vf) * Math.min(Math.abs(vf), 2.2 * dt);
      }
      if (c.handbrake) vf -= Math.sign(vf) * Math.min(Math.abs(vf), 9 * dt);
      // gravity pulls you down hills
      const hl = s.len * 0.5;
      const slope = (world.groundHeight(this.x + fx * hl, this.z + fz * hl, this.y) - world.groundHeight(this.x - fx * hl, this.z - fz * hl, this.y)) / s.len;
      if (Math.abs(slope) < 1.2) { vf -= 9.8 * slope * dt * 0.85; this.slope = slope; }
      const wet = game.weather ? 1 - game.weather.rain * 0.22 : 1;
      const grip = (c.handbrake ? s.grip * 0.16 : s.grip * (Math.abs(vr) > 7 ? 0.55 : 1)) * wet;
      vr -= vr * Math.min(1, grip * dt);
      const speedF = Math.min(1, Math.abs(vf) / s.maxSpeed);
      const target = c.steer * s.steer * (1 - 0.6 * speedF);
      this.steerAngle += (target - this.steerAngle) * Math.min(1, 10 * dt);
      let yaw = (vf * Math.tan(this.steerAngle)) / (s.len * 0.6);
      if (c.handbrake && Math.abs(vf) > 5) yaw *= 1.4;
      this.h += (yaw + this.spin) * dt;
    } else {
      this.airTime += dt;
      this.h += this.spin * dt;
      this.vy -= 22 * dt;
    }
    this.spin *= Math.exp(-3.5 * dt);
    this.vx = fx * vf + rx * vr;
    this.vz = fz * vf + rz * vr;
    this.forwardSpeed = vf;
    this.lateralSpeed = vr;
    this.x += this.vx * dt;
    this.z += this.vz * dt;

    const g2 = world.groundHeight(this.x, this.z, this.y);
    const sg = world.smoothGround(this.x, this.z, this.y);
    if (this.grounded) {
      const vNew = this.lastSG == null ? 0 : (sg - this.lastSG) / Math.max(dt, 1e-3);
      // leave the ground when it falls away faster than gravity can pull us down (crests, ramp lips)
      if (g2 < ground - 0.35 || (this.vy - vNew) / Math.max(dt, 1e-3) > 26) {
        this.vy -= 22 * dt;
        this.y += this.vy * dt;
        if (this.y < g2) this.y = g2;
      } else {
        this.vy = Math.max(-25, Math.min(18, vNew));
        this.y = g2;
      }
    } else {
      this.y += this.vy * dt;
      if (this.y <= g2) {
        if (this.vy < -9) {
          this.damage((-this.vy - 9) * 25);
          game.audio && game.audio.crash(Math.min(1, -this.vy / 20), this);
        }
        this.y = g2; this.vy = 0;
      }
    }

    this.lastSG = this.y <= g2 + 0.05 ? sg : null;
    // water
    if (world.isWater(this.x, this.z) && this.y < WATER_Y + 0.3) {
      this.sinking += dt;
      this.vx *= Math.exp(-2 * dt); this.vz *= Math.exp(-2 * dt);
      if (this.sinking > 0.1 && !this.splashed) { this.splashed = true; game.effects.splash(this.x, WATER_Y, this.z); }
      if (this.sinking > 4 && !this.dead) { this.dead = true; this.health = 0; }
    }

    // fire / explosion
    if (this.burnTimer >= 0 && !this.dead) {
      this.burnTimer -= dt;
      this.smokeT -= dt;
      if (this.smokeT < 0) { this.smokeT = 0.05; game.effects.fire(this.x + rand(-0.5, 0.5), this.y + 1, this.z + rand(-0.5, 0.5)); }
      if (this.burnTimer <= 0) this.explode();
    } else if (!this.dead && this.health < this.maxHealth * 0.3) {
      this.smokeT -= dt;
      if (this.smokeT < 0) {
        this.smokeT = this.health < this.maxHealth * 0.15 ? 0.08 : 0.18;
        const fx2 = Math.sin(this.h) * s.len * 0.4, fz2 = Math.cos(this.h) * s.len * 0.4;
        game.effects.smoke(this.x + fx2, this.y + s.hgt * 0.6, this.z + fz2, this.health < this.maxHealth * 0.15 ? 0.25 : 0.6);
      }
    }
    this.syncModel(dt);
  }

  explode() {
    if (this.dead && this.exploded) return;
    this.dead = true; this.exploded = true; this.health = 0; this.burnTimer = -1;
    for (const m of this.parts.paintMeshes) m.material = M.burnt;
    this.vy = 7; this.y += 0.1; this.spin += rand(-2, 2);
    this.game.explosion(this.x, this.y + 0.8, this.z, 8, 220, this.lastAttacker || null, this);
    // nobody walks away from that
    if (this.driver && this.driver.npc && !this.driver.dead) this.driver.damage(9999, this.lastAttacker || null, this.x, this.z, 'explosion');
  }

  syncModel(dt) {
    const g = this.model;
    g.position.set(this.x, this.y, this.z);
    g.rotation.order = 'YXZ';
    g.rotation.y = this.h;
    // tilt with the road surface (hills, ramps, freeway banks)
    if (this.grounded) {
      const w = this.game.world, s = this.spec;
      const fx = Math.sin(this.h), fz = Math.cos(this.h), rx = -fz, rz = fx;
      const hf = w.groundHeight(this.x + fx * s.len * 0.45, this.z + fz * s.len * 0.45, this.y), hb = w.groundHeight(this.x - fx * s.len * 0.45, this.z - fz * s.len * 0.45, this.y);
      const hr = w.groundHeight(this.x + rx * s.wid * 0.45, this.z + rz * s.wid * 0.45, this.y), hl = w.groundHeight(this.x - rx * s.wid * 0.45, this.z - rz * s.wid * 0.45, this.y);
      const tp = Math.abs(hf - hb) < 2 ? -Math.atan2(hf - hb, s.len * 0.9) : 0;
      const tr = Math.abs(hr - hl) < 1 ? Math.atan2(hr - hl, s.wid * 0.9) : 0;
      this.tiltP = (this.tiltP || 0) + (tp - (this.tiltP || 0)) * Math.min(1, dt * 12 || 1);
      this.tiltR = (this.tiltR || 0) + (tr - (this.tiltR || 0)) * Math.min(1, dt * 12 || 1);
    } else {
      this.tiltP = (this.tiltP || 0) * 0.98; this.tiltR = (this.tiltR || 0) * 0.98;
    }
    g.rotation.x = this.tiltP || 0;
    g.rotation.z = this.tiltR || 0;
    const body = this.parts.body;
    const roll = clamp((this.lateralSpeed || 0) * 0.012, -0.08, 0.08);
    const pitch = this.grounded ? clamp(-(this.ctl.throttle || 0) * 0.02, -0.04, 0.04) : clamp(-this.vy * 0.025, -0.35, 0.35);
    body.rotation.z = THREE.MathUtils.lerp(body.rotation.z, roll, Math.min(1, dt * 6));
    body.rotation.x = THREE.MathUtils.lerp(body.rotation.x, pitch, Math.min(1, dt * 5));
    if (this.sinking > 0) g.rotation.x = Math.min(0.4, this.sinking * 0.1);
    const spinAmt = ((this.forwardSpeed || 0) * dt) / 0.36;
    for (const w of this.parts.wheels) w.rotation.x += spinAmt;
    for (const p of this.parts.frontPivots) p.rotation.y = this.steerAngle;
    const braking = !this.dead && ((this.ctl.throttle < 0 && this.forwardSpeed > 0.5) || this.ctl.handbrake);
    for (const t of this.parts.tails) t.scale.setScalar(braking ? 1.4 : 1);
    if (this.parts.lightbar) {
      const on = this.sirenOn && !this.dead;
      const ph = Math.floor(performance.now() / 160) % 2;
      this.parts.lightbar.r.material = on && ph ? M.red : M.off;
      this.parts.lightbar.b.material = on && !ph ? M.blue : M.off;
    }
    this.glow.visible = !this.dead && this.game.nightFactor > 0.35 && (this.driver != null);
  }

  // Collision against static world. Returns impact speed.
  collideStatic() {
    const world = this.game.world;
    let maxImpact = 0;
    for (const c of this.circles()) {
      const cand = world.query(c.x, c.z, c.r + 0.2);
      for (const col of cand) {
        if (col.maxY < this.y + 0.3 || col.minY > this.y + this.spec.hgt) continue;
        const res = circleVsAABB(c.x, c.z, c.r, col);
        if (!res) continue;
        if (col.type === 'lamp' && this.speed > 7) {
          world.knockLamp(col.lamp, this.vx, this.vz);
          this.vx *= 0.82; this.vz *= 0.82;
          this.game.audio && this.game.audio.crash(0.4, this);
          if (this.driver === 'player' || this.remoteDriven) this.game.police.crime('property', this.x, this.z);
          continue;
        }
        this.x += res.nx * res.pen; this.z += res.nz * res.pen;
        c.x += res.nx * res.pen; c.z += res.nz * res.pen;
        const vn = this.vx * res.nx + this.vz * res.nz;
        if (vn < 0) {
          const jx = -vn * res.nx * 1.3, jz = -vn * res.nz * 1.3;
          this.vx += jx; this.vz += jz;
          // tangential friction
          this.vx *= 0.97; this.vz *= 0.97;
          this.spin += (c.oz * jx - c.ox * jz) * 0.06;
          maxImpact = Math.max(maxImpact, -vn);
        }
      }
    }
    if (maxImpact > 4) this.onImpact(maxImpact);
    return maxImpact;
  }

  onImpact(imp, scale = 1) {
    const now = this.game.time;
    this.damage(imp * imp * 0.4 * scale);
    if (now - this.lastCrash > 0.25) {
      this.lastCrash = now;
      this.game.audio && this.game.audio.crash(Math.min(1, imp / 25), this);
      if (imp > 8) this.game.effects.sparks(this.x, this.y + 0.6, this.z, Math.min(20, imp | 0));
      if (this.driver === 'player') this.game.camShake(Math.min(0.6, imp * 0.02));
    }
  }

  remove() {
    this.game.scene.remove(this.model);
    this.removed = true;
  }
}

// pairwise vehicle collisions
export function collideVehicles(list, game) {
  for (let i = 0; i < list.length; i++) {
    const A = list[i];
    for (let j = i + 1; j < list.length; j++) {
      const B = list[j];
      const dx = A.x - B.x, dz = A.z - B.z;
      const rr = A.radius + B.radius;
      if (dx * dx + dz * dz > rr * rr) continue;
      if (Math.abs(A.y - B.y) > 2) continue;
      const ca = A.circles(), cb = B.circles();
      let done = false;
      for (const a of ca) {
        for (const b of cb) {
          const ddx = a.x - b.x, ddz = a.z - b.z;
          const d = Math.hypot(ddx, ddz);
          const rs = a.r + b.r;
          if (d >= rs || d < 1e-4) continue;
          const nx = ddx / d, nz = ddz / d, pen = rs - d;
          const mA = A.spec.mass * (A.dead ? 1.5 : 1), mB = B.spec.mass * (B.dead ? 1.5 : 1);
          const tA = mB / (mA + mB), tB = mA / (mA + mB);
          A.x += nx * pen * tA; A.z += nz * pen * tA;
          B.x -= nx * pen * tB; B.z -= nz * pen * tB;
          const rel = (A.vx - B.vx) * nx + (A.vz - B.vz) * nz;
          if (rel < 0) {
            const jImp = (-(1 + 0.25) * rel) / (1 / mA + 1 / mB);
            A.vx += (nx * jImp) / mA; A.vz += (nz * jImp) / mA;
            B.vx -= (nx * jImp) / mB; B.vz -= (nz * jImp) / mB;
            A.spin += ((a.oz * nx - a.ox * nz) * jImp) / mA * 0.05;
            B.spin -= ((b.oz * nx - b.ox * nz) * jImp) / mB * 0.05;
            const imp = -rel;
            if (imp > 3) {
              const isP = (v) => v.driver === 'player' || v.remoteDriven;
              const involvesPlayer = isP(A) || isP(B);
              const sc = involvesPlayer ? 1 : 0.4;
              A.onImpact(imp * Math.sqrt(mB / mA) * 0.8, sc);
              B.onImpact(imp * Math.sqrt(mA / mB) * 0.8, sc);
              if (involvesPlayer) {
                const other = isP(A) ? B : A;
                other.lastAttacker = 'player';
                if (other.ai && other.ai.onRammed) other.ai.onRammed(imp, true);
                if (other.type === 'police' && imp > 6) game.police.crime('copcar', other.x, other.z);
              }
              if (A.ai && A.ai.onRammed && !isP(B)) A.ai.onRammed(imp * 0.3);
              if (B.ai && B.ai.onRammed && !isP(A)) B.ai.onRammed(imp * 0.3);
            }
          }
          done = true;
          break;
        }
        if (done) break;
      }
    }
  }
}
