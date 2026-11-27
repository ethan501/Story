import { clamp } from './utils.js';

// Circle (x,z,r) vs axis-aligned box on XZ. Returns push-out normal + depth or null.
export function circleVsAABB(x, z, r, b) {
  const cx = clamp(x, b.minX, b.maxX);
  const cz = clamp(z, b.minZ, b.maxZ);
  const dx = x - cx, dz = z - cz;
  const d2 = dx * dx + dz * dz;
  if (d2 > r * r) return null;
  if (d2 > 1e-8) {
    const d = Math.sqrt(d2);
    return { nx: dx / d, nz: dz / d, pen: r - d };
  }
  // center inside box: push out along the shallowest axis
  const l = x - b.minX, rr = b.maxX - x, t = z - b.minZ, bt = b.maxZ - z;
  const m = Math.min(l, rr, t, bt);
  if (m === l) return { nx: -1, nz: 0, pen: l + r };
  if (m === rr) return { nx: 1, nz: 0, pen: rr + r };
  if (m === t) return { nx: 0, nz: -1, pen: t + r };
  return { nx: 0, nz: 1, pen: bt + r };
}

// Ray vs 3D AABB (slab method). Returns distance t or Infinity.
export function rayAABB(ox, oy, oz, dx, dy, dz, minX, minY, minZ, maxX, maxY, maxZ, maxT) {
  let tmin = 0, tmax = maxT;
  if (Math.abs(dx) < 1e-9) { if (ox < minX || ox > maxX) return Infinity; }
  else {
    let t1 = (minX - ox) / dx, t2 = (maxX - ox) / dx;
    if (t1 > t2) { const s = t1; t1 = t2; t2 = s; }
    tmin = Math.max(tmin, t1); tmax = Math.min(tmax, t2);
    if (tmin > tmax) return Infinity;
  }
  if (Math.abs(dy) < 1e-9) { if (oy < minY || oy > maxY) return Infinity; }
  else {
    let t1 = (minY - oy) / dy, t2 = (maxY - oy) / dy;
    if (t1 > t2) { const s = t1; t1 = t2; t2 = s; }
    tmin = Math.max(tmin, t1); tmax = Math.min(tmax, t2);
    if (tmin > tmax) return Infinity;
  }
  if (Math.abs(dz) < 1e-9) { if (oz < minZ || oz > maxZ) return Infinity; }
  else {
    let t1 = (minZ - oz) / dz, t2 = (maxZ - oz) / dz;
    if (t1 > t2) { const s = t1; t1 = t2; t2 = s; }
    tmin = Math.max(tmin, t1); tmax = Math.min(tmax, t2);
    if (tmin > tmax) return Infinity;
  }
  return tmin;
}

export function raySphere(ox, oy, oz, dx, dy, dz, cx, cy, cz, r, maxT) {
  const lx = cx - ox, ly = cy - oy, lz = cz - oz;
  const tca = lx * dx + ly * dy + lz * dz;
  if (tca < 0) return Infinity;
  const d2 = lx * lx + ly * ly + lz * lz - tca * tca;
  if (d2 > r * r) return Infinity;
  const thc = Math.sqrt(r * r - d2);
  const t = tca - thc;
  if (t > maxT) return Infinity;
  return t < 0 ? 0 : t;
}

// Ray vs oriented box (vehicle). heading h, half extents hw (x), hh (y), hl (z), base at y.
export function rayOBB(ox, oy, oz, dx, dy, dz, px, py, pz, h, hw, hh, hl, maxT) {
  const c = Math.cos(h), s = Math.sin(h);
  // world -> local: rotate by -h around Y. local forward z = (sin h, cos h)
  const rx = ox - px, rz = oz - pz;
  const lox = rx * c - rz * s;
  const loz = rx * s + rz * c;
  const ldx = dx * c - dz * s;
  const ldz = dx * s + dz * c;
  return rayAABB(lox, oy - py, loz, ldx, dy, ldz, -hw, 0, -hl, hw, hh * 2, hl, maxT);
}

// Circle vs oriented rectangle on XZ (for player/peds vs cars). Returns push normal or null.
export function circleVsOBB(x, z, r, px, pz, h, hw, hl) {
  const c = Math.cos(h), s = Math.sin(h);
  const rx = x - px, rz = z - pz;
  const lx = rx * c - rz * s;
  const lz = rx * s + rz * c;
  const res = circleVsAABB(lx, lz, r, { minX: -hw, maxX: hw, minZ: -hl, maxZ: hl });
  if (!res) return null;
  // local normal -> world: rotate by +h
  const wnx = res.nx * c + res.nz * s;
  const wnz = -res.nx * s + res.nz * c;
  return { nx: wnx, nz: wnz, pen: res.pen, lx, lz };
}
