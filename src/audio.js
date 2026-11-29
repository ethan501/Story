import { clamp } from './utils.js';

const NOTE = (n) => 440 * Math.pow(2, (n - 69) / 12);

const STATIONS = [
  {
    name: 'NEON 88.1', genre: 'Synthwave', bpm: 104,
    chords: [[57, 60, 64], [53, 57, 60], [48, 52, 55], [55, 59, 62]], // Am F C G
    drums: { kick: [1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0], snare: [0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0], hat: [0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 1] },
    bass: 'saw', bassPat: [1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0], arp: true, lead: 'square',
  },
  {
    name: 'BAYSIDE 94.7', genre: 'Hip-hop', bpm: 88,
    chords: [[50, 53, 57], [46, 50, 53], [43, 46, 50], [45, 49, 52]], // Dm Bb Gm A
    drums: { kick: [1, 0, 0, 0, 0, 0, 0, 1, 0, 0, 1, 0, 0, 0, 0, 0], snare: [0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0], hat: [1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 1] },
    bass: 'sine', bassPat: [1, 0, 0, 0, 0, 0, 0, 1, 0, 0, 1, 0, 0, 0, 0, 0], arp: false, lead: 'triangle', keys: true,
  },
  {
    name: 'TROPICA 101.3', genre: 'Island Pop', bpm: 96,
    chords: [[48, 52, 55], [55, 59, 62], [57, 60, 64], [53, 57, 60]], // C G Am F
    drums: { kick: [1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0], snare: [0, 0, 0, 1, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 1, 0], hat: [0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0] },
    bass: 'triangle', bassPat: [1, 0, 0, 1, 0, 0, 1, 0, 1, 0, 0, 1, 0, 0, 1, 0], arp: true, lead: 'triangle',
  },
];

export class Audio {
  constructor(game) {
    this.game = game;
    this.ctx = null;
    this.station = 0;
    this.radioOn = true;
    this.volume = 0.8; this.musicVolume = 0.5;
  }
  init() {
    if (this.ctx) { if (this.ctx.state === 'suspended') this.ctx.resume(); return; }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    const ctx = this.ctx = new AC();
    this.master = ctx.createGain(); this.master.gain.value = this.volume;
    const comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -14; comp.ratio.value = 6;
    this.master.connect(comp); comp.connect(ctx.destination);
    this.sfx = ctx.createGain(); this.sfx.connect(this.master);
    this.music = ctx.createGain(); this.music.gain.value = 0; this.music.connect(this.master);
    // noise buffer
    const len = ctx.sampleRate * 2;
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    this.noiseBuf = buf;
    // engine
    this.eng = {
      o1: ctx.createOscillator(), o2: ctx.createOscillator(), f: ctx.createBiquadFilter(), g: ctx.createGain(),
    };
    this.eng.o1.type = 'sawtooth'; this.eng.o2.type = 'square';
    this.eng.f.type = 'lowpass'; this.eng.f.frequency.value = 600;
    this.eng.g.gain.value = 0;
    this.eng.o1.connect(this.eng.f); this.eng.o2.connect(this.eng.f); this.eng.f.connect(this.eng.g); this.eng.g.connect(this.sfx);
    this.eng.o1.start(); this.eng.o2.start();
    // skid noise
    this.skid = { src: ctx.createBufferSource(), f: ctx.createBiquadFilter(), g: ctx.createGain() };
    this.skid.src.buffer = buf; this.skid.src.loop = true;
    this.skid.f.type = 'bandpass'; this.skid.f.frequency.value = 1800; this.skid.f.Q.value = 3;
    this.skid.g.gain.value = 0;
    this.skid.src.connect(this.skid.f); this.skid.f.connect(this.skid.g); this.skid.g.connect(this.sfx);
    this.skid.src.start();
    // siren
    this.siren = { o: ctx.createOscillator(), lfo: ctx.createOscillator(), lg: ctx.createGain(), g: ctx.createGain() };
    this.siren.o.type = 'square'; this.siren.o.frequency.value = 700;
    this.siren.lfo.frequency.value = 0.5; this.siren.lg.gain.value = 250;
    this.siren.lfo.connect(this.siren.lg); this.siren.lg.connect(this.siren.o.frequency);
    const sf = ctx.createBiquadFilter(); sf.type = 'lowpass'; sf.frequency.value = 2200;
    this.siren.o.connect(sf); sf.connect(this.siren.g); this.siren.g.gain.value = 0; this.siren.g.connect(this.sfx);
    this.siren.o.start(); this.siren.lfo.start();
    // wind / ambience
    this.amb = { src: ctx.createBufferSource(), f: ctx.createBiquadFilter(), g: ctx.createGain() };
    this.amb.src.buffer = buf; this.amb.src.loop = true;
    this.amb.f.type = 'lowpass'; this.amb.f.frequency.value = 400;
    this.amb.g.gain.value = 0.03;
    this.amb.src.connect(this.amb.f); this.amb.f.connect(this.amb.g); this.amb.g.connect(this.sfx);
    this.amb.src.start();
    // rain
    this.rainN = { src: ctx.createBufferSource(), f: ctx.createBiquadFilter(), g: ctx.createGain() };
    this.rainN.src.buffer = buf; this.rainN.src.loop = true;
    this.rainN.f.type = 'highpass'; this.rainN.f.frequency.value = 1200;
    this.rainN.g.gain.value = 0;
    this.rainN.src.connect(this.rainN.f); this.rainN.f.connect(this.rainN.g); this.rainN.g.connect(this.sfx);
    this.rainN.src.start();
    // music scheduler
    this.step = 0; this.nextTime = ctx.currentTime + 0.1;
    this.musicTimer = setInterval(() => this.schedule(), 25);
  }
  setRain(r) { if (this.rainN) this.rainN.g.gain.setTargetAtTime(r * 0.07, this.ctx.currentTime, 0.5); }
  setVolume(v) { this.volume = v; if (this.master) this.master.gain.value = v; }

