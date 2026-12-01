export class Input {
  constructor(canvas) {
    this.canvas = canvas;
    this.keys = new Set();
    this.pressed = new Set();
    this.virtual = new Set();
    this.virtualPressed = new Set();
    this.mouse = [false, false, false];
    this.clicked = [false, false, false];
    this.dx = 0; this.dy = 0; this.wheel = 0;
    this.locked = false;
    this.joy = { x: 0, y: 0, active: false };
    this.isTouch = matchMedia('(pointer: coarse)').matches || 'ontouchstart' in window;
    this.enabled = true;

    addEventListener('keydown', (e) => {
      if (e.repeat) return;
      if (['Space', 'ArrowUp', 'ArrowDown', 'Tab'].includes(e.code)) e.preventDefault();
      this.keys.add(e.code); this.pressed.add(e.code);
    });
    addEventListener('keyup', (e) => this.keys.delete(e.code));
    addEventListener('blur', () => { this.keys.clear(); this.mouse = [false, false, false]; });
    addEventListener('mousemove', (e) => {
      // Chrome sometimes reports huge bogus deltas right after pointer lock / recentering: drop them.
      if (Math.abs(e.movementX) >= 200 || Math.abs(e.movementY) >= 200) return;
      if (this.locked) { this.dx += e.movementX; this.dy += e.movementY; }
      // fallback when pointer lock is unavailable: drag with any button to look around
      else if (this.lockFailed && (this.mouse[0] || this.mouse[1] || this.mouse[2])) { this.dx += e.movementX * 1.5; this.dy += e.movementY * 1.5; }
    });
    canvas.addEventListener('mousedown', (e) => {
      this.mouse[e.button] = true; this.clicked[e.button] = true;
    });
    addEventListener('mouseup', (e) => { this.mouse[e.button] = false; });
    addEventListener('wheel', (e) => { this.wheel += Math.sign(e.deltaY); }, { passive: true });
    canvas.addEventListener('contextmenu', (e) => e.preventDefault());
    document.addEventListener('pointerlockchange', () => {
      this.locked = document.pointerLockElement === canvas;
      if (this.locked) this.lockFailed = false;
    });
    document.addEventListener('pointerlockerror', () => { this.lockFailed = true; });
  }
  lock() {
    if (this.isTouch) return;
    try {
      const p = this.canvas.requestPointerLock();
      if (p && p.catch) p.catch(() => { this.lockFailed = true; });
    } catch (e) { this.lockFailed = true; }
  }
  down(code) { return this.keys.has(code) || this.virtual.has(code); }
  hit(code) { return this.pressed.has(code) || this.virtualPressed.has(code); }
  axisX() {
    let v = (this.down('KeyD') || this.down('ArrowRight') ? 1 : 0) - (this.down('KeyA') || this.down('ArrowLeft') ? 1 : 0);
    if (this.joy.active) v = this.joy.x;
    return v;
  }
  axisY() {
    let v = (this.down('KeyW') || this.down('ArrowUp') ? 1 : 0) - (this.down('KeyS') || this.down('ArrowDown') ? 1 : 0);
    if (this.joy.active) v = this.joy.y;
    return v;
  }
  fire() { return this.mouse[0] || this.virtual.has('Fire'); }
  fireHit() { return this.clicked[0] || this.virtualPressed.has('Fire'); }
  aim() { return this.mouse[2] || this.virtual.has('Aim'); }
  aimHit() { return this.clicked[2] || this.virtualPressed.has('Aim'); }
  vpress(code) { this.virtual.add(code); this.virtualPressed.add(code); }
  vrelease(code) { this.virtual.delete(code); }
  endFrame() {
    this.pressed.clear(); this.virtualPressed.clear();
    this.clicked = [false, false, false];
    this.dx = 0; this.dy = 0; this.wheel = 0;
  }
}

// Short haptic pulse on phones that support it (Android; iOS ignores it).
let lastBuzz = 0;
export function buzz(ms = 15) {
  const now = performance.now();
  if (now - lastBuzz < 60) return;
  lastBuzz = now;
  try { if (navigator.vibrate) navigator.vibrate(ms); } catch (e) { /* ignore */ }
}

// Go fullscreen and lock to landscape on the first touch (where the browser allows it).
function goFullscreen() {
  const d = document.documentElement;
  const req = d.requestFullscreen || d.webkitRequestFullscreen;
  if (!req || document.fullscreenElement || document.webkitFullscreenElement) return;
  try {
    const p = req.call(d, { navigationUI: 'hide' });
    const lock = () => { try { const o = screen.orientation; if (o && o.lock) o.lock('landscape').catch(() => {}); } catch (e) { /* ignore */ } };
    if (p && p.then) p.then(lock).catch(() => {}); else lock();
  } catch (e) { /* ignore */ }
}

