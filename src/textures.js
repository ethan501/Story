import * as THREE from 'three';
import { mulberry32 } from './utils.js';

function makeCanvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  return c;
}

function toTex(c, repeat = true) {
  const t = new THREE.CanvasTexture(c);
  if (repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

// 8x8 grid of windows. Wall area stays near-white so per-building vertex colours tint it.
export function makeWindowTextures() {
  const rnd = mulberry32(1234);
  const S = 512, n = 8, cs = S / n;
  const c = makeCanvas(S, S), g = c.getContext('2d');
  const e = makeCanvas(S, S), ge = e.getContext('2d');
  g.fillStyle = '#ececec'; g.fillRect(0, 0, S, S);
  ge.fillStyle = '#000'; ge.fillRect(0, 0, S, S);
  for (let j = 0; j < n; j++) {
    // floor separator line
    g.fillStyle = '#d4d4d4';
    g.fillRect(0, j * cs + cs - 4, S, 4);
    for (let i = 0; i < n; i++) {
      const x = i * cs + 8, y = j * cs + 12, w = cs - 16, h = cs - 22;
      const grad = g.createLinearGradient(x, y, x + w, y + h);
      grad.addColorStop(0, '#3d5468');
      grad.addColorStop(0.5, '#6f8ca5');
      grad.addColorStop(1, '#2a3a4a');
      g.fillStyle = grad;
      g.fillRect(x, y, w, h);
      g.fillStyle = 'rgba(255,255,255,0.18)';
      g.fillRect(x + w / 2 - 1, y, 2, h);
      if (rnd() < 0.4) {
        const warm = rnd() < 0.75;
        const b = 0.55 + rnd() * 0.45;
        ge.fillStyle = warm
          ? `rgb(${255 * b | 0},${205 * b | 0},${120 * b | 0})`
          : `rgb(${190 * b | 0},${225 * b | 0},${255 * b | 0})`;
        ge.fillRect(x, y, w, h);
      }
    }
  }
  return { map: toTex(c), emissive: toTex(e) };
}

export function makeRoadTexture() {
  // One tile covers 80m (one grid cell) centred on an intersection.
  const S = 1024, m = S / 80; // px per metre
  const c = makeCanvas(S, S), g = c.getContext('2d');
  g.fillStyle = '#3a3b3f'; g.fillRect(0, 0, S, S);
  // asphalt noise
  const rnd = mulberry32(99);
  for (let i = 0; i < 9000; i++) {
    const v = 40 + rnd() * 30 | 0;
    g.fillStyle = `rgba(${v},${v},${v + 4},0.5)`;
    g.fillRect(rnd() * S, rnd() * S, 2, 2);
  }
  const mid = 40 * m, half = 8 * m;
  // lane markings outside the intersection box
  const drawLines = (horizontal) => {
    const seg = (a, b) => {
      // yellow double centre line
      g.fillStyle = '#e8c547';
      if (horizontal) { g.fillRect(a, mid - 0.35 * m, b - a, 0.18 * m); g.fillRect(a, mid + 0.17 * m, b - a, 0.18 * m); }
      else { g.fillRect(mid - 0.35 * m, a, 0.18 * m, b - a); g.fillRect(mid + 0.17 * m, a, 0.18 * m, b - a); }
      // white dashed lane dividers
      g.fillStyle = '#e6e6e6';
      for (let p = a; p < b; p += 6 * m) {
        const L = Math.min(3 * m, b - p);
        for (const off of [-4, 4]) {
          if (horizontal) g.fillRect(p, mid + off * m - 0.08 * m, L, 0.16 * m);
          else g.fillRect(mid + off * m - 0.08 * m, p, 0.16 * m, L);
        }
      }
      // edge lines
      g.fillStyle = '#cfcfcf';
      for (const off of [-7.6, 7.6]) {
        if (horizontal) g.fillRect(a, mid + off * m - 0.07 * m, b - a, 0.14 * m);
        else g.fillRect(mid + off * m - 0.07 * m, a, 0.14 * m, b - a);
      }
    };
    seg(0, mid - half - 3.5 * m);
    seg(mid + half + 3.5 * m, S);
    // crosswalk stripes
    g.fillStyle = '#e0e0e0';
    for (const side of [-1, 1]) {
      const base = side < 0 ? mid - half - 3.2 * m : mid + half + 0.4 * m;
      for (let k = -7; k <= 6.5; k += 1.2) {
        if (horizontal) g.fillRect(base, mid + k * m, 2.8 * m, 0.6 * m);
        else g.fillRect(mid + k * m, base, 0.6 * m, 2.8 * m);
      }
    }
    // stop lines
    g.fillStyle = '#eee';
    if (horizontal) {
      g.fillRect(mid - half - 3.6 * m, mid, 0.4 * m, 8 * m);
      g.fillRect(mid + half + 3.2 * m, mid - 8 * m, 0.4 * m, 8 * m);
    } else {
      g.fillRect(mid - 8 * m, mid - half - 3.6 * m, 8 * m, 0.4 * m);
      g.fillRect(mid, mid + half + 3.2 * m, 8 * m, 0.4 * m);
    }
  };
  drawLines(true);
  drawLines(false);
  const t = toTex(c);
  t.anisotropy = 16;
  return t;
}

export function makeConcreteTexture() {
  const S = 256, c = makeCanvas(S, S), g = c.getContext('2d');
  const rnd = mulberry32(7);
  g.fillStyle = '#b9b6ae'; g.fillRect(0, 0, S, S);
  for (let i = 0; i < 3000; i++) {
    const v = 150 + rnd() * 60 | 0;
    g.fillStyle = `rgba(${v},${v},${v - 6},0.35)`;
    g.fillRect(rnd() * S, rnd() * S, 2, 2);
  }
  g.strokeStyle = 'rgba(80,80,80,0.45)'; g.lineWidth = 2;
  for (let i = 0; i <= 4; i++) {
    g.beginPath(); g.moveTo(i * S / 4, 0); g.lineTo(i * S / 4, S); g.stroke();
    g.beginPath(); g.moveTo(0, i * S / 4); g.lineTo(S, i * S / 4); g.stroke();
  }
  return toTex(c);
}

export function makeGrassTexture() {
  const S = 256, c = makeCanvas(S, S), g = c.getContext('2d');
  const rnd = mulberry32(11);
  g.fillStyle = '#5d8a3a'; g.fillRect(0, 0, S, S);
  for (let i = 0; i < 6000; i++) {
    const r = 70 + rnd() * 40 | 0, gg = 120 + rnd() * 60 | 0;
    g.fillStyle = `rgba(${r},${gg},${40 + rnd() * 30 | 0},0.5)`;
    g.fillRect(rnd() * S, rnd() * S, 2, 3);
  }
  return toTex(c);
}

export function makeSandTexture() {
  const S = 256, c = makeCanvas(S, S), g = c.getContext('2d');
  const rnd = mulberry32(13);
  g.fillStyle = '#e3cf9a'; g.fillRect(0, 0, S, S);
  for (let i = 0; i < 6000; i++) {
    const v = rnd();
    g.fillStyle = v < 0.5 ? 'rgba(200,180,130,0.5)' : 'rgba(245,230,190,0.5)';
    g.fillRect(rnd() * S, rnd() * S, 2, 2);
  }
  return toTex(c);
}

export function makeWoodTexture() {
  const S = 256, c = makeCanvas(S, S), g = c.getContext('2d');
  g.fillStyle = '#7a5a3a'; g.fillRect(0, 0, S, S);
  for (let i = 0; i < 8; i++) {
    g.fillStyle = i % 2 ? '#6c4f33' : '#82613f';
    g.fillRect(0, i * 32, S, 30);
  }
  return toTex(c);
}

// Soft round glow used for light pools, headlights, muzzle flashes.
export function makeGlowTexture() {
  const S = 128, c = makeCanvas(S, S), g = c.getContext('2d');
  const grad = g.createRadialGradient(S / 2, S / 2, 0, S / 2, S / 2, S / 2);
  grad.addColorStop(0, 'rgba(255,255,255,1)');
  grad.addColorStop(0.35, 'rgba(255,255,255,0.45)');
  grad.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = grad; g.fillRect(0, 0, S, S);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}
