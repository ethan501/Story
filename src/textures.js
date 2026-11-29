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

function finish(c, color = true) {
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  if (color) t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}
const rgb = (r, g, b) => `rgb(${r | 0},${g | 0},${b | 0})`;

// PBR facade set. kind: 'office' (punched windows) or 'glass' (curtain wall).
// Returns colour map, emissive map (lit windows) and a combined roughness(G)/metalness(B) map.
export function makeFacade(kind, seed) {
  const rnd = mulberry32(seed);
  const S = 512, n = 8, cs = S / n;
  const mk = () => { const c = makeCanvas(S, S); return [c, c.getContext('2d')]; };
  const [cm, gm] = mk(), [ce, ge] = mk(), [cr, gr] = mk();
  ge.fillStyle = '#000'; ge.fillRect(0, 0, S, S);
  const RM = (rough, metal) => rgb(0, rough * 255, metal * 255);
  if (kind === 'office') {
    gm.fillStyle = '#e9e6e0'; gm.fillRect(0, 0, S, S);
    for (let i = 0; i < 2500; i++) { const v = 200 + rnd() * 40; gm.fillStyle = rgb(v, v - 2, v - 6); gm.fillRect(rnd() * S, rnd() * S, 2, 2); }
    gr.fillStyle = RM(0.88, 0); gr.fillRect(0, 0, S, S);
    for (let j = 0; j < n; j++) {
      gm.fillStyle = '#cfcac2'; gm.fillRect(0, j * cs + cs - 5, S, 5); // floor slab line
      for (let i = 0; i < n; i++) {
        const x = i * cs + 9, y = j * cs + 11, w = cs - 18, h = cs - 22;
        gm.fillStyle = '#bdb8b0'; gm.fillRect(x - 3, y - 3, w + 6, h + 7); // frame
        const g = gm.createLinearGradient(x, y, x, y + h);
        g.addColorStop(0, '#5b7287'); g.addColorStop(0.55, '#33475a'); g.addColorStop(1, '#23303d');
        gm.fillStyle = g; gm.fillRect(x, y, w, h);
        gm.fillStyle = 'rgba(30,40,50,0.6)'; gm.fillRect(x + w / 2 - 1, y, 2, h);
        gm.fillStyle = '#f2efe9'; gm.fillRect(x - 4, y + h + 2, w + 8, 3); // sill
        gr.fillStyle = RM(0.06, 0.9); gr.fillRect(x, y, w, h);
        if (rnd() < 0.42) {
          const warm = rnd() < 0.78, b = 0.5 + rnd() * 0.5;
          ge.fillStyle = warm ? rgb(255 * b, 196 * b, 120 * b) : rgb(185 * b, 220 * b, 255 * b);
          ge.fillRect(x, y, w, h);
          if (rnd() < 0.5) { ge.fillStyle = 'rgba(0,0,0,0.55)'; ge.fillRect(x, y, w * (0.2 + rnd() * 0.4), h); } // blinds
        }
      }
    }
  } else {
    // curtain wall: glass with thin mullions and opaque spandrel bands
    const tint = ['#4f7590', '#3f6680', '#5a8a9a', '#46607a'][Math.floor(rnd() * 4)];
    gm.fillStyle = tint; gm.fillRect(0, 0, S, S);
    for (let j = 0; j < n; j++) {
      const g = gm.createLinearGradient(0, j * cs, 0, j * cs + cs);
      g.addColorStop(0, 'rgba(255,255,255,0.10)'); g.addColorStop(1, 'rgba(0,0,0,0.12)');
      gm.fillStyle = g; gm.fillRect(0, j * cs, S, cs);
    }
    gr.fillStyle = RM(0.04, 1.0); gr.fillRect(0, 0, S, S);
    for (let j = 0; j < n; j++) {
      gm.fillStyle = '#2b3a46'; gm.fillRect(0, j * cs + cs - 12, S, 12); // spandrel
      gr.fillStyle = RM(0.35, 0.6); gr.fillRect(0, j * cs + cs - 12, S, 12);
      for (let i = 0; i < n; i++) {
        if (rnd() < 0.38) {
          const b = 0.45 + rnd() * 0.55, warm = rnd() < 0.6;
          ge.fillStyle = warm ? rgb(255 * b, 210 * b, 140 * b) : rgb(200 * b, 230 * b, 255 * b);
          ge.fillRect(i * cs + 2, j * cs, cs - 4, cs - 12);
        }
      }
    }
    gm.fillStyle = '#9aa7b2'; gr.fillStyle = RM(0.4, 0.8);
    for (let i = 0; i <= n; i++) { gm.fillRect(i * cs - 1, 0, 3, S); gr.fillRect(i * cs - 1, 0, 3, S); }
  }
  return { map: finish(cm), emissive: finish(ce), rm: finish(cr, false) };
}

