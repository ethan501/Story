import * as THREE from 'three';
import { mulberry32, clamp } from './utils.js';
import { rayAABB } from './physics.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import {
  makeFacade, makeShopfront, makeWaterNormal, makeAdAtlas, makeBrickFacade, makeChainLink, makeFreewayTexture, makeRunwayTexture, makeRoadSegTexture, makeAsphaltTexture,
  makeWindowTextures, makeRoadTexture, makeConcreteTexture, makeGrassTexture,
  makeSandTexture, makeWoodTexture, makeGlowTexture,
} from './textures.js';

export const CELL = 80;
export const ROAD = 16;
export const N = 12; // blocks per side
export const HALF = (N * CELL) / 2; // 480
export const SIDEWALK = 4;
export const CURB = 0.15;
export const LAND = HALF + 40; // 520
export const WATER_Y = -1.1;

// Irregular grid: big suburban blocks at the edges, tight blocks downtown.
const BLOCK_SIZES = [100, 92, 84, 76, 64, 60, 60, 64, 76, 84, 92, 108];
export const RC = [-HALF];
for (const b of BLOCK_SIZES) RC.push(RC[RC.length - 1] + b);
export const AVENUES = new Set([3, 6, 9]);
export const roadW = (i) => (AVENUES.has(i) ? 24 : 16);
export const MEDIAN = 1.2; // half-width of the planted median on avenues
export const roadCoord = (i) => RC[Math.max(0, Math.min(N, i))];
// index of the nearest road line to a coordinate
export function nearestIdx(v) {
  let best = 0, bd = Infinity;
  for (let i = 0; i <= N; i++) { const d = Math.abs(v - RC[i]); if (d < bd) { bd = d; best = i; } }
  return best;
}
// index of the block a coordinate falls in (-1 / N when outside the grid)
export function blockIdx(v) {
  if (v < RC[0]) return -1;
  for (let i = 0; i < N; i++) if (v < RC[i + 1]) return i;
  return N;
}
// lanes (offsets from the centreline) that traffic uses on road i
export const lanesFor = (i) => (AVENUES.has(i) ? [3.2, 7.2] : [2.2]);
// Solano International: its own island south of the city, joined by a causeway.
export const AIRPORT = { minX: -400, maxX: 400, minZ: 590, maxZ: 840 };
export const CAUSEWAY = { minX: -10, maxX: 10, minZ: 520, maxZ: 590 };
const inRect = (r, x, z) => x >= r.minX && x <= r.maxX && z >= r.minZ && z <= r.maxZ;
export function blockBounds(bx, bz) {
  return {
    x0: roadCoord(bx) + roadW(bx) / 2, x1: roadCoord(bx + 1) - roadW(bx + 1) / 2,
    z0: roadCoord(bz) + roadW(bz) / 2, z1: roadCoord(bz + 1) - roadW(bz + 1) / 2,
  };
}

const PARKS = new Set(['7,9', '4,6', '9,1', '5,0', '1,4']);
const PARKING = new Set(['8,4', '6,10']);

export function districtOf(bx, bz) {
  const k = bx + ',' + bz;
  if (k === '2,2') return 'observatory';
  if (k === '6,5') return 'plaza';
  if (k === '8,8') return 'arena';
  if (k === '2,10') return 'court';
  if (PARKS.has(k)) return 'park';
  if (PARKING.has(k)) return 'parking';
  if (bx >= 10 && bz >= 6) return 'industrial';
  if (bx >= 10) return 'beach';
  if (bx >= 4 && bx <= 7 && bz >= 3 && bz <= 7) return 'downtown';
  if (bx <= 4 && bz <= 3) return 'rich';
  if (bx <= 3 && bz >= 8) return 'hood';
  if (bx <= 3) return 'residential';
  return 'midtown';
}

export const DISTRICT_NAMES = {
  downtown: 'Downtown', midtown: 'Midtown', residential: 'West Palms', beach: 'Coral Beach',
  industrial: 'The Docks', park: 'Park', parking: 'Midtown', rich: 'Vista Heights', hood: 'Southside',
  observatory: 'Vista Heights', plaza: 'Solano Plaza', arena: 'Midtown', court: 'Southside',
};

// ---------------------------------------------------------------- terrain
// Hills of Vista Heights in the north-west; flat everywhere else.
const smooth = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const bump = (x, z, cx, cz, h, r) => { const d = Math.hypot(x - cx, z - cz) / r; return d >= 1 ? 0 : h * (0.5 + 0.5 * Math.cos(Math.PI * d)); };
function rawTerrain(x, z) {
  if (x > -60 || z > -60 || x < -500 || z < -500) return 0;
  const w = smooth(-486, -430, x) * smooth(-486, -430, z) * (1 - smooth(-150, -84, x)) * (1 - smooth(-150, -84, z));
  if (w <= 0) return 0;
  const h = bump(x, z, -285, -300, 34, 230) + bump(x, z, -390, -170, 12, 130) + bump(x, z, -165, -390, 10, 130);
  return h * w;
}
// Intersections on the hills are levelled off (like San Francisco), so fast cars catch air.
export function terrainH(x, z) {
  const h = rawTerrain(x, z);
  if (h === 0) return 0;
  const nx = RC[nearestIdx(x)], nz = RC[nearestIdx(z)];
  const d = Math.max(Math.abs(x - nx), Math.abs(z - nz));
  if (d > 30) return h;
  const hn = rawTerrain(nx, nz);
  // ease intersections towards level over 30m so roads crest smoothly instead of kinking
  const t = d < 8 ? 1 : 0.5 + 0.5 * Math.cos(Math.PI * (d - 8) / 22);
  return h + (hn - h) * t * 0.85;
}

// ---------------------------------------------------------------- freeway
// Elevated ring road around the island over the coastal strip. Dips to ground level mid-way along each side.
export const FWY = { D: 504, R: 46, half: 7, top: 9.5 };
// signed distance (metres) from the freeway centreline (rounded square)
export function fwyLateral(x, z) {
  const k = FWY.D - FWY.R;
  const qx = Math.abs(x) - k, qz = Math.abs(z) - k;
  const ox = Math.max(qx, 0), oz = Math.max(qz, 0);
  return Math.hypot(ox, oz) + Math.min(Math.max(qx, qz), 0) - FWY.R;
}
export function fwyDeckY(x, z) {
  const t = Math.abs(x) > Math.abs(z) ? Math.abs(z) : Math.abs(x); // distance from the middle of this side
  return CURB + 0.08 + (FWY.top - CURB - 0.08) * smooth(24, 120, t);
}

// Simple geometry accumulator: boxes, quads, triangles with UV + vertex colour.
class GeoBuilder {
  constructor() { this.pos = []; this.nor = []; this.uv = []; this.col = []; this.idx = []; this.lift = 0; }
  get count() { return this.pos.length / 3; }
  face(bl, R, U, color, uv) {
    // bl: bottom-left corner, R: right vector, U: up vector (seen from outside)
    const nx = R[1] * U[2] - R[2] * U[1];
    const ny = R[2] * U[0] - R[0] * U[2];
    const nz = R[0] * U[1] - R[1] * U[0];
    const l = Math.hypot(nx, ny, nz) || 1;
    const b = this.count;
    const pts = [
      bl,
      [bl[0] + R[0], bl[1] + R[1], bl[2] + R[2]],
      [bl[0] + R[0] + U[0], bl[1] + R[1] + U[1], bl[2] + R[2] + U[2]],
      [bl[0] + U[0], bl[1] + U[1], bl[2] + U[2]],
    ];
    const uvs = uv || [0.01, 0.01, 0.01, 0.01, 0.01, 0.01, 0.01, 0.01];
    for (let i = 0; i < 4; i++) {
      this.pos.push(pts[i][0], pts[i][1] + this.lift, pts[i][2]);
      this.nor.push(nx / l, ny / l, nz / l);
      this.col.push(color.r, color.g, color.b);
      this.uv.push(uvs[i * 2], uvs[i * 2 + 1]);
    }
    this.idx.push(b, b + 1, b + 2, b, b + 2, b + 3);
  }
  tri(a, b2, c, color) {
    const ux = b2[0] - a[0], uy = b2[1] - a[1], uz = b2[2] - a[2];
    const vx = c[0] - a[0], vy = c[1] - a[1], vz = c[2] - a[2];
    const nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx;
    const l = Math.hypot(nx, ny, nz) || 1;
    const b = this.count;
    for (const p of [a, b2, c]) {
      this.pos.push(p[0], p[1] + this.lift, p[2]);
      this.nor.push(nx / l, ny / l, nz / l);
      this.col.push(color.r, color.g, color.b);
      this.uv.push(0.01, 0.01);
    }
    this.idx.push(b, b + 1, b + 2);
  }
  // windows: null = plain, or {su, sv, ou, ov} metres-per-tile scale + offsets
  box(x0, x1, y0, y1, z0, z1, color, win, top = true) {
    const dx = x1 - x0, dy = y1 - y0, dz = z1 - z0;
    const uvFor = (len) => {
      if (!win) return null;
      const u0 = win.ou, u1 = win.ou + len / win.su;
      const v0 = win.ov, v1 = win.ov + dy / win.sv;
      return [u0, v0, u1, v0, u1, v1, u0, v1];
    };
    this.face([x1, y0, z1], [0, 0, -dz], [0, dy, 0], color, uvFor(dz));
    this.face([x0, y0, z0], [0, 0, dz], [0, dy, 0], color, uvFor(dz));
    this.face([x0, y0, z1], [dx, 0, 0], [0, dy, 0], color, uvFor(dx));
    this.face([x1, y0, z0], [-dx, 0, 0], [0, dy, 0], color, uvFor(dx));
    if (top) this.face([x0, y1, z1], [dx, 0, 0], [0, 0, -dz], color, null);
  }
  // flat horizontal quad (top facing) with tiled UV
  plane(x0, x1, z0, z1, y, color, tile = 0) {
    const uv = tile ? [x0 / tile, -z1 / tile, x1 / tile, -z1 / tile, x1 / tile, -z0 / tile, x0 / tile, -z0 / tile] : null;
    this.face([x0, y, z1], [x1 - x0, 0, 0], [0, 0, -(z1 - z0)], color, uv);
  }
  // pitched roof with ridge along X or Z
  roof(x0, x1, z0, z1, y, h, color, alongX) {
    if (alongX) {
      const zm = (z0 + z1) / 2;
      this.face([x0, y, z1], [x1 - x0, 0, 0], [0, h, zm - z1], color);
      this.face([x1, y, z0], [x0 - x1, 0, 0], [0, h, zm - z0], color);
      this.tri([x0, y, z0], [x0, y, z1], [x0, y + h, zm], color);
      this.tri([x1, y, z1], [x1, y, z0], [x1, y + h, zm], color);
    } else {
      const xm = (x0 + x1) / 2;
      this.face([x1, y, z1], [0, 0, z0 - z1], [xm - x1, h, 0], color);
      this.face([x0, y, z0], [0, 0, z1 - z0], [xm - x0, h, 0], color);
      this.tri([x0, y, z1], [x1, y, z1], [xm, y + h, z1], color);
      this.tri([x1, y, z0], [x0, y, z0], [xm, y + h, z0], color);
    }
  }
  // Horizontal surface that follows the terrain (tessellated only where it isn't flat).
  terrainPlane(x0, x1, z0, z1, yOff, color, tile = 0, step = 4) {
    const flat = terrainH(x0, z0) === 0 && terrainH(x1, z0) === 0 && terrainH(x0, z1) === 0 && terrainH(x1, z1) === 0 && terrainH((x0 + x1) / 2, (z0 + z1) / 2) === 0;
    if (flat) { const l = this.lift; this.lift = 0; this.plane(x0, x1, z0, z1, yOff, color, tile); this.lift = l; return; }
    const nx = Math.max(1, Math.ceil((x1 - x0) / step)), nz = Math.max(1, Math.ceil((z1 - z0) / step));
    const base = this.count;
    for (let j = 0; j <= nz; j++) for (let i = 0; i <= nx; i++) {
      const x = x0 + ((x1 - x0) * i) / nx, z = z0 + ((z1 - z0) * j) / nz;
      const e = 0.6;
      const dx = terrainH(x + e, z) - terrainH(x - e, z), dz = terrainH(x, z + e) - terrainH(x, z - e);
      const n = [-dx, 2 * e, -dz], l = Math.hypot(n[0], n[1], n[2]);
      this.pos.push(x, terrainH(x, z) + yOff, z);
      this.nor.push(n[0] / l, n[1] / l, n[2] / l);
      this.col.push(color.r, color.g, color.b);
      this.uv.push(tile ? x / tile : 0.01, tile ? -z / tile : 0.01);
    }
    for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) {
      const a = base + j * (nx + 1) + i, b = a + 1, c = a + nx + 1, d = c + 1;
      this.idx.push(a, c, b, b, c, d);
    }
  }
  // Quad on the ground with custom UV mapping, tessellated only where the terrain isn't flat.
  groundQuad(x0, x1, z0, z1, yOff, uvFn, color, step = 3) {
    const flat = terrainH(x0, z0) === 0 && terrainH(x1, z0) === 0 && terrainH(x0, z1) === 0 && terrainH(x1, z1) === 0 && terrainH((x0 + x1) / 2, (z0 + z1) / 2) === 0;
    const nx = flat ? 1 : Math.max(1, Math.ceil((x1 - x0) / step)), nz = flat ? 1 : Math.max(1, Math.ceil((z1 - z0) / step));
    const base = this.count;
    for (let j = 0; j <= nz; j++) for (let i = 0; i <= nx; i++) {
      const x = x0 + ((x1 - x0) * i) / nx, z = z0 + ((z1 - z0) * j) / nz;
      const e = 0.6;
      const dx = terrainH(x + e, z) - terrainH(x - e, z), dz = terrainH(x, z + e) - terrainH(x, z - e);
      const n = [-dx, 2 * e, -dz], l = Math.hypot(n[0], n[1], n[2]);
      this.pos.push(x, terrainH(x, z) + yOff, z);
      this.nor.push(n[0] / l, n[1] / l, n[2] / l);
      this.col.push(color.r, color.g, color.b);
      const uv = uvFn(x, z); this.uv.push(uv[0], uv[1]);
    }
    for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) {
      const a = base + j * (nx + 1) + i, b = a + 1, c = a + nx + 1, d = c + 1;
      this.idx.push(a, c, b, b, c, d);
    }
  }
  // Raised slab (sidewalk) following the terrain: top surface + curb faces.
  terrainSlab(x0, x1, z0, z1, top, color) {
    this.terrainPlane(x0, x1, z0, z1, top, color, 0, 3);
    const skirt = (ax, az, bx, bz) => {
      const n = terrainH(ax, az) === 0 && terrainH(bx, bz) === 0 && terrainH((ax + bx) / 2, (az + bz) / 2) === 0 ? 1 : Math.max(1, Math.ceil(Math.hypot(bx - ax, bz - az) / 3));
      for (let k = 0; k < n; k++) {
        const t0 = k / n, t1 = (k + 1) / n;
        const xa = ax + (bx - ax) * t0, za = az + (bz - az) * t0, xb = ax + (bx - ax) * t1, zb = az + (bz - az) * t1;
        const ya = terrainH(xa, za), yb = terrainH(xb, zb);
        const b = this.count;
        const nx = zb - za, nz = -(xb - xa), l = Math.hypot(nx, nz) || 1;
        for (const [x, y, z] of [[xa, ya - 0.3, za], [xb, yb - 0.3, zb], [xb, yb + top, zb], [xa, ya + top, za]]) {
          this.pos.push(x, y, z); this.nor.push(nx / l, 0, nz / l); this.col.push(color.r, color.g, color.b); this.uv.push(0.01, 0.01);
        }
        this.idx.push(b, b + 1, b + 2, b, b + 2, b + 3);
      }
    };
    skirt(x0, z1, x1, z1); skirt(x1, z0, x0, z0); skirt(x1, z1, x1, z0); skirt(x0, z0, x0, z1);
  }
  build() {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(this.pos, 3));
    g.setAttribute('normal', new THREE.Float32BufferAttribute(this.nor, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(this.uv, 2));
    g.setAttribute('color', new THREE.Float32BufferAttribute(this.col, 3));
    g.setIndex(this.idx);
    g.computeBoundingSphere();
    return g;
  }
}

const C = (hex) => new THREE.Color(hex);
// Pull flat overlays (roads, paint, runway) towards the camera in the depth buffer so they
// never flicker against the ground underneath at grazing angles.
function decal(mat, level = 1) { mat.polygonOffset = true; mat.polygonOffsetFactor = -level; mat.polygonOffsetUnits = -level * 2; return mat; }

export class World {
  constructor(scene, quality = 'high') {
    this.scene = scene;
    this.quality = quality;
    this.colliders = [];
    this.gridSize = 20;
    this.grid = new Map();
    this.stamp = 0;
    this.ramps = [];
    this.piers = [];
    this.parkedSpots = [];
    this.lamps = [];
    this.locations = {};
    this.packages = [];
    this.stuntJumps = [];
    this.neonMats = [];
    this.lightPools = null;
    this.mapCanvas = null;
    this.rnd = mulberry32(20261127);
    this.build();
  }

  // ---------- spatial grid ----------
  addCollider(c) {
    c.minY = c.minY || 0;
    c.alive = true;
    this.colliders.push(c);
    const g = this.gridSize;
    const i0 = Math.floor(c.minX / g), i1 = Math.floor(c.maxX / g);
    const j0 = Math.floor(c.minZ / g), j1 = Math.floor(c.maxZ / g);
    for (let i = i0; i <= i1; i++) for (let j = j0; j <= j1; j++) {
      const k = i * 10007 + j;
      let cell = this.grid.get(k);
      if (!cell) { cell = []; this.grid.set(k, cell); }
      cell.push(c);
    }
    return c;
  }
  query(x, z, r, out = []) {
    out.length = 0;
    const g = this.gridSize;
    const st = ++this.stamp;
    const i0 = Math.floor((x - r) / g), i1 = Math.floor((x + r) / g);
    const j0 = Math.floor((z - r) / g), j1 = Math.floor((z + r) / g);
    for (let i = i0; i <= i1; i++) for (let j = j0; j <= j1; j++) {
      const cell = this.grid.get(i * 10007 + j);
      if (!cell) continue;
      for (const c of cell) {
        if (c._st === st || !c.alive) continue;
        c._st = st;
        out.push(c);
      }
    }
    return out;
  }
  // Ray vs static colliders using a 2D DDA over the grid. Returns {t, collider} or null.
  raycast(ox, oy, oz, dx, dy, dz, maxT, skipThin = false) {
    const g = this.gridSize;
    let i = Math.floor(ox / g), j = Math.floor(oz / g);
    const stepI = dx > 0 ? 1 : -1, stepJ = dz > 0 ? 1 : -1;
    const tDeltaI = Math.abs(dx) > 1e-9 ? Math.abs(g / dx) : Infinity;
    const tDeltaJ = Math.abs(dz) > 1e-9 ? Math.abs(g / dz) : Infinity;
    let tMaxI = Math.abs(dx) > 1e-9 ? ((dx > 0 ? (i + 1) * g - ox : ox - i * g) / Math.abs(dx)) : Infinity;
    let tMaxJ = Math.abs(dz) > 1e-9 ? ((dz > 0 ? (j + 1) * g - oz : oz - j * g) / Math.abs(dz)) : Infinity;
    const st = ++this.stamp;
    let best = Infinity, bestC = null;
    let t = 0;
    for (let iter = 0; iter < 200 && t <= maxT; iter++) {
      const cell = this.grid.get(i * 10007 + j);
      if (cell) {
        for (const c of cell) {
          if (c._st === st || !c.alive) continue;
          c._st = st;
          if (skipThin && (c.type === 'lamp' || c.type === 'tree' || c.type === 'pole')) continue;
          const h = rayAABB(ox, oy, oz, dx, dy, dz, c.minX, c.minY, c.minZ, c.maxX, c.maxY, c.maxZ, maxT);
          if (h < best) { best = h; bestC = c; }
        }
      }
      if (best <= Math.min(tMaxI, tMaxJ)) break;
      if (tMaxI < tMaxJ) { t = tMaxI; tMaxI += tDeltaI; i += stepI; }
      else { t = tMaxJ; tMaxJ += tDeltaJ; j += stepJ; }
    }
    // ground plane
    if (dy < -1e-6) {
      const tg = (this.groundHeight(ox, oz) - oy) / dy;
      if (tg >= 0 && tg < best && tg <= maxT) { best = tg; bestC = { ground: true }; }
    }
    return best <= maxT ? { t: best, collider: bestC } : null;
  }
  lineOfSight(ax, ay, az, bx, by, bz) {
    const dx = bx - ax, dy = by - ay, dz = bz - az;
    const L = Math.hypot(dx, dy, dz);
    if (L < 0.01) return true;
    // hills block the view
    if ((ax < -60 && az < -60) || (bx < -60 && bz < -60)) {
      for (let k = 1; k < 8; k++) {
        const t = k / 8, x = ax + dx * t, z = az + dz * t;
        if (ay + dy * t < terrainH(x, z) + 0.2) return false;
      }
    }
    const hit = this.raycast(ax, ay, az, dx / L, dy / L, dz / L, L);
    if (!hit) return true;
    return hit.t > L - 0.5;
  }