// Button labels per context: on foot, driving, flying
const LABELS = {
  foot: { Fire: 'FIRE', Aim: 'AIM', Space: 'JUMP', ShiftLeft: 'RUN', KeyF: 'ENTER' },
  car: { Fire: 'SHOOT', Aim: 'AIM', Space: 'BRAKE', ShiftLeft: 'HORN', KeyF: 'EXIT' },
  air: { Fire: 'GUNS', Aim: 'MSL', Space: 'THR&minus;', ShiftLeft: 'THR+', KeyF: 'BAIL' },
  heli: { Fire: 'GUNS', Aim: 'MSL', Space: 'DOWN', ShiftLeft: 'UP', KeyF: 'BAIL' },
};
export function setTouchMode(el, mode) {
  if (!el || el.dataset.mode === mode) return;
  el.dataset.mode = mode;
  const L = LABELS[mode] || LABELS.foot;
  for (const b of el.querySelectorAll('.tbtn')) if (L[b.dataset.code]) b.innerHTML = L[b.dataset.code];
}

// On-screen controls for phones/tablets
export function setupTouch(input, root) {
  const el = document.createElement('div');
  el.id = 'touch';
  el.innerHTML = `
    <div id="joyBase"><div id="joyKnob"></div></div>
    <div class="tbtn b-fire" data-code="Fire">FIRE</div>
    <div class="tbtn b-aim" data-code="Aim">AIM</div>
    <div class="tbtn b-jump" data-code="Space">JUMP</div>
    <div class="tbtn b-enter" data-code="KeyF">ENTER</div>
    <div class="tbtn b-wpn" data-code="KeyE">WPN</div>
    <div class="tbtn small b-run" data-code="ShiftLeft">RUN</div>
    <div class="tbtn small b-job" data-code="KeyT">JOB</div>
    <div class="tbtn small b-map" data-code="KeyM">MAP</div>
    <div class="tbtn small b-pause" data-code="Escape">II</div>
    <div class="tbtn small b-radio" data-code="KeyR">RADIO</div>
  `;
  root.appendChild(el);
  const base = el.querySelector('#joyBase'), knob = el.querySelector('#joyKnob');
  let joyId = null, lookId = null, jx = 0, jy = 0, lx = 0, ly = 0;
  const R = 55;
  for (const b of el.querySelectorAll('.tbtn')) {
    const code = b.dataset.code;
    b.addEventListener('touchstart', (e) => { e.preventDefault(); e.stopPropagation(); input.vpress(code); b.classList.add('on'); buzz(8); }, { passive: false });
    const up = (e) => { e.preventDefault(); input.vrelease(code); b.classList.remove('on'); };
    b.addEventListener('touchend', up, { passive: false });
    b.addEventListener('touchcancel', up, { passive: false });
  }
  const canvas = input.canvas;
  addEventListener('touchend', goFullscreen, { once: true });
  canvas.addEventListener('touchstart', (e) => {
    e.preventDefault();
    for (const t of e.changedTouches) {
      if (t.clientX < innerWidth * 0.42 && joyId === null) {
        joyId = t.identifier; jx = t.clientX; jy = t.clientY;
        base.style.display = 'block';
        base.style.left = jx - 70 + 'px'; base.style.top = jy - 70 + 'px';
        knob.style.transform = 'translate(0px,0px)';
        input.joy.active = true; input.joy.x = 0; input.joy.y = 0;
      } else if (lookId === null) {
        lookId = t.identifier; lx = t.clientX; ly = t.clientY;
      }
    }
  }, { passive: false });
  canvas.addEventListener('touchmove', (e) => {
    e.preventDefault();
    for (const t of e.changedTouches) {
      if (t.identifier === joyId) {
        let dx = t.clientX - jx, dy = t.clientY - jy;
        const l = Math.hypot(dx, dy);
        if (l > R) { dx *= R / l; dy *= R / l; }
        knob.style.transform = `translate(${dx}px,${dy}px)`;
        input.joy.x = dx / R; input.joy.y = -dy / R;
        input.joy.run = l > R * 0.95;
      } else if (t.identifier === lookId) {
        input.dx += (t.clientX - lx) * 2.2; input.dy += (t.clientY - ly) * 2.2;
        lx = t.clientX; ly = t.clientY;
      }
    }
  }, { passive: false });
  const end = (e) => {
    for (const t of e.changedTouches) {
      if (t.identifier === joyId) { joyId = null; input.joy.active = false; input.joy.x = input.joy.y = 0; input.joy.run = false; base.style.display = 'none'; }
      if (t.identifier === lookId) lookId = null;
    }
  };
  canvas.addEventListener('touchend', end);
  canvas.addEventListener('touchcancel', end);
  return el;
}