// Ground-floor shop front: one tile = one 6m wide unit.
export function makeShopfront() {
  const rnd = mulberry32(77);
  const W = 512, H = 384;
  const mk = () => { const c = makeCanvas(W, H); return [c, c.getContext('2d')]; };
  const [cm, gm] = mk(), [ce, ge] = mk(), [cr, gr] = mk();
  gm.fillStyle = '#2a2622'; gm.fillRect(0, 0, W, H);
  gr.fillStyle = rgb(0, 0.6 * 255, 0.3 * 255); gr.fillRect(0, 0, W, H);
  ge.fillStyle = '#000'; ge.fillRect(0, 0, W, H);
  // signage band
  gm.fillStyle = '#1b1b1d'; gm.fillRect(0, 0, W, 70);
  // display window
  const wx = 24, wy = 90, ww = 300, wh = 270;
  const g = gm.createLinearGradient(0, wy, 0, wy + wh);
  g.addColorStop(0, '#3e4a52'); g.addColorStop(1, '#1d2328');
  gm.fillStyle = g; gm.fillRect(wx, wy, ww, wh);
  gr.fillStyle = rgb(0, 0.05 * 255, 0.6 * 255); gr.fillRect(wx, wy, ww, wh);
  // interior glow + shelves
  const ig = ge.createLinearGradient(0, wy, 0, wy + wh);
  ig.addColorStop(0, '#ffe2b0'); ig.addColorStop(1, '#a06a30');
  ge.fillStyle = ig; ge.globalAlpha = 0.85; ge.fillRect(wx, wy, ww, wh); ge.globalAlpha = 1;
  ge.fillStyle = 'rgba(0,0,0,0.5)';
  for (let k = 0; k < 4; k++) ge.fillRect(wx, wy + 60 + k * 55, ww, 10);
  for (let k = 0; k < 18; k++) { ge.fillStyle = `hsla(${rnd() * 360},70%,55%,0.9)`; ge.fillRect(wx + 10 + rnd() * (ww - 40), wy + 30 + Math.floor(rnd() * 4) * 55, 14 + rnd() * 20, 22); }
  // door
  gm.fillStyle = '#3a4248'; gm.fillRect(360, 110, 120, 260);
  gm.fillStyle = '#121518'; gm.fillRect(372, 122, 96, 240);
  ge.fillStyle = 'rgba(255,220,160,0.5)'; ge.fillRect(372, 122, 96, 240);
  gr.fillStyle = rgb(0, 0.08 * 255, 0.7 * 255); gr.fillRect(372, 122, 96, 240);
  // frames
  gm.strokeStyle = '#8c8f92'; gm.lineWidth = 6; gm.strokeRect(wx, wy, ww, wh); gm.strokeRect(366, 116, 108, 252);
  return { map: finish(cm), emissive: finish(ce), rm: finish(cr, false) };
}

// Tileable bumpy normal map for water / wet surfaces.
export function makeWaterNormal() {
  const S = 256, c = makeCanvas(S, S), g = c.getContext('2d');
  const img = g.createImageData(S, S);
  const h = new Float32Array(S * S);
  const rnd = mulberry32(5);
  const waves = [];
  for (let k = 0; k < 14; k++) waves.push([Math.floor(rnd() * 6) + 1, Math.floor(rnd() * 6) - 3, rnd() * 6.28, 0.3 + rnd() * 0.7]);
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
    let v = 0;
    for (const [a, b, p, amp] of waves) v += Math.sin(((a * x + b * y) / S) * Math.PI * 2 + p) * amp / (Math.abs(a) + Math.abs(b) + 1);
    h[y * S + x] = v;
  }
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
    const dx = h[y * S + ((x + 1) % S)] - h[y * S + ((x - 1 + S) % S)];
    const dy = h[((y + 1) % S) * S + x] - h[((y - 1 + S) % S) * S + x];
    const nx = -dx * 2, ny = -dy * 2, nz = 1;
    const l = Math.hypot(nx, ny, nz);
    const i = (y * S + x) * 4;
    img.data[i] = (nx / l * 0.5 + 0.5) * 255; img.data[i + 1] = (ny / l * 0.5 + 0.5) * 255; img.data[i + 2] = (nz / l * 0.5 + 0.5) * 255; img.data[i + 3] = 255;
  }
  g.putImageData(img, 0, 0);
  return finish(c, false);
}