  // ---------- terrain queries ----------
  isWater(x, z) {
    if (Math.abs(x) <= LAND && Math.abs(z) <= LAND) return false;
    if (inRect(AIRPORT, x, z) || inRect(CAUSEWAY, x, z)) return false;
    if (x > LAND && x <= 580 && z >= -LAND && z <= 0) return false; // beach
    for (const p of this.piers) if (x >= p.minX && x <= p.maxX && z >= p.minZ && z <= p.maxZ) return false;
    return true;
  }
  isRoad(x, z) {
    if (Math.abs(x) > HALF + ROAD / 2 || Math.abs(z) > HALF + ROAD / 2) return false;
    const i = nearestIdx(x), j = nearestIdx(z);
    const dx = Math.abs(x - RC[i]), dz = Math.abs(z - RC[j]);
    const onX = dx < roadW(i) / 2, onZ = dz < roadW(j) / 2;
    if (!onX && !onZ) return false;
    // planted medians on avenues (outside intersections) are not road
    if (onX && !onZ && AVENUES.has(i) && dx < MEDIAN) return false;
    if (onZ && !onX && AVENUES.has(j) && dz < MEDIAN) return false;
    return true;
  }
  // y: the height of whoever is asking. Elevated surfaces only count when you're up near them.
  groundHeight(x, z, y = 0.5) {
    let h;
    if (this.isWater(x, z)) {
      h = -4;
      for (const p of this.piers) if (x >= p.minX && x <= p.maxX && z >= p.minZ && z <= p.maxZ) h = 0.4;
    } else if (this.isRoad(x, z)) h = terrainH(x, z);
    else h = terrainH(x, z) + CURB;
    this._curb = h > terrainH(x, z) + 0.1 && !this.isRoad(x, z) && h - terrainH(x, z) < CURB + 0.01 ? CURB : 0;
    if (Math.abs(fwyLateral(x, z)) <= FWY.half + 0.6) {
      const d = fwyDeckY(x, z);
      if (d <= y + 1.6 && d > h) { h = d; this._curb = 0; }
    }
    for (const r of this.ramps) {
      const rx = x - r.x, rz = z - r.z;
      const u = rx * r.dx + rz * r.dz;
      const v = -rx * r.dz + rz * r.dx;
      if (u >= 0 && u <= r.len && Math.abs(v) <= r.w / 2) {
        const rh = CURB + (r.h * u) / r.len;
        if (rh > h) { h = rh; this._curb = 0; }
      }
    }
    return h;
  }
  // Ground height ignoring the sidewalk curb step (used for vertical velocity).
  smoothGround(x, z, y) { const h = this.groundHeight(x, z, y); return h - (this._curb || 0); }
  nearestNode(x, z) { return { i: nearestIdx(x), j: nearestIdx(z) }; }
  nodePos(i, j) { return { x: roadCoord(i), z: roadCoord(j) }; }
  // nearest point on a road centreline (for spawning)
  nearestRoadPoint(x, z) {
    const ix = RC[nearestIdx(x)];
    const iz = RC[nearestIdx(z)];
    const cx = clamp(x, -HALF, HALF), cz = clamp(z, -HALF, HALF);
    if (Math.abs(x - ix) < Math.abs(z - iz)) return { x: ix, z: cz, axis: 'z' };
    return { x: cx, z: iz, axis: 'x' };
  }
  districtAt(x, z) {
    if (Math.abs(fwyLateral(x, z)) < 8) return 'Solano Freeway';
    if (inRect(AIRPORT, x, z)) return 'Solano International';
    if (inRect(CAUSEWAY, x, z)) return 'Airport Causeway';
    if (this.isWater(x, z)) return 'Port Solano Bay';
    const bx = blockIdx(x), bz = blockIdx(z);
    if (bx < 0 || bz < 0 || bx >= N || bz >= N) return x > HALF ? (z < 0 ? 'Coral Beach' : 'The Docks') : 'Island Edge';
    return DISTRICT_NAMES[districtOf(bx, bz)];
  }

