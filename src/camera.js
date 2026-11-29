import * as THREE from 'three';
import { clamp, angleDiff } from './utils.js';

export class CameraRig {
  constructor(camera, game) {
    this.cam = camera; this.game = game;
    this.yaw = 0; this.pitch = 0.22;
    this.dist = 5; this.curDist = 5;
    this.idle = 0;
    this.shake = 0;
    this.target = new THREE.Vector3();
    this.dir = new THREE.Vector3(0, 0, 1);
    this.fov = 70;
    this.sens = 1;
    this.invert = false;
    this.lookBack = false;
  }
  update(dt, input) {
    const g = this.game, p = g.player, cam = this.cam;
    const sens = 0.0024 * this.sens;
    const moved = Math.abs(input.dx) + Math.abs(input.dy) > 0;
    if (moved) this.idle = 0; else this.idle += dt;
    this.yaw -= input.dx * sens;
    this.pitch += input.dy * sens * (this.invert ? -1 : 1);
    let fovT = 70;
    let rightOff = 0;
    const v = p.vehicle;
    if (v && v.isAircraft) {
      this.pitch = clamp(this.pitch, -0.8, 1.2);
      this.target.set(v.x, v.y + v.spec.hgt * 0.8, v.z);
      this.dist = 9 + v.spec.len * 0.9;
      // follow the flight path when the mouse is idle
      if (this.idle > 0.6) {
        const along = v.v > 3 ? Math.atan2(v.vx, v.vz) : v.h;
        this.yaw += angleDiff(this.yaw, v.grounded ? v.h : along) * Math.min(1, dt * 2.5);
        const wantPitch = v.grounded ? 0.18 : clamp(0.16 - v.pitch * 0.6, -0.5, 0.9);
        this.pitch += (wantPitch - this.pitch) * Math.min(1, dt * 2);
      }
      fovT = 68 + clamp(v.v - 30, 0, 80) * 0.15;
    } else if (v) {
      this.pitch = clamp(this.pitch, -0.15, 1.1);
      this.target.set(v.x, v.y + Math.max(1.6, v.spec.hgt + 0.3), v.z);
      this.dist = 5.5 + v.spec.len * 0.75;
      const sp = v.speed;
      if (this.idle > 1.0 && sp > 2) {
        const heading = v.forwardSpeed < -1 ? v.h + Math.PI : v.h;
        const velH = Math.atan2(v.vx, v.vz);
        const desired = v.forwardSpeed < -1 ? heading : velH;
        this.yaw += angleDiff(this.yaw, desired) * Math.min(1, dt * 2.5);
        this.pitch += (0.2 - this.pitch) * Math.min(1, dt * 1.5);
      }
      fovT = 70 + clamp(sp - 15, 0, 40) * 0.35;
      if (p.aiming) { fovT = 60; }
    } else {
      this.pitch = clamp(this.pitch, -0.9, 1.25);
      const sw = p.swimming ? 0.6 : 1.55;
      this.target.set(p.x, p.y + sw, p.z);
      if (p.aiming) { this.dist = 2.4; rightOff = 0.75; fovT = 55; }
      else this.dist = 4.6;
      if (p.dead) { this.dist = 7; this.yaw += dt * 0.3; }
    }
    this.fov += (fovT - this.fov) * Math.min(1, dt * 6);
    if (Math.abs(cam.fov - this.fov) > 0.05) { cam.fov = this.fov; cam.updateProjectionMatrix(); }

    const cy = Math.cos(this.pitch), sy = Math.sin(this.pitch);
    const fx = Math.sin(this.yaw) * cy, fz = Math.cos(this.yaw) * cy;
    this.dir.set(fx, -sy, fz).normalize();
    const rx = -Math.cos(this.yaw), rz = Math.sin(this.yaw);
    const tx = this.target.x + rx * rightOff, tz = this.target.z + rz * rightOff, ty = this.target.y;
    // collision: pull camera in front of walls
    let d = this.dist;
    const bx = -this.dir.x, by = -this.dir.y, bz = -this.dir.z;
    const hit = g.world.raycast(tx, ty, tz, bx, by, bz, d + 0.3, true);
    if (hit) d = Math.max(0.6, hit.t - 0.35);
    // smooth zoom in/out (snap in quickly, ease out)
    if (d < this.curDist) this.curDist = d; else this.curDist += (d - this.curDist) * Math.min(1, dt * 4);
    let px = tx + bx * this.curDist, py = ty + by * this.curDist, pz = tz + bz * this.curDist;
    const gh = g.world.groundHeight(px, pz, py);
    if (py < gh + 0.4) py = gh + 0.4;
    if (this.shake > 0) {
      this.shake = Math.max(0, this.shake - dt * 1.5);
      const s = this.shake;
      px += (Math.random() - 0.5) * s; py += (Math.random() - 0.5) * s; pz += (Math.random() - 0.5) * s;
    }
    cam.position.set(px, py, pz);
    cam.lookAt(px + this.dir.x, py + this.dir.y, pz + this.dir.z);
  }
}