// Billboard ads (invented brands). 3x2 atlas, each cell 512x256.
export function makeAdAtlas() {
  const CW = 512, CH = 256;
  const c = makeCanvas(CW * 3, CH * 2), g = c.getContext('2d');
  const ads = [
    { bg: ['#ff3d6e', '#ff9a3d'], title: 'FIZZ', sub: 'the loud cola', fg: '#fff' },
    { bg: ['#0b2a4a', '#1f7ac2'], title: 'CORAL COAST', sub: 'condos from $9.9M', fg: '#ffe7b0' },
    { bg: ['#ffd23d', '#ff8a1a'], title: 'BURGER BLAST', sub: 'now 40% more blast', fg: '#3a1400' },
    { bg: ['#141414', '#3a3a3a'], title: 'VOLTRA', sub: 'drive the future. maybe.', fg: '#3dff8a' },
    { bg: ['#6a2cff', '#ff2ec4'], title: 'NEON 88.1', sub: 'synthwave all night', fg: '#fff' },
    { bg: ['#e8f4ff', '#9ad0ff'], title: 'SOLANO AIR', sub: 'leave while you still can', fg: '#0b2a4a' },
  ];
  ads.forEach((a, i) => {
    const x = (i % 3) * CW, y = Math.floor(i / 3) * CH;
    const gr = g.createLinearGradient(x, y, x + CW, y + CH);
    gr.addColorStop(0, a.bg[0]); gr.addColorStop(1, a.bg[1]);
    g.fillStyle = gr; g.fillRect(x, y, CW, CH);
    g.fillStyle = 'rgba(255,255,255,0.12)';
    g.beginPath(); g.arc(x + CW * 0.85, y + CH * 0.3, 110, 0, Math.PI * 2); g.fill();
    g.fillStyle = a.fg; g.textAlign = 'left'; g.textBaseline = 'middle';
    g.font = 'italic 900 88px sans-serif';
    g.fillText(a.title, x + 28, y + CH * 0.42, CW - 56);
    g.font = '600 34px sans-serif';
    g.fillText(a.sub, x + 30, y + CH * 0.78, CW - 60);
    g.strokeStyle = 'rgba(0,0,0,0.5)'; g.lineWidth = 10; g.strokeRect(x + 5, y + 5, CW - 10, CH - 10);
  });
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

// Brick walk-up facade with punched windows, some boarded up, and street-level graffiti.
export function makeBrickFacade() {
  const rnd = mulberry32(808);
  const S = 512, n = 8, cs = S / n;
  const mk = () => { const c = makeCanvas(S, S); return [c, c.getContext('2d')]; };
  const [cm, gm] = mk(), [ce, ge] = mk(), [cr, gr] = mk();
  ge.fillStyle = '#000'; ge.fillRect(0, 0, S, S);
  gr.fillStyle = rgb(0, 0.92 * 255, 0); gr.fillRect(0, 0, S, S);
  // bricks
  gm.fillStyle = '#d8d0c8'; gm.fillRect(0, 0, S, S);
  const bh = 8, bw = 22;
  for (let y = 0; y < S; y += bh) {
    const off = (y / bh) % 2 ? bw / 2 : 0;
    for (let x = -bw; x < S; x += bw) {
      const v = 0.8 + rnd() * 0.3;
      gm.fillStyle = rgb(225 * v, 215 * v, 205 * v);
      gm.fillRect(x + off + 1, y + 1, bw - 2, bh - 2);
    }
  }
  for (let j = 0; j < n; j++) {
    for (let i = 0; i < n; i++) {
      const x = i * cs + 14, y = j * cs + 10, w = cs - 28, h = cs - 18;
      gm.fillStyle = '#e8e2d8'; gm.fillRect(x - 3, y - 4, w + 6, 5); gm.fillRect(x - 3, y + h, w + 6, 4); // lintel/sill
      const boarded = rnd() < 0.12;
      if (boarded) {
        gm.fillStyle = '#7a6448'; gm.fillRect(x, y, w, h);
        gm.strokeStyle = '#5a4630'; gm.lineWidth = 3;
        for (let k = 0; k < 3; k++) { gm.beginPath(); gm.moveTo(x, y + 8 + k * 14); gm.lineTo(x + w, y + 4 + k * 14); gm.stroke(); }
      } else {
        const g = gm.createLinearGradient(x, y, x, y + h);
        g.addColorStop(0, '#4a5a66'); g.addColorStop(1, '#1e262c');
        gm.fillStyle = g; gm.fillRect(x, y, w, h);
        gm.fillStyle = '#ddd'; gm.fillRect(x + w / 2 - 1, y, 2, h); gm.fillRect(x, y + h / 2 - 1, w, 2);
        gr.fillStyle = RMf(0.1, 0.6); gr.fillRect(x, y, w, h);
        if (rnd() < 0.35) {
          const b = 0.5 + rnd() * 0.5;
          ge.fillStyle = rnd() < 0.8 ? rgb(255 * b, 190 * b, 110 * b) : rgb(140 * b, 180 * b, 255 * b);
          ge.fillRect(x, y, w, h);
          if (rnd() < 0.6) { ge.fillStyle = 'rgba(0,0,0,0.6)'; ge.fillRect(x, y, w, h * (0.3 + rnd() * 0.4)); }
        }
      }
    }
  }
  // graffiti tags along the bottom row (ground floor when ov = 0)
  const tagCols = ['#ff3d9a', '#3dd6ff', '#ffe23d', '#7dff5a', '#ff7a1a', '#b48cff', '#ffffff'];
  const words = ['SOUTH', 'KINGS', 'RAZE', 'ZEK', 'MOB', 'SKY', 'NOVA', 'BLAZE', '305', 'OG'];
  for (let k = 0; k < 9; k++) {
    const x = rnd() * S, y = S - 14 - rnd() * 40;
    gm.save();
    gm.translate(x, y); gm.rotate((rnd() - 0.5) * 0.25);
    gm.font = `italic 900 ${22 + rnd() * 18}px sans-serif`;
    gm.lineWidth = 5; gm.strokeStyle = '#111'; gm.fillStyle = tagCols[Math.floor(rnd() * tagCols.length)];
    const w = words[Math.floor(rnd() * words.length)];
    gm.strokeText(w, 0, 0); gm.fillText(w, 0, 0);
    gm.restore();
  }
  return { map: finish(cm), emissive: finish(ce), rm: finish(cr, false) };
}
const RMf = (rough, metal) => rgb(0, rough * 255, metal * 255);

export function makeChainLink() {
  const S = 128, c = makeCanvas(S, S), g = c.getContext('2d');
  g.clearRect(0, 0, S, S);
  g.strokeStyle = '#b8bec4'; g.lineWidth = 3;
  for (let k = -S; k < S * 2; k += 16) {
    g.beginPath(); g.moveTo(k, 0); g.lineTo(k + S, S); g.stroke();
    g.beginPath(); g.moveTo(k, S); g.lineTo(k + S, 0); g.stroke();
  }
  g.fillStyle = '#8a9096'; g.fillRect(0, 0, 6, S); g.fillRect(0, 0, S, 5); // post + top rail
  return finish(c);
}

// Freeway deck: asphalt with lane lines running along V.
export function makeFreewayTexture() {
  const W = 256, H = 512, c = makeCanvas(W, H), g = c.getContext('2d');
  const rnd = mulberry32(42);
  g.fillStyle = '#3b3c40'; g.fillRect(0, 0, W, H);
  for (let i = 0; i < 5000; i++) { const v = 45 + rnd() * 30 | 0; g.fillStyle = rgb(v, v, v + 3); g.fillRect(rnd() * W, rnd() * H, 2, 2); }
  // deck is 14m wide across U; lines at edges, centre double yellow, lane dashes
  const m = W / 14;
  g.fillStyle = '#e0e0e0'; g.fillRect(0.5 * m, 0, 0.15 * m, H); g.fillRect(W - 0.65 * m, 0, 0.15 * m, H);
  g.fillStyle = '#e8c547'; g.fillRect(7 * m - 0.3 * m, 0, 0.15 * m, H); g.fillRect(7 * m + 0.15 * m, 0, 0.15 * m, H);
  g.fillStyle = '#e6e6e6';
  for (let y = 0; y < H; y += 64) { g.fillRect(3.6 * m, y, 0.15 * m, 30); g.fillRect(10.3 * m, y, 0.15 * m, 30); }
  return finish(c);
}

// Runway: 30m across U, 120m per tile along V. Edge lines, dashed centreline, touchdown bars.
export function makeRunwayTexture() {
  const W = 256, H = 1024, c = makeCanvas(W, H), g = c.getContext('2d');
  const rnd = mulberry32(17);
  g.fillStyle = '#2f3034'; g.fillRect(0, 0, W, H);
  for (let i = 0; i < 9000; i++) { const v = 38 + rnd() * 26 | 0; g.fillStyle = rgb(v, v, v + 2); g.fillRect(rnd() * W, rnd() * H, 2, 2); }
  for (let i = 0; i < 14; i++) { g.fillStyle = 'rgba(15,15,15,0.35)'; g.fillRect(W * 0.3 + rnd() * W * 0.4, rnd() * H, 6 + rnd() * 10, 60 + rnd() * 120); } // tyre marks
  const m = W / 30;
  g.fillStyle = '#ececec';
  g.fillRect(0.6 * m, 0, 0.5 * m, H); g.fillRect(W - 1.1 * m, 0, 0.5 * m, H);
  for (let y = 0; y < H; y += 256) g.fillRect(W / 2 - 0.45 * m, y, 0.9 * m, 128);
  for (const sx of [-1, 1]) for (let y = 300; y < 700; y += 100) g.fillRect(W / 2 + sx * 6 * m - 1.2 * m, y, 2.4 * m, 50);
  return finish(c);
}

// Road segment: U spans the road width (W metres), V runs along it (40m per tile).
export function makeRoadSegTexture(W, avenue) {
  const PX = 16, w = Math.round(W * PX), H = 640; // 16 px per metre, 40m tall
  const c = makeCanvas(w, H), g = c.getContext('2d');
  const rnd = mulberry32(W * 7 + (avenue ? 1 : 0));
  g.fillStyle = '#3a3b3f'; g.fillRect(0, 0, w, H);
  for (let i = 0; i < w * H / 40; i++) { const v = 44 + rnd() * 28 | 0; g.fillStyle = rgb(v, v, v + 3); g.fillRect(rnd() * w, rnd() * H, 2, 2); }
  for (let i = 0; i < 6; i++) { g.fillStyle = 'rgba(20,20,22,0.25)'; g.fillRect(rnd() * w, rnd() * H, 30 + rnd() * 60, 20 + rnd() * 80); } // patches
  const X = (m) => (W / 2 + m) * PX;
  const line = (m, wid, col, dash = 0) => {
    g.fillStyle = col;
    if (!dash) g.fillRect(X(m) - wid * PX / 2, 0, wid * PX, H);
    else for (let y = 0; y < H; y += dash * 2 * PX) g.fillRect(X(m) - wid * PX / 2, y, wid * PX, dash * PX);
  };
  line(-W / 2 + 0.4, 0.15, '#d8d8d8'); line(W / 2 - 0.4, 0.15, '#d8d8d8');
  if (avenue) {
    line(-5.2, 0.15, '#e6e6e6', 3); line(5.2, 0.15, '#e6e6e6', 3);
  } else {
    line(-0.17, 0.12, '#e8c547'); line(0.17, 0.12, '#e8c547');
    line(-4.6, 0.1, 'rgba(230,230,230,0.7)'); line(4.6, 0.1, 'rgba(230,230,230,0.7)'); // parking lane
  }
  return finish(c);
}
export function makeAsphaltTexture() {
  const S = 256, c = makeCanvas(S, S), g = c.getContext('2d');
  const rnd = mulberry32(3);
  g.fillStyle = '#3a3b3f'; g.fillRect(0, 0, S, S);
  for (let i = 0; i < 4000; i++) { const v = 44 + rnd() * 28 | 0; g.fillStyle = rgb(v, v, v + 3); g.fillRect(rnd() * S, rnd() * S, 2, 2); }
  return finish(c);
}