  // ---------- build ----------
  build() {
    const tex = makeWindowTextures();
    this.windowTex = tex;
    const rnd = this.rnd;
    const scene = this.scene;

    const bld = new GeoBuilder();      // punched-window facades
    const gls = new GeoBuilder();      // glass curtain-wall towers
    const shop = new GeoBuilder();     // ground-floor storefronts
    const ads = new GeoBuilder();      // billboard faces
    this.props = { bench: [], bin: [], hydrant: [], shelter: [] };
    const plain = new GeoBuilder();    // untextured props, roofs
    const walk = new GeoBuilder();     // sidewalks (concrete)
    const grass = new GeoBuilder();
    const sand = new GeoBuilder();
    const neon = new GeoBuilder();
    const wood = new GeoBuilder();
    const water = new GeoBuilder();    // pools/ponds
    const brick = new GeoBuilder();    // Southside brick walk-ups
    const villa = new GeoBuilder();    // Vista Heights glass walls
    const fence = new GeoBuilder();    // chain-link (alpha texture)
    const builders = [bld, gls, shop, ads, plain, walk, grass, sand, neon, wood, water, brick, villa, fence];
    const setLift = (v) => { for (const b of builders) b.lift = v; };
    const baseMax = (x0, x1, z0, z1) => Math.max(terrainH(x0, z0), terrainH(x1, z0), terrainH(x0, z1), terrainH(x1, z1), terrainH((x0 + x1) / 2, (z0 + z1) / 2));
    const baseAt = (x0, x1, z0, z1) => Math.min(terrainH(x0, z0), terrainH(x1, z0), terrainH(x0, z1), terrainH(x1, z1), terrainH((x0 + x1) / 2, (z0 + z1) / 2));
    this.landmarks = [];

    this.trees = [];
    this.palms = [];

    const addBuildingCollider = (x0, x1, z0, z1, h) => this.addCollider({ minX: x0, maxX: x1, minZ: z0, maxZ: z1, maxY: h + bld.lift, minY: bld.lift - 3, type: 'building' });

    const pastel = ['#f4d6c6', '#f7e7b4', '#c9e4de', '#f2c6d8', '#d9d4f2', '#fff1e0', '#bfe3f2'];
    const office = ['#c8ccd2', '#a9b4c2', '#d6d1c4', '#9fb1bd', '#e0dcd2', '#b7c2c9', '#8d9aa6', '#c2b49c'];
    const glass = ['#7fa3c0', '#6d8fb0', '#8fb7c9', '#5f7d99', '#9ab0c4', '#4f6f8f'];
    const houseCols = ['#e8d8c0', '#f0e6d2', '#d6c4a8', '#f3dfc1', '#cfd8dc', '#e7c9b0', '#f6efe0'];
    const roofCols = ['#8a3b2e', '#6b4a3a', '#4f5b66', '#9a5a3c', '#5c3d2e'];
    const neonCols = ['#ff2e88', '#20e3ff', '#ffe03a', '#9d4dff', '#3dff8a', '#ff7a1a'];
    const pick = (a) => a[Math.floor(rnd() * a.length)];
    const winFor = (su = 24, sv = 25.6) => ({ su, sv, ou: Math.floor(rnd() * 8) / 8, ov: Math.floor(rnd() * 8) / 8 });

    const awningCols = ['#b8322a', '#1f6b4a', '#24497a', '#d9a21b', '#e8e1d0', '#7a2a4a', '#2c2c2c'];
    // ground-floor shops on every face + some awnings
    const shopfront = (x0, x1, z0, z1) => {
      const e = 0.04, h0 = 0.15, h1 = 4.4, white = C('#ffffff');
      const uv = (len) => { const o = Math.floor(rnd() * 4); return [o, 0, o + len / 6, 0, o + len / 6, 1, o, 1]; };
      const dx = x1 - x0, dz = z1 - z0, hh = h1 - h0;
      shop.face([x0, h0, z1 + e], [dx, 0, 0], [0, hh, 0], white, uv(dx));
      shop.face([x1, h0, z0 - e], [-dx, 0, 0], [0, hh, 0], white, uv(dx));
      shop.face([x1 + e, h0, z1], [0, 0, -dz], [0, hh, 0], white, uv(dz));
      shop.face([x0 - e, h0, z0], [0, 0, dz], [0, hh, 0], white, uv(dz));
      // ledge above the shops
      plain.box(x0 - 0.25, x1 + 0.25, h1, h1 + 0.35, z0 - 0.25, z1 + 0.25, C('#d8d2c6'));
      for (let side = 0; side < 4; side++) {
        if (rnd() < 0.45) continue;
        const ac = C(pick(awningCols));
        const a0 = 3.3, a1 = 3.6, out = 1.6;
        const L = side < 2 ? dx : dz;
        const n = Math.max(1, Math.floor(L / 7));
        for (let k = 0; k < n; k++) {
          if (rnd() < 0.3) continue;
          const s0 = 0.6 + (k * L) / n, s1 = (k + 1) * L / n - 0.6;
          if (side === 0) plain.box(x0 + s0, x0 + s1, a0, a1, z1, z1 + out, ac);
          if (side === 1) plain.box(x0 + s0, x0 + s1, a0, a1, z0 - out, z0, ac);
          if (side === 2) plain.box(x1, x1 + out, a0, a1, z0 + s0, z0 + s1, ac);
          if (side === 3) plain.box(x0 - out, x0, a0, a1, z0 + s0, z0 + s1, ac);
        }
      }
    };
    const tower = (x0, x1, z0, z1, h, style) => {
      const isGlass = style === 'glass';
      const B = isGlass ? gls : bld;
      const col = C(isGlass ? pick(glass) : pick(office));
      const w = winFor(isGlass ? 18 : 24, isGlass ? 22 : 25.6);
      shopfront(x0, x1, z0, z1);
      if (h > 50 && rnd() < 0.7) {
        // podium + setback tower
        const ph = 8 + rnd() * 6;
        bld.box(x0, x1, 0, ph, z0, z1, C(pick(office)), winFor());
        const inset = Math.min((x1 - x0), (z1 - z0)) * (0.12 + rnd() * 0.12);
        B.box(x0 + inset, x1 - inset, ph, h, z0 + inset, z1 - inset, col, w);
        if (rnd() < 0.5) {
          const i2 = inset + (x1 - x0) * 0.12;
          B.box(x0 + i2, x1 - i2, h, h + h * 0.12, z0 + i2, z1 - i2, col, w);
          h = h * 1.12;
        }
        addBuildingCollider(x0, x1, z0, z1, h);
        // roof details
        const cx = (x0 + x1) / 2, cz = (z0 + z1) / 2;
        plain.box(cx - 3, cx + 3, h, h + 3, cz - 3, cz + 3, C('#777'));
        if (rnd() < 0.5) plain.box(cx - 0.3, cx + 0.3, h + 3, h + 16 + rnd() * 10, cz - 0.3, cz + 0.3, C('#aaa'));
      } else {
        B.box(x0, x1, 0, h, z0, z1, col, w);
        addBuildingCollider(x0, x1, z0, z1, h);
        // parapet + AC units
        plain.box(x0, x1, h, h + 0.8, z0, z0 + 0.4, C('#888'));
        plain.box(x0, x1, h, h + 0.8, z1 - 0.4, z1, C('#888'));
        for (let k = 0; k < 2; k++) {
          const ax = x0 + 2 + rnd() * (x1 - x0 - 5), az = z0 + 2 + rnd() * (z1 - z0 - 5);
          plain.box(ax, ax + 2, h, h + 1.4, az, az + 2, C('#9a9a9a'));
        }
      }
      // rooftop billboard
      if (h < 70 && h > 10 && rnd() < 0.3) {
        const cell = Math.floor(rnd() * 6), u0 = (cell % 3) / 3, v0 = Math.floor(cell / 3) / 2;
        const uv = [u0, 1 - v0 - 0.5, u0 + 1 / 3, 1 - v0 - 0.5, u0 + 1 / 3, 1 - v0, u0, 1 - v0];
        const bw = Math.min(14, (x1 - x0) * 0.8), bh = bw / 2, by = h + 3;
        const cx = (x0 + x1) / 2, cz = (z0 + z1) / 2;
        const white = C('#ffffff');
        if (rnd() < 0.5) {
          const zf = rnd() < 0.5 ? z1 - 1 : z0 + 1, dir = zf > cz ? 1 : -1;
          ads.face(dir > 0 ? [cx - bw / 2, by, zf + 0.06] : [cx + bw / 2, by, zf - 0.06], [dir * bw, 0, 0], [0, bh, 0], white, uv);
          plain.box(cx - bw / 2, cx + bw / 2, by, by + bh, zf - 0.05 * dir - 0.05, zf - 0.05 * dir + 0.05, C('#30343a'));
          for (const px of [cx - bw / 3, cx + bw / 3]) plain.box(px - 0.15, px + 0.15, h, by, zf - 0.15, zf + 0.15, C('#4a4f55'));
        } else {
          const xf = rnd() < 0.5 ? x1 - 1 : x0 + 1, dir = xf > cx ? 1 : -1;
          ads.face(dir > 0 ? [xf + 0.06, by, cz + bw / 2] : [xf - 0.06, by, cz - bw / 2], [0, 0, -dir * bw], [0, bh, 0], white, uv);
          plain.box(xf - 0.05, xf + 0.05, by, by + bh, cz - bw / 2, cz + bw / 2, C('#30343a'));
          for (const pz of [cz - bw / 3, cz + bw / 3]) plain.box(xf - 0.15, xf + 0.15, h, by, pz - 0.15, pz + 0.15, C('#4a4f55'));
        }
      }
      // neon strip near the base or top
      if ((style === 'neon' || rnd() < 0.25) && h < 120) {
        const nc = C(pick(neonCols));
        const y = 4 + rnd() * Math.min(h - 6, 12);
        const side = Math.floor(rnd() * 4);
        const t = 0.25;
        if (side === 0) neon.box(x0 + 2, x1 - 2, y, y + 0.7, z1, z1 + t, nc);
        if (side === 1) neon.box(x0 + 2, x1 - 2, y, y + 0.7, z0 - t, z0, nc);
        if (side === 2) neon.box(x1, x1 + t, y, y + 0.7, z0 + 2, z1 - 2, nc);
        if (side === 3) neon.box(x0 - t, x0, y, y + 0.7, z0 + 2, z1 - 2, nc);
      }
      return h;
    };

    const house = (px0, px1, pz0, pz1) => {
      const w = 10 + rnd() * 5, d = 9 + rnd() * 4;
      const cx = (px0 + px1) / 2 + (rnd() - 0.5) * 4, cz = (pz0 + pz1) / 2 + (rnd() - 0.5) * 4;
      const x0 = cx - w / 2, x1 = cx + w / 2, z0 = cz - d / 2, z1 = cz + d / 2;
      const floors = rnd() < 0.35 ? 2 : 1;
      const h = floors * 3.4;
      const col = C(pick(houseCols));
      setLift(baseMax(x0, x1, z0, z1));
      plain.box(x0 - 0.3, x1 + 0.3, -8, CURB + 0.1, z0 - 0.3, z1 + 0.3, C('#8d8478'));
      bld.box(x0, x1, CURB, h, z0, z1, col, { su: w / 2 * 8 / 2.2, sv: 3.4 * 8, ou: 0, ov: 0.25 }, false);
      const alongX = w > d;
      plain.roof(x0 - 0.5, x1 + 0.5, z0 - 0.5, z1 + 0.5, h, 2 + rnd() * 1.2, C(pick(roofCols)), alongX);
      // flat underside of roof overhang to hide gaps
      plain.face([x0 - 0.5, h, z0 - 0.5], [x1 - x0 + 1, 0, 0], [0, 0, z1 - z0 + 1], C('#555'));
      addBuildingCollider(x0, x1, z0, z1, h + 2);
      // door
      plain.box(cx - 0.6, cx + 0.6, CURB, 2.3, z1, z1 + 0.08, C('#5a3a28'));
      // pool sometimes
      if (rnd() < 0.3) {
        const pxa = clamp(cx - 3, px0 + 1, px1 - 7), pza = clamp(z0 - 7, pz0 + 1, pz1 - 5);
        if (pza + 4 < z0 - 0.5) water.plane(pxa, pxa + 6, pza, pza + 4, CURB + 0.03, C('#3fc6e0'));
      }
      // yard trees
      if (rnd() < 0.8) this.trees.push({ x: px0 + 2.5, z: pz0 + 2.5, s: 0.8 + rnd() * 0.6 });
      if (rnd() < 0.5) this.trees.push({ x: px1 - 2.5, z: pz1 - 2.5, s: 0.8 + rnd() * 0.6 });
      setLift(0);
    };

    const warehouse = (x0, x1, z0, z1) => {
      const h = 9 + rnd() * 6;
      const col = C(pick(['#8c7b6b', '#6f7d86', '#9b8e74', '#7d6b5d', '#5f6b72']));
      bld.box(x0, x1, 0, h, z0, z1, col, { su: 60, sv: 60, ou: 0.01, ov: 0.01 });
      plain.roof(x0, x1, z0, z1, h, 2.5, C('#6a6a6a'), (x1 - x0) > (z1 - z0));
      addBuildingCollider(x0, x1, z0, z1, h + 2);
      // big roll door
      const cx = (x0 + x1) / 2;
      plain.box(cx - 3, cx + 3, 0, 5, z1, z1 + 0.1, C('#3d4247'));
    };

    const containers = (x0, x1, z0, z1) => {
      const cc = ['#b03a2e', '#2e6db0', '#2eb05a', '#d4a020', '#6b6b6b', '#c4552b'];
      for (let x = x0; x + 12.5 < x1; x += 13.5) {
        for (let z = z0; z + 2.6 < z1; z += 3.6) {
          if (rnd() < 0.3) continue;
          const stack = 1 + Math.floor(rnd() * 3);
          for (let s = 0; s < stack; s++) plain.box(x, x + 12, CURB + s * 2.6, CURB + (s + 1) * 2.6, z, z + 2.5, C(pick(cc)));
          this.addCollider({ minX: x, maxX: x + 12, minZ: z, maxZ: z + 2.5, maxY: CURB + stack * 2.6, type: 'container' });
        }
      }
    };

    // ---- Southside: brick walk-ups with fire escapes, water tanks, graffiti ----
    const brickCols = ['#b0624a', '#9a5040', '#c07a5a', '#8a4a3a', '#a86a50', '#7d5a4a'];
    const walkup = (x0, x1, z0, z1) => {
      const floors = 3 + Math.floor(rnd() * 2);
      const h = floors * 3.2 + 0.6;
      brick.box(x0, x1, 0, h, z0, z1, C(pick(brickCols)), { su: 22, sv: 25.6, ou: Math.floor(rnd() * 8) / 8, ov: 0 });
      addBuildingCollider(x0, x1, z0, z1, h);
      plain.box(x0 - 0.15, x1 + 0.15, h, h + 0.6, z0 - 0.15, z1 + 0.15, C('#6b5a50')); // cornice
      // fire escape on a street-facing side
      const side = Math.floor(rnd() * 4), dark = C('#2a2c2e');
      for (let f = 1; f < floors; f++) {
        const y = f * 3.2;
        const mid = rnd() < 0.5 ? 0.3 : 0.6;
        if (side < 2) {
          const zf = side === 0 ? z1 : z0 - 1.2, cx = x0 + (x1 - x0) * mid;
          plain.box(cx - 3, cx + 3, y, y + 0.1, zf, zf + 1.2, dark);
          plain.box(cx - 3, cx + 3, y + 0.95, y + 1.0, zf + (side === 0 ? 1.15 : 0), zf + (side === 0 ? 1.2 : 0.05), dark);
          plain.box(cx + 2.95, cx + 3, y - 3.2, y + 1, zf + 0.55, zf + 0.65, dark);
        } else {
          const xf = side === 2 ? x1 : x0 - 1.2, cz = z0 + (z1 - z0) * mid;
          plain.box(xf, xf + 1.2, y, y + 0.1, cz - 3, cz + 3, dark);
          plain.box(xf + (side === 2 ? 1.15 : 0), xf + (side === 2 ? 1.2 : 0.05), y + 0.95, y + 1.0, cz - 3, cz + 3, dark);
          plain.box(xf + 0.55, xf + 0.65, y - 3.2, y + 1, cz + 2.95, cz + 3, dark);
        }
      }
      // rooftop water tank
      if (rnd() < 0.6) {
        const tx = x0 + 3 + rnd() * (x1 - x0 - 6), tz = z0 + 3 + rnd() * (z1 - z0 - 6);
        for (const [ox, oz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) plain.box(tx + ox * 0.9 - 0.08, tx + ox * 0.9 + 0.08, h, h + 2.2, tz + oz * 0.9 - 0.08, tz + oz * 0.9 + 0.08, C('#3a3330'));
        this.landmarks.push({ kind: 'tank', x: tx, y: h + 2.2 + brick.lift, z: tz });
      }
      // corner store at street level sometimes
      if (rnd() < 0.35) shopfront(x0, x1, z0, z1);
    };
    const shack = (x0, x1, z0, z1) => {
      const w = 8 + rnd() * 3, d = 8 + rnd() * 2;
      const cx = (x0 + x1) / 2 + (rnd() - 0.5) * 3, cz = (z0 + z1) / 2 + (rnd() - 0.5) * 3;
      const col = C(pick(['#a89a7c', '#8c9a8a', '#b8a58a', '#9a8a90', '#a0a8b0']));
      bld.box(cx - w / 2, cx + w / 2, CURB, 3.4, cz - d / 2, cz + d / 2, col, { su: w * 1.8, sv: 27.2, ou: 0, ov: 0.25 }, false);
      plain.roof(cx - w / 2 - 0.4, cx + w / 2 + 0.4, cz - d / 2 - 0.4, cz + d / 2 + 0.4, 3.4, 1.4, C('#55504a'), w > d);
      addBuildingCollider(cx - w / 2, cx + w / 2, cz - d / 2, cz + d / 2, 5);
      chainFence(x0 + 0.5, x1 - 0.5, z0 + 0.5, z1 - 0.5);
    };
    const chainFence = (x0, x1, z0, z1, gapSide = 1) => {
      const H = 1.9, white = C('#ffffff');
      const side = (ax, az, bx, bz) => {
        const L = Math.hypot(bx - ax, bz - az);
        fence.face([ax, CURB, az], [bx - ax, 0, bz - az], [0, H, 0], white, [0, 0, L / 2, 0, L / 2, 1, 0, 1]);
        fence.face([bx, CURB, bz], [ax - bx, 0, az - bz], [0, H, 0], white, [0, 0, L / 2, 0, L / 2, 1, 0, 1]);
        this.addCollider({ minX: Math.min(ax, bx) - 0.05, maxX: Math.max(ax, bx) + 0.05, minZ: Math.min(az, bz) - 0.05, maxZ: Math.max(az, bz) + 0.05, maxY: H + 0.2, type: 'fence' });
      };
      const gm = (x0 + x1) / 2;
      if (gapSide === 1) { side(x0, z1, gm - 2, z1); side(gm + 2, z1, x1, z1); } else side(x0, z1, x1, z1);
      side(x1, z1, x1, z0); side(x1, z0, x0, z0); side(x0, z0, x0, z1);
    };
    const junkCar = (x, z, rot) => {
      const L = 4.4, W = 1.8, ca = Math.cos(rot), sa = Math.sin(rot);
      const cx0 = x - (Math.abs(ca) * W + Math.abs(sa) * L) / 2, cx1 = x + (Math.abs(ca) * W + Math.abs(sa) * L) / 2;
      const cz0 = z - (Math.abs(sa) * W + Math.abs(ca) * L) / 2, cz1 = z + (Math.abs(sa) * W + Math.abs(ca) * L) / 2;
      plain.box(cx0, cx1, CURB + 0.1, CURB + 0.75, cz0, cz1, C(pick(['#5a3a2a', '#3a3a3a', '#6a5a3a'])));
      plain.box(cx0 + 0.3, cx1 - 0.3, CURB + 0.75, CURB + 1.3, cz0 + 0.5, cz1 - 0.8, C('#2a2624'));
      this.addCollider({ minX: cx0, maxX: cx1, minZ: cz0, maxZ: cz1, maxY: CURB + 1.3, type: 'prop' });
    };

    // ---- everyday city buildings ----
    const signs = [];
    const brandCols = ['#e8322a', '#1f6fd6', '#16a35a', '#f2a81a', '#7a3ad6'];
    const gasStation = (x0, x1, z0, z1) => {
      walk.plane(x0, x1, z0, z1, CURB + 0.01, C('#9c9a94'));
      const cx = (x0 + x1) / 2, cz = (z0 + z1) / 2 + 2;
      const brand = C(pick(brandCols));
      // canopy on pillars
      plain.box(cx - 11, cx + 11, 5.2, 6.0, cz - 7, cz + 7, C('#f2f2f2'));
      neon.box(cx - 11.05, cx + 11.05, 5.4, 5.9, cz - 7.05, cz + 7.05, brand);
      for (const [px, pz] of [[-8, -4], [8, -4], [-8, 4], [8, 4]]) {
        plain.box(cx + px - 0.3, cx + px + 0.3, CURB, 5.2, cz + pz - 0.3, cz + pz + 0.3, C('#d8d8d8'));
        this.addCollider({ minX: cx + px - 0.3, maxX: cx + px + 0.3, minZ: cz + pz - 0.3, maxZ: cz + pz + 0.3, maxY: 5.2, type: 'pole' });
      }
      for (const px of [-5, 5]) {
        plain.box(cx + px - 0.9, cx + px + 0.9, CURB, CURB + 0.25, cz - 3.5, cz + 3.5, C('#cfcac0'));
        for (const pz of [-1.8, 1.8]) plain.box(cx + px - 0.4, cx + px + 0.4, CURB + 0.25, 2.0, cz + pz - 0.3, cz + pz + 0.3, brand);
        this.addCollider({ minX: cx + px - 0.9, maxX: cx + px + 0.9, minZ: cz - 3.5, maxZ: cz + 3.5, maxY: 2, type: 'prop' });
      }
      // kiosk shop at the back
      const sx0 = x0 + 4, sx1 = x1 - 4, sz0 = z0 + 2, sz1 = z0 + 10;
      plain.box(sx0, sx1, CURB, 4.5, sz0, sz1, C('#e8e4dc'));
      neon.box(sx0, sx1, 3.6, 4.0, sz1, sz1 + 0.1, brand);
      shop.face([sx0, CURB, sz1 + 0.04], [sx1 - sx0, 0, 0], [0, 3.3, 0], C('#ffffff'), [0, 0, (sx1 - sx0) / 6, 0, (sx1 - sx0) / 6, 1, 0, 1]);
      addBuildingCollider(sx0, sx1, sz0, sz1, 4.5);
      // price pylon
      const py = { x: x1 - 3, z: z1 - 3 };
      plain.box(py.x - 0.3, py.x + 0.3, CURB, 7, py.z - 0.3, py.z + 0.3, C('#555'));
      signs.push({ text: 'GAS', sub: '$4.19', x: py.x, y: 8.5, z: py.z, w: 3.2, h: 3, col: brand.getStyle(), face: 'both' });
      this.addCollider({ minX: py.x - 0.3, maxX: py.x + 0.3, minZ: py.z - 0.3, maxZ: py.z + 0.3, maxY: 10, type: 'pole' });
    };
    const stripMall = (x0, x1, z0, z1, frontZ1 = true) => {
      walk.plane(x0, x1, z0, z1, CURB + 0.01, C('#6e6e72'));
      const d = 14;
      const bz0 = frontZ1 ? z0 + 1 : z1 - 1 - d, bz1 = bz0 + d;
      const col = C(pick(['#e8dcc8', '#d8c8b0', '#f0e8dc', '#cfd6dc']));
      plain.box(x0 + 1, x1 - 1, CURB, 6.5, bz0, bz1, col);
      const fz = frontZ1 ? bz1 : bz0;
      const dir = frontZ1 ? 1 : -1;
      const L = x1 - x0 - 2;
      shop.face(dir > 0 ? [x0 + 1, CURB, fz + 0.04] : [x1 - 1, CURB, fz - 0.04], [dir * L, 0, 0], [0, 4.2, 0], C('#ffffff'), [0, 0, L / 6, 0, L / 6, 1, 0, 1]);
      const n = Math.floor(L / 9);
      for (let k = 0; k < n; k++) {
        const ax = x0 + 1.5 + k * (L / n), bx2 = ax + L / n - 1;
        neon.box(ax, bx2, 4.6, 5.5, fz - (dir > 0 ? 0 : 0.15), fz + (dir > 0 ? 0.15 : 0), C(pick(neonCols)));
      }
      plain.box(x0 + 1, x1 - 1, 6.5, 7.2, fz - (dir > 0 ? 0 : 1.5), fz + (dir > 0 ? 1.5 : 0), C('#b8b0a0')); // canopy
      addBuildingCollider(x0 + 1, x1 - 1, bz0, bz1, 6.5);
      // parking in front
      const pz = frontZ1 ? bz1 + 9 : bz0 - 9;
      for (let x = x0 + 4; x < x1 - 3; x += 3.2) {
        plain.box(x - 0.05, x + 0.05, CURB + 0.01, CURB + 0.02, pz - 2.6, pz + 2.6, C('#eee'));
        if (rnd() < 0.4) this.parkedSpots.push({ x: x + 1.6, z: pz, h: frontZ1 ? Math.PI : 0 });
      }
      signs.push({ text: pick(['PALM PLAZA', 'BAYSIDE CENTER', 'SUNSET MALL', 'CORAL COURT']), sub: '', x: x1 - 3, y: 9, z: frontZ1 ? z1 - 2 : z0 + 2, w: 6, h: 2.2, col: '#1d3b6e', face: 'both' });
      plain.box(x1 - 3.2, x1 - 2.8, CURB, 8, (frontZ1 ? z1 - 2 : z0 + 2) - 0.2, (frontZ1 ? z1 - 2 : z0 + 2) + 0.2, C('#555'));
    };
    const garage = (x0, x1, z0, z1) => {
      const levels = 4 + Math.floor(rnd() * 3), lh = 3.2;
      const col = C('#bdb8ae');
      for (let l = 0; l <= levels; l++) {
        const y = l * lh;
        plain.box(x0, x1, y + (l ? 0 : CURB), y + 0.35 + (l ? 0 : CURB), z0, z1, col); // deck slab
        if (l) {
          // low parapet walls with gaps
          plain.box(x0, x1, y + 0.35, y + 1.2, z0, z0 + 0.3, C('#cfcac0'));
          plain.box(x0, x1, y + 0.35, y + 1.2, z1 - 0.3, z1, C('#cfcac0'));
          plain.box(x0, x0 + 0.3, y + 0.35, y + 1.2, z0, z1, C('#cfcac0'));
          plain.box(x1 - 0.3, x1, y + 0.35, y + 1.2, z0, z1, C('#cfcac0'));
        }
      }
      for (let x = x0 + 0.3; x < x1; x += 8) for (let z = z0 + 0.3; z < z1; z += 8) plain.box(x, x + 0.6, CURB, levels * lh, z, z + 0.6, C('#a8a399'));
      neon.box(x0 + 2, x0 + 9, levels * lh - 2.2, levels * lh - 0.8, z1, z1 + 0.15, C('#3dd6ff'));
      addBuildingCollider(x0, x1, z0, z1, levels * lh + 1.2);
      // a few cars on the top deck
      for (let k = 0; k < 4; k++) this.landmarks.push({ kind: 'deckCar', x: x0 + 4 + rnd() * (x1 - x0 - 8), y: levels * lh + 0.35, z: z0 + 4 + rnd() * (z1 - z0 - 8), h: rnd() < 0.5 ? 0 : Math.PI });
    };
    const motel = (x0, x1, z0, z1) => {
      walk.plane(x0, x1, z0, z1, CURB + 0.01, C('#7a7672'));
      const col = C(pick(['#e8c8a0', '#d8e0d0', '#f0d0c0', '#c8d8e8']));
      const bz0 = z0 + 1, bz1 = z0 + 10;
      plain.box(x0 + 1, x1 - 1, CURB, 6.8, bz0, bz1, col);
      plain.box(x0 + 1, x1 - 1, 3.3, 3.55, bz1, bz1 + 2, C('#b8b2a8')); // walkway
      plain.box(x0 + 1, x1 - 1, 3.55, 4.5, bz1 + 1.9, bz1 + 2, C('#ececec')); // railing
      plain.box(x0 + 1, x1 - 1, 6.8, 7.3, bz0 - 0.3, bz1 + 2.3, C('#7a3a2a'));
      for (let x = x0 + 3; x < x1 - 2; x += 4.5) for (const y of [CURB, 3.55]) {
        plain.box(x, x + 1.1, y, y + 2.2, bz1, bz1 + 0.05, C(pick(['#2f5f8f', '#8f2f2f', '#2f7f5f'])));
        plain.box(x + 1.6, x + 3.1, y + 1.0, y + 2.0, bz1, bz1 + 0.05, C('#203040'));
      }
      addBuildingCollider(x0 + 1, x1 - 1, bz0, bz1, 7.3);
      for (let x = x0 + 4; x < x1 - 3; x += 3.2) if (rnd() < 0.45) this.parkedSpots.push({ x, z: bz1 + 7, h: Math.PI, types: [['sedan', 40], ['compact', 30], ['van', 15], ['muscle', 15]] });
      signs.push({ text: 'MOTEL', sub: pick(['VACANCY', 'NO VACANCY', 'WEEKLY RATES']), x: x1 - 4, y: 9.5, z: z1 - 3, w: 5, h: 3, col: '#c8142a', face: 'both' });
      plain.box(x1 - 4.2, x1 - 3.8, CURB, 8, z1 - 3.2, z1 - 2.8, C('#555'));
      this.addCollider({ minX: x1 - 4.3, maxX: x1 - 3.7, minZ: z1 - 3.3, maxZ: z1 - 2.7, maxY: 11, type: 'pole' });
    };
    this.signs = signs;

    // ---- Vista Heights: hillside villas ----
    const villaCols = ['#f4f1ea', '#ece6dc', '#f7f7f5', '#e6e0d4', '#d9d4cc'];
    const mansion = (x0, x1, z0, z1, faceSide) => {
      const W = x1 - x0, D = z1 - z0;
      const cx = (x0 + x1) / 2, cz = (z0 + z1) / 2;
      // hedge wall (follows the slope) with a gate gap on the street side
      const hedge = C('#2f5a2a'), hh = 2.2;
      const hw = (a0, a1, b0, b1) => { setLift(0); plain.terrainSlab(a0, a1, b0, b1, hh, hedge); this.addCollider({ minX: a0, maxX: a1, minZ: b0, maxZ: b1, maxY: hh + baseMax(a0, a1, b0, b1), minY: baseAt(a0, a1, b0, b1) - 3, type: 'fence' }); };
      hw(x0, cx - 4, z1 - 0.8, z1); hw(cx + 4, x1, z1 - 0.8, z1);
      hw(x0, x1, z0, z0 + 0.8); hw(x0, x0 + 0.8, z0, z1); hw(x1 - 0.8, x1, z0, z1);
      // the house sits on a terrace levelled to the highest point of its footprint
      setLift(baseMax(x0 + 3, x1 - 3, z0 + 3, z1 - 3));
      plain.box(x0 + 3, x1 - 3, -16, CURB + 0.2, z0 + 3, z1 - 3, C('#cfc6b6'));
      // main volume: two stacked, offset white boxes with glass walls
      const col = C(pick(villaCols));
      const ax0 = x0 + 8, ax1 = x0 + 8 + W * 0.5, az0 = z0 + 7, az1 = z0 + 7 + D * 0.42;
      plain.box(ax0, ax1, CURB, 4.2, az0, az1, col);
      villa.box(ax0 + 0.6, ax1 - 0.6, CURB, 4.0, az1, az1 + 0.06, C('#ffffff'), { su: 4, sv: 4, ou: 0, ov: 0 }, false);
      const bx0 = ax0 + W * 0.18, bx1 = Math.min(x1 - 6, bx0 + W * 0.5), bz0 = az0 - 1, bz1 = az1 + 3;
      plain.box(bx0, bx1, 4.2, 7.6, bz0, bz1, col);
      villa.box(bx0 + 0.6, bx1 - 0.6, 4.4, 7.4, bz1, bz1 + 0.06, C('#ffffff'), { su: 4, sv: 4, ou: 0, ov: 0 }, false);
      plain.box(bx0 - 0.8, bx1 + 0.8, 7.6, 7.85, bz0 - 0.8, bz1 + 1.6, C('#e8e4dc')); // roof slab overhang
      plain.box(ax0 - 0.6, ax1 + 0.6, 4.2, 4.4, az1, az1 + 2.4, C('#e8e4dc')); // terrace canopy
      addBuildingCollider(ax0, ax1, az0, az1, 4.4);
      addBuildingCollider(bx0, bx1, bz0, bz1, 7.9);
      // garage + driveway with a nice car
      const gx0 = x1 - 16, gz0 = z0 + 7;
      plain.box(gx0, gx0 + 9, CURB, 3.4, gz0, gz0 + 7, col);
      plain.box(gx0 + 1, gx0 + 8, CURB, 2.8, gz0 + 7, gz0 + 7.05, C('#3a3f45'));
      addBuildingCollider(gx0, gx0 + 9, gz0, gz0 + 7, 3.4);
      wood.box(cx - 3, cx + 3, CURB - 0.1, CURB + 0.02, gz0 + 7, z1 - 1, C('#9a9590'));
      this.parkedSpots.push({ x: gx0 + 4.5, z: gz0 + 11, h: 0, types: [['sports', 40], ['suv', 30], ['muscle', 20], ['sedan', 10]] });
      // infinity pool and deck
      const px0 = ax0, pz0 = az1 + 4;
      wood.box(px0 - 1.5, px0 + 16, CURB, CURB + 0.25, pz0 - 1.5, pz0 + 8.5, C('#ffffff'));
      water.plane(px0, px0 + 14.5, pz0, pz0 + 7, CURB + 0.27, C('#36d0f0'));
      this.landmarks.push({ kind: 'poolLight', x: px0 + 7, y: CURB + 0.3 + water.lift, z: pz0 + 3.5 });
      // palms and loungers
      for (let k = 0; k < 4; k++) this.palms.push({ x: x0 + 3 + rnd() * (W - 6), z: z0 + 2.5 + (k % 2) * (D - 5), s: 0.9 + rnd() * 0.4 });
      for (let k = 0; k < 3; k++) plain.box(px0 + 2 + k * 3, px0 + 3.2 + k * 3, CURB + 0.25, CURB + 0.6, pz0 + 7.6, pz0 + 9.4, C('#f2f2f2'));
      setLift(0);
    };

    // ---- blocks ----
    for (let bx = 0; bx < N; bx++) {
      for (let bz = 0; bz < N; bz++) {
        const b = blockBounds(bx, bz);
        const dist = districtOf(bx, bz);
        const lx0 = b.x0 + SIDEWALK, lx1 = b.x1 - SIDEWALK, lz0 = b.z0 + SIDEWALK, lz1 = b.z1 - SIDEWALK;
        // sidewalk ring (follows the hills)
        const sw = C(dist === 'hood' || dist === 'court' ? '#a49c90' : '#bdb8ae');
        walk.terrainSlab(b.x0, b.x1, b.z0, b.z0 + SIDEWALK, CURB, sw);
        walk.terrainSlab(b.x0, b.x1, b.z1 - SIDEWALK, b.z1, CURB, sw);
        walk.terrainSlab(b.x0, b.x0 + SIDEWALK, lz0, lz1, CURB, sw);
        walk.terrainSlab(b.x1 - SIDEWALK, b.x1, lz0, lz1, CURB, sw);
        const base = baseAt(lx0, lx1, lz0, lz1);

        if (dist === 'park') {
          grass.terrainPlane(lx0, lx1, lz0, lz1, CURB, C('#ffffff'), 8);
          setLift(base);
          walk.plane(lx0, lx1, (lz0 + lz1) / 2 - 1.5, (lz0 + lz1) / 2 + 1.5, CURB + 0.02, C('#d8cfc0'));
          walk.plane((lx0 + lx1) / 2 - 1.5, (lx0 + lx1) / 2 + 1.5, lz0, lz1, CURB + 0.02, C('#d8cfc0'));
          const qx = rnd() < 0.5 ? lx0 + 6 : (lx0 + lx1) / 2 + 6, qz = rnd() < 0.5 ? lz0 + 6 : (lz0 + lz1) / 2 + 6;
          water.plane(qx, qx + 14, qz, qz + 12, CURB + 0.03, C('#3a8fb0'));
          const cx = (lx0 + lx1) / 2, cz = (lz0 + lz1) / 2;
          plain.box(cx - 3, cx + 3, CURB, CURB + 0.7, cz - 3, cz + 3, C('#cfcac0'));
          water.plane(cx - 2.6, cx + 2.6, cz - 2.6, cz + 2.6, CURB + 0.72, C('#58c0e0'));
          plain.box(cx - 0.4, cx + 0.4, CURB, CURB + 2.5, cz - 0.4, cz + 0.4, C('#cfcac0'));
          this.addCollider({ minX: cx - 3, maxX: cx + 3, minZ: cz - 3, maxZ: cz + 3, maxY: CURB + 0.9 + base, type: 'prop' });
          setLift(0);
          for (let k = 0; k < 18; k++) {
            const tx = lx0 + 2 + rnd() * (lx1 - lx0 - 4), tz = lz0 + 2 + rnd() * (lz1 - lz0 - 4);
            if (Math.abs(tx - cx) < 3 || Math.abs(tz - cz) < 3) continue;
            if (tx > qx - 1 && tx < qx + 15 && tz > qz - 1 && tz < qz + 13) continue;
            this.trees.push({ x: tx, z: tz, s: 1 + rnd() * 0.8 });
          }
        } else if (dist === 'parking') {
          walk.plane(lx0, lx1, lz0, lz1, CURB + 0.01, C('#7d7d80'));
          for (let row = 0; row < 3; row++) {
            const z = lz0 + 9 + row * 17;
            for (let k = 0; k < 9; k++) {
              const x = lx0 + 4 + k * 5.6;
              plain.box(x - 2.5, x - 2.4, CURB + 0.02, CURB + 0.03, z - 3, z + 3, C('#eee'));
              if (rnd() < 0.55) this.parkedSpots.push({ x, z, h: row % 2 ? 0 : Math.PI });
            }
          }
        } else if (dist === 'rich') {
          grass.terrainPlane(lx0, lx1, lz0, lz1, CURB + 0.005, C('#ffffff'), 8);
          mansion(lx0, lx1, lz0, lz1);
        } else if (dist === 'observatory') {
          grass.terrainPlane(lx0, lx1, lz0, lz1, CURB + 0.005, C('#ffffff'), 8);
          setLift(baseMax(lx0 + 6, lx1 - 6, lz0 + 6, lz1 - 6));
          const cx = (lx0 + lx1) / 2, cz = (lz0 + lz1) / 2 - 4;
          plain.box(lx0 + 6, lx1 - 6, -14, CURB + 0.3, lz0 + 6, lz1 - 6, C('#d9d2c4')); // terrace
          plain.box(cx - 16, cx + 16, CURB + 0.3, 9, cz - 8, cz + 8, C('#f2eee6'));
          for (let k = -14; k <= 14; k += 4) plain.box(cx + k - 0.5, cx + k + 0.5, CURB + 0.3, 9, cz + 8, cz + 8.6, C('#e6e0d4'));
          addBuildingCollider(cx - 16, cx + 16, cz - 8, cz + 8, 9);
          plain.box(cx - 5, cx + 5, 9, 14, cz - 5, cz + 5, C('#ece6da'));
          addBuildingCollider(cx - 5, cx + 5, cz - 5, cz + 5, 14);
          this.landmarks.push({ kind: 'dome', x: cx, y: 14 + plain.lift, z: cz, r: 6.4 });
          this.landmarks.push({ kind: 'dome', x: cx - 13, y: 9 + plain.lift, z: cz, r: 3 });
          this.landmarks.push({ kind: 'dome', x: cx + 13, y: 9 + plain.lift, z: cz, r: 3 });
          for (let k = 0; k < 6; k++) this.palms.push({ x: lx0 + 4 + k * 10, z: lz1 - 4, s: 1.1 });
          setLift(0);
          this.observatory = { x: cx, z: b.z1 + 5 };
        } else if (dist === 'hood' || dist === 'court') {
          walk.terrainPlane(lx0, lx1, lz0, lz1, CURB + 0.005, C('#8d8478'));
          const mx = (lx0 + lx1) / 2, mz = (lz0 + lz1) / 2;
          if (dist === 'court') {
            // basketball court + small park
            plain.box(lx0 + 6, lx1 - 6, CURB, CURB + 0.03, lz0 + 10, lz1 - 10, C('#3c6e8f'));
            plain.box(lx0 + 10, lx1 - 10, CURB + 0.03, CURB + 0.05, lz0 + 14, lz1 - 14, C('#b5543a'));
            plain.box(mx - 0.1, mx + 0.1, CURB + 0.05, CURB + 0.06, lz0 + 14, lz1 - 14, C('#ffffff'));
            for (const zz of [lz0 + 13, lz1 - 13]) {
              const dir = zz < mz ? 1 : -1;
              plain.box(mx - 0.12, mx + 0.12, CURB, 3.9, zz - 0.12, zz + 0.12, C('#222'));
              plain.box(mx - 0.9, mx + 0.9, 3.0, 4.1, zz + dir * 0.6 - 0.04, zz + dir * 0.6 + 0.04, C('#f2f2f2'));
              plain.box(mx - 0.25, mx + 0.25, 3.05, 3.1, zz + dir * 0.75, zz + dir * 1.2, C('#ff5a1a'));
              this.addCollider({ minX: mx - 0.2, maxX: mx + 0.2, minZ: zz - 0.2, maxZ: zz + 0.2, maxY: 4, type: 'pole' });
            }
            chainFence(lx0 + 5, lx1 - 5, lz0 + 9, lz1 - 9);
            for (let k = 0; k < 5; k++) this.trees.push({ x: lx0 + 2 + k * 12, z: lz0 + 3, s: 0.9 });
            this.landmarks.push({ kind: 'mural', x: lx0 + 2, z: lz1 - 2 });
          } else {
            const quads = [[lx0, mx - 1, lz0, mz - 1], [mx + 1, lx1, lz0, mz - 1], [lx0, mx - 1, mz + 1, lz1], [mx + 1, lx1, mz + 1, lz1]];
            for (const [qx0, qx1, qz0, qz1] of quads) {
              const r = rnd();
              if (r < 0.1) motel(qx0, qx1, qz0, qz1);
              else if (r < 0.16) gasStation(qx0, qx1, qz0, qz1);
              else if (r < 0.5) walkup(qx0 + 1, qx1 - 1, qz0 + 1, qz1 - 1);
              else if (r < 0.8) shack(qx0, qx1, qz0, qz1);
              else {
                // vacant lot: dirt, junk cars, a burning barrel
                sand.plane(qx0 + 1, qx1 - 1, qz0 + 1, qz1 - 1, CURB + 0.02, C('#7a6a55'), 10);
                junkCar(qx0 + 8, qz0 + 9, rnd() * 3);
                if (rnd() < 0.6) junkCar(qx1 - 8, qz1 - 9, rnd() * 3);
                chainFence(qx0 + 0.5, qx1 - 0.5, qz0 + 0.5, qz1 - 0.5);
                this.landmarks.push({ kind: 'barrel', x: (qx0 + qx1) / 2, z: (qz0 + qz1) / 2 });
              }
            }
          }
          for (let s = b.x0 + 12; s < b.x1 - 6; s += 30) if (rnd() < 0.5) this.trees.push({ x: s, z: b.z1 - 1.1, s: 0.7, street: true });
        } else if (dist === 'plaza') {
          // Solano Plaza: open square in front of Solano Tower
          walk.plane(lx0, lx1, lz0, lz1, CURB + 0.01, C('#d9cdb8'));
          for (let i = 0; i < 6; i++) walk.plane(lx0 + i * 9.4, lx0 + i * 9.4 + 0.6, lz0, lz1, CURB + 0.015, C('#a99880'));
          const cx = (lx0 + lx1) / 2, cz = (lz0 + lz1) / 2;
          plain.box(cx - 9, cx + 9, CURB, CURB + 0.8, cz - 9, cz + 9, C('#cfc8bb'));
          water.plane(cx - 8.4, cx + 8.4, cz - 8.4, cz + 8.4, CURB + 0.75, C('#4fc6e8'));
          plain.box(cx - 1.2, cx + 1.2, CURB, CURB + 4.5, cz - 1.2, cz + 1.2, C('#bfb6a6'));
          this.addCollider({ minX: cx - 9, maxX: cx + 9, minZ: cz - 9, maxZ: cz + 9, maxY: CURB + 1, type: 'prop' });
          this.landmarks.push({ kind: 'statue', x: cx, y: CURB + 4.5, z: cz });
          this.landmarks.push({ kind: 'jets', x: cx, y: CURB + 0.8, z: cz });
          for (const [tx, tz] of [[lx0 + 4, lz0 + 4], [lx1 - 4, lz0 + 4], [lx0 + 4, lz1 - 4], [lx1 - 4, lz1 - 4], [cx, lz0 + 4], [cx, lz1 - 4], [lx0 + 4, cz], [lx1 - 4, cz]]) this.palms.push({ x: tx, z: tz, s: 1.15 });
          for (const [px, pz, ph] of [[cx - 13, cz, Math.PI / 2], [cx + 13, cz, -Math.PI / 2], [cx, cz - 13, 0], [cx, cz + 13, Math.PI]]) this.props.bench.push({ x: px, z: pz, h: ph });
        } else if (dist === 'arena') {
          walk.plane(lx0, lx1, lz0, lz1, CURB + 0.005, C('#a8a49c'));
          const cx = (lx0 + lx1) / 2, cz = (lz0 + lz1) / 2;
          this.landmarks.push({ kind: 'arena', x: cx, z: cz, r: 25 });
          this.addCollider({ minX: cx - 22, maxX: cx + 22, minZ: cz - 22, maxZ: cz + 22, maxY: 22, type: 'building' });
          this.addCollider({ minX: cx - 25, maxX: cx + 25, minZ: cz - 12, maxZ: cz + 12, maxY: 22, type: 'building' });
          this.addCollider({ minX: cx - 12, maxX: cx + 12, minZ: cz - 25, maxZ: cz + 25, maxY: 22, type: 'building' });
        } else {
          // lot surface
          if (dist === 'residential') grass.terrainPlane(lx0, lx1, lz0, lz1, CURB + 0.005, C('#ffffff'), 8);
          else walk.terrainPlane(lx0, lx1, lz0, lz1, CURB + 0.005, C('#a8a49c'));
          setLift(base);
          if (dist === 'residential' && rnd() < 0.15 && base === 0) {
            setLift(0);
            stripMall(lx0, lx1, lz0, lz1, rnd() < 0.5);
          } else if (dist === 'residential') {
            setLift(0);
            const mx = (lx0 + lx1) / 2, mz = (lz0 + lz1) / 2;
            house(lx0, mx - 1, lz0, mz - 1);
            house(mx + 1, lx1, lz0, mz - 1);
            house(lx0, mx - 1, mz + 1, lz1);
            house(mx + 1, lx1, mz + 1, lz1);
          } else if (dist === 'downtown') {
            if (bx === 5 && bz === 5) {
              // landmark: Solano Tower
              const h = tower(lx0 + 4, lx1 - 4, lz0 + 4, lz1 - 4, 190, 'glass');
              const cx = (lx0 + lx1) / 2, cz = (lz0 + lz1) / 2;
              plain.box(cx - 0.6, cx + 0.6, h, h + 45, cz - 0.6, cz + 0.6, C('#d0d0d0'));
              neon.box(cx - 1, cx + 1, h + 44, h + 46, cz - 1, cz + 1, C('#ff2040'));
            } else if (rnd() < 0.12) {
              const mx = (lx0 + lx1) / 2;
              garage(lx0 + 1, mx - 1, lz0 + 1, lz1 - 1);
              tower(mx + 1, lx1 - 1, lz0 + 1, lz1 - 1, 60 + rnd() * 80, 'glass');
            } else if (rnd() < 0.35) {
              tower(lx0 + 1, lx1 - 1, lz0 + 1, lz1 - 1, 70 + rnd() * 90, rnd() < 0.5 ? 'glass' : 'office');
            } else {
              const mx = (lx0 + lx1) / 2, mz = (lz0 + lz1) / 2;
              tower(lx0, mx - 2, lz0, mz - 2, 30 + rnd() * 100, rnd() < 0.5 ? 'glass' : 'neon');
              tower(mx + 2, lx1, lz0, mz - 2, 30 + rnd() * 100, rnd() < 0.5 ? 'glass' : 'office');
              tower(lx0, mx - 2, mz + 2, lz1, 30 + rnd() * 100, rnd() < 0.5 ? 'office' : 'neon');
              tower(mx + 2, lx1, mz + 2, lz1, 30 + rnd() * 100, 'glass');
            }
          } else if (dist === 'midtown') {
            const mx = (lx0 + lx1) / 2, mz = (lz0 + lz1) / 2;
            const r = rnd();
            if (r < 0.14) {
              gasStation(lx0, mx - 1, lz0, lz1);
              tower(mx + 2, lx1, lz0, lz1, 12 + rnd() * 25, 'office');
            } else if (r < 0.28) {
              stripMall(lx0, lx1, lz0, lz1, rnd() < 0.5);
            } else if (r < 0.4) {
              garage(lx0 + 2, mx - 2, lz0 + 2, lz1 - 2);
              tower(mx + 2, lx1, lz0, lz1, 14 + rnd() * 30, rnd() < 0.3 ? 'neon' : 'office');
            } else if (r < 0.7) {
              tower(lx0, lx1, lz0, mz - 2, 12 + rnd() * 30, rnd() < 0.3 ? 'neon' : 'office');
              tower(lx0, mx - 2, mz + 2, lz1, 10 + rnd() * 25, 'office');
              tower(mx + 2, lx1, mz + 2, lz1, 10 + rnd() * 25, rnd() < 0.3 ? 'neon' : 'office');
            } else {
              tower(lx0, mx - 2, lz0, lz1, 14 + rnd() * 35, 'office');
              tower(mx + 2, lx1, lz0, mz - 2, 10 + rnd() * 25, 'neon');
              tower(mx + 2, lx1, mz + 2, lz1, 10 + rnd() * 30, 'office');
            }
          } else if (dist === 'beach') {
            const mx = (lx0 + lx1) / 2;
            const col = C(pick(pastel));
            const h = 14 + rnd() * 28;
            bld.box(lx0, mx + 6, 0, h, lz0 + 4, lz1 - 4, col, winFor(20, 24));
            shopfront(lx0, mx + 6, lz0 + 4, lz1 - 4);
            addBuildingCollider(lx0, mx + 6, lz0 + 4, lz1 - 4, h);
            plain.box(lx0, mx + 6, h, h + 1, lz0 + 4, lz1 - 4, C('#fff'));
            if (rnd() < 0.6) {
              const nc = C(pick(neonCols));
              neon.box(mx + 6, mx + 6.25, h - 6, h - 4, lz0 + 8, lz1 - 8, nc);
            }
            sand.plane(mx + 8, lx1, lz0, lz1, CURB + 0.01, C('#ffffff'), 10);
            water.plane(mx + 10, mx + 20, lz0 + 10, lz0 + 22, CURB + 0.04, C('#3fd0e8'));
            for (let k = 0; k < 6; k++) this.palms.push({ x: mx + 9 + rnd() * (lx1 - mx - 10), z: lz0 + 2 + rnd() * (lz1 - lz0 - 4), s: 0.9 + rnd() * 0.5 });
          } else if (dist === 'industrial') {
            const mz = (lz0 + lz1) / 2;
            if (rnd() < 0.5) {
              warehouse(lx0 + 2, lx1 - 2, lz0 + 2, mz + 6);
              containers(lx0 + 2, lx1 - 2, mz + 10, lz1 - 1);
            } else {
              containers(lx0 + 1, lx1 - 1, lz0 + 1, mz - 8);
              warehouse(lx0 + 4, lx1 - 4, mz - 4, lz1 - 3);
            }
          }
          setLift(0);
        }

        // street furniture
        if (dist === 'downtown' || dist === 'midtown' || dist === 'beach' || dist === 'hood') {
          const inset = 1.0;
          for (const [side, s0] of [[0, 30], [1, 48], [2, 30], [3, 48]]) {
            const r = rnd();
            const kind = dist === 'hood' ? 'bin' : r < 0.4 ? 'bench' : r < 0.8 ? 'bin' : 'shelter';
            // short blocks: skip spots that would fall past the corner into the street
            const len = side < 2 ? b.x1 - b.x0 : b.z1 - b.z0;
            if (s0 > len - 10) continue;
            let x, z, h;
            if (side === 0) { x = b.x0 + s0; z = b.z0 + inset; h = Math.PI; }
            else if (side === 1) { x = b.x0 + s0; z = b.z1 - inset; h = 0; }
            else if (side === 2) { x = b.x0 + inset; z = b.z0 + s0; h = -Math.PI / 2; }
            else { x = b.x1 - inset; z = b.z0 + s0; h = Math.PI / 2; }
            if (this.isRoad(x, z)) continue;
            this.props[kind].push({ x, z, h });
          }
        }
        // street trees / palms
        if (dist === 'residential' || dist === 'midtown') {
          for (let s = b.x0 + 8; s < b.x1 - 6; s += 16) {
            if (rnd() < 0.6) this.trees.push({ x: s, z: b.z0 + 1.1, s: 0.7 + rnd() * 0.3, street: true });
            if (rnd() < 0.6) this.trees.push({ x: s, z: b.z1 - 1.1, s: 0.7 + rnd() * 0.3, street: true });
          }
        }
        if (dist === 'rich' || dist === 'beach' || dist === 'downtown') {
          for (let s = b.z0 + 8; s < b.z1 - 6; s += dist === 'downtown' ? 24 : 14) {
            this.palms.push({ x: b.x0 + 1.1, z: s, s: 0.85 + rnd() * 0.3, street: true });
            if (dist === 'rich') this.palms.push({ x: b.x1 - 1.1, z: s + 5, s: 0.85 + rnd() * 0.3, street: true });
          }
        }
      }
    }

    // ---- outer land ring (between outer road and coast) ----
    const R0 = -HALF - ROAD / 2, R1 = HALF + ROAD / 2;
    walk.box(-LAND, LAND, -3, CURB, -LAND, R0, C('#8fa070'), null);
    walk.box(-LAND, LAND, -3, CURB, R1, LAND, C('#8fa070'), null);
    walk.box(-LAND, R0, -3, CURB, R0, R1, C('#8fa070'), null);
    walk.box(R1, LAND, -3, CURB, R0, R1, C('#c9b98a'), null);
    grass.plane(-LAND, LAND, -LAND, R0, CURB + 0.01, C('#ffffff'), 8);
    grass.plane(-LAND, LAND, R1, LAND, CURB + 0.01, C('#ffffff'), 8);
    grass.plane(-LAND, R0, R0, R1, CURB + 0.01, C('#ffffff'), 8);
    sand.plane(R1, LAND, R0, R1, CURB + 0.01, C('#ffffff'), 10);
    // beach extension east (north half)
    walk.box(LAND, 580, -4, CURB, -LAND, 0, C('#c9b98a'), null);
    sand.plane(LAND, 580, -LAND, 0, CURB + 0.01, C('#ffffff'), 10);
    for (let k = 0; k < 40; k++) this.palms.push({ x: R1 + 4 + rnd() * (575 - R1 - 4), z: -LAND + 10 + rnd() * (LAND - 20), s: 0.9 + rnd() * 0.6 });
    // coastal trees
    for (let k = 0; k < 120; k++) {
      const side = Math.floor(rnd() * 3);
      let x, z;
      if (side === 0) { x = -LAND + 4 + rnd() * (2 * LAND - 8); z = -LAND + 4 + rnd() * 26; }
      else if (side === 1) { x = -LAND + 4 + rnd() * (LAND * 2 - 100); z = LAND - 4 - rnd() * 26; }
      else { x = -LAND + 4 + rnd() * 26; z = -LAND + 4 + rnd() * (2 * LAND - 8); }
      this.trees.push({ x, z, s: 1 + rnd() * 0.8 });
    }

    // ---- piers / docks (east, south half) ----
    for (const pz of [100, 180, 260, 340, 420]) {
      const p = { minX: LAND - 2, maxX: 640, minZ: pz - 8, maxZ: pz + 8 };
      this.piers.push(p);
      wood.box(p.minX, p.maxX, -3, 0.4, p.minZ, p.maxZ, C('#ffffff'), null);
      for (let x = p.minX + 6; x < p.maxX; x += 12) {
        plain.box(x - 0.4, x + 0.4, -3, 1.2, p.minZ - 0.4, p.minZ + 0.4, C('#5a4632'));
        plain.box(x - 0.4, x + 0.4, -3, 1.2, p.maxZ - 0.4, p.maxZ + 0.4, C('#5a4632'));
      }
    }
    // cranes on docks
    for (const cz of [140, 300]) {
      const cx = 600;
      plain.box(cx - 6, cx - 5, 0, 30, cz - 1, cz + 1, C('#d4a020'));
      plain.box(cx + 5, cx + 6, 0, 30, cz - 1, cz + 1, C('#d4a020'));
      plain.box(cx - 30, cx + 20, 30, 33, cz - 1.5, cz + 1.5, C('#d4a020'));
    }

    // ---- ramps (stunt jumps) ----
    const addRamp = (x, z, dx, dz, len, w, h, label) => {
      const r = { x, z, dx, dz, len, w, h };
      this.ramps.push(r);
      // wedge mesh
      const px = -dz, pz = dx; // perpendicular
      const a = [x + px * w / 2, CURB, z + pz * w / 2];
      const b2 = [x - px * w / 2, CURB, z - pz * w / 2];
      const ex = x + dx * len, ez = z + dz * len;
      const c = [ex - px * w / 2, CURB + h, ez - pz * w / 2];
      const d = [ex + px * w / 2, CURB + h, ez + pz * w / 2];
      const cb = [ex - px * w / 2, 0, ez - pz * w / 2];
      const db = [ex + px * w / 2, 0, ez + pz * w / 2];
      const col = C('#d6c34a'), col2 = C('#555');
      plain.tri(a, b2, c, col); plain.tri(a, c, d, col);
      plain.tri(b2, cb, c, col2); plain.tri(a, d, db, col2);
      plain.tri(c, cb, db, col2); plain.tri(c, db, d, col2);
      this.stuntJumps.push({ x: ex, z: ez, dx, dz, done: false, label });
    };
    {
      const p1 = blockBounds(5, 0); // Northgate park
      addRamp(p1.x0 + 8, p1.z1 - 12, 1, 0, 14, 6, 3.2, 'Park Hop');
      const p2 = blockBounds(7, 9);
      addRamp(p2.x0 + 12, (p2.z0 + p2.z1) / 2 + 12, 1, 0, 14, 6, 3.2, 'Fountain Flyer');
      addRamp(530, -300, 1, 0, 16, 7, 4, 'Ocean Launch');
      addRamp(548, -120, 0, 1, 14, 6, 3, 'Beach Bump');
      const p4 = blockBounds(9, 1);
      addRamp(p4.x0 + 10, p4.z1 - 14, 1, 0, 14, 6, 3.4, 'Rooftop Peek');
      const p5 = blockBounds(4, 6);
      addRamp((p5.x0 + p5.x1) / 2 - 8, p5.z0 + 8, 0, 1, 14, 6, 3, 'Midtown Leap');
    }

    // ---- special locations (marker on sidewalk) ----
    const sidewalkSpot = (bx, bz, side) => {
      const b = blockBounds(bx, bz);
      const cx = (b.x0 + b.x1) / 2, cz = (b.z0 + b.z1) / 2;
      if (side === 's') return { x: cx, z: b.z1 - 2, rx: cx, rz: b.z1 + 5 };
      if (side === 'n') return { x: cx, z: b.z0 + 2, rx: cx, rz: b.z0 - 5 };
      if (side === 'e') return { x: b.x1 - 2, z: cz, rx: b.x1 + 5, rz: cz };
      return { x: b.x0 + 2, z: cz, rx: b.x0 - 5, rz: cz };
    };
    this.locations = {
      ines: { ...sidewalkSpot(1, 6, 'e'), name: "Ines' Garage", color: '#ff9f1a', icon: 'I' },
      dex: { ...sidewalkSpot(10, 8, 'w'), name: 'Dex (Docks)', color: '#ff9f1a', icon: 'D' },
      safehouse: { ...sidewalkSpot(2, 7, 'n'), name: 'Safehouse', color: '#3ddc84', icon: 'H' },
      hospital: { ...sidewalkSpot(7, 2, 's'), name: 'Solano General', color: '#ff4d6d', icon: '+' },
      police: { ...sidewalkSpot(5, 8, 'n'), name: 'Police HQ', color: '#4d8dff', icon: 'P' },
      gunshop: { ...sidewalkSpot(8, 6, 'w'), name: 'Iron & Lead', color: '#e0e0e0', icon: 'G' },
      respray: { ...sidewalkSpot(3, 4, 's'), name: 'Fresh Coat Respray', color: '#c77dff', icon: 'R' },
      gunshop2: { ...sidewalkSpot(11, 2, 'w'), name: 'Iron & Lead', color: '#e0e0e0', icon: 'G' },
      respray2: { ...sidewalkSpot(9, 10, 'n'), name: 'Fresh Coat Respray', color: '#c77dff', icon: 'R' },
    };
    // Respray / garages: carve a visible garage box at those spots
    for (const key of ['respray', 'respray2']) {
      const l = this.locations[key];
      plain.box(l.x - 4, l.x + 4, CURB, CURB + 0.03, l.z - 1.5, l.z + 1.5, C('#c77dff'));
    }

    // ---- elevated freeway ----
    const fwy = new GeoBuilder();
    this.buildFreeway(fwy, plain, neon);
    // keep the coastal strip under/around the freeway clear of trees
    this.trees = this.trees.filter((t) => Math.abs(fwyLateral(t.x, t.z)) > 10);
    this.palms = this.palms.filter((t) => Math.abs(fwyLateral(t.x, t.z)) > 10);
    // ---- Ferris wheel pier ----
    const fp = { minX: 576, maxX: 700, minZ: -262, maxZ: -238 };
    this.piers.push(fp);
    wood.box(fp.minX, fp.maxX, -3, 0.4, fp.minZ, fp.maxZ, C('#ffffff'), null);
    for (let x = fp.minX + 6; x < fp.maxX; x += 12) for (const zz of [fp.minZ, fp.maxZ]) plain.box(x - 0.4, x + 0.4, -3, 1.2, zz - 0.4, zz + 0.4, C('#5a4632'));
    for (let x = fp.minX + 4; x < fp.maxX; x += 3) for (const zz of [fp.minZ + 0.2, fp.maxZ - 0.2]) plain.box(x - 0.06, x + 0.06, 0.4, 1.4, zz - 0.06, zz + 0.06, C('#e8e2d6'));
    this.addCollider({ minX: fp.minX, maxX: fp.maxX, minZ: fp.minZ - 0.3, maxZ: fp.minZ + 0.3, maxY: 1.5, minY: 0, type: 'fence' });
    this.addCollider({ minX: fp.minX, maxX: fp.maxX, minZ: fp.maxZ - 0.3, maxZ: fp.maxZ + 0.3, maxY: 1.5, minY: 0, type: 'fence' });
    this.landmarks.push({ kind: 'ferris', x: 662, z: -250 });
    this.addCollider({ minX: 657, maxX: 667, minZ: -262, maxZ: -238, maxY: 50, type: 'building' });
    this.landmarks.push({ kind: 'lighthouse', x: 566, z: -498 });
    this.buildAirport({ walk, grass, plain, gls, neon, wood });
    this.addCollider({ minX: 562, maxX: 570, minZ: -502, maxZ: -494, maxY: 34, type: 'building' });

    // ---- hidden packages ----
    const pkgRnd = mulberry32(555);
    for (let k = 0; k < 20; k++) {
      let x, z, tries = 0;
      do {
        x = -HALF + pkgRnd() * N * CELL; z = -HALF + pkgRnd() * N * CELL; tries++;
      } while (tries < 50 && (this.isRoad(x, z) || this.query(x, z, 1.5).length));
      this.packages.push({ x, z, taken: false });
    }

    // ---- street lamps along every road segment ----
    for (let bx = 0; bx < N; bx++) for (let bz = 0; bz < N; bz++) {
      const b = blockBounds(bx, bz);
      for (let s = b.x0 + 10; s < b.x1 - 5; s += 26) {
        this.lamps.push({ x: s, z: b.z0 + 0.6, dir: Math.PI });
        this.lamps.push({ x: s, z: b.z1 - 0.6, dir: 0 });
      }
      for (let s = b.z0 + 10; s < b.z1 - 5; s += 26) {
        this.lamps.push({ x: b.x0 + 0.6, z: s, dir: -Math.PI / 2 });
        this.lamps.push({ x: b.x1 - 0.6, z: s, dir: Math.PI / 2 });
      }
    }

    // ---------- materials + meshes ----------
    const facadeMat = (set) => new THREE.MeshStandardMaterial({
      map: set.map, vertexColors: true, roughnessMap: set.rm, metalnessMap: set.rm, roughness: 1, metalness: 1,
      emissive: new THREE.Color('#ffffff'), emissiveMap: set.emissive, emissiveIntensity: 0, envMapIntensity: 1.2,
    });
    const officeMat = facadeMat(makeFacade('office', 1234));
    const glassMat = facadeMat(makeFacade('glass', 4321));
    const shopSet = makeShopfront();
    const shopMat = new THREE.MeshStandardMaterial({ map: shopSet.map, roughnessMap: shopSet.rm, metalnessMap: shopSet.rm, roughness: 1, metalness: 1, emissive: new THREE.Color('#ffffff'), emissiveMap: shopSet.emissive, emissiveIntensity: 0.3 });
    this.buildingMats = [officeMat, glassMat];
    this.shopMat = shopMat;
    const bldMat = officeMat;
    this.buildingMat = bldMat;
    const plainMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.75, metalness: 0.05 });
    const concrete = makeConcreteTexture();
    const walkMat = new THREE.MeshStandardMaterial({ vertexColors: true, map: concrete, roughness: 0.92 });
    this.walkMat = walkMat;
    const grassMat = new THREE.MeshStandardMaterial({ map: makeGrassTexture(), roughness: 1 });
    const sandMat = new THREE.MeshStandardMaterial({ map: makeSandTexture(), roughness: 1, color: '#d9c7a0' });
    const woodMat = new THREE.MeshStandardMaterial({ map: makeWoodTexture(), roughness: 0.85 });
    const neonMat = new THREE.MeshBasicMaterial({ vertexColors: true });
    this.neonMat = neonMat;
    const poolMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.05, metalness: 0.1, emissive: '#06303c' });

    // world-space UVs for sidewalk/concrete tops (tile 4m)
    const remapUV = (geoB, tile) => {
      for (let i = 0; i < geoB.count; i++) {
        geoB.uv[i * 2] = geoB.pos[i * 3] / tile + geoB.pos[i * 3 + 1] / tile;
        geoB.uv[i * 2 + 1] = geoB.pos[i * 3 + 2] / tile;
      }
    };
    remapUV(walk, 4);
    remapUV(wood, 3);

    const addMesh = (geoB, mat, shadow = true, receive = true) => {
      if (!geoB.count) return null;
      const m = new THREE.Mesh(geoB.build(), mat);
      m.castShadow = shadow; m.receiveShadow = receive;
      m.matrixAutoUpdate = false; m.updateMatrix();
      scene.add(m);
      return m;
    };
    addMesh(bld, officeMat, true, true);
    addMesh(gls, glassMat, true, true);
    addMesh(shop, shopMat, false, true);
    const adTex = makeAdAtlas();
    this.adMat = new THREE.MeshStandardMaterial({ map: adTex, emissiveMap: adTex, emissive: new THREE.Color('#ffffff'), emissiveIntensity: 0.15, roughness: 0.5 });
    addMesh(ads, this.adMat, false, false);
    this.buildProps();
    this.buildMountains();
    this.buildLandmarks();
    // freeway deck
    const fwyTex = makeFreewayTexture();
    this.fwyMat = new THREE.MeshStandardMaterial({ map: fwyTex, roughness: 0.85 });
    addMesh(fwy, this.fwyMat, true, true);
    // Southside brick, villa glass, chain-link
    const brickSet = makeBrickFacade();
    this.buildingMats.push(facadeMat(brickSet));
    addMesh(brick, this.buildingMats[this.buildingMats.length - 1], true, true);
    addMesh(villa, glassMat, false, true);
    const chain = makeChainLink();
    addMesh(fence, new THREE.MeshStandardMaterial({ map: chain, alphaTest: 0.4, side: THREE.DoubleSide, roughness: 0.5, metalness: 0.6 }), false, true);
    addMesh(plain, plainMat, true, true);
    addMesh(walk, walkMat, false, true);
    addMesh(grass, grassMat, false, true);
    addMesh(sand, sandMat, false, true);
    addMesh(wood, woodMat, false, true);
    addMesh(neon, neonMat, false, false);
    addMesh(water, poolMat, false, true);

    // roads
    this.buildRoads(addMesh);

    // sea
    this.seaNormal = makeWaterNormal();
    this.seaNormal.repeat.set(220, 220);
    const sea = new THREE.Mesh(new THREE.PlaneGeometry(6000, 6000), new THREE.MeshStandardMaterial({
      color: '#0a4a5e', roughness: 0.12, metalness: 0.05, normalMap: this.seaNormal, normalScale: new THREE.Vector2(0.7, 0.7),
      transparent: true, opacity: 0.95, envMapIntensity: 0.75,
    }));
    sea.rotation.x = -Math.PI / 2;
    sea.position.y = WATER_Y;
    scene.add(sea);
    this.sea = sea;
    const seabed = new THREE.Mesh(new THREE.PlaneGeometry(6000, 6000), new THREE.MeshStandardMaterial({ color: '#2d4f50', roughness: 1 }));
    seabed.rotation.x = -Math.PI / 2; seabed.position.y = -4;
    scene.add(seabed);

    // trees (instanced)
    const trunkGeo = new THREE.CylinderGeometry(0.18, 0.28, 3, 6); trunkGeo.translate(0, 1.5, 0);
    const blob = (r, x, y, z, d = 0) => { const g = new THREE.IcosahedronGeometry(r, d); const pa = g.attributes.position; for (let i = 0; i < pa.count; i++) { const k = 1 + (Math.sin(pa.getX(i) * 5.1 + pa.getY(i) * 3.7) * 0.08); pa.setXYZ(i, pa.getX(i) * k, pa.getY(i) * k * 0.85, pa.getZ(i) * k); } g.translate(x, y, z); return g; };
    const leafGeo = mergeGeometries([blob(1.5, 0, 4.1, 0, this.quality === 'high' ? 1 : 0), blob(1.1, 0.9, 3.6, 0.4), blob(1.15, -0.7, 3.7, -0.6), blob(1.0, 0.1, 5.0, -0.2)]);
    leafGeo.computeVertexNormals();
    const trunkMat = new THREE.MeshStandardMaterial({ color: '#5e4128', roughness: 1 });
    const leafMat = new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.85, flatShading: true });
    const tN = this.trees.length;
    const trunks = new THREE.InstancedMesh(trunkGeo, trunkMat, tN);
    const leaves = new THREE.InstancedMesh(leafGeo, leafMat, tN);
    const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), sc = new THREE.Vector3(), p = new THREE.Vector3();
    const leafCol = new THREE.Color();
    this.trees.forEach((t, i) => {
      q.setFromAxisAngle(new THREE.Vector3(0, 1, 0), rnd() * 6.28);
      sc.set(t.s, t.s, t.s); p.set(t.x, this.groundHeight(t.x, t.z), t.z);
      m4.compose(p, q, sc);
      trunks.setMatrixAt(i, m4); leaves.setMatrixAt(i, m4);
      leafCol.setHSL(0.25 + rnd() * 0.08, 0.45 + rnd() * 0.2, 0.28 + rnd() * 0.1);
      leaves.setColorAt(i, leafCol);
      this.addCollider({ minX: t.x - 0.3 * t.s, maxX: t.x + 0.3 * t.s, minZ: t.z - 0.3 * t.s, maxZ: t.z + 0.3 * t.s, maxY: 5 * t.s + terrainH(t.x, t.z), type: 'tree' });
    });
    trunks.castShadow = leaves.castShadow = true;
    scene.add(trunks, leaves);

    // palms
    const palm = makePalmGeometry();
    const pN = this.palms.length;
    const ptr = new THREE.InstancedMesh(palm.trunk, new THREE.MeshStandardMaterial({ color: '#9a7d5c', roughness: 0.95 }), pN);
    const pfr = new THREE.InstancedMesh(palm.crown, new THREE.MeshStandardMaterial({ map: palm.leafTex, alphaTest: 0.45, side: THREE.DoubleSide, roughness: 0.8 }), pN);
    this.palms.forEach((t, i) => {
      q.setFromAxisAngle(new THREE.Vector3(0, 1, 0), rnd() * 6.28);
      sc.set(t.s, t.s, t.s); p.set(t.x, this.groundHeight(t.x, t.z), t.z);
      m4.compose(p, q, sc);
      ptr.setMatrixAt(i, m4); pfr.setMatrixAt(i, m4);
      this.addCollider({ minX: t.x - 0.3, maxX: t.x + 0.3, minZ: t.z - 0.3, maxZ: t.z + 0.3, maxY: 7 + terrainH(t.x, t.z), type: 'tree' });
    });
    ptr.castShadow = pfr.castShadow = true;
    scene.add(ptr, pfr);

    // lamps (instanced, breakable)
    const poleGeo = new THREE.CylinderGeometry(0.09, 0.12, 6.5, 6); poleGeo.translate(0, 3.25, 0);
    const armGeo = new THREE.BoxGeometry(0.12, 0.12, 2); armGeo.translate(0, 6.4, 0.9);
    const headGeo = new THREE.BoxGeometry(0.5, 0.18, 0.8); headGeo.translate(0, 6.3, 1.8);
    const poleMerged = mergeSimple([poleGeo, armGeo]);
    const lN = this.lamps.length;
    this.lampPoles = new THREE.InstancedMesh(poleMerged, new THREE.MeshStandardMaterial({ color: '#3a4046', roughness: 0.5, metalness: 0.7 }), lN);
    this.lampHeadMat = new THREE.MeshBasicMaterial({ color: '#777' });
    this.lampHeads = new THREE.InstancedMesh(headGeo, this.lampHeadMat, lN);
    const glowTex = makeGlowTexture();
    this.glowTex = glowTex;
    const poolGeo = new THREE.PlaneGeometry(12, 12); poolGeo.rotateX(-Math.PI / 2);
    this.lightPoolMat = new THREE.MeshBasicMaterial({ map: glowTex, color: '#ffcf8a', transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false });
    this.lightPools = new THREE.InstancedMesh(poolGeo, this.lightPoolMat, lN);
    this.lamps.forEach((l, i) => {
      q.setFromAxisAngle(new THREE.Vector3(0, 1, 0), l.dir);
      sc.set(1, 1, 1); p.set(l.x, this.groundHeight(l.x, l.z), l.z);
      m4.compose(p, q, sc);
      this.lampPoles.setMatrixAt(i, m4); this.lampHeads.setMatrixAt(i, m4);
      const gx = l.x + Math.sin(l.dir) * 2.2, gz = l.z + Math.cos(l.dir) * 2.2;
      m4.makeTranslation(gx, terrainH(gx, gz) + 0.05, gz);
      this.lightPools.setMatrixAt(i, m4);
      l.index = i;
      l.collider = this.addCollider({ minX: l.x - 0.15, maxX: l.x + 0.15, minZ: l.z - 0.15, maxZ: l.z + 0.15, maxY: 6.5 + terrainH(l.x, l.z), type: 'lamp', lamp: l });
    });
    this.lampPoles.castShadow = true;
    this.lightPools.renderOrder = 2;
    scene.add(this.lampPoles, this.lampHeads, this.lightPools);

    // invisible sea walls so cars can't drive into deep water except at beaches/piers? We let them sink instead.
    this.buildMapCanvas();
  }

  knockLamp(l, dirX, dirZ) {
    if (!l.collider.alive) return;
    l.collider.alive = false;
    const m4 = new THREE.Matrix4();
    const q = new THREE.Quaternion().setFromEuler(new THREE.Euler(0, 0, 0));
    // tip over in the direction of impact
    const axis = new THREE.Vector3(dirZ, 0, -dirX).normalize();
    q.setFromAxisAngle(axis, Math.PI / 2 - 0.15);
    q.multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), l.dir));
    m4.compose(new THREE.Vector3(l.x, this.groundHeight(l.x, l.z), l.z), q, new THREE.Vector3(1, 1, 1));
    this.lampPoles.setMatrixAt(l.index, m4); this.lampPoles.instanceMatrix.needsUpdate = true;
    this.lampHeads.setMatrixAt(l.index, m4); this.lampHeads.instanceMatrix.needsUpdate = true;
    m4.makeScale(0, 0, 0);
    this.lightPools.setMatrixAt(l.index, m4); this.lightPools.instanceMatrix.needsUpdate = true;
    // the fallen pole is cleared away after a few seconds and the lamp is put back later
    l.downT = 0;
    (this.fallenLamps ||= []).push(l);
  }
  updateFallenLamps(dt) {
    if (!this.fallenLamps || !this.fallenLamps.length) return;
    const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), up = new THREE.Vector3(0, 1, 0), one = new THREE.Vector3(1, 1, 1);
    this.fallenLamps = this.fallenLamps.filter((l) => {
      const before = l.downT;
      l.downT += dt;
      if (before < 6 && l.downT >= 6) { // clear the wreck
        m4.makeScale(0, 0, 0);
        this.lampPoles.setMatrixAt(l.index, m4); this.lampHeads.setMatrixAt(l.index, m4);
        this.lampPoles.instanceMatrix.needsUpdate = true; this.lampHeads.instanceMatrix.needsUpdate = true;
      }
      if (l.downT < 120) return true;
      // stand it back up
      q.setFromAxisAngle(up, l.dir);
      m4.compose(new THREE.Vector3(l.x, this.groundHeight(l.x, l.z), l.z), q, one);
      this.lampPoles.setMatrixAt(l.index, m4); this.lampHeads.setMatrixAt(l.index, m4);
      const gx = l.x + Math.sin(l.dir) * 2.2, gz = l.z + Math.cos(l.dir) * 2.2;
      m4.makeTranslation(gx, terrainH(gx, gz) + 0.05, gz);
      this.lightPools.setMatrixAt(l.index, m4);
      this.lampPoles.instanceMatrix.needsUpdate = true; this.lampHeads.instanceMatrix.needsUpdate = true; this.lightPools.instanceMatrix.needsUpdate = true;
      l.collider.alive = true;
      return false;
    });
  }

  // Road surfaces: one textured strip per segment (streets / avenues), asphalt intersections,
  // crosswalks, stop lines and planted medians on the avenues.
  buildRoads(addMesh) {
    const streets = new GeoBuilder(), aves = new GeoBuilder(), inter = new GeoBuilder(), paint = new GeoBuilder(), median = new GeoBuilder();
    const white = C('#ffffff'), wc = C('#e4e4e4');
    for (let i = 0; i <= N; i++) {
      const Wi = roadW(i), B = AVENUES.has(i) ? aves : streets;
      for (let j = 0; j < N; j++) {
        // vertical road x = RC[i], segment between rows j and j+1
        const za = RC[j] + roadW(j) / 2, zb = RC[j + 1] - roadW(j + 1) / 2;
        B.groundQuad(RC[i] - Wi / 2, RC[i] + Wi / 2, za, zb, 0.01, (x, z) => [(x - RC[i] + Wi / 2) / Wi, z / 40], white);
        // horizontal road z = RC[i], segment between columns j and j+1
        const xa = RC[j] + roadW(j) / 2, xb = RC[j + 1] - roadW(j + 1) / 2;
        B.groundQuad(xa, xb, RC[i] - Wi / 2, RC[i] + Wi / 2, 0.01, (x, z) => [(z - RC[i] + Wi / 2) / Wi, x / 40], white);
        if (AVENUES.has(i)) {
          median.terrainSlab(RC[i] - MEDIAN, RC[i] + MEDIAN, za + 2, zb - 2, 0.3, C('#5a8a3a'));
          median.terrainSlab(xa + 2, xb - 2, RC[i] - MEDIAN, RC[i] + MEDIAN, 0.3, C('#5a8a3a'));
          const mh = (a0, a1, b0, b1) => this.addCollider({ minX: a0, maxX: a1, minZ: b0, maxZ: b1, maxY: 0.45 + Math.max(terrainH(a0, b0), terrainH(a1, b1)), minY: -2, type: 'median' });
          mh(RC[i] - MEDIAN, RC[i] + MEDIAN, za + 2, zb - 2); mh(xa + 2, xb - 2, RC[i] - MEDIAN, RC[i] + MEDIAN);
          for (let t = za + 10; t < zb - 6; t += 22) this.palms.push({ x: RC[i], z: t, s: 0.95 });
          for (let t = xa + 10; t < xb - 6; t += 22) this.palms.push({ x: t, z: RC[i], s: 0.95 });
        }
      }
    }
    // cars parked along the curbs of side streets
    const prnd = mulberry32(4242);
    const locs = Object.values(this.locations);
    const clear = (x, z) => locs.every((l) => Math.hypot((l.rx ?? l.x) - x, (l.rz ?? l.z) - z) > 12) && Math.abs(fwyLateral(x, z)) > 10;
    for (let i = 1; i < N; i++) {
      if (AVENUES.has(i)) continue;
      for (let j = 0; j < N; j++) {
        const a = RC[j] + roadW(j) / 2 + 9, b = RC[j + 1] - roadW(j + 1) / 2 - 9;
        for (let t = a; t < b; t += 11) for (const side of [-1, 1]) {
          if (prnd() > 0.3) continue;
          // vertical street: right-hand side of +z traffic is -x
          let x = RC[i] + side * 6.1, z = t;
          if (clear(x, z)) this.parkedSpots.push({ x, z, h: side < 0 ? 0 : Math.PI, curb: true });
          // horizontal street
          x = t; z = RC[i] + side * 6.1;
          if (prnd() < 0.5 && clear(x, z)) this.parkedSpots.push({ x, z, h: side > 0 ? Math.PI / 2 : -Math.PI / 2, curb: true });
        }
      }
    }
    // intersections, crosswalks, stop lines
    for (let i = 0; i <= N; i++) for (let j = 0; j <= N; j++) {
      const x = RC[i], z = RC[j], hw = roadW(i) / 2, hd = roadW(j) / 2;
      inter.groundQuad(x - hw, x + hw, z - hd, z + hd, 0.012, (px, pz) => [px / 8, pz / 8], white);
      const stripe = (x0, x1, z0, z1) => paint.groundQuad(x0, x1, z0, z1, 0.03, () => [0.01, 0.01], wc, 1.5);
      // crosswalks across the vertical road (north / south of the box)
      for (const sz of [-1, 1]) {
        if ((sz < 0 && j === 0) || (sz > 0 && j === N)) continue;
        const z0 = sz > 0 ? z + hd + 0.6 : z - hd - 3.4;
        for (let k = x - hw + 0.8; k < x + hw - 0.6; k += 1.3) stripe(k, k + 0.65, z0, z0 + 2.8);
        // stop line on the incoming (right-hand) half
        const sl = sz > 0 ? [x - hw + 0.4, x - 0.3] : [x + 0.3, x + hw - 0.4];
        const zs = sz > 0 ? z + hd + 3.8 : z - hd - 4.2;
        stripe(sl[0], sl[1], zs, zs + 0.4);
      }
      for (const sx of [-1, 1]) {
        if ((sx < 0 && i === 0) || (sx > 0 && i === N)) continue;
        const x0 = sx > 0 ? x + hw + 0.6 : x - hw - 3.4;
        for (let k = z - hd + 0.8; k < z + hd - 0.6; k += 1.3) stripe(x0, x0 + 2.8, k, k + 0.65);
        const sl = sx > 0 ? [z + 0.3, z + hd - 0.4] : [z - hd + 0.4, z - 0.3];
        const xs = sx > 0 ? x + hw + 3.8 : x - hw - 4.2;
        stripe(xs, xs + 0.4, sl[0], sl[1]);
      }
    }
    const mk = (W, av) => new THREE.MeshStandardMaterial({ map: makeRoadSegTexture(W, av), roughness: 0.88 });
    const streetMat = mk(16, false), aveMat = mk(24, true);
    const asphalt = makeAsphaltTexture();
    const interMat = new THREE.MeshStandardMaterial({ map: asphalt, roughness: 0.88 });
    this.roadMats = [streetMat, aveMat, interMat];
    for (const m of this.roadMats) decal(m, 1);
    this.roadMat = streetMat;
    addMesh(streets, streetMat, false, true);
    addMesh(aves, aveMat, false, true);
    addMesh(inter, interMat, false, true);
    addMesh(paint, decal(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.7 }), 3), false, true);
    addMesh(median, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.9 }), false, true);
    // plain asphalt base under everything (covers seams), slightly lower
    const baseTex = makeAsphaltTexture(); baseTex.repeat.set(130, 130);
    const base = new THREE.Mesh(new THREE.PlaneGeometry(1040, 1040), new THREE.MeshStandardMaterial({ map: baseTex, roughness: 0.9 }));
    base.rotation.x = -Math.PI / 2; base.position.y = -0.03; base.receiveShadow = true;
    this.scene.add(base);
  }

  // Ring freeway: deck ribbon, embankment / pillars, barriers, lamps, colliders.
  buildFreeway(top, concrete, glow) {
    const { D, R, half } = FWY;
    const k = D - R;
    const pts = [];
    const straight = (ax, az, bx, bz) => { const L = Math.hypot(bx - ax, bz - az), n = Math.ceil(L / 3); for (let i = 0; i < n; i++) pts.push([ax + ((bx - ax) * i) / n, az + ((bz - az) * i) / n]); };
    const arc = (cx, cz, a0, a1) => { const n = Math.ceil((Math.abs(a1 - a0) * R) / 3); for (let i = 0; i < n; i++) { const a = a0 + ((a1 - a0) * i) / n; pts.push([cx + Math.cos(a) * R, cz + Math.sin(a) * R]); } };
    straight(-k, -D, k, -D); arc(k, -k, -Math.PI / 2, 0);
    straight(D, -k, D, k); arc(k, k, 0, Math.PI / 2);
    straight(k, D, -k, D); arc(-k, k, Math.PI / 2, Math.PI);
    straight(-D, k, -D, -k); arc(-k, -k, Math.PI, Math.PI * 1.5);
    const n = pts.length;
    const conc = C('#b9b4aa'), dark = C('#8f8a82'), barrier = C('#d6d1c6');
    let s = 0;
    const smp = pts.map(([x, z], i) => {
      const [nx2, nz2] = pts[(i + 1) % n], [px2, pz2] = pts[(i - 1 + n) % n];
      let tx = nx2 - px2, tz = nz2 - pz2; const tl = Math.hypot(tx, tz); tx /= tl; tz /= tl;
      let ox = tz, oz = -tx; if (ox * x + oz * z < 0) { ox = -ox; oz = -oz; }
      return { x, z, y: fwyDeckY(x, z), ox, oz };
    });
    const top0 = top.count;
    for (let i = 0; i <= n; i++) {
      const p = smp[i % n];
      if (i > 0) { const q = smp[i - 1]; s += Math.hypot(p.x - q.x, p.z - q.z); }
      for (const side of [-1, 1]) {
        top.pos.push(p.x + p.ox * half * side, p.y, p.z + p.oz * half * side);
        top.nor.push(0, 1, 0); top.col.push(1, 1, 1); top.uv.push(side < 0 ? 0 : 1, s / 36);
      }
      if (i > 0) { const b = top0 + (i - 1) * 2; top.idx.push(b, b + 2, b + 1, b + 1, b + 2, b + 3); }
    }
    for (let i = 0; i < n; i++) {
      const a = smp[i], b = smp[(i + 1) % n];
      for (const side of [-1, 1]) {
        const ax = a.x + a.ox * half * side, az = a.z + a.oz * half * side, bx = b.x + b.ox * half * side, bz = b.z + b.oz * half * side;
        // side wall: down to the deck underside, or all the way to the ground where it is low (embankment)
        const lowA = a.y < 4.5, lowB = b.y < 4.5;
        const ya2 = lowA ? -0.5 : a.y - 1.3, yb2 = lowB ? -0.5 : b.y - 1.3;
        const v = side > 0 ? [[ax, ya2, az], [bx, yb2, bz], [bx, b.y, bz], [ax, a.y, az]] : [[bx, yb2, bz], [ax, ya2, az], [ax, a.y, az], [bx, b.y, bz]];
        const base = concrete.count;
        for (const q of v) { concrete.pos.push(q[0], q[1], q[2]); concrete.nor.push(a.ox * side, 0, a.oz * side); concrete.col.push(conc.r, conc.g, conc.b); concrete.uv.push(0.01, 0.01); }
        concrete.idx.push(base, base + 1, base + 2, base, base + 2, base + 3);
        // barrier on top (inner one opens up where the freeway meets the ground)
        if (side < 0 && a.y < 1.2 && b.y < 1.2) continue;
        if (side > 0 && a.y < 1.2 && b.y < 1.2 && a.z > 0 && Math.abs(a.x) < 18) continue; // causeway exit
        const bi = half - 0.45;
        const cax = a.x + a.ox * bi * side, caz = a.z + a.oz * bi * side, cbx = b.x + b.ox * bi * side, cbz = b.z + b.oz * bi * side;
        const bb = concrete.count;
        for (const q of [[cax, a.y, caz], [cbx, b.y, cbz], [cbx, b.y + 1.05, cbz], [cax, a.y + 1.05, caz]]) { concrete.pos.push(q[0], q[1], q[2]); concrete.nor.push(-a.ox * side, 0, -a.oz * side); concrete.col.push(barrier.r, barrier.g, barrier.b); concrete.uv.push(0.01, 0.01); }
        if (side > 0) concrete.idx.push(bb, bb + 2, bb + 1, bb, bb + 3, bb + 2); else concrete.idx.push(bb, bb + 1, bb + 2, bb, bb + 2, bb + 3);
        // barrier top cap
        const tb = concrete.count;
        for (const q of [[cax, a.y + 1.05, caz], [cbx, b.y + 1.05, cbz], [b.x + b.ox * half * side, b.y + 1.05, b.z + b.oz * half * side], [a.x + a.ox * half * side, a.y + 1.05, a.z + a.oz * half * side]]) { concrete.pos.push(q[0], q[1], q[2]); concrete.nor.push(0, 1, 0); concrete.col.push(barrier.r, barrier.g, barrier.b); concrete.uv.push(0.01, 0.01); }
        concrete.idx.push(tb, tb + 2, tb + 1, tb, tb + 3, tb + 2, tb, tb + 1, tb + 2, tb, tb + 2, tb + 3);
        const mx0 = Math.min(cax, cbx, ax, bx), mx1 = Math.max(cax, cbx, ax, bx), mz0 = Math.min(caz, cbz, az, bz), mz1 = Math.max(caz, cbz, az, bz);
        this.addCollider({ minX: mx0 - 0.05, maxX: mx1 + 0.05, minZ: mz0 - 0.05, maxZ: mz1 + 0.05, minY: Math.min(a.y, b.y) - 0.4, maxY: Math.max(a.y, b.y) + 1.05, type: 'barrier' });
      }
      // underside
      if (a.y > 4.5 && b.y > 4.5) {
        const ub = concrete.count;
        for (const q of [[a.x - a.ox * half, a.y - 1.3, a.z - a.oz * half], [a.x + a.ox * half, a.y - 1.3, a.z + a.oz * half], [b.x + b.ox * half, b.y - 1.3, b.z + b.oz * half], [b.x - b.ox * half, b.y - 1.3, b.z - b.oz * half]]) { concrete.pos.push(q[0], q[1], q[2]); concrete.nor.push(0, -1, 0); concrete.col.push(dark.r, dark.g, dark.b); concrete.uv.push(0.01, 0.01); }
        concrete.idx.push(ub, ub + 1, ub + 2, ub, ub + 2, ub + 3, ub, ub + 2, ub + 1, ub, ub + 3, ub + 2);
      }
      // pillars and lamps
      if (i % 10 === 0 && a.y > 4.5) {
        concrete.box(a.x - 1, a.x + 1, -0.5, a.y - 1.2, a.z - 1, a.z + 1, dark);
        this.addCollider({ minX: a.x - 1, maxX: a.x + 1, minZ: a.z - 1, maxZ: a.z + 1, minY: -1, maxY: a.y - 1.3, type: 'building' });
      }
      if (i % 14 === 7) {
        const lx = a.x + a.ox * (half - 0.2), lz = a.z + a.oz * (half - 0.2);
        concrete.box(lx - 0.1, lx + 0.1, a.y + 1, a.y + 8, lz - 0.1, lz + 0.1, C('#4a4f55'));
        const hx = a.x + a.ox * (half - 2), hz = a.z + a.oz * (half - 2);
        concrete.box(Math.min(lx, hx) - 0.08, Math.max(lx, hx) + 0.08, a.y + 7.9, a.y + 8.05, Math.min(lz, hz) - 0.08, Math.max(lz, hz) + 0.08, C('#4a4f55'));
        glow.box(hx - 0.35, hx + 0.35, a.y + 7.75, a.y + 7.9, hz - 0.35, hz + 0.35, C('#ffe6b8'));
      }
    }
    this.fwyPath = smp;
  }

  buildAirport({ walk, grass, plain, gls, neon }) {
    const A = AIRPORT, CW = CAUSEWAY;
    // land + causeway
    walk.box(A.minX, A.maxX, -4, CURB, A.minZ, A.maxZ, C('#8fa070'), null);
    grass.plane(A.minX, A.maxX, A.minZ, A.maxZ, CURB + 0.005, C('#ffffff'), 8);
    walk.box(CW.minX, CW.maxX, -4, CURB, CW.minZ, CW.maxZ, C('#9a958c'), null);
    // asphalt from the freeway's sea-side edge, across the coastal strip and the causeway, onto the airport road
    plain.box(CW.minX + 1, CW.maxX - 1, CURB, CURB + 0.06, FWY.D + FWY.half - 0.2, A.minZ + 2, C('#36373b'));
    for (let z = FWY.D + FWY.half + 2; z < A.minZ; z += 6) plain.box(-0.1, 0.1, CURB + 0.06, CURB + 0.075, z, z + 3, C('#e8c547'));
    for (const sx of [CW.minX, CW.maxX - 0.4]) {
      plain.box(sx, sx + 0.4, CURB, CURB + 1.0, CW.minZ, CW.maxZ, C('#d6d1c6'));
      this.addCollider({ minX: sx, maxX: sx + 0.4, minZ: CW.minZ, maxZ: CW.maxZ, maxY: 1.2, type: 'barrier' });
    }
    // landside road, parking, terminal
    const asphalt = C('#37383c'), concrete = C('#a6a49c');
    plain.box(-280, 12, CURB, CURB + 0.04, 590, 600, asphalt);
    walk.plane(20, 130, 590, 622, CURB + 0.05, C('#6e6e72'));
    for (let x = 25; x < 128; x += 5.5) for (const z of [600, 614]) { plain.box(x - 0.05, x + 0.05, CURB + 0.01, CURB + 0.02, z - 3, z + 3, C('#eee')); if (Math.random() < 0.6) this.parkedSpots.push({ x: x + 2.7, z, h: z < 607 ? Math.PI : 0 }); }
    gls.box(-260, -40, CURB, 15, 602, 622, C('#7fa3c0'), { su: 18, sv: 22, ou: 0, ov: 0 });
    plain.box(-266, -34, 15, 16.2, 597, 627, C('#e8e8ea'));
    for (let x = -255; x <= -45; x += 15) plain.box(x - 0.3, x + 0.3, CURB, 15, 597.5, 598.1, C('#d8d8da'));
    this.addCollider({ minX: -260, maxX: -40, minZ: 602, maxZ: 622, maxY: 16, type: 'building' });
    this.landmarks.push({ kind: 'airsign', x: -150, y: 16.2, z: 597 });
    // jet bridges
    for (const x of [-220, -160, -100]) { plain.box(x - 1.5, x + 1.5, 4, 7, 622, 636, C('#c8c8cc')); this.addCollider({ minX: x - 1.5, maxX: x + 1.5, minZ: 622, maxZ: 636, minY: 3.6, maxY: 7.2, type: 'building' }); }
    // apron, taxiway, runway
    walk.plane(-300, 130, 626, 682, CURB + 0.05, concrete);
    plain.box(-370, 370, CURB, CURB + 0.06, 684, 698, asphalt);
    for (let x = -370; x < 370; x += 10) plain.box(x, x + 6, CURB + 0.06, CURB + 0.075, 690.8, 691.2, C('#e8c547'));
    for (const x of [-300, 0, 300]) { plain.box(x - 7, x + 7, CURB, CURB + 0.06, 698, 706, asphalt); }
    this.runway = { minX: -370, maxX: 370, minZ: 705, maxZ: 735 };
    // helipad
    plain.box(-345, -305, CURB, CURB + 0.3, 622, 662, C('#5a5a5e'));
    this.landmarks.push({ kind: 'helipad', x: -325, y: CURB + 0.31, z: 642 });
    // hangars + control tower
    for (const hx of [160, 215, 270]) {
      plain.box(hx - 24, hx + 24, CURB, 3, 600, 650, C('#8e9296'));
      this.landmarks.push({ kind: 'hangar', x: hx, z: 625 });
      this.addCollider({ minX: hx - 24, maxX: hx + 24, minZ: 600, maxZ: 650, maxY: 24, type: 'building' });
    }
    this.landmarks.push({ kind: 'tower', x: 95, z: 640 });
    this.addCollider({ minX: 91, maxX: 99, minZ: 636, maxZ: 644, maxY: 46, type: 'building' });
    // runway edge lights
    this.airLights = [];
    for (let x = -370; x <= 370; x += 30) for (const z of [704, 736]) this.airLights.push({ x, z });
    for (let k = 1; k <= 6; k++) for (const sx of [-1, 1]) this.airLights.push({ x: sx * (370 + k * 12), z: 720 });
    this.planeSlots = [
      { type: 'skylark', x: -240, z: 650, h: 0 }, { type: 'skylark', x: -205, z: 650, h: 0 },
      { type: 'vortex', x: -160, z: 654, h: 0 }, { type: 'albatross', x: -70, z: 655, h: 0 },
      { type: 'hornet', x: -325, z: 642, h: Math.PI / 2 },
    ];
    this.locations.airport = { x: 0, z: 600, name: 'Solano International', icon: '✈', color: '#9fd3ff' };
  }

  // Landmarks and one-off set pieces that need their own meshes / animation.
  buildLandmarks() {
    const scene = this.scene;
    const MAT_GLASS = () => new THREE.MeshPhysicalMaterial({ color: '#16222c', metalness: 0.3, roughness: 0.05, envMapIntensity: 1.6 });
    if (this.runway) {
      const R = this.runway, t = makeRunwayTexture();
      t.repeat.set(1, (R.maxX - R.minX) / 120);
      const geo = new THREE.PlaneGeometry(R.maxZ - R.minZ, R.maxX - R.minX);
      geo.rotateX(-Math.PI / 2); geo.rotateY(Math.PI / 2);
      const m = new THREE.Mesh(geo, this.runwayMat = new THREE.MeshStandardMaterial({ map: t, roughness: 0.85 }));
      m.position.set((R.minX + R.maxX) / 2, CURB + 0.07, (R.minZ + R.maxZ) / 2); m.receiveShadow = true;
      decal(this.runwayMat, 2);
      scene.add(m);
      // threshold piano keys
      const keys = new THREE.MeshStandardMaterial({ color: '#ececec', roughness: 0.7 });
      for (const ex of [R.minX + 6, R.maxX - 18]) for (let k = 0; k < 8; k++) {
        const kz = R.minZ + 3 + k * 3.2;
        const km = new THREE.Mesh(new THREE.PlaneGeometry(12, 1.6).rotateX(-Math.PI / 2), keys);
        km.position.set(ex + 6, CURB + 0.09, kz); scene.add(km);
      }
      const L = this.airLights;
      this.airLightMat = new THREE.MeshBasicMaterial({ color: '#ffffff' });
      const im = new THREE.InstancedMesh(new THREE.BoxGeometry(0.5, 0.35, 0.5), this.airLightMat, L.length);
      const m4 = new THREE.Matrix4();
      L.forEach((p, i) => { m4.makeTranslation(p.x, CURB + 0.2, p.z); im.setMatrixAt(i, m4); });
      scene.add(im);
    }
    const std = (color, rough = 0.6, metal = 0, extra = {}) => new THREE.MeshStandardMaterial({ color, roughness: rough, metalness: metal, ...extra });
    const add = (geo, mat, x, y, z, shadow = true) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = shadow; m.receiveShadow = true; scene.add(m); return m; };
    this.animated = [];
    const domeMat = std('#dfe3e8', 0.25, 0.85);
    const goldMat = std('#d9a93a', 0.25, 1);
    // lit signs (gas, motel, malls)
    this.signMats = [];
    for (const sg of this.signs || []) {
      const c = document.createElement('canvas'); c.width = 256; c.height = Math.round(256 * sg.h / sg.w);
      const g = c.getContext('2d');
      g.fillStyle = sg.col; g.fillRect(0, 0, c.width, c.height);
      g.strokeStyle = 'rgba(255,255,255,0.8)'; g.lineWidth = 6; g.strokeRect(6, 6, c.width - 12, c.height - 12);
      g.fillStyle = '#ffffff'; g.textAlign = 'center'; g.textBaseline = 'middle';
      g.font = `900 ${Math.min(72, c.height * (sg.sub ? 0.42 : 0.6))}px sans-serif`;
      g.fillText(sg.text, c.width / 2, c.height * (sg.sub ? 0.36 : 0.52), c.width - 24);
      if (sg.sub) { g.font = `700 ${c.height * 0.22}px sans-serif`; g.fillStyle = '#ffe9a0'; g.fillText(sg.sub, c.width / 2, c.height * 0.76, c.width - 24); }
      const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
      const m = new THREE.MeshStandardMaterial({ map: t, emissiveMap: t, emissive: new THREE.Color('#ffffff'), emissiveIntensity: 0.3, roughness: 0.5 });
      this.signMats.push(m);
      const box = new THREE.Mesh(new THREE.BoxGeometry(sg.w, sg.h, 0.3), [std('#333'), std('#333'), std('#333'), std('#333'), m, m]);
      box.position.set(sg.x, sg.y, sg.z); box.castShadow = true;
      scene.add(box);
    }
    const deckCars = this.landmarks.filter((l) => l.kind === 'deckCar');
    if (deckCars.length) {
      const geo = new THREE.BoxGeometry(1.8, 1.3, 4.3).translate(0, 0.65, 0);
      const im = new THREE.InstancedMesh(geo, new THREE.MeshPhysicalMaterial({ color: '#ffffff', metalness: 0.5, roughness: 0.35, clearcoat: 1 }), deckCars.length);
      const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), up = new THREE.Vector3(0, 1, 0), cc = new THREE.Color();
      deckCars.forEach((d, i) => { q.setFromAxisAngle(up, d.h); m4.compose(new THREE.Vector3(d.x, d.y, d.z), q, new THREE.Vector3(1, 1, 1)); im.setMatrixAt(i, m4); im.setColorAt(i, cc.set(['#c0392b', '#2980b9', '#ecf0f1', '#2c3e50', '#7f8c8d', '#111'][i % 6])); });
      im.castShadow = true; scene.add(im);
    }
    for (const l of this.landmarks) {
      if (l.kind === 'dome') {
        add(new THREE.SphereGeometry(l.r, 28, 14, 0, Math.PI * 2, 0, Math.PI / 2), domeMat, l.x, l.y, l.z);
        if (l.r > 5) add(new THREE.BoxGeometry(1.4, l.r * 0.95, l.r * 2.05), std('#22262b', 0.5, 0.3), l.x, l.y + l.r * 0.45, l.z);
      } else if (l.kind === 'tank') {
        add(new THREE.CylinderGeometry(1.4, 1.4, 2.6, 14), std('#7a5a3c', 0.9), l.x, l.y + 1.3, l.z);
        add(new THREE.ConeGeometry(1.55, 1.0, 14), std('#4a4038', 0.8), l.x, l.y + 3.1, l.z);
      } else if (l.kind === 'statue') {
        const g = new THREE.TorusKnotGeometry(1.3, 0.38, 80, 10, 2, 3);
        const m = add(g, goldMat, l.x, l.y + 2.2, l.z);
        this.animated.push({ kind: 'spin', obj: m, speed: 0.25 });
      } else if (l.kind === 'jets') {
        const jetMat = new THREE.MeshStandardMaterial({ color: '#dff6ff', transparent: true, opacity: 0.55, roughness: 0.1 });
        for (let k = 0; k < 8; k++) {
          const a = (k / 8) * Math.PI * 2;
          const m = add(new THREE.CylinderGeometry(0.05, 0.12, 1, 6).translate(0, 0.5, 0), jetMat, l.x + Math.cos(a) * 5.5, l.y, l.z + Math.sin(a) * 5.5, false);
          this.animated.push({ kind: 'jet', obj: m, phase: k * 0.7 });
        }
      } else if (l.kind === 'arena') {
        const body = add(new THREE.CylinderGeometry(l.r, l.r + 1.5, 18, 48, 1, true), std('#c9ccd2', 0.4, 0.5, { side: THREE.DoubleSide }), l.x, 9.15, l.z);
        body.receiveShadow = true;
        add(new THREE.SphereGeometry(l.r + 1, 48, 10, 0, Math.PI * 2, 0, Math.PI * 0.32), std('#e8ecf0', 0.35, 0.4), l.x, 18.15 - (l.r + 1) * Math.cos(Math.PI * 0.32) + 0.5, l.z);
        const led = new THREE.Mesh(new THREE.CylinderGeometry(l.r + 0.08, l.r + 0.08, 3, 48, 1, true), this.arenaLedMat = new THREE.MeshBasicMaterial({ color: '#2ad4ff' }));
        led.position.set(l.x, 13, l.z); scene.add(led);
        for (let k = 0; k < 4; k++) {
          const a = (k / 4) * Math.PI * 2 + Math.PI / 4;
          add(new THREE.BoxGeometry(8, 5, 4), std('#3a3f45', 0.4, 0.6), l.x + Math.cos(a) * (l.r + 1), 2.6, l.z + Math.sin(a) * (l.r + 1)).rotation.y = -a;
        }
      } else if (l.kind === 'mural') {
        const c = document.createElement('canvas'); c.width = 512; c.height = 256;
        const g = c.getContext('2d');
        const gr = g.createLinearGradient(0, 0, 0, 256); gr.addColorStop(0, '#ff6a3d'); gr.addColorStop(0.55, '#ffc46b'); gr.addColorStop(1, '#6a2c70');
        g.fillStyle = gr; g.fillRect(0, 0, 512, 256);
        g.fillStyle = '#ffe9a8'; g.beginPath(); g.arc(256, 150, 60, 0, Math.PI * 2); g.fill();
        g.fillStyle = '#2a1030';
        for (const px of [80, 420, 460]) { g.fillRect(px, 90, 8, 170); for (let f = 0; f < 6; f++) { g.beginPath(); g.ellipse(px + 4, 90, 50, 10, f * 0.5, 0, Math.PI * 2); g.fill(); } }
        g.fillRect(0, 200, 512, 56);
        g.font = 'italic 900 64px sans-serif'; g.textAlign = 'center'; g.lineWidth = 8; g.strokeStyle = '#2a1030'; g.fillStyle = '#ffffff';
        g.strokeText('SOUTHSIDE', 256, 240); g.fillText('SOUTHSIDE', 256, 240);
        const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
        add(new THREE.BoxGeometry(0.5, 7, 16), std('#9a5040', 0.9), l.x, CURB + 3.5, l.z - 8);
        const m = add(new THREE.PlaneGeometry(16, 7), std('#ffffff', 0.8, 0, { map: t }), l.x + 0.26, CURB + 3.5, l.z - 8, false);
        m.rotation.y = Math.PI / 2;
        this.addCollider({ minX: l.x - 0.25, maxX: l.x + 0.25, minZ: l.z - 16, maxZ: l.z, maxY: 7.2, type: 'building' });
      } else if (l.kind === 'barrel') {
        add(new THREE.CylinderGeometry(0.4, 0.4, 1.0, 12), std('#5a4a3a', 0.7, 0.5), l.x, CURB + 0.5, l.z);
        this.addCollider({ minX: l.x - 0.4, maxX: l.x + 0.4, minZ: l.z - 0.4, maxZ: l.z + 0.4, maxY: 1.2, type: 'pole' });
        (this.fires = this.fires || []).push({ x: l.x, y: CURB + 1.05, z: l.z });
      } else if (l.kind === 'ferris') {
        const grp = new THREE.Group(); grp.position.set(l.x, 27, l.z); scene.add(grp);
        const frame = std('#f4f4f4', 0.35, 0.6);
        const legGeo = new THREE.CylinderGeometry(0.45, 0.6, 28, 8);
        for (const [dz, dx] of [[-9, -2], [9, -2], [-9, 2], [9, 2]]) { const m = add(legGeo, frame, l.x + dx, 13.8, l.z + dz); m.rotation.x = (dz > 0 ? 1 : -1) * 0.32; }
        add(new THREE.CylinderGeometry(0.8, 0.8, 6, 12).rotateZ(Math.PI / 2), frame, l.x, 27, l.z);
        const wheel = new THREE.Group(); grp.add(wheel);
        const Rw = 22;
        for (const dx of [-1.4, 1.4]) { const rim = new THREE.Mesh(new THREE.TorusGeometry(Rw, 0.32, 6, 72).rotateY(Math.PI / 2), frame); rim.position.x = dx; wheel.add(rim); }
        const NG = 18;
        const bulbMat = this.ferrisBulbMat = new THREE.MeshBasicMaterial({ color: '#ffffff' });
        const bulbs = new THREE.InstancedMesh(new THREE.SphereGeometry(0.28, 6, 4), bulbMat, NG * 4);
        const m4 = new THREE.Matrix4(); let bi = 0;
        for (let k = 0; k < NG; k++) {
          const a = (k / NG) * Math.PI * 2;
          const sp = new THREE.Mesh(new THREE.BoxGeometry(0.2, Rw, 0.2), frame);
          sp.position.set(0, Math.cos(a) * Rw / 2, Math.sin(a) * Rw / 2); sp.rotation.x = -a; wheel.add(sp);
          for (const f of [0.55, 0.78, 1.0]) for (const dx of f === 1.0 ? [-1.4, 1.4] : [0]) { if (bi >= NG * 4) break; m4.makeTranslation(dx, Math.cos(a) * Rw * f, Math.sin(a) * Rw * f); bulbs.setMatrixAt(bi++, m4); }
          const gondola = new THREE.Group();
          gondola.position.set(0, Math.cos(a) * Rw, Math.sin(a) * Rw);
          const cab = new THREE.Mesh(new THREE.CylinderGeometry(1.3, 1.1, 2.0, 8), std(['#ff4d6d', '#ffd23d', '#3dd6ff', '#7dff5a'][k % 4], 0.4, 0.2));
          cab.position.y = -1.8; cab.castShadow = true;
          const roof = new THREE.Mesh(new THREE.ConeGeometry(1.4, 0.6, 8), frame); roof.position.y = -0.5;
          gondola.add(cab, roof);
          wheel.add(gondola);
          this.animated.push({ kind: 'gondola', obj: gondola, wheel });
        }
        bulbs.count = bi; wheel.add(bulbs);
        this.animated.push({ kind: 'wheel', obj: wheel, speed: 0.06 });
      } else if (l.kind === 'hangar') {
        const roof = new THREE.CylinderGeometry(24, 24, 50, 32, 1, true, -Math.PI / 2, Math.PI);
        roof.rotateX(Math.PI / 2);
        const m = add(roof, std('#c4c9ce', 0.4, 0.7, { side: THREE.DoubleSide }), l.x, 3, l.z);
        m.scale.y = 0.85;
        add(new THREE.CircleGeometry(24, 32, 0, Math.PI), std('#9aa0a6', 0.6, 0.5, { side: THREE.DoubleSide }), l.x, 3, l.z - 25).scale.y = 0.85;
        const door = add(new THREE.PlaneGeometry(40, 17), std('#3a3f45', 0.5, 0.6, { side: THREE.DoubleSide }), l.x, 11.5, l.z + 25.05);
        door.receiveShadow = false;
      } else if (l.kind === 'tower') {
        add(new THREE.CylinderGeometry(2.6, 3.4, 36, 16), std('#e6e4de', 0.5, 0.1), l.x, CURB + 18, l.z);
        add(new THREE.CylinderGeometry(6, 4.2, 6, 16), MAT_GLASS(), l.x, CURB + 39, l.z);
        add(new THREE.CylinderGeometry(6.6, 6.6, 0.8, 16), std('#3a3f45', 0.5, 0.6), l.x, CURB + 42.4, l.z);
        add(new THREE.CylinderGeometry(0.15, 0.15, 6, 6), std('#d0d0d0', 0.3, 0.8), l.x, CURB + 45.8, l.z);
        this.towerBeacon = add(new THREE.SphereGeometry(0.4, 8, 6), new THREE.MeshBasicMaterial({ color: new THREE.Color(3, 0.2, 0.2) }), l.x, CURB + 49, l.z, false);
      } else if (l.kind === 'airsign') {
        const c = document.createElement('canvas'); c.width = 1024; c.height = 128;
        const g = c.getContext('2d');
        g.fillStyle = '#0d2a4a'; g.fillRect(0, 0, 1024, 128);
        g.fillStyle = '#ffffff'; g.font = 'bold 84px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
        g.fillText('SOLANO INTERNATIONAL', 512, 68);
        const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
        const m = add(new THREE.PlaneGeometry(64, 8), new THREE.MeshStandardMaterial({ map: t, emissiveMap: t, emissive: new THREE.Color('#ffffff'), emissiveIntensity: 0.4 }), l.x, l.y + 4.2, l.z - 0.1, false);
        m.rotation.y = Math.PI;
        this.airSignMat = m.material;
      } else if (l.kind === 'helipad') {
        const c = document.createElement('canvas'); c.width = 256; c.height = 256;
        const g = c.getContext('2d');
        g.fillStyle = '#4a4a4e'; g.fillRect(0, 0, 256, 256);
        g.strokeStyle = '#f2f2f2'; g.lineWidth = 10; g.beginPath(); g.arc(128, 128, 100, 0, Math.PI * 2); g.stroke();
        g.fillStyle = '#f2f2f2'; g.font = 'bold 150px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('H', 128, 136);
        const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
        add(new THREE.PlaneGeometry(36, 36).rotateX(-Math.PI / 2), std('#ffffff', 0.8, 0, { map: t }), l.x, l.y + 0.01, l.z, false);
      } else if (l.kind === 'lighthouse') {
        const H = 30;
        const geo = new THREE.CylinderGeometry(2.0, 3.0, H, 16, 10);
        const cols = []; const p = geo.attributes.position;
        for (let i = 0; i < p.count; i++) { const band = Math.floor(((p.getY(i) + H / 2) / H) * 5 + 0.001); const red = band % 2 === 1; cols.push(red ? 0.75 : 0.95, red ? 0.12 : 0.95, red ? 0.1 : 0.95); }
        geo.setAttribute('color', new THREE.Float32BufferAttribute(cols, 3));
        add(geo, std('#ffffff', 0.6, 0, { vertexColors: true }), l.x, CURB + H / 2, l.z);
        add(new THREE.CylinderGeometry(2.8, 2.8, 0.4, 16), std('#2a2c30', 0.5, 0.6), l.x, CURB + H + 0.2, l.z);
        this.lighthouseLamp = add(new THREE.CylinderGeometry(1.5, 1.5, 2.2, 12), new THREE.MeshBasicMaterial({ color: '#fff4c8' }), l.x, CURB + H + 1.5, l.z, false);
        add(new THREE.ConeGeometry(1.9, 1.6, 12), std('#b01818', 0.5, 0.3), l.x, CURB + H + 3.4, l.z);
        const beam = new THREE.Mesh(new THREE.ConeGeometry(5, 90, 16, 1, true).translate(0, -45, 0).rotateZ(Math.PI / 2), new THREE.MeshBasicMaterial({ color: '#fff6d0', transparent: true, opacity: 0.12, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }));
        beam.position.set(l.x, CURB + H + 1.5, l.z);
        scene.add(beam);
        this.lighthouseBeam = beam;
      }
    }
  }

  buildProps() {
    const scene = this.scene;
    const mk = (geos, color, rough = 0.6, metal = 0.2) => ({ geo: mergeGeometries(geos), mat: new THREE.MeshStandardMaterial({ color, roughness: rough, metalness: metal }) });
    const B = (w, h, d, x, y, z) => new THREE.BoxGeometry(w, h, d).translate(x, y, z);
    const defs = {
      bench: [mk([B(1.8, 0.08, 0.45, 0, 0.62, 0), B(1.8, 0.4, 0.06, 0, 0.9, -0.2)], '#6b4a2e', 0.8, 0), mk([B(0.08, 0.47, 0.4, -0.8, 0.39, 0), B(0.08, 0.47, 0.4, 0.8, 0.39, 0)], '#2b2f33', 0.4, 0.8)],
      bin: [mk([new THREE.CylinderGeometry(0.28, 0.25, 0.95, 12).translate(0, 0.62, 0)], '#2f5a3a', 0.5, 0.4)],
      hydrant: [mk([new THREE.CylinderGeometry(0.13, 0.16, 0.6, 10).translate(0, 0.45, 0), new THREE.SphereGeometry(0.14, 10, 6).translate(0, 0.75, 0), B(0.42, 0.09, 0.09, 0, 0.55, 0)], '#c8261e', 0.45, 0.3)],
      shelter: [mk([B(3.2, 0.1, 1.5, 0, 2.6, -0.1), B(0.08, 2.45, 0.08, -1.5, 1.38, -0.75), B(0.08, 2.45, 0.08, 1.5, 1.38, -0.75), B(3.0, 0.08, 0.4, 0, 0.6, -0.6)], '#3a3f45', 0.4, 0.7),
        mk([B(3.0, 1.9, 0.04, 0, 1.55, -0.8)], '#9fc3d8', 0.05, 0.6)],
    };
    const radius = { bench: 0.5, bin: 0.3, hydrant: 0.2, shelter: 0 };
    const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), up = new THREE.Vector3(0, 1, 0), one = new THREE.Vector3(1, 1, 1), pos = new THREE.Vector3();
    for (const [kind, list] of Object.entries(this.props)) {
      if (!list.length) continue;
      for (const part of defs[kind]) {
        const im = new THREE.InstancedMesh(part.geo, part.mat, list.length);
        list.forEach((p, i) => { q.setFromAxisAngle(up, p.h); pos.set(p.x, this.groundHeight(p.x, p.z), p.z); m4.compose(pos, q, one); im.setMatrixAt(i, m4); });
        im.castShadow = true;
        if (kind === 'shelter' && part === defs.shelter[1]) { part.mat.transparent = true; part.mat.opacity = 0.45; im.castShadow = false; }
        scene.add(im);
      }
      if (radius[kind]) for (const p of list) this.addCollider({ minX: p.x - radius[kind], maxX: p.x + radius[kind], minZ: p.z - radius[kind], maxZ: p.z + radius[kind], maxY: 1.1 + terrainH(p.x, p.z), type: 'pole' });
    }
  }

  // Low hazy mountain range on the horizon (mainland across the bay)
  buildMountains() {
    const pos = [], idx = [];
    const segs = 120, R0 = 1250, rnd = mulberry32(31);
    const hts = [];
    for (let i = 0; i <= segs; i++) {
      const a = (i / segs) * Math.PI * 2;
      // taller to the north-west, almost flat to the east (open ocean)
      const bias = Math.max(0, Math.cos(a - Math.PI * 1.25));
      const h = (40 + 160 * bias * bias) * (0.6 + 0.6 * Math.abs(Math.sin(a * 7.3 + rnd() * 2)) + rnd() * 0.3);
      hts.push(h);
      pos.push(Math.cos(a) * R0, -5, Math.sin(a) * R0, Math.cos(a) * (R0 + 120), h, Math.sin(a) * (R0 + 120));
      if (i < segs) { const b = i * 2; idx.push(b, b + 1, b + 2, b + 1, b + 3, b + 2); }
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    geo.setIndex(idx);
    this.mountainMat = new THREE.MeshBasicMaterial({ color: '#7f93a8', fog: false, side: THREE.DoubleSide });
    const m = new THREE.Mesh(geo, this.mountainMat);
    m.renderOrder = -0.5;
    this.scene.add(m);
  }

  setNight(f, rain = 0) {
    // f: 0 day .. 1 full night. Emissive values above 1 feed the bloom pass.
    for (const m of this.buildingMats) m.emissiveIntensity = f * 0.95;
    this.shopMat.emissiveIntensity = 0.25 + f * 0.85;
    this.lightPoolMat.opacity = f * 0.9;
    this.lampHeadMat.color.setRGB(0.5 + f * 2.8, 0.5 + f * 2.3, 0.5 + f * 1.4);
    const n = 0.9 + f * 1.8;
    this.neonMat.color.setRGB(n, n, n);
    // wet streets: darker and glossier
    for (const m of this.roadMats) { m.roughness = 0.88 - rain * 0.62; m.color.setScalar(1 - rain * 0.35); }
    this.walkMat.roughness = 0.92 - rain * 0.5;
    this.adMat.emissiveIntensity = 0.12 + f * 0.9;
    this.fwyMat.roughness = 0.85 - rain * 0.55;
    this.night = f;
    if (this.ferrisBulbMat) { const b = 0.4 + f * 2.6; this.ferrisBulbMat.color.setRGB(b, b * 0.85, b * 0.6); }
    if (this.arenaLedMat) this.arenaLedMat.color.setRGB(0.3 + f * 0.6, 0.9 + f * 1.4, 1.2 + f * 1.8);
    if (this.lighthouseBeam) this.lighthouseBeam.visible = f > 0.3;
    if (this.airLightMat) this.airLightMat.color.setRGB(0.8 + f * 2.5, 0.8 + f * 2.2, 0.7 + f * 1.4);
    if (this.airSignMat) this.airSignMat.emissiveIntensity = 0.3 + f * 1.2;
    for (const m of this.signMats || []) m.emissiveIntensity = 0.25 + f * 1.3;
    if (this.lighthouseLamp) this.lighthouseLamp.material.color.setScalar(0.9 + f * 2.5);
  }

  update(dt) {
    this.updateFallenLamps(dt);
    this.seaNormal.offset.x += dt * 0.004;
    this.seaNormal.offset.y += dt * 0.0025;
    this.t = (this.t || 0) + dt;
    for (const a of this.animated || []) {
      if (a.kind === 'wheel') a.obj.rotation.x += a.speed * dt;
      else if (a.kind === 'gondola') a.obj.rotation.x = -a.wheel.rotation.x; // keep cabins upright
      else if (a.kind === 'spin') a.obj.rotation.y += a.speed * dt;
      else if (a.kind === 'jet') a.obj.scale.y = 3 + Math.sin(this.t * 2 + a.phase) * 1.2;
    }
    if (this.lighthouseBeam && this.lighthouseBeam.visible) this.lighthouseBeam.rotation.y += dt * 0.8;
    if (this.towerBeacon) this.towerBeacon.visible = Math.floor(this.t * 1.2) % 2 === 0;
  }

  // Top-down map image for minimap / full map. 1px = 1m scaled.
  buildMapCanvas() {
    const S = 1280, ext = 880; // map covers [-640, 640]
    const c = document.createElement('canvas'); c.width = c.height = S;
    const g = c.getContext('2d');
    const k = S / (ext * 2);
    const X = (x) => (x + ext) * k, Z = (z) => (z + ext) * k;
    g.fillStyle = '#1b4e66'; g.fillRect(0, 0, S, S);
    g.fillStyle = '#3d4a3a'; g.fillRect(X(-LAND), Z(-LAND), 2 * LAND * k, 2 * LAND * k);
    g.fillStyle = '#b8a77a'; g.fillRect(X(LAND - 32), Z(-LAND), (580 - LAND + 32) * k, LAND * k);
    g.fillStyle = '#6d5a42';
    for (const p of this.piers) g.fillRect(X(p.minX), Z(p.minZ), (p.maxX - p.minX) * k, (p.maxZ - p.minZ) * k);
    // roads
    g.fillStyle = '#9a9a9a';
    for (let i = 0; i <= N; i++) {
      const r = roadCoord(i);
      const w = roadW(i);
      g.fillRect(X(r - w / 2), Z(-HALF - ROAD / 2), w * k, (N * CELL + ROAD) * k);
      g.fillRect(X(-HALF - ROAD / 2), Z(r - w / 2), (N * CELL + ROAD) * k, w * k);
    }
    // blocks
    for (let bx = 0; bx < N; bx++) for (let bz = 0; bz < N; bz++) {
      const b = blockBounds(bx, bz);
      const d = districtOf(bx, bz);
      g.fillStyle = { park: '#4f7a3c', parking: '#5c5c60', residential: '#5a6b4c', downtown: '#4a4f5a', midtown: '#555a60', beach: '#8a8060', industrial: '#5b5249', rich: '#4f6e48', hood: '#6a5448', observatory: '#7a8a70', plaza: '#8a7d68', arena: '#5a6a7a', court: '#5a5a70' }[d];
      g.fillRect(X(b.x0), Z(b.z0), (b.x1 - b.x0) * k, (b.z1 - b.z0) * k);
    }
    g.fillStyle = '#2f343c';
    for (const c2 of this.colliders) {
      if (c2.type !== 'building' && c2.type !== 'container') continue;
      g.fillRect(X(c2.minX), Z(c2.minZ), Math.max(1, (c2.maxX - c2.minX) * k), Math.max(1, (c2.maxZ - c2.minZ) * k));
    }
    // airport island
    g.fillStyle = '#4a5a40'; g.fillRect(X(AIRPORT.minX), Z(AIRPORT.minZ), (AIRPORT.maxX - AIRPORT.minX) * k, (AIRPORT.maxZ - AIRPORT.minZ) * k);
    g.fillStyle = '#8a8a8a'; g.fillRect(X(CAUSEWAY.minX), Z(CAUSEWAY.minZ), (CAUSEWAY.maxX - CAUSEWAY.minX) * k, (CAUSEWAY.maxZ - CAUSEWAY.minZ) * k);
    g.fillStyle = '#9a9890'; g.fillRect(X(-300), Z(626), 430 * k, 56 * k);
    g.fillStyle = '#2a2a2e'; g.fillRect(X(-370), Z(705), 740 * k, 30 * k); g.fillRect(X(-370), Z(684), 740 * k, 14 * k);
    g.fillStyle = '#e0e0e0'; g.fillRect(X(-370), Z(719.5), 740 * k, 1);
    g.fillStyle = '#2f343c'; g.fillRect(X(-260), Z(602), 220 * k, 20 * k);
    // hill shading
    for (let z = -500; z < -60; z += 6) for (let x = -500; x < -60; x += 6) {
      const h = terrainH(x, z);
      if (h > 1) { g.fillStyle = `rgba(255,240,200,${Math.min(0.28, h / 160)})`; g.fillRect(X(x), Z(z), 6 * k + 1, 6 * k + 1); }
    }
    // freeway ring
    if (this.fwyPath) {
      g.strokeStyle = '#2b2b2b'; g.lineWidth = 16 * k; g.beginPath();
      this.fwyPath.forEach((p, i) => (i ? g.lineTo(X(p.x), Z(p.z)) : g.moveTo(X(p.x), Z(p.z)))); g.closePath(); g.stroke();
      g.strokeStyle = '#c9c4b8'; g.lineWidth = 12 * k; g.stroke();
      g.strokeStyle = '#e8c547'; g.lineWidth = 1; g.stroke();
    }
    // landmarks
    g.fillStyle = '#e8e8e8';
    for (const l of this.landmarks) if (l.kind === 'arena') { g.beginPath(); g.arc(X(l.x), Z(l.z), l.r * k, 0, Math.PI * 2); g.fill(); }
    this.mapCanvas = c;
    this.mapExt = ext;
  }
}