  // ---------- helpers ----------
  distGain(src, maxD = 120) {
    if (!src) return 1;
    const cam = this.game.camera.position;
    const x = src.x ?? src.position?.x, z = src.z ?? src.position?.z;
    if (x == null) return 1;
    const d = Math.hypot(x - cam.x, z - cam.z);
    return clamp(1 - d / maxD, 0, 1) ** 1.5;
  }
  noise(dur, type, freq, gain, q = 1, t0 = 0, dest = this.sfx) {
    if (!this.ctx || gain <= 0.001) return;
    const ctx = this.ctx, t = ctx.currentTime + t0;
    const s = ctx.createBufferSource(); s.buffer = this.noiseBuf;
    s.playbackRate.value = 0.8 + Math.random() * 0.4;
    const f = ctx.createBiquadFilter(); f.type = type; f.frequency.value = freq; f.Q.value = q;
    const g = ctx.createGain();
    g.gain.setValueAtTime(gain, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    s.connect(f); f.connect(g); g.connect(dest);
    s.start(t, Math.random()); s.stop(t + dur + 0.05);
  }
  tone(freq, dur, type, gain, slide = null, t0 = 0, dest = this.sfx, attack = 0.005) {
    if (!this.ctx || gain <= 0.001) return;
    const ctx = this.ctx, t = ctx.currentTime + t0;
    const o = ctx.createOscillator(); o.type = type;
    o.frequency.setValueAtTime(freq, t);
    if (slide) o.frequency.exponentialRampToValueAtTime(slide, t + dur);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(gain, t + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(dest);
    o.start(t); o.stop(t + dur + 0.05);
  }

  // ---------- sfx ----------
  gunshot(type, src) {
    const v = this.distGain(src, 160);
    if (type === 'shotgun') { this.noise(0.35, 'lowpass', 1500, 0.9 * v); this.tone(90, 0.25, 'sine', 0.8 * v, 40); }
    else if (type === 'rpg') { this.noise(0.6, 'lowpass', 800, 0.7 * v); }
    else if (type === 'smg' || type === 'rifle') { this.noise(0.12, 'bandpass', type === 'rifle' ? 1400 : 2200, 0.7 * v, 0.8); this.tone(120, 0.08, 'sine', 0.4 * v, 50); }
    else { this.noise(0.18, 'bandpass', 1800, 0.8 * v, 0.7); this.tone(140, 0.12, 'sine', 0.5 * v, 50); }
  }
  explosion(src) {
    const v = this.distGain(src, 300);
    this.noise(1.6, 'lowpass', 500, 1.2 * v); this.tone(60, 1.2, 'sine', 1.0 * v, 25); this.noise(0.4, 'highpass', 2000, 0.3 * v);
  }
  crash(i, src) { const v = this.distGain(src, 80); this.noise(0.25 + i * 0.3, 'lowpass', 900 + i * 1500, (0.3 + i * 0.7) * v); this.tone(80, 0.2, 'triangle', 0.4 * i * v, 40); }
  punch(src) { const v = this.distGain(src, 40); this.noise(0.1, 'lowpass', 600, 0.6 * v); this.tone(110, 0.08, 'sine', 0.5 * v, 60); }
  swing() { this.noise(0.12, 'bandpass', 900, 0.15, 2); }
  thud(src) { const v = this.distGain(src, 60); this.noise(0.2, 'lowpass', 400, 0.8 * v); this.tone(70, 0.15, 'sine', 0.6 * v, 40); }
  hurt(src) { const v = this.distGain(src, 40); this.tone(300 + Math.random() * 120, 0.15, 'sawtooth', 0.08 * v, 180); }
  scream(src) { const v = this.distGain(src, 60); const f = 600 + Math.random() * 300; this.tone(f, 0.5, 'sawtooth', 0.05 * v, f * 1.4); }
  horn(src) { const v = this.distGain(src, 90); this.tone(392, 0.45, 'square', 0.12 * v, null, 0, this.sfx, 0.01); this.tone(494, 0.45, 'square', 0.1 * v, null, 0, this.sfx, 0.01); }
  click() { this.tone(1200, 0.03, 'square', 0.1); }
  reload() { this.noise(0.05, 'highpass', 3000, 0.25); this.noise(0.06, 'highpass', 2500, 0.25, 1, 0.35); }
  pickup() { [72, 76, 79].forEach((n, i) => this.tone(NOTE(n), 0.15, 'triangle', 0.18, null, i * 0.06)); }
  cash() { [84, 88].forEach((n, i) => this.tone(NOTE(n), 0.12, 'square', 0.08, null, i * 0.07)); }
  enterCar() { this.noise(0.12, 'lowpass', 700, 0.4); this.noise(0.1, 'lowpass', 500, 0.4, 1, 0.25); }
  wanted() { this.tone(880, 0.12, 'square', 0.1); this.tone(660, 0.12, 'square', 0.1, null, 0.14); }
  passed() { [60, 64, 67, 72, 76, 79, 84].forEach((n, i) => this.tone(NOTE(n), 0.5, 'triangle', 0.16, null, i * 0.09)); [48, 55].forEach((n) => this.tone(NOTE(n), 1.4, 'sawtooth', 0.06, null, 0.6)); }
  failed() { [64, 61, 57, 52].forEach((n, i) => this.tone(NOTE(n), 0.5, 'sawtooth', 0.09, null, i * 0.18)); }
  checkpoint() { this.tone(NOTE(81), 0.15, 'square', 0.1); this.tone(NOTE(88), 0.2, 'square', 0.1, null, 0.08); }
  beep() { this.tone(NOTE(76), 0.08, 'square', 0.07); }
  splash() { this.noise(0.8, 'lowpass', 1200, 0.6); }

  nextStation() {
    if (!this.radioOn) { this.radioOn = true; this.station = 0; }
    else if (this.station >= STATIONS.length - 1) this.radioOn = false;
    else this.station++;
    this.game.hud.radio(this.radioOn ? STATIONS[this.station] : null);
  }
  currentStation() { return this.radioOn ? STATIONS[this.station] : null; }

  // ---------- music ----------
  schedule() {
    if (!this.ctx) return;
    const ctx = this.ctx;
    const st = STATIONS[this.station];
    const spb = 60 / st.bpm / 4; // 16th note
    while (this.nextTime < ctx.currentTime + 0.12) {
      const s = this.step % 16, bar = Math.floor(this.step / 16) % 4;
      const t = this.nextTime - ctx.currentTime;
      const dst = this.music;
      const playing = this.musicGainTarget > 0.01;
      if (playing) {
        const ch = st.chords[bar];
        if (st.drums.kick[s]) this.tone(150, 0.25, 'sine', 0.7, 40, t, dst);
        if (st.drums.snare[s]) { this.noise(0.15, 'highpass', 1500, 0.35, 1, t, dst); this.tone(190, 0.08, 'triangle', 0.2, 120, t, dst); }
        if (st.drums.hat[s]) this.noise(0.04, 'highpass', 7000, 0.12, 1, t, dst);
        if (st.bassPat[s]) this.tone(NOTE(ch[0] - 12), spb * 1.8, st.bass, 0.22, null, t, dst, 0.01);
        if (s === 0) for (const n of ch) this.tone(NOTE(n), spb * 15, 'triangle', 0.045, null, t, dst, 0.08);
        if (st.keys && (s === 4 || s === 10)) for (const n of ch) this.tone(NOTE(n + 12), spb * 2.5, 'sine', 0.05, null, t, dst);
        if (st.arp && s % 2 === 0) {
          const n = ch[(s / 2) % 3] + 12 + (s >= 8 ? 12 : 0);
          this.tone(NOTE(n), spb * 1.4, st.lead, 0.035, null, t, dst);
        }
        // simple melody every other bar
        if (Math.floor(this.step / 64) % 2 === 1 && (s === 0 || s === 6 || s === 10)) {
          const n = ch[(s + bar) % 3] + 24;
          this.tone(NOTE(n), spb * 3, 'sine', 0.05, null, t, dst, 0.02);
        }
      }
      this.nextTime += spb;
      this.step++;
    }
  }

  update(dt) {
    if (!this.ctx) return;
    const g = this.game, p = g.player, ctx = this.ctx, now = ctx.currentTime;
    const v = p.vehicle;
    // engine
    if (v && !v.dead && v.isAircraft) {
      const heli = v.spec.kind === 'heli';
      const load = heli ? 0.6 + Math.abs(v.ctl.lift || 0) * 0.3 : 0.3 + v.thr * 0.7;
      const base = v.type === 'vortex' ? 95 : heli ? 32 : 44;
      this.eng.o1.frequency.setTargetAtTime(base * (1 + load), now, 0.1);
      this.eng.o2.frequency.setTargetAtTime(base * (1 + load) * (heli ? 0.25 : 0.5), now, 0.1);
      this.eng.f.frequency.setTargetAtTime(400 + load * (v.type === 'vortex' ? 2600 : 900), now, 0.1);
      this.eng.g.gain.setTargetAtTime(0.07 + load * 0.08, now, 0.1);
      this.skid.g.gain.setTargetAtTime(0, now, 0.05);
    } else if (v && !v.dead) {
      const sp = Math.abs(v.forwardSpeed);
      const gear = Math.min(4, Math.floor(sp / 14));
      const rpm = 0.25 + ((sp - gear * 14) / 14) * 0.6 + Math.abs(v.ctl.throttle) * 0.15;
      const base = v.type === 'truck' || v.type === 'van' || v.type === 'armored' ? 35 : v.type === 'sports' ? 60 : 48;
      const f = base + rpm * base * 1.8;
      this.eng.o1.frequency.setTargetAtTime(f, now, 0.05);
      this.eng.o2.frequency.setTargetAtTime(f * 0.5, now, 0.05);
      this.eng.f.frequency.setTargetAtTime(300 + rpm * 1200 + Math.abs(v.ctl.throttle) * 400, now, 0.05);
      this.eng.g.gain.setTargetAtTime(0.06 + Math.abs(v.ctl.throttle) * 0.07, now, 0.08);
      const slip = Math.abs(v.lateralSpeed || 0);
      this.skid.g.gain.setTargetAtTime(v.grounded && slip > 4 ? Math.min(0.25, (slip - 4) * 0.04) : 0, now, 0.05);
    } else {
      this.eng.g.gain.setTargetAtTime(0, now, 0.1);
      this.skid.g.gain.setTargetAtTime(0, now, 0.05);
    }
    // siren: nearest police car with siren
    let best = 0;
    for (const c of g.vehicles) if (c.sirenOn && !c.dead) best = Math.max(best, this.distGain(c, 200));
    if (this.game.police.heli && !this.game.police.heli.dead) best = Math.max(best, 0.2);
    this.siren.g.gain.setTargetAtTime(best * 0.06, now, 0.1);
    // radio only in cars
    const st = this.currentStation();
    this.musicGainTarget = v && st && !g.paused ? this.musicVolume * 0.9 : 0;
    this.music.gain.setTargetAtTime(this.musicGainTarget, now, 0.3);
    this.amb.g.gain.setTargetAtTime(v ? 0.01 + Math.min(0.08, v.speed * 0.002) : 0.025, now, 0.3);
  }
  pauseAll(paused) {
    if (!this.ctx) return;
    if (paused) this.ctx.suspend(); else this.ctx.resume();
  }
}

export { STATIONS };