// Curved palm trunk and a crown of drooping fronds (alpha-textured).
function makePalmGeometry() {
  const H = 7.5;
  const trunk = new THREE.CylinderGeometry(0.15, 0.27, H, 7, 7);
  trunk.translate(0, H / 2, 0);
  const tp = trunk.attributes.position;
  const bend = (y) => 0.03 * y * y;
  for (let i = 0; i < tp.count; i++) {
    const y = tp.getY(i);
    const ring = 1 + 0.06 * Math.sin(y * 9); // growth rings
    tp.setXYZ(i, tp.getX(i) * ring + bend(y), y, tp.getZ(i) * ring);
  }
  trunk.computeVertexNormals();
  // leaf texture: a feathery frond
  const c = document.createElement('canvas'); c.width = 64; c.height = 256;
  const g = c.getContext('2d');
  g.strokeStyle = '#5a7a2e'; g.lineWidth = 3;
  g.beginPath(); g.moveTo(32, 0); g.lineTo(32, 256); g.stroke();
  for (let y = 6; y < 250; y += 6) {
    const w = 30 * Math.sin((y / 256) * Math.PI) ** 0.7;
    g.strokeStyle = `rgb(${60 + (y % 20)},${120 + (y % 30)},${40})`;
    g.lineWidth = 3;
    g.beginPath(); g.moveTo(32, y); g.lineTo(32 - w, y + 10); g.stroke();
    g.beginPath(); g.moveTo(32, y); g.lineTo(32 + w, y + 10); g.stroke();
  }
  const leafTex = new THREE.CanvasTexture(c);
  leafTex.colorSpace = THREE.SRGBColorSpace;
  const fronds = [];
  const top = [bend(H), H, 0];
  const nF = 10;
  for (let k = 0; k < nF; k++) {
    const L = 3.6 + (k % 3) * 0.5, segs = 8;
    const pos = [], uv = [], idx = [];
    for (let sI = 0; sI <= segs; sI++) {
      const t = sI / segs;
      const x = t * L, y = 0.6 * t * L * 0.5 - 1.6 * t * t * (1 + (k % 2) * 0.4);
      const w = 0.55;
      pos.push(x, y, -w, x, y, w);
      uv.push(0, 1 - t, 1, 1 - t);
      if (sI < segs) { const b = sI * 2; idx.push(b, b + 2, b + 1, b + 1, b + 2, b + 3); }
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
    geo.setIndex(idx);
    geo.rotateX((k % 2 ? 1 : -1) * 0.25);
    geo.rotateY((k / nF) * Math.PI * 2 + (k % 3) * 0.2);
    geo.translate(top[0], top[1], top[2]);
    geo.computeVertexNormals();
    fronds.push(geo);
  }
  const crown = mergeGeometries(fronds);
  return { trunk, crown, leafTex };
}

function mergeSimple(geos) {
  // merge non-indexed-compatible geometries (positions+normals+uvs)
  const pos = [], nor = [], uv = [], idx = [];
  let off = 0;
  for (const g0 of geos) {
    const g = g0.index ? g0 : g0;
    const P = g.attributes.position, Nn = g.attributes.normal, U = g.attributes.uv;
    for (let i = 0; i < P.count; i++) {
      pos.push(P.getX(i), P.getY(i), P.getZ(i));
      nor.push(Nn.getX(i), Nn.getY(i), Nn.getZ(i));
      uv.push(U ? U.getX(i) : 0, U ? U.getY(i) : 0);
    }
    if (g.index) for (let i = 0; i < g.index.count; i++) idx.push(g.index.getX(i) + off);
    else for (let i = 0; i < P.count; i++) idx.push(i + off);
    off += P.count;
  }
  const out = new THREE.BufferGeometry();
  out.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  out.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
  out.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  out.setIndex(idx);
  return out;
}

export { GeoBuilder };
